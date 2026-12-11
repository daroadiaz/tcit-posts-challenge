const NAME_MAX_LENGTH = 100;
const DESCRIPTION_MAX_LENGTH = 500;

function checkText(value, label, maxLength) {
  if (typeof value !== 'string' || value.trim() === '') {
    return `${label} es obligatorio`;
  }
  if (value.trim().length > maxLength) {
    return `${label} no puede superar los ${maxLength} caracteres`;
  }
  return null;
}

export function validatePostBody(req, res, next) {
  const { name, description } = req.body ?? {};

  const errors = {};
  const nameError = checkText(name, 'El campo nombre', NAME_MAX_LENGTH);
  const descriptionError = checkText(description, 'El campo descripción', DESCRIPTION_MAX_LENGTH);
  if (nameError) errors.name = nameError;
  if (descriptionError) errors.description = descriptionError;

  if (Object.keys(errors).length > 0) {
    return res.status(400).json({ message: 'Datos inválidos', errors });
  }

  req.body = { name: name.trim(), description: description.trim() };
  next();
}

export function validatePostId(req, res, next) {
  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id <= 0) {
    return res.status(400).json({ message: 'El id del post no es válido' });
  }
  req.params.id = id;
  next();
}
