import { isSupabaseConfigured, supabase } from '../lib/supabaseClient'

const getPageContext = () => ({
  user_agent: typeof navigator !== 'undefined' ? navigator.userAgent : null,
  page_url: typeof window !== 'undefined' ? window.location.href : null,
})

const cleanText = (value) => (typeof value === 'string' ? value.trim() : '')

const cleanPayload = (payload) =>
  Object.fromEntries(
    Object.entries(payload).filter(([, value]) => value !== undefined),
  )

const toInteger = (value, fallback = null) => {
  const number = Number(value)
  return Number.isInteger(number) ? number : fallback
}

const fail = (message) => ({ success: false, error: message })

const logSupabaseError = ({ table, payload, error }) => {
  if (import.meta.env.DEV) {
    console.error('Error guardando solicitud en Supabase:', { table, payload, error })
  }
}

const insertRow = async (table, payload, fallbackPayload = null) => {
  if (!isSupabaseConfigured || !supabase) {
    return fail('Supabase no está configurado.')
  }

  const cleanPrimaryPayload = cleanPayload(payload)
  const { error } = await supabase.from(table).insert(cleanPrimaryPayload)

  if (!error) {
    return { success: true, data: cleanPrimaryPayload, error: null }
  }

  logSupabaseError({ table, payload: cleanPrimaryPayload, error })

  if (fallbackPayload) {
    const cleanFallbackPayload = cleanPayload(fallbackPayload)
    const retry = await supabase.from(table).insert(cleanFallbackPayload)

    if (!retry.error) {
      return { success: true, data: cleanFallbackPayload, error: null }
    }

    logSupabaseError({ table, payload: cleanFallbackPayload, error: retry.error })
    return { success: false, data: null, error: retry.error.message }
  }

  return { success: false, data: null, error: error.message }
}

export const createLead = async (data) => {
  const name = cleanText(data.name)
  const phone = cleanText(data.phone)
  const productNeed = cleanText(data.product_need || data.need)

  if (!name) return fail('El nombre es obligatorio.')
  if (!phone) return fail('El teléfono es obligatorio.')
  if (!productNeed) return fail('El producto o necesidad es obligatorio.')

  const basePayload = {
    name,
    phone,
    commune: cleanText(data.commune) || null,
    email: cleanText(data.email) || null,
    product_need: productNeed,
    message: cleanText(data.message) || null,
    source: data.source || 'web',
    status: 'nuevo',
    whatsapp_message: cleanText(data.whatsapp_message) || null,
    ...getPageContext(),
  }

  return insertRow(
    'leads',
    {
      ...basePayload,
      quantity: toInteger(data.quantity, 1),
      sale_unit: cleanText(data.sale_unit) || null,
      package_description: cleanText(data.package_description) || null,
      reference_total: toInteger(data.reference_total),
      item_name: cleanText(data.item_name) || null,
      item_type: cleanText(data.item_type) || null,
    },
    basePayload,
  )
}

export const createProductInquiry = async (data) => {
  const productName = cleanText(data.product_name)

  if (!productName) return fail('El producto es obligatorio.')

  const basePayload = {
    product_id: cleanText(data.product_id) || null,
    product_name: productName,
    product_category: cleanText(data.product_category) || null,
    reference_price: toInteger(data.reference_price),
    name: cleanText(data.name) || null,
    phone: cleanText(data.phone) || null,
    commune: cleanText(data.commune) || null,
    message: cleanText(data.message) || null,
    source: data.source || 'catalogo',
    status: 'nuevo',
    whatsapp_message: cleanText(data.whatsapp_message) || null,
    ...getPageContext(),
  }

  return insertRow(
    'product_inquiries',
    {
      ...basePayload,
      quantity: toInteger(data.quantity, 1),
      sale_unit: cleanText(data.sale_unit) || null,
      package_description: cleanText(data.package_description) || null,
      reference_total: toInteger(data.reference_total),
    },
    basePayload,
  )
}

export const createMissingProductRequest = async (data) => {
  const requestedProduct = cleanText(data.requested_product)

  if (!requestedProduct) return fail('El producto que buscas es obligatorio.')

  const basePayload = {
    name: cleanText(data.name) || null,
    phone: cleanText(data.phone) || null,
    commune: cleanText(data.commune) || null,
    requested_product: requestedProduct,
    message: cleanText(data.message) || null,
    source: data.source || 'producto_no_encontrado',
    status: 'nuevo',
    discount_offered: true,
    whatsapp_message: cleanText(data.whatsapp_message) || null,
    ...getPageContext(),
  }

  return insertRow(
    'missing_product_requests',
    {
      ...basePayload,
      quantity: toInteger(data.quantity, 1),
      sale_unit: cleanText(data.sale_unit) || null,
      package_description: cleanText(data.package_description) || null,
      reference_total: toInteger(data.reference_total),
    },
    basePayload,
  )
}
