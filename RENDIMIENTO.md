# Rendimiento de Café Origen — v1.0

n: ventas; c: ciudades; p: productos; r: clientes recurrentes. Espacio auxiliar incluye resultados y excluye la entrada. Las operaciones Map/Set se modelan con costo esperado constante; los nombres se consideran de longitud acotada.

| Función | Qué hace / justificación | Tiempo | Espacio | Evidencia para 10.000 |
| --- | --- | --- | --- | --- |
| valorVenta | Multiplica dos números | O(1) | O(1) | Una multiplicación |
| totalVendido / TotalVendidoM | Acumula valores | O(n) | O(1) | 10.000 visitas |
| unidadesVendidas / unidadesVendidasM | Acumula cantidades | O(n) | O(1) | 10.000 visitas |
| ventaMayor | Conserva el máximo | O(n) | O(1) | 29.999 operaciones instrumentadas |
| ticketpromedio | Suma y cuenta ventas efectivas | O(n) | O(1) | 10.000 visitas |
| ventasPorCiudad | Filtra al acumular una ciudad | O(n) | O(1) | 10.000 visitas |
| totalPorCiudad / TotalPorCiudadM | Agrupa valores | O(n) | O(c) | 10.000 visitas |
| ventasPorCiudadM | Cuenta registros por ciudad | O(n) | O(c) | 10.000 visitas |
| unidadesPorProducto | Agrupa unidades | O(n) | O(p) | 10.000 visitas |
| topProductosPorValor | Agrupa y ordena p totales; se eliminó la copia en v1.0 | O(n+p log p) | O(p) | Medición en informe final |
| ventasDelDia | filter crea un subconjunto | O(n) | O(n) | 10.000 visitas |
| clientesRecurrentes | Compara pares y busca en includes | O(n³) peor caso | O(r) | mediciones/recurrentes.json |
| totalCiudadCadena | Dos recorridos de n y dos de m≤n | O(n) | O(n) | Tres arreglos nuevos |
| totalCiudadUnaPasada / totalCiudad | Un recorrido y acumulador | O(n) | O(1) | 10.000 visitas |
| primeraVenta | Acceso al índice cero | O(1) | O(1) | Una operación |
| clientesRecurrentesSet | Guarda vistos y recurrentes, una pasada | O(n) esperado | O(u) | Tabla medida abajo |
| comprasPorCliente | Cuenta registros en Map | O(n) esperado | O(u) | Tabla medida abajo |
| clientesRecurrentesMap | Cuenta y extrae clientes con frecuencia >1 | O(n+u) esperado | O(u) | Tabla medida abajo |
| comboRegaloBruta | Busca pares hasta encontrar complemento | O(p²) | O(1) | Catálogo de 8 productos |
| comboRegalo | Map de precios vistos | O(p) esperado | O(p) | Catálogo de 8 productos |
| productoEstrellaPorCiudad | Cuenta por ciudad y producto; busca máximos | O(n) esperado | O(q) | q pares ciudad-producto, q≤n |
| primerClienteUnico | Cuenta clientes y recorre en orden | O(n) esperado | O(u) | Dos recorridos |
| mejorSemanaBruta | Suma cada bloque de k días | O((d−k+1)k) | O(1) | O(d) si k=7 fijo |
| mejorSemana | Actualiza suma al entrar/salir días | O(d) | O(1) | Tabla de 100.000 días abajo |
| parMasCercano | Copia y ordena catálogo, luego dos punteros | O(p log p) | O(p) | No modifica catálogo |
| resumen | Indicadores con recorridos separados | O(n) | O(1) | Se usa en el informe |
| totalesDiarios | Agrupa fechas, ordena y rellena días ausentes | O(n+f log f+d) | O(f+d) | f fechas distintas, d días del intervalo |
| crearInforme / mostrarReporte | Integra indicadores, grupos y días | O(n+p log p+f log f+d) | O(u+p+c+q+d) | Salida de recurrentes limitada a 20 |

