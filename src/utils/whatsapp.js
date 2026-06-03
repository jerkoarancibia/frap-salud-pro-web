export const WHATSAPP_NUMBER = '569XXXXXXXX'

const createWhatsAppUrl = (message) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`

export const getWhatsAppLinkFromMessage = (message) => createWhatsAppUrl(message)

export const getGeneralWhatsAppLink = () =>
  createWhatsAppUrl('Hola, quiero realizar una cotización con Frap Salud Pro.')

export const buildGeneralQuoteMessage = ({ name, phone, commune, need, message }) => {
  const lines = [
    'Hola, quiero realizar una cotización con Frap Salud Pro.',
    `Nombre: ${name}`,
    `Teléfono: ${phone}`,
    commune ? `Comuna: ${commune}` : null,
    `Producto o necesidad: ${need}`,
    message ? `Mensaje: ${message}` : null,
  ].filter(Boolean)

  return lines.join('\n')
}

const formatPrice = (value) =>
  new Intl.NumberFormat('es-CL', {
    style: 'currency',
    currency: 'CLP',
    maximumFractionDigits: 0,
  }).format(value)

export const buildProductInquiryMessage = ({
  productName,
  referencePrice,
  packageDescription,
  quantity = 1,
  saleUnit = 'unidad',
  referenceTotal,
  commune,
  equivalentUnitsLabel,
}) => {
  const lines = [
    'Hola, quiero cotizar este producto de Frap Salud Pro:',
    '',
    `Producto: ${productName}`,
    packageDescription ? `Formato de venta: ${packageDescription}` : null,
    `Cantidad solicitada: ${quantity} ${saleUnit}`,
    equivalentUnitsLabel || null,
    referencePrice ? `Precio referencial: ${formatPrice(referencePrice)}` : 'Precio referencial: a confirmar',
    referenceTotal ? `Total referencial: ${formatPrice(referenceTotal)}` : null,
    '',
    commune ? `Mi comuna es: ${commune}.` : null,
    'Por favor confirmar precio final, stock y despacho.',
  ].filter(Boolean)

  return lines.join('\n')
}

export const buildMissingProductMessage = (requestedProduct) =>
  `Hola, estoy buscando un producto que no encontré en el catálogo de Frap Salud Pro. El producto que necesito es: ${requestedProduct}. ¿Me pueden ayudar a cotizarlo y ver si es posible traerlo a Quilpué?`

export const getProductWhatsAppLink = (productName) =>
  createWhatsAppUrl(
    `Hola, estoy interesado/a en el producto: ${productName}. ¿Me pueden indicar precio, stock y despacho a mi comuna?`,
  )

export const getPackWhatsAppLink = (packName, items) =>
  createWhatsAppUrl(buildPackMessage(packName, items))

export const buildPackMessage = (packName, items) =>
  `Hola, quiero cotizar este kit de Frap Salud Pro:\n\nKit: ${packName}\nIncluye: ${items.join(', ')}`

export const getQuoteWhatsAppLink = (form) => createWhatsAppUrl(buildGeneralQuoteMessage(form))
