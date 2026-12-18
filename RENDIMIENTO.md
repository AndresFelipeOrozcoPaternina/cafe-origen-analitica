# Rendimiento de Café Origen — v0.2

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
| topProductosPorValor | Agrupa y ordena p totales; copia n ventas | O(n+p log p) | O(n+p) | Medición en informe final |
| ventasDelDia | filter crea un subconjunto | O(n) | O(n) | 10.000 visitas |
| clientesRecurrentes | Compara pares y busca en includes | O(n³) peor caso | O(r) | mediciones/recurrentes.json |
| totalCiudadCadena | Dos recorridos de n y dos de m≤n | O(n) | O(n) | Tres arreglos nuevos |
| totalCiudadUnaPasada / totalCiudad | Un recorrido y acumulador | O(n) | O(1) | 10.000 visitas |
| primeraVenta | Acceso al índice cero | O(1) | O(1) | Una operación |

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
