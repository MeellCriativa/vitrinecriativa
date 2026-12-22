export const ANNUAL_PAYMENT_URL =
  "https://vitrinecriativa.link/c/meell-criativa?produto=ef77ac78-c358-41a1-8041-7df85c6eff9c&valor=5622d877-3be1-419d-a868-9171d8211fbc&checkout=1";
export const LIFETIME_PAYMENT_URL =
  "https://vitrinecriativa.link/c/meell-criativa?produto=ef77ac78-c358-41a1-8041-7df85c6eff9c&valor=b5a5a07f-04b6-420b-b0fc-83ba9903d5d3&checkout=1";
export const PAYMENT_URL: string = LIFETIME_PAYMENT_URL;
export const TERMS_URL = "https://vitrinecriativa.link/termos";
export const PRIVACY_URL = "https://vitrinecriativa.link/privacidade";
export const DATA_DELETION_URL = "https://vitrinecriativa.link/exclusao-de-dados";
export const PLANS = [
  {
    name: "Anual",
    priceInCents: 4990,
    lifetime: false,
    description: "Tenha sua própria vitrine digital durante 1 ano.",
    button: "ESCOLHER PLANO ANUAL",
    url: ANNUAL_PAYMENT_URL,
  },
  {
    name: "Vitalício",
    priceInCents: 6990,
    lifetime: true,
    description: "Adquira seu acesso vitalício à Vitrine Criativa.",
    button: "QUERO ACESSO VITALÍCIO",
    url: LIFETIME_PAYMENT_URL,
  },
] as const;

export const WHATSAPP_PHONE: string = "5551985165608";
export const WHATSAPP_URL: string = `https://wa.me/${WHATSAPP_PHONE}`;
export const WHATSAPP_PURCHASE_MESSAGE: string =
  "Olá! Já comprei a Vitrine Criativa e preciso de ajuda com o acesso.\n\nE-mail usado na compra:";
export const WHATSAPP_PURCHASE_URL: string = `${WHATSAPP_URL}?text=${encodeURIComponent(
  WHATSAPP_PURCHASE_MESSAGE,
)}`;

export const OFFER = {
  priceInCents: 6990,
  lifetime: true,
  recurring: false,
} as const;

/** Hero title retypes itself on this interval (30 seconds). */
export const TITLE_TYPING_INTERVAL_MS = 30_000;

export function isConfiguredUrl(value: string): boolean {
  try {
    return new URL(value).protocol === "https:";
  } catch {
    return false;
  }
}
