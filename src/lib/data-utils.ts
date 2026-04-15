/**
 * Pure utility functions that operate on the finance domain types.
 * All functions are dependency-free and work with both mock and real data.
 */

import {
  type Account,
  type AccountSummary,
  type Budget,
  type BudgetProgress,
  type Category,
  type MonthlySummary,
  type SpendingByCategory,
  type Transaction,
  type Cents,
  type CategoryId,
  TransactionType,
  TransactionStatus,
  centsToDollars,
  isExpenseTransaction,
  isIncomeTransaction,
  toCents,
} from "@/types/finance";

// ---------------------------------------------------------------------------
// Date helpers
// ---------------------------------------------------------------------------

/** Returns "YYYY-MM" for a given Date */
export function toMonthKey(date: Date): string {
  return date.toISOString().slice(0, 7);
}

/** True if a transaction's date falls in the given "YYYY-MM" month string */
export function isInMonth(tx: Transaction, month: string): boolean {
  return toMonthKey(tx.date) === month;
}

// ---------------------------------------------------------------------------
// Transaction queries
// ---------------------------------------------------------------------------

/** All transactions for a specific account */
export function getTransactionsByAccount(
  transactions: Transaction[],
  accountId: string,
): Transaction[] {
  return transactions.filter((tx) => tx.accountId === accountId);
}

/** All transactions in a given month ("YYYY-MM") */
export function getTransactionsByMonth(
  transactions: Transaction[],
  month: string,
): Transaction[] {
  return transactions.filter((tx) => isInMonth(tx, month));
}

/** Only cleared or reconciled transactions (excludes pending) */
export function getClearedTransactions(transactions: Transaction[]): Transaction[] {
  return transactions.filter(
    (tx) =>
      tx.status === TransactionStatus.CLEARED ||
      tx.status === TransactionStatus.RECONCILED,
  );
}

/** Expense transactions for a specific category in a given month */
export function getExpensesByCategoryAndMonth(
  transactions: Transaction[],
  categoryId: string,
  month: string,
): Transaction[] {
  return transactions.filter(
    (tx) =>
      isExpenseTransaction(tx) &&
      tx.categoryId === categoryId &&
      isInMonth(tx, month),
  );
}

// ---------------------------------------------------------------------------
// Aggregations
// ---------------------------------------------------------------------------

/** Sum of all income in cents for a set of transactions */
export function sumIncome(transactions: Transaction[]): Cents {
  return toCents(
    transactions
      .filter(isIncomeTransaction)
      .reduce((sum, tx) => sum + tx.amountCents, 0),
  );
}

/** Sum of all expenses in cents for a set of transactions */
export function sumExpenses(transactions: Transaction[]): Cents {
  return toCents(
    transactions
      .filter(isExpenseTransaction)
      .reduce((sum, tx) => sum + tx.amountCents, 0),
  );
}

/** Net cash flow (income − expenses) for a set of transactions */
export function netCashFlow(transactions: Transaction[]): Cents {
  return toCents(sumIncome(transactions) - sumExpenses(transactions));
}

// ---------------------------------------------------------------------------
// Derived view builders
// ---------------------------------------------------------------------------

/**
 * Compute AccountSummary for each account scoped to a given month.
 */
export function buildAccountSummaries(
  accounts: Account[],
  transactions: Transaction[],
  month: string,
): AccountSummary[] {
  return accounts.map((account) => {
    const accountTxs = getTransactionsByMonth(
      getTransactionsByAccount(transactions, account.id),
      month,
    );
    return {
      account,
      periodIncomeCents: sumIncome(accountTxs),
      periodExpenseCents: sumExpenses(accountTxs),
      transactionCount: accountTxs.length,
    };
  });
}

/**
 * Compute BudgetProgress for each budget, using transactions from
 * the budget's own periodStart month.
 */
export function buildBudgetProgress(
  budgets: Budget[],
  categories: Category[],
  transactions: Transaction[],
): BudgetProgress[] {
  const categoryMap = new Map(categories.map((c) => [c.id, c]));

  return budgets
    .filter((b) => b.isActive)
    .map((budget) => {
      const category = categoryMap.get(budget.categoryId);
      if (!category) {
        throw new Error(`Category not found for budget: ${budget.id}`);
      }

      const monthTxs = getExpensesByCategoryAndMonth(
        transactions,
        budget.categoryId,
        budget.periodStart,
      );
      const spentCents = sumExpenses(monthTxs);
      const remainingCents = toCents(budget.limitCents - spentCents);
      const usagePercent =
        budget.limitCents > 0
          ? Math.round((spentCents / budget.limitCents) * 100)
          : 0;

      return {
        budget,
        category,
        spentCents,
        remainingCents,
        usagePercent,
        isOverBudget: spentCents > budget.limitCents,
      };
    });
}

