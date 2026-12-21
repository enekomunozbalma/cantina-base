// Test unitarios

import assert from "node:assert/strict"; 
import test from "node:test"; 
import { conIva, suma } from "../src/precio.js";
test("aplica el 21 por ciento", () => {
    assert.equal(conIva(10000, 21), 12100);
}); 
test("rechaza un tipo negativo", () => {
    assert.throws(() => conIva(100, -1)); 
}); 

test("rechaza un tipo negativo", () => {
    assert.throws(() => suma(-100, "b")); 
}); 
test("Suma dos enteros", () => {
    assert.equal(suma(100, 50), 150); 
}); 

