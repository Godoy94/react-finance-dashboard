import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import App from '../../App'
import { TRANSACTIONS_KEY } from '../../hooks/useTransactions'
import type { Transaction } from '../../types'

const stored: Transaction[] = [
  { id: 'a', description: 'Salário Teste', amount: 5000, type: 'income', category: 'Salário', date: '2026-05-05' },
  { id: 'b', description: 'Mercado Teste', amount: 250.5, type: 'expense', category: 'Alimentação', date: '2026-05-10' },
  { id: 'c', description: 'Uber Teste', amount: 30, type: 'expense', category: 'Transporte', date: '2026-04-02' },
]

const seedStorage = () => localStorage.setItem(TRANSACTIONS_KEY, JSON.stringify(stored))
const text = (el: HTMLElement) => el.textContent!.replace(/\s/g, ' ')

describe('App', () => {
  it('mostra o resumo calculado a partir das transações', () => {
    seedStorage()
    render(<App />)
    expect(text(screen.getByTestId('card-income'))).toContain('R$ 5.000,00')
    expect(text(screen.getByTestId('card-expenses'))).toContain('R$ 280,50')
    expect(text(screen.getByTestId('card-balance'))).toContain('R$ 4.719,50')
  })

  it('filtra por busca e atualiza o contador', async () => {
    seedStorage()
    const user = userEvent.setup()
    render(<App />)
    expect(screen.getByText('3 resultados')).toBeInTheDocument()
    await user.type(screen.getByPlaceholderText(/descrição ou categoria/i), 'uber')
    expect(screen.getByText('1 resultado')).toBeInTheDocument()
    expect(screen.queryByText('Mercado Teste')).not.toBeInTheDocument()
  })

  it('filtra por tipo', async () => {
    seedStorage()
    const user = userEvent.setup()
    render(<App />)
    await user.selectOptions(screen.getByLabelText('Tipo'), 'income')
    expect(screen.getByText('1 resultado')).toBeInTheDocument()
    expect(screen.getByText('Salário Teste')).toBeInTheDocument()
  })

  it('adiciona uma transação e persiste no localStorage', async () => {
    seedStorage()
    const user = userEvent.setup()
    render(<App />)
    await user.click(screen.getByRole('button', { name: /nova transação/i }))
    const dialog = screen.getByRole('dialog')
    await user.type(within(dialog).getByLabelText('Descrição'), 'Pizza')
    await user.type(within(dialog).getByLabelText(/valor/i), '49,90')
    await user.click(within(dialog).getByRole('button', { name: 'Adicionar' }))

    expect(screen.getByText('Pizza')).toBeInTheDocument()
    const saved = JSON.parse(localStorage.getItem(TRANSACTIONS_KEY)!) as Transaction[]
    expect(saved).toHaveLength(4)
    expect(saved[0]).toMatchObject({ description: 'Pizza', amount: 49.9, type: 'expense' })
  })

  it('valida campos obrigatórios no formulário', async () => {
    seedStorage()
    const user = userEvent.setup()
    render(<App />)
    await user.click(screen.getByRole('button', { name: /nova transação/i }))
    await user.click(screen.getByRole('button', { name: 'Adicionar' }))
    expect(screen.getByText('Informe uma descrição.')).toBeInTheDocument()
    expect(screen.getByText('Informe um valor maior que zero.')).toBeInTheDocument()
  })

  it('edita uma transação existente', async () => {
    seedStorage()
    const user = userEvent.setup()
    render(<App />)
    await user.click(screen.getByRole('button', { name: 'Editar Mercado Teste' }))
    const dialog = screen.getByRole('dialog')
    const desc = within(dialog).getByLabelText('Descrição')
    await user.clear(desc)
    await user.type(desc, 'Feira')
    await user.click(within(dialog).getByRole('button', { name: /salvar/i }))
    expect(screen.getByText('Feira')).toBeInTheDocument()
    expect(screen.queryByText('Mercado Teste')).not.toBeInTheDocument()
  })

  it('exclui uma transação após confirmação', async () => {
    seedStorage()
    const user = userEvent.setup()
    render(<App />)
    await user.click(screen.getByRole('button', { name: 'Excluir Uber Teste' }))
    await user.click(within(screen.getByRole('alertdialog')).getByRole('button', { name: 'Excluir' }))
    expect(screen.queryByText('Uber Teste')).not.toBeInTheDocument()
    expect(JSON.parse(localStorage.getItem(TRANSACTIONS_KEY)!)).toHaveLength(2)
  })

  it('alterna o tema claro/escuro e persiste a escolha', async () => {
    seedStorage()
    const user = userEvent.setup()
    localStorage.setItem('fin-theme', 'light')
    render(<App />)
    expect(document.documentElement.dataset.theme).toBe('light')
    await user.click(screen.getByRole('button', { name: /ativar tema escuro/i }))
    expect(document.documentElement.dataset.theme).toBe('dark')
    expect(localStorage.getItem('fin-theme')).toBe('dark')
  })
})

describe('paginação da lista', () => {
  it('mostra 12 itens e permite carregar mais', async () => {
    const many: Transaction[] = Array.from({ length: 30 }, (_, i) => ({
      id: `t${i}`,
      description: `Item ${i}`,
      amount: 10,
      type: 'expense',
      category: 'Lazer',
      date: `2026-05-${String((i % 28) + 1).padStart(2, '0')}`,
    }))
    localStorage.setItem(TRANSACTIONS_KEY, JSON.stringify(many))
    const user = userEvent.setup()
    render(<App />)
    expect(screen.getAllByRole('row')).toHaveLength(13)
    await user.click(screen.getByRole('button', { name: /ver mais \(18 restantes\)/i }))
    expect(screen.getAllByRole('row')).toHaveLength(25)
  })
})
