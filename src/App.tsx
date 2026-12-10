import { useCallback, useMemo, useState } from 'react'
import { CategoryChart } from './components/CategoryChart'
import { ConfirmDialog } from './components/ConfirmDialog'
import { Filters } from './components/Filters'
import { Header } from './components/Header'
import { MonthlyChart } from './components/MonthlyChart'
import { SummaryCards } from './components/SummaryCards'
import { TransactionForm } from './components/TransactionForm'
import { TransactionList } from './components/TransactionList'
import { useTheme } from './hooks/useTheme'
import { useTransactions } from './hooks/useTransactions'
import type { Filters as FiltersState, Transaction, TransactionInput } from './types'
import { formatCurrency } from './utils/format'
import {
  EMPTY_FILTERS,
  categoryBreakdown,
  filterTransactions,
  monthlySeries,
  sortByDateDesc,
  summarize,
} from './utils/transactions'

const PAGE_SIZE = 12

type FormState = { mode: 'closed' } | { mode: 'create' } | { mode: 'edit'; transaction: Transaction }

export default function App() {
  const { theme, toggle } = useTheme()
  const { transactions, add, update, remove, reset } = useTransactions()
  const [filters, setFilters] = useState<FiltersState>(EMPTY_FILTERS)
  const [form, setForm] = useState<FormState>({ mode: 'closed' })
  const [visible, setVisible] = useState(PAGE_SIZE)
  const [toDelete, setToDelete] = useState<Transaction | null>(null)

  const filtered = useMemo(() => sortByDateDesc(filterTransactions(transactions, filters)), [transactions, filters])
  const summary = useMemo(() => summarize(filtered), [filtered])
  const monthly = useMemo(() => monthlySeries(filtered), [filtered])
  const categories = useMemo(() => categoryBreakdown(filtered), [filtered])

  const changeFilters = useCallback((next: FiltersState) => {
    setFilters(next)
    setVisible(PAGE_SIZE)
  }, [])

  const closeForm = useCallback(() => setForm({ mode: 'closed' }), [])
  const closeConfirm = useCallback(() => setToDelete(null), [])

  const handleSubmit = (input: TransactionInput) => {
    if (form.mode === 'edit') update(form.transaction.id, input)
    else add(input)
    closeForm()
  }

  const confirmDelete = () => {
    if (toDelete) remove(toDelete.id)
    setToDelete(null)
  }

  return (
    <div className="app">
      <Header theme={theme} onToggleTheme={toggle} onNew={() => setForm({ mode: 'create' })} />
      <main>
        <SummaryCards summary={summary} />
        <div className="charts">
          <MonthlyChart data={monthly} />
          <CategoryChart data={categories} />
        </div>
        <section className="card" aria-labelledby="tx-title">
          <div className="section-head">
            <h2 id="tx-title">Transações</h2>
            <span className="count" aria-live="polite">
              {filtered.length} {filtered.length === 1 ? 'resultado' : 'resultados'}
            </span>
          </div>
          <Filters filters={filters} onChange={changeFilters} />
          <TransactionList items={filtered.slice(0, visible)} onEdit={(t) => setForm({ mode: 'edit', transaction: t })} onDelete={setToDelete} />
          {filtered.length > visible && (
            <div className="load-more">
              <button type="button" className="btn btn-ghost" onClick={() => setVisible((v) => v + PAGE_SIZE)}>
                Ver mais ({filtered.length - visible} restantes)
              </button>
            </div>
          )}
        </section>
      </main>
      <footer className="footer">
        <span>Dados fictícios armazenados apenas no seu navegador (localStorage).</span>
        <button type="button" className="link-btn" onClick={reset}>Restaurar dados de exemplo</button>
      </footer>

      {form.mode !== 'closed' && (
        <TransactionForm editing={form.mode === 'edit' ? form.transaction : null} onSubmit={handleSubmit} onCancel={closeForm} />
      )}
      {toDelete && (
        <ConfirmDialog
          message={`Deseja excluir "${toDelete.description}" no valor de ${formatCurrency(toDelete.amount)}?`}
          onConfirm={confirmDelete}
          onCancel={closeConfirm}
        />
      )}
    </div>
  )
}
