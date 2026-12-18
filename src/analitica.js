const Datos = require('./datos');
const instanciaDatos = new Datos();

const ventas = instanciaDatos.ventas;

function mostrarNumero4() {
  console.log("El cuarto valor es:",ventas[3]);
}

function mostrarPrimerDato() {
  console.log("El primer dato es:",ventas[0]);
}

function mostrarUlitimoDato() {
  const tamaFinal = ventas.length - 1;
  console.log("El dato final es:",ventas[tamaFinal]);
}

function mostrarTabla() {
  console.table(ventas);
}

function valorVenta(venta) {
  return venta.cantidad * venta.precio;
}

function totalVendido(ventas) {
  let total = 0;

  for (const venta of ventas) {
    total += valorVenta(venta);
  }

  return total;
}

function unidadesVendidas(ventas){
  let cantidad=0;

   for (const venta of ventas) {
    cantidad += venta.cantidad;
  }

  return cantidad;

}
 

function ventaMayor(ventas) {
  let mayor = null;
  for (const venta of ventas) {
    if (mayor === null || valorVenta(venta) > valorVenta(mayor)) {
      mayor = venta;
    }
  }
  return mayor;
}

function ticketpromedio(ventas) {
  let sumaValida = 0;
  let cantidadVentasValidas = 0;
  for (const venta of ventas) {
    if (venta.cantidad > 0) {
      sumaValida += valorVenta(venta);
      cantidadVentasValidas += 1;
    }
  }
  return cantidadVentasValidas === 0 ? 0 : sumaValida / cantidadVentasValidas;
}
function ventasPorCiudad(ventas, ciudad){
  let ciudadbuscada= ciudad.trim().toLowerCase();
  let cantidad = 0;

  for (const venta of ventas){

    let minuscula= venta.ciudad.trim().toLowerCase();

   if(ciudadbuscada === minuscula){

     cantidad += valorVenta(venta); 

   }

   
  }
  return [ciudad, cantidad]

}

//========================================== parte 3 del dia 1 ==================================================================================================================0


// El reduce es para entregar solo un dato 
function TotalVendidoM(ventas) {
  return ventas.reduce((v, venta) => {
    return v + (venta.precio * venta.cantidad);
  }, 0);
}


function unidadesVendidasM(ventas){

  return ventas.reduce((v, venta) => {
    return v + venta.cantidad 

  }, 0)

}

function TotalPorCiudadM(ventas) {
  return ventas.reduce((acumulador, venta) => {
    const ciudadLimpia = venta.ciudad.trim().toLowerCase();
    acumulador[ciudadLimpia] = (acumulador[ciudadLimpia] || 0) + (venta.precio*venta.cantidad);
    return acumulador;
  }, {});
}


function ventasPorCiudadM(ventas){
   return ventas.reduce((acumulador, venta) => {
    const ciudadLimpia = venta.ciudad.trim().toLowerCase();
    acumulador[ciudadLimpia] = (acumulador[ciudadLimpia] || 0) + 1;
    return acumulador;
  }, {});

}

function unidadesPorProducto(ventas){
  return ventas.reduce((c, producto)=>{
    const productolimpio= producto.producto.trim().toLowerCase();
    c[productolimpio] = (c[productolimpio] || 0) + producto.cantidad;
    return c;

  }, {});
}

function topProductosPorValor(ventas, k) {
  const copiaVentas = [...ventas];

  const totalesPorProducto = copiaVentas.reduce((acc, venta) => {
    const prod = venta.producto.trim().toLowerCase();
    acc[prod] = (acc[prod] || 0) + valorVenta(venta);
    return acc;
  }, {});

  return Object.entries(totalesPorProducto)
    .sort((a, b) => b[1] - a[1])
    .slice(0, k);
}


//==================================================== Llamada de los datos ==========================================================================================================

function ventasDelDia(ventas, fecha) {
  return ventas.filter(venta => venta.fecha === fecha);
}



module.exports = {
  ventas,
  valorVenta,
  totalVendido,
  unidadesVendidas,
  ventaMayor,
  ticketpromedio,
  ventasPorCiudad,
  TotalVendidoM,
  unidadesVendidasM,
  ventasPorCiudadM,
  TotalPorCiudadM,
  unidadesPorProducto,
  topProductosPorValor,
  ventasDelDia
};

// Versión de diagnóstico: conserva el algoritmo original con su búsqueda includes.
function clientesRecurrentes(ventas) {
  const recurrentes = [];
  for (let i = 0; i < ventas.length; i++) {
    for (let j = i + 1; j < ventas.length; j++) {
      if (ventas[i].cliente === ventas[j].cliente && !recurrentes.includes(ventas[i].cliente)) {
        recurrentes.push(ventas[i].cliente);
      }
    }
  }
  return recurrentes;
}
module.exports.clientesRecurrentes = clientesRecurrentes;

