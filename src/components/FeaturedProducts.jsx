import { useState } from 'react'
import { products } from '../data/products'
import ProductCard from './ProductCard'
import ProductInquiryModal from './ProductInquiryModal'

export default function FeaturedProducts() {
  const [selectedInquiry, setSelectedInquiry] = useState(null)
  const featuredProducts = products
    .filter((product) => product.featured || product.rotation === 'Alta')
    .slice(0, 8)

  return (
    <section id="destacados" className="bg-gradient-to-b from-white to-brand-soft-blue py-14">
      <div className="section-shell">
        <div className="mb-8 flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <div>
            <p className="section-kicker">Productos destacados</p>
            <h2 className="mt-2 text-4xl font-black text-brand-blue-dark">Productos más consultados</h2>
          </div>
          <p className="max-w-xl text-lg leading-8 text-slate-600">
            Insumos de alta rotación para cuidado diario, curaciones e higiene.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {featuredProducts.map((product) => (
            <ProductCard key={product.id} product={product} onQuoteClick={setSelectedInquiry} />
          ))}
        </div>
      </div>
      <ProductInquiryModal inquiry={selectedInquiry} onClose={() => setSelectedInquiry(null)} />
    </section>
  )
}
