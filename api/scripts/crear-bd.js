// Crea la base de datos desde cero: borra la anterior, crea las tablas y carga los productos.
// Uso: npm run crear-bd
import { rmSync } from "node:fs";
import { abrirBD, RUTA_BD } from "../src/bd.js";

rmSync(RUTA_BD, { force: true }); // borra la base anterior, si existe
const bd = abrirBD();

bd.exec(`
  CREATE TABLE productos (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    nombre TEXT NOT NULL,
    categoria TEXT NOT NULL CHECK (categoria IN ('iluminacion', 'electrodomesticos', 'solar')),
    precio INTEGER NOT NULL CHECK (precio > 0),
    watts_antes INTEGER NOT NULL CHECK (watts_antes >= 0),
    watts_despues INTEGER NOT NULL CHECK (watts_despues >= 0),
    horas_dia REAL NOT NULL CHECK (horas_dia > 0 AND horas_dia <= 24)
  );

  CREATE TABLE pedidos (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    cliente TEXT NOT NULL,
    fecha TEXT NOT NULL,
    total INTEGER NOT NULL CHECK (total >= 0)
  );

  CREATE TABLE pedido_items (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    pedido_id INTEGER NOT NULL REFERENCES pedidos(id) ON DELETE CASCADE,
    producto_id INTEGER REFERENCES productos(id) ON DELETE SET NULL,
    nombre TEXT NOT NULL,
    cantidad INTEGER NOT NULL CHECK (cantidad > 0),
    precio_unitario INTEGER NOT NULL
  );
`);

// Los productos de VatioVerde (los mismos de la Evidencia 2)
const productos = [
  { nombre: "Bombillo LED globo 13 W", categoria: "iluminacion", precio: 12900, wattsAntes: 100, wattsDespues: 13, horasDia: 6 },
  { nombre: "Tubo LED T8 18 W", categoria: "iluminacion", precio: 14500, wattsAntes: 40, wattsDespues: 18, horasDia: 8 },
  { nombre: "Lámpara LED de escritorio 7 W", categoria: "iluminacion", precio: 45000, wattsAntes: 50, wattsDespues: 7, horasDia: 4 },
  { nombre: "Nevera inverter 260 L", categoria: "electrodomesticos", precio: 1790000, wattsAntes: 120, wattsDespues: 50, horasDia: 24 },
  { nombre: "Ventilador DC de techo", categoria: "electrodomesticos", precio: 350000, wattsAntes: 75, wattsDespues: 30, horasDia: 8 },
  { nombre: "Estufa de inducción 2 hornillas", categoria: "electrodomesticos", precio: 780000, wattsAntes: 1500, wattsDespues: 1000, horasDia: 1.5 },
  { nombre: "Termo solar de 150 L", categoria: "solar", precio: 1350000, wattsAntes: 3500, wattsDespues: 0, horasDia: 0.5 },
  { nombre: "Bomba de agua solar 90 W", categoria: "solar", precio: 980000, wattsAntes: 750, wattsDespues: 0, horasDia: 1 },
  { nombre: "Lámpara solar de exterior", categoria: "solar", precio: 85000, wattsAntes: 60, wattsDespues: 0, horasDia: 10 },
];

const insertar = bd.prepare(`INSERT INTO productos
  (nombre, categoria, precio, watts_antes, watts_despues, horas_dia)
  VALUES (?, ?, ?, ?, ?, ?)`);

bd.exec("BEGIN");
for (const p of productos) {
  insertar.run(p.nombre, p.categoria, p.precio, p.wattsAntes, p.wattsDespues, p.horasDia);
}
bd.exec("COMMIT");

const total = bd.prepare("SELECT COUNT(*) AS n FROM productos").get().n;
bd.close();
console.log(`Base de datos creada en ${RUTA_BD} con ${total} productos.`);
