const fs = require('node:fs');
const b = JSON.parse(fs.readFileSync('mediciones/benchmark.json', 'utf8'));
const r = JSON.parse(fs.readFileSync('mediciones/recurrentes.json', 'utf8'));
const formato = n => n == null ? 'Omitida' : n.toFixed(3);
const tabla = (cabeceras, filas) => `| ${cabeceras.join(' | ')} |\n| ${cabeceras.map(() => '---').join(' | ')} |\n${filas.map(f => `| ${f.join(' | ')} |`).join('\n')}\n`;
const secciones = [
  '\n## Resultados medidos y proyección final\n',
  `Fecha: ${b.fecha}. Node ${b.node}; ${b.sistema}; CPU ${b.cpu}. Todos los tiempos están en ms.\n`,
  '### Conteo de operaciones\n',
  tabla(['n', 'totalVendido', 'ventaMayor', 'totalPorCiudad', 'primeraVenta'],
    [100,1000,10000,100000].map(n => [n,n,3*n-1,n,1])),
  '### Diagnóstico original (MiniReto 6)\n',
  tabla(['n', 'Pares', 'ms', 'Razón frente al tamaño anterior'],
    r.filas.map((f,i) => [f.n,f.pares,formato(f.ms),i ? formato(f.ms/r.filas[i-1].ms) : '—'])),
  'Proyecciones desde la última medición del diagnóstico:\n',
  tabla(['n', 'Modelo de pares n² (ms)', 'Modelo conservador n³ (ms)'],
    r.proyecciones.map(f => [f.n,formato(f.cuadraticaMs),formato(f.cubicaMs)])),
  '### Original frente a Set y Map\n',
  tabla(['n', 'Función', 'Mediana ms'],b.recurrentes.map(f => [f.n,f.funcion,formato(f.ms)])),
  'La original de 100.000 se omite por la estimación conservadora superior a dos minutos. Set y Map se evalúan completos.\n',
  '### Tiempo por función y proyección a 1.000.000\n',
  'Base: 10.000 ventas. Para escalares y catálogo fijo se mantiene el tiempo; para recorridos del historial se multiplica por 100. TotalPorCiudadM es alias de totalPorCiudad y totalCiudad de totalCiudadUnaPasada. Para recurrentes original se usan los dos modelos del diagnóstico anterior.\n',
  tabla(['Función', 'Medido ms', 'Proyección ms para 1.000.000'],b.funciones.map(f => [f.funcion,formato(f.ms),formato(f.ms * (['valorVenta','comboRegalo','comboRegaloBruta','parMasCercano'].includes(f.funcion) ? 1 : 100))])),
  '### Ventanas, 100.000 días, k=7\n',
  tabla(['Función', 'Mediana ms'],b.ventanas.map(f => [f.funcion,formato(f.ms)])),
  'Con k fijo ambas son lineales; la ventana reduce sumas repetidas. Para k variable, la fuerza bruta puede ser cuadrática.\n',
  '### Reporte completo v0.1 frente a v1.0\n',
  tabla(['Ventas', 'Versión', 'Mediana ms'],b.reportes.map(f => [f.n,f.version,formato(f.ms)])),
  'v1.0 cumple el objetivo de cinco segundos en 100.000 ventas en esta medición. Los JSON conservan muestras sin redondear; no debe confundirse esta comparación con el salto de complejidad del algoritmo de recurrentes.\n'
].join('\n');
const archivo = 'RENDIMIENTO.md';
const base = fs.readFileSync(archivo, 'utf8').split('\n## Resultados medidos y proyección final')[0];
fs.writeFileSync(archivo, base.trimEnd() + '\n' + secciones);
const original = b.recurrentes.find(f => f.n === 10000 && f.funcion === 'clientesRecurrentes').ms;
const optimizada = b.recurrentes.find(f => f.n === 100000 && f.funcion === 'clientesRecurrentesSet').ms;
console.log(`Original 10.000: ${formato(original)} ms. Set 100.000: ${formato(optimizada)} ms.`);
