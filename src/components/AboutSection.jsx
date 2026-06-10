import { ClipboardCheck, Footprints, ShieldCheck, Stethoscope, UserRoundCheck, UsersRound } from 'lucide-react'
import BrandWatermark from './BrandWatermark'

const careCards = [
  { title: 'Adultos mayores', icon: UserRoundCheck },
  { title: 'Familias cuidadoras', icon: UsersRound },
  { title: 'Recuperación en casa', icon: Stethoscope },
  { title: 'Movilidad reducida', icon: Footprints },
  { title: 'Curaciones domiciliarias', icon: ClipboardCheck },
  { title: 'Orientación comercial responsable', icon: ShieldCheck },
]

export default function AboutSection() {
  return (
    <section id="cuidado-familiar" className="relative overflow-hidden bg-gradient-to-br from-petrol-50 via-white to-health-50 py-16">
      <BrandWatermark position="top-right" className="opacity-[0.045]" />
      <BrandWatermark position="bottom-left" className="opacity-[0.03]" />
      <div className="section-shell relative">
        <div className="mx-auto max-w-5xl text-center">
          <p className="section-kicker">Quiénes somos</p>
          <h2 className="mt-3 text-4xl font-black text-petrol-900">
            Cuidado cercano para familias, cuidadores y adultos mayores
          </h2>
          <p className="mt-6 text-lg leading-9 text-slate-700">
            Frap Salud Pro SpA es una empresa de Quilpué dedicada a la venta minorista de artículos ortopédicos,
            insumos médicos, higiene, curaciones y cuidado adulto. Sabemos que detrás de cada producto puede haber una
            necesidad importante: una recuperación, una persona mayor o una familia organizando cuidados en casa.
            Buscamos acompañarte con atención clara, respeto y soluciones prácticas.
          </p>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {careCards.map((card) => {
            const Icon = card.icon

            return (
              <div key={card.title} className="soft-card soft-card-hover bg-white/90 p-6">
                <div className="mb-5 grid size-14 place-items-center rounded-2xl bg-gradient-to-br from-brand-soft-blue to-brand-soft-green text-brand-blue">
                  <Icon size={28} />
                </div>
                <h3 className="text-2xl font-black text-petrol-900">{card.title}</h3>
              </div>
            )
          })}
        </div>

        <div className="mx-auto mt-8 max-w-5xl rounded-3xl border border-white bg-white/86 p-6 text-lg leading-8 text-slate-700 shadow-sm backdrop-blur">
          <strong className="text-petrol-900">Nota responsable: </strong>
          La información entregada por Frap Salud Pro es orientativa y comercial. Siempre se deben considerar las
          indicaciones de profesionales de la salud cuando corresponda.
        </div>
      </div>
    </section>
  )
}
