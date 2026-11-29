// CAPA DE REPOSITORIO: la unica capa que escribe SQL sobre la tabla productos.
import { bd } from "../bd.js";

// Convierte una fila de la base de datos (snake_case) al formato de la API (camelCase)
function aProducto(fila) {
  if (!fila) return null;
  return {
    id: fila.id,
    nombre: fila.nombre,
    categoria: fila.categoria,
    precio: fila.precio,
    wattsAntes: fila.watts_antes,
    wattsDespues: fila.watts_despues,
    horasDia: fila.horas_dia,
  };
}

// Revisa si la base de datos ya tiene sus tablas (si no, hay que ejecutar npm run crear-bd)
export function tablasCreadas() {
  const fila = bd()
    .prepare("SELECT name FROM sqlite_master WHERE type = 'table' AND name = 'productos'")
    .get();
  return Boolean(fila);
}

export function listar(categoria) {
  const filas = categoria
    ? bd().prepare("SELECT * FROM productos WHERE categoria = ? ORDER BY id").all(categoria)
    : bd().prepare("SELECT * FROM productos ORDER BY id").all();
  return filas.map(aProducto);
}

export function buscarPorId(id) {
  return aProducto(bd().prepare("SELECT * FROM productos WHERE id = ?").get(id));
}

export function crear(p) {
  const resultado = bd()
    .prepare(`INSERT INTO productos (nombre, categoria, precio, watts_antes, watts_despues, horas_dia)
              VALUES (?, ?, ?, ?, ?, ?)`)
    .run(p.nombre, p.categoria, p.precio, p.wattsAntes, p.wattsDespues, p.horasDia);
  return buscarPorId(Number(resultado.lastInsertRowid));
}

export function actualizar(id, p) {
  bd()
    .prepare(`UPDATE productos SET nombre = ?, categoria = ?, precio = ?,
              watts_antes = ?, watts_despues = ?, horas_dia = ? WHERE id = ?`)
    .run(p.nombre, p.categoria, p.precio, p.wattsAntes, p.wattsDespues, p.horasDia, id);
  return buscarPorId(id);
}

export function borrar(id) {
  return bd().prepare("DELETE FROM productos WHERE id = ?").run(id).changes > 0;
}
