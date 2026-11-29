import { formatoPesos, nombreCategoria } from "../lib/calculos";

// Tarjeta de un producto con su ahorro y el boton para agregarlo al carrito
export default function TarjetaProducto({ producto, alAgregar }) {
  const { nombre, categoria, precio, wattsAntes, ahorroKwhMes, ahorroPesosMes } = producto;

  return (
    <article className="tarjeta">
      <span className="categoria">{nombreCategoria(categoria)}</span>
      <h3>{nombre}</h3>
      <p>
        Reemplaza un equipo de {wattsAntes} W. Ahorra{" "}
        <span className="ahorro">{ahorroKwhMes.toFixed(1)} kWh</span> al mes.
      </p>
      <p className="precio">{formatoPesos(precio)}</p>
      <p>
        Ahorro al mes: <span className="ahorro">{formatoPesos(ahorroPesosMes)}</span>
      </p>
      <button className="btn btn-primary" onClick={() => alAgregar(producto)}>
        Agregar al carrito
      </button>
    </article>
  );
}
