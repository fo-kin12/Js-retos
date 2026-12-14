# Odómetro del ciclista 🚴

Convierte los km y los minutos de una salida en bici en un resumen.

- **Entradas:** `km` (≥ 0) y `minutos` (> 0)
- **Salida:** `Recorrido: 42.5 km (26.41 mi) | Duración: 2 h 5 min | Velocidad: 20.4 km/h`
- **Restricciones:** sin `if` ni ciclos, solo `let`/`const` y un solo template literal

## Fórmulas

```
millas    <- REDON(km * 0.621371 * 100) / 100
horas     <- TRUNC(minutos / 60)
minRestan <- minutos MOD 60
velocidad <- REDON(km / (minutos / 60) * 10) / 10
```

## Solución

Calculo cada valor con las fórmulas (`Math.round`, `Math.floor` y `%`) y armo el resumen en un template literal.

**Traza (42.5 km, 125 min):** 42.5 × 0.621371 = **26.41 mi** · 125 / 60 → **2 h** · 125 % 60 = **5 min** · 42.5 / 2.083 = **20.4 km/h**

## Pruebas (`node index.js`)

| km | min | Esperado | Obtenido |
|----|-----|----------|----------|
| 42.5 | 125 | 26.41 mi · 2 h 5 min · 20.4 km/h | ✅ igual |
| 10 | 60 | 6.21 mi · 1 h 0 min · 10 km/h | ✅ igual |
| 0 | 45 | 0 mi · 0 h 45 min · 0 km/h | ✅ igual |
| 100 | 200 | 62.14 mi · 3 h 20 min · 30 km/h | ✅ igual |
| 5.75 | 17 | 3.57 mi · 0 h 17 min · 20.3 km/h | ✅ igual |

## Complejidad

O(1) en tiempo y espacio: siempre hago las mismas operaciones con las mismas variables.
