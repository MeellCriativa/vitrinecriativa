import { describe, test } from "node:test";
import { strict as assert } from "node:assert";
import {
  OFFER,
  PLANS,
  ANNUAL_PAYMENT_URL,
  LIFETIME_PAYMENT_URL,
  PAYMENT_URL,
  TITLE_TYPING_INTERVAL_MS,
  WHATSAPP_PHONE,
  WHATSAPP_PURCHASE_MESSAGE,
  WHATSAPP_PURCHASE_URL,
  WHATSAPP_URL,
  isConfiguredUrl,
} from "./sales-config";

describe("oferta vitalícia", () => {
  test("usa o checkout informado pela Meell", () => {
    assert.equal(
      PAYMENT_URL,
      "https://vitrinecriativa.link/c/meell-criativa?produto=ef77ac78-c358-41a1-8041-7df85c6eff9c&valor=b5a5a07f-04b6-420b-b0fc-83ba9903d5d3&checkout=1",
    );
  });
  test("custa R$ 69,90", () => {
    assert.equal(OFFER.priceInCents, 6990);
  });
  test("libera acesso vitalício", () => {
    assert.equal(OFFER.lifetime, true);
  });
  test("não tem mensalidade", () => {
    assert.equal(OFFER.recurring, false);
  });
  test("não permite destino vazio ou inseguro", () => {
    assert.equal(isConfiguredUrl(""), false);
    assert.equal(isConfiguredUrl("javascript:alert(1)"), false);
    assert.equal(isConfiguredUrl("https://wa.me/5511999999999"), true);
  });
});

describe("whatsapp de cadastro", () => {
  test("usa o número informado pela Meell", () => {
    assert.equal(WHATSAPP_PHONE, "5551985165608");
    assert.equal(WHATSAPP_URL, "https://wa.me/5551985165608");
  });

  test("leva a mensagem de compra pronta", () => {
    assert.equal(
      WHATSAPP_PURCHASE_MESSAGE,
      "Efetuei a compra, quero criar meu cadastro!\n\nE-mail:\nSenha:",
    );
    assert.equal(
      WHATSAPP_PURCHASE_URL,
      `${WHATSAPP_URL}?text=${encodeURIComponent(WHATSAPP_PURCHASE_MESSAGE)}`,
    );
    assert.equal(isConfiguredUrl(WHATSAPP_PURCHASE_URL), true);
  });
});

describe("máquina de escrever do título", () => {
  test("reinicia a cada 30 segundos", () => {
    assert.equal(TITLE_TYPING_INTERVAL_MS, 30_000);
  });
});

describe("planos vigentes", () => {
  test("anual custa R$ 49,90 e usa o checkout anual exato", () => {
    assert.equal(PLANS[0].priceInCents, 4990);
    assert.equal(PLANS[0].lifetime, false);
    assert.equal(PLANS[0].url, ANNUAL_PAYMENT_URL);
    assert.equal(
      ANNUAL_PAYMENT_URL,
      "https://vitrinecriativa.link/c/meell-criativa?produto=ef77ac78-c358-41a1-8041-7df85c6eff9c&valor=5622d877-3be1-419d-a868-9171d8211fbc&checkout=1",
    );
  });
  test("vitalício custa R$ 69,90 e usa seu checkout exato", () => {
    assert.equal(PLANS[1].priceInCents, 6990);
    assert.equal(PLANS[1].lifetime, true);
    assert.equal(PLANS[1].url, LIFETIME_PAYMENT_URL);
    assert.equal(
      LIFETIME_PAYMENT_URL,
      "https://vitrinecriativa.link/c/meell-criativa?produto=ef77ac78-c358-41a1-8041-7df85c6eff9c&valor=b5a5a07f-04b6-420b-b0fc-83ba9903d5d3&checkout=1",
    );
  });
});
