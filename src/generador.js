const catalogo = [
  ['Origen Nariño 250 g', 26000], ['Origen Huila 500 g', 42000],
  ['Origen Sierra 500 g', 45000], ['Filtros de papel x100', 18000],
  ['Taza de cerámica', 35000], ['Origen Huila 1 kg', 79000],
  ['Prensa francesa', 95000], ['Molino manual', 120000]
];
const ciudades = ['Medellín', 'Bogotá', 'Cali', 'Pereira'];

function generarVentas(n, azar = Math.random) {
  if (!Number.isSafeInteger(n) || n < 0) throw new RangeError('n debe ser un entero no negativo');
  const ventas = [];
  const clientes = Math.max(1, Math.floor(n / 3));
  for (let i = 0; i < n; i++) {
    const [producto, precio] = catalogo[Math.floor(azar() * catalogo.length)];
    ventas.push({ id: i + 1, fecha: `2026-09-${String(i % 30 + 1).padStart(2, '0')}`,
      cliente: `C${String(1 + Math.floor(azar() * clientes)).padStart(2, '0')}`,
      producto, ciudad: ciudades[Math.floor(azar() * ciudades.length)],
      cantidad: 1 + Math.floor(azar() * 5), precio });
  }
  return ventas;
}
// El enunciado muestra «generarVentasNo»: se conserva como alias compatible.
module.exports = { generarVentas, generarVentasNo: generarVentas };
