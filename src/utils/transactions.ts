import { categoryColor } from '../data/categories'
import type { CategoryPoint, Filters, MonthlyPoint, Summary, Transaction } from '../types'
import { formatMonth } from './format'

export const EMPTY_FILTERS: Filters = {
  search: '',
  type: 'all',
  category: 'all',
  dateFrom: '',
  dateTo: '',
}

const normalize = (text: string) =>
  text.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()

export const filterTransactions = (items: Transaction[], f: Filters) => {
  const term = normalize(f.search.trim())
  return items.filter((t) => {
    if (f.type !== 'all' && t.type !== f.type) return false
    if (f.category !== 'all' && t.category !== f.category) return false
    if (f.dateFrom && t.date < f.dateFrom) return false
    if (f.dateTo && t.date > f.dateTo) return false
    if (term && !normalize(`${t.description} ${t.category}`).includes(term)) return false
    return true
  })
}

export const sortByDateDesc = (items: Transaction[]) =>
  [...items].sort((a, b) => b.date.localeCompare(a.date) || b.id.localeCompare(a.id))

const round = (n: number) => Math.round(n * 100) / 100

export const summarize = (items: Transaction[]): Summary => {
  let income = 0
  let expenses = 0
  for (const t of items) {
    if (t.type === 'income') income += t.amount
    else expenses += t.amount
  }
  return { income: round(income), expenses: round(expenses), balance: round(income - expenses) }
}

export const monthlySeries = (items: Transaction[]): MonthlyPoint[] => {
  const map = new Map<string, MonthlyPoint>()
  for (const t of items) {
    const key = t.date.slice(0, 7)
    const point = map.get(key) ?? { key, label: formatMonth(key), income: 0, expenses: 0 }
    if (t.type === 'income') point.income = round(point.income + t.amount)
    else point.expenses = round(point.expenses + t.amount)
    map.set(key, point)
  }
  return [...map.values()].sort((a, b) => a.key.localeCompare(b.key))
}

export const categoryBreakdown = (items: Transaction[]): CategoryPoint[] => {
  const map = new Map<string, number>()
  for (const t of items) {
    if (t.type !== 'expense') continue
    map.set(t.category, round((map.get(t.category) ?? 0) + t.amount))
  }
  return [...map.entries()]
    .map(([category, value]) => ({ category, value, color: categoryColor(category) }))
    .sort((a, b) => b.value - a.value)
}

export const newId = () =>
  typeof crypto !== 'undefined' && 'randomUUID' in crypto
    ? crypto.randomUUID()
    : `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`
