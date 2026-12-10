import type { TransactionType } from '../types'

export interface CategoryMeta {
  name: string
  type: TransactionType
  color: string
}

export const CATEGORIES: CategoryMeta[] = [
  { name: 'Salário', type: 'income', color: '#22c55e' },
  { name: 'Freelance', type: 'income', color: '#14b8a6' },
  { name: 'Investimentos', type: 'income', color: '#0ea5e9' },
  { name: 'Moradia', type: 'expense', color: '#6366f1' },
  { name: 'Alimentação', type: 'expense', color: '#f97316' },
  { name: 'Transporte', type: 'expense', color: '#eab308' },
  { name: 'Lazer', type: 'expense', color: '#ec4899' },
  { name: 'Saúde', type: 'expense', color: '#ef4444' },
  { name: 'Educação', type: 'expense', color: '#8b5cf6' },
  { name: 'Assinaturas', type: 'expense', color: '#06b6d4' },
  { name: 'Compras', type: 'expense', color: '#a855f7' },
]

export const categoriesByType = (type: TransactionType) =>
  CATEGORIES.filter((c) => c.type === type)

export const categoryColor = (name: string) =>
  CATEGORIES.find((c) => c.name === name)?.color ?? '#94a3b8'
