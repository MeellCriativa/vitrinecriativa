import { describe, test } from "node:test";
import { strict as assert } from "node:assert";
import { OFFER, isConfiguredUrl } from "./sales-config";

describe("oferta vitalícia", () => {
  test("custa R$ 49,90", () => {
    assert.equal(OFFER.priceInCents, 4990);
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
