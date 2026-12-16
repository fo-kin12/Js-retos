# JS Retos

Un cajero automático necesita entregar una cantidad de dinero utilizando la menor cantidad posible de billetes y monedas. Para esto se tienen diferentes denominaciones y se debe calcular cuántas unidades se necesitan de cada una.

## Objetivo

- Resolver el desglose de un monto de dinero utilizando división entera, residuo y asignación compuesta.
- Aplicar la estrategia voraz, empezando por la denominación de mayor valor.
- Calcular el total de billetes y monedas entregados.

## Análisis del problema

La idea es empezar con el monto ingresado y dividirlo entre cada denominación, comenzando por la más grande.

Después de calcular cuántos billetes se necesitan, se actualiza el valor restante utilizando el operador `%=` para continuar con la siguiente denominación.

### Fórmulas de cálculo

- Cantidad de billetes = `Math.floor(restante / denominacion)`
- Nuevo restante = `restante % denominacion`
- Total de piezas = suma de todas las cantidades obtenidas.

### Pseudocódigo (PSeInt)

```text
Algoritmo CajeroSinCiclos

    Definir monto, restante, totalPiezas Como Entero
    Definir cantidadCienMil, cantidadCincuentaMil Como Entero
    Definir cantidadVeinteMil, cantidadDiezMil Como Entero
    Definir cantidadCincoMil, cantidadDosMil, cantidadMil Como Entero

    monto <- 187000
    restante <- monto
    totalPiezas <- 0

    cantidadCienMil <- Trunc(restante / 100000)
    restante <- restante MOD 100000
    totalPiezas <- totalPiezas + cantidadCienMil

    cantidadCincuentaMil <- Trunc(restante / 50000)
    restante <- restante MOD 50000
    totalPiezas <- totalPiezas + cantidadCincuentaMil

    cantidadVeinteMil <- Trunc(restante / 20000)
    restante <- restante MOD 20000
    totalPiezas <- totalPiezas + cantidadVeinteMil

    cantidadDiezMil <- Trunc(restante / 10000)
    restante <- restante MOD 10000
    totalPiezas <- totalPiezas + cantidadDiezMil

    cantidadCincoMil <- Trunc(restante / 5000)
    restante <- restante MOD 5000
    totalPiezas <- totalPiezas + cantidadCincoMil

    cantidadDosMil <- Trunc(restante / 2000)
    restante <- restante MOD 2000
    totalPiezas <- totalPiezas + cantidadDosMil

    cantidadMil <- Trunc(restante / 1000)
    restante <- restante MOD 1000
    totalPiezas <- totalPiezas + cantidadMil

    Escribir "Total de piezas: ", totalPiezas

FinAlgoritmo
```

## Entrada

Una constante llamada `monto`, que representa la cantidad de dinero que se va a retirar.

- Debe ser un número entero mayor o igual a cero.
- Debe ser múltiplo de 1.000.

## Salida

Siete líneas mostrando la cantidad de billetes y monedas de cada denominación, y una línea final con el total de piezas.

## Restricciones

- No utilizar ciclos ni arreglos.
- No utilizar condicionales.
- Utilizar `const` para las denominaciones y el monto.
- Utilizar `let` para las variables que cambian durante los cálculos.
- Utilizar `Math.floor()` para obtener la cantidad de billetes.
- Utilizar `%=` para actualizar el monto restante.
- Utilizar `+=` para sumar el total de piezas.
- Mostrar el resultado con un único template literal.

## Solución explicada paso a paso

1. Primero declaro el monto que se quiere retirar y las constantes con cada una de las denominaciones disponibles.

2. Creo la variable `restante` para guardar el dinero que todavía falta por desglosar y `totalPiezas` para llevar la suma de los billetes y monedas.

3. Empiezo con el billete de 100.000 y utilizo `Math.floor()` para calcular cuántos caben en el monto disponible.

4. Actualizo el restante con `%=` para quitar el valor que ya fue desglosado.

5. Repito el mismo procedimiento con las demás denominaciones, desde 50.000 hasta 1.000.

6. Finalmente sumo todas las cantidades en `totalPiezas` y utilizo un template literal para mostrar el resultado.

## Traza del ejemplo 187000

Para este ejemplo, el monto inicial es de 187.000 pesos.

| Denominación | Operación | Cantidad | Restante |
|---|---|---:|---:|
| 100.000 | 187.000 / 100.000 | 1 | 87.000 |
| 50.000 | 87.000 / 50.000 | 1 | 37.000 |
| 20.000 | 37.000 / 20.000 | 1 | 17.000 |
| 10.000 | 17.000 / 10.000 | 1 | 7.000 |
| 5.000 | 7.000 / 5.000 | 1 | 2.000 |
| 2.000 | 2.000 / 2.000 | 1 | 0 |
| 1.000 | 0 / 1.000 | 0 | 0 |

**Resultado final:**

```text
100.000 x1
50.000 x1
20.000 x1
10.000 x1
5.000 x1
2.000 x1
1.000 x0
Total de piezas: 6
```

## Tabla de pruebas

| Caso de prueba | Monto | Resultado esperado |
|---|---:|---|
| Prueba 1 | 187.000 | 1 de 100.000, 1 de 50.000, 1 de 20.000, 1 de 10.000, 1 de 5.000 y 1 de 2.000. Total: 6 |
| Prueba 2 | 9.000 | 1 de 5.000 y 2 de 2.000. Total: 3 |
| Caso borde | 0 | Todas las denominaciones en 0. Total: 0 |
| Caso borde | 1.000 | 1 de 1.000. Total: 1 |
| Prueba propia | 15.000 | 1 de 10.000 y 1 de 5.000. Total: 2 |
| Prueba propia | 278.000 | 2 de 100.000, 1 de 50.000, 1 de 20.000, 1 de 5.000, 1 de 2.000 y 1 de 1.000. Total: 7 |

## Estrategia voraz

La estrategia voraz consiste en elegir siempre la opción de mayor valor que se pueda utilizar en cada paso.

En este ejercicio comienzo con los billetes de 100.000 y voy bajando de denominación hasta llegar a la moneda de 1.000.

Este método funciona con las denominaciones propuestas porque siguen una secuencia de valores que permite obtener el menor número de piezas al elegir primero los valores más grandes. De esta manera, se evita utilizar varios billetes pequeños cuando se puede entregar uno de mayor valor.

## Complejidad temporal y espacial (Big O)

| Tipo de complejidad | Notación Big O | Justificación |
|---|---|---|
| Temporal | O(1) | Se realizan siempre siete cálculos, uno por cada denominación. No se utilizan ciclos ni recorridos. |
| Espacial | O(1) | Se utilizan variables para guardar el monto, el restante, las cantidades y el total. La memoria utilizada siempre es constante. |