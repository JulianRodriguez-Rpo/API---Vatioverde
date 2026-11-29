// Funciones que llaman a la API. Cada una devuelve los datos o lanza un error con un mensaje claro.
export const URL_API = process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000";

// Hace la peticion y convierte la respuesta en un objeto JavaScript
async function peticion(ruta, opciones = {}) {
  let respuesta;
  try {
    respuesta = await fetch(`${URL_API}${ruta}`, {
      headers: { "Content-Type": "application/json" },
      ...opciones,
    });
  } catch {
    throw new Error("No se pudo conectar con la API. Revisa que esté encendida (npm start en la carpeta api).");
  }

  const datos = await respuesta.json().catch(() => ({}));
  if (!respuesta.ok) {
    const detalle = Array.isArray(datos.detalles) && datos.detalles.length > 0
      ? `: ${datos.detalles.join("; ")}`
      : "";
    throw new Error((datos.error || `Error ${respuesta.status}`) + detalle);
  }
  return datos;
}

export function listarProductos(categoria = "todas") {
  const filtro = categoria === "todas" ? "" : `?categoria=${encodeURIComponent(categoria)}`;
  return peticion(`/api/productos${filtro}`);
}

export function crearProducto(datos) {
  return peticion("/api/productos", { method: "POST", body: JSON.stringify(datos) });
}

export function borrarProducto(id) {
  return peticion(`/api/productos/${id}`, { method: "DELETE" });
}

export function crearPedido(cliente, productos) {
  return peticion("/api/pedidos", {
    method: "POST",
    body: JSON.stringify({ cliente, productos }),
  });
}

export function listarPedidos() {
  return peticion("/api/pedidos");
}
