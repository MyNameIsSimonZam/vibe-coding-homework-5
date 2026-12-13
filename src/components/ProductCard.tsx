import { Link } from 'react-router-dom'
import type { Product } from '../types'

interface ProductCardProps {
  product: Product
  isFavorite: boolean
  onToggleFavorite: (id: number) => void
}

export default function ProductCard({ product, isFavorite, onToggleFavorite }: ProductCardProps) {
  return (
    <article className="flex min-w-0 flex-col gap-3 rounded-lg border border-slate-200 bg-white p-4">
      <h2 className="break-words text-lg font-semibold text-slate-900">
        <Link to={`/products/${product.id}`} className="text-blue-700 hover:underline">{product.title}</Link>
      </h2>
      <p className="break-words text-sm text-slate-600">Категория: {product.category}</p>
      <p className="text-base font-medium text-slate-900">Цена: {product.price}</p>
      <button
        type="button"
        onClick={() => onToggleFavorite(product.id)}
        aria-pressed={isFavorite}
        className={isFavorite ? 'mt-auto rounded-md border border-blue-300 bg-blue-50 px-3 py-2 text-sm font-medium text-blue-800 hover:bg-blue-100' : 'mt-auto rounded-md border border-slate-300 px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50'}
      >
        {isFavorite ? 'Удалить из избранного' : 'В избранное'}
      </button>
    </article>
  )
}
