# Café Origen Analítica — v1.0

Motor de analítica de ventas por consola para Café Origen. Integra indicadores, clientes recurrentes, frecuencias, combos de regalo y análisis de semanas con datos originales o historiales generados. No necesita dependencias externas.

## Ejecutar desde cero

Requisito: Node.js 18 o superior. Git solo es necesario para clonar; el ZIP funciona directamente al extraerlo.

```sh
git clone https://github.com/AndresFelipeOrozcoPaternina/cafe-origen-analitica.git
cd cafe-origen-analitica
node src/reporte.js
node src/reporte.js 100000
```

El primer comando usa las doce ventas originales de septiembre de 2026. El segundo genera exactamente 100.000 ventas. No es necesario ejecutar npm install. También puedes usar `npm start` o `npm start -- 100000`. Los importes del reporte son pesos colombianos (COP).

```sh
npm test
node src/medir.js
node src/medir-recurrentes.js
node src/benchmark.js
node src/documentar-mediciones.js
```

Las pruebas incluyen resultados originales, equivalencia de algoritmos, casos vacíos, empates, presupuestos y reporte con 100.000 ventas. `medir` cuenta operaciones; `medir-recurrentes` reproduce el diagnóstico lento; `benchmark` guarda tiempos reales en JSON; el último comando regenera las tablas finales de RENDIMIENTO.md. Ejecuta estos comandos desde la raíz del proyecto. Las mediciones pueden sobrescribir sus archivos de resultados.

## Preguntas que responde

- ¿Cuánto se vendió, cuántas unidades y registros hay y cuál fue la venta mayor?
- ¿Cuál es el ticket promedio de las ventas efectivas?
- ¿Cuánto dinero y cuántos registros corresponden a cada ciudad?
- ¿Cuántas unidades se vendieron por producto y cuáles generan más dinero?
- ¿Qué ocurrió el 2026-09-01 (con ventas) y el 2026-09-07 (sin ventas)?
- ¿Qué clientes aparecen en más de una venta?
- ¿Qué producto aparece más en cada ciudad?
- ¿Qué dos productos suman una tarjeta regalo de $87.000?
- ¿Cuál es el primer cliente que aparece una sola vez y puede recibir un cupón?
- ¿Cuáles son los siete días consecutivos con mayor facturación?
- Mediante `parMasCercano`, ¿qué par se acerca más al presupuesto sin superarlo?

## Datos y reglas

Cada venta tiene `id`, `fecha` ISO, `cliente`, `producto`, `ciudad`, `cantidad` y `precio`. El valor es cantidad × precio. Las ciudades y productos se agrupan sin espacios sobrantes y en minúsculas. Se conserva la venta con cantidad cero del Día 1: no suma valor ni entra en el ticket promedio de ventas efectivas. Los análisis de clientes y frecuencias cuentan registros, como el algoritmo original.

El generador usa Math.random por defecto, cantidades de 1 a 5 y hasta floor(n/3) clientes (al menos uno si n es 1 o 2). La fecha recorre los treinta días de septiembre. Los benchmarks usan una fuente aleatoria con semilla para comparar el mismo historial. `generarVentasNo` es un alias compatible con el nombre del enunciado.

Los empates del producto estrella favorecen el primer producto aparecido en cada ciudad. Las ventanas empatadas conservan la primera. Los pares usan productos diferentes de un catálogo con una entrada por producto; sin solución se devuelve null. `parMasCercano` recibe objetos del catálogo y ordena una copia. `mejorSemana` devuelve `{ total, diaInicio }` con días numerados desde 1; si k supera la serie devuelve null y si k no es un entero positivo arroja RangeError.

El reporte calcula la semana a partir del historial elegido, incluyendo como cero los días ausentes entre sus fechas extremas. Día 1 contiene seis días: indica que faltan días para formar una semana completa. La serie didáctica de treinta días de `temporada.js` está en miles de pesos; su mejor semana comienza el día 24 y suma 3.670 miles. No se mezcla esa serie con las ventas del reporte.

Los recurrentes completos se obtienen con `crearInforme(ventas).recurrentes`; la consola muestra el total y una muestra de hasta veinte clientes.

## Estructura del proyecto

| Archivo | Responsabilidad |
| --- | --- |
| `src/datos.js` | Doce ventas originales del Día 1 |
| `src/analitica.js` | Indicadores, agrupaciones y algoritmos originales y optimizados |
| `src/catalogo.js` | Ocho productos y sus precios |
| `src/generador.js` | Historiales de tamaño configurable |
| `src/temporada.js` | Treinta totales diarios del ejercicio de septiembre |
| `src/reporte.js` | Reporte v1.0 y CLI |
| `src/instrumentadas.js`, `src/medir.js` | Conteo de visitas y comparaciones |
| `src/medir-recurrentes.js`, `src/benchmark.js` | Tiempos, comparación y proyecciones base |
| `src/documentar-mediciones.js` | Generación de tablas del informe |
| `src/verificar.js`, `src/verificar-v1.js` | Pruebas sin dependencias ni acceso a Git |
| `pruebas/fixtures/` | Código histórico para línea base y depuración |
| `mediciones/` | Muestras, entorno y resultados reales |
| [RENDIMIENTO.md](RENDIMIENTO.md) | Complejidades, mediciones, proyecciones y riesgos |
| [bitacora.md](bitacora.md) | Trazas, decisiones y cierre de los doce retos |

## Rendimiento y estado de entrega

En las mediciones guardadas, Set y Map procesan 100.000 ventas en menos de un segundo y el reporte completo en menos de cinco. Son resultados de esta máquina, no garantías para cualquier equipo. El reporte v0.1 histórico tenía menos análisis; el informe distingue esa comparación de la optimización de clientes recurrentes.

Se mantienen los algoritmos lentos para estudiar y comparar, pero el reporte final usa los optimizados. Queda pendiente la revisión por un compañero solicitada en el reto 8: no se ha recibido una observación externa. Los archivos del proyecto, las pruebas y los resultados están completos para su revisión.
