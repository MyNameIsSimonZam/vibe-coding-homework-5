interface RequestStateProps {
  loading: boolean
  error: boolean
}

export default function RequestState({ loading, error }: RequestStateProps) {
  if (loading) {
    return <p role="status" className="rounded-lg border border-slate-200 bg-white p-4 text-slate-700">Загрузка товаров...</p>
  }

  if (error) {
    return <p role="alert" className="rounded-lg border border-red-200 bg-red-50 p-4 text-red-800">Не удалось загрузить товары</p>
  }

  return null
}
