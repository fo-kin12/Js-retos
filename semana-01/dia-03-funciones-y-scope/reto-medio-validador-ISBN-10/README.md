# Reto Medio: Validador ISBN-10

## Descripción

Este reto consiste en desarrollar un algoritmo que permita validar números ISBN-10 mediante funciones independientes.

El objetivo es descomponer el problema en funciones pequeñas, aplicando funciones con retorno, parámetros, ciclos, funciones puras y separación de responsabilidades.

## Entradas

- Un string llamado `isbn` sin guiones.
- Debe contener exactamente 10 caracteres.
- Los primeros 9 caracteres deben ser dígitos entre 0 y 9.
- El último carácter puede ser un dígito o la letra X.

## Salidas

- `true`: cuando el ISBN cumple las condiciones de validación.
- `false`: cuando el ISBN es incorrecto.

## Restricciones

- No utilizar arreglos.
- No utilizar métodos avanzados de strings.
- No utilizar variables globales.
- Cada función debe tener una sola responsabilidad.
- Utilizar un ciclo `for` para recorrer el ISBN.
- Utilizar `console.assert` para comprobar los resultados.
- La letra X representa el valor 10 y solamente puede aparecer en la última posición.

## Solución implementada

La solución está dividida en tres funciones:

### 1. esDigito(caracter)

Comprueba si el carácter recibido se encuentra entre `"0"` y `"9"`.

Para realizar esta comprobación utiliza los operadores `>=` y `<=`.

Retorna:
- `true` si el carácter es un dígito.
- `false` si no es un dígito.

### 2. valorCaracter(caracter, posicion)

Convierte un carácter en su valor numérico.

Primero utiliza `toUpperCase()` para convertir el carácter a mayúscula.

Después realiza las siguientes comprobaciones:

- Si es un dígito, utiliza `Number()` para convertirlo a número.
- Si es `"X"` y está en la posición 9, retorna 10.
- Si no cumple ninguna condición, retorna `null`.

Esta función permite controlar que la X solamente sea válida al final del ISBN.

### 3. esIsbn10Valido(isbn)

Es la función principal encargada de validar el ISBN completo.

Su funcionamiento es el siguiente:

1. Comprueba que el ISBN tenga exactamente 10 caracteres. Si no cumple esta condición, retorna `false`.
2. Inicializa la variable `suma` en cero.
3. Utiliza un ciclo `for` para recorrer cada posición del ISBN.
4. Obtiene el valor de cada carácter llamando a `valorCaracter()`.
5. Si el carácter no es válido, retorna `false`.
6. Multiplica cada valor por su peso correspondiente utilizando la operación `valor * (10 - i)`.
7. Acumula los resultados en la variable `suma`.
8. Finalmente, comprueba si la suma es divisible entre 11.

La condición utilizada es:

`return suma % 11 === 0;`

Si el residuo es cero, el ISBN es válido.

## Traza de ejemplo

Entrada: `0306406152`

| Posición | Carácter | Peso | Multiplicación |
|---:|---:|---:|---:|
| 0 | 0 | 10 | 0 |
| 1 | 3 | 9 | 27 |
| 2 | 0 | 8 | 0 |
| 3 | 6 | 7 | 42 |
| 4 | 4 | 6 | 24 |
| 5 | 0 | 5 | 0 |
| 6 | 6 | 4 | 24 |
| 7 | 1 | 3 | 3 |
| 8 | 5 | 2 | 10 |
| 9 | 2 | 1 | 2 |
| | | **Total** | **132** |

Comprobación:

`132 % 11 === 0`

Resultado: `true`.

## Pruebas con console.assert

Se implementaron pruebas para verificar individualmente el funcionamiento de las tres funciones.

| Función | Caso de prueba | Resultado esperado |
|---|---|---|
| esDigito | `"5"` | true |
| esDigito | `"X"` | false |
| valorCaracter | `"7", 3` | 7 |
| valorCaracter | `"X", 9` | 10 |
| valorCaracter | `"X", 0` | null |
| valorCaracter | `"A", 2` | null |
| esIsbn10Valido | `"0306406152"` | true |
| esIsbn10Valido | `"123456789X"` | true |
| esIsbn10Valido | `"0306406153"` | false |
| esIsbn10Valido | `"12345"` | false |
| esIsbn10Valido | `"X123456789"` | false |

**Resultado obtenido:** las 11 pruebas pasan correctamente, sin mostrar errores de `Assertion failed` en la consola.

## Complejidad algorítmica

### Complejidad temporal: O(n)

La función principal recorre el ISBN una sola vez mediante un ciclo `for`.

En cada iteración realiza operaciones de tiempo constante, como validar el carácter, convertirlo a número y multiplicarlo por su peso.

Por lo tanto, el tiempo de ejecución crece proporcionalmente al número de caracteres.

Como el ISBN-10 siempre tiene 10 caracteres, el número de iteraciones es fijo.

### Complejidad espacial: O(1)

El algoritmo utiliza variables auxiliares como `suma`, `i`, `valor` y `c`.

No utiliza arreglos ni estructuras adicionales que dependan del tamaño de la entrada.

Por esta razón, el espacio adicional utilizado es constante.