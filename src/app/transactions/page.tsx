'use client';

export const dynamic = 'force-dynamic';

import { useState, useMemo } from 'react';
import {
  mockTransactions,
  mockAccounts,
  mockCategories,
} from '@/lib/mock-data';
import {
  filterTransactions,
  sortTransactions,
  getTotals,
  formatCents,
  formatDate,
  getCategoryById,
  getAccountById,
} from '@/lib/data-utils';
import {
  Transaction,
  TransactionType,
  TransactionStatus,
  isIncomeTransaction,
  isExpenseTransaction,
  isTransferTransaction,
  AccountId,
  CategoryId,
} from '@/types/finance';
import styles from './transactions.module.css';

type SortBy = 'date' | 'amount';
type SortDir = 'asc' | 'desc';
type TypeFilter = 'all' | 'income' | 'expense' | 'transfer';

export default function TransactionsPage() {
  const [search, setSearch] = useState('');
  const [typeFilter, setTypeFilter] = useState<TypeFilter>('all');
  const [categoryFilter, setCategoryFilter] = useState<string>('all');
  const [accountFilter, setAccountFilter] = useState<string>('all');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [sortBy, setSortBy] = useState<SortBy>('date');
  const [sortDir, setSortDir] = useState<SortDir>('desc');
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const filtered = useMemo(() => {
    const f = filterTransactions(mockTransactions, {
      type: typeFilter === 'all' ? 'all' : typeFilter,
      categoryId: categoryFilter === 'all' ? 'all' : (categoryFilter as CategoryId),
      accountId: accountFilter === 'all' ? 'all' : (accountFilter as AccountId),
      search,
      startDate: startDate || undefined,
      endDate: endDate || undefined,
    });
    return sortTransactions(f, sortBy, sortDir);
  }, [search, typeFilter, categoryFilter, accountFilter, startDate, endDate, sortBy, sortDir]);

  const totals = useMemo(() => getTotals(filtered), [filtered]);
  const selected = selectedId ? filtered.find((t) => t.id === selectedId) ?? null : null;

  function toggleSort(col: SortBy) {
    if (sortBy === col) setSortDir((d) => (d === 'asc' ? 'desc' : 'asc'));
    else { setSortBy(col); setSortDir('desc'); }
  }

  function clearFilters() {
    setSearch('');
    setTypeFilter('all');
    setCategoryFilter('all');
    setAccountFilter('all');
    setStartDate('');
    setEndDate('');
  }

  const hasFilters = search || typeFilter !== 'all' || categoryFilter !== 'all' || accountFilter !== 'all' || startDate || endDate;

  return (
    <div className={styles.page}>
      {/* Header */}
      <header className={styles.header}>
        <div className={styles.headerInner}>
          <div className={styles.headerTitle}>
            <span className={styles.headerIcon}>◈</span>
            <div>
              <h1 className={styles.title}>Transactions</h1>
              <p className={styles.subtitle}>Jan – Jun 2024</p>
            </div>
          </div>
          <div className={styles.summaryCards}>
            <SummaryCard label="Income" value={totals.income} type="income" count={filtered.filter(t => t.type === TransactionType.Income).length} />
            <SummaryCard label="Expenses" value={totals.expenses} type="expense" count={filtered.filter(t => t.type === TransactionType.Expense).length} />
            <SummaryCard label="Net" value={totals.net} type={totals.net >= 0 ? 'income' : 'expense'} count={filtered.length} isNet />
          </div>
        </div>
      </header>

      <div className={styles.body}>
        {/* Filters */}
        <aside className={styles.sidebar}>
          <div className={styles.filterSection}>
            <label className={styles.filterLabel}>Search</label>
            <div className={styles.searchWrap}>
              <span className={styles.searchIcon}>⌕</span>
              <input
                className={styles.searchInput}
                type="text"
                placeholder="Description, merchant…"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
              {search && (
                <button className={styles.clearBtn} onClick={() => setSearch('')}>×</button>
              )}
            </div>
          </div>

          <div className={styles.filterSection}>
            <label className={styles.filterLabel}>Type</label>
            <div className={styles.typeToggle}>
              {(['all', 'income', 'expense', 'transfer'] as TypeFilter[]).map((t) => (
                <button
                  key={t}
                  className={`${styles.typeBtn} ${typeFilter === t ? styles.typeBtnActive : ''} ${styles[`type_${t}`]}`}
                  onClick={() => setTypeFilter(t)}
                >
                  {t === 'all' ? 'All' : t === 'income' ? '↑ Income' : t === 'expense' ? '↓ Expense' : '⇄ Transfer'}
                </button>
              ))}
            </div>
          </div>

          <div className={styles.filterSection}>
            <label className={styles.filterLabel}>Account</label>
            <select
              className={styles.select}
              value={accountFilter}
              onChange={(e) => setAccountFilter(e.target.value)}
            >
              <option value="all">All accounts</option>
              {mockAccounts.map((a) => (
                <option key={a.id} value={a.id}>{a.name}</option>
              ))}
            </select>
          </div>

          <div className={styles.filterSection}>
            <label className={styles.filterLabel}>Category</label>
            <select
              className={styles.select}
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
            >
              <option value="all">All categories</option>
              {mockCategories.map((c) => (
                <option key={c.id} value={c.id}>{c.icon} {c.name}</option>
              ))}
            </select>
          </div>

          <div className={styles.filterSection}>
            <label className={styles.filterLabel}>Date range</label>
            <input
              className={styles.dateInput}
              type="date"
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
              placeholder="From"
            />
            <input
              className={`${styles.dateInput} ${styles.dateInputEnd}`}
              type="date"
              value={endDate}
              onChange={(e) => setEndDate(e.target.value)}
              placeholder="To"
            />
          </div>

          {hasFilters && (
            <button className={styles.clearAllBtn} onClick={clearFilters}>
              ✕ Clear all filters
            </button>
          )}
        </aside>

        {/* Table */}
        <main className={styles.main}>
          <div className={styles.tableHeader}>
            <span className={styles.resultCount}>
              {filtered.length} transaction{filtered.length !== 1 ? 's' : ''}
            </span>
            <div className={styles.sortButtons}>
              <span className={styles.sortLabel}>Sort:</span>
              <button
                className={`${styles.sortBtn} ${sortBy === 'date' ? styles.sortBtnActive : ''}`}
                onClick={() => toggleSort('date')}
              >
                Date {sortBy === 'date' && (sortDir === 'desc' ? '↓' : '↑')}
              </button>
              <button
                className={`${styles.sortBtn} ${sortBy === 'amount' ? styles.sortBtnActive : ''}`}
                onClick={() => toggleSort('amount')}
              >
                Amount {sortBy === 'amount' && (sortDir === 'desc' ? '↓' : '↑')}
              </button>
            </div>
          </div>

          {filtered.length === 0 ? (
            <div className={styles.empty}>
              <span className={styles.emptyIcon}>◌</span>
              <p>No transactions match your filters.</p>
              <button className={styles.clearAllBtn} onClick={clearFilters}>Clear filters</button>
            </div>
          ) : (
            <ul className={styles.list}>
              {filtered.map((tx) => (
                <TransactionRow
                  key={tx.id}
                  transaction={tx}
                  isSelected={selectedId === tx.id}
                  onClick={() => setSelectedId(selectedId === tx.id ? null : tx.id)}
                />
              ))}
            </ul>
          )}
        </main>

        {/* Detail Panel */}
        {selected && (
          <DetailPanel transaction={selected} onClose={() => setSelectedId(null)} />
        )}
      </div>
    </div>
  );
}

