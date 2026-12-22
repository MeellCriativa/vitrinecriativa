import { strict as assert } from "node:assert";
import { describe, test } from "node:test";
import { appendCampaignParams } from "./campaign-attribution";

describe("atribuição de campanhas", () => {
  test("preserva UTMs e mantém os parâmetros do checkout", () => {
    const result = new URL(
      appendCampaignParams(
        "https://checkout.example/pagar?produto=publico&checkout=1",
        "?utm_source=instagram&utm_medium=paid_social&utm_campaign=lancamento&utm_content=reel_1&utm_term=loja_digital",
      ),
    );

    assert.equal(result.searchParams.get("produto"), "publico");
    assert.equal(result.searchParams.get("checkout"), "1");
    assert.deepEqual(
      ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term"].map((key) =>
        result.searchParams.get(key),
      ),
      ["instagram", "paid_social", "lancamento", "reel_1", "loja_digital"],
    );
  });

  test("não envia dados que não sejam parâmetros de campanha nem valores suspeitos", () => {
    const result = new URL(
      appendCampaignParams(
        "https://checkout.example/pagar",
        "?utm_source=facebook&utm_content=cliente%40email.com&email=pessoa%40example.org&token=secreto",
      ),
    );

    assert.equal(result.searchParams.get("utm_source"), "facebook");
    assert.equal(result.searchParams.has("utm_content"), false);
    assert.equal(result.searchParams.has("email"), false);
    assert.equal(result.searchParams.has("token"), false);
  });

  test("não altera destinos sem HTTPS", () => {
    assert.equal(
      appendCampaignParams("http://checkout.example/pagar", "?utm_source=instagram"),
      "http://checkout.example/pagar",
    );
  });
});
