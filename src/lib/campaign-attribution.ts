const CAMPAIGN_PARAMETERS = [
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_content",
  "utm_term",
  "fbclid",
] as const;

const SAFE_CAMPAIGN_VALUE = /^[\w .-]{1,200}$/;

/**
 * Copies only non-identifying campaign labels from the landing page to an
 * HTTPS destination. Values that look like arbitrary data or personal info
 * are intentionally dropped.
 */
export function appendCampaignParams(destination: string, landingSearch: string): string {
  let target: URL;
  try {
    target = new URL(destination);
  } catch {
    return destination;
  }
  if (target.protocol !== "https:") return destination;

  const source = new URLSearchParams(landingSearch);
  for (const key of CAMPAIGN_PARAMETERS) {
    const value = source.get(key);
    if (value && SAFE_CAMPAIGN_VALUE.test(value)) target.searchParams.set(key, value);
  }
  return target.toString();
}
