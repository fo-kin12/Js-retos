// compara que el caracter ingresado está entre los rangos especificados
function esDigito(caracter) {
  return caracter >= "0" && caracter <= "9";
}

// convierte un carácter en su valor numérico
function valorCaracter(caracter, posicion) {
  const c = caracter.toUpperCase();
  if (esDigito(c)) return Number(c);
  if (c === "X" && posicion === 9) return 10;
  return null;
}

// funcion principal, 
function esIsbn10Valido(isbn) {
  if (isbn.length !== 10) return false;
  let suma = 0;
  for (let i = 0; i < isbn.length; i++) {
    const valor = valorCaracter(isbn[i], i);
    if (valor === null) return false;
    suma += valor * (10 - i);
  }
  return suma % 11 === 0;
}

// Pruebas
console.assert(esDigito("5") === true, "esDigito('5')");
console.assert(esDigito("X") === false, "esDigito('X')");
console.assert(valorCaracter("7", 3) === 7, "valorCaracter('7',3)");
console.assert(valorCaracter("X", 9) === 10, "X al final");
console.assert(valorCaracter("X", 0) === null, "X al inicio");
console.assert(valorCaracter("A", 2) === null, "letra inválida");
console.assert(esIsbn10Valido("0306406152") === true, "0306406152");
console.assert(esIsbn10Valido("123456789X") === true, "123456789X");
console.assert(esIsbn10Valido("0306406153") === false, "0306406153");
console.assert(esIsbn10Valido("12345") === false, "12345");
console.assert(esIsbn10Valido("X123456789") === false, "X123456789");
console.log("Pruebas terminadas (si no hay 'Assertion failed' arriba, todo pasó)");