import { HeartHandshake, Layers3, MessageCircle, PackageSearch, Search, ShieldCheck, Sparkles } from 'lucide-react'
import { getGeneralWhatsAppLink } from '../utils/whatsapp'

const links = [
  { label: 'Ver productos destacados', href: '#destacados', icon: Sparkles },
  { label: 'Buscar por categoría', href: '#categorias', icon: Layers3 },
  { label: 'Solicitar producto específico', href: '#producto-no-encontrado', icon: PackageSearch },
  { label: 'Cotizar por WhatsApp', href: getGeneralWhatsAppLink(), icon: MessageCircle, external: true },
  { label: 'Ver kits recomendados', href: '#kits', icon: ShieldCheck },
  { label: 'Cuidado adulto mayor', href: '#cuidado-familiar', icon: HeartHandshake },
  { label: 'Explorar catálogo completo', href: '#catalogo', icon: Search },
]

export default function QuickAccess() {
  return (
    <section className="bg-white py-10">
      <div className="section-shell">
        <div className="mb-5 flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="section-kicker">Todas las secciones</p>
            <h2 className="mt-2 text-3xl font-black text-petrol-900">¿Qué necesitas hoy?</h2>
          </div>
          <p className="max-w-xl text-base leading-7 text-slate-600">
            Entra directo a las secciones más usadas para cotizar sin recorrer toda la página.
          </p>
        </div>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {links.map((link) => {
            const Icon = link.icon
            return (
              <a
                key={link.label}
                href={link.href}
                target={link.external ? '_blank' : undefined}
                rel={link.external ? 'noreferrer' : undefined}
                className="group flex min-h-16 items-center gap-4 rounded-2xl border border-petrol-100 bg-gradient-to-br from-white to-petrol-50 p-4 text-base font-black text-petrol-900 shadow-sm transition hover:-translate-y-0.5 hover:border-health-200 hover:shadow-[0_18px_42px_rgba(0,59,122,0.12)]"
              >
                <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-brand-blue text-white transition group-hover:bg-brand-green">
                  <Icon size={22} />
                </span>
                {link.label}
              </a>
            )
          })}
        </div>
      </div>
    </section>
  )
}
