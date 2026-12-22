import { getMarketingConsent, subscribeMarketingConsent } from "./marketing-consent";

const uuid = /^[\da-f]{8}(?:-[\da-f]{4}){3}-[\da-f]{12}$/i;

type Fbq = ((...args: unknown[]) => void) & {
  queue?: unknown[][];
  callMethod?: (...args: unknown[]) => void;
  push?: Fbq;
  loaded?: boolean;
  version?: string;
  disablePushState?: boolean;
};

declare global {
  interface Window {
    fbq?: Fbq;
    _fbq?: Fbq;
    vitrinePixel?: {
      id: string;
      enabled: boolean;
      route: string | null;
      viewedOffer: boolean;
      conversions: Set<string>;
    };
  }
}

export function getPixelId(raw: string | undefined = import.meta.env?.VITE_META_PIXEL_ID) {
  const id = raw?.trim();
  return id && /^\d+$/.test(id) ? id : null;
}

function installQueue(): Fbq {
  if (window.fbq) return window.fbq;
  const queue: unknown[][] = [];
  const fbq: Fbq = (...args) => {
    if (fbq.callMethod) fbq.callMethod(...args);
    else queue.push(args);
  };
  fbq.queue = queue;
  fbq.push = fbq;
  fbq.loaded = true;
  fbq.version = "2.0";
  window.fbq = fbq;
  window._fbq ??= fbq;

  const script = document.createElement("script");
  script.async = true;
  script.referrerPolicy = "no-referrer";
  script.src = "https://connect.facebook.net/en_US/fbevents.js";
  document.head.appendChild(script);
  return fbq;
}

