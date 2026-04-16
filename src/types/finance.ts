// ─── Branded Primitives ───────────────────────────────────────────────────────
type Brand<T, B extends string> = T & { readonly __brand: B };

export type AccountId = Brand<string, 'AccountId'>;
export type TransactionId = Brand<string, 'TransactionId'>;
export type CategoryId = Brand<string, 'CategoryId'>;
export type BudgetId = Brand<string, 'BudgetId'>;
export type UserId = Brand<string, 'UserId'>;
/** Amount in cents (integer) */
export type Cents = Brand<number, 'Cents'>;

// ─── Const-Object Enums ───────────────────────────────────────────────────────
export const AccountType = {
  Checking: 'checking',
  Savings: 'savings',
  CreditCard: 'credit_card',
  Investment: 'investment',
  Cash: 'cash',
} as const;
export type AccountType = (typeof AccountType)[keyof typeof AccountType];

export const TransactionType = {
  Income: 'income',
  Expense: 'expense',
  Transfer: 'transfer',
} as const;
export type TransactionType = (typeof TransactionType)[keyof typeof TransactionType];

export const TransactionStatus = {
  Pending: 'pending',
  Cleared: 'cleared',
  Reconciled: 'reconciled',
} as const;
export type TransactionStatus = (typeof TransactionStatus)[keyof typeof TransactionStatus];

export const CategoryGroup = {
  Housing: 'housing',
  Food: 'food',
  Transport: 'transport',
  Health: 'health',
  Entertainment: 'entertainment',
  Shopping: 'shopping',
  Income: 'income',
  Savings: 'savings',
  Other: 'other',
} as const;
export type CategoryGroup = (typeof CategoryGroup)[keyof typeof CategoryGroup];

export const BudgetPeriod = {
  Monthly: 'monthly',
  Weekly: 'weekly',
  Annual: 'annual',
} as const;
export type BudgetPeriod = (typeof BudgetPeriod)[keyof typeof BudgetPeriod];

export const Currency = {
  USD: 'USD',
  EUR: 'EUR',
  GBP: 'GBP',
} as const;
export type Currency = (typeof Currency)[keyof typeof Currency];

// ─── Core Domain Types ────────────────────────────────────────────────────────
export interface User {
  id: UserId;
  name: string;
  email: string;
  currency: Currency;
}

export interface Account {
  id: AccountId;
  userId: UserId;
  name: string;
  type: AccountType;
  balance: Cents;
  currency: Currency;
}

export interface Category {
  id: CategoryId;
  name: string;
  group: CategoryGroup;
  color: string;
  icon: string;
}

interface BaseTransaction {
  id: TransactionId;
  date: string; // ISO date
  amount: Cents;
  accountId: AccountId;
  categoryId: CategoryId;
  description: string;
  status: TransactionStatus;
  notes?: string;
}

export interface IncomeTransaction extends BaseTransaction {
  type: typeof TransactionType.Income;
  source: string;
}

export interface ExpenseTransaction extends BaseTransaction {
  type: typeof TransactionType.Expense;
  merchant: string;
}

export interface TransferTransaction extends BaseTransaction {
  type: typeof TransactionType.Transfer;
  toAccountId: AccountId;
}

export type Transaction =
  | IncomeTransaction
  | ExpenseTransaction
  | TransferTransaction;

// ─── Type Guards ──────────────────────────────────────────────────────────────
export function isIncomeTransaction(t: Transaction): t is IncomeTransaction {
  return t.type === TransactionType.Income;
}
export function isExpenseTransaction(t: Transaction): t is ExpenseTransaction {
  return t.type === TransactionType.Expense;
}
export function isTransferTransaction(t: Transaction): t is TransferTransaction {
  return t.type === TransactionType.Transfer;
}

export interface Budget {
  id: BudgetId;
  userId: UserId;
  categoryId: CategoryId;
  limitCents: Cents;
  period: BudgetPeriod;
  name: string;
}
