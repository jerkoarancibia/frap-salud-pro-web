import { MessageCircle, Send } from 'lucide-react'
import { useState } from 'react'
import { createLead } from '../services/leadsService'
import {
  buildGeneralQuoteMessage,
  getWhatsAppLinkFromMessage,
} from '../utils/whatsapp'
import FormStatusMessage from './FormStatusMessage'

const initialForm = {
  name: '',
  phone: '',
  commune: '',
  need: '',
  message: '',
}

export default function QuoteForm() {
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
    if (!form.phone.trim()) nextErrors.phone = 'Ingresa un teléfono de contacto.'
    if (!form.need.trim()) nextErrors.need = 'Indica el producto o necesidad.'

    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) return

    const whatsappMessage = buildGeneralQuoteMessage(form)
    const whatsappHref = getWhatsAppLinkFromMessage(whatsappMessage)

    setIsSubmitting(true)
    setStatus({ type: 'loading', message: 'Guardando solicitud...', actionHref: '' })

    const result = await createLead({
      ...form,
      product_need: form.need,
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
    <section id="cotizacion" className="bg-gradient-to-br from-white via-petrol-50 to-health-50 py-14">
      <div className="section-shell grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
        <div>
          <p className="section-kicker">Cotización</p>
          <h2 className="mt-2 text-3xl font-black text-petrol-900">Cuéntanos qué necesitas</h2>
          <p className="mt-4 text-base leading-8 text-slate-700">
            Completa los datos básicos y abriremos WhatsApp con el mensaje listo para enviar.
          </p>
          <div className="mt-6 rounded-2xl border border-white bg-white/80 p-5 shadow-sm backdrop-blur">
            <div className="mb-3 grid size-12 place-items-center rounded-2xl bg-gradient-to-br from-petrol-50 to-health-50 text-petrol-700">
              <MessageCircle size={25} />
            </div>
            <p className="text-sm leading-6 text-slate-700">
              Registraremos tus datos comerciales básicos para responder la cotización y luego abriremos WhatsApp.
            </p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="soft-card grid gap-4 border-white/90 bg-white/92 p-5 backdrop-blur sm:p-6">
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Nombre" error={errors.name}>
              <input
                value={form.name}
                onChange={(event) => updateField('name', event.target.value)}
                className="form-input"
              />
            </Field>
            <Field label="Teléfono" error={errors.phone}>
              <input
                value={form.phone}
                onChange={(event) => updateField('phone', event.target.value)}
                className="form-input"
              />
            </Field>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Comuna">
              <input
                value={form.commune}
                onChange={(event) => updateField('commune', event.target.value)}
                className="form-input"
              />
            </Field>
            <Field label="Producto o necesidad" error={errors.need}>
              <input
                value={form.need}
                onChange={(event) => updateField('need', event.target.value)}
                className="form-input"
              />
            </Field>
          </div>

          <Field label="Mensaje">
            <textarea
              value={form.message}
              onChange={(event) => updateField('message', event.target.value)}
              rows={5}
              className="form-input h-auto resize-none py-3"
            />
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

          <button
            type="submit"
            disabled={isSubmitting}
            className="premium-button disabled:cursor-not-allowed disabled:opacity-70"
          >
            <Send size={18} />
            {isSubmitting ? 'Guardando...' : 'Registrar solicitud'}
          </button>
        </form>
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
