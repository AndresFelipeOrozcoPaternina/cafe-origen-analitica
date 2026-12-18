function sumar(contador, n = 1) { contador.operaciones = (contador.operaciones || 0) + n; }
function totalVendido(ventas, contador) {
  let total = 0;
  for (const venta of ventas) { sumar(contador); total += venta.cantidad * venta.precio; }
  return total;
}
function ventaMayor(ventas, contador) {
  let mayor = null;
  for (const venta of ventas) {
    sumar(contador, 2); // Visita y comparación con null.
    if (mayor !== null) sumar(contador); // Comparación de valores, si se evalúa.
    if (mayor === null || venta.cantidad * venta.precio > mayor.cantidad * mayor.precio) mayor = venta;
  }
  return mayor;
}
function totalPorCiudad(ventas, contador) {
  const totales = Object.create(null);
  for (const venta of ventas) {
    sumar(contador);
    const ciudad = venta.ciudad.trim().toLowerCase();
    totales[ciudad] = (totales[ciudad] || 0) + venta.cantidad * venta.precio;
  }
  return totales;
}
function primeraVenta(ventas, contador) { sumar(contador); return ventas[0] ?? null; }
module.exports = { totalVendido, ventaMayor, totalPorCiudad, primeraVenta };
