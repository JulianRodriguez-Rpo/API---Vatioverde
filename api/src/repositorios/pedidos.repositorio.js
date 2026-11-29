// CAPA DE REPOSITORIO: SQL sobre las tablas pedidos y pedido_items.
import { bd } from "../bd.js";

function itemsDelPedido(pedidoId) {
  return bd()
    .prepare(`SELECT producto_id AS productoId, nombre, cantidad,
              precio_unitario AS precioUnitario
              FROM pedido_items WHERE pedido_id = ? ORDER BY id`)
    .all(pedidoId);
}

// Guarda el pedido y sus productos en una sola transaccion:
// si algo falla, no queda un pedido a medias
export function guardar({ cliente, fecha, total, items }) {
  const conexion = bd();
  conexion.exec("BEGIN");
  try {
    const resultado = conexion
      .prepare("INSERT INTO pedidos (cliente, fecha, total) VALUES (?, ?, ?)")
      .run(cliente, fecha, total);
    const pedidoId = Number(resultado.lastInsertRowid);

    const insertarItem = conexion.prepare(`INSERT INTO pedido_items
      (pedido_id, producto_id, nombre, cantidad, precio_unitario)
      VALUES (?, ?, ?, ?, ?)`);
    for (const item of items) {
      insertarItem.run(pedidoId, item.productoId, item.nombre, item.cantidad, item.precioUnitario);
    }

    conexion.exec("COMMIT");
    return pedidoId;
  } catch (error) {
    conexion.exec("ROLLBACK");
    throw error;
  }
}

export function buscarPorId(id) {
  const fila = bd().prepare("SELECT id, cliente, fecha, total FROM pedidos WHERE id = ?").get(id);
  if (!fila) return null;
  return { ...fila, items: itemsDelPedido(id) };
}

export function listar() {
  const filas = bd()
    .prepare("SELECT id, cliente, fecha, total FROM pedidos ORDER BY id DESC")
    .all();
  return filas.map((fila) => ({ ...fila, items: itemsDelPedido(fila.id) }));
}
