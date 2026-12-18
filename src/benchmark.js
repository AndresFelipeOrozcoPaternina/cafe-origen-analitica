const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const os = require('node:os');
const { performance } = require('node:perf_hooks');
const { execFileSync } = require('node:child_process');
const a = require('./analitica');
const { generarVentas } = require('./generador');
const catalogo = require('./catalogo');
const { mostrarReporte, crearInforme } = require('./reporte');
function azarConSemilla(semilla = 2026) {
  return () => { semilla = (Math.imul(1664525, semilla) + 1013904223) >>> 0; return semilla / 4294967296; };
}
function historico(ventas) {
  const fixture = nombre => fs.readFileSync(path.join(__dirname, '../pruebas/fixtures', nombre), 'utf8');
  const Datos = class { constructor() { this.ventas = ventas; } };
  const contexto = { require: () => Datos, module: { exports: {} }, console };
  vm.runInNewContext(fixture('analitica-v01.js'), contexto);
  const analitica = contexto.module.exports;
  vm.runInNewContext(fixture('reporte-v01.js'), {
    require: nombre => nombre === './datos' ? Datos : analitica, console
  });
}
if (process.argv[2] === '--worker') {
  const ventas = generarVentas(Number(process.argv[4]), azarConSemilla());
  if (process.argv[3] === 'v0.1') historico(ventas);
  else mostrarReporte(ventas);
} else if (require.main === module) main();

function mediana(valores) { return [...valores].sort((x, y) => x - y)[Math.floor(valores.length / 2)]; }
function medirFuncion(fn, repeticiones = 5) {
  fn(); // Calentamiento fuera de las muestras.
  const muestras = [];
  for (let i = 0; i < repeticiones; i++) {
    const inicio = performance.now(); fn(); muestras.push(performance.now() - inicio);
  }
  return { ms: mediana(muestras), muestras };
}
function main() {
  const recurrentes = [];
  for (const n of [1000, 10000, 100000]) {
    const ventas = generarVentas(n, azarConSemilla());
    for (const nombre of ['clientesRecurrentes', 'clientesRecurrentesSet', 'clientesRecurrentesMap']) {
      if (n === 100000 && nombre === 'clientesRecurrentes') {
        recurrentes.push({ n, funcion: nombre, ms: null, motivo: 'Omitida: proyección conservadora > 120 s' });
        continue;
      }
      console.time(`${nombre} ${n}`);
      const medicion = medirFuncion(() => a[nombre](ventas), nombre === 'clientesRecurrentes' ? 3 : 5);
      console.timeEnd(`${nombre} ${n}`);
      recurrentes.push({ n, funcion: nombre, ...medicion });
    }
  }
  const ventas = generarVentas(10000, azarConSemilla());
  const funciones = [];
  const llamadas = {
    valorVenta: () => a.valorVenta(ventas[0]), totalVendido: () => a.totalVendido(ventas),
    TotalVendidoM: () => a.TotalVendidoM(ventas), unidadesVendidas: () => a.unidadesVendidas(ventas),
    unidadesVendidasM: () => a.unidadesVendidasM(ventas), ventaMayor: () => a.ventaMayor(ventas),
    ticketpromedio: () => a.ticketpromedio(ventas), ventasPorCiudad: () => a.ventasPorCiudad(ventas, 'Medellín'),
    totalPorCiudad: () => a.totalPorCiudad(ventas), ventasPorCiudadM: () => a.ventasPorCiudadM(ventas),
    unidadesPorProducto: () => a.unidadesPorProducto(ventas), topProductosPorValor: () => a.topProductosPorValor(ventas, 3),
    ventasDelDia: () => a.ventasDelDia(ventas, '2026-09-01'),
    totalCiudadCadena: () => a.totalCiudadCadena(ventas, 'Medellín'),
    totalCiudadUnaPasada: () => a.totalCiudadUnaPasada(ventas, 'Medellín'),
    comprasPorCliente: () => a.comprasPorCliente(ventas),
    clientesRecurrentesSet: () => a.clientesRecurrentesSet(ventas),
    clientesRecurrentesMap: () => a.clientesRecurrentesMap(ventas),
    productoEstrellaPorCiudad: () => a.productoEstrellaPorCiudad(ventas),
    primerClienteUnico: () => a.primerClienteUnico(ventas),
    crearInforme: () => crearInforme(ventas),
    comboRegaloBruta: () => a.comboRegaloBruta(catalogo, 87000),
    comboRegalo: () => a.comboRegalo(catalogo, 87000),
    parMasCercano: () => a.parMasCercano(catalogo, 100000),
    mejorSemana: () => a.mejorSemana(ventas.map(v => v.cantidad * v.precio), 7)
  };
  for (const [funcion, fn] of Object.entries(llamadas)) funciones.push({ funcion, ...medirFuncion(fn) });
  const dias = Array.from({ length: 100000 }, () => Math.floor(Math.random() * 1000));
  const ventanas = ['mejorSemanaBruta', 'mejorSemana'].map(funcion => ({ funcion, n: dias.length,
    ...medirFuncion(() => a[funcion](dias, 7)) }));
  const reportes = [];
  for (const n of [10000, 100000]) for (const version of ['v0.1', 'v1.0']) {
    const muestras = [];
    for (let i = 0; i < 3; i++) {
      const inicio = performance.now();
      execFileSync(process.execPath, [__filename, '--worker', version, String(n)], { stdio: 'pipe', timeout: 15000 });
      muestras.push(performance.now() - inicio);
    }
    reportes.push({ n, version, ms: mediana(muestras), muestras });
  }
  const datos = { fecha: new Date().toISOString(), node: process.version, sistema: `${os.platform()} ${os.release()}`,
    cpu: os.cpus()[0].model, semilla: 2026, recurrentes, funciones, ventanas, reportes };
  fs.mkdirSync('mediciones', { recursive: true });
  fs.writeFileSync('mediciones/benchmark.json', JSON.stringify(datos, null, 2));
  console.table(recurrentes.map(({ muestras, ...fila }) => fila));
  console.table(reportes.map(({ muestras, ...fila }) => fila));
  console.table(ventanas.map(({ muestras, ...fila }) => fila));
}
module.exports = { azarConSemilla, mediana, medirFuncion };
