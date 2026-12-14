const monto = 187_000;

const billeteCienMil = 100_000;
const billeteCincuentaMil = 50_000;
const billeteVeinteMil = 20_000;
const billeteDiezMil = 10_000;
const billeteCincoMil = 5_000;
const billeteDosMil = 2_000;
const monedaMil = 1_000;

let restante = monto;
let totalPiezas = 0;

const cantidadCienMil = Math.floor(restante / billeteCienMil);
restante %= billeteCienMil;
totalPiezas += cantidadCienMil;

const cantidadCincuentaMil = Math.floor(restante / billeteCincuentaMil);
restante %= billeteCincuentaMil;
totalPiezas += cantidadCincuentaMil;

const cantidadVeinteMil = Math.floor(restante / billeteVeinteMil);
restante %= billeteVeinteMil;
totalPiezas += cantidadVeinteMil;

const cantidadDiezMil = Math.floor(restante / billeteDiezMil);
restante %= billeteDiezMil;
totalPiezas += cantidadDiezMil;