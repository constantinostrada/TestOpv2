// ---------------------------------------------------------------------------
// Branded primitive types — prevent accidental id/value mix-ups at compile time
// ---------------------------------------------------------------------------

type Brand<T, B extends string> = T & { readonly __brand: B };

export type AccountId = Brand<string, "AccountId">;
export type TransactionId = Brand<string, "TransactionId">;
export type CategoryId = Brand<string, "CategoryId">;
export type BudgetId = Brand<string, "BudgetId">;
export type UserId = Brand<string, "UserId">;

/** Monetary amount stored as an integer number of cents to avoid float errors */
export type Cents = Brand<number, "Cents">;

// Constructors
export const toAccountId = (id: string): AccountId => id as AccountId;
export const toTransactionId = (id: string): TransactionId => id as TransactionId;
export const toCategoryId = (id: string): CategoryId => id as CategoryId;
export const toBudgetId = (id: string): BudgetId => id as BudgetId;
export const toUserId = (id: string): UserId => id as UserId;
export const toCents = (amount: number): Cents => Math.round(amount) as Cents;

/** Convert a dollar amount (float) to Cents */
export const dollarsToCents = (dollars: number): Cents =>
  toCents(Math.round(dollars * 100));

/** Convert Cents to a dollar float */
export const centsToDollars = (cents: Cents): number => cents / 100;

// ---------------------------------------------------------------------------
// Const-object "enums" — tree-shakeable, no TypeScript enum quirks
// ---------------------------------------------------------------------------

export const AccountType = {
  CHECKING: "checking",
  SAVINGS: "savings",
  CREDIT_CARD: "credit_card",
  INVESTMENT: "investment",
  CASH: "cash",
} as const;
export type AccountType = (typeof AccountType)[keyof typeof AccountType];

export const TransactionType = {
  INCOME: "income",
  EXPENSE: "expense",
  TRANSFER: "transfer",
} as const;
export type TransactionType = (typeof TransactionType)[keyof typeof TransactionType];

export const TransactionStatus = {
  PENDING: "pending",
  CLEARED: "cleared",
  RECONCILED: "reconciled",
} as const;
export type TransactionStatus = (typeof TransactionStatus)[keyof typeof TransactionStatus];

export const CategoryGroup = {
  INCOME: "Income",
  HOUSING: "Housing",
  TRANSPORTATION: "Transportation",
  FOOD: "Food & Dining",
  UTILITIES: "Utilities",
  HEALTHCARE: "Healthcare",
  ENTERTAINMENT: "Entertainment",
  SHOPPING: "Shopping",
  PERSONAL: "Personal",
  EDUCATION: "Education",
  SAVINGS: "Savings & Investments",
  TRANSFER: "Transfer",
  OTHER: "Other",
} as const;
export type CategoryGroup = (typeof CategoryGroup)[keyof typeof CategoryGroup];

export const BudgetPeriod = {
  WEEKLY: "weekly",
  MONTHLY: "monthly",
  QUARTERLY: "quarterly",
  YEARLY: "yearly",
} as const;
export type BudgetPeriod = (typeof BudgetPeriod)[keyof typeof BudgetPeriod];

export const Currency = {
  USD: "USD",
  EUR: "EUR",
  GBP: "GBP",
  CAD: "CAD",
} as const;
export type Currency = (typeof Currency)[keyof typeof Currency];

// ---------------------------------------------------------------------------
// Core domain interfaces
// ---------------------------------------------------------------------------

export interface User {
  readonly id: UserId;
  name: string;
  email: string;
  currency: Currency;
  createdAt: Date;
}

export interface Account {
  readonly id: AccountId;
  readonly userId: UserId;
  name: string;
  type: AccountType;
  /** Current balance in cents */
  balanceCents: Cents;
  currency: Currency;
  institution?: string;
  /** Last four digits for card/bank accounts */
  lastFour?: string;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface Category {
  readonly id: CategoryId;
  name: string;
  group: CategoryGroup;
  icon?: string;
  color?: string;
  isSystem: boolean;
}

/**
 * Discriminated union for transaction sub-types.
 * Each variant carries only the fields relevant to it.
 */
export type Transaction =
  | IncomeTransaction
  | ExpenseTransaction
  | TransferTransaction;

interface BaseTransaction {
  readonly id: TransactionId;
  readonly accountId: AccountId;
  readonly userId: UserId;
  amountCents: Cents;
  description: string;
  notes?: string;
  date: Date;
  status: TransactionStatus;
  createdAt: Date;
  updatedAt: Date;
  tags?: string[];
  /** External reference (e.g. bank statement id) */
  externalRef?: string;
}

export interface IncomeTransaction extends BaseTransaction {
  type: typeof TransactionType.INCOME;
  readonly categoryId: CategoryId;
  /** Payer / source of income */
  payee?: string;
}

export interface ExpenseTransaction extends BaseTransaction {
  type: typeof TransactionType.EXPENSE;
  readonly categoryId: CategoryId;
  /** Merchant or payee */
  payee?: string;
  isRecurring: boolean;
}

export interface TransferTransaction extends BaseTransaction {
  type: typeof TransactionType.TRANSFER;
  /** Destination account for the transfer */
  readonly toAccountId: AccountId;
}

export interface Budget {
  readonly id: BudgetId;
  readonly userId: UserId;
  readonly categoryId: CategoryId;
  name: string;
  /** Budget limit in cents */
  limitCents: Cents;
  period: BudgetPeriod;
  /** ISO date string for period start, e.g. "2024-01" for monthly */
  periodStart: string;
  isActive: boolean;
  createdAt: Date;
}

// ---------------------------------------------------------------------------
// Derived / aggregate view types used by UI
// ---------------------------------------------------------------------------

export interface AccountSummary {
  account: Account;
  /** Total income credited to this account in the current period */
  periodIncomeCents: Cents;
  /** Total expenses debited from this account in the current period */
  periodExpenseCents: Cents;
  transactionCount: number;
}

export interface BudgetProgress {
  budget: Budget;
  category: Category;
  /** Amount spent so far this period (cents) */
  spentCents: Cents;
  /** Remaining budget (can be negative = over budget) */
  remainingCents: Cents;
  /** Percentage of budget used (0–100+) */
  usagePercent: number;
  isOverBudget: boolean;
}

export interface MonthlySummary {
  /** "YYYY-MM" */
  month: string;
  totalIncomeCents: Cents;
  totalExpenseCents: Cents;
  /** income - expenses */
  netCents: Cents;
  savingsRate: number;
  transactionCount: number;
}

export interface SpendingByCategory {
  category: Category;
  totalCents: Cents;
  transactionCount: number;
  /** Percentage of total spending this category represents */
  percentage: number;
}

// ---------------------------------------------------------------------------
// Type guards
// ---------------------------------------------------------------------------

export function isIncomeTransaction(tx: Transaction): tx is IncomeTransaction {
  return tx.type === TransactionType.INCOME;
}

export function isExpenseTransaction(tx: Transaction): tx is ExpenseTransaction {
  return tx.type === TransactionType.EXPENSE;
}

export function isTransferTransaction(tx: Transaction): tx is TransferTransaction {
  return tx.type === TransactionType.TRANSFER;
}
