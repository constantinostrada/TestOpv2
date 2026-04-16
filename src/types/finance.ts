// ─── Branded Primitives ──────────────────────────────────────────────────────
type Brand<T, B> = T & { readonly __brand: B }

export type AccountId = Brand<string, 'AccountId'>
export type TransactionId = Brand<string, 'TransactionId'>
export type CategoryId = Brand<string, 'CategoryId'>
export type Cents = Brand<number, 'Cents'>

// ─── Const-object Enums ──────────────────────────────────────────────────────
export const AccountType = {
  CHECKING: 'checking',
  SAVINGS: 'savings',
  CREDIT: 'credit',
  INVESTMENT: 'investment',
} as const
export type AccountType = (typeof AccountType)[keyof typeof AccountType]

export const TransactionType = {
  INCOME: 'income',
  EXPENSE: 'expense',
  TRANSFER: 'transfer',
} as const
export type TransactionType = (typeof TransactionType)[keyof typeof TransactionType]

export const TransactionStatus = {
  CLEARED: 'cleared',
  PENDING: 'pending',
} as const
export type TransactionStatus = (typeof TransactionStatus)[keyof typeof TransactionStatus]

export const CategoryGroup = {
  INCOME: 'income',
  HOUSING: 'housing',
  FOOD: 'food',
  TRANSPORT: 'transport',
  HEALTH: 'health',
  ENTERTAINMENT: 'entertainment',
  SHOPPING: 'shopping',
  UTILITIES: 'utilities',
  SAVINGS: 'savings',
  OTHER: 'other',
} as const
export type CategoryGroup = (typeof CategoryGroup)[keyof typeof CategoryGroup]

// ─── Core Entities ───────────────────────────────────────────────────────────
export interface Account {
  id: AccountId
  name: string
  type: AccountType
  balance: Cents
  currency: string
  institution: string
  lastFour?: string
  color: string
}

export interface Category {
  id: CategoryId
  name: string
  group: CategoryGroup
  icon: string
  color: string
}

export interface BaseTransaction {
  id: TransactionId
  date: string // ISO date string
  amountCents: Cents
  description: string
  status: TransactionStatus
  categoryId: CategoryId
  notes?: string
}

export interface IncomeTransaction extends BaseTransaction {
  type: 'income'
  accountId: AccountId
}

export interface ExpenseTransaction extends BaseTransaction {
  type: 'expense'
  accountId: AccountId
  merchant?: string
}

export interface TransferTransaction extends BaseTransaction {
  type: 'transfer'
  fromAccountId: AccountId
  toAccountId: AccountId
}

export type Transaction = IncomeTransaction | ExpenseTransaction | TransferTransaction

// ─── Derived View Types ───────────────────────────────────────────────────────
export interface AccountSummary {
  account: Account
  recentTransactions: Transaction[]
}

export interface SpendingByCategory {
  category: Category
  totalCents: Cents
  count: number
  percentage: number
}

export interface MonthlySummary {
  month: string // YYYY-MM
  incomeCents: Cents
  expensesCents: Cents
  netCents: Cents
}

export interface BudgetProgress {
  category: Category
  budgetCents: Cents
  spentCents: Cents
  remainingCents: Cents
  percentage: number
}

// ─── Type Guards ─────────────────────────────────────────────────────────────
export function isIncomeTransaction(t: Transaction): t is IncomeTransaction {
  return t.type === TransactionType.INCOME
}

export function isExpenseTransaction(t: Transaction): t is ExpenseTransaction {
  return t.type === TransactionType.EXPENSE
}

export function isTransferTransaction(t: Transaction): t is TransferTransaction {
  return t.type === TransactionType.TRANSFER
}
