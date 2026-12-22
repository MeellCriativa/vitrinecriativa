import { strict as assert } from "node:assert";
import { describe, test } from "node:test";
import { FAQ_ITEMS } from "./faq";

describe("perguntas frequentes", () => {
  test("explica a diferença entre abrir o checkout e a forma de finalizar", () => {
    const text = FAQ_ITEMS.map((item) => `${item.question} ${item.answer}`).join(" ");
    assert.match(text, /os dois links abrem a página de checkout/i);
    assert.match(text, /Anual.*WhatsApp/s);
    assert.match(text, /Vitalício.*Pix/s);
  });

  test("informa entrega por e-mail e não promete suporte 24 horas", () => {
    const support = FAQ_ITEMS.find((item) => item.question === "Como funciona o suporte?");
    const lifetime = FAQ_ITEMS.find(
      (item) => item.question === "Como recebo o acesso depois de comprar?",
    );
    assert.match(support?.answer ?? "", /não há promessa de atendimento 24 horas/i);
    assert.match(lifetime?.answer ?? "", /enviado por e-mail após a confirmação/i);
  });

  test("não deixa respostas vazias", () => {
    for (const item of FAQ_ITEMS) assert.ok(item.answer.trim().length > 0, item.question);
  });
});
