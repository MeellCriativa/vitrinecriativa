import { useEffect, useRef, type RefObject } from "react";
import { useRouterState } from "@tanstack/react-router";

import { trackViewContent } from "@/lib/meta-pixel";
import { useMarketingConsent } from "@/lib/marketing-consent";

/**
 * Dispara ViewContent uma única vez, quando o elemento (a oferta/plano) entra
 * de fato na área visível. Evita registrar o evento em carregamentos em que a
 * seção nunca foi vista.
 */
export function useViewContentOnce<T extends Element>(visibilityRatio = 0.35): RefObject<T | null> {
  const ref = useRef<T | null>(null);
  const consent = useMarketingConsent();
  const page = useRouterState({
    select: ({ resolvedLocation, location }) =>
      (resolvedLocation ?? location).href.split("#", 1)[0],
  });

  useEffect(() => {
    const element = ref.current;
    if (consent !== "granted" || !element || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.some(
          (entry) => entry.isIntersecting && entry.intersectionRatio >= visibilityRatio,
        );
        if (!visible) return;
        observer.disconnect();
        trackViewContent();
      },
      { threshold: [visibilityRatio] },
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, [visibilityRatio, page, consent]);

  return ref;
}
