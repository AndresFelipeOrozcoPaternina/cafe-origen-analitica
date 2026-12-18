# Bitácora de Café Origen

## Primera parte: revisar las ventas

Al mirar los datos encontré lo siguiente:

- «Medellín» y «medellín» son la misma ciudad y deben quedar juntas.
- La venta 8 tiene cantidad cero. La dejé en la lista, pero no suma dinero ni unidades y no cuenta para el promedio.
- Hay clientes que compraron varias veces. Por eso, la cantidad de ventas no es la cantidad de clientes.

## Segunda parte: hacer las cuentas

Para resolver los cálculos seguí estos pasos:

1. **Valor de una venta:** multipliqué la cantidad por el precio.
2. **Total vendido:** sumé el valor de todas las ventas.
3. **Unidades vendidas:** sumé las cantidades.
4. **Venta mayor:** comparé las ventas y me quedé con la de mayor valor.
5. **Ticket promedio:** dividí el dinero vendido entre las ventas con cantidad mayor que cero. Cuando no hay ventas, el resultado es cero.
6. **Ventas de una ciudad:** busqué las ventas de esa ciudad y sumé su valor.

## Tercera parte: reunir los resultados

Usé `reduce` para hacer las sumas. Estas fueron mis respuestas a las preguntas del ejercicio:

| Cálculo | ¿Qué recorro? | ¿Qué filtro? | ¿Qué transformo? | ¿Qué acumulo? | ¿Cómo agrupo? |
| --- | --- | --- | --- | --- | --- |
| Total vendido | Todas las ventas | Nada | Cantidad por precio | El dinero vendido | Todo en un solo total |
| Unidades vendidas | Todas las ventas | Nada | Nada | Las cantidades | Todo en una sola suma |
| Cantidad de registros por ciudad | Todas las ventas | Nada | Nombres sin espacios sobrantes y en minúsculas | Un registro por cada venta | Por ciudad |
| Dinero por ciudad | Todas las ventas | Nada | Los nombres y el valor de cada venta | El dinero vendido | Por ciudad |
| Unidades por producto | Todas las ventas | Nada | Nombres sin espacios sobrantes y en minúsculas | Las cantidades | Por producto |
| Productos que más dinero generan | Las ventas y los totales por producto | Al final tomo los tres primeros | Los nombres y el valor de cada venta | El dinero vendido | Por producto, de mayor a menor valor |

## Cuarta parte: revisar los errores

### Error 1: la venta mayor daba cero

- **Síntoma:** salía 0 en vez de la venta mayor. Sin ventas, salía `undefined`.
- **Entrada que lo produce:** la lista de las 12 ventas o una lista vacía.
- **Hipótesis:** pensé que la función terminaba antes de revisar todas las ventas.
- **Prueba realizada:** mostré el resultado con `console.log` y confirmé que daba 0. Después de corregirlo, comprobé que saliera la venta 10, de $168.000, y `null` si no había ventas.
- **Causa:** empezaba comparando con el número 0 como si fuera una venta. Además, terminaba en la primera vuelta.
- **Corrección:** empecé sin una venta elegida y dejé la respuesta para después de revisar toda la lista.

### Error 2: el promedio no salía bien

- **Síntoma:** al calcular el promedio aparecía un error. Sin ventas, salía `NaN`.
- **Entrada que lo produce:** calcular el promedio con las ventas del proyecto o con una lista vacía.
- **Hipótesis:** pensé que la suma estaba mal y que faltaba revisar el caso sin ventas.
- **Prueba realizada:** ejecuté el cálculo y usé `console.log` para revisar los fallos. Después comprobé que el promedio fuera $985.000 dividido entre 11 ventas, y cero cuando no hubiera ventas o la cantidad fuera cero.
- **Causa:** pasaba una sola venta donde se esperaba la lista completa. También intentaba dividir las funciones en lugar de los números que necesitaba.
- **Corrección:** sumé el dinero y conté las ventas con cantidad mayor que cero. Luego hice la división. Si no hay ninguna, devuelvo cero.

## Revisar ciudades y productos

Comprobé que «Medellín» y «medellín» quedaran juntas. El reporte muestra cuatro ciudades y Medellín suma $356.000.

También revisé los nombres de los productos para que las mayúsculas y los espacios no hicieran aparecer el mismo producto dos veces.

## Revisar las ventas de un día

Usé `ventasDelDia` para buscar las ventas por fecha:

- **1 de septiembre de 2026:** dos ventas, tres unidades y $110.000.
- **7 de septiembre de 2026:** ninguna venta. El reporte muestra «Sin ventas» y los valores quedan en cero.

