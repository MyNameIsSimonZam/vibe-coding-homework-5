import { useState } from 'react'
import type { FormEvent } from 'react'

interface SearchFormProps {
  onSearch: (query: string) => void
}

export default function SearchForm({ onSearch }: SearchFormProps) {
  const [query, setQuery] = useState('')
  const [error, setError] = useState('')

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const value = query.trim()

    if (value.length === 0) {
      setError('Введите название товара')
      return
    }

    if (value.length === 1) {
      setError('Введите минимум 2 символа')
      return
    }

    setError('')
    onSearch(value)
  }

  function handleReset() {
    setQuery('')
    setError('')
    onSearch('')
  }

  return (
    <form onSubmit={handleSubmit} className="min-w-0 rounded-lg border border-slate-200 bg-white p-4">
      <label htmlFor="search" className="mb-2 block text-sm font-medium text-slate-700">
        Название товара
      </label>
      <div className="flex min-w-0 flex-col gap-2 sm:flex-row sm:items-start">
        <div className="min-w-0 flex-1">
          <input
            id="search"
            type="text"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Поиск по названию"
            aria-invalid={Boolean(error)}
            aria-describedby={error ? 'search-error' : undefined}
            className="w-full min-w-0 rounded-md border border-slate-300 px-3 py-2 text-base outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
          />
          {error && <p id="search-error" role="alert" className="mt-2 text-sm text-red-700">{error}</p>}
        </div>
        <button type="submit" className="rounded-md bg-blue-700 px-4 py-2 font-medium text-white hover:bg-blue-800">Найти</button>
        <button type="button" onClick={handleReset} className="rounded-md border border-slate-300 px-4 py-2 text-slate-700 hover:bg-slate-50">Сбросить</button>
      </div>
    </form>
  )
}
