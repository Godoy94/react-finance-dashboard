import { useEffect, useRef, useState, type FormEvent } from 'react'
import { categoriesByType } from '../data/categories'
import type { Transaction, TransactionInput, TransactionType } from '../types'
import { parseAmount, toISODate } from '../utils/format'

interface Props {
  /** Transação em edição; `null` para criar uma nova. */
  editing: Transaction | null
  onSubmit: (input: TransactionInput) => void
  onCancel: () => void
}

interface Errors {
  description?: string
  amount?: string
  date?: string
}

export function TransactionForm({ editing, onSubmit, onCancel }: Props) {
  const [type, setType] = useState<TransactionType>(editing?.type ?? 'expense')
  const [description, setDescription] = useState(editing?.description ?? '')
  const [amount, setAmount] = useState(editing ? String(editing.amount).replace('.', ',') : '')
  const [category, setCategory] = useState(editing?.category ?? categoriesByType(editing?.type ?? 'expense')[0].name)
  const [date, setDate] = useState(editing?.date ?? toISODate(new Date()))
  const [errors, setErrors] = useState<Errors>({})
  const firstField = useRef<HTMLInputElement>(null)

  useEffect(() => {
    firstField.current?.focus()
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onCancel()
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [onCancel])

  const changeType = (next: TransactionType) => {
    setType(next)
    setCategory(categoriesByType(next)[0].name)
  }

  const submit = (e: FormEvent) => {
    e.preventDefault()
    const value = parseAmount(amount)
    const next: Errors = {}
    if (!description.trim()) next.description = 'Informe uma descrição.'
    if (!Number.isFinite(value) || value <= 0) next.amount = 'Informe um valor maior que zero.'
    if (!date) next.date = 'Informe a data.'
    setErrors(next)
    if (Object.keys(next).length > 0) return
    onSubmit({ type, description: description.trim(), amount: Math.round(value * 100) / 100, category, date })
  }

  return (
    <div className="modal-backdrop" onMouseDown={(e) => e.target === e.currentTarget && onCancel()}>
      <div className="modal" role="dialog" aria-modal="true" aria-labelledby="form-title">
        <h2 id="form-title">{editing ? 'Editar transação' : 'Nova transação'}</h2>
        <form onSubmit={submit} noValidate>
          <div className="segmented" role="radiogroup" aria-label="Tipo">
            {(['expense', 'income'] as const).map((t) => (
              <label key={t} className={type === t ? `selected ${t}` : ''}>
                <input type="radio" name="type" value={t} checked={type === t} onChange={() => changeType(t)} />
                {t === 'expense' ? 'Despesa' : 'Receita'}
              </label>
            ))}
          </div>
          <label className="field">
            <span>Descrição</span>
            <input ref={firstField} value={description} onChange={(e) => setDescription(e.target.value)} aria-invalid={!!errors.description} maxLength={80} />
            {errors.description && <small className="error" role="alert">{errors.description}</small>}
          </label>
          <div className="row">
            <label className="field">
              <span>Valor (R$)</span>
              <input inputMode="decimal" placeholder="0,00" value={amount} onChange={(e) => setAmount(e.target.value)} aria-invalid={!!errors.amount} />
              {errors.amount && <small className="error" role="alert">{errors.amount}</small>}
            </label>
            <label className="field">
              <span>Data</span>
              <input type="date" value={date} onChange={(e) => setDate(e.target.value)} aria-invalid={!!errors.date} />
              {errors.date && <small className="error" role="alert">{errors.date}</small>}
            </label>
          </div>
          <label className="field">
            <span>Categoria</span>
            <select value={category} onChange={(e) => setCategory(e.target.value)}>
              {categoriesByType(type).map((c) => (
                <option key={c.name} value={c.name}>{c.name}</option>
              ))}
            </select>
          </label>
          <div className="modal-actions">
            <button type="button" className="btn btn-ghost" onClick={onCancel}>Cancelar</button>
            <button type="submit" className="btn btn-primary">{editing ? 'Salvar alterações' : 'Adicionar'}</button>
          </div>
        </form>
      </div>
    </div>
  )
}
