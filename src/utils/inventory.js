const pluralByUnit = {
  caja: 'cajas',
  paquete: 'paquetes',
  unidad: 'unidades',
  pack: 'packs',
  rollo: 'rollos',
  frasco: 'frascos',
  litro: 'litros',
  par: 'pares',
  kit: 'kits',
}

export const getUnitLabel = (saleUnit, quantity = 1) => {
  if (quantity === 1) return saleUnit || 'unidad'
  return pluralByUnit[saleUnit] || `${saleUnit || 'unidad'}s`
}

export const getQuantityLabel = (item, quantity = 1) =>
  `${quantity} ${getUnitLabel(item?.saleUnit, quantity)}`

const equivalentByUnit = {
  caja: 'unidades',
  paquete: 'unidades',
}

export const getEquivalentUnitsLabel = (item, quantity = 1) => {
  if (!Number.isInteger(item?.unitsPerPackage) || item.unitsPerPackage <= 1) return ''
  const total = item.unitsPerPackage * quantity
  const unit = item.equivalentUnitLabel || equivalentByUnit[item.saleUnit] || 'unidades'
  return `Equivale a: ${total} ${unit} aprox.`
}

export const getMaxQuantity = (item) => {
  if (Number.isInteger(item?.stockQuantity) && item.stockQuantity > 0) return item.stockQuantity
  return 99
}

export const getStockLabel = (item) => {
  if (!Number.isInteger(item?.stockQuantity)) return 'Stock a confirmar'

  const unit = getUnitLabel(item.saleUnit, item.stockQuantity)
  if (item.stockQuantity <= item.lowStockThreshold) return `Últimas ${item.stockQuantity} ${unit} disponibles`
  return `Disponibles: ${item.stockQuantity} ${unit}`
}

export const hasStock = (item) => Number.isInteger(item?.stockQuantity) && item.stockQuantity > 0

export const isLowStock = (item) =>
  Number.isInteger(item?.stockQuantity) && item.stockQuantity <= item.lowStockThreshold
