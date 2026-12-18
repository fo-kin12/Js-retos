const Numero = Number(prompt("Ingresa un numero"));

if (!Number.isInteger(Numero) || Numero < 2 || Numero > 100000) {
  console.log("Entrada inválida: el numero debe ser un entero entre 2 y 100000.");
} else {
  let operaciones = 0;
  let parejas = 0;
  let salida = "";

  for (let par = 2; par + 2 <= Numero; par++) {
    if (par > 2 && par % 2 === 0) continue;

    let parEsPrimo = true;
    for (let divisor = 2; divisor * divisor <= par; divisor++) {
      operaciones++;
      if (par % divisor === 0) { parEsPrimo = false; break; }
    }
    if (!parEsPrimo) continue;

    const gemelo = par + 2;
    let gemeloEsPrimo = true;
    for (let divisor = 2; divisor * divisor <= gemelo; divisor++) {
      operaciones++;
      if (gemelo % divisor === 0) { gemeloEsPrimo = false; break; }
    }

    if (gemeloEsPrimo) {
      salida += "(" + par + ", " + gemelo + ") ";
      parejas++;
    }
  }

  if (parejas === 0) salida = "Sin parejas";
  console.log(salida.trim() + " · Parejas: " + parejas);
  console.log("Operaciones: " + operaciones);
}