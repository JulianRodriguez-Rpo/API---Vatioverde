// Error con codigo HTTP. Las capas lo lanzan y el manejador de errores de app.js
// lo convierte en una respuesta JSON con ese codigo.
export class ErrorApi extends Error {
  constructor(estado, mensaje, detalles = []) {
    super(mensaje);
    this.estado = estado;
    this.detalles = detalles;
  }
}
