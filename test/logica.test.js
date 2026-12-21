import assert from "node:assert/strict";
import test from "node:test";
import{ conIva, sumar } from "../src/precio.js";
test("aplica el 21 por ciento", () => {   // "Nombre", funcion
  assert.equal(conIva(10000, 21), 12100); // LLamada, resultado
});
test("rechaza un tipo negativo", () => {
  assert.throws(() => conIva(100,-1));
});
test("Envía dos numeros", () => {
  assert.equal(sumar(1,2),3);
});
test("rechaza que no sea un numero uno de los dos operadores", () => {
  assert.throws(() => sumar(1,"a"));
});