import type { Summary } from '../types'
import { formatCurrency } from '../utils/format'

export function SummaryCards({ summary }: { summary: Summary }) {
  const cards = [
    { id: 'balance', label: 'Saldo', value: summary.balance, icon: '💰', tone: summary.balance >= 0 ? 'positive' : 'negative' },
    { id: 'income', label: 'Receitas', value: summary.income, icon: '⬆️', tone: 'positive' },
    { id: 'expenses', label: 'Despesas', value: summary.expenses, icon: '⬇️', tone: 'negative' },
  ]
  return (
    <section className="cards" aria-label="Resumo financeiro">
      {cards.map((c) => (
        <article key={c.id} className={`card summary-card ${c.tone}`} data-testid={`card-${c.id}`}>
          <span className="summary-icon" aria-hidden="true">{c.icon}</span>
          <div>
            <h2 className="card-label">{c.label}</h2>
            <p className="summary-value">{formatCurrency(c.value)}</p>
          </div>
        </article>
      ))}
    </section>
  )
}
