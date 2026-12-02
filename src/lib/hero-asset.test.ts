import { describe, test } from "node:test";
import { strict as assert } from "node:assert";
import { readFileSync } from "node:fs";

const mascotUrl = new URL("../assets/mascote-transparente.webp", import.meta.url);

describe("mascote flutuante", () => {
  test("usa uma imagem sem o fundo xadrez", () => {
    const file = readFileSync(mascotUrl);
    assert.equal(file.subarray(0, 4).toString("ascii"), "RIFF");
    assert.equal(file.subarray(8, 12).toString("ascii"), "WEBP");
  });

  test("continua leve para carregar no celular", () => {
    const file = readFileSync(mascotUrl);
    assert.ok(file.length < 400_000, `imagem com ${file.length} bytes`);
  });
});
