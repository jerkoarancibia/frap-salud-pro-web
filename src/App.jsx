import { useMemo, useState } from 'react'
import AboutSection from './components/AboutSection'
import BenefitsStrip from './components/BenefitsStrip'
import CategoryCards from './components/CategoryCards'
import DeliverySection from './components/DeliverySection'
import FeaturedProducts from './components/FeaturedProducts'
import FloatingWhatsAppButton from './components/FloatingWhatsAppButton'
import Footer from './components/Footer'
import Header from './components/Header'
import Hero from './components/Hero'
import MissingProductSection from './components/MissingProductSection'
import PacksSection from './components/PacksSection'
import ProductGrid from './components/ProductGrid'
import QuickAccess from './components/QuickAccess'
import QuoteCartDrawer from './components/QuoteCartDrawer'
import QuoteForm from './components/QuoteForm'
import { QuoteCartProvider } from './context/QuoteCartContext'
import { products } from './data/products'

function App() {
  const [selectedCategory, setSelectedCategory] = useState('')
  const [searchTerm, setSearchTerm] = useState('')

  const filteredProducts = useMemo(() => {
    const normalizedSearch = searchTerm.trim().toLocaleLowerCase('es-CL')

    return products.filter((product) => {
      const matchesCategory = selectedCategory ? product.category === selectedCategory : true
      const matchesSearch = normalizedSearch
        ? product.name.toLocaleLowerCase('es-CL').includes(normalizedSearch)
        : true

      return matchesCategory && matchesSearch
    })
  }, [selectedCategory, searchTerm])

  const handleSelectCategory = (category) => {
    setSelectedCategory(category)
    document.getElementById('catalogo').scrollIntoView({ behavior: 'smooth' })
  }

  const clearFilters = () => {
    setSelectedCategory('')
    setSearchTerm('')
  }

  return (
    <QuoteCartProvider>
      <Header />
      <main>
        <Hero />
        <BenefitsStrip />
        <QuickAccess />
        <CategoryCards selectedCategory={selectedCategory} onSelectCategory={handleSelectCategory} />
        <FeaturedProducts />
        <PacksSection />
        <AboutSection />
        <ProductGrid
          products={filteredProducts}
          selectedCategory={selectedCategory}
          searchTerm={searchTerm}
          onSelectCategory={setSelectedCategory}
          onSearch={setSearchTerm}
          onClearFilters={clearFilters}
        />
        <MissingProductSection />
        <QuoteForm />
        <DeliverySection />
      </main>
      <Footer />
      <QuoteCartDrawer />
      <FloatingWhatsAppButton />
    </QuoteCartProvider>
  )
}

export default App
