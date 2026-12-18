const { generarVentas } = require('./generador');
const funciones = require('./instrumentadas');
function medirOperaciones() {
  return [100, 1000, 10000, 100000].map(n => {
    const ventas = generarVentas(n);
    const fila = { n };
    for (const [nombre, funcion] of Object.entries(funciones)) {
      const contador = { operaciones: 0 };
      funcion(ventas, contador);
      fila[nombre] = contador.operaciones;
    }
    return fila;
  });
}
if (require.main === module) console.table(medirOperaciones());
module.exports = { medirOperaciones };
