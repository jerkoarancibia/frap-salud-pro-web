// Cambiar SHOW_PRICES a false si se desea ocultar precios temporalmente.
export const SHOW_PRICES = true

export const formatCLP = (value) => {
  if (!Number.isFinite(value)) return ''

  return new Intl.NumberFormat('es-CL', {
    style: 'currency',
    currency: 'CLP',
    maximumFractionDigits: 0,
  }).format(value)
}

export const getPriceLabel = (saleUnit) => `Precio referencial por ${saleUnit || 'unidad'}`