## Revisión del reporte

Ejecuté el reporte y revisé las cuatro secciones: resumen general, ventas por ciudad, unidades por producto y los tres productos que más dinero generan.

El total fue de $985.000 y 21 unidades. Comprobé que no hubiera grupos repetidos ni aparecieran `NaN` o `undefined`. También revisé que las cuentas no cambiaran los datos originales.

## MiniReto 5: predicción antes de medir
Al multiplicar n por diez, predigo diez veces más visitas para totalVendido y totalPorCiudad, aproximadamente diez veces para ventaMayor y el mismo costo para primeraVenta. Se cuentan visitas y comparaciones explícitas del algoritmo, no instrucciones internas de JavaScript ni controles de los ciclos. El contador se pasa por referencia.

## MiniReto 5: contraste
n = 100, 1.000, 10.000, 100.000: totalVendido y totalPorCiudad cuentan n; ventaMayor cuenta 3n−1; primeraVenta cuenta 1. Se confirma la predicción: las tres primeras son O(n), la última O(1).

## MiniReto 6: diagnóstico
Con cinco ventas se comparan los pares (0,1), (0,2), (0,3), (0,4), (1,2), (1,3), (1,4), (2,3), (2,4), (3,4): diez comparaciones de clientes. Para n hay n(n−1)/2 pares. Los datos originales dan C01, C02 y C03.

Los tiempos reales y las estimaciones se conservan en mediciones/recurrentes.json. La tabla de pares crece casi por cuatro al duplicar n; el tiempo fluctúa por JIT, caché y distribución. includes cuesta O(r): además de los pares, se recorren recurrentes cuando coincide un cliente. En el peor caso (muchos clientes repetidos), el trabajo puede llegar a Θ(n³); O(n²) solo describe los pares, no todo el algoritmo. Se muestran proyecciones cuadrática y cúbica, no garantías. No se ejecutan 100.000: la estimación conservadora supera dos minutos.

Para la gerente: el reporte vuelve a revisar las mismas compras y a buscar clientes ya identificados. Con el doble de historial hace muchas más revisiones; necesitamos guardar lo que ya sabemos de cada cliente.

## MiniReto 7: tiempo y memoria
Se comprobó igualdad exacta para 10.000 ventas. La cadena hace dos recorridos de n y dos de m ventas filtradas: n+n+m+m ≤ 4n; crea tres arreglos y n objetos normalizados. Tiempo O(n), espacio O(n). La pasada única hace un recorrido de n, sin arreglos nuevos: tiempo O(n), espacio O(1). O(4n) se simplifica a O(n) porque Big O elimina constantes. Elegimos totalCiudadUnaPasada: es legible y evita las copias.

Memoria del motor: valorVenta, totalVendido, unidadesVendidas, ventaMayor, ticketpromedio, ventasPorCiudad y sus reducciones escalares usan O(1); las agrupaciones por ciudad O(c); unidadesPorProducto O(p); topProductosPorValor O(n+p) por su copia de ventas; ventasDelDia O(n); recurrentes original O(r). c, p y r pueden crecer hasta n. Los cuatro nombres del generador no convierten el caso general de agrupación en constante.

## MiniReto 8: informe v0.2
RENDIMIENTO.md reúne complejidades, evidencia, proyección, riesgos y plan previo a implementar la mejora. La revisión por un compañero queda pendiente: no hay una observación externa recibida y no se inventa. Corrección de revisión técnica propia: includes impide afirmar O(n²) como peor caso total; se documenta O(n³).

## MiniReto 9: seis fases
1. Entender: entra un historial y salen clientes con más de un registro, sin duplicados; el orden no es relevante. Se conserva el criterio del original, incluida cantidad cero.
2. Ejemplos: [] → []; un cliente una vez → []; dos ventas del mismo → ese cliente. Día 1 → C01, C02, C03.
3. Fuerza bruta: comparar todos los pares y usar includes, O(n³) en el peor caso.
4. Optimizar: guardar clientes vistos y repetidos; alternativamente contar compras por cliente.
5. Implementar: Set.has/add y Map.has/get/set con tiempo esperado O(n), espacio O(u), u clientes distintos.
6. Probar: comparar listas ordenadas del original, Set y Map con Día 1 y 5.000 ventas; pruebas y tabla reproducibles en verificar-v1.js y benchmark.js. Usar memoria evita repetir búsquedas y comparaciones.

