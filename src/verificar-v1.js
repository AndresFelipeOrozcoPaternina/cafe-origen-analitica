const assert = require('node:assert/strict');
const { execFileSync, spawnSync } = require('node:child_process');
const { performance } = require('node:perf_hooks');
const a = require('./analitica');
const { generarVentas } = require('./generador');
const catalogo = require('./catalogo');
const temporada = require('./temporada');
const { crearInforme, totalesDiarios } = require('./reporte');
const datos = new (require('./datos'))().ventas;
const orden = v => [...v].sort();

for (const n of [0, 1, 2, 10000]) {
  const ventas = generarVentas(n);
  assert.equal(ventas.length, n);
  const ids = new Set();
  for (const v of ventas) {
    assert.ok(!ids.has(v.id)); ids.add(v.id);
    assert.deepEqual(Object.keys(v).sort(), Object.keys(datos[0]).sort());
    assert.ok(v.cantidad >= 1 && v.cantidad <= 5 && Number.isInteger(v.cantidad));
    assert.ok(catalogo.some(p => p.producto === v.producto && p.precio === v.precio));
    assert.match(v.fecha, /^2026-09-\d{2}$/);
  }
  assert.ok(new Set(ventas.map(v => v.cliente)).size <= Math.max(1, Math.floor(n / 3)));
  assert.equal(a.totalCiudadCadena(ventas, ' Medellín '), a.totalCiudadUnaPasada(ventas, 'Medellín'));
}
for (const invalido of [-1, 1.5, NaN, Infinity, '10']) assert.throws(() => generarVentas(invalido), RangeError);
for (const ventas of [[], datos, generarVentas(5000), [{ cliente: 'a' }], [{ cliente: 'a' }, { cliente: 'a' }]]) {
  const esperado = orden(a.clientesRecurrentes(ventas));
  assert.deepEqual(orden(a.clientesRecurrentesSet(ventas)), esperado);
  assert.deepEqual(orden(a.clientesRecurrentesMap(ventas)), esperado);
}
assert.deepEqual(orden(a.clientesRecurrentesSet(datos)), ['C01', 'C02', 'C03']);
assert.equal(a.primerClienteUnico(datos), 'C04');
assert.equal(a.primerClienteUnico([]), null);
assert.equal(a.primerClienteUnico([{ cliente: 'a' }, { cliente: 'a' }]), null);
for (const valor of [87000, 61000, 1]) {
  const par = a.comboRegalo(catalogo, valor);
  assert.deepEqual(par, a.comboRegaloBruta(catalogo, valor));
  if (par) { assert.equal(par[0].precio + par[1].precio, valor); assert.notEqual(par[0], par[1]); }
}
assert.equal(a.comboRegalo([], 87000), null);
assert.equal(a.comboRegalo([{ producto: 'a', precio: 5 }], 10), null);
assert.equal(a.comboRegalo([{ producto: 'a', precio: 5 }, { producto: 'b', precio: 5 }], 10).length, 2);
const estrellas = a.productoEstrellaPorCiudad([
  { ciudad: ' Cali ', producto: 'B' }, { ciudad: 'cali', producto: 'A' },
  { ciudad: 'cali', producto: 'A' }, { ciudad: 'cali', producto: 'B' }
]);
assert.deepEqual(estrellas.get('cali'), { producto: 'b', apariciones: 2 });
assert.equal(a.productoEstrellaPorCiudad([]).size, 0);
assert.deepEqual(a.mejorSemana(temporada), { total: 3670, diaInicio: 24 });
const dias = Array.from({ length: 100000 }, () => Math.floor(Math.random() * 1000));
for (const entrada of [temporada, dias, [-9, -2, -3], [], [1, 1, 1]]) {
  for (const k of [1, 2, 7, entrada.length + 1]) assert.deepEqual(a.mejorSemana(entrada, k), a.mejorSemanaBruta(entrada, k));
}
for (const k of [0, -1, 1.5]) assert.throws(() => a.mejorSemana(temporada, k), RangeError);
for (const presupuesto of [100000, 140000, 40000, 87000, 0]) {
  let maximo = -1;
  for (let i = 0; i < catalogo.length; i++) for (let j = i + 1; j < catalogo.length; j++) {
    const suma = catalogo[i].precio + catalogo[j].precio;
    if (suma <= presupuesto) maximo = Math.max(maximo, suma);
  }
  const par = a.parMasCercano(catalogo, presupuesto);
  assert.equal(par ? par[0].precio + par[1].precio : -1, maximo);
}
assert.equal(a.parMasCercano([], 100000), null);
assert.equal(a.parMasCercano([catalogo[0]], 100000), null);
const congeladas = Object.freeze(datos.map(v => Object.freeze({ ...v })));
const informe = crearInforme(congeladas);
assert.equal(informe.resumen['Total COP'], 985000);
assert.equal(informe.cupon, 'C04');
assert.equal(informe.semana, null); // Solo seis días en Día 1; no se inventa una semana.
assert.deepEqual(totalesDiarios([{ fecha: '2026-09-01', cantidad: 1, precio: 5 },
  { fecha: '2026-09-03', cantidad: 1, precio: 7 }]).map(d => d.total), [5, 0, 7]);
assert.equal(crearInforme([]).resumen['Total COP'], 0);
const inicio = performance.now();
const salida = execFileSync(process.execPath, [require.resolve('./reporte'), '100000'], { encoding: 'utf8' });
const ms = performance.now() - inicio;
assert.doesNotMatch(salida, /NaN|undefined/);
for (const titulo of ['CLIENTES RECURRENTES', 'PRODUCTO ESTRELLA', 'COMBO DE REGALO', 'CLIENTE PARA CUPÓN', 'MEJOR SEMANA']) assert.ok(salida.includes(titulo));
assert.equal(spawnSync(process.execPath, [require.resolve('./reporte'), '-1']).status, 1);
assert.equal(spawnSync(process.execPath, [require.resolve('./reporte'), '2.5']).status, 1);
assert.ok(ms < 5000, `Reporte 100.000: ${ms} ms`);
console.log(`OK: pruebas v1.0 y reporte CLI de 100.000 en ${ms.toFixed(2)} ms.`);
