import { useSyncExternalStore } from "react";

export type MarketingConsent = "undecided" | "granted" | "denied" | "blocked";
type Choice = "granted" | "denied";

const preferenceKey = "vitrine.marketing-consent.v1";
const changeEvent = "vitrine:marketing-consent";
let temporaryChoice: Choice | null = null;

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
