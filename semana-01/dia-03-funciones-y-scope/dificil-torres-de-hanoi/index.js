const crearContador = () => {
  let movimientos = 0;
  return {
    incrementar: () => ++movimientos,
    valor: () => movimientos,
  };
};

const hanoi = (n, origen, destino, auxiliar, alMover) => {
  if (n === 0) return;
  hanoi(n - 1, origen, auxiliar, destino, alMover);
  alMover(n, origen, destino);
  hanoi(n - 1, auxiliar, destino, origen, alMover);
};

const jugar = (n, imprimir) => {
  if (!Number.isInteger(n) || n < 0 || n > 20) {
    console.error("n debe ser un entero entre 0 y 20");
    return;
  }

  const contador = crearContador();
  const narrar = imprimir && n <= 10;

  hanoi(n, "A", "C", "B", (disco, de, a) => {
    contador.incrementar();
    if (narrar) console.log(`Mover disco ${disco} de ${de} a ${a}`);
  });

  console.assert(contador.valor() === 2 ** n - 1, `Esperaba ${2 ** n - 1} movimientos`);
  console.log(`Total: ${contador.valor()}`);
};

jugar(1, true);
jugar(3, true);
jugar(0, true);
jugar(20, false);
