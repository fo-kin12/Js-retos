const km = 42.5;
const minutos = 125;
const millasPorKm = 0.621371;
const minutosPorHora = 60;
const millas = Math.round(km * millasPorKm * 100) / 100
const horas = Math.floor(minutos / minutosPorHora);
const minutosRestantes = minutos % minutosPorHora;
const horasDecimales = minutos / minutosPorHora;
const velocidadKmH = Math.round((km / horasDecimales) * 10) / 10;
const resumen = `Recorrido: ${km} km (${millas} mi) | Duración: ${horas} h ${minutosRestantes} min | Velocidad: ${velocidadKmH} km/h`;
console.log(resumen);


