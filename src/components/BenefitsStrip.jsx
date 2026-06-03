import { ClipboardCheck, PackageCheck, Truck, UsersRound } from 'lucide-react'

const benefits = [
  { title: 'Despacho local', text: 'Quilpué y alrededores a coordinar.', icon: Truck },
  { title: 'Productos de calidad', text: 'Formatos claros y precios referenciales.', icon: PackageCheck },
  { title: 'Atención cercana', text: 'Pensado para familias y cuidadores.', icon: UsersRound },
  { title: 'Cotización rápida', text: 'Guardamos tu solicitud para seguimiento.', icon: ClipboardCheck },
]

export default function BenefitsStrip() {
  return (
    <section className="bg-white py-8">
      <div className="section-shell grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {benefits.map((benefit) => {
          const Icon = benefit.icon
          return (
            <div key={benefit.title} className="rounded-3xl border border-petrol-100 bg-gradient-to-br from-white to-petrol-50 p-5 shadow-sm">
              <div className="mb-4 grid size-13 place-items-center rounded-2xl bg-brand-blue text-white">
                <Icon size={26} />
              </div>
              <h3 className="text-xl font-black text-brand-blue-dark">{benefit.title}</h3>
              <p className="mt-2 text-base leading-7 text-slate-600">{benefit.text}</p>
            </div>
          )
        })}
      </div>
    </section>
  )
}
