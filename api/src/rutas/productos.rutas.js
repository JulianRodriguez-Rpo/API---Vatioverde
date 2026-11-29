// CAPA DE RUTAS: recibe la peticion HTTP, llama al servicio y responde en JSON.
import { Router } from "express";
import * as servicio from "../servicios/productos.servicio.js";
import { ErrorApi } from "../errores.js";

export const rutasProductos = Router();

// Convierte el :id de la ruta a numero. Si no es un entero positivo, responde 400
function leerId(texto) {
  const id = Number(texto);
  if (!Number.isInteger(id) || id <= 0) {
    throw new ErrorApi(400, "El id debe ser un entero mayor que 0");
  }
  return id;
}

// GET /api/productos?categoria=solar  (el filtro es opcional)
rutasProductos.get("/", (req, res) => {
  res.status(200).json(servicio.listar(req.query.categoria));
});

// GET /api/productos/:id
rutasProductos.get("/:id", (req, res) => {
  res.status(200).json(servicio.obtener(leerId(req.params.id)));
});

// POST /api/productos  (crea un producto)
rutasProductos.post("/", (req, res) => {
  res.status(201).json(servicio.crear(req.body ?? {}));
});

// PUT /api/productos/:id  (modifica un producto)
rutasProductos.put("/:id", (req, res) => {
  res.status(200).json(servicio.actualizar(leerId(req.params.id), req.body ?? {}));
});

// DELETE /api/productos/:id
rutasProductos.delete("/:id", (req, res) => {
  servicio.borrar(leerId(req.params.id));
  res.status(200).json({ mensaje: "Producto borrado" });
});
