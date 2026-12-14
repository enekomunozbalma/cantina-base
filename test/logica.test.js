import assert from "node:assert/strict";
import test from "node:test";
import { conIva } from "../src/precio.js" ;
    test ("aplica el 21 porciento", () =>{
        assert.equal(conIva(10000, 21),12100);
    });
    test("rechaza un tipo negativo" , () => {
        assert.throws(() => conIva(100, -1));
        
    });