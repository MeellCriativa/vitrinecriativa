import { useSyncExternalStore } from "react";

export type MarketingConsent = "undecided" | "granted" | "denied" | "blocked";
type Choice = "granted" | "denied";

const preferenceKey = "vitrine.marketing-consent.v1";
const changeEvent = "vitrine:marketing-consent";
let temporaryChoice: Choice | null = null;

// Countries where visitors must opt in before advertising tags run.
const CONSENT_COUNTRIES =
  "AT,BE,BG,HR,CY,CZ,DK,EE,FI,FR,DE,GR,HU,IE,IT,LV,LT,LU,MT,NL,PL,PT,RO,SK,SI,ES,SE,IS,LI,NO,GB,CH,RE,GP,MQ,GF,YT,MF,AX,CA".split(
    ",",
  );
type Region = "unknown" | "required" | "free";
let region: Region = "unknown";
let regionLookup: Promise<void> | null = null;

export function consentRequiredForCountry(country: string | undefined): boolean {
  if (!country || country === "XX" || country === "T1") return true;
  return CONSENT_COUNTRIES.includes(country);
}

function lookupRegion() {
  regionLookup ??= (async () => {
    let required = true;
    try {
      const res = await fetch("/cdn-cgi/trace", { signal: AbortSignal.timeout(2000) });
      if (res.ok) {
        const trace = await res.text();
        const host = trace.match(/^h=(.+)$/m)?.[1]?.trim().toLowerCase().replace(/:\d+$/, "");
        if (host === location.hostname) {
          required = consentRequiredForCountry(trace.match(/^loc=([A-Z0-9]{2})$/m)?.[1]);
        }
      }
    } catch {
      // A failed lookup counts as a consent region.
    }
    region = required ? "required" : "free";
    window.dispatchEvent(new Event(changeEvent));
  })();
}

/** True once the visitor is known to be in a region that needs an explicit answer. */
export function bannerNeeded(): boolean {
  return region === "required";
}

export function getMarketingConsent(): MarketingConsent {
  if (typeof window === "undefined") return "undecided";
  const navigator = window.navigator as Navigator & { globalPrivacyControl?: boolean };
  if (
    navigator.globalPrivacyControl ||
    navigator.doNotTrack === "1" ||
    navigator.doNotTrack === "yes"
  ) {
    return "blocked";
  }
  if (temporaryChoice) return temporaryChoice;
  try {
    const stored = window.localStorage.getItem(preferenceKey);
    if (stored === "granted" || stored === "denied") return stored;
  } catch {
    // A falta de armazenamento nunca equivale a autorização.
  }
  // Outside consent regions the pixel runs unless the visitor refuses.
  if (region === "free") return "granted";
  return "undecided";
}

export function saveMarketingConsent(choice: Choice) {
  if (getMarketingConsent() === "blocked") return;
  try {
    window.localStorage.setItem(preferenceKey, choice);
    temporaryChoice = null;
  } catch {
    temporaryChoice = choice;
  }
  window.dispatchEvent(new Event(changeEvent));
}

export function subscribeMarketingConsent(notify: () => void) {
  if (typeof fetch === "function" && typeof location !== "undefined") lookupRegion();
  const onStorage = (event: StorageEvent) => {
    if (event.key !== preferenceKey && event.key !== null) return;
    temporaryChoice = null;
    notify();
  };
  window.addEventListener(changeEvent, notify);
  window.addEventListener("storage", onStorage);
  window.addEventListener("pageshow", notify);
  return () => {
    window.removeEventListener(changeEvent, notify);
    window.removeEventListener("storage", onStorage);
    window.removeEventListener("pageshow", notify);
  };
}

export function useMarketingConsent() {
  return useSyncExternalStore(subscribeMarketingConsent, getMarketingConsent, () => null);
}
