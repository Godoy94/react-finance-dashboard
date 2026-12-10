import type { Theme } from '../types'

interface Props {
  theme: Theme
  onToggleTheme: () => void
  onNew: () => void
}

export function Header({ theme, onToggleTheme, onNew }: Props) {
  const isDark = theme === 'dark'
  return (
    <header className="header">
      <div className="brand">
        <span className="brand-logo" aria-hidden="true">
          <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
            <path d="M4 17l5-6 4 3 7-8" />
          </svg>
        </span>
        <div>
          <h1>Finanças Pessoais</h1>
          <p>Acompanhe receitas, despesas e para onde vai o seu dinheiro</p>
        </div>
      </div>
      <div className="header-actions">
        <button
          type="button"
          className="btn btn-ghost"
          onClick={onToggleTheme}
          aria-pressed={isDark}
          aria-label={isDark ? 'Ativar tema claro' : 'Ativar tema escuro'}
          title={isDark ? 'Tema claro' : 'Tema escuro'}
        >
          <span aria-hidden="true">{isDark ? '☀️' : '🌙'}</span>
          <span className="hide-sm">{isDark ? 'Claro' : 'Escuro'}</span>
        </button>
        <button type="button" className="btn btn-primary" onClick={onNew}>
          <span aria-hidden="true">＋</span> Nova transação
        </button>
      </div>
    </header>
  )
}
