import { CATEGORIES } from '../data/categories'
import type { Filters as FiltersState } from '../types'
import { EMPTY_FILTERS } from '../utils/transactions'

interface Props {
  filters: FiltersState
  onChange: (filters: FiltersState) => void
}

export function Filters({ filters, onChange }: Props) {
  const set = <K extends keyof FiltersState>(key: K, value: FiltersState[K]) =>
    onChange({ ...filters, [key]: value })
  const active = JSON.stringify(filters) !== JSON.stringify(EMPTY_FILTERS)

  return (
    <form className="filters" role="search" aria-label="Filtros de transações" onSubmit={(e) => e.preventDefault()}>
      <label className="field field-search">
        <span>Buscar</span>
        <input type="search" placeholder="Descrição ou categoria..." value={filters.search} onChange={(e) => set('search', e.target.value)} />
      </label>
      <label className="field">
        <span>Tipo</span>
        <select value={filters.type} onChange={(e) => set('type', e.target.value as FiltersState['type'])}>
          <option value="all">Todos</option>
          <option value="income">Receitas</option>
          <option value="expense">Despesas</option>
        </select>
      </label>
      <label className="field">
        <span>Categoria</span>
        <select value={filters.category} onChange={(e) => set('category', e.target.value)}>
          <option value="all">Todas</option>
          {CATEGORIES.map((c) => (
            <option key={c.name} value={c.name}>{c.name}</option>
          ))}
        </select>
      </label>
      <label className="field">
        <span>De</span>
        <input type="date" value={filters.dateFrom} max={filters.dateTo || undefined} onChange={(e) => set('dateFrom', e.target.value)} />
      </label>
      <label className="field">
        <span>Até</span>
        <input type="date" value={filters.dateTo} min={filters.dateFrom || undefined} onChange={(e) => set('dateTo', e.target.value)} />
      </label>
      <button type="button" className="btn btn-ghost" disabled={!active} onClick={() => onChange(EMPTY_FILTERS)}>
        Limpar filtros
      </button>
    </form>
  )
}
