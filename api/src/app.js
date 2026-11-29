// Configura la aplicacion Express: JSON, CORS, rutas y manejo de errores.
import express from "express";
import { rutasProductos } from "./rutas/productos.rutas.js";
import { rutasPedidos } from "./rutas/pedidos.rutas.js";
import { ErrorApi } from "./errores.js";

export const app = express();

app.use(express.json());

// CORS: permite que el frontend (otro puerto o GitHub Pages) llame a la API
app.use((req, res, next) => {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");
  if (req.method === "OPTIONS") return res.sendStatus(204);
  next();
});

app.get("/", (req, res) => {
  res.json({ mensaje: "API de VatioVerde", endpoints: ["/api/productos", "/api/pedidos"] });
});

app.use("/api/productos", rutasProductos);
app.use("/api/pedidos", rutasPedidos);

// Ruta que no existe
app.use((req, res) => {
  res.status(404).json({ error: `No existe la ruta ${req.method} ${req.originalUrl}` });
});

// Manejo de errores: convierte cualquier error en una respuesta JSON
// eslint-disable-next-line no-unused-vars
app.use((error, req, res, next) => {
  if (error instanceof ErrorApi) {
    return res.status(error.estado).json({ error: error.message, detalles: error.detalles });
  }
  if (error.type === "entity.parse.failed") {
    return res.status(400).json({ error: "El cuerpo de la peticion no es JSON valido" });
  }
  console.error(error);
  res.status(500).json({ error: "Error interno del servidor" });
});
