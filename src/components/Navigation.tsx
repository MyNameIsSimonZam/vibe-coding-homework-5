import { NavLink } from 'react-router-dom'

interface NavigationProps {
  favoriteCount: number
}

export default function Navigation({ favoriteCount }: NavigationProps) {
  return (
    <header className="border-b border-slate-200 bg-white">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-4 sm:px-6">
        <span className="font-bold text-slate-900">Каталог товаров</span>
        <nav aria-label="Основная навигация" className="flex min-w-0 flex-wrap gap-2">
          <NavLink end to="/" className={({ isActive }) => isActive ? 'rounded-md bg-blue-700 px-3 py-2 text-sm font-medium text-white' : 'rounded-md px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100'}>
            Каталог
          </NavLink>
          <NavLink to="/favorites" className={({ isActive }) => isActive ? 'rounded-md bg-blue-700 px-3 py-2 text-sm font-medium text-white' : 'rounded-md px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100'}>
            Избранное ({favoriteCount})
          </NavLink>
        </nav>
      </div>
    </header>
  )
}
