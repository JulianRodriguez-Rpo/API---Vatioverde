"use client";

import { useEffect, useState } from "react";
import Encabezado from "../../components/Encabezado";
import { borrarProducto, crearProducto, listarProductos } from "../../lib/api";
import { formatoPesos, nombreCategoria } from "../../lib/calculos";

const FORMULARIO_VACIO = {
  nombre: "",
  categoria: "iluminacion",
  precio: "",
  wattsAntes: "",
  wattsDespues: "",
  horasDia: "",
};

// Administracion (/admin): crear productos (POST) y borrarlos (DELETE)
export default function Administracion() {
  const [productos, setProductos] = useState([]);
  const [formulario, setFormulario] = useState(FORMULARIO_VACIO);
  const [mensaje, setMensaje] = useState(null);
  const [error, setError] = useState("");

  async function cargar() {
    try {
      setProductos(await listarProductos());
      setError("");
    } catch (e) {
      setError(e.message);
    }
  }

  useEffect(() => {
    cargar();
  }, []);

  function cambiar(evento) {
    const { name, value } = evento.target;
    setFormulario((actual) => ({ ...actual, [name]: value }));
  }

  async function crear(evento) {
    evento.preventDefault();
    setMensaje(null);
    try {
      await crearProducto({
        nombre: formulario.nombre,
        categoria: formulario.categoria,
        precio: Number(formulario.precio),
        wattsAntes: Number(formulario.wattsAntes),
        wattsDespues: Number(formulario.wattsDespues),
        horasDia: Number(formulario.horasDia),
      });
      setFormulario(FORMULARIO_VACIO);
      setMensaje({ tipo: "exito", texto: "Producto creado." });
      cargar();
    } catch (e) {
      setMensaje({ tipo: "error", texto: e.message });
    }
  }

  async function borrar(producto) {
    if (!window.confirm(`¿Borrar "${producto.nombre}"?`)) return;
    try {
      await borrarProducto(producto.id);
      setMensaje({ tipo: "exito", texto: "Producto borrado." });
      cargar();
    } catch (e) {
      setMensaje({ tipo: "error", texto: e.message });
    }
  }

  return (
    <>
      <Encabezado titulo="Administración" descripcion="Crea y borra productos del catálogo." />
      <main>
        {mensaje && <p className={`mensaje ${mensaje.tipo}`}>{mensaje.texto}</p>}
        {error && <p className="mensaje error">{error}</p>}

        <form className="formulario" onSubmit={crear}>
          <h2>Nuevo producto</h2>
          <div className="formulario-grid">
            <div className="campo">
              <label htmlFor="nombre">Nombre</label>
              <input id="nombre" name="nombre" value={formulario.nombre} onChange={cambiar} required />
            </div>
            <div className="campo">
              <label htmlFor="categoria">Categoría</label>
              <select id="categoria" name="categoria" value={formulario.categoria} onChange={cambiar}>
                <option value="iluminacion">Iluminación</option>
                <option value="electrodomesticos">Electrodomésticos</option>
                <option value="solar">Energía solar</option>
              </select>
            </div>
            <div className="campo">
              <label htmlFor="precio">Precio (COP)</label>
              <input id="precio" name="precio" type="number" min="1" value={formulario.precio} onChange={cambiar} required />
            </div>
            <div className="campo">
              <label htmlFor="wattsAntes">Watts del equipo viejo</label>
              <input id="wattsAntes" name="wattsAntes" type="number" min="0" value={formulario.wattsAntes} onChange={cambiar} required />
            </div>
            <div className="campo">
              <label htmlFor="wattsDespues">Watts del equipo nuevo</label>
              <input id="wattsDespues" name="wattsDespues" type="number" min="0" value={formulario.wattsDespues} onChange={cambiar} required />
            </div>
            <div className="campo">
              <label htmlFor="horasDia">Horas de uso al día</label>
              <input id="horasDia" name="horasDia" type="number" step="0.5" min="0.5" max="24" value={formulario.horasDia} onChange={cambiar} required />
            </div>
          </div>
          <button className="btn btn-primary" type="submit">Crear producto</button>
        </form>

        <table className="tabla">
          <thead>
            <tr>
              <th>Producto</th>
              <th>Categoría</th>
              <th>Precio</th>
              <th>Ahorro al mes</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {productos.map((producto) => (
              <tr key={producto.id}>
                <td>{producto.nombre}</td>
                <td>{nombreCategoria(producto.categoria)}</td>
                <td>{formatoPesos(producto.precio)}</td>
                <td>{formatoPesos(producto.ahorroPesosMes)}</td>
                <td>
                  <button className="btn" onClick={() => borrar(producto)}>Borrar</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </main>
    </>
  );
}
