export type TransactionType = 'income' | 'expense'

export interface Transaction {
  id: string
  description: string
  /** Sempre positivo; o sinal é dado pelo `type`. */
  amount: number
  type: TransactionType
  category: string
  /** Data no formato ISO (YYYY-MM-DD). */
  date: string
}

export type TransactionInput = Omit<Transaction, 'id'>

export interface Filters {
  search: string
  type: TransactionType | 'all'
  category: string | 'all'
  dateFrom: string
  dateTo: string
}

export interface Summary {
  income: number
  expenses: number
  balance: number
}

export interface MonthlyPoint {
  key: string
  label: string
  income: number
  expenses: number
}

export interface CategoryPoint {
  category: string
  value: number
  color: string
}

export type Theme = 'light' | 'dark'
