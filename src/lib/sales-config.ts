export const PAYMENT_URL: string =
  "https://vitrine.meellcriativa.workers.dev/c/meell-criativa?produto=ef77ac78-c358-41a1-8041-7df85c6eff9c";
export const WHATSAPP_URL: string = "https://wa.me/5551985165608";

export const OFFER = {
  priceInCents: 4990,
  lifetime: true,
  recurring: false,
} as const;

export function isConfiguredUrl(value: string): boolean {
  try {
    return new URL(value).protocol === "https:";
  } catch {
    return false;
  }
}
