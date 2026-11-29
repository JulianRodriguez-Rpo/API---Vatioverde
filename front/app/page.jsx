import Link from "next/link";
import Encabezado from "../components/Encabezado";

// Pagina de inicio (/): el efecto de El Niño y por que conviene un equipo eficiente
export default function Inicio() {
  return (
    <>
      <Encabezado />
      <main>
        <div className="aviso" role="alert">
          <strong>Hora pico:</strong> de 6 a 9 de la noche la energía llegó a costar 1.612 COP/kWh
          en septiembre de 2026.
        </div>

        <section id="intro">
          <h2>¿Por qué ahorrar energía?</h2>
          <p>
            En 2026 llegó un <strong>El Niño fuerte</strong>: llueve menos, bajan los embalses y la
            energía se encarece. El precio de bolsa pasó de <strong>212 COP/kWh</strong> en enero a{" "}
            <strong>942 COP/kWh</strong> en agosto: se multiplicó por <strong>4,4</strong>.
          </p>
          <Link className="btn btn-primary" href="/catalogo/">
            Ver el catálogo
          </Link>
        </section>

        <section>
          <h2>Por qué conviene un equipo eficiente</h2>
          <div className="tarjetas">
            <article className="tarjeta">
              <h3>Paga menos</h3>
              <p>Un bombillo LED de 13 W alumbra igual que uno incandescente de 100 W y gasta 87 % menos.</p>
            </article>
            <article className="tarjeta">
              <h3>Se paga solo</h3>
              <p>Con lo que ahorra cada mes, muchos equipos recuperan su precio en pocos meses.</p>
            </article>
            <article className="tarjeta">
              <h3>Cuida los embalses</h3>
              <p>Menos demanda en la hora pico significa menos plantas térmicas encendidas.</p>
            </article>
          </div>
        </section>
      </main>
      <footer className="pie">
        <p>
          Fuente de los precios: <a href="https://www.xm.com.co" target="_blank" rel="noreferrer">XM</a>.
          Los productos y sus precios son de ejemplo.
        </p>
      </footer>
    </>
  );
}
