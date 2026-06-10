import { MessageCircle, Minus, Plus, ShoppingCart, Trash2, X } from 'lucide-react'
import { useState } from 'react'
import { useQuoteCart } from '../context/QuoteCartContext'
import { formatCLP } from '../utils/currency'
import { getMaxQuantity, getUnitLabel } from '../utils/inventory'
import { getWhatsAppLinkFromMessage } from '../utils/whatsapp'

const buildCartMessage = ({ items, referenceTotal, name, commune, message }) => {
  const lines = [
    'Hola, quiero cotizar estos productos de Frap Salud Pro:',
    '',
    ...items.map((item, index) => {
      const lineTotal = Number.isInteger(item.suggestedPrice) ? item.suggestedPrice * item.quantity : null
      return [
        `${index + 1}. ${item.name}`,
        `Cantidad: ${item.quantity} ${getUnitLabel(item.saleUnit, item.quantity)}`,
        `Formato: ${item.packageDescription || 'Formato a confirmar'}`,
        `Total referencial: ${lineTotal ? formatCLP(lineTotal) : 'a confirmar'}`,
      ].join(' - ')
    }),
    '',
    `Total referencial: ${referenceTotal > 0 ? formatCLP(referenceTotal) : 'a confirmar'}`,
    name ? `Nombre: ${name}` : 'Nombre:',
    commune ? `Comuna: ${commune}` : 'Comuna:',
    message ? `Mensaje: ${message}` : 'Mensaje:',
    '',
    'Por favor confirmar precio final, stock y despacho.',
  ]

  return lines.join('\n')
}

export default function QuoteCartDrawer() {
  const {
    items,
    itemCount,
    referenceTotal,
    isOpen,
    closeCart,
    updateQuantity,
    removeItem,
    clearCart,
  } = useQuoteCart()
  const [form, setForm] = useState({ name: '', commune: '', message: '' })

  if (!isOpen) return null

  const whatsappMessage = buildCartMessage({ items, referenceTotal, ...form })
  const whatsappHref = getWhatsAppLinkFromMessage(whatsappMessage)

  const updateField = (field, value) => {
    setForm((current) => ({ ...current, [field]: value }))
  }

  return (
    <div className="fixed inset-0 z-[70] bg-petrol-900/45 backdrop-blur-sm" role="dialog" aria-modal="true" aria-label="Carrito de cotización">
      <button type="button" className="absolute inset-0 cursor-default" onClick={closeCart} aria-label="Cerrar carrito" />
      <aside className="relative ml-auto flex h-full w-full max-w-xl flex-col bg-white shadow-2xl animate-slide-in-right">
        <div className="flex items-start justify-between gap-4 border-b border-petrol-100 p-5">
          <div>
            <p className="section-kicker">Cotización</p>
            <h2 className="mt-1 flex items-center gap-2 text-2xl font-black text-petrol-900">
              <ShoppingCart size={24} />
              Carrito de cotización
            </h2>
            <p className="mt-1 text-base text-slate-600">{itemCount} productos agregados</p>
          </div>
          <button type="button" onClick={closeCart} className="grid size-11 place-items-center rounded-2xl border border-slate-200 text-petrol-800" aria-label="Cerrar carrito">
            <X size={22} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-5">
          {items.length === 0 ? (
            <div className="rounded-3xl border border-dashed border-petrol-200 bg-petrol-50 p-6 text-center">
              <ShoppingCart className="mx-auto text-brand-blue" size={34} />
              <p className="mt-3 text-lg font-black text-petrol-900">Tu carrito de cotización está vacío</p>
              <p className="mt-2 text-base leading-7 text-slate-600">Agrega productos desde el catálogo para armar una solicitud por WhatsApp.</p>
            </div>
          ) : (
            <div className="grid gap-4">
              {items.map((item) => {
                const maxQuantity = getMaxQuantity(item)
                const lineTotal = Number.isInteger(item.suggestedPrice) ? item.suggestedPrice * item.quantity : null

                return (
                  <article key={item.id} className="rounded-3xl border border-petrol-100 bg-white p-4 shadow-sm">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <h3 className="text-lg font-black leading-6 text-brand-blue-dark">{item.name}</h3>
                        <p className="mt-1 text-sm font-semibold text-slate-600">{item.packageDescription || 'Formato a confirmar'}</p>
                      </div>
                      <button type="button" onClick={() => removeItem(item.id)} className="grid size-10 shrink-0 place-items-center rounded-xl bg-slate-50 text-slate-600 hover:text-red-600" aria-label={`Eliminar ${item.name}`}>
                        <Trash2 size={18} />
                      </button>
                    </div>

                    <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                      <div className="flex items-center gap-2">
                        <button type="button" onClick={() => updateQuantity(item.id, item.quantity - 1)} disabled={item.quantity <= 1} className="grid size-10 place-items-center rounded-xl bg-petrol-50 font-black disabled:opacity-45" aria-label="Disminuir cantidad">
                          <Minus size={16} />
                        </button>
                        <input
                          type="number"
                          min="1"
                          max={maxQuantity}
                          value={item.quantity}
                          onChange={(event) => updateQuantity(item.id, event.target.value)}
                          className="h-10 w-16 rounded-xl border border-petrol-100 text-center font-black outline-none focus:ring-4 focus:ring-brand-cyan/20"
                          aria-label={`Cantidad de ${item.name}`}
                        />
                        <button type="button" onClick={() => updateQuantity(item.id, item.quantity + 1)} disabled={item.quantity >= maxQuantity} className="grid size-10 place-items-center rounded-xl bg-petrol-50 font-black disabled:opacity-45" aria-label="Aumentar cantidad">
                          <Plus size={16} />
                        </button>
                      </div>
                      <p className="text-base font-black text-petrol-900">
                        {lineTotal ? formatCLP(lineTotal) : 'Total a confirmar'}
                      </p>
                    </div>
                  </article>
                )
              })}
            </div>
          )}
        </div>

        <div className="border-t border-petrol-100 bg-brand-soft-blue p-5">
          <div className="mb-4 rounded-2xl bg-white p-4">
            <p className="text-sm font-black uppercase tracking-wide text-brand-blue">Total referencial</p>
            <p className="mt-1 text-3xl font-black text-petrol-900">{referenceTotal > 0 ? formatCLP(referenceTotal) : 'A confirmar'}</p>
            <p className="mt-1 text-sm font-semibold text-slate-600">No es compra online. Stock, precio final y despacho se confirman al cotizar.</p>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <input value={form.name} onChange={(event) => updateField('name', event.target.value)} className="form-input bg-white" placeholder="Nombre" />
            <input value={form.commune} onChange={(event) => updateField('commune', event.target.value)} className="form-input bg-white" placeholder="Comuna" />
          </div>
          <textarea value={form.message} onChange={(event) => updateField('message', event.target.value)} className="form-input mt-3 h-24 resize-none bg-white py-3" placeholder="Mensaje opcional" />

          <div className="mt-4 grid gap-2 sm:grid-cols-[1fr_auto]">
            <a
              href={items.length > 0 ? whatsappHref : undefined}
              target="_blank"
              rel="noreferrer"
              aria-disabled={items.length === 0}
              className={`premium-button ${items.length === 0 ? 'pointer-events-none opacity-50' : ''}`}
            >
              <MessageCircle size={18} />
              Enviar cotización por WhatsApp
            </a>
            <button type="button" onClick={clearCart} disabled={items.length === 0} className="secondary-button px-4 disabled:opacity-50">
              Vaciar
            </button>
          </div>
        </div>
      </aside>
    </div>
  )
}