u: clientes distintos; d: días del intervalo. Los datos del proyecto usan septiembre: d≤30. Un historial arbitrario con fechas muy separadas aumenta d; no se trata como constante en la fórmula general. Ningún algoritmo cuadrático se usa en el reporte final.

## Proyección

Los valores reales de la versión original están en `mediciones/recurrentes.json`: desde 16.000 se extrapola con t(N)=t(16.000)×(N/16.000)² para los pares y con potencia 3 para el peor caso de includes. Para el resto, el informe final agrega proyecciones desde 10.000. Son modelos orientativos: JIT, memoria y distribución cambian el tiempo.

## Riesgos

1. Clientes recurrentes original: pares más búsquedas repetidas, peor caso cúbico.
2. Ranking de productos: ordenamiento si crece el catálogo y copia innecesaria de ventas.
3. Cadena por ciudad y filtro diario: asignación proporcional al historial.
4. Agrupaciones: memoria proporcional a claves distintas.
5. Acumuladores escalares: recorrido lineal y memoria constante.

## Plan de optimización

Guardar clientes vistos y recurrentes en estructuras de búsqueda. Cada venta solo necesita una consulta; se eliminan los pares y la búsqueda repetida en includes. El intercambio será memoria O(n) por tiempo esperado O(n).

Este plan se escribió en v0.2 y se implementó en los retos 9–12. También se eliminó la copia de ventas del ranking; hoy ocupa O(p).

## Metodología de las mediciones finales

`node src/benchmark.js`: semilla 2026 para historiales comparables. Las funciones se calientan una vez; se registra la mediana de cinco muestras (tres para el algoritmo original lento), con generación fuera del tiempo. `console.time` muestra el tiempo de todo el lote; el JSON registra cada ejecución individual mediante performance.now. Para ventanas se usan exactamente los mismos 100.000 días en ambas funciones.

La comparación de reportes ejecuta procesos nuevos tres veces por versión y tamaño; incluye arranque de Node, generación, cálculos, formato y salida capturada, con mediana. v0.1 utiliza los archivos históricos del commit b986d07 preservados en pruebas/fixtures, ejecutados en VM para inyectar el mismo historial. La VM y lectura de archivos añaden algo de costo a esa línea base. v1.0 añade cinco análisis que no existían en v0.1: las cargas funcionales son distintas. No se atribuye al reporte v0.1 la función cuadrática añadida después.

Los resultados son de esta máquina y tienen variación por carga, JIT y recolección de basura. Las proyecciones lineales mantienen el catálogo de ocho productos, el intervalo de treinta días y la distribución del generador. No son garantías de latencia ni mediciones ejecutadas con un millón de ventas. La micro medición de mejorSemana en la tabla incluye convertir los valores de ventas a una serie numérica; la comparación específica de ventanas excluye esa conversión.

## Resultados medidos y proyección final

Fecha: 2026-12-18T19:27:24.254Z. Node v26.13.1; win32 10.0.26300; CPU Intel(R) Core(TM) i3-1005G1 CPU @ 1.20GHz. Todos los tiempos están en ms.

### Conteo de operaciones

| n | totalVendido | ventaMayor | totalPorCiudad | primeraVenta |
| --- | --- | --- | --- | --- |
| 100 | 100 | 299 | 100 | 1 |
| 1000 | 1000 | 2999 | 1000 | 1 |
| 10000 | 10000 | 29999 | 10000 | 1 |
| 100000 | 100000 | 299999 | 100000 | 1 |

### Diagnóstico original (MiniReto 6)

| n | Pares | ms | Razón frente al tamaño anterior |
| --- | --- | --- | --- |
| 1000 | 499500 | 9.886 | — |
| 2000 | 1999000 | 25.513 | 2.581 |
| 4000 | 7998000 | 119.531 | 4.685 |
| 8000 | 31996000 | 595.180 | 4.979 |
| 16000 | 127992000 | 2301.554 | 3.867 |

