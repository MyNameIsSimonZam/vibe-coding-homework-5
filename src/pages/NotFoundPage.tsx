import { Link } from 'react-router-dom'

export default function NotFoundPage() {
  return (
    <section className="rounded-lg border border-slate-200 bg-white p-5">
      <p className="text-sm font-medium text-slate-500">404</p>
      <h1 className="mt-2 text-2xl font-bold">Маршрут не найден</h1>
      <p className="mt-3 text-slate-600">Такой страницы нет.</p>
      <Link to="/" className="mt-4 inline-block font-medium text-blue-700 underline">В каталог</Link>
    </section>
  )
}
