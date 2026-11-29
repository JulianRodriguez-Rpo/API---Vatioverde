# VatioVerde · EA3: API con Express y SQLite, y frontend con Next.js

Tienda de equipos que ahorran energía, convertida en una aplicación con dos partes:

- **`api/`**: backend con Node.js y Express, organizado en capas, con los datos en SQLite.
- **`front/`**: frontend con React y Next.js, que obtiene y envía los datos a la API.

No se usa Docker: todo se ejecuta con Node.js en el computador.

## Requisitos

- **Node.js 22.13 o superior, o 24 (LTS)**. Descárgalo de nodejs.org.
- **npm**, que se instala junto con Node.js.
- SQLite **no se instala aparte**: el módulo `node:sqlite` viene con Node.js.

Para comprobarlo:

```bash
node -v
npm -v
```

## Instalar y ejecutar la API

Abre una terminal en la carpeta `api/`:

```bash
cd api
npm install
npm run crear-bd     # crea datos/tienda.db con las tablas y los 9 productos
npm start            # API en http://localhost:4000
```

- `npm run dev` reinicia la API sola cuando cambias el código.
- Al arrancar puede aparecer la advertencia *"ExperimentalWarning: SQLite is an experimental feature"*. Es normal.
- Si la API dice que la base de datos no tiene tablas, ejecuta `npm run crear-bd`.

Para comprobar que funciona, abre http://localhost:4000/api/productos en el navegador.

## Instalar y ejecutar el frontend

Con la API encendida, abre otra terminal en la carpeta `front/`:

```bash
cd front
npm install
npm run dev          # frontend en http://localhost:3000
```

Si la API está en otra dirección, define la variable `NEXT_PUBLIC_API_URL` antes de ejecutar:

```bash
NEXT_PUBLIC_API_URL=http://localhost:4000 npm run dev
```

Para generar los archivos del sitio (HTML, CSS y JavaScript) sin servidor de Next.js:

```bash
npm run build        # genera front/out/
```

Para publicar en una subcarpeta de GitHub Pages, por ejemplo `/ecotienda-equipo7/`:

```bash
BASE_PATH=/ecotienda-equipo7 npm run build
```

## Páginas del frontend

| Ruta | Qué hace |
|---|---|
| `/` | Inicio: efecto de El Niño 2026 y por qué conviene un equipo eficiente |
| `/catalogo/` | Catálogo con filtros por categoría, carrito y botón "Confirmar pedido" (POST) |
| `/admin/` | Crear productos (POST) y borrarlos (DELETE) |

## Endpoints de la API

| Método | Ruta | Qué hace | Respuestas |
|---|---|---|---|
| GET | `/api/productos` | Lista los productos. Acepta `?categoria=` | 200 |
| GET | `/api/productos/:id` | Un producto | 200, 404 |
| POST | `/api/productos` | Crea un producto con validación | 201, 400 |
| PUT | `/api/productos/:id` | Modifica un producto | 200, 400, 404 |
| DELETE | `/api/productos/:id` | Borra un producto | 200, 404 |
| POST | `/api/pedidos` | Guarda un pedido. El servidor calcula los precios y el total | 201, 400 |
| GET | `/api/pedidos` | Lista los pedidos con sus productos | 200 |

Para probar cada endpoint, instala la extensión **REST Client** y abre `api/pruebas.http`, o usa **Thunder Client**.

## Arquitectura de la API

La API está organizada en capas. Cada una tiene una sola responsabilidad:

- **Rutas** (`api/src/rutas/`): reciben la petición HTTP y devuelven JSON con el código de estado.
- **Servicios** (`api/src/servicios/`): reglas del negocio. Validan los datos y calculan el ahorro: `ahorroKwhMes = (watts viejos − watts nuevos) × horas × 30 / 1000` y `ahorroPesosMes = kWh × 950`.
- **Repositorios** (`api/src/repositorios/`): las consultas SQL. Es la única capa que escribe SQL.

El pedido se guarda en una transacción: si algo falla, no queda un pedido a medias.

## Base de datos

`api/datos/tienda.db` tiene tres tablas:

- `productos`: nombre, categoría, precio, watts del equipo viejo y nuevo, y horas de uso al día.
- `pedidos`: cliente, fecha y total.
- `pedido_items`: los productos de cada pedido, con su cantidad y su precio en ese momento.

Para ver el archivo dentro de VS Code, instala la extensión **SQLite Viewer**.

## Seguridad de las dependencias

Se ejecutó `npm audit` en `api/` y en `front/`.

- **api/**: 0 vulnerabilidades.
- **front/**: al principio, `next@16.4.3` tenía 1 vulnerabilidad de severidad moderada (advisories de Next.js sobre caché, cookies y cabeceras de respuesta). Se actualizó a `next@16.4.6`, que la corrige, y la versión quedó fijada sin `^`. Después de la actualización, `npm audit` no reporta vulnerabilidades.

Next.js no usa Server Actions ni `use cache`, porque la exportación es estática.

## Notas

- `api/datos/*.db` no se sube al repositorio. El script `npm run crear-bd` lo vuelve a crear.
- El formulario de administración no tiene inicio de sesión: es una demostración.
- Para publicar el frontend en GitHub Pages, la API también debe estar disponible en internet. Confirma con el profesor si la evidencia lo pide.
