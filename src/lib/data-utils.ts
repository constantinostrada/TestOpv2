import {
  Account,
  Category,
  Cents,
  isExpenseTransaction,
  isIncomeTransaction,
  MonthlySummary,
  SpendingByCategory,
  Transaction,
} from '@/types/finance'

// ─── Formatting ───────────────────────────────────────────────────────────────
export function formatCents(cents: number, compact = false): string {
  const dollars = Math.abs(cents) / 100
  if (compact && dollars >= 1000) {
    return (cents < 0 ? '-' : '') + '$' + (dollars / 1000).toFixed(1) + 'k'
  }
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 2,
  }).format(cents / 100)
}

export function formatDate(isoDate: string): string {
  return new Date(isoDate + 'T00:00:00').toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  })
}

export function formatMonthLabel(yyyyMM: string): string {
  const [year, month] = yyyyMM.split('-')
  return new Date(Number(year), Number(month) - 1, 1).toLocaleDateString('en-US', {
    month: 'short',
    year: 'numeric',
  })
}

// ─── Lookups ──────────────────────────────────────────────────────────────────
export function getCategoryById(
  categories: Category[],
  id: string
): Category | undefined {
  return categories.find((c) => c.id === id)
}

export function getAccountById(
  accounts: Account[],
  id: string
): Account | undefined {
  return accounts.find((a) => a.id === id)
}

// ─── Aggregations ─────────────────────────────────────────────────────────────
export function getTotalBalance(accounts: Account[]): Cents {
  return accounts.reduce((sum, a) => sum + a.balance, 0) as Cents
}

export function getMonthlyTotals(
  transactions: Transaction[],
  month: string // YYYY-MM
): { incomeCents: Cents; expensesCents: Cents; netCents: Cents } {
  const inMonth = transactions.filter((t) => t.date.startsWith(month))
  const incomeCents = inMonth
    .filter(isIncomeTransaction)
    .reduce((sum, t) => sum + t.amountCents, 0) as Cents
  const expensesCents = inMonth
    .filter(isExpenseTransaction)
    .reduce((sum, t) => sum + t.amountCents, 0) as Cents
  return {
    incomeCents,
    expensesCents,
    netCents: (incomeCents - expensesCents) as Cents,
  }
}

export function getMonthlySummaries(
  transactions: Transaction[]
): MonthlySummary[] {
  const monthSet = new Set(transactions.map((t) => t.date.slice(0, 7)))
  const months = Array.from(monthSet).sort()
  return months.map((month) => {
    const { incomeCents, expensesCents, netCents } = getMonthlyTotals(
      transactions,
      month
    )
    return { month, incomeCents, expensesCents, netCents }
  })
}

export function getSpendingByCategory(
  transactions: Transaction[],
  categories: Category[],
  month?: string
): SpendingByCategory[] {
  const expenses = transactions.filter(
    (t) => isExpenseTransaction(t) && (!month || t.date.startsWith(month))
  )
  const totalSpent = expenses.reduce((sum, t) => sum + t.amountCents, 0)

  const byCategory = new Map<string, number>()
  expenses.forEach((t) => {
    const prev = byCategory.get(t.categoryId) ?? 0
    byCategory.set(t.categoryId, prev + t.amountCents)
  })

  const results: SpendingByCategory[] = []
  byCategory.forEach((totalCents, categoryId) => {
    const category = getCategoryById(categories, categoryId)
    if (!category) return
    results.push({
      category,
      totalCents: totalCents as Cents,
      count: expenses.filter((t) => t.categoryId === categoryId).length,
      percentage: totalSpent > 0 ? (totalCents / totalSpent) * 100 : 0,
    })
  })

  return results.sort((a, b) => b.totalCents - a.totalCents)
}

export function getRecentTransactions(
  transactions: Transaction[],
  limit = 5
): Transaction[] {
  return Array.from(transactions)
    .sort((a, b) => b.date.localeCompare(a.date))
    .slice(0, limit)
}

export function getNetWorth(accounts: Account[]): Cents {
  return accounts.reduce((sum, a) => sum + a.balance, 0) as Cents
}
