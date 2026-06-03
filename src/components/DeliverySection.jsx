import { MapPin, Truck } from 'lucide-react'

const zones = ['Quilpué', 'El Belloto', 'Villa Alemana', 'Sectores cercanos a confirmar']

export default function DeliverySection() {
  return (
    <section className="bg-white py-14">
      <div className="section-shell">
        <div className="soft-card grid gap-8 overflow-hidden bg-gradient-to-br from-white via-petrol-50 to-health-50 p-6 md:grid-cols-[0.85fr_1.15fr] md:items-center lg:p-8">
          <div>
            <div className="mb-5 grid size-14 place-items-center rounded-2xl bg-petrol-900 text-white shadow-lg">
              <Truck size={28} />
            </div>
            <p className="section-kicker">Despacho local</p>
            <h2 className="mt-2 text-3xl font-black text-petrol-900">Despacho a domicilio en Quilpué y alrededores</h2>
            <p className="mt-4 text-base leading-8 text-slate-700">
              Coordinamos entregas según disponibilidad, stock y sector. Consulta por WhatsApp para confirmar tiempos,
              condiciones y cobertura.
            </p>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            {zones.map((zone) => (
              <div key={zone} className="flex items-center gap-3 rounded-2xl border border-white bg-white/86 p-4 text-sm font-black text-petrol-900 shadow-sm">
                <MapPin size={19} className="text-health-600" />
                {zone}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
