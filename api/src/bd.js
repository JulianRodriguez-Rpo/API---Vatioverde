// Conexion a la base de datos SQLite.
// node:sqlite viene dentro de Node.js: no hay que instalar nada extra.
import { DatabaseSync } from "node:sqlite";
import { mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// Carpeta api/ (este archivo esta en api/src/)
const CARPETA_API = join(dirname(fileURLToPath(import.meta.url)), "..");

// Ruta del archivo de la base de datos: api/datos/tienda.db
export const RUTA_BD = join(CARPETA_API, "datos", "tienda.db");

// Abre una conexion nueva. Crea la carpeta datos/ si no existe.
export function abrirBD() {
  mkdirSync(dirname(RUTA_BD), { recursive: true });
  const conexion = new DatabaseSync(RUTA_BD);
  // En SQLite las claves foraneas vienen apagadas: las encendemos
  conexion.exec("PRAGMA foreign_keys = ON;");
  return conexion;
}

// Una sola conexion compartida por toda la API
let conexion = null;
export function bd() {
  if (!conexion) conexion = abrirBD();
  return conexion;
}
