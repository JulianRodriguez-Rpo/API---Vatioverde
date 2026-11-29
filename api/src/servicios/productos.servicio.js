// CAPA DE SERVICIOS: reglas del negocio (validaciones y calculo del ahorro).
// No conoce HTTP ni SQL: solo llama al repositorio.
import * as repo from "../repositorios/productos.repositorio.js";
import { ErrorApi } from "../errores.js";

export const CATEGORIAS = ["iluminacion", "electrodomesticos", "solar"];
export const TARIFA = 950; // COP por kWh (tarifa de ejemplo)
const DIAS_MES = 30;

// Cuantos kWh ahorra un producto al mes: (watts viejos - watts nuevos) x horas x dias / 1000
export function ahorroKwhMes(p) {
  const kwh = ((p.wattsAntes - p.wattsDespues) * p.horasDia * DIAS_MES) / 1000;
  return Math.round(kwh * 100) / 100; // dos decimales
}

// Cuantos pesos ahorra un producto al mes
export function ahorroPesosMes(p) {
  return Math.round(ahorroKwhMes(p) * TARIFA);
}

// Agrega al producto los valores calculados que el frontend necesita
export function conCalculos(p) {
  return { ...p, ahorroKwhMes: ahorroKwhMes(p), ahorroPesosMes: ahorroPesosMes(p) };
}

// Revisa los datos de un producto. Devuelve la lista de errores (vacia si todo esta bien)
export function erroresDeProducto(datos) {
  const errores = [];
  if (typeof datos.nombre !== "string" || datos.nombre.trim().length < 3) {
    errores.push("nombre: debe tener al menos 3 letras");
  }
  if (!CATEGORIAS.includes(datos.categoria)) {
    errores.push(`categoria: debe ser una de ${CATEGORIAS.join(", ")}`);
  }
  if (!Number.isInteger(datos.precio) || datos.precio <= 0) {
    errores.push("precio: debe ser un entero mayor que 0");
  }
  if (!Number.isInteger(datos.wattsAntes) || datos.wattsAntes < 0) {
    errores.push("wattsAntes: debe ser un entero mayor o igual a 0");
  }
  if (!Number.isInteger(datos.wattsDespues) || datos.wattsDespues < 0) {
    errores.push("wattsDespues: debe ser un entero mayor o igual a 0");
  }
  if (
    Number.isInteger(datos.wattsAntes) &&
    Number.isInteger(datos.wattsDespues) &&
    datos.wattsDespues > datos.wattsAntes
  ) {
    errores.push("wattsDespues: el equipo nuevo no puede gastar mas que el viejo");
  }
  if (typeof datos.horasDia !== "number" || datos.horasDia <= 0 || datos.horasDia > 24) {
    errores.push("horasDia: debe ser un numero mayor que 0 y hasta 24");
  }
  return errores;
}

// Toma solo los campos que nos interesan del cuerpo de la peticion
function aDatosProducto(cuerpo) {
  return {
    nombre: typeof cuerpo.nombre === "string" ? cuerpo.nombre.trim() : cuerpo.nombre,
    categoria: cuerpo.categoria,
    precio: cuerpo.precio,
    wattsAntes: cuerpo.wattsAntes,
    wattsDespues: cuerpo.wattsDespues,
    horasDia: cuerpo.horasDia,
  };
}

function validarOLanzar(datos) {
  const errores = erroresDeProducto(datos);
  if (errores.length > 0) {
    throw new ErrorApi(400, "Datos del producto no validos", errores);
  }
}

export function listar(categoria) {
  if (categoria !== undefined && !CATEGORIAS.includes(categoria)) {
    throw new ErrorApi(400, `categoria no valida. Usa una de: ${CATEGORIAS.join(", ")}`);
  }
  return repo.listar(categoria).map(conCalculos);
}

export function obtener(id) {
  const producto = repo.buscarPorId(id);
  if (!producto) throw new ErrorApi(404, `No existe el producto ${id}`);
  return conCalculos(producto);
}

export function crear(cuerpo) {
  const datos = aDatosProducto(cuerpo);
  validarOLanzar(datos);
  return conCalculos(repo.crear(datos));
}

export function actualizar(id, cuerpo) {
  obtener(id); // lanza 404 si el producto no existe
  const datos = aDatosProducto(cuerpo);
  validarOLanzar(datos);
  return conCalculos(repo.actualizar(id, datos));
}

export function borrar(id) {
  if (!repo.borrar(id)) throw new ErrorApi(404, `No existe el producto ${id}`);
}
