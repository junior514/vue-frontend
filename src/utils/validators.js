export function validateProduct(form) {
  const errors = {}

  if (!form.name || !form.name.trim()) {
    errors.name = 'El campo nombre es requerido'
  }

  if (form.price === '' || form.price === null || isNaN(Number(form.price))) {
    errors.price = 'El precio debe ser numérico'
  } else if (Number(form.price) <= 0) {
    errors.price = 'El precio debe ser mayor que 0'
  }

  if (form.stock === '' || form.stock === null || isNaN(Number(form.stock))) {
    errors.stock = 'El stock debe ser numérico'
  } else if (Number(form.stock) < 0) {
    errors.stock = 'El stock no puede ser negativo'
  }

  if (!form.category_id) {
    errors.category_id = 'Debe seleccionar una categoría'
  }

  return errors
}

export function validateCategory(form) {
  const errors = {}

  if (!form.name || !form.name.trim()) {
    errors.name = 'El campo nombre es requerido'
  }

  return errors
}