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
