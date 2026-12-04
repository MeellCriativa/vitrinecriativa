import { useRouterState } from "@tanstack/react-router";
import { useEffect, useState } from "react";

import { bannerNeeded, saveMarketingConsent, useMarketingConsent } from "@/lib/marketing-consent";
import { getPixelId, trackPageView } from "@/lib/meta-pixel";

/**
 * Inicializa o Meta Pixel no cliente e registra PageView:
 * - uma vez ao montar (carregamento inicial);
 * - a cada mudança real de rota (path/search), nunca em re-render.
 */
export function MetaPixel() {
  const consent = useMarketingConsent();
  const [editing, setEditing] = useState(false);
  const href = useRouterState({
    select: (state) => (state.resolvedLocation ?? state.location).href,
  });

  useEffect(() => {
    if (consent === "granted") trackPageView(href);
  }, [href, consent]);

  if (!getPixelId() || !consent) return null;
  function choose(choice: "granted" | "denied") {
    saveMarketingConsent(choice);
    setEditing(false);
  }

  return (
    <aside aria-label="Preferências de cookies" className="px-4 pb-24 text-center text-sm">
      <button type="button" className="underline" onClick={() => setEditing(true)}>
        Preferências de cookies
      </button>
      {((consent === "undecided" && bannerNeeded()) || editing) && (
        <section
          aria-label="Cookies de marketing"
          className="fixed inset-x-3 bottom-[calc(5.5rem+env(safe-area-inset-bottom))] z-50 mx-auto max-h-[60dvh] max-w-md overflow-y-auto rounded-xl border bg-card p-4 text-left shadow-lg"
        >
          <h2 className="font-bold">Cookies de marketing</h2>
          {consent === "blocked" ? (
            <>
              <p>O sinal de privacidade do navegador está ativo. O Meta Pixel está desativado.</p>
              <button type="button" className="mt-2 underline" onClick={() => setEditing(false)}>
                Fechar
              </button>
            </>
          ) : (
            <>
              <p>
                Podemos usar o Meta Pixel para medir visitas e conversões de anúncios. Você pode
                recusar e continuar comprando, ou mudar sua escolha aqui depois.
              </p>
              <div className="mt-3 flex flex-wrap gap-3">
                <button
                  type="button"
                  className="rounded-full border border-border bg-card px-5 py-2 font-semibold transition-colors hover:bg-secondary hover:text-secondary-foreground"
                  onClick={() => choose("denied")}
                >
                  Recusar
                </button>
                <button
                  type="button"
                  className="btn-glow btn-shine rounded-full bg-primary px-5 py-2 font-semibold text-primary-foreground"
                  onClick={() => choose("granted")}
                >
                  Aceitar
                </button>
              </div>
            </>
          )}
        </section>
      )}
    </aside>
  );
}
