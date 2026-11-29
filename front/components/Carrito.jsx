"use client";

import { useState } from "react";
import { ahorroDelCarrito, formatoPesos, mesesParaPagar, totalDelCarrito } from "../lib/calculos";

// El carrito: productos, total, ahorro mensual, meses para pagar y el envio del pedido
export default function Carrito({ items, alVaciar, alConfirmar, enviando, mensaje }) {
  const [cliente, setCliente] = useState("");
  const total = totalDelCarrito(items);
  const ahorro = ahorroDelCarrito(items);
  const meses = mesesParaPagar(items);

  return (
    <aside id="carrito">
      <h2>Carrito</h2>

      {items.length === 0 ? (
        <p>El carrito está vacío.</p>
      ) : (
        <>
          <ul>
            {items.map((producto, indice) => (
              <li key={`${producto.id}-${indice}`}>
                {producto.nombre}: {formatoPesos(producto.precio)}
              </li>
            ))}
          </ul>
          <p>Total: {formatoPesos(total)}</p>
          <p>
            Ahorro del carrito: {formatoPesos(ahorro)} al mes. La compra se paga sola en{" "}
            {meses} {meses === 1 ? "mes" : "meses"}.
          </p>

          <div className="campo">
            <label htmlFor="cliente">Nombre del cliente</label>
            <input
              id="cliente"
              name="cliente"
              value={cliente}
              onChange={(evento) => setCliente(evento.target.value)}
            />
          </div>

          <button
            className="btn btn-primary"
            disabled={enviando || cliente.trim().length < 2}
            onClick={() => alConfirmar(cliente.trim())}
          >
            {enviando ? "Enviando..." : "Confirmar pedido"}
          </button>
          <button className="btn btn-secundario" onClick={alVaciar}>
            Vaciar carrito
          </button>
        </>
      )}

      {mensaje && (
        <p className={`mensaje ${mensaje.tipo}`}>{mensaje.texto}</p>
      )}
    </aside>
  );
}
