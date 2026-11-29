// Funciones de formato y calculo del carrito.
// El ahorro de cada producto lo calcula la API; aqui solo se suma y se muestra.
const NOMBRES = {
  iluminacion: "Iluminación",
  electrodomesticos: "Electrodomésticos",
  solar: "Energía solar",
};

export function nombreCategoria(categoria) {
  return NOMBRES[categoria] ?? categoria;
}

// Escribe un numero como pesos colombianos: 12900 -> "$12.900"
export function formatoPesos(valor) {
  return "$" + Math.round(valor).toLocaleString("es-CO");
}

export function totalDelCarrito(items) {
  return items.reduce((suma, producto) => suma + producto.precio, 0);
}

export function ahorroDelCarrito(items) {
  return items.reduce((suma, producto) => suma + producto.ahorroPesosMes, 0);
}

// En cuantos meses el ahorro paga la compra (redondeado hacia arriba)
export function mesesParaPagar(items) {
  const ahorro = ahorroDelCarrito(items);
  if (ahorro === 0) return 0;
  return Math.ceil(totalDelCarrito(items) / ahorro);
}

// Agrupa los productos repetidos en el formato de la API: [{ id, cantidad }]
export function agrupar(items) {
  const cantidades = new Map();
  for (const producto of items) {
    cantidades.set(producto.id, (cantidades.get(producto.id) ?? 0) + 1);
  }
  return [...cantidades].map(([id, cantidad]) => ({ id, cantidad }));
}
