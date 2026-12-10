import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from 'recharts'
import type { CategoryPoint } from '../types'
import { formatCurrency } from '../utils/format'

export function CategoryChart({ data }: { data: CategoryPoint[] }) {
  const total = data.reduce((sum, d) => sum + d.value, 0)
  return (
    <section className="card chart-card" aria-labelledby="category-title">
      <h2 id="category-title">Despesas por categoria</h2>
      {data.length === 0 ? (
        <p className="empty">Sem despesas no período.</p>
      ) : (
        <div className="category-body">
          <div className="chart chart-pie" role="img" aria-label="Gráfico de rosca com despesas por categoria">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={data} dataKey="value" nameKey="category" innerRadius="58%" outerRadius="90%" paddingAngle={2} stroke="none">
                  {data.map((d) => (
                    <Cell key={d.category} fill={d.color} />
                  ))}
                </Pie>
                <Tooltip
                  formatter={(v) => formatCurrency(Number(v))}
                  contentStyle={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 8, color: 'var(--text)' }}
                  itemStyle={{ color: 'var(--text)' }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <ul className="legend">
            {data.map((d) => (
              <li key={d.category}>
                <span className="dot" style={{ background: d.color }} aria-hidden="true" />
                <span className="legend-name">{d.category}</span>
                <span className="legend-pct">{((d.value / total) * 100).toFixed(0)}%</span>
                <span className="legend-value">{formatCurrency(d.value)}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </section>
  )
}
