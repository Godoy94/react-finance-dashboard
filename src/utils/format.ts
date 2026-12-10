const currency = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' })
const compactCurrency = new Intl.NumberFormat('pt-BR', {
  style: 'currency',
  currency: 'BRL',
  notation: 'compact',
  maximumFractionDigits: 1,
})
const dateFormat = new Intl.DateTimeFormat('pt-BR', { dateStyle: 'short', timeZone: 'UTC' })
const monthFormat = new Intl.DateTimeFormat('pt-BR', {
  month: 'short',
  year: '2-digit',
  timeZone: 'UTC',
})

export const formatCurrency = (value: number) => currency.format(value)
export const formatCompactCurrency = (value: number) => compactCurrency.format(value)

/** Converte "YYYY-MM-DD" para Date em UTC (evita deslocamento de fuso). */
export const parseISODate = (iso: string) => {
  const [y, m, d] = iso.split('-').map(Number)
  return new Date(Date.UTC(y, m - 1, d))
}

export const formatDate = (iso: string) => dateFormat.format(parseISODate(iso))

/** "2026-03" -> "mar. de 26" (formato do Intl pt-BR). */
export const formatMonth = (key: string) =>
  monthFormat.format(parseISODate(`${key}-01`)).replace(' de ', '/').replace('.', '')

export const toISODate = (date: Date) => {
  const y = date.getFullYear()
  const m = String(date.getMonth() + 1).padStart(2, '0')
  const d = String(date.getDate()).padStart(2, '0')
  return `${y}-${m}-${d}`
}

/** Converte texto digitado ("1.234,56" ou "1234.56") em número. */
export const parseAmount = (raw: string) => {
  const text = raw.trim().replace(/[^\d,.-]/g, '')
  if (!text) return NaN
  const normalized = text.includes(',') ? text.replace(/\./g, '').replace(',', '.') : text
  return Number(normalized)
}
