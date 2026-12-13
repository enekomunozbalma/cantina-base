import { conIva } from "./precio.js";

const bocadillo = 350;
const tipo = 10;
const total = conIva(bocadillo, tipo);
const euros = (total / 100).toFixed(2).replace(".", ",");

document.querySelector("#total").textContent = "Total: " + euros + " €";
