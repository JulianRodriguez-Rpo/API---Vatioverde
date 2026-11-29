// Punto de entrada: revisa la base de datos y arranca el servidor.
import { app } from "./app.js";
import { tablasCreadas } from "./repositorios/productos.repositorio.js";

const PUERTO = process.env.PORT || 4000;

if (!tablasCreadas()) {
  console.error("La base de datos no tiene tablas. Ejecuta primero: npm run crear-bd");
  process.exit(1);
}

app.listen(PUERTO, () => {
  console.log(`API de VatioVerde en http://localhost:${PUERTO}`);
});
