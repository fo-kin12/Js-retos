# Torres de Hanói

Tengo n discos en el poste A y los tengo que pasar a C, moviendo uno a la vez y sin poner uno grande encima de uno pequeño.

- **Entrada:** `n` (entero de 0 a 20) y `imprimir` (true o false).
- **Salida:** los movimientos si `imprimir` es true, y siempre el total.
- **Restricciones:** si n > 10 solo muestro el total. Sin arreglos.

## Cómo lo resolví

1. `crearContador()` guarda `movimientos` dentro del closure, así nadie lo toca desde afuera.
2. `hanoi()` se llama a sí misma: si `n === 0` no hace nada (caso base). Si no, paso n − 1 discos al auxiliar, muevo el disco n al destino y vuelvo a pasar los n − 1 encima.
3. En cada movimiento el callback suma al contador y, si toca, imprime.
4. Al final reviso con `console.assert` que el total sea `2 ** n - 1`.

**Traza con n = 2:** disco 1 de A a B → disco 2 de A a C → disco 1 de B a C. Total: 3.

## Pruebas

| n | imprimir | Esperado | Obtenido |
|---:|---|---|---|
| 1 | true | Mover disco 1 de A a C · Total: 1 | ✅ |
| 3 | true | 7 movimientos, empieza 1 de A a C y 2 de A a B · Total: 7 | ✅ |
| 0 | true | Sin movimientos · Total: 0 | ✅ |
| 20 | false | Total: 1048575 | ✅ |
| 11 | true | No imprime, solo Total: 2047 | ✅ |
| 2.5 | true | Error: n debe ser un entero entre 0 y 20 | ✅ |

## Complejidad

- **Tiempo O(2^n):** cada disco duplica el trabajo, son 2^n − 1 movimientos.
- **Espacio O(n):** la pila de llamadas nunca pasa de n + 1 funciones abiertas.

## Call Stack con n = 3

Breakpoint en el caso base, la primera vez que llega a `n === 0`:

![Call Stack n = 3](./call-stack-n3.png)

Se ven las 4 llamadas de `hanoi` apiladas (n = 3, 2, 1, 0) encima de `jugar`.
