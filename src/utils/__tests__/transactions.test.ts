import { describe, expect, it } from 'vitest'
import type { Transaction } from '../../types'
import {
  EMPTY_FILTERS,
  categoryBreakdown,
  filterTransactions,
  monthlySeries,
  sortByDateDesc,
  summarize,
} from '../transactions'

const tx = (over: Partial<Transaction>): Transaction => ({
  id: 'x',
  description: 'Teste',
  amount: 100,
  type: 'expense',
  category: 'Lazer',
  date: '2026-01-10',
  ...over,
})

const data: Transaction[] = [
  tx({ id: '1', description: 'Salário', amount: 5000, type: 'income', category: 'Salário', date: '2026-01-05' }),
  tx({ id: '2', description: 'Supermercado', amount: 300.1, category: 'Alimentação', date: '2026-01-12' }),
  tx({ id: '3', description: 'Padaria', amount: 20.2, category: 'Alimentação', date: '2026-02-03' }),
  tx({ id: '4', description: 'Aluguel', amount: 1500, category: 'Moradia', date: '2026-02-05' }),
  tx({ id: '5', description: 'Salário', amount: 5000, type: 'income', category: 'Salário', date: '2026-02-05' }),
]

describe('summarize', () => {
  it('calcula receitas, despesas e saldo sem erro de ponto flutuante', () => {
    expect(summarize(data)).toEqual({ income: 10000, expenses: 1820.3, balance: 8179.7 })
  })
  it('retorna zeros para lista vazia', () => {
    expect(summarize([])).toEqual({ income: 0, expenses: 0, balance: 0 })
  })
})

describe('filterTransactions', () => {
  it('sem filtros retorna tudo', () => {
    expect(filterTransactions(data, EMPTY_FILTERS)).toHaveLength(5)
  })
  it('filtra por tipo e categoria', () => {
    expect(filterTransactions(data, { ...EMPTY_FILTERS, type: 'income' })).toHaveLength(2)
    expect(filterTransactions(data, { ...EMPTY_FILTERS, category: 'Alimentação' })).toHaveLength(2)
  })
  it('filtra por intervalo de datas inclusivo', () => {
    const r = filterTransactions(data, { ...EMPTY_FILTERS, dateFrom: '2026-01-12', dateTo: '2026-02-03' })
    expect(r.map((t) => t.id)).toEqual(['2', '3'])
  })
  it('busca ignorando acentos e maiúsculas', () => {
    expect(filterTransactions(data, { ...EMPTY_FILTERS, search: 'salario' })).toHaveLength(2)
    expect(filterTransactions(data, { ...EMPTY_FILTERS, search: 'ALIMENTACAO' })).toHaveLength(2)
  })
  it('combina filtros', () => {
    const r = filterTransactions(data, { ...EMPTY_FILTERS, type: 'expense', search: 'pad' })
    expect(r.map((t) => t.id)).toEqual(['3'])
  })
})

describe('séries', () => {
  it('agrupa por mês em ordem cronológica', () => {
    const m = monthlySeries(data)
    expect(m.map((p) => p.key)).toEqual(['2026-01', '2026-02'])
    expect(m[0]).toMatchObject({ income: 5000, expenses: 300.1 })
    expect(m[1]).toMatchObject({ income: 5000, expenses: 1520.2 })
  })
  it('agrupa despesas por categoria ordenadas por valor', () => {
    const c = categoryBreakdown(data)
    expect(c.map((p) => p.category)).toEqual(['Moradia', 'Alimentação'])
    expect(c[1].value).toBe(320.3)
  })
  it('ordena por data decrescente', () => {
    expect(sortByDateDesc(data).map((t) => t.id)).toEqual(['5', '4', '3', '2', '1'])
  })
})
