import { Search, SlidersHorizontal, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { categories } from '../data/categories'
import { hasStock, isLowStock } from '../utils/inventory'
import ProductCard from './ProductCard'
import ProductInquiryModal from './ProductInquiryModal'

export default function ProductGrid({
  products,
  selectedCategory,
  searchTerm,
  onSelectCategory,
  onSearch,
  onClearFilters,
}) {
  const [selectedInquiry, setSelectedInquiry] = useState(null)
  const [quickFilter, setQuickFilter] = useState('')
  const [visibleCount, setVisibleCount] = useState(12)
  const visibleProducts = products.filter((product) => {
    if (quickFilter === 'featured') return product.featured
    if (quickFilter === 'highRotation') return product.rotation === 'Alta'
    if (quickFilter === 'inStock') return hasStock(product)
    if (quickFilter === 'lowStock') return isLowStock(product)
    return true
  })
  const displayedProducts = visibleProducts.slice(0, visibleCount)
  const hasMoreProducts = displayedProducts.length < visibleProducts.length

  useEffect(() => {
    setVisibleCount(12)
  }, [products, selectedCategory, searchTerm, quickFilter])

  return (
    <section id="catalogo" className="bg-gradient-to-b from-white to-slate-50 py-14">
      <div className="section-shell">
        <div className="mb-8 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="section-kicker">Catálogo</p>
            <h2 className="mt-2 text-4xl font-black text-petrol-900">Catálogo completo</h2>
          </div>
          <p className="max-w-2xl text-lg leading-8 text-slate-600">
            Precios referenciales. Stock, valor final, formato, marca y despacho se confirman al momento de cotizar.
          </p>
        </div>

        <div className="soft-card sticky top-24 z-20 mb-5 grid gap-3 border-white/80 bg-white/95 p-5 backdrop-blur md:grid-cols-[1fr_280px_auto]">
          <label className="relative block">
            <Search className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={19} />
            <input
              id="catalog-search"
              value={searchTerm}
              onChange={(event) => onSearch(event.target.value)}
              placeholder="Buscar producto por nombre"
              className="h-14 w-full rounded-2xl border border-slate-200 bg-white pl-11 pr-4 text-base outline-none transition focus:border-health-500 focus:ring-4 focus:ring-health-100"
            />
          </label>

          <label className="relative block">
            <SlidersHorizontal className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
            <select
              value={selectedCategory}
              onChange={(event) => onSelectCategory(event.target.value)}
              className="h-14 w-full appearance-none rounded-2xl border border-slate-200 bg-white pl-11 pr-4 text-base outline-none transition focus:border-health-500 focus:ring-4 focus:ring-health-100"
            >
              <option value="">Todas las categorías</option>
              {categories.map((category) => (
                <option key={category.id} value={category.name}>
                  {category.name}
                </option>
              ))}
            </select>
          </label>

          <button
            type="button"
            onClick={onClearFilters}
            className="inline-flex h-14 items-center justify-center gap-2 rounded-2xl border border-slate-200 bg-white px-5 text-base font-black text-petrol-800 transition hover:border-petrol-100 hover:bg-petrol-50"
          >
            <X size={18} />
            Limpiar filtros
          </button>
        </div>

        <div className="mb-7 flex flex-wrap gap-2">
          {categories.map((category) => (
            <button
              key={category.id}
              type="button"
              onClick={() => onSelectCategory(category.name)}
              className={`rounded-full border px-4 py-2 text-sm font-black transition ${
                selectedCategory === category.name
                  ? 'border-brand-green bg-brand-green text-white'
                  : 'border-petrol-100 bg-white text-petrol-800 hover:border-health-200 hover:bg-petrol-50'
              }`}
            >
              {category.name}
            </button>
          ))}
        </div>

        <div className="mb-7 flex flex-wrap gap-2">
          {[
            { value: '', label: 'Todos' },
            { value: 'featured', label: 'Ver destacados' },
            { value: 'highRotation', label: 'Alta rotación' },
            { value: 'inStock', label: 'Stock disponible' },
            { value: 'lowStock', label: 'Bajo stock' },
          ].map((filter) => (
            <button
              key={filter.value}
              type="button"
              onClick={() => setQuickFilter(filter.value)}
              className={`rounded-full border px-5 py-3 text-base font-black transition ${
                  quickFilter === filter.value
                  ? 'border-brand-blue bg-brand-blue text-white'
                  : 'border-petrol-100 bg-white text-petrol-800 hover:bg-petrol-50'
              }`}
            >
              {filter.label}
            </button>
          ))}
        </div>

        <p className="mb-5 text-base font-bold text-slate-600">
          El stock mostrado es referencial y puede variar. Se confirma al cotizar.
        </p>

        <div className="mb-6 flex flex-col gap-3 rounded-2xl border border-brand-cyan/20 bg-brand-soft-blue p-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-base font-black text-brand-blue-dark">¿No encontraste lo que buscas?</p>
          <div className="flex flex-col gap-2 sm:flex-row">
            <a href="#producto-no-encontrado" className="secondary-button px-4 py-2 text-sm">
              Solicitar producto específico
            </a>
            <a href="#cotizacion" className="premium-button px-4 py-2 text-sm">
              Ir a cotización
            </a>
          </div>
        </div>

        {visibleProducts.length > 0 ? (
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4">
            {displayedProducts.map((product) => (
              <ProductCard key={product.id} product={product} onQuoteClick={setSelectedInquiry} />
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-dashed border-petrol-200 bg-white p-8 text-center shadow-sm">
            <p className="font-bold text-petrol-900">No encontramos productos con esos filtros.</p>
            <p className="mt-2 text-sm text-slate-600">Prueba otra búsqueda o limpia los filtros para ver el catálogo completo.</p>
          </div>
        )}
        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          {hasMoreProducts && (
            <button
              type="button"
              onClick={() => setVisibleCount((count) => count + 12)}
              className="premium-button px-5 py-3 text-sm"
            >
              Ver más productos ({visibleProducts.length - displayedProducts.length})
            </button>
          )}
          <a href="#inicio" className="secondary-button px-5 py-3 text-sm">
            Volver arriba
          </a>
        </div>
      </div>
      <ProductInquiryModal inquiry={selectedInquiry} onClose={() => setSelectedInquiry(null)} />
    </section>
  )
}
