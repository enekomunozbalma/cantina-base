// Precio en céntimos, para no pelearnos con los decimales.
export function conIva(centimos, tipo) {
  if (centimos < 0 || tipo < 0) {
    throw new Error("precio y tipo no pueden ser negativos");
  }
  return Math.round(centimos * (100 + tipo) / 100);
}

export function sumar(operador1,operador2) {
  if (isNaN(operador1) || isNaN(operador2)) {
    throw new Error("Uno de los dos operadores NO es un numero");
  }
  return operador1 + operador2;
}
