import { describe, expect, it } from 'vitest'
import { generateSeed } from './seed'
import { monthlySeries } from '../utils/transactions'

describe('generateSeed', () => {
  const ref = new Date(2026, 11, 10)

  it('é determinístico', () => {
    expect(generateSeed(ref)).toEqual(generateSeed(ref))
  })
  it('cobre 6 meses, sem datas futuras e com valores positivos', () => {
    const items = generateSeed(ref)
    expect(monthlySeries(items)).toHaveLength(6)
    expect(items.every((t) => t.amount > 0 && t.date <= '2026-12-10')).toBe(true)
    expect(new Set(items.map((t) => t.id)).size).toBe(items.length)
  })
  it('contém receitas e despesas', () => {
    const items = generateSeed(ref)
    expect(items.some((t) => t.type === 'income')).toBe(true)
    expect(items.some((t) => t.type === 'expense')).toBe(true)
  })
})