Proyecciones desde la última medición del diagnóstico:

| n | Modelo de pares n² (ms) | Modelo conservador n³ (ms) |
| --- | --- | --- |
| 100000 | 89904.461 | 561902.881 |
| 1000000 | 8990446.094 | 561902880.859 |

### Original frente a Set y Map

| n | Función | Mediana ms |
| --- | --- | --- |
| 1000 | clientesRecurrentes | 41.393 |
| 1000 | clientesRecurrentesSet | 6.947 |
| 1000 | clientesRecurrentesMap | 20.739 |
| 10000 | clientesRecurrentes | 2527.681 |
| 10000 | clientesRecurrentesSet | 5.218 |
| 10000 | clientesRecurrentesMap | 4.330 |
| 100000 | clientesRecurrentes | Omitida |
| 100000 | clientesRecurrentesSet | 44.329 |
| 100000 | clientesRecurrentesMap | 27.850 |

La original de 100.000 se omite por la estimación conservadora superior a dos minutos. Set y Map se evalúan completos.

### Tiempo por función y proyección a 1.000.000

Base: 10.000 ventas. Para escalares y catálogo fijo se mantiene el tiempo; para recorridos del historial se multiplica por 100. TotalPorCiudadM es alias de totalPorCiudad y totalCiudad de totalCiudadUnaPasada. Para recurrentes original se usan los dos modelos del diagnóstico anterior.

| Función | Medido ms | Proyección ms para 1.000.000 |
| --- | --- | --- |
| valorVenta | 0.002 | 0.002 |
| totalVendido | 1.311 | 131.070 |
| TotalVendidoM | 0.561 | 56.060 |
| unidadesVendidas | 0.989 | 98.920 |
| unidadesVendidasM | 0.529 | 52.900 |
| ventaMayor | 2.807 | 280.700 |
| ticketpromedio | 0.506 | 50.640 |
| ventasPorCiudad | 2.129 | 212.880 |
| totalPorCiudad | 3.403 | 340.310 |
| ventasPorCiudadM | 4.885 | 488.550 |
| unidadesPorProducto | 3.776 | 377.630 |
| topProductosPorValor | 3.388 | 338.810 |
| ventasDelDia | 0.677 | 67.750 |
| totalCiudadCadena | 2.957 | 295.670 |
| totalCiudadUnaPasada | 2.409 | 240.890 |
| comprasPorCliente | 1.417 | 141.730 |
| clientesRecurrentesSet | 1.774 | 177.370 |
| clientesRecurrentesMap | 2.067 | 206.710 |
| productoEstrellaPorCiudad | 10.339 | 1033.870 |
| primerClienteUnico | 2.136 | 213.640 |
| crearInforme | 44.445 | 4444.500 |
| comboRegaloBruta | 0.005 | 0.005 |
| comboRegalo | 0.004 | 0.004 |
| parMasCercano | 0.010 | 0.010 |
| mejorSemana | 0.831 | 83.050 |

### Ventanas, 100.000 días, k=7

| Función | Mediana ms |
| --- | --- |
| mejorSemanaBruta | 5.505 |
| mejorSemana | 1.055 |

Con k fijo ambas son lineales; la ventana reduce sumas repetidas. Para k variable, la fuerza bruta puede ser cuadrática.

### Reporte completo v0.1 frente a v1.0

| Ventas | Versión | Mediana ms |
| --- | --- | --- |
| 10000 | v0.1 | 659.232 |
| 10000 | v1.0 | 467.190 |
| 100000 | v0.1 | 1112.415 |
| 100000 | v1.0 | 1149.971 |

v1.0 cumple el objetivo de cinco segundos en 100.000 ventas en esta medición. Los JSON conservan muestras sin redondear; no debe confundirse esta comparación con el salto de complejidad del algoritmo de recurrentes.
