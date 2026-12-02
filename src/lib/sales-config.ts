export const PAYMENT_URL: string =
  "https://vitrine.meellcriativa.workers.dev/c/meell-criativa?produto=ef77ac78-c358-41a1-8041-7df85c6eff9c";

export const WHATSAPP_PHONE: string = "5551985165608";
export const WHATSAPP_URL: string = `https://wa.me/${WHATSAPP_PHONE}`;
export const WHATSAPP_PURCHASE_MESSAGE: string =
  "Efetuei a compra, quero criar meu cadastro!\n\nE-mail:\nSenha:";
export const WHATSAPP_PURCHASE_URL: string = `${WHATSAPP_URL}?text=${encodeURIComponent(
  WHATSAPP_PURCHASE_MESSAGE,
)}`;

export const OFFER = {
  priceInCents: 4990,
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
