# Días del mes

Programa que pide un mes y un año, y muestra cuántos días tiene ese mes, teniendo en cuenta si el año es bisiesto.

## Entrada

- `mes`: número entero entre 1 y 12.
- `ano`: número entero mayor que 0.

## Solución

1. Pido el mes y el año con `prompt()` y los convierto con `Number()`.
2. Valido que sean números, que sean enteros y que estén en el rango correcto.
3. Calculo si el año es bisiesto: divisible entre 4 y no entre 100, o divisible entre 400.
4. Con un `switch` agrupo los meses de 31 y de 30 días, y para febrero uso un ternario: 29 días si es bisiesto, 28 si no.

## Pruebas

| Mes | Año | Resultado esperado |
|---:|---:|---|
| 1 | 2025 | 31 dias |
| 4 | 2025 | 30 dias |
| 2 | 2024 | 29 dias |
| 2 | 1900 | 28 dias |
| 2 | 2000 | 29 dias |
| 13 | 2025 | Error: el mes debe estar entre 1 y 12 |