// ─── Sub-components ───────────────────────────────────────────────────────────

function SummaryCard({
  label, value, type, count, isNet,
}: {
  label: string;
  value: number;
  type: 'income' | 'expense';
  count: number;
  isNet?: boolean;
}) {
  const sign = isNet ? (value >= 0 ? '+' : '') : type === 'income' ? '+' : '-';
  const absVal = Math.abs(value);
  return (
    <div className={`${styles.summaryCard} ${styles[`summary_${type}`]}`}>
      <span className={styles.summaryLabel}>{label}</span>
      <span className={styles.summaryValue}>
        {sign}{formatCents(absVal)}
      </span>
      <span className={styles.summaryCount}>{count} txn{count !== 1 ? 's' : ''}</span>
    </div>
  );
}

function TransactionRow({
  transaction: tx,
  isSelected,
  onClick,
}: {
  transaction: Transaction;
  isSelected: boolean;
  onClick: () => void;
}) {
  const category = getCategoryById(tx.categoryId);
  const account = getAccountById(tx.accountId);
  const isIncome = isIncomeTransaction(tx);
  const isTransfer = isTransferTransaction(tx);

  const subtitle = isIncomeTransaction(tx)
    ? tx.source
    : isExpenseTransaction(tx)
    ? tx.merchant
    : account?.name ?? 'Transfer';

  return (
    <li
      className={`${styles.row} ${isSelected ? styles.rowSelected : ''}`}
      onClick={onClick}
    >
      <div className={styles.rowIcon} style={{ background: `${category?.color}22`, color: category?.color }}>
        {category?.icon ?? '📦'}
      </div>
      <div className={styles.rowContent}>
        <span className={styles.rowDescription}>{tx.description}</span>
        <span className={styles.rowMeta}>
          <span className={styles.rowCategory}>{category?.name}</span>
          <span className={styles.rowDot}>·</span>
          <span className={styles.rowAccount}>{subtitle}</span>
          {tx.status === TransactionStatus.Pending && (
            <span className={styles.pendingBadge}>Pending</span>
          )}
        </span>
      </div>
      <div className={styles.rowRight}>
        <span
          className={`${styles.rowAmount} ${
            isIncome ? styles.amountIncome : isTransfer ? styles.amountTransfer : styles.amountExpense
          }`}
        >
          {isIncome ? '+' : isTransfer ? '⇄' : '−'}{formatCents(tx.amount)}
        </span>
        <span className={styles.rowDate}>{formatDate(tx.date)}</span>
      </div>
    </li>
  );
}

