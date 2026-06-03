import { MessageCircle, SearchCheck } from 'lucide-react'
import { useState } from 'react'
import { createMissingProductRequest } from '../services/leadsService'
import {
  buildMissingProductMessage,
  getWhatsAppLinkFromMessage,
} from '../utils/whatsapp'
import BrandWatermark from './BrandWatermark'
import FormStatusMessage from './FormStatusMessage'

const initialForm = {
  name: '',
  phone: '',
  commune: '',
  requested_product: '',
  message: '',
}

export default function MissingProductSection() {
  const [form, setForm] = useState(initialForm)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState({ type: '', message: '', actionHref: '' })
  const [isSubmitting, setIsSubmitting] = useState(false)

  const updateField = (field, value) => {
    setForm((current) => ({ ...current, [field]: value }))
    setErrors((current) => ({ ...current, [field]: '' }))
  }

  const handleSubmit = async (event) => {
    event.preventDefault()

    const nextErrors = {}
    if (!form.name.trim()) nextErrors.name = 'Ingresa tu nombre.'
    if (!form.phone.trim()) nextErrors.phone = 'Ingresa tu teléfono.'
    if (!form.requested_product.trim()) nextErrors.requested_product = 'Indica el producto que buscas.'

    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) return

    const whatsappMessage = buildMissingProductMessage(form.requested_product)
    const whatsappHref = getWhatsAppLinkFromMessage(whatsappMessage)

    setIsSubmitting(true)
    setStatus({ type: 'loading', message: 'Guardando solicitud...', actionHref: '' })

    const result = await createMissingProductRequest({
      ...form,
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
    <section id="producto-no-encontrado" className="bg-slate-50 py-14">
      <div className="section-shell">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-petrol-900 via-petrol-800 to-health-700 p-6 text-white shadow-[0_24px_80px_rgba(12,48,56,0.26)] sm:p-8 lg:p-10">
          <BrandWatermark position="bottom-left" className="opacity-[0.055]" />
          <BrandWatermark position="top-right" className="opacity-[0.04]" />
          <div className="relative grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
            <div>
              <div className="mb-5 inline-flex items-center gap-2 rounded-full bg-white/12 px-3 py-1.5 text-sm font-bold text-health-50 ring-1 ring-white/15">
                <SearchCheck size={18} />
                Búsqueda personalizada
              </div>
              <h2 className="max-w-3xl text-3xl font-black leading-tight sm:text-4xl">
                ¿No encontraste el producto que necesitas
              </h2>
              <p className="mt-4 max-w-2xl text-base leading-8 text-white/82">
                Cuéntanos qué estás buscando y haremos lo posible por cotizarlo y traerlo a Quilpué por ti. Si logramos
                incorporarlo a nuestro catálogo, tendrás un descuento especial en tu primera compra de ese producto.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="grid gap-4 rounded-3xl bg-white p-5 text-petrol-900 shadow-2xl sm:p-6">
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
              <Field label="Producto que busca" error={errors.requested_product}>
                <input
                  value={form.requested_product}
                  onChange={(event) => updateField('requested_product', event.target.value)}
                  className="form-input"
                />
              </Field>
              <Field label="Mensaje opcional">
                <textarea value={form.message} onChange={(event) => updateField('message', event.target.value)} rows={4} className="form-input h-auto resize-none py-3" />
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
      </div>
    </section>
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
