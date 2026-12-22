import { strict as assert } from "node:assert";
import { afterEach, beforeEach, describe, test } from "node:test";
import { getMarketingConsent, saveMarketingConsent } from "./marketing-consent";
import {
  getPixelId,
  initMetaPixel,
  trackInitiateCheckout,
  trackPageView,
  trackViewContent,
} from "./meta-pixel";

const pixelId = "1616946365350921";
const originalPixelId = process.env["VITE_META_PIXEL_ID"];

describe("Pixel da página de vendas", () => {
  const stored = new Map<string, string>();
  const scripts: HTMLScriptElement[] = [];
  function browser() {
    Object.defineProperty(globalThis, "window", {
      configurable: true,
      value: Object.assign(new EventTarget(), {
        navigator: {},
        location: { href: "https://landing.example/" },
        localStorage: {
          getItem: stored.get.bind(stored),
          setItem: stored.set.bind(stored),
        },
      }),
    });
    Object.defineProperty(globalThis, "document", {
      configurable: true,
      value: {
        referrer: "",
        createElement: () => ({}),
        head: { appendChild: (s: HTMLScriptElement) => scripts.push(s) },
      },
    });
  }
  function events() {
    return window.fbq?.queue?.filter((c) => c[0] === "trackSingle") ?? [];
  }

  beforeEach(() => {
    process.env["VITE_META_PIXEL_ID"] = pixelId;
    stored.clear();
    scripts.length = 0;
    browser();
  });
  afterEach(() => {
    Reflect.deleteProperty(globalThis, "window");
    Reflect.deleteProperty(globalThis, "document");
    if (originalPixelId === undefined) delete process.env["VITE_META_PIXEL_ID"];
    else process.env["VITE_META_PIXEL_ID"] = originalPixelId;
  });

  test("default, recusa, GPC e DNT não carregam nem enfileiram o Pixel", () => {
    assert.equal(getMarketingConsent(), "undecided");
    trackPageView("/");
    trackViewContent();
    assert.equal(trackInitiateCheckout({ name: "Anual", priceInCents: 4990 }), false);
    saveMarketingConsent("denied");
    browser();
    assert.equal(getMarketingConsent(), "denied");
    saveMarketingConsent("granted");
    for (const signal of [{ globalPrivacyControl: true }, { doNotTrack: "1" }]) {
      browser();
      Object.assign(window.navigator, signal);
      saveMarketingConsent("granted");
      trackPageView("/");
      assert.equal(getMarketingConsent(), "blocked");
    }
    assert.equal(scripts.length, 0);
    assert.equal(window.fbq, undefined);
  });

  test("configuração ausente, SSR e endereço ou referenciador sensível não ativam", () => {
    saveMarketingConsent("granted");
    assert.equal(getPixelId(), pixelId);
    for (const value of ["", "invalid"]) {
      process.env["VITE_META_PIXEL_ID"] = value;
      assert.equal(initMetaPixel(), null);
    }
    process.env["VITE_META_PIXEL_ID"] = pixelId;
    window.location.href = "https://landing.example/?token=private";
    assert.equal(initMetaPixel(), null);
    window.location.href = "https://landing.example/";
    Object.defineProperty(document, "referrer", {
      value: "https://checkout.example/?email=private",
    });
    assert.equal(initMetaPixel(), null);
    Reflect.deleteProperty(globalThis, "window");
    assert.equal(initMetaPixel(), null);
    assert.equal(scripts.length, 0);
  });

  test("uma inicialização; caminho/consulta e retorno contam, remount e âncora não", () => {
    saveMarketingConsent("granted");
    initMetaPixel();
    for (const path of ["/", "/", "/#faq", "/?utm_source=meta", "/outra", "/"]) trackPageView(path);
    trackViewContent();
    trackViewContent();
    assert.deepEqual(
      scripts.map((s) => s.src),
      ["https://connect.facebook.net/en_US/fbevents.js"],
    );
    assert.deepEqual(
      window.fbq?.queue?.filter((c) => c[0] === "init"),
      [["init", pixelId, {}, { agent: "lovable" }]],
    );
    assert.deepEqual(
      events().map((c) => c[2]),
      ["PageView", "PageView", "PageView", "PageView", "ViewContent"],
    );
    assert.deepEqual(events().at(-1)?.[3], {
      content_name: "Planos da Vitrine Criativa",
      content_type: "product_group",
    });
  });

  test("iniciar checkout informa o plano e valor, sem simular Purchase", () => {
    saveMarketingConsent("granted");
    assert.equal(trackInitiateCheckout({ name: "Anual", priceInCents: 4990 }), true);
    assert.equal(trackInitiateCheckout({ name: "Vitalício", priceInCents: 6990 }), true);
    assert.deepEqual(
      events().map((event) => [event[2], event[3]]),
      [
        [
          "InitiateCheckout",
          {
            content_name: "Vitrine Criativa — Anual",
            content_category: "Plano de acesso",
            value: 49.9,
            currency: "BRL",
          },
        ],
        [
          "InitiateCheckout",
          {
            content_name: "Vitrine Criativa — Vitalício",
            content_category: "Plano de acesso",
            value: 69.9,
            currency: "BRL",
          },
        ],
      ],
    );
    assert.equal(
      events().some((event) => event[2] === "Purchase"),
      false,
    );
    const options = events()[0]?.[4] as { eventID?: string } | undefined;
    assert.match(String(options?.eventID), /^InitiateCheckout:[\da-f-]{36}$/i);
  });

  test("retirada antes do SDK carregar remove eventos pendentes; reaceite não reinstala", () => {
    saveMarketingConsent("granted");
    trackPageView("/");
    saveMarketingConsent("denied");
    assert.deepEqual(events(), []);
    assert.deepEqual(window.fbq?.queue?.at(-1), ["consent", "revoke"]);
    trackViewContent();
    trackPageView("/outra");
    saveMarketingConsent("granted");
    trackPageView("/outra");
    assert.equal(scripts.length, 1);
    assert.deepEqual(events(), [["trackSingle", pixelId, "PageView"]]);
  });
});

import { consentRequiredForCountry } from "./marketing-consent";

describe("região do aviso de cookies", () => {
  test("Brasil não precisa de aviso", () => {
    assert.equal(consentRequiredForCountry("BR"), false);
  });
  test("Europa, Reino Unido e Canadá precisam de aviso", () => {
    for (const c of ["DE", "GB", "CA"]) assert.equal(consentRequiredForCountry(c), true);
  });
  test("região desconhecida pede aviso", () => {
    for (const c of [undefined, "XX", "T1"]) assert.equal(consentRequiredForCountry(c), true);
  });
});
