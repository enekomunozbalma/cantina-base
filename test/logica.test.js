import assert from "node:assert/strict";
import test from "node:test";
import { conIva, sumar } from "../src/precio.js";
test("aplica el 21 por ciento", () => {
    assert.equal(conIva(10000, 21), 12100);
});
test("rechaza un tipo negativo", () => {
    assert.throws(() => conIva(100, -1));
});
test('suma correctamente', () => {
    assert.equal(sumar(10, 20), 30);
});
test('rechaza valores no númericos', () => {
    assert.throws(() => sumar("hola", 3));
});

