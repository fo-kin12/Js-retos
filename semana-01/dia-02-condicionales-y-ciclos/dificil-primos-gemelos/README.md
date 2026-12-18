# Reto Difícil: Primos gemelos

## Descripción

Este reto consiste en desarrollar un algoritmo que encuentre todas las parejas de números primos gemelos hasta un límite N.

Dos números son primos gemelos cuando ambos son números primos y su diferencia es exactamente 2. Por ejemplo: (3, 5), (5, 7) y (11, 13).

El objetivo es practicar ciclos anidados, condicionales, optimización de algoritmos y medición de operaciones.

## Entradas

- Un número ingresado mediante `prompt()`.
- Debe ser un número entero.
- Debe estar entre 2 y 100000.

## Salidas

- Las parejas de números primos gemelos encontradas.
- La cantidad total de parejas.
- El número de operaciones realizadas durante las comprobaciones de divisibilidad.
- Un mensaje de entrada inválida cuando el número no cumple las condiciones.

## Restricciones

- No utilizar funciones.
- No utilizar arreglos.
- Resolver el problema mediante ciclos y variables.
- Utilizar ciclos `for` anidados.
- Utilizar `break` y `continue`.
- Comprobar divisores solamente hasta la raíz cuadrada del número.
- Llevar un contador de operaciones llamado `operaciones`.
- El límite máximo permitido es 100000.

## Solución implementada

La solución utiliza ciclos anidados para identificar los números primos y comprobar si forman parejas gemelas.

### 1. Validación de entrada

Se solicita un número mediante `prompt()` y se convierte a tipo numérico utilizando `Number()`.

Después se comprueba que sea un entero mediante `Number.isInteger()` y que esté dentro del rango permitido.

La condición utilizada es:

`!Number.isInteger(Numero) || Numero < 2 || Numero > 100000`

Si la entrada no cumple estas condiciones, se muestra un mensaje de error.

### 2. Inicialización de variables

Se utilizan tres variables:

- `operaciones`: cuenta las divisiones realizadas durante las comprobaciones de primalidad.
- `parejas`: cuenta las parejas de primos gemelos encontradas.
- `salida`: almacena las parejas encontradas mediante concatenación de strings.

### 3. Recorrido de números

Se utiliza un ciclo `for` que comienza en 2 y recorre los números mientras `par + 2 <= Numero`.

Esto permite garantizar que el segundo número de cada pareja no supere el límite N.

También se utiliza `continue` para saltar los números pares mayores que 2, ya que no pueden ser primos.

### 4. Comprobación de primalidad

Para determinar si un número es primo se utiliza una variable booleana llamada `parEsPrimo`.

Se prueba si el número tiene divisores comenzando desde 2, mediante un ciclo `for`.

La condición del ciclo es:

`divisor * divisor <= par`

Esto permite comprobar divisores únicamente hasta la raíz cuadrada del número.

En cada intento se incrementa `operaciones`.

Si se encuentra un divisor exacto, se cambia la variable booleana a `false` y se utiliza `break` para terminar el ciclo.

### 5. Comprobación de la pareja gemela

Cuando el primer número es primo, se obtiene el segundo número sumándole 2:

`const gemelo = par + 2;`

Después se realiza nuevamente la comprobación de primalidad utilizando otro ciclo `for`.

Si ambos números son primos, se concatenan a la variable `salida` y se incrementa el contador `parejas`.

### 6. Resultado final

Al terminar el recorrido:

- Si no se encontraron parejas, se muestra `Sin parejas`.
- Si se encontraron parejas, se muestran todas en el formato solicitado.
- Se imprime la cantidad de parejas.
- Se imprime el número de operaciones realizadas.

## Traza de ejemplo

Entrada: `20`

El algoritmo recorre los números desde 2 hasta 18, comprobando que cada pareja cumpla las condiciones.

| Primer número | Segundo número | ¿Son primos? | ¿Es pareja gemela? |
|---:|---:|---|---|
| 2 | 4 | No ambos | No |
| 3 | 5 | Sí | Sí |
| 5 | 7 | Sí | Sí |
| 7 | 9 | No ambos | No |
| 11 | 13 | Sí | Sí |
| 13 | 15 | No ambos | No |
| 17 | 19 | Sí | Sí |

Resultado:

`(3, 5) (5, 7) (11, 13) (17, 19)`

Parejas: 4.

Operaciones: 25.

## Pruebas

Se verificaron los ejemplos del enunciado y dos casos adicionales.

| Caso | Entrada | Resultado esperado | Resultado obtenido |
|---|---:|---|---|
| Ejemplo principal | 20 | 4 parejas | 4 parejas |
| Límite pequeño | 6 | (3, 5) · 1 pareja | (3, 5) · 1 pareja |
| Caso borde | 4 | Sin parejas · 0 | Sin parejas · 0 |
| Entrada inválida | 1 | Mensaje de error | Mensaje de error |
| Caso propio | 10 | 2 parejas | 2 parejas |
| Caso propio | 30 | 4 parejas | 4 parejas |

## Medición de operaciones

Se ejecutó el algoritmo con diferentes valores de N para observar cómo aumenta la cantidad de operaciones.

| N | Operaciones |
|---:|---:|
| 100 | 261 |
| 1.000 | 5.904 |
| 10.000 | 131.324 |

Las operaciones corresponden a los intentos de división realizados en los ciclos internos. No se cuentan las comparaciones, asignaciones ni operaciones aritméticas.

## Depuración con DevTools

Para observar el funcionamiento interno del algoritmo se utilizó el depurador del navegador.

Procedimiento:

1. Abrir las herramientas de desarrollador del navegador con `F12`.
2. Entrar en la pestaña **Sources**.
3. Buscar el archivo `index.js`.
4. Colocar un breakpoint dentro de alguno de los ciclos internos, en la línea donde se incrementa `operaciones`.
5. Ejecutar el programa e ingresar un número.
6. Agregar las siguientes variables al panel **Watch**:
   - `par`
   - `gemelo`
   - `divisor`
   - `operaciones`
7. Utilizar los controles de ejecución para observar cómo cambian los valores.

**Captura de pantalla:**

[Insertar aquí la captura del breakpoint con el panel Watch mostrando las variables del algoritmo].

## Complejidad algorítmica

### Complejidad temporal: O(N · √N)

El ciclo externo recorre una cantidad proporcional a N.

Dentro de este recorrido se realizan comprobaciones de primalidad mediante ciclos que prueban divisores solamente hasta la raíz cuadrada de cada número.

Por esta razón, el costo máximo de las comprobaciones es proporcional a:

`O(N · √N)`

La optimización consiste en no probar todos los posibles divisores hasta el número completo, sino solamente hasta su raíz cuadrada.

Además, se utiliza `continue` para evitar comprobar los números pares mayores que 2 y `break` para detener las comprobaciones cuando se encuentra un divisor.

### Complejidad espacial: O(1)

El algoritmo utiliza una cantidad constante de variables:

- `Numero`
- `operaciones`
- `parejas`
- `salida`
- `par`
- `divisor`
- `gemelo`
- Variables booleanas para comprobar la primalidad.

No utiliza arreglos ni estructuras de datos adicionales.

Por lo tanto, el espacio auxiliar es constante.

**Nota:** La variable `salida` almacena los resultados mediante concatenación de strings, por lo que el espacio total ocupado por el resultado puede crecer con la cantidad de parejas encontradas. La complejidad espacial auxiliar del algoritmo es O(1).