export function notFound(req, res) {
  res.status(404).json({ message: 'Ruta no encontrada' });
}

// Express identifica el manejador de errores por sus cuatro argumentos.
export function errorHandler(err, req, res, next) {
  if (err.type === 'entity.parse.failed') {
    return res.status(400).json({ message: 'El cuerpo de la petición no es un JSON válido' });
  }
  console.error(err);
  res.status(500).json({ message: 'Error interno del servidor' });
}
