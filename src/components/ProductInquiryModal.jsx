import { MessageCircle, X } from 'lucide-react'
import { useState } from 'react'
import { createProductInquiry } from '../services/leadsService'
import { formatCLP, getPriceLabel, SHOW_PRICES } from '../utils/currency'
import { getEquivalentUnitsLabel, getQuantityLabel, getStockLabel, getUnitLabel } from '../utils/inventory'
import {
  buildProductInquiryMessage,
  getWhatsAppLinkFromMessage,
} from '../utils/whatsapp'
import FormStatusMessage from './FormStatusMessage'

const initialForm = {
  name: '',
  phone: '',
  commune: '',
  message: '',
}

const getReferencePrice = (product) => {
  if (!product) return null
  const value = product.suggestedPrice ?? product.referencePrice ?? product.reference_price ?? product.price
  return Number.isInteger(value) ? value : null
}

export default function ProductInquiryModal({ inquiry, onClose }) {
  const [form, setForm] = useState(initialForm)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState({ type: '', message: '', actionHref: '' })
  const [isSubmitting, setIsSubmitting] = useState(false)

  const product = inquiry?.product ?? inquiry?.selectedProduct ?? inquiry
  if (!product) return null

  const quantity = Number.isInteger(inquiry?.quantity) ? inquiry.quantity : 1
  const productName = product.name ?? 'Producto seleccionado'
  const productCategory = product.category ?? ''
  const packageDescription = product.packageDescription ?? 'Formato a confirmar'
  const saleUnit = product.saleUnit ?? 'unidad'

  const referencePrice = getReferencePrice(product)
  const referenceTotal = referencePrice ? referencePrice * quantity : null
  const equivalentUnitsLabel = getEquivalentUnitsLabel(product, quantity)
  const whatsappMessage = buildProductInquiryMessage({
    productName,
    referencePrice,
    packageDescription,
    quantity,
    saleUnit: getUnitLabel(saleUnit, quantity),
    referenceTotal,
    commune: form.commune,
    equivalentUnitsLabel,
  })
  const whatsappHref = getWhatsAppLinkFromMessage(whatsappMessage)

  const updateField = (field, value) => {
    setForm((current) => ({ ...current, [field]: value }))
    setErrors((current) => ({ ...current, [field]: '' }))
  }

  const handleSubmit = async (event) => {
    event.preventDefault()

    const nextErrors = {}
    if (!form.name.trim()) nextErrors.name = 'Ingresa tu nombre.'
    if (!form.phone.trim()) nextErrors.phone = 'Ingresa tu teléfono.'

    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) return

    setIsSubmitting(true)
    setStatus({ type: 'loading', message: 'Guardando solicitud...', actionHref: '' })

    const result = await createProductInquiry({
      product_id: product.id,
      product_name: productName,
      product_category: productCategory,
      reference_price: referencePrice,
      quantity,
      sale_unit: saleUnit,
      package_description: packageDescription,
      reference_total: referenceTotal,
      name: form.name,
      phone: form.phone,
      commune: form.commune,
      message: form.message,
      whatsapp_message: whatsappMessage,
    })

    setIsSubmitting(false)

    if (result.success) {
      setStatus({
        type: 'success',
        message: 'Solicitud registrada correctamente. Ahora puedes continuar por WhatsApp.',
        actionHref: whatsappHref,
      })
      return
    }

    setStatus({
      type: 'error',
      message: 'No pudimos guardar la solicitud, pero puedes continuar por WhatsApp. Puede deberse a conexión o configuración de base de datos.',
      actionHref: whatsappHref,
    })
  }

  return (
    <div className="fixed inset-0 z-[60] grid place-items-end bg-petrol-900/45 p-0 backdrop-blur-sm sm:place-items-center sm:p-4">
      <div className="max-h-[92svh] w-full overflow-y-auto rounded-t-3xl bg-white p-5 shadow-2xl sm:max-w-2xl sm:rounded-3xl sm:p-7">
        <div className="mb-5 flex items-start justify-between gap-4">
          <div>
            <p className="section-kicker">Cotización de producto</p>
            <h2 className="mt-1 text-3xl font-black text-petrol-900">{productName}</h2>
            <p className="mt-2 text-base leading-7 text-slate-600">{productCategory}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="grid size-10 shrink-0 place-items-center rounded-xl border border-slate-200 text-petrol-800"
            aria-label="Cerrar"
          >
            <X size={20} />
          </button>
        </div>

        <div className="mb-5 rounded-3xl border border-petrol-100 bg-petrol-50 p-5 text-base leading-7 text-petrol-900">
          <p className="font-bold">
            {SHOW_PRICES && referencePrice ? `${getPriceLabel(saleUnit)}: ${formatCLP(referencePrice)}` : 'Precio a confirmar'}
          </p>
          <p className="mt-1">Formato de venta: {packageDescription}</p>
          <p>Cantidad solicitada: {getQuantityLabel({ saleUnit }, quantity)}</p>
          {equivalentUnitsLabel && <p>{equivalentUnitsLabel}</p>}
          <p>Stock referencial: {getStockLabel(product)}</p>
          {referenceTotal && (
            <p className="mt-2 rounded-xl bg-white p-3 font-black text-brand-blue-dark">
              Total referencial: {formatCLP(referenceTotal)}
              <span className="block text-xs font-semibold text-slate-500">Total referencial, sujeto a confirmación.</span>
            </p>
          )}
          <p className="mt-2">Registraremos tu solicitud y luego podrás continuar por WhatsApp.</p>
        </div>

        <form onSubmit={handleSubmit} className="grid gap-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Nombre" error={errors.name}>
              <input value={form.name} onChange={(event) => updateField('name', event.target.value)} className="form-input" />
            </Field>
            <Field label="Teléfono" error={errors.phone}>
              <input value={form.phone} onChange={(event) => updateField('phone', event.target.value)} className="form-input" />
            </Field>
          </div>
          <Field label="Comuna">
            <input value={form.commune} onChange={(event) => updateField('commune', event.target.value)} className="form-input" />
          </Field>
          <Field label="Mensaje opcional">
            <textarea value={form.message} onChange={(event) => updateField('message', event.target.value)} rows={4} className="form-input resize-none py-3" />
          </Field>
          <p className="text-xs leading-5 text-slate-500">
            Tus datos se usarán solo para responder tu cotización o solicitud. No se comparten con terceros.
          </p>
          <FormStatusMessage
            status={status.type}
            message={status.message}
            actionHref={status.actionHref}
            actionLabel={status.type === 'error' ? 'Continuar por WhatsApp igualmente' : 'Continuar por WhatsApp'}
          />
          <button type="submit" disabled={isSubmitting} className="premium-button disabled:cursor-not-allowed disabled:opacity-70">
            <MessageCircle size={18} />
            {isSubmitting ? 'Guardando...' : 'Registrar solicitud'}
          </button>
        </form>
      </div>
    </div>
  )
}

function Field({ label, error, children }) {
  return (
    <label className="grid gap-2 text-sm font-bold text-petrol-900">
      {label}
      {children}
      {error && <span className="text-sm font-medium text-red-600">{error}</span>}
    </label>
  )
}
