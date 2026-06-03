import { categories } from '../data/categories'

export default function CategoryCards({ selectedCategory, onSelectCategory }) {
  return (
    <section id="categorias" className="bg-white py-16">
      <div className="section-shell">
        <div className="mb-7 grid gap-6 lg:grid-cols-[0.82fr_1.18fr] lg:items-end">
          <div>
            <p className="section-kicker">Explora nuestro catálogo</p>
            <h2 className="mt-2 text-4xl font-black text-petrol-900">Familias de productos para cotizar rápido</h2>
          </div>
          <p className="text-lg leading-8 text-slate-700">
            Selecciona una familia para ir directo al catálogo filtrado. Precios, stock, marca y despacho se confirman al momento de cotizar.
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {categories.map((category) => {
            const Icon = category.icon
            const active = selectedCategory === category.name

            return (
              <button
                key={category.id}
                type="button"
                onClick={() => onSelectCategory(category.name)}
                className={`soft-card soft-card-hover group min-h-64 bg-gradient-to-br p-6 text-left ${category.colors} ${
                  active ? 'border-health-300 ring-2 ring-health-500/30' : ''
                }`}
              >
                <div className="mb-6 flex items-center justify-between gap-4">
                  <div className="grid size-16 place-items-center rounded-3xl bg-white text-petrol-800 shadow-sm transition duration-300 group-hover:scale-105 group-hover:text-health-700">
                    <Icon size={34} />
                  </div>
                  <span className="rounded-full bg-white/80 px-3 py-1 text-xs font-black uppercase tracking-wide text-brand-blue-dark">
                    Cotizar
                  </span>
                </div>
                <h3 className="text-2xl font-black text-petrol-900">{category.name}</h3>
                <p className="mt-3 text-base leading-7 text-slate-700">{category.description}</p>
                <span className="mt-6 inline-flex text-base font-black text-health-700">Ver productos</span>
              </button>
            )
          })}
        </div>
      </div>
    </section>
  )
}
