import { describe, test } from "node:test";
import { strict as assert } from "node:assert";
import { FAQ_ITEMS } from "./faq";

describe("perguntas frequentes", () => {
  test("mantém as cinco dúvidas principais", () => {
    assert.equal(FAQ_ITEMS.length, 15);
    assert.deepEqual(
      FAQ_ITEMS.slice(10).map((item) => item.question),
      [
        "O Vitrine Criativa tem cálculo de frete?",
        "Ele é integrado ao catálogo do WhatsApp?",
        "Como o cliente realiza a compra?",
        "Como funciona a entrega dos produtos digitais?",
        "Posso vincular meu Pix para receber os pagamentos?",
      ],
    );
  });

  test("explica as duas formas de compra", () => {
    const purchase = FAQ_ITEMS[12]!;
    assert.equal(purchase.answer, "Você tem duas opções de venda:");
    assert.deepEqual(
      purchase.bullets?.map((bullet) => bullet.label),
      ["Compra pelo WhatsApp", "Compra diretamente pela loja"],
    );
  });

  test("não deixa resposta vazia", () => {
    for (const item of FAQ_ITEMS) {
      assert.ok(item.answer.trim().length > 0, item.question);
      for (const bullet of item.bullets ?? []) {
        assert.ok(bullet.text.trim().length > 0, bullet.label);
      }
    }
  });
});
