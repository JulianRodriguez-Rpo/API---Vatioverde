// CAPA DE RUTAS de los pedidos.
import { Router } from "express";
import * as servicio from "../servicios/pedidos.servicio.js";

export const rutasPedidos = Router();

// POST /api/pedidos  (guarda un pedido con los productos del carrito)
rutasPedidos.post("/", (req, res) => {
  res.status(201).json(servicio.crear(req.body ?? {}));
});

// GET /api/pedidos  (lista los pedidos)
rutasPedidos.get("/", (req, res) => {
  res.status(200).json(servicio.listar());
});
