import Link from "next/link";

// Encabezado de todas las paginas: nombre de la tienda y menu de navegacion
export default function Encabezado({
  titulo = "VatioVerde",
  descripcion = "Equipos que gastan menos energía, para pagar menos en tiempos de El Niño.",
}) {
  return (
    <header className="encabezado">
      <h1>{titulo}</h1>
      <p>{descripcion}</p>
      <nav className="menu">
        <Link href="/">Inicio</Link>
        <Link href="/catalogo/">Catálogo</Link>
        <Link href="/admin/">Administración</Link>
      </nav>
    </header>
  );
}
