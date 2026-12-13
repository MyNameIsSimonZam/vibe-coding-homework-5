import type { Product } from '../types'
import ProductList from '../components/ProductList'
import RequestState from '../components/RequestState'

interface FavoritesPageProps {
  products: Product[]
  loading: boolean
  error: boolean
  favoriteIds: number[]
  onToggleFavorite: (id: number) => void
}

export default function FavoritesPage({ products, loading, error, favoriteIds, onToggleFavorite }: FavoritesPageProps) {
  const favorites = products.filter((product) => favoriteIds.includes(product.id))

  return (
    <>
      <h1 className="mb-4 text-2xl font-bold text-slate-900">Избранное</h1>
      {loading || error ? <RequestState loading={loading} error={error} /> : favorites.length === 0 ? (
        <p role="status" className="rounded-lg border border-slate-200 bg-white p-4 text-slate-700">В избранном пока ничего нет</p>
      ) : <ProductList products={favorites} favoriteIds={favoriteIds} onToggleFavorite={onToggleFavorite} />}
    </>
  )
}
