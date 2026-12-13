import { useState } from 'react'
import type { Product } from '../types'
import SearchForm from '../components/SearchForm'
import ProductList from '../components/ProductList'
import RequestState from '../components/RequestState'

interface CatalogPageProps {
  products: Product[]
  loading: boolean
  error: boolean
  favoriteIds: number[]
  onToggleFavorite: (id: number) => void
}

export default function CatalogPage({ products, loading, error, favoriteIds, onToggleFavorite }: CatalogPageProps) {
  const [query, setQuery] = useState('')
  const visibleProducts = products.filter((product) => product.title.toLowerCase().includes(query.toLowerCase()))

  return (
    <>
      <h1 className="mb-4 text-2xl font-bold text-slate-900">Каталог товаров</h1>
      <SearchForm onSearch={setQuery} />
      <section aria-label="Результаты поиска" className="mt-6 min-w-0">
        {loading || error ? <RequestState loading={loading} error={error} /> : visibleProducts.length === 0 ? (
          <p role="status" className="rounded-lg border border-slate-200 bg-white p-4 text-slate-700">Ничего не найдено</p>
        ) : (
          <ProductList products={visibleProducts} favoriteIds={favoriteIds} onToggleFavorite={onToggleFavorite} />
        )}
      </section>
    </>
  )
}
