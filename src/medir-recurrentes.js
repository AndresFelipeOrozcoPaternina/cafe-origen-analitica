const { performance } = require('node:perf_hooks');
const { generarVentas } = require('./generador');
const { clientesRecurrentes } = require('./analitica');
const fs = require('node:fs');
function medir() {
  const filas = [];
  for (const n of [1000, 2000, 4000, 8000, 16000]) {
    const ventas = generarVentas(n);
    console.time(`original ${n}`);
    const inicio = performance.now();
    clientesRecurrentes(ventas);
    const ms = performance.now() - inicio;
    console.timeEnd(`original ${n}`);
    filas.push({ n, pares: n * (n - 1) / 2, ms });
  }
  const base = filas.at(-1);
  // Modelo n² de los pares y modelo n³ conservador por includes.
  const proyecciones = [100000, 1000000].map(n => ({ n,
    cuadraticaMs: base.ms * (n / base.n) ** 2,
    cubicaMs: base.ms * (n / base.n) ** 3 }));
  const datos = { fecha: new Date().toISOString(), node: process.version, filas, proyecciones };
  fs.mkdirSync('mediciones', { recursive: true });
  fs.writeFileSync('mediciones/recurrentes.json', JSON.stringify(datos, null, 2));
  console.table(filas);
  console.table(proyecciones);
  // No ejecutar 100.000 automáticamente: la cota conservadora puede superar dos minutos.
  return datos;
}
if (require.main === module) medir();
module.exports = { medir };
