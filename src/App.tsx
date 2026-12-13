import { useEffect, useState } from 'react'
import type { Product, ProductsResponse } from './types'
import SearchForm from './components/SearchForm'
import ProductList from './components/ProductList'
import RequestState from './components/RequestState'

const productsUrl = 'https://dummyjson.com/products?limit=30'

export default function App() {
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(false)
  const [query, setQuery] = useState('')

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

  const visibleProducts = products.filter((product) => product.title.toLowerCase().includes(query.toLowerCase()))

  return (
    <main className="mx-auto min-w-0 max-w-6xl px-4 py-6 sm:px-6">
      <h1 className="mb-4 text-2xl font-bold text-slate-900">Каталог товаров</h1>
      <SearchForm onSearch={setQuery} />
      <section className="mt-6 min-w-0">
        {loading || error ? <RequestState loading={loading} error={error} /> : visibleProducts.length === 0 ? (
          <p role="status" className="rounded-lg border border-slate-200 bg-white p-4 text-slate-700">Ничего не найдено</p>
        ) : <ProductList products={visibleProducts} />}
      </section>
    </main>
  )
}