/**
 * Compute a MonthlySummary for each distinct month present in the transactions.
 * Results are sorted chronologically (oldest first).
 */
export function buildMonthlySummaries(transactions: Transaction[]): MonthlySummary[] {
  const months = Array.from(new Set(transactions.map((tx) => toMonthKey(tx.date)))).sort();

  return months.map((month) => {
    const monthTxs = getTransactionsByMonth(transactions, month);
    const totalIncomeCents = sumIncome(monthTxs);
    const totalExpenseCents = sumExpenses(monthTxs);
    const netCents = toCents(totalIncomeCents - totalExpenseCents);
    const savingsRate =
      totalIncomeCents > 0
        ? Math.round((Math.max(0, netCents) / totalIncomeCents) * 100)
        : 0;

    return {
      month,
      totalIncomeCents,
      totalExpenseCents,
      netCents,
      savingsRate,
      transactionCount: monthTxs.length,
    };
  });
}

/**
 * Compute spending breakdown by category for a given month.
 * Sorted by total spend descending.
 */
export function buildSpendingByCategory(
  transactions: Transaction[],
  categories: Category[],
  month: string,
): SpendingByCategory[] {
  const categoryMap = new Map(categories.map((c) => [c.id, c]));
  const monthExpenses = getTransactionsByMonth(transactions, month).filter(
    isExpenseTransaction,
  );

  const totals = new Map<CategoryId, { cents: Cents; count: number }>();

  for (const tx of monthExpenses) {
    const existing = totals.get(tx.categoryId) ?? { cents: toCents(0), count: 0 };
    totals.set(tx.categoryId, {
      cents: toCents(existing.cents + tx.amountCents),
      count: existing.count + 1,
    });
  }

  const grandTotal = Array.from(totals.values()).reduce((s, v) => s + v.cents, 0);

  return Array.from(totals.entries())
    .map(([categoryId, { cents, count }]) => {
      const category = categoryMap.get(categoryId);
      if (!category) throw new Error(`Unknown category: ${categoryId}`);
      return {
        category,
        totalCents: cents,
        transactionCount: count,
        percentage: grandTotal > 0 ? Math.round((cents / grandTotal) * 100) : 0,
      };
    })
    .sort((a, b) => b.totalCents - a.totalCents);
}

// ---------------------------------------------------------------------------
// Formatting helpers
// ---------------------------------------------------------------------------

/** Format cents as a locale currency string, e.g. "$1,234.56" */
export function formatCurrency(
  cents: Cents,
  currency = "USD",
  locale = "en-US",
): string {
  return new Intl.NumberFormat(locale, {
    style: "currency",
    currency,
    minimumFractionDigits: 2,
  }).format(centsToDollars(cents));
}

/** Format cents as a signed currency string, e.g. "+$500.00" or "-$120.00" */
export function formatCurrencySigned(cents: Cents, currency = "USD"): string {
  const formatted = formatCurrency(
    toCents(Math.abs(cents)) as Cents,
    currency,
  );
  return cents >= 0 ? `+${formatted}` : `-${formatted}`;
}

/** Unique sorted list of months ("YYYY-MM") present in a transaction array */
export function getAvailableMonths(transactions: Transaction[]): string[] {
  return Array.from(new Set(transactions.map((tx) => toMonthKey(tx.date)))).sort();
}

/**
 * Compute the total net worth: sum of all account balances.
 * Credit card balances are already stored as negative so they reduce net worth.
 */
export function computeNetWorth(accounts: Account[]): Cents {
  return toCents(
    accounts
      .filter((a) => a.isActive)
      .reduce((sum, a) => sum + a.balanceCents, 0),
  );
}

/**
 * Identify recurring expense transactions (isRecurring === true).
 * Useful for a "subscriptions" view.
 */
export function getRecurringExpenses(transactions: Transaction[]): Transaction[] {
  return transactions.filter(
    (tx) => tx.type === TransactionType.EXPENSE && isExpenseTransaction(tx) && tx.isRecurring,
  );
}
