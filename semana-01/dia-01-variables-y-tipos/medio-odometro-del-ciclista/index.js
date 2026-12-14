// Reto medio · Odómetro del ciclista
// Entradas: cámbialas para probar cada caso (hoy no se validan)
const km = 42.5;
const minutos = 125;

// Constantes del problema
const millasPorKm = 0.621371;
const minutosPorHora = 60;

// Conversión a millas, redondeada a 2 decimales
const millas = Math.round(km * millasPorKm * 100) / 100;

// Duración: horas completas y minutos sobrantes
const horas = Math.floor(minutos / minutosPorHora);
const minutosRestantes = minutos % minutosPorHora;

// Velocidad promedio en km/h, redondeada a 1 decimal
const horasDecimales = minutos / minutosPorHora;
const velocidadKmH = Math.round((km / horasDecimales) * 10) / 10;

// Resumen en un único template literal
const resumen = `Recorrido: ${km} km (${millas} mi) | Duración: ${horas} h ${minutosRestantes} min | Velocidad: ${velocidadKmH} km/h`;

console.log(resumen);