## MiniReto 10: complementos y frecuencias
Traza de $87.000: Nariño 26.000 busca 61.000 (no existe), se guarda; Huila 42.000 busca 45.000 (no existe), se guarda; Sierra 45.000 encuentra Huila 42.000 y retorna dos productos distintos. Para 61.000: Nariño y Taza; para 1: null. Fuerza bruta O(p²), espacio O(1); Map O(p) esperado y espacio O(p). El catálogo contiene una fila por producto.

Producto estrella cuenta apariciones, no unidades; los empates se resuelven con el primer producto aparecido en esa ciudad. Se normalizan ciudad y producto. Dos fases sobre n registros y sus pares ciudad-producto: O(n), memoria O(n) en general. primerClienteUnico cuenta y luego recorre en orden: O(n) y O(u); devuelve C04 con Día 1. En vacío, combo y único devuelven null y estrellas un Map vacío.

## MiniReto 11: ventanas y punteros
Primeras ventanas de siete días (miles de pesos): días 1–7 = 3.230; días 2–8 = 3.210 (sale 320, entra 300); días 3–9 = 3.090 (sale 410, entra 290). Se conserva el inicio más temprano si hay empate. k inválido arroja RangeError; si k supera n o no hay días se devuelve null. La bruta suma cada bloque: O((n−k+1)k), O(nk) y O(n²) cuando k crece con n; para k=7 fijo ambas son O(n). La ventana suma una vez y actualiza con dos valores: O(n), memoria O(1).

Traza presupuesto 100.000 (miles): 18+120=138, baja derecha; 18+95=113, baja derecha; 18+79=97, guarda y sube izquierda; 26+79=105, baja derecha; 26+45=71, sube izquierda; 35+45=80, sube izquierda; 42+45=87, termina. Mejor: filtros y Huila 1 kg, 97.000. Si supera presupuesto, ninguna pareja con ese precio derecho y un izquierdo mayor sirve. Si cabe, se intenta aumentar el izquierdo. Para 140.000 se obtiene 138.000; para 40.000 no hay par. Ordenar copia O(p log p), recorrido O(p), memoria O(p). Se comparan ambas ventanas con septiembre y 100.000 días en las pruebas finales.

## MiniReto 12, paso 1: integración
El reporte incorpora Set, frecuencias, regalo, cupón y ventana sobre los totales diarios del historial elegido (COP). Los días sin ventas entre la primera y la última fecha cuentan como cero. Día 1 abarca solo seis días: se indica que no hay una semana completa; la serie didáctica de septiembre se prueba aparte y su mejor semana empieza el día 24, con 3.670 miles de pesos. El ranking ya no copia todas las ventas. Se añade CLI con validación, modo generado y pruebas de regresión, casos borde, equivalencia y rendimiento. La salida muestra hasta veinte recurrentes para conservar la utilidad de la consola; crearInforme devuelve la lista completa.

## MiniReto 12, paso 2: comparación de versiones
Se preservó el código v0.1 del commit b986d07 como fixture para comparar reportes reales sin atribuirle funciones posteriores. benchmark.js conserva muestras, entorno y semilla. Medianas: original con 10.000 ventas, 2.527,681 ms; Set con 100.000, 44,329 ms; Map con 100.000, 27,850 ms. El reporte completo v1.0 con 100.000 tuvo mediana de 1.149,971 ms, incluida generación, arranque y salida. La v0.1 hizo 1.112,415 ms, con menos funciones: no se afirma una mejora global de velocidad donde la medición no la demuestra. Los tiempos pequeños fluctúan por calentamiento y carga; no se fuerza una razón exacta. Las pruebas ya no requieren Git, para funcionar también al extraer el ZIP.

## MiniReto 12, paso 3: evidencia consolidada
La tabla completa de complejidades y proyecciones por función está en [RENDIMIENTO.md](RENDIMIENTO.md). Se distingue el peor caso general de un catálogo fijo. Las mediciones sin redondear están en [mediciones/benchmark.json](mediciones/benchmark.json) y [mediciones/recurrentes.json](mediciones/recurrentes.json).

### Operaciones del MiniReto 5

| n | Total vendido | Venta mayor | Total por ciudad | Primera venta |
| --- | --- | --- | --- | --- |
| 100 | 100 | 299 | 100 | 1 |
| 1.000 | 1.000 | 2.999 | 1.000 | 1 |
| 10.000 | 10.000 | 29.999 | 10.000 | 1 |
| 100.000 | 100.000 | 299.999 | 100.000 | 1 |

### Diagnóstico del MiniReto 6

