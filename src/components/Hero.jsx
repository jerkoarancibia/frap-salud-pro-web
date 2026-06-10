import { CheckCircle2, MessageCircle, PackageSearch, Search, ShieldCheck, Sparkles } from 'lucide-react'
import logoIcon from '../assets/logo-frap-icon.png'
import { getGeneralWhatsAppLink } from '../utils/whatsapp'
import BrandWatermark from './BrandWatermark'

const benefits = [
  'Precios y stock se confirman al cotizar.',
  'Guardamos tu solicitud para hacer seguimiento.',
  'Te ayudamos a encontrar lo que necesitas.',
  'Coordinamos despacho según disponibilidad.',
]

const badges = [
  'Despacho en Quilpué y alrededores',
  'Atención cercana',
  'Cuidado adulto mayor',
  'Curaciones e insumos médicos',
  'Precios referenciales',
]

const quickFamilies = [
  { label: 'Pañales adulto', href: '#catalogo' },
  { label: 'Guantes y mascarillas', href: '#catalogo' },
  { label: 'Curaciones', href: '#categorias' },
  { label: 'Higiene', href: '#categorias' },
  { label: 'Cuidado en casa', href: '#cuidado-familiar' },
  { label: 'Kits', href: '#kits' },
  { label: 'Producto no encontrado', href: '#producto-no-encontrado' },
]

const focusCatalogSearch = () => {
  if (typeof document === 'undefined') return

  document.getElementById('catalogo')?.scrollIntoView({ behavior: 'smooth' })
  window.setTimeout(() => {
    document.getElementById('catalog-search')?.focus()
  }, 420)
}

