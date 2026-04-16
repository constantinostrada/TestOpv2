import {
  Account,
  AccountId,
  Category,
  CategoryId,
  Cents,
  Transaction,
  TransactionType,
  isExpenseTransaction,
  isIncomeTransaction,
} from '@/types/finance';
import {
  mockAccounts,
  mockCategories,
  mockTransactions,
} from '@/lib/mock-data';

// ─── Lookups ──────────────────────────────────────────────────────────────────
export function getAccountById(id: AccountId): Account | undefined {
  return mockAccounts.find((a) => a.id === id);
}

export function getCategoryById(id: CategoryId): Category | undefined {
  return mockCategories.find((c) => c.id === id);
}

// ─── Formatting ───────────────────────────────────────────────────────────────
export function formatCents(cents: number, currency = 'USD'): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency,
    minimumFractionDigits: 2,
  }).format(cents / 100);
}

export function formatDate(isoDate: string): string {
  return new Date(isoDate + 'T00:00:00').toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

// ─── Filter Helpers ───────────────────────────────────────────────────────────
export interface TransactionFilters {
  type?: typeof TransactionType[keyof typeof TransactionType] | 'all';
  categoryId?: CategoryId | 'all';
  accountId?: AccountId | 'all';
  search?: string;
  startDate?: string;
  endDate?: string;
}

export function filterTransactions(
  transactions: Transaction[],
  filters: TransactionFilters
): Transaction[] {
  return transactions.filter((tx) => {
    if (filters.type && filters.type !== 'all' && tx.type !== filters.type) return false;
    if (filters.categoryId && filters.categoryId !== 'all' && tx.categoryId !== filters.categoryId) return false;
    if (filters.accountId && filters.accountId !== 'all' && tx.accountId !== filters.accountId) return false;
    if (filters.startDate && tx.date < filters.startDate) return false;
    if (filters.endDate && tx.date > filters.endDate) return false;
    if (filters.search) {
      const q = filters.search.toLowerCase();
      const matchDesc = tx.description.toLowerCase().includes(q);
      const matchMerchant = isExpenseTransaction(tx)
        ? tx.merchant.toLowerCase().includes(q)
        : false;
      const matchSource = isIncomeTransaction(tx)
        ? tx.source.toLowerCase().includes(q)
        : false;
      const cat = getCategoryById(tx.categoryId);
      const matchCat = cat ? cat.name.toLowerCase().includes(q) : false;
      if (!matchDesc && !matchMerchant && !matchSource && !matchCat) return false;
    }
    return true;
  });
}

export function sortTransactions(
  transactions: Transaction[],
  by: 'date' | 'amount',
  dir: 'asc' | 'desc'
): Transaction[] {
  return Array.from(transactions).sort((a, b) => {
    let diff = 0;
    if (by === 'date') diff = a.date.localeCompare(b.date);
    else diff = a.amount - b.amount;
    return dir === 'asc' ? diff : -diff;
  });
}

// ─── Aggregations ─────────────────────────────────────────────────────────────
export interface MonthlySummary {
  month: string; // 'YYYY-MM'
  income: Cents;
  expenses: Cents;
  net: Cents;
}

export function getMonthlySummaries(
  transactions: Transaction[] = mockTransactions
): MonthlySummary[] {
  const map = new Map<string, { income: number; expenses: number }>();
  transactions.forEach((tx) => {
    const month = tx.date.slice(0, 7);
    const existing = map.get(month) ?? { income: 0, expenses: 0 };
    if (tx.type === TransactionType.Income) existing.income += tx.amount;
    else if (tx.type === TransactionType.Expense) existing.expenses += tx.amount;
    map.set(month, existing);
  });
  return Array.from(map.entries())
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([month, { income, expenses }]) => ({
      month,
      income: income as Cents,
      expenses: expenses as Cents,
      net: (income - expenses) as Cents,
    }));
}

export interface SpendingByCategory {
  categoryId: CategoryId;
  categoryName: string;
  total: Cents;
  color: string;
  icon: string;
}

export function getSpendingByCategory(
  transactions: Transaction[] = mockTransactions
): SpendingByCategory[] {
  const map = new Map<string, number>();
  transactions.filter(isExpenseTransaction).forEach((tx) => {
    map.set(tx.categoryId, (map.get(tx.categoryId) ?? 0) + tx.amount);
  });
  return Array.from(map.entries())
    .map(([id, total]) => {
      const cat = getCategoryById(id as CategoryId);
      return {
        categoryId: id as CategoryId,
        categoryName: cat?.name ?? id,
        total: total as Cents,
        color: cat?.color ?? '#888',
        icon: cat?.icon ?? '📦',
      };
    })
    .sort((a, b) => b.total - a.total);
}

export function getTotals(transactions: Transaction[]): {
  income: Cents;
  expenses: Cents;
  net: Cents;
} {
  let income = 0;
  let expenses = 0;
  transactions.forEach((tx) => {
    if (tx.type === TransactionType.Income) income += tx.amount;
    else if (tx.type === TransactionType.Expense) expenses += tx.amount;
  });
  return {
    income: income as Cents,
    expenses: expenses as Cents,
    net: (income - expenses) as Cents,
  };
}
