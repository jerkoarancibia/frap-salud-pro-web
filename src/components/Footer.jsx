import { Clock, Mail, MapPin, MessageCircle, Navigation } from 'lucide-react'
import logoIcon from '../assets/logo-frap-icon-transparent.png'
import { getGeneralWhatsAppLink } from '../utils/whatsapp'
import BrandWatermark from './BrandWatermark'

const quickLinks = [
  { label: 'Inicio', href: '#inicio' },
  { label: 'Catálogo', href: '#catalogo' },
  { label: 'Kits', href: '#kits' },
  { label: 'Cuidado familiar', href: '#cuidado-familiar' },
  { label: 'No encontraste tu producto', href: '#producto-no-encontrado' },
  { label: 'Contacto', href: '#contacto' },
]

export default function Footer() {
  return (
    <footer id="contacto" className="relative overflow-hidden bg-gradient-to-br from-brand-blue-dark via-[#004b96] to-[#073f55] py-14 text-white">
      <BrandWatermark position="footer-left" opacity={0.045} className="mix-blend-screen" size="clamp(280px, 26vw, 500px)" />
      <BrandWatermark position="footer-right" opacity={0.055} className="mix-blend-screen" size="clamp(300px, 28vw, 540px)" />

      <div className="section-shell relative">
        <div className="grid gap-9 md:grid-cols-2 xl:grid-cols-[1.25fr_1fr_1fr_0.9fr]">
          <div>
            <div className="mb-5 inline-flex items-center gap-4 rounded-3xl border border-white/10 bg-white/10 p-3 pr-5 shadow-[0_18px_50px_rgba(0,0,0,0.16)] backdrop-blur">
              <span className="grid size-20 place-items-center rounded-2xl bg-white p-2">
                <img src={logoIcon} alt="Frap Salud Pro" className="h-full w-full object-contain" />
              </span>
              <div>
                <h2 className="text-2xl font-black leading-tight">Frap Salud Pro</h2>
              <p className="mt-1 text-base font-bold text-health-100">Soluciones médicas a tu alcance.</p>
              </div>
            </div>
            <p className="max-w-md text-base leading-8 text-slate-100">
              Insumos médicos, higiene, curaciones y cuidado adulto para familias, cuidadores y personas que necesitan apoyo en casa.
            </p>
          </div>

          <div>
            <h3 className="text-lg font-black text-white">Contacto</h3>
            <div className="mt-5 grid gap-4 text-base text-slate-100">
              <p className="flex items-start gap-3">
                <MapPin size={19} className="mt-1 shrink-0 text-health-300" />
                Quilpué, Región de Valparaíso
              </p>
              <a href="mailto:frapsaludpro@gmail.com" className="flex items-start gap-3 transition hover:text-white">
                <Mail size={19} className="mt-1 shrink-0 text-health-300" />
                frapsaludpro@gmail.com
              </a>
              <a href={getGeneralWhatsAppLink()} target="_blank" rel="noreferrer" className="flex items-start gap-3 transition hover:text-white">
                <MessageCircle size={19} className="mt-1 shrink-0 text-health-300" />
                WhatsApp
              </a>
              <p className="flex items-start gap-3">
                <Navigation size={19} className="mt-1 shrink-0 text-health-300" />
                Despacho en Quilpué y alrededores
              </p>
            </div>
          </div>

          <div>
            <h3 className="text-lg font-black text-white">Atención y cotización</h3>
            <div className="mt-5 grid gap-3 text-base leading-7 text-slate-100">
              <p className="flex items-start gap-3">
                <Clock size={19} className="mt-1 shrink-0 text-health-300" />
                Horario por confirmar.
              </p>
              <p>Precios referenciales sujetos a confirmación.</p>
              <p>Stock y despacho se confirman al cotizar.</p>
              <a href={getGeneralWhatsAppLink()} target="_blank" rel="noreferrer" className="secondary-button mt-2 w-fit border-white/20 bg-white/10 px-5 py-3 text-white hover:bg-white/15">
                <MessageCircle size={18} />
                Cotizar por WhatsApp
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-lg font-black text-white">Accesos rápidos</h3>
            <nav className="mt-5 grid gap-3 text-base text-slate-100" aria-label="Accesos rápidos del footer">
              {quickLinks.map((link) => (
                <a key={link.href} href={link.href} className="transition hover:text-white">
                  {link.label}
                </a>
              ))}
            </nav>
          </div>
        </div>

        <div className="mt-10 border-t border-white/12 pt-6">
          <div className="flex flex-col gap-3 text-sm leading-6 text-slate-200 lg:flex-row lg:items-center lg:justify-between">
            <p>© 2026 Frap Salud Pro SpA. Todos los derechos reservados.</p>
            <p className="max-w-3xl">
              La información entregada es orientativa y comercial. Siempre considera indicaciones de profesionales de salud cuando corresponda.
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}
