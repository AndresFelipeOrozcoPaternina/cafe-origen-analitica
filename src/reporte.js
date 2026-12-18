const Datos = require('./datos');
const a = require('./analitica');
const catalogo = require('./catalogo');
const { generarVentas } = require('./generador');

function resumen(ventas) {
  const mayor = a.ventaMayor(ventas);
  let efectivas = 0;
  for (const v of ventas) if (v.cantidad > 0) efectivas++;
  return { Registros: ventas.length, 'Ventas efectivas': efectivas,
    Unidades: a.unidadesVendidas(ventas), 'Total COP': a.totalVendido(ventas),
    'Ticket promedio COP': a.ticketpromedio(ventas),
    'Mayor venta COP': mayor === null ? 0 : a.valorVenta(mayor) };
}
function totalesDiarios(ventas) {
  const dias = new Map();
  for (const v of ventas) dias.set(v.fecha, (dias.get(v.fecha) || 0) + a.valorVenta(v));
  const fechas = [...dias.keys()].sort();
  if (fechas.length === 0) return [];
  const resultado = [];
  const ultima = Date.parse(`${fechas.at(-1)}T00:00:00Z`);
  for (let fecha = Date.parse(`${fechas[0]}T00:00:00Z`); fecha <= ultima; fecha += 86400000) {
    const iso = new Date(fecha).toISOString().slice(0, 10);
    resultado.push({ fecha: iso, total: dias.get(iso) || 0 });
  }
  return resultado;
}
function crearInforme(ventas) {
  const dias = totalesDiarios(ventas);
  const semana = a.mejorSemana(dias.map(d => d.total), 7);
  return {
    resumen: resumen(ventas), ciudades: a.totalPorCiudad(ventas),
    registrosPorCiudad: a.ventasPorCiudadM(ventas), unidades: a.unidadesPorProducto(ventas),
    top: a.topProductosPorValor(ventas, 3), recurrentes: a.clientesRecurrentesSet(ventas),
    estrellas: a.productoEstrellaPorCiudad(ventas), combo: a.comboRegalo(catalogo, 87000),
    cupon: a.primerClienteUnico(ventas),
    semana: semana && { fechaInicio: dias[semana.diaInicio - 1].fecha, totalCOP: semana.total },
    diarios: ['2026-09-01', '2026-09-07'].map(fecha => ({ fecha, ...resumen(a.ventasDelDia(ventas, fecha)) }))
  };
}
function mostrarReporte(ventas, salida = console) {
  const informe = crearInforme(ventas);
  const seccion = titulo => salida.log(`\n${titulo}`);
  salida.log('CAFÉ ORIGEN | INFORME DE VENTAS | v1.0 | valores en COP');
  seccion('1. RESUMEN GENERAL'); salida.table([informe.resumen]);
  seccion('2. VENTAS POR CIUDAD');
  salida.table(Object.entries(informe.ciudades).map(([Ciudad, Total]) => ({
    Ciudad, Registros: informe.registrosPorCiudad[Ciudad], 'Total COP': Total })));
  seccion('3. UNIDADES POR PRODUCTO'); salida.table(informe.unidades);
  seccion('4. TOP 3 DE PRODUCTOS POR VALOR');
  salida.table(informe.top.map(([Producto, Total], i) => ({ Puesto: i + 1, Producto, 'Total COP': Total })));
  seccion('5. CLIENTES RECURRENTES');
  salida.log(`Total: ${informe.recurrentes.length}. Muestra de hasta 20: ${informe.recurrentes.slice(0, 20).join(', ') || 'Sin clientes'}`);
  seccion('6. PRODUCTO ESTRELLA POR CIUDAD');
  salida.table([...informe.estrellas].map(([Ciudad, estrella]) => ({ Ciudad, ...estrella })));
  seccion('7. COMBO DE REGALO SUGERIDO ($87.000)'); salida.table(informe.combo || []);
  seccion('8. CLIENTE PARA CUPÓN'); salida.log(informe.cupon || 'Sin cliente único');
  seccion('9. MEJOR SEMANA'); salida.log(informe.semana || 'Se necesitan al menos siete días de historial');
  seccion('DETALLE DIARIO');
  for (const dia of informe.diarios) {
    salida.log(`${dia.fecha}${dia.Registros === 0 ? ' | Sin ventas' : ''}`); salida.table([dia]);
  }
  return informe;
}
if (require.main === module) {
  try {
    const argumento = process.argv[2];
    if (process.argv.length > 3 || (argumento !== undefined && !/^\d+$/.test(argumento))) {
      throw new Error('Uso: node src/reporte.js [n entero no negativo]');
    }
    const ventas = argumento === undefined ? new Datos().ventas : generarVentas(Number(argumento));
    mostrarReporte(ventas);
  } catch (error) { console.error(error.message); process.exitCode = 1; }
}
module.exports = { resumen, totalesDiarios, crearInforme, mostrarReporte };
