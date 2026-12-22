import { strict as assert } from "node:assert";
import { afterEach, beforeEach, describe, test } from "node:test";
import { getMarketingConsent, saveMarketingConsent } from "./marketing-consent";
import {
  getPixelId,
  initMetaPixel,
  trackConfirmedConversion,
  trackInitiateCheckout,
  trackPageView,
  trackVerifiedPurchase,
  trackViewContent,
} from "./meta-pixel";

const pixelId = "1616946365350921";
const id = "d92bd7ca-bb03-4249-90c7-ff43d1a08e14";
const config = {
  VITE_META_PIXEL_ID: pixelId,
  VITE_SUPABASE_URL: "https://checkout.example",
  VITE_SUPABASE_PUBLISHABLE_KEY: "test-only",
};
const originalEnv = Object.fromEntries(Object.keys(config).map((key) => [key, process.env[key]]));
const realFetch = globalThis.fetch;
const receipt = {
  success: true,
  order_id: id,
  payment_status: "approved",
  settled: true,
  currency: "BRL",
  total: 41.9,
};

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
    Object.assign(process.env, config);
    stored.clear();
    scripts.length = 0;
    browser();
    globalThis.fetch = async () => {
      throw new Error("Network disabled");
    };
  });
  afterEach(() => {
    Reflect.deleteProperty(globalThis, "window");
    Reflect.deleteProperty(globalThis, "document");
    for (const [key, value] of Object.entries(originalEnv)) {
      if (value === undefined) delete process.env[key];
      else process.env[key] = value;
    }
    globalThis.fetch = realFetch;
  });

  test("default, recusa, GPC e DNT não carregam nem enfileiram o Pixel", async () => {
    assert.equal(getMarketingConsent(), "undecided");
    trackPageView("/");
    trackViewContent();
    assert.equal(trackInitiateCheckout({ name: "Anual", priceInCents: 4990 }), false);
    saveMarketingConsent("denied");
    browser();
    assert.equal(getMarketingConsent(), "denied");
    assert.equal(await trackConfirmedConversion({ event: "Lead", id }), false);
    globalThis.fetch = async () => assert.fail("não consultar pedido sem consentimento");
    assert.equal(await trackVerifiedPurchase(id, "sessao"), false);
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

  test("cada resultado de cadastro/checkout conta uma vez, sem campos livres nem atalho para Purchase", async () => {
    saveMarketingConsent("granted");
    for (const event of ["Lead", "InitiateCheckout", "AddPaymentInfo"] as const) {
      assert.equal(await trackConfirmedConversion({ event, id: "cliente@example.org" }), false);
      assert.equal(await trackConfirmedConversion({ event, id }), true);
      assert.equal(await trackConfirmedConversion({ event, id }), false);
      assert.deepEqual(events().at(-1), [
        "trackSingle",
        pixelId,
        event,
        {},
        { eventID: `${event}:${id}` },
      ]);
    }
    assert.equal(
      // @ts-expect-error Simula entrada de JS fora do contrato TypeScript.
      await trackConfirmedConversion({ event: "Purchase", id, paymentStatus: "approved" }),
      false,
    );
  });

  test("Purchase exige consulta bem-sucedida do pedido correto e total positivo em BRL", async () => {
    saveMarketingConsent("granted");
    assert.equal(await trackVerifiedPurchase(id, "sessao"), false); // offline
    for (const overrides of [
      ...["pending", "authorized", "refunded", "disputed", "failed", "cancelled"].map(
        (payment_status) => ({ payment_status }),
      ),
      { success: false },
      { settled: false },
      { order_id: "outro" },
      { currency: "USD" },
      { total: undefined },
      { total: null },
      { total: 0 },
      { total: -2 },
    ]) {
      globalThis.fetch = async () => Response.json({ ...receipt, ...overrides });
      assert.equal(await trackVerifiedPurchase(id, "sessao"), false);
    }
    globalThis.fetch = async () => Response.json(receipt, { status: 403 });
    assert.equal(await trackVerifiedPurchase(id, "sessao"), false);
    assert.deepEqual(events(), []);
    for (const payment_status of ["approved", "captured"]) {
      stored.clear();
      browser();
      saveMarketingConsent("granted");
      globalThis.fetch = async (url, init) => {
        assert.equal(
          String(url),
          "https://checkout.example/functions/v1/payments?action=payment_status",
        );
        assert.deepEqual(JSON.parse(String(init?.body)), {
          order_id: id,
          checkout_token: "sessao",
        });
        return Response.json({ ...receipt, payment_status });
      };
      assert.deepEqual(
        await Promise.all([
          trackVerifiedPurchase(id, "sessao"),
          trackVerifiedPurchase(id, "sessao"),
        ]),
        [true, false],
      );
      assert.deepEqual(events(), [
        [
          "trackSingle",
          pixelId,
          "Purchase",
          { value: 41.9, currency: "BRL" },
          { eventID: `Purchase:${id}` },
        ],
      ]);
      browser();
      assert.equal(await trackVerifiedPurchase(id, "sessao"), false);
    }
  });

  test("consentimento retirado durante a confirmação impede Purchase", async () => {
    saveMarketingConsent("granted");
    globalThis.fetch = async () => {
      saveMarketingConsent("denied");
      return Response.json(receipt);
    };
    assert.equal(await trackVerifiedPurchase(id, "sessao"), false);
    assert.equal(scripts.length, 0);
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
