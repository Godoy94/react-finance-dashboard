import { describe, expect, it } from 'vitest'
import { formatCurrency, formatDate, formatMonth, parseAmount, toISODate } from '../format'

const nbsp = (s: string) => s.replace(/\s/g, ' ')

describe('format', () => {
  it('formata valores em BRL no padrão pt-BR', () => {
    expect(nbsp(formatCurrency(1234.5))).toBe('R$ 1.234,50')
    expect(nbsp(formatCurrency(-89.9))).toBe('-R$ 89,90')
  })

  it('formata datas ISO sem deslocamento de fuso', () => {
    expect(formatDate('2026-03-01')).toBe('01/03/2026')
    expect(formatDate('2026-12-31')).toBe('31/12/2026')
  })

  it('formata o mês abreviado', () => {
    expect(formatMonth('2026-03')).toMatch(/^mar\/26$/)
  })

  it('converte Date em ISO local', () => {
    expect(toISODate(new Date(2026, 0, 5))).toBe('2026-01-05')
  })

  it('interpreta valores digitados', () => {
    expect(parseAmount('1.234,56')).toBe(1234.56)
    expect(parseAmount('89,9')).toBe(89.9)
    expect(parseAmount('1234.56')).toBe(1234.56)
    expect(parseAmount('R$ 10')).toBe(10)
    expect(parseAmount('')).toBeNaN()
    expect(parseAmount('abc')).toBeNaN()
  })
})
