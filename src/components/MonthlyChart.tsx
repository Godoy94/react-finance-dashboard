import { Bar, BarChart, CartesianGrid, Legend, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import type { MonthlyPoint } from '../types'
import { formatCompactCurrency, formatCurrency } from '../utils/format'

export function MonthlyChart({ data }: { data: MonthlyPoint[] }) {
  return (
    <section className="card chart-card" aria-labelledby="monthly-title">
      <h2 id="monthly-title">Receitas x Despesas por mês</h2>
      {data.length === 0 ? (
        <p className="empty">Sem dados para exibir.</p>
      ) : (
        <div className="chart" role="img" aria-label="Gráfico de barras com receitas e despesas mensais">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
              <XAxis dataKey="label" stroke="var(--muted)" tickLine={false} interval={0} tick={{ fontSize: 12 }} />
              <YAxis stroke="var(--muted)" tickLine={false} axisLine={false} tickFormatter={formatCompactCurrency} width={78} tick={{ fontSize: 12 }} />
              <Tooltip
                formatter={(v) => formatCurrency(Number(v))}
                contentStyle={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 8, color: 'var(--text)' }}
                cursor={{ fill: 'var(--hover)' }}
              />
              <Legend />
              <Bar dataKey="income" name="Receitas" fill="#22c55e" radius={[4, 4, 0, 0]} />
              <Bar dataKey="expenses" name="Despesas" fill="#ef4444" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      )}
    </section>
  )
}