// O SDK inclui automaticamente endereço e referenciador. Não inicializar em
// links com parâmetros arbitrários (e-mail, tokens de retorno, sessão etc.).
function isPublicMarketingUrl(address: string) {
  if (!address) return true; // Sem referenciador.
  try {
    const url = new URL(address);
    return (
      /^https?:$/.test(url.protocol) &&
      !url.username &&
      !url.password &&
      /^[a-z\d/_-]*$/i.test(url.pathname) &&
      /^(?:#[a-z][\w-]*)?$/i.test(url.hash) &&
      [...url.searchParams].every(([key, value]) => {
        if (key === "produto" || key === "valor") return uuid.test(value);
        return (
          /^(?:utm_(?:source|medium|campaign|term|content|id)|fbclid)$/i.test(key) &&
          /^[\w .-]+$/.test(value)
        );
      })
    );
  } catch {
    return false;
  }
}

function allowedHere() {
  return (
    getMarketingConsent() === "granted" &&
    isPublicMarketingUrl(window.location.href) &&
    isPublicMarketingUrl(document.referrer)
  );
}

function revokeIfNeeded() {
  const pixel = window.vitrinePixel;
  const fbq = window.fbq;
  if (!pixel?.enabled || !fbq || allowedHere()) return;
  pixel.enabled = false;
  // Se a biblioteca ainda estiver em trânsito, não reproduzir os eventos
  // enfileirados depois que a pessoa retirar o consentimento.
  if (!fbq.callMethod && fbq.queue) {
    for (let i = fbq.queue.length - 1; i >= 0; i--) {
      const call = fbq.queue[i];
      if (call?.[0] === "trackSingle" && call[1] === pixel.id) {
        if (call[2] === "PageView") pixel.route = null;
        if (call[2] === "ViewContent") pixel.viewedOffer = false;
        fbq.queue.splice(i, 1);
      }
    }
  }
  fbq("consent", "revoke");
}

export function initMetaPixel() {
  const id = getPixelId();
  if (!id || typeof window === "undefined") return null;
  if (!allowedHere()) {
    revokeIfNeeded();
    return null;
  }
  if (window.vitrinePixel?.id === id) {
    if (!window.vitrinePixel.enabled) window.fbq!("consent", "grant");
    window.vitrinePixel.enabled = true;
    return window.vitrinePixel;
  }
  const fbq = installQueue();
  // Só o router registra navegações; não inferir eventos ou dados dos botões e formulários.
  fbq.disablePushState = true;
  fbq("consent", "grant");
  fbq("set", "autoConfig", false, id);
  fbq("init", id, {}, { agent: "lovable" });
  window.vitrinePixel = {
    id,
    enabled: true,
    route: null,
    viewedOffer: false,
    conversions: new Set(),
  };
  subscribeMarketingConsent(revokeIfNeeded);
  return window.vitrinePixel;
}

export function trackPageView(href: string) {
  const pixel = initMetaPixel();
  const route = href.split("#", 1)[0];
  if (!pixel || !route || pixel.route === route) return;
  pixel.route = route;
  pixel.viewedOffer = false;
  window.fbq!("trackSingle", pixel.id, "PageView");
}

export function trackViewContent() {
  const pixel = initMetaPixel();
  if (!pixel || pixel.viewedOffer) return;
  pixel.viewedOffer = true;
  window.fbq!("trackSingle", pixel.id, "ViewContent", {
    content_name: "Planos da Vitrine Criativa",
    content_type: "product_group",
  });
}

/** Registra apenas a tentativa iniciada ao abrir um destino de compra. */
export function trackInitiateCheckout(plan: { name: string; priceInCents: number }) {
  const pixel = initMetaPixel();
  const eventID = globalThis.crypto?.randomUUID?.();
  if (!pixel || !eventID) return false;
  window.fbq!(
    "trackSingle",
    pixel.id,
    "InitiateCheckout",
    {
      content_name: `Vitrine Criativa — ${plan.name}`,
      content_category: "Plano de acesso",
      value: plan.priceInCents / 100,
      currency: "BRL",
    },
    { eventID },
  );
  return true;
}

// Para os fluxos que possuem confirmação própria. Usar UUIDs estáveis do registro
// ou tentativa (nunca dados do comprador). A landing não recebe esses resultados.
type CheckoutStep = "Lead" | "InitiateCheckout" | "AddPaymentInfo";

async function sendConversion(
  event: CheckoutStep | "Purchase",
  id: string,
  params: { value?: number; currency?: "BRL" },
) {
  const pixelId = getPixelId();
  if (!pixelId || !allowedHere()) return false;
  const eventID = `${event}:${id.toLowerCase()}`;
  const key = `vitrine.pixel.${pixelId}.${eventID}`;
  function sendOnce() {
    const pixel = initMetaPixel();
    if (!pixel || pixel.conversions.has(eventID)) return false;
    try {
      if (window.localStorage.getItem(key)) return false;
    } catch {
      // A memória do documento continua disponível com armazenamento bloqueado.
    }
    window.fbq!("trackSingle", pixel.id, event, params, { eventID });
    pixel.conversions.add(eventID);
    try {
      window.localStorage.setItem(key, "1");
    } catch {
      // O eventID continua estável em uma nova tentativa.
    }
    return true;
  }
  // Impede duas abas de verificar/gravar a mesma chave simultaneamente.
  return window.navigator.locks ? window.navigator.locks.request(key, sendOnce) : sendOnce();
}

export function trackConfirmedConversion(result: { event: CheckoutStep; id: string }) {
  if (
    !uuid.test(result.id) ||
    !["Lead", "InitiateCheckout", "AddPaymentInfo"].includes(result.event)
  )
    return false;
  return sendConversion(result.event, result.id, {});
}

/** O checkout desta oferta possui o token do comprador. Nunca usar um status
 * de URL, botão, armazenamento local ou mensagem como comprovante. */
export async function trackVerifiedPurchase(orderId: string, checkoutToken: string) {
  const backend = import.meta.env?.VITE_SUPABASE_URL;
  const apiKey = import.meta.env?.VITE_SUPABASE_PUBLISHABLE_KEY;
  if (
    !getPixelId() ||
    !uuid.test(orderId) ||
    !checkoutToken ||
    !backend ||
    !apiKey ||
    !allowedHere()
  )
    return false;
  try {
    const url = new URL("/functions/v1/payments?action=payment_status", backend);
    if (url.protocol !== "https:") return false;
    // Consulta autenticada pela sessão do pedido, sem refresh/captura.
    const response = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json", apikey: apiKey },
      body: JSON.stringify({ order_id: orderId, checkout_token: checkoutToken }),
      redirect: "error",
      cache: "no-store",
      credentials: "omit",
      referrerPolicy: "no-referrer",
    });
    if (!response.ok) return false;
    const receipt = await response.json();
    if (
      receipt?.success !== true ||
      receipt.order_id !== orderId ||
      receipt.settled !== true ||
      !["approved", "captured"].includes(receipt.payment_status) ||
      receipt.currency !== "BRL" ||
      !Number.isFinite(receipt.total) ||
      receipt.total <= 0
    )
      return false;
    // sendConversion revalida consentimento inclusive se mudou durante o fetch.
    return sendConversion("Purchase", orderId, { value: receipt.total, currency: "BRL" });
  } catch {
    return false;
  }
}
