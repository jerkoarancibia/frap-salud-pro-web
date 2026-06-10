import { Menu, MessageCircle, ShoppingCart, X } from 'lucide-react'
import { useState } from 'react'
import logoIcon from '../assets/logo-frap-icon.png'
import { useQuoteCart } from '../context/QuoteCartContext'
import { getGeneralWhatsAppLink } from '../utils/whatsapp'

const navItems = [
  { label: 'Inicio', href: '#inicio' },
  { label: 'Catálogo', href: '#catalogo' },
  { label: 'Destacados', href: '#destacados' },
  { label: 'Kits', href: '#kits' },
  { label: 'Cuidado familiar', href: '#cuidado-familiar' },
  { label: 'Cotización', href: '#cotizacion' },
]

export default function Header() {
  const [open, setOpen] = useState(false)
  const { itemCount, openCart } = useQuoteCart()

  return (
    <header className="sticky top-0 z-40 border-b border-brand-cyan/15 bg-white/90 shadow-[0_12px_34px_rgba(0,59,122,0.08)] backdrop-blur-xl">
      <div className="section-shell flex min-h-22 items-center justify-between gap-5 py-3">
        <a href="#inicio" className="flex items-center gap-3" aria-label="Ir al inicio">
          <span className="grid h-13 w-13 place-items-center rounded-2xl bg-white p-1 shadow-[0_14px_30px_rgba(0,59,122,0.16)] ring-1 ring-petrol-100 md:h-16 md:w-16">
            <img src={logoIcon} alt="" className="h-full w-full object-contain" />
          </span>
          <span className="leading-tight">
            <span className="block text-xl font-black uppercase text-brand-blue-dark sm:text-2xl lg:text-[27px]">
              Frap Salud Pro
            </span>
            <span className="block text-sm font-bold text-brand-green sm:text-[15px]">Soluciones médicas a tu alcance</span>
          </span>
        </a>

        <nav className="hidden items-center gap-4 lg:flex" aria-label="Navegación principal">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-full px-2 py-2 text-base font-bold text-slate-700 transition duration-300 hover:bg-petrol-50 hover:text-brand-blue-dark"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-2 lg:flex">
          <button
            type="button"
            onClick={openCart}
            className="relative inline-flex min-h-12 items-center gap-2 rounded-2xl border border-petrol-100 bg-white px-4 py-3 text-base font-black text-petrol-900 shadow-sm transition hover:-translate-y-0.5 hover:border-brand-cyan"
            aria-label={`Abrir carrito de cotización con ${itemCount} productos`}
          >
            <ShoppingCart size={18} />
            Cotización
            {itemCount > 0 && (
              <span className="absolute -right-2 -top-2 grid min-w-6 place-items-center rounded-full bg-brand-green px-1.5 py-0.5 text-xs font-black text-white">
                {itemCount}
              </span>
            )}
          </button>
          <a
            href={getGeneralWhatsAppLink()}
            target="_blank"
            rel="noreferrer"
            aria-label="Contactar a Frap Salud Pro por WhatsApp"
            className="inline-flex min-h-12 items-center gap-2 rounded-2xl bg-gradient-to-r from-brand-blue to-brand-green px-5 py-3 text-base font-black text-white shadow-[0_12px_28px_rgba(0,59,122,0.22)] transition duration-300 hover:-translate-y-0.5"
          >
            <MessageCircle size={18} />
            WhatsApp
          </a>
        </div>

        <button
          type="button"
          className="grid size-12 place-items-center rounded-2xl border border-slate-200 bg-white text-petrol-800 shadow-sm lg:hidden"
          onClick={() => setOpen((value) => !value)}
          aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
          aria-expanded={open}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {open && (
        <div className="border-t border-slate-200 bg-white/96 shadow-xl backdrop-blur lg:hidden">
          <nav className="section-shell grid gap-2 py-4" aria-label="Navegación móvil">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="rounded-xl px-3 py-3 text-base font-bold text-slate-700 hover:bg-petrol-50"
                onClick={() => setOpen(false)}
              >
                {item.label}
              </a>
            ))}
            <a
              href={getGeneralWhatsAppLink()}
              target="_blank"
              rel="noreferrer"
              aria-label="Contactar a Frap Salud Pro por WhatsApp"
              className="mt-2 inline-flex min-h-12 items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-brand-blue to-brand-green px-4 py-3 text-base font-black text-white"
            >
              <MessageCircle size={18} />
              WhatsApp
            </a>
            <button
              type="button"
              onClick={() => {
                setOpen(false)
                openCart()
              }}
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-2xl border border-petrol-100 bg-white px-4 py-3 text-base font-black text-petrol-900"
            >
              <ShoppingCart size={18} />
              Carrito de cotización ({itemCount})
            </button>
          </nav>
        </div>
      )}
    </header>
  )
}