function totalCiudadCadena(ventas, ciudad) {
  const buscada = ciudad.trim().toLowerCase();
  return ventas.map(v => ({ ...v, ciudad: v.ciudad.trim().toLowerCase() }))
    .filter(v => v.ciudad === buscada).map(valorVenta).reduce((a, b) => a + b, 0);
}
function totalCiudadUnaPasada(ventas, ciudad) {
  const buscada = ciudad.trim().toLowerCase();
  let total = 0;
  for (const venta of ventas) {
    if (venta.ciudad.trim().toLowerCase() === buscada) total += valorVenta(venta);
  }
  return total;
}
Object.assign(module.exports, { totalCiudadCadena, totalCiudadUnaPasada,
  totalCiudad: totalCiudadUnaPasada, totalPorCiudad: TotalPorCiudadM });

function clientesRecurrentesSet(ventas) {
  const vistos = new Set();
  const recurrentes = new Set();
  for (const { cliente } of ventas) {
    if (vistos.has(cliente)) recurrentes.add(cliente);
    else vistos.add(cliente);
  }
  return recurrentes.size === 0 ? [] : [...recurrentes];
}
function comprasPorCliente(ventas) {
  const compras = new Map();
  for (const { cliente } of ventas) compras.set(cliente, compras.has(cliente) ? compras.get(cliente) + 1 : 1);
  return compras;
}
function clientesRecurrentesMap(ventas) {
  const recurrentes = [];
  for (const [cliente, compras] of comprasPorCliente(ventas)) {
    if (compras > 1) recurrentes.push(cliente);
  }
  return recurrentes;
}
Object.assign(module.exports, { clientesRecurrentesSet, comprasPorCliente, clientesRecurrentesMap });

function comboRegaloBruta(catalogo, valor) {
  for (let i = 0; i < catalogo.length; i++) {
    for (let j = i + 1; j < catalogo.length; j++) {
      if (catalogo[i].producto !== catalogo[j].producto && catalogo[i].precio + catalogo[j].precio === valor) return [catalogo[i], catalogo[j]];
    }
  }
  return null;
}
function comboRegalo(catalogo, valor) {
  const vistos = new Map();
  for (const producto of catalogo) {
    const otro = vistos.get(valor - producto.precio);
    if (otro && otro.producto !== producto.producto) return [otro, producto];
    vistos.set(producto.precio, producto);
  }
  return null;
}
function productoEstrellaPorCiudad(ventas) {
  const ciudades = new Map();
  for (const venta of ventas) {
    const ciudad = venta.ciudad.trim().toLowerCase();
    const producto = venta.producto.trim().toLowerCase();
    if (!ciudades.has(ciudad)) ciudades.set(ciudad, new Map());
    const frecuencias = ciudades.get(ciudad);
    frecuencias.set(producto, (frecuencias.get(producto) || 0) + 1);
  }
  const resultado = new Map();
  for (const [ciudad, frecuencias] of ciudades) {
    let estrella = null;
    for (const [producto, apariciones] of frecuencias) {
      // Empate: primer producto que apareció en el historial de esa ciudad.
      if (estrella === null || apariciones > estrella.apariciones) estrella = { producto, apariciones };
    }
    resultado.set(ciudad, estrella);
  }
  return resultado;
}
function primerClienteUnico(ventas) {
  const compras = comprasPorCliente(ventas);
  for (const { cliente } of ventas) if (compras.get(cliente) === 1) return cliente;
  return null;
}
Object.assign(module.exports, { comboRegaloBruta, comboRegalo, productoEstrellaPorCiudad, primerClienteUnico });

function ventanaValida(dias, k) {
  if (!Number.isInteger(k) || k <= 0) throw new RangeError('k debe ser entero positivo');
  return k <= dias.length;
}
function mejorSemanaBruta(dias, k = 7) {
  if (!ventanaValida(dias, k)) return null;
  let mejor = { total: -Infinity, diaInicio: 1 };
  for (let i = 0; i <= dias.length - k; i++) {
    let total = 0;
    for (let j = i; j < i + k; j++) total += dias[j];
    if (total > mejor.total) mejor = { total, diaInicio: i + 1 };
  }
  return mejor;
}
function mejorSemana(dias, k = 7) {
  if (!ventanaValida(dias, k)) return null;
  let suma = 0;
  for (let i = 0; i < k; i++) suma += dias[i];
  let mejor = { total: suma, diaInicio: 1 };
  for (let i = k; i < dias.length; i++) {
    suma += dias[i] - dias[i - k];
    if (suma > mejor.total) mejor = { total: suma, diaInicio: i - k + 2 };
  }
  return mejor;
}
function parMasCercano(catalogo, presupuesto) {
  const ordenados = [...catalogo].sort((a, b) => a.precio - b.precio);
  let izquierda = 0, derecha = ordenados.length - 1, mejor = null, sumaMejor = -Infinity;
  while (izquierda < derecha) {
    const suma = ordenados[izquierda].precio + ordenados[derecha].precio;
    if (suma > presupuesto) derecha--;
    else {
      if (suma > sumaMejor) { mejor = [ordenados[izquierda], ordenados[derecha]]; sumaMejor = suma; }
      izquierda++;
    }
  }
  return mejor;
}
Object.assign(module.exports, { mejorSemanaBruta, mejorSemana, parMasCercano });