function DetailPanel({
  transaction: tx,
  onClose,
}: {
  transaction: Transaction;
  onClose: () => void;
}) {
  const category = getCategoryById(tx.categoryId);
  const account = getAccountById(tx.accountId);
  const toAccount = isTransferTransaction(tx) ? getAccountById(tx.toAccountId) : null;
  const isIncome = isIncomeTransaction(tx);
  const isTransfer = isTransferTransaction(tx);

  return (
    <div className={styles.detail}>
      <button className={styles.detailClose} onClick={onClose}>×</button>
      <div className={styles.detailIcon} style={{ background: `${category?.color}22`, color: category?.color }}>
        {category?.icon ?? '📦'}
      </div>
      <div className={styles.detailAmount}>
        <span className={`${styles.detailAmountValue} ${
          isIncome ? styles.amountIncome : isTransfer ? styles.amountTransfer : styles.amountExpense
        }`}>
          {isIncome ? '+' : isTransfer ? '⇄' : '−'}{formatCents(tx.amount)}
        </span>
      </div>
      <h3 className={styles.detailTitle}>{tx.description}</h3>

      <dl className={styles.detailList}>
        <div className={styles.detailRow}>
          <dt>Date</dt>
          <dd>{formatDate(tx.date)}</dd>
        </div>
        <div className={styles.detailRow}>
          <dt>Type</dt>
          <dd className={styles.detailType}>
            <span className={`${styles.typePill} ${
              isIncome ? styles.pillIncome : isTransfer ? styles.pillTransfer : styles.pillExpense
            }`}>
              {tx.type}
            </span>
          </dd>
        </div>
        <div className={styles.detailRow}>
          <dt>Status</dt>
          <dd>
            <span className={`${styles.statusPill} ${
              tx.status === TransactionStatus.Pending ? styles.statusPending : styles.statusCleared
            }`}>
              {tx.status}
            </span>
          </dd>
        </div>
        <div className={styles.detailRow}>
          <dt>Category</dt>
          <dd>{category?.name ?? '—'}</dd>
        </div>
        <div className={styles.detailRow}>
          <dt>Account</dt>
          <dd>{account?.name ?? '—'}</dd>
        </div>
        {isIncomeTransaction(tx) && (
          <div className={styles.detailRow}>
            <dt>Source</dt>
            <dd>{tx.source}</dd>
          </div>
        )}
        {isExpenseTransaction(tx) && (
          <div className={styles.detailRow}>
            <dt>Merchant</dt>
            <dd>{tx.merchant}</dd>
          </div>
        )}
        {isTransfer && toAccount && (
          <div className={styles.detailRow}>
            <dt>To Account</dt>
            <dd>{toAccount.name}</dd>
          </div>
        )}
        {tx.notes && (
          <div className={styles.detailRow}>
            <dt>Notes</dt>
            <dd>{tx.notes}</dd>
          </div>
        )}
      </dl>
    </div>
  );
}