export default function Hero() {
  return (
    <section id="inicio" className="relative overflow-hidden bg-gradient-to-br from-white via-brand-soft-blue to-brand-soft-green">
      <div className="absolute inset-x-0 top-0 h-24 bg-white/60" />
      <BrandWatermark position="left-center" opacity={0.045} className="hidden md:block" />
      <BrandWatermark position="right-center" opacity={0.075} className="hidden lg:block" />

      <div className="relative mx-auto grid w-full max-w-[1320px] gap-10 px-4 py-14 sm:px-6 md:grid-cols-[1.02fr_0.98fr] md:items-center lg:px-8 lg:py-20">
        <div className="fade-in relative z-10">
          <div className="mb-5 flex flex-wrap gap-2">
            {badges.map((badge) => (
              <span
                key={badge}
                className="inline-flex rounded-full border border-white/80 bg-white/85 px-4 py-2 text-sm font-black text-brand-blue-dark shadow-sm backdrop-blur"
              >
                {badge}
              </span>
            ))}
          </div>

          <div className="mb-5 inline-flex items-center gap-3 rounded-3xl border border-white/80 bg-white/88 p-3 pr-5 shadow-[0_14px_36px_rgba(0,59,122,0.10)] backdrop-blur">
            <span className="grid size-14 place-items-center rounded-2xl bg-gradient-to-br from-brand-soft-blue to-brand-soft-green p-1.5 ring-1 ring-petrol-100 sm:size-16">
              <img src={logoIcon} alt="Frap Salud Pro" className="h-full w-full object-contain" />
            </span>
            <div>
              <p className="text-base font-black uppercase tracking-wide text-health-700">Tu salud, nuestra prioridad</p>
              <p className="text-base font-bold text-petrol-700">Frap Salud Pro SpA · Quilpué</p>
            </div>
          </div>

          <h1 className="max-w-4xl text-4xl font-black leading-tight text-petrol-900 sm:text-5xl lg:text-[64px]">
            Soluciones médicas a tu alcance en Quilpué
          </h1>
          <p className="mt-6 max-w-3xl text-lg leading-8 text-slate-700 sm:text-xl sm:leading-9">
            Insumos médicos, ortopedia básica, higiene y cuidado adulto para familias, cuidadores y personas que necesitan apoyo en casa.
          </p>

          <div className="mt-7 max-w-3xl rounded-3xl border border-white/80 bg-white/90 p-3 shadow-[0_18px_48px_rgba(0,59,122,0.10)] backdrop-blur">
            <label htmlFor="hero-product-search" className="mb-2 block px-2 text-base font-black text-petrol-900">
              ¿Qué producto necesitas?
            </label>
            <div className="grid gap-2 sm:grid-cols-[1fr_auto]">
              <input
                id="hero-product-search"
                type="text"
                readOnly
                onClick={focusCatalogSearch}
                placeholder="Buscar pañales, guantes, gasas, mascarillas, alcohol gel..."
                className="h-14 rounded-2xl border border-petrol-100 bg-brand-soft-blue px-4 text-base text-petrol-900 outline-none"
                aria-label="Buscar producto en el catálogo"
              />
              <button type="button" onClick={focusCatalogSearch} className="premium-button px-5">
                <Search size={19} />
                Buscar en catálogo
              </button>
            </div>
          </div>

          <div className="mt-5 flex max-w-3xl flex-wrap gap-2">
            {quickFamilies.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="rounded-full border border-petrol-100 bg-white/85 px-4 py-2 text-sm font-black text-petrol-800 shadow-sm transition hover:border-health-200 hover:text-brand-green"
              >
                {item.label}
              </a>
            ))}
          </div>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a href="#destacados" className="premium-button">
              <Search size={19} />
              Ver destacados
            </a>
            <a href={getGeneralWhatsAppLink()} target="_blank" rel="noreferrer" className="secondary-button">
              <MessageCircle size={19} />
              Cotizar por WhatsApp
            </a>
          </div>
        </div>

        <div className="fade-in relative z-10 flex items-center">
          <div className="absolute -right-3 -top-3 hidden rounded-3xl border border-white/80 bg-white/90 p-5 shadow-[0_18px_55px_rgba(0,59,122,0.14)] backdrop-blur sm:block">
            <Sparkles className="text-health-600" size={24} />
            <p className="mt-2 text-xs font-bold text-petrol-900">Atención clara</p>
          </div>
          <div className="soft-card w-full overflow-hidden border-white/80 bg-white/92 p-5 backdrop-blur sm:p-6">
            <div className="rounded-3xl bg-gradient-to-br from-brand-blue-dark via-brand-blue to-brand-green p-6 text-white">
              <div className="mb-5 flex items-center justify-between gap-4">
                <div>
                  <p className="text-base font-semibold text-health-100">Cotiza fácil y sin complicaciones</p>
                  <p className="mt-1 text-3xl font-black">Seguimiento claro</p>
                </div>
                <div className="grid size-14 shrink-0 place-items-center rounded-2xl bg-white/14">
                  <PackageSearch size={30} />
                </div>
              </div>
              <div className="rounded-2xl bg-white/10 p-4 ring-1 ring-white/15">
                <p className="text-base leading-7 text-white/88">
                  Productos organizados por categoría, preparados para confirmar disponibilidad, precio y despacho.
                </p>
              </div>
            </div>

            <div className="mt-4 rounded-2xl bg-gradient-to-br from-health-50 via-white to-trust-50 p-4">
              <div className="grid gap-3 sm:grid-cols-2">
                {benefits.map((benefit) => (
                  <div key={benefit} className="rounded-2xl border border-white bg-white/86 p-4 shadow-sm">
                    <CheckCircle2 className="mb-4 text-health-600" size={24} />
                    <p className="text-base font-bold leading-6 text-slate-800">{benefit}</p>
                  </div>
                ))}
              </div>
              <div className="mt-4 rounded-2xl border border-health-100 bg-white p-4">
                <ShieldCheck className="mb-2 text-petrol-700" size={22} />
                <p className="text-base font-black text-petrol-900">Precios referenciales visibles</p>
                <p className="mt-1 text-base leading-7 text-slate-600">
                  Stock, valor final y despacho se confirman al cotizar.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
