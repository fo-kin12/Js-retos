#  JS Retos

Un club de ciclismo de Medellín registra cada salida con dos datos: los kilómetros recorridos y la duración en minutos. Quiere un pequeño programa que convierta esos datos en un resumen legible para sus miembros.

## objetivo

- Transformar datos numéricos crudos en un resumen legible usando variables, operadores y template literals.

## Calculo de Convercion 

- convertir de kilometros a millas =  dividir la cantidad de kilometros entre 1.60934
- Para convertir los minutos totales a horas y minutos, debes realizar una division entera entre 60 para obtener las horas y calcular el residuo (modulo) de esa división para obtener los minutos sobrantes
- dividir la distancia total recorrida entre el tiempo total empleado ( velocidad promedio = distancia total(km)/tiempo total(horas))


## Entrada

Dos constantes al inicio del archivo: km (0.0 >=) y minutos  (> 0)

## Salida 

Un texto con el formato: Recorrido: km (millas) | Duracion: h , min | Velocidad: km/h.

## Restricciones

Sin condicionales ni ciclos. Redondeo con Math.round(valor * 100) / 100. Solo let y const.

## Ejemplos de enunciado

Ejemplo: Entrada km = 42.5, minutos = 125 → Recorrido: 42.5 km (26.41 mi) | Duración: 2 h 5 min | Velocidad: 20.4 km/h.

Ejemplo: Entrada km = 10, minutos = 60 → Recorrido: 10 km (6.21 mi) | Duración: 1 h 0 min | Velocidad: 10 km/h.

Ejemplo: Caso borde: km = 0, minutos = 45 → Recorrido: 0 km (0 mi) | Duración: 0 h 45 min | Velocidad: 0 km/h.



## Tabla de pruebas

| Caso de prueba | Entrada (km) | Entrada (minutos) | Resultado esperado |
|---|---:|---:|---|
| Prueba 1 | 42.5 | 125 | Recorrido: 42.5 km (26.41 mi) \| Duración: 2 h 5 min \| Velocidad: 20.4 km/h |
| Prueba 2 | 10 | 60 | Recorrido: 10 km (6.21 mi) \| Duración: 1 h 0 min \| Velocidad: 10 km/h |
| Caso borde | 0 | 45 | Recorrido: 0 km (0 mi) \| Duración: 0 h 45 min \| Velocidad: 0 km/h |


## Complejidad temporal y espacial (Big O)

| Tipo de complejidad | Notación Big O | Justificación |
|---|---|---|
| Temporal | O(1) | El programa realiza una cantidad constante de operaciones matemáticas, como multiplicaciones, divisiones y conversiones de unidades. No utiliza ciclos ni recorridos de estructuras de datos. |
| Espacial | O(1) | El programa utiliza una cantidad constante de memoria para almacenar las variables de entrada y los resultados calculados. No crea estructuras de datos dinámicas. |

### Conclusión

El algoritmo tiene una complejidad temporal **O(1)** y espacial **O(1)**, ya que tanto el número de operaciones como el espacio de memoria utilizado permanecen constantes, independientemente de los valores de kilómetros y minutos ingresados.

