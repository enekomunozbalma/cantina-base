// Precio en céntimos, para no pelearnos con los decimales.
export function conIva(centimos, tipo) {
  if (centimos < 0 || tipo < 0) {
    throw new Error("precio y tipo no pueden ser negativos");
  }
  return Math.round(centimos * (100 + tipo) / 100);
}

export function suma(operA, operB) {
  if (isNaN(operA) || isNaN(operB)) {
    throw new Error("Los operandos tienen que ser números");
  }
  return operA+operB;
}
