'use client'

import Link from 'next/link'
import { useMemo } from 'react'
import styles from './dashboard.module.css'
import { mockAccounts, mockCategories, mockTransactions } from '@/lib/mock-data'
import {
  formatCents,
  formatDate,
  formatMonthLabel,
  getMonthlyTotals,
  getMonthlySummaries,
  getNetWorth,
  getRecentTransactions,
  getSpendingByCategory,
} from '@/lib/data-utils'
import { isExpenseTransaction, isIncomeTransaction, isTransferTransaction } from '@/types/finance'

// ─── Budget configuration ───────────────────────────────────────────────────
const BUDGETS = [
  { categoryId: 'cat_rent', budgetCents: 200000, label: 'Housing' },
  { categoryId: 'cat_groceries', budgetCents: 50000, label: 'Groceries' },
  { categoryId: 'cat_dining', budgetCents: 30000, label: 'Dining Out' },
  { categoryId: 'cat_transport', budgetCents: 20000, label: 'Transport' },
  { categoryId: 'cat_shopping', budgetCents: 40000, label: 'Shopping' },
]

const CURRENT_MONTH = '2024-06'

export default function Dashboard() {
  const netWorth = useMemo(() => getNetWorth(mockAccounts), [])
  const currentMonth = useMemo(
    () => getMonthlyTotals(mockTransactions, CURRENT_MONTH),
    []
  )
  const prevMonth = useMemo(
    () => getMonthlyTotals(mockTransactions, '2024-05'),
    []
  )
  const monthlySummaries = useMemo(
    () => getMonthlySummaries(mockTransactions),
    []
  )
  const recentTxs = useMemo(
    () => getRecentTransactions(mockTransactions, 8),
    []
  )
  const spendingByCategory = useMemo(
    () => getSpendingByCategory(mockTransactions, mockCategories, CURRENT_MONTH),
    []
  )

  // Budget calculations for current month
  const budgetProgress = useMemo(() => {
    return BUDGETS.map((b) => {
      const cat = mockCategories.find((c) => c.id === b.categoryId)
      const spentCents = mockTransactions
        .filter(
          (t) =>
            isExpenseTransaction(t) &&
            t.categoryId === b.categoryId &&
            t.date.startsWith(CURRENT_MONTH)
        )
        .reduce((sum, t) => sum + t.amountCents, 0)
      const pct = Math.min((spentCents / b.budgetCents) * 100, 100)
      return {
        category: cat,
        label: b.label,
        budgetCents: b.budgetCents,
        spentCents,
        remainingCents: b.budgetCents - spentCents,
        percentage: pct,
      }
    })
  }, [])

  // Chart: max value for scaling bars
  const maxBarValue = useMemo(
    () =>
      Math.max(...monthlySummaries.flatMap((m) => [m.incomeCents, m.expensesCents])),
    [monthlySummaries]
  )

  // Income change vs last month
  const incomeChange = prevMonth.incomeCents
    ? ((currentMonth.incomeCents - prevMonth.incomeCents) / prevMonth.incomeCents) * 100
    : 0
  const expenseChange = prevMonth.expensesCents
    ? ((currentMonth.expensesCents - prevMonth.expensesCents) / prevMonth.expensesCents) * 100
    : 0

  return (
    <div className={styles.root}>
      <div className={styles.layout}>
        {/* ── Sidebar ─────────────────────────────────────────── */}
        <aside className={styles.sidebar}>
          <div className={styles.sidebarLogo}>
            <div className={styles.logoMark}>FN</div>
            <span className={styles.logoText}>Finance</span>
          </div>

          <a href="#" className={`${styles.navItem} ${styles.navItemActive}`}>
            <span className={styles.navIcon}>⊞</span>
            Dashboard
          </a>
          <Link href={'/transactions' as never} className={styles.navItem}>
            <span className={styles.navIcon}>↔</span>
            Transactions
          </Link>
          <a href="#" className={styles.navItem}>
            <span className={styles.navIcon}>◑</span>
            Budgets
          </a>
          <a href="#" className={styles.navItem}>
            <span className={styles.navIcon}>△</span>
            Accounts
          </a>
          <a href="#" className={styles.navItem}>
            <span className={styles.navIcon}>◎</span>
            Reports
          </a>
          <a href="#" className={styles.navItem}>
            <span className={styles.navIcon}>⚙</span>
            Settings
          </a>

          <div className={styles.sidebarBottom}>
            <div className={styles.userChip}>
              <div className={styles.avatar}>JD</div>
              <div>
                <div className={styles.userName}>Jane Doe</div>
                <div className={styles.userRole}>Personal</div>
              </div>
            </div>
          </div>
        </aside>

        {/* ── Main ─────────────────────────────────────────────── */}
        <main className={styles.main}>
          {/* Header */}
          <div className={styles.header}>
            <div>
              <div className={styles.greeting}>Good morning</div>
              <h1 className={styles.pageTitle}>Financial Overview</h1>
            </div>
            <div className={styles.dateBadge}>June 2024</div>
          </div>

          {/* Net Worth Banner */}
          <div className={styles.netWorthBanner}>
            <div>
              <div className={styles.netWorthLabel}>Total Net Worth</div>
              <div className={styles.netWorthValue}>
                {formatCents(netWorth)}
              </div>
              <div className={`${styles.netWorthChange} ${styles.changePositive}`}>
                <span className={styles.changeDot} />
                +{formatCents(currentMonth.netCents, true)} this month
              </div>
            </div>
            <div className={styles.netWorthMeta}>
              <div className={styles.netWorthMetaItem}>
                <div className={styles.metaLabel}>Income</div>
                <div className={`${styles.metaValue} ${styles.metaValueGreen}`}>
                  {formatCents(currentMonth.incomeCents, true)}
                </div>
              </div>
              <div className={styles.netWorthMetaItem}>
                <div className={styles.metaLabel}>Expenses</div>
                <div className={`${styles.metaValue} ${styles.metaValueRed}`}>
                  {formatCents(currentMonth.expensesCents, true)}
                </div>
              </div>
              <div className={styles.netWorthMetaItem}>
                <div className={styles.metaLabel}>Saved</div>
                <div className={`${styles.metaValue} ${styles.metaValueBlue}`}>
                  {formatCents(currentMonth.netCents, true)}
                </div>
              </div>
            </div>
          </div>

          {/* Stat Cards */}
          <div className={styles.grid3}>
            <div className={styles.statCard}>
              <div
                className={styles.statCardAccent}
                style={{ background: 'linear-gradient(90deg, #22c55e, #16a34a)' }}
              />
              <div className={styles.statLabel}>
                <span className={styles.statIcon}>↑</span>
                Monthly Income
              </div>
              <div className={styles.statValue}>
                {formatCents(currentMonth.incomeCents)}
              </div>
              <div
                className={`${styles.statChange} ${incomeChange >= 0 ? styles.statChangeUp : styles.statChangeDown}`}
              >
                {incomeChange >= 0 ? '↑' : '↓'} {Math.abs(incomeChange).toFixed(1)}% vs last month
              </div>
            </div>

            <div className={styles.statCard}>
              <div
                className={styles.statCardAccent}
                style={{ background: 'linear-gradient(90deg, #f43f5e, #e11d48)' }}
              />
              <div className={styles.statLabel}>
                <span className={styles.statIcon}>↓</span>
                Monthly Expenses
              </div>
              <div className={styles.statValue}>
                {formatCents(currentMonth.expensesCents)}
              </div>
              <div
                className={`${styles.statChange} ${expenseChange <= 0 ? styles.statChangeUp : styles.statChangeDown}`}
              >
                {expenseChange <= 0 ? '↓' : '↑'} {Math.abs(expenseChange).toFixed(1)}% vs last month
              </div>
            </div>

            <div className={styles.statCard}>
              <div
                className={styles.statCardAccent}
                style={{ background: 'linear-gradient(90deg, #3b82f6, #2563eb)' }}
              />
              <div className={styles.statLabel}>
                <span className={styles.statIcon}>◈</span>
                Savings Rate
              </div>
              <div className={styles.statValue}>
                {currentMonth.incomeCents > 0
                  ? ((currentMonth.netCents / currentMonth.incomeCents) * 100).toFixed(0)
                  : 0}%
              </div>
              <div className={`${styles.statChange} ${styles.statChangeNeutral}`}>
                {formatCents(currentMonth.netCents)} saved this month
              </div>
            </div>
          </div>

          {/* Main split: Recent Transactions + Spending Breakdown */}
          <div className={styles.gridSplit}>
            {/* Recent Transactions */}
            <div className={styles.card}>
              <div className={styles.cardHeader}>
                <span className={styles.cardTitle}>Recent Transactions</span>
                <Link href={'/transactions' as never} className={styles.cardAction}>
                  View all →
                </Link>
              </div>
              <div className={styles.txList}>
                {recentTxs.map((tx) => {
                  const cat = mockCategories.find((c) => c.id === tx.categoryId)
                  const isIncome = isIncomeTransaction(tx)
                  const isTransfer = isTransferTransaction(tx)
                  const isExpense = isExpenseTransaction(tx)
                  return (
                    <div key={tx.id} className={styles.txItem}>
                      <div
                        className={styles.txCategoryIcon}
                        style={{ background: cat ? `${cat.color}18` : undefined }}
                      >
                        {cat?.icon ?? '📦'}
                      </div>
                      <div style={{ flex: 1, minWidth: 0 }}>
                        <div className={styles.txDescription}>{tx.description}</div>
                        <div className={styles.txMeta}>
                          {formatDate(tx.date)}
                          {isExpense && tx.merchant ? ` · ${tx.merchant}` : ''}
                          {isTransfer ? ' · Transfer' : ''}
                        </div>
                      </div>
                      <div className={styles.txAmount}>
                        <div
                          className={`${styles.txAmountValue} ${
                            isIncome
                              ? styles.txAmountIncome
                              : isTransfer
                              ? styles.txAmountTransfer
                              : styles.txAmountExpense
                          }`}
                        >
                          {isIncome ? '+' : isTransfer ? '' : '−'}
                          {formatCents(tx.amountCents)}
                        </div>
                        <div
                          className={`${styles.txStatus} ${
                            tx.status === 'pending'
                              ? styles.txStatusPending
                              : styles.txStatusCleared
                          }`}
                        >
                          {tx.status}
                        </div>
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>

            {/* Spending by Category */}
            <div className={styles.card}>
              <div className={styles.cardHeader}>
                <span className={styles.cardTitle}>Spending Breakdown</span>
                <span className={styles.cardAction}>June</span>
              </div>
              <div className={styles.spendingList}>
                {spendingByCategory.slice(0, 6).map((s) => (
                  <div key={s.category.id} className={styles.spendingItem}>
                    <div className={styles.spendingItemHeader}>
                      <div className={styles.spendingCat}>
                        <span className={styles.spendingIcon}>{s.category.icon}</span>
                        {s.category.name}
                      </div>
                      <div>
                        <span className={styles.spendingAmount}>
                          {formatCents(s.totalCents, true)}
                        </span>
                        <span className={styles.spendingPct}>
                          {s.percentage.toFixed(0)}%
                        </span>
                      </div>
                    </div>
                    <div className={styles.progressBar}>
                      <div
                        className={styles.progressFill}
                        style={{
                          width: `${s.percentage}%`,
                          background: s.category.color,
                          opacity: 0.8,
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Accounts + Monthly chart + Budget */}
          <div className={styles.grid2}>
            {/* Accounts */}
            <div className={styles.card}>
              <div className={styles.cardHeader}>
                <span className={styles.cardTitle}>Accounts</span>
                <a href="#" className={styles.cardAction}>Manage</a>
              </div>
              <div className={styles.accountList}>
                {mockAccounts.map((acc) => {
                  const icons: Record<string, string> = {
                    checking: '🏦',
                    savings: '💰',
                    credit: '💳',
                    investment: '📈',
                  }
                  return (
                    <div key={acc.id} className={styles.accountItem}>
                      <div
                        className={styles.accountIconWrap}
                        style={{ background: `${acc.color}18` }}
                      >
                        {icons[acc.type] ?? '🏦'}
                      </div>
                      <div>
                        <div className={styles.accountName}>{acc.name}</div>
                        <div className={styles.accountSub}>
                          {acc.institution}
                          {acc.lastFour ? ` ···· ${acc.lastFour}` : ''}
                        </div>
                      </div>
                      <div className={styles.accountBalance}>
                        <div
                          className={`${styles.accountBalanceValue} ${
                            acc.balance < 0
                              ? styles.balanceNegative
                              : styles.balancePositive
                          }`}
                        >
                          {formatCents(acc.balance)}
                        </div>
                        <div className={styles.accountBalanceType}>{acc.type}</div>
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>

            {/* Monthly Income vs Expenses Chart + Budget */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
              {/* Bar Chart */}
              <div className={styles.card}>
                <div className={styles.cardHeader}>
                  <span className={styles.cardTitle}>Income vs Expenses</span>
                </div>
                <div className={styles.barChart}>
                  <div className={styles.barChartGridlines}>
                    {[0, 1, 2, 3].map((i) => (
                      <div key={i} className={styles.gridline} />
                    ))}
                  </div>
                  {monthlySummaries.map((m) => {
                    const incomeH =
                      maxBarValue > 0
                        ? Math.max((m.incomeCents / maxBarValue) * 100, 3)
                        : 3
                    const expenseH =
                      maxBarValue > 0
                        ? Math.max((m.expensesCents / maxBarValue) * 100, 3)
                        : 3
                    return (
                      <div key={m.month} className={styles.barGroup}>
                        <div
                          className={`${styles.bar} ${styles.barIncome}`}
                          style={{ height: `${incomeH}%` }}
                          title={`Income: ${formatCents(m.incomeCents)}`}
                        />
                        <div
                          className={`${styles.bar} ${styles.barExpense}`}
                          style={{ height: `${expenseH}%` }}
                          title={`Expenses: ${formatCents(m.expensesCents)}`}
                        />
                        <div className={styles.barLabel}>
                          {formatMonthLabel(m.month).split(' ')[0]}
                        </div>
                      </div>
                    )
                  })}
                </div>
                <div className={styles.barChartLegend}>
                  <div className={styles.legendItem}>
                    <div className={`${styles.legendDot} ${styles.legendDotGreen}`} />
                    Income
                  </div>
                  <div className={styles.legendItem}>
                    <div className={`${styles.legendDot} ${styles.legendDotRed}`} />
                    Expenses
                  </div>
                </div>
              </div>

              {/* Budget Progress */}
              <div className={styles.card}>
                <div className={styles.cardHeader}>
                  <span className={styles.cardTitle}>Budget Progress</span>
                  <span className={styles.cardAction}>June</span>
                </div>
                <div className={styles.budgetList}>
                  {budgetProgress.map((b) => {
                    const fillClass =
                      b.percentage >= 100
                        ? styles.budgetBarFillOver
                        : b.percentage >= 80
                        ? styles.budgetBarFillWarn
                        : styles.budgetBarFillOk
                    const remClass =
                      b.percentage >= 100
                        ? styles.budgetRemainingOver
                        : b.percentage >= 80
                        ? styles.budgetRemainingWarn
                        : styles.budgetRemainingOk
                    return (
                      <div key={b.label} className={styles.budgetItem}>
                        <div className={styles.budgetHeader}>
                          <div className={styles.budgetCat}>
                            {b.category?.icon} {b.label}
                          </div>
                          <div className={styles.budgetValues}>
                            <span>{formatCents(b.spentCents, true)}</span>
                            {' / '}
                            {formatCents(b.budgetCents, true)}
                          </div>
                        </div>
                        <div className={styles.budgetBarBg}>
                          <div
                            className={`${styles.budgetBarFill} ${fillClass}`}
                            style={{ width: `${b.percentage}%` }}
                          />
                        </div>
                        <div className={`${styles.budgetRemaining} ${remClass}`}>
                          {b.remainingCents >= 0
                            ? `${formatCents(b.remainingCents, true)} remaining`
                            : `${formatCents(-b.remainingCents, true)} over budget`}
                        </div>
                      </div>
                    )
                  })}
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}
