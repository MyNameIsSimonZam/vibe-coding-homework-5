import { useEffect, useState } from 'react'
import type { Product, ProductsResponse } from './types'
import { Route, Routes } from 'react-router-dom'
import Navigation from './components/Navigation'
import CatalogPage from './pages/CatalogPage'
import FavoritesPage from './pages/FavoritesPage'
import ProductPage from './pages/ProductPage'
import NotFoundPage from './pages/NotFoundPage'

const productsUrl = 'https://dummyjson.com/products?limit=30'

export default function App() {
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(false)
  const [favoriteIds, setFavoriteIds] = useState<number[]>([])

  useEffect(() => {
    let active = true
    const controller = new AbortController()

    async function loadProducts() {
      try {
        const response = await fetch(productsUrl, { signal: controller.signal })
        if (!response.ok) {
          throw new Error('HTTP error')
        }
        const data: ProductsResponse = await response.json()
        if (active) {
          setProducts(data.products)
        }
      } catch {
        if (active) {
          setError(true)
        }
      } finally {
        if (active) {
          setLoading(false)
        }
      }
    }

    loadProducts()

    return () => {
      active = false
      controller.abort()
    }
  }, [])

  function toggleFavorite(id: number) {
    setFavoriteIds((previous) => previous.includes(id)
      ? previous.filter((favoriteId) => favoriteId !== id)
      : [...previous, id])
  }

  const pageProps = { products, loading, error, favoriteIds, onToggleFavorite: toggleFavorite }

  return (
    <>
      <Navigation favoriteCount={favoriteIds.length} />
      <main className="mx-auto min-w-0 max-w-6xl px-4 py-6 sm:px-6">
        <Routes>
          <Route path="/" element={<CatalogPage {...pageProps} />} />
          <Route path="/favorites" element={<FavoritesPage {...pageProps} />} />
          <Route path="/products/:id" element={<ProductPage {...pageProps} />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
    </>
  )
}
