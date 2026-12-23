import { strict as assert } from "node:assert";
import { describe, test } from "node:test";
import { FAQ_ITEMS } from "./faq";

describe("perguntas frequentes", () => {
  test("apresenta somente a oferta vitalícia de R$ 49,90", () => {
    const text = FAQ_ITEMS.map((item) => `${item.question} ${item.answer}`).join(" ");
    assert.match(text, /Vitalício custa R\$ 49,90/);
    assert.doesNotMatch(text, /anual|69,90/i);
    assert.match(text, /botão de compra abre o checkout do plano Vitalício/i);
  });

  test("informa entrega por e-mail e o suporte 24 horas no Vitalício", () => {
    const support = FAQ_ITEMS.find((item) => item.question === "Como funciona o suporte?");
    const lifetime = FAQ_ITEMS.find(
      (item) => item.question === "Como recebo o acesso depois de comprar?",
    );
    assert.match(support?.answer ?? "", /Vitalício inclui suporte 24 horas/i);
    assert.match(lifetime?.answer ?? "", /enviado por e-mail após a confirmação/i);
  });

  test("não deixa respostas vazias", () => {
    for (const item of FAQ_ITEMS) assert.ok(item.answer.trim().length > 0, item.question);
  });
});
