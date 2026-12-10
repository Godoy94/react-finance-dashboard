# 💰 React Finance Dashboard

[![CI](https://github.com/Godoy94/react-finance-dashboard/actions/workflows/ci.yml/badge.svg)](https://github.com/Godoy94/react-finance-dashboard/actions/workflows/ci.yml)

Dashboard de finanças pessoais feito com **React 18 + TypeScript + Vite**. Acompanhe saldo, receitas e despesas, visualize a evolução mensal e a distribuição dos gastos por categoria, e gerencie suas transações com filtros e busca. Os dados ficam salvos no `localStorage` do navegador, sem backend e sem chaves de API.

![Screenshot do dashboard](docs/screenshot.png)

## ✨ Funcionalidades

- **Cards de resumo**: saldo, receitas e despesas (respeitam os filtros aplicados).
- **Gráfico mensal** de receitas x despesas (barras, Recharts).
- **Gráfico por categoria** com as despesas em rosca e legenda com porcentagem e valor.
- **Lista de transações** com filtros por categoria, tipo e intervalo de datas, busca por texto (ignora acentos e maiúsculas) e botão "Ver mais".
- **CRUD completo**: adicionar, editar e excluir (com confirmação), com validação de formulário.
- **Persistência** em `localStorage` e botão para restaurar os dados de exemplo.
- **Dados de exemplo realistas** em BRL (6 meses, gerados de forma determinística por um PRNG com semente).
- **Formatação pt-BR** com `Intl` (moeda BRL e datas `dd/mm/aaaa`).
- **Tema claro/escuro** com preferência salva e respeito ao tema do sistema.
- **Responsivo** (a tabela vira lista de cards no celular) e **acessível** (rótulos, foco visível, `aria-*`, navegação por teclado, `Esc` fecha os diálogos).

## 🧰 Stack

React 18 · TypeScript · Vite · Recharts · Vitest · Testing Library · ESLint · GitHub Actions

## 📁 Estrutura de pastas

```
src/
├── components/     # Header, SummaryCards, MonthlyChart, CategoryChart, Filters,
│   └── __tests__/  # TransactionList, TransactionForm, ConfirmDialog
├── data/           # categorias e gerador de dados de exemplo (seed)
├── hooks/          # useLocalStorage, useTransactions, useTheme
├── types/          # tipos do domínio
├── utils/          # formatação (Intl), filtros e agregações
│   └── __tests__/
├── test/           # setup do Vitest
├── App.tsx
├── main.tsx
└── styles.css      # tema claro/escuro via variáveis CSS
```

## 🚀 Como rodar

Requer Node.js 20+.

```bash
npm install
npm run dev      # servidor de desenvolvimento
npm test         # testes unitários e de componentes (Vitest)
npm run lint     # ESLint
npm run build    # build de produção (typecheck + Vite)
npm run preview  # serve o build localmente
```

## 🧪 Testes

Cobrem formatação de moeda/data, parsing de valores, filtros e busca, agregações (resumo, série mensal, categorias), geração dos dados de exemplo e fluxos do app (adicionar, editar, excluir, filtrar, paginar, validar e alternar tema).

## 👤 Autor

**Gustavo Godoy** · [LinkedIn](https://www.linkedin.com/in/gustavogodoy1994/) · [GitHub](https://github.com/Godoy94)
