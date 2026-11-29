"use client";

import { useEffect, useState } from "react";
import Encabezado from "../../components/Encabezado";
import Filtros from "../../components/Filtros";
import TarjetaProducto from "../../components/TarjetaProducto";
import Carrito from "../../components/Carrito";
import { crearPedido, listarProductos } from "../../lib/api";
import { agrupar, formatoPesos } from "../../lib/calculos";

const FILTROS = [
  { valor: "todas", texto: "Todas" },
  { valor: "iluminacion", texto: "Iluminación" },
  { valor: "electrodomesticos", texto: "Electrodomésticos" },
  { valor: "solar", texto: "Energía solar" },
];

// Catalogo (/catalogo): filtros, productos traidos de la API y carrito
export default function Catalogo() {
  const [productos, setProductos] = useState([]);
  const [categoria, setCategoria] = useState("todas");
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState("");
  const [carrito, setCarrito] = useState([]);
  const [enviando, setEnviando] = useState(false);
  const [mensaje, setMensaje] = useState(null);

  // Cada vez que cambia el filtro, se piden los productos a la API
  useEffect(() => {
    let cancelado = false;
    setCargando(true);
    listarProductos(categoria)
      .then((datos) => {
        if (!cancelado) {
          setProductos(datos);
          setError("");
        }
      })
      .catch((e) => {
        if (!cancelado) setError(e.message);
      })
      .finally(() => {
        if (!cancelado) setCargando(false);
      });
    return () => {
      cancelado = true;
    };
  }, [categoria]);

  function agregar(producto) {
    setCarrito((actual) => [...actual, producto]);
    setMensaje(null);
  }

  async function confirmar(cliente) {
    setEnviando(true);
    setMensaje(null);
    try {
      const pedido = await crearPedido(cliente, agrupar(carrito));
      setCarrito([]);
      setMensaje({
        tipo: "exito",
        texto: `Pedido #${pedido.id} guardado. Total: ${formatoPesos(pedido.total)}.`,
      });
    } catch (e) {
      setMensaje({ tipo: "error", texto: e.message });
    } finally {
      setEnviando(false);
    }
  }

  return (
    <>
      <Encabezado titulo="Catálogo" descripcion="Cada producto dice cuánto le ahorra al mes." />
      <main>
        <Filtros categorias={FILTROS} activa={categoria} alCambiar={setCategoria} />

        <div className="catalogo">
          <section>
            {error && <p className="mensaje error">{error}</p>}
            {cargando && !error && <p>Cargando productos...</p>}
            <div className="tarjetas">
              {productos.map((producto) => (
                <TarjetaProducto key={producto.id} producto={producto} alAgregar={agregar} />
              ))}
            </div>
          </section>

          <Carrito
            items={carrito}
            alVaciar={() => setCarrito([])}
            alConfirmar={confirmar}
            enviando={enviando}
            mensaje={mensaje}
          />
        </div>
      </main>
      <footer className="pie">
        <p>VatioVerde · Ingeniería Web I · IU Digital de Antioquia · 2026-2</p>
      </footer>
    </>
  );
}
