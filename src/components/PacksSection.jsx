import { ClipboardList, MessageCircle, PackagePlus, Sparkles, Stethoscope, UserRoundCheck, X } from 'lucide-react'
import { useState } from 'react'
import { createLead } from '../services/leadsService'
import { formatCLP } from '../utils/currency'
import { getMaxQuantity, getStockLabel, getUnitLabel } from '../utils/inventory'
import { buildPackMessage, getWhatsAppLinkFromMessage } from '../utils/whatsapp'
import FormStatusMessage from './FormStatusMessage'

const kits = [
  {
    name: 'Kit curación básico',
    icon: Stethoscope,
    items: ['Gasas', 'Venda elástica', 'Suero fisiológico', 'Tela adhesiva'],
    priceFrom: 6990,
    saleUnit: 'kit',
    packageDescription: 'Kit curación básico',
    stockQuantity: 8,
    lowStockThreshold: 2,
  },
  {
    name: 'Kit cuidado adulto',
    icon: UserRoundCheck,
    items: ['Pañal adulto', 'Sabanillas', 'Guantes', 'Toallas húmedas'],
    priceFrom: 24990,
    saleUnit: 'kit',
    packageDescription: 'Kit cuidado adulto',
    stockQuantity: 5,
    lowStockThreshold: 2,
  },
  {
    name: 'Kit postoperatorio',
    icon: PackagePlus,
    items: ['Gasas', 'Vendas', 'Tela adhesiva', 'Suero fisiológico', 'Alcohol 70° o clorhexidina'],
    priceFrom: 9990,
    saleUnit: 'kit',
    packageDescription: 'Kit postoperatorio',
    stockQuantity: 4,
    lowStockThreshold: 1,
  },
  {
    name: 'Kit higiene básica',
    icon: Sparkles,
    items: ['Alcohol gel', 'Jabón líquido', 'Cloro gel', 'Paños microfibra'],
    priceFrom: 9990,
    saleUnit: 'kit',
    packageDescription: 'Kit higiene básica',
    stockQuantity: null,
    lowStockThreshold: 2,
  },
]

export default function PacksSection() {
  const [selectedKit, setSelectedKit] = useState(null)

  return (
    <section id="kits" className="bg-white py-14">
      <div className="section-shell">
        <div className="mb-8 flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <div className="max-w-3xl">
            <p className="section-kicker">Kits recomendados</p>
            <h2 className="mt-2 text-3xl font-black text-petrol-900">Soluciones listas para cotizar más rápido</h2>
          </div>
          <p className="max-w-md text-sm leading-6 text-slate-600">
            Precios desde, sujetos a stock, marca, formato y disponibilidad al momento de cotizar.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {kits.map((kit) => {
            const Icon = kit.icon

            return (
              <article key={kit.name} className="soft-card soft-card-hover flex flex-col overflow-hidden p-5">
                <div className="-mx-5 -mt-5 mb-5 h-2 bg-gradient-to-r from-petrol-700 to-health-500" />
                <div className="mb-5 flex items-center gap-3">
                  <div className="grid size-12 place-items-center rounded-2xl bg-gradient-to-br from-petrol-50 to-health-50 text-petrol-800 shadow-sm">
                    <Icon size={26} />
                  </div>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wide text-health-700">Precio desde {formatCLP(kit.priceFrom)}</p>
                    <h3 className="text-xl font-black text-petrol-900">{kit.name}</h3>
                  </div>
                </div>
                <ul className="grid flex-1 gap-3">
                  {kit.items.map((item) => (
                    <li key={item} className="flex items-center gap-3 text-sm text-slate-700">
                      <ClipboardList size={17} className="shrink-0 text-health-600" />
                      {item}
                    </li>
                  ))}
                </ul>
                <p className="mt-5 rounded-2xl bg-petrol-50 p-3 text-sm font-black text-petrol-900">
                  Stock referencial: {getStockLabel(kit)}
                </p>
                <button
                  type="button"
                  onClick={() => setSelectedKit(kit)}
                  className="mt-5 inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-petrol-700 to-health-600 px-4 py-3 text-sm font-bold text-white shadow-[0_12px_28px_rgba(12,48,56,0.18)] transition duration-300 hover:-translate-y-0.5"
                >
                  <MessageCircle size={18} />
                  Registrar solicitud
                </button>
              </article>
            )
          })}
        </div>
      </div>
      <KitModal kit={selectedKit} onClose={() => setSelectedKit(null)} />
    </section>
  )
}

