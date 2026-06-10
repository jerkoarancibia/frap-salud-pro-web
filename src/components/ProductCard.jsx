import { ImagePlus, MessageCircle, Minus, PackageCheck, Plus, ShoppingCart, WalletCards } from 'lucide-react'
import { useState } from 'react'
import { useQuoteCart } from '../context/QuoteCartContext'
import { getCategoryByName } from '../data/categories'
import { formatCLP, getPriceLabel, SHOW_PRICES } from '../utils/currency'
import { getMaxQuantity, getStockLabel } from '../utils/inventory'

function ProductPlaceholder({ category }) {
  const categoryInfo = getCategoryByName(category)
  const Icon = categoryInfo.icon || ImagePlus

  return (
    <div className="relative flex aspect-[4/3] items-center justify-center overflow-hidden rounded-2xl border border-petrol-100 bg-gradient-to-br from-white via-petrol-50 to-health-50">
      <div className="absolute left-4 top-4 h-16 w-16 rounded-full bg-health-100/70 blur-2xl" />
      <div className="absolute bottom-4 right-4 h-20 w-20 rounded-full bg-petrol-100/80 blur-2xl" />
      <div className="relative text-center">
        <div className="mx-auto grid size-16 place-items-center rounded-2xl bg-white text-petrol-800 shadow-[0_16px_40px_rgba(15,48,56,0.12)] ring-1 ring-white">
          <Icon size={32} />
        </div>
        <p className="mt-3 px-4 text-xs font-bold uppercase tracking-wide text-petrol-700">{category}</p>
      </div>
    </div>
  )
}

const getReferencePrice = (product) => {
  const value = product.suggestedPrice ?? product.referencePrice ?? product.reference_price ?? product.price
  return Number.isInteger(value) ? value : null
}

export default function ProductCard({ product, onQuoteClick }) {
  const referencePrice = getReferencePrice(product)
  const maxQuantity = getMaxQuantity(product)
  const [quantity, setQuantity] = useState(1)
  const { addItem } = useQuoteCart()

  const updateQuantity = (value) => {
    const nextValue = Number.parseInt(value, 10)
    if (Number.isNaN(nextValue)) {
      setQuantity(1)
      return
    }
    setQuantity(Math.min(Math.max(nextValue, 1), maxQuantity))
  }

  return (
    <article className="soft-card soft-card-hover group flex h-full flex-col p-5">
      {product.image ? (
        <img
          src={product.image}
          alt={product.name}
          className="aspect-[4/3] rounded-2xl object-cover"
          loading="lazy"
        />
      ) : (
        <ProductPlaceholder category={product.category} />
      )}

      <div className="flex flex-1 flex-col pt-4">
        <p className="text-sm font-black uppercase tracking-wide text-health-700">{product.category}</p>
        <h3 className="mt-2 text-xl font-black leading-7 text-brand-blue-dark">{product.name}</h3>
        <p className="mt-3 flex-1 text-base leading-7 text-slate-600">{product.description}</p>

        <div className="mt-5 grid gap-3 text-base">
          <span className="rounded-2xl border border-brand-cyan/20 bg-brand-soft-blue px-4 py-3 font-black text-brand-blue-dark">
            <span className="mb-1 flex items-center gap-2 text-sm uppercase tracking-wide text-brand-blue">
              <WalletCards size={18} />
              {getPriceLabel(product.saleUnit)}
            </span>
            <span className="text-2xl">{SHOW_PRICES && referencePrice ? formatCLP(referencePrice) : 'Consultar precio'}</span>
          </span>
          <span className="inline-flex items-center gap-2 rounded-2xl border border-health-100 bg-brand-soft-green px-4 py-3 font-black text-brand-ink">
            <PackageCheck size={19} className="text-health-600" />
            <span>
              <span className="block text-sm uppercase tracking-wide text-brand-green">Stock referencial</span>
              {getStockLabel(product)}
            </span>
          </span>
          <span className="rounded-2xl border border-slate-100 bg-white px-4 py-3 font-bold text-petrol-800">
            <span className="font-black">Formato de venta:</span>{' '}
            {product.packageDescription}
          </span>
        </div>

        <div className="mt-5 rounded-2xl border border-petrol-100 bg-petrol-50/70 p-4">
          <p className="mb-3 text-base font-black text-petrol-900">Cantidad a cotizar</p>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => updateQuantity(quantity - 1)}
              className="grid size-11 place-items-center rounded-xl bg-white text-xl font-black text-petrol-900 shadow-sm disabled:opacity-45"
              disabled={quantity <= 1}
              aria-label="Disminuir cantidad"
            >
              <Minus size={16} />
            </button>
            <input
              type="number"
              min="1"
              max={maxQuantity}
              value={quantity}
              onChange={(event) => updateQuantity(event.target.value)}
              className="h-11 w-20 rounded-xl border border-petrol-100 bg-white text-center text-lg font-black text-petrol-900 outline-none focus:ring-4 focus:ring-petrol-100"
              aria-label="Cantidad a cotizar"
            />
            <button
              type="button"
              onClick={() => updateQuantity(quantity + 1)}
              className="grid size-11 place-items-center rounded-xl bg-white text-xl font-black text-petrol-900 shadow-sm disabled:opacity-45"
              disabled={quantity >= maxQuantity}
              aria-label="Aumentar cantidad"
            >
              <Plus size={16} />
            </button>
          </div>
        </div>

        {product.features.length > 0 && (
          <ul className="mt-5 grid gap-2 text-base text-slate-600">
            {product.features
              .filter((feature) => feature !== product.packageDescription && !feature.toLowerCase().includes('caja'))
              .slice(0, 3)
              .map((feature) => (
              <li key={feature} className="flex gap-2">
                <span className="mt-2 size-1.5 shrink-0 rounded-full bg-health-500" />
                <span>{feature}</span>
              </li>
            ))}
          </ul>
        )}

        {product.qualityNote && (
          <p className="mt-5 rounded-2xl bg-petrol-50 p-4 text-base font-semibold leading-7 text-petrol-800">
            {product.qualityNote}
          </p>
        )}

        <div className="mt-5 grid gap-2">
          <button
            type="button"
            onClick={() => addItem(product, quantity)}
            className="inline-flex min-h-12 items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-brand-blue to-brand-green px-5 py-3 text-base font-black text-white shadow-[0_12px_28px_rgba(0,59,122,0.2)] transition duration-300 group-hover:-translate-y-0.5"
          >
            <ShoppingCart size={18} />
            Agregar a cotización
          </button>
          <button
            type="button"
            onClick={() => onQuoteClick({ product, quantity })}
            className="inline-flex min-h-12 items-center justify-center gap-2 rounded-2xl border border-petrol-100 bg-white px-5 py-3 text-base font-black text-petrol-900 shadow-sm transition duration-300 hover:border-brand-cyan hover:bg-brand-soft-blue"
          >
            <MessageCircle size={18} />
            Cotizar producto
          </button>
        </div>
      </div>
    </article>
  )
}
