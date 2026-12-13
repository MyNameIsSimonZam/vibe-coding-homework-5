import { Link, useParams } from 'react-router-dom'
import type { Product } from '../types'
import RequestState from '../components/RequestState'

interface ProductPageProps {
  products: Product[]
  loading: boolean
  error: boolean
  favoriteIds: number[]
  onToggleFavorite: (id: number) => void
}

export default function ProductPage({ products, loading, error, favoriteIds, onToggleFavorite }: ProductPageProps) {
  const { id } = useParams()
  const product = products.find((item) => String(item.id) === id)

  if (loading || error) {
    return <RequestState loading={loading} error={error} />
  }

  if (!product) {
    return (
      <section className="rounded-lg border border-slate-200 bg-white p-5">
        <h1 className="mb-3 text-2xl font-bold">Товар не найден</h1>
        <Link to="/" className="font-medium text-blue-700 underline">В каталог</Link>
      </section>
    )
  }

  const isFavorite = favoriteIds.includes(product.id)

  return (
    <section className="min-w-0 rounded-lg border border-slate-200 bg-white p-5">
      <Link to="/" className="text-sm font-medium text-blue-700 underline">В каталог</Link>
      <h1 className="mt-4 break-words text-2xl font-bold">{product.title}</h1>
      <p className="mt-3 break-words text-slate-600">Категория: {product.category}</p>
      <p className="mt-3 font-medium">Цена: {product.price}</p>
      <button
        type="button"
        onClick={() => onToggleFavorite(product.id)}
        aria-pressed={isFavorite}
        className="mt-5 rounded-md bg-blue-700 px-4 py-2 text-sm font-medium text-white hover:bg-blue-800"
      >
        {isFavorite ? 'Удалить из избранного' : 'В избранное'}
      </button>
    </section>
  )
}