| n | Tiempo ms | Razón al duplicar |
| --- | --- | --- |
| 1.000 | 9,886 | — |
| 2.000 | 25,513 | 2,58 |
| 4.000 | 119,531 | 4,69 |
| 8.000 | 595,180 | 4,98 |
| 16.000 | 2.301,554 | 3,87 |

Desde 16.000, el modelo de pares da 89.904,461 ms para 100.000 y 8.990.446,094 ms para 1.000.000. El modelo conservador con includes da 561.902,881 ms y 561.902.880,859 ms respectivamente: t(N)=t(16.000)×(N/16.000)^exponente. No son tiempos ejecutados.

### Comparación del MiniReto 9 (medianas, ms)

| n | Original | Set | Map |
| --- | --- | --- | --- |
| 1.000 | 41,393 | 6,947 | 20,739 |
| 10.000 | 2.527,681 | 5,218 | 4,330 |
| 100.000 | Omitida por estimación | 44,329 | 27,850 |

Los lotes pequeños tienen ruido y no muestran una razón exacta; entre 10.000 y 100.000 el crecimiento optimizado es muy inferior al de los pares. Se midió, no se ajustaron números para que coincidieran con la teoría.

### Comparación del MiniReto 11
Con 100.000 días y k=7: bruta 5,505 ms; ventana 1,055 ms (medianas). Ambas devuelven exactamente el mismo resultado en septiembre y en los 100.000 días generados de las pruebas.

## MiniReto 12, paso 4: documentación del producto
README.md explica instalación sin dependencias, CLI, mediciones, reglas, estructura y límites. Se diferencia el conjunto de seis días reales de la serie de treinta días del ejercicio. Otra persona puede ejecutar tanto el repositorio como el ZIP sin depender del historial de Git.

## MiniReto 12, paso 5: cierre y mapa de construcción

| MiniReto | Resultado construido | Estrategia o aprendizaje |
| --- | --- | --- |
| 1. Primer tueste | datos.js y revisión del modelo | Identificar normalización, cero y clientes repetidos |
| 2. Números del día | Indicadores escalares | Recorrer, acumular y tratar vacíos |
| 3. Del ciclo al método | Agrupaciones y ranking | reduce para diccionarios y sort para totales |
| 4. Analítica v0.1 | Reporte y depuración | Reproducir errores, hipótesis y regresión |
| 5. Costo por reporte | Generador, contador y medir.js | Predecir antes de contar visitas y comparaciones |
| 6. Reporte lento | Original y diagnóstico | Contar pares, medir y descubrir includes |
| 7. Tiempo y memoria | Dos totales por ciudad | Evitar arreglos intermedios con una pasada |
| 8. Analítica v0.2 | RENDIMIENTO.md y plan previo | Priorizar por crecimiento y memoria |
| 9. Recurrentes lineales | Set y Map | Guardar información para eliminar búsquedas repetidas |
| 10. Combos y frecuencias | Catálogo, regalo, estrellas y cupón | Complementos y conteo por clave |
| 11. Racha y presupuesto | Ventana y dos punteros | Reutilizar sumas y descartar pares imposibles |
| 12. Analítica v1.0 | CLI, pruebas, informe y entrega | Integrar, medir con la misma entrada y documentar |

Los retos 1–4 aportan la base funcional; 5–8 la evidencia; 9–11 las optimizaciones y análisis; 12 los reúne en el producto. Los datos originales y su historial se conservaron. Los nuevos retos tienen un commit propio, y los pasos de lanzamiento se separan en commits y pushes individuales. No se reescribió el historial previo.

La revisión de un compañero sigue pendiente: no se enviaron mensajes a terceros ni se atribuyó una observación inexistente. La revisión propia detectó dos matices: includes puede llevar el peor caso a O(n³), y la fuerza bruta de ventanas con k fijo también es O(n), aunque haga más sumas. Ambos quedaron corregidos en la documentación.

## MiniReto 12, paso 6: lanzamiento v1.0
Se clonó desde GitHub en un directorio nuevo y se ejecutó npm test sin instalar dependencias. Pasaron la regresión original, la comparación de recurrentes con Día 1 y 5.000 ventas, las ventanas con 100.000 días, los casos borde y el reporte CLI de 100.000 ventas en 464,97 ms. node src/medir.js reprodujo los cuatro tamaños y conteos esperados. El clon quedó limpio. Se prepara la etiqueta v1.0 y un ZIP de los archivos versionados, sin dependencias de Git para ejecutar las pruebas.
