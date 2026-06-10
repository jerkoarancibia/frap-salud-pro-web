import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { getMaxQuantity } from '../utils/inventory'

const STORAGE_KEY = 'frap-salud-pro-quote-cart'
const QuoteCartContext = createContext(null)

const getReferencePrice = (product) => {
  const value = product?.suggestedPrice ?? product?.referencePrice ?? product?.reference_price ?? product?.price
  return Number.isInteger(value) ? value : null
}

const readStoredCart = () => {
  if (typeof window === 'undefined') return []

  try {
    const stored = window.localStorage.getItem(STORAGE_KEY)
    return stored ? JSON.parse(stored) : []
  } catch {
    return []
  }
}

const normalizeCartItem = (product, quantity) => ({
  id: product.id,
  name: product.name,
  category: product.category,
  saleUnit: product.saleUnit,
  packageDescription: product.packageDescription,
  suggestedPrice: getReferencePrice(product),
  stockQuantity: product.stockQuantity,
  lowStockThreshold: product.lowStockThreshold,
  unitsPerPackage: product.unitsPerPackage,
  equivalentUnitLabel: product.equivalentUnitLabel,
  quantity,
})

export function QuoteCartProvider({ children }) {
  const [items, setItems] = useState(readStoredCart)
  const [isOpen, setIsOpen] = useState(false)

  useEffect(() => {
    if (typeof window !== 'undefined') {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items))
    }
  }, [items])

  const addItem = (product, quantity = 1) => {
    if (!product?.id) return

    const maxQuantity = getMaxQuantity(product)
    const safeQuantity = Math.min(Math.max(Number(quantity) || 1, 1), maxQuantity)

    setItems((current) => {
      const existing = current.find((item) => item.id === product.id)

      if (existing) {
        return current.map((item) =>
          item.id === product.id
            ? {
                ...item,
                ...normalizeCartItem(product, Math.min(item.quantity + safeQuantity, maxQuantity)),
              }
            : item,
        )
      }

      return [...current, normalizeCartItem(product, safeQuantity)]
    })
    setIsOpen(true)
  }

  const updateQuantity = (id, quantity) => {
    setItems((current) =>
      current.map((item) => {
        if (item.id !== id) return item
        const maxQuantity = getMaxQuantity(item)
        const nextQuantity = Math.min(Math.max(Number(quantity) || 1, 1), maxQuantity)
        return { ...item, quantity: nextQuantity }
      }),
    )
  }

  const removeItem = (id) => {
    setItems((current) => current.filter((item) => item.id !== id))
  }

  const clearCart = () => setItems([])

  const totals = useMemo(() => {
    const itemCount = items.reduce((sum, item) => sum + item.quantity, 0)
    const referenceTotal = items.reduce(
      (sum, item) => sum + (Number.isInteger(item.suggestedPrice) ? item.suggestedPrice * item.quantity : 0),
      0,
    )

    return { itemCount, referenceTotal }
  }, [items])

  const value = {
    items,
    ...totals,
    isOpen,
    addItem,
    updateQuantity,
    removeItem,
    clearCart,
    openCart: () => setIsOpen(true),
    closeCart: () => setIsOpen(false),
  }

  return <QuoteCartContext.Provider value={value}>{children}</QuoteCartContext.Provider>
}

export const useQuoteCart = () => {
  const context = useContext(QuoteCartContext)
  if (!context) throw new Error('useQuoteCart debe usarse dentro de QuoteCartProvider')
  return context
}
