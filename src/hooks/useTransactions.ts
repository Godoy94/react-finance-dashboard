import { useCallback, useMemo } from 'react'
import { generateSeed } from '../data/seed'
import type { Transaction, TransactionInput } from '../types'
import { newId } from '../utils/transactions'
import { useLocalStorage } from './useLocalStorage'

export const TRANSACTIONS_KEY = 'fin-transactions'

export const isTransactionList = (v: unknown): v is Transaction[] =>
  Array.isArray(v) &&
  v.every(
    (t) =>
      t &&
      typeof t.id === 'string' &&
      typeof t.description === 'string' &&
      typeof t.amount === 'number' &&
      (t.type === 'income' || t.type === 'expense') &&
      typeof t.category === 'string' &&
      typeof t.date === 'string',
  )

const seed = () => generateSeed()

export function useTransactions() {
  const [transactions, setTransactions, reset] = useLocalStorage<Transaction[]>(
    TRANSACTIONS_KEY,
    seed,
    isTransactionList,
  )

  const add = useCallback(
    (input: TransactionInput) => setTransactions((prev) => [{ ...input, id: newId() }, ...prev]),
    [setTransactions],
  )
  const update = useCallback(
    (id: string, input: TransactionInput) =>
      setTransactions((prev) => prev.map((t) => (t.id === id ? { ...input, id } : t))),
    [setTransactions],
  )
  const remove = useCallback(
    (id: string) => setTransactions((prev) => prev.filter((t) => t.id !== id)),
    [setTransactions],
  )

  return useMemo(
    () => ({ transactions, add, update, remove, reset }),
    [transactions, add, update, remove, reset],
  )
}
