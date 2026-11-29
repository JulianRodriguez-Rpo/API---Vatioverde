// CAPA DE SERVICIOS: reglas de los pedidos.
// El precio y el total se calculan en el servidor con los datos de la base de datos:
// nunca se confia en el precio que llega desde el navegador.
import * as repoPedidos from "../repositorios/pedidos.repositorio.js";
import { obtener as obtenerProducto } from "./productos.servicio.js";
import { ErrorApi } from "../errores.js";

const MAX_CANTIDAD = 99;

export function crear(cuerpo) {
  const errores = [];

  const cliente = typeof cuerpo.cliente === "string" ? cuerpo.cliente.trim() : "";
  if (cliente.length < 2 || cliente.length > 80) {
    errores.push("cliente: debe tener entre 2 y 80 caracteres");
  }
  if (!Array.isArray(cuerpo.productos) || cuerpo.productos.length === 0) {
    errores.push("productos: debe ser una lista con al menos un producto");
  }
  if (errores.length > 0) {
    throw new ErrorApi(400, "Datos del pedido no validos", errores);
  }

  // Agrupa los productos repetidos: [{ id: 1, cantidad: 2 }, ...]
  const cantidades = new Map();
  cuerpo.productos.forEach((item, indice) => {
    const id = item?.id;
    const cantidad = item?.cantidad === undefined ? 1 : item.cantidad;
    if (!Number.isInteger(id) || id <= 0) {
      errores.push(`productos[${indice}].id: debe ser un entero mayor que 0`);
      return;
    }
    if (!Number.isInteger(cantidad) || cantidad < 1 || cantidad > MAX_CANTIDAD) {
      errores.push(`productos[${indice}].cantidad: debe ser un entero entre 1 y ${MAX_CANTIDAD}`);
      return;
    }
    cantidades.set(id, (cantidades.get(id) ?? 0) + cantidad);
  });
  if (errores.length > 0) {
    throw new ErrorApi(400, "Datos del pedido no validos", errores);
  }

  // Revisa que cada producto exista y toma su precio actual de la base de datos
  const items = [];
  for (const [id, cantidad] of cantidades) {
    let producto;
    try {
      producto = obtenerProducto(id);
    } catch {
      throw new ErrorApi(400, `El producto ${id} no existe`);
    }
    items.push({
      productoId: producto.id,
      nombre: producto.nombre,
      cantidad,
      precioUnitario: producto.precio,
    });
  }

  const total = items.reduce((suma, item) => suma + item.precioUnitario * item.cantidad, 0);
  const fecha = new Date().toISOString();
  const id = repoPedidos.guardar({ cliente, fecha, total, items });
  return repoPedidos.buscarPorId(id);
}

export function listar() {
  return repoPedidos.listar();
}
