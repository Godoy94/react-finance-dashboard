import type { Transaction } from '../types'
import { categoryColor } from '../data/categories'
import { formatCurrency, formatDate } from '../utils/format'

interface Props {
  items: Transaction[]
  onEdit: (t: Transaction) => void
  onDelete: (t: Transaction) => void
}

export function TransactionList({ items, onEdit, onDelete }: Props) {
  if (items.length === 0) {
    return <p className="empty">Nenhuma transação encontrada com os filtros atuais.</p>
  }
  return (
    <div className="table-wrap">
      <table className="table">
        <caption className="sr-only">Lista de transações</caption>
        <thead>
          <tr>
            <th scope="col">Data</th>
            <th scope="col">Descrição</th>
            <th scope="col">Categoria</th>
            <th scope="col" className="num">Valor</th>
            <th scope="col"><span className="sr-only">Ações</span></th>
          </tr>
        </thead>
        <tbody>
          {items.map((t) => (
            <tr key={t.id}>
              <td data-label="Data">{formatDate(t.date)}</td>
              <td data-label="Descrição" className="desc">{t.description}</td>
              <td data-label="Categoria">
                <span className="badge" style={{ ['--badge' as string]: categoryColor(t.category) }}>{t.category}</span>
              </td>
              <td data-label="Valor" className={`num amount ${t.type}`}>
                {t.type === 'expense' ? '− ' : '+ '}
                {formatCurrency(t.amount)}
              </td>
              <td className="actions">
                <button type="button" className="icon-btn" onClick={() => onEdit(t)} aria-label={`Editar ${t.description}`} title="Editar">✏️</button>
                <button type="button" className="icon-btn" onClick={() => onDelete(t)} aria-label={`Excluir ${t.description}`} title="Excluir">🗑️</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
