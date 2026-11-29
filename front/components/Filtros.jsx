// Botones para filtrar por categoria. El boton elegido se resalta con la clase "activo"
export default function Filtros({ categorias, activa, alCambiar }) {
  return (
    <div className="filtros">
      {categorias.map(({ valor, texto }) => (
        <button
          key={valor}
          className={valor === activa ? "filtro activo" : "filtro"}
          onClick={() => alCambiar(valor)}
        >
          {texto}
        </button>
      ))}
    </div>
  );
}