function KitModal({ kit, onClose }) {
  const [form, setForm] = useState({ name: '', phone: '', commune: '', message: '' })
  const [quantity, setQuantity] = useState(1)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState({ type: '', message: '', actionHref: '' })
  const [isSubmitting, setIsSubmitting] = useState(false)

  if (!kit) return null

  const maxQuantity = getMaxQuantity(kit)
  const referenceTotal = kit.priceFrom * quantity
  const whatsappMessage = `${buildPackMessage(kit.name, kit.items)}
Formato de venta: ${kit.packageDescription}
Cantidad solicitada: ${quantity} ${getUnitLabel(kit.saleUnit, quantity)}
Total referencial: ${formatCLP(referenceTotal)}
${form.commune ? `\nMi comuna es: ${form.commune}.` : ''}
Por favor confirmar precio final, stock y despacho.`
  const whatsappHref = getWhatsAppLinkFromMessage(whatsappMessage)

  const updateQuantity = (value) => {
    const nextValue = Number.parseInt(value, 10)
    if (Number.isNaN(nextValue)) {
      setQuantity(1)
      return
    }
    setQuantity(Math.min(Math.max(nextValue, 1), maxQuantity))
  }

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
    const result = await createLead({
      ...form,
      product_need: `${kit.name}: ${kit.items.join(', ')}`,
      source: 'kit',
      whatsapp_message: whatsappMessage,
      quantity,
      sale_unit: kit.saleUnit,
      package_description: kit.packageDescription,
      reference_total: referenceTotal,
      item_name: kit.name,
      item_type: 'kit',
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
      <div className="max-h-[92svh] w-full overflow-y-auto rounded-t-3xl bg-white p-5 shadow-2xl sm:max-w-xl sm:rounded-3xl sm:p-6">
        <div className="mb-5 flex items-start justify-between gap-4">
          <div>
            <p className="section-kicker">Cotización de kit</p>
            <h2 className="mt-1 text-2xl font-black text-petrol-900">{kit.name}</h2>
            <p className="mt-2 text-sm font-bold text-health-700">Precio desde {formatCLP(kit.priceFrom)}</p>
            <p className="mt-1 text-sm text-slate-600">{kit.packageDescription}</p>
          </div>
          <button type="button" onClick={onClose} className="grid size-10 shrink-0 place-items-center rounded-xl border border-slate-200 text-petrol-800" aria-label="Cerrar">
            <X size={20} />
          </button>
        </div>
        <form onSubmit={handleSubmit} className="grid gap-4">
          <div className="rounded-2xl border border-petrol-100 bg-petrol-50 p-4">
            <p className="text-sm font-black text-petrol-900">Cantidad a cotizar</p>
            <div className="mt-2 flex items-center gap-2">
              <button type="button" onClick={() => updateQuantity(quantity - 1)} disabled={quantity <= 1} className="grid size-9 place-items-center rounded-xl bg-white font-black disabled:opacity-45">-</button>
              <input type="number" min="1" max={maxQuantity} value={quantity} onChange={(event) => updateQuantity(event.target.value)} className="h-9 w-16 rounded-xl border border-petrol-100 bg-white text-center font-black" />
              <button type="button" onClick={() => updateQuantity(quantity + 1)} disabled={quantity >= maxQuantity} className="grid size-9 place-items-center rounded-xl bg-white font-black disabled:opacity-45">+</button>
            </div>
            <p className="mt-3 text-sm font-semibold text-petrol-800">Stock referencial: {getStockLabel(kit)}</p>
            <p className="mt-1 text-sm font-black text-brand-blue-dark">
              Total referencial: {formatCLP(referenceTotal)}
              <span className="block text-xs font-semibold text-slate-500">Total referencial, sujeto a confirmación.</span>
            </p>
            <p className="mt-1 text-xs text-slate-600">Cantidad solicitada: {quantity} {getUnitLabel(kit.saleUnit, quantity)}</p>
          </div>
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
