import assert from "node:assert/strict";
import test from "node:test";
import{ conIva } from "../src/precio.js";
test("aplica el 21 por ciento", () => {   // "Nombre", funcion
  assert.equal(conIva(10000, 21), 12100); // LLamada, resultado
});
test("rechaza un tipo negativo", () => {
  assert.throws(() => conIva(100,-1));
});