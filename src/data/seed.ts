import type { Transaction } from '../types'
import { toISODate } from '../utils/format'

/** PRNG determinístico (mulberry32) para gerar sempre os mesmos dados. */
export const createRandom = (seed: number) => () => {
  seed = (seed + 0x6d2b79f5) | 0
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed)
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296
}

interface Template {
  description: string
  category: string
  min: number
  max: number
}

const VARIABLE: Template[] = [
  { description: 'Supermercado Pão de Açúcar', category: 'Alimentação', min: 180, max: 520 },
  { description: 'Restaurante', category: 'Alimentação', min: 45, max: 160 },
  { description: 'iFood', category: 'Alimentação', min: 28, max: 90 },
  { description: 'Padaria', category: 'Alimentação', min: 12, max: 45 },
  { description: 'Uber', category: 'Transporte', min: 14, max: 58 },
  { description: 'Combustível', category: 'Transporte', min: 150, max: 280 },
  { description: 'Cinema', category: 'Lazer', min: 40, max: 110 },
  { description: 'Show / Ingressos', category: 'Lazer', min: 120, max: 380 },
  { description: 'Farmácia', category: 'Saúde', min: 25, max: 190 },
  { description: 'Consulta médica', category: 'Saúde', min: 200, max: 350 },
  { description: 'Curso online', category: 'Educação', min: 49, max: 199 },
  { description: 'Compra Mercado Livre', category: 'Compras', min: 60, max: 420 },
  { description: 'Loja de roupas', category: 'Compras', min: 90, max: 380 },
]

const FIXED: Template[] = [
  { description: 'Aluguel', category: 'Moradia', min: 2200, max: 2200 },
  { description: 'Condomínio', category: 'Moradia', min: 480, max: 480 },
  { description: 'Conta de luz', category: 'Moradia', min: 140, max: 260 },
  { description: 'Internet', category: 'Moradia', min: 119.9, max: 119.9 },
  { description: 'Netflix', category: 'Assinaturas', min: 55.9, max: 55.9 },
  { description: 'Spotify', category: 'Assinaturas', min: 23.9, max: 23.9 },
  { description: 'Academia', category: 'Saúde', min: 109.9, max: 109.9 },
]

const FIXED_DAYS = [5, 10, 12, 15, 18, 20, 22]
const price = (v: number) => Math.round(v * 100) / 100

/**
 * Gera ~6 meses de transações realistas em BRL, terminando no mês de `reference`.
 * Os dados são determinísticos para uma mesma data de referência.
 */
export const generateSeed = (reference: Date = new Date(), months = 6): Transaction[] => {
  const rand = createRandom(reference.getFullYear() * 12 + reference.getMonth() + 2026)
  const items: Transaction[] = []
  let counter = 0
  const add = (
    year: number,
    month: number,
    day: number,
    t: Omit<Transaction, 'id' | 'date'>,
  ) => {
    const date = new Date(year, month, day)
    if (date > reference) return
    counter += 1
    items.push({ ...t, id: `seed-${String(counter).padStart(4, '0')}`, date: toISODate(date) })
  }

  for (let i = months - 1; i >= 0; i--) {
    const base = new Date(reference.getFullYear(), reference.getMonth() - i, 1)
    const y = base.getFullYear()
    const m = base.getMonth()
    const daysInMonth = new Date(y, m + 1, 0).getDate()

    add(y, m, 5, { description: 'Salário - Empresa', amount: 8500, type: 'income', category: 'Salário' })
    if (rand() > 0.35) {
      add(y, m, 8 + Math.floor(rand() * 15), {
        description: 'Projeto freelance',
        amount: price(900 + rand() * 2600),
        type: 'income',
        category: 'Freelance',
      })
    }
    add(y, m, 28 > daysInMonth ? daysInMonth : 28, {
      description: 'Rendimentos CDB',
      amount: price(180 + rand() * 120),
      type: 'income',
      category: 'Investimentos',
    })

    FIXED.forEach((t, idx) => {
      add(y, m, FIXED_DAYS[idx], {
        description: t.description,
        amount: price(t.min + rand() * (t.max - t.min)),
        type: 'expense',
        category: t.category,
      })
    })

    const count = 14 + Math.floor(rand() * 6)
    for (let k = 0; k < count; k++) {
      const t = VARIABLE[Math.floor(rand() * VARIABLE.length)]
      add(y, m, 1 + Math.floor(rand() * daysInMonth), {
        description: t.description,
        amount: price(t.min + rand() * (t.max - t.min)),
        type: 'expense',
        category: t.category,
      })
    }
  }
  return items
}
