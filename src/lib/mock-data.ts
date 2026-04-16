import {
  Account,
  AccountId,
  AccountType,
  Budget,
  BudgetId,
  BudgetPeriod,
  Category,
  CategoryGroup,
  CategoryId,
  Cents,
  Currency,
  Transaction,
  TransactionId,
  TransactionStatus,
  TransactionType,
  User,
  UserId,
} from '@/types/finance';

// ─── User ─────────────────────────────────────────────────────────────────────
export const mockUser: User = {
  id: 'user-1' as UserId,
  name: 'Alex Morgan',
  email: 'alex.morgan@example.com',
  currency: Currency.USD,
};

// ─── Accounts ─────────────────────────────────────────────────────────────────
export const mockAccounts: Account[] = [
  { id: 'acc-1' as AccountId, userId: 'user-1' as UserId, name: 'Main Checking', type: AccountType.Checking, balance: 524750 as Cents, currency: Currency.USD },
  { id: 'acc-2' as AccountId, userId: 'user-1' as UserId, name: 'High-Yield Savings', type: AccountType.Savings, balance: 1230000 as Cents, currency: Currency.USD },
  { id: 'acc-3' as AccountId, userId: 'user-1' as UserId, name: 'Visa Platinum', type: AccountType.CreditCard, balance: -84350 as Cents, currency: Currency.USD },
  { id: 'acc-4' as AccountId, userId: 'user-1' as UserId, name: 'Brokerage', type: AccountType.Investment, balance: 4850000 as Cents, currency: Currency.USD },
  { id: 'acc-5' as AccountId, userId: 'user-1' as UserId, name: 'Wallet', type: AccountType.Cash, balance: 24000 as Cents, currency: Currency.USD },
];

// ─── Categories ───────────────────────────────────────────────────────────────
export const mockCategories: Category[] = [
  { id: 'cat-1' as CategoryId, name: 'Salary', group: CategoryGroup.Income, color: '#22c55e', icon: '💼' },
  { id: 'cat-2' as CategoryId, name: 'Freelance', group: CategoryGroup.Income, color: '#10b981', icon: '💻' },
  { id: 'cat-3' as CategoryId, name: 'Dividends', group: CategoryGroup.Income, color: '#6ee7b7', icon: '📈' },
  { id: 'cat-4' as CategoryId, name: 'Rent', group: CategoryGroup.Housing, color: '#f97316', icon: '🏠' },
  { id: 'cat-5' as CategoryId, name: 'Utilities', group: CategoryGroup.Housing, color: '#fb923c', icon: '💡' },
  { id: 'cat-6' as CategoryId, name: 'Groceries', group: CategoryGroup.Food, color: '#facc15', icon: '🛒' },
  { id: 'cat-7' as CategoryId, name: 'Restaurants', group: CategoryGroup.Food, color: '#fbbf24', icon: '🍽️' },
  { id: 'cat-8' as CategoryId, name: 'Coffee', group: CategoryGroup.Food, color: '#f59e0b', icon: '☕' },
  { id: 'cat-9' as CategoryId, name: 'Gas', group: CategoryGroup.Transport, color: '#60a5fa', icon: '⛽' },
  { id: 'cat-10' as CategoryId, name: 'Public Transit', group: CategoryGroup.Transport, color: '#3b82f6', icon: '🚇' },
  { id: 'cat-11' as CategoryId, name: 'Rideshare', group: CategoryGroup.Transport, color: '#2563eb', icon: '🚗' },
  { id: 'cat-12' as CategoryId, name: 'Doctor', group: CategoryGroup.Health, color: '#f43f5e', icon: '🏥' },
  { id: 'cat-13' as CategoryId, name: 'Pharmacy', group: CategoryGroup.Health, color: '#fb7185', icon: '💊' },
  { id: 'cat-14' as CategoryId, name: 'Gym', group: CategoryGroup.Health, color: '#e11d48', icon: '🏋️' },
  { id: 'cat-15' as CategoryId, name: 'Streaming', group: CategoryGroup.Entertainment, color: '#a855f7', icon: '📺' },
  { id: 'cat-16' as CategoryId, name: 'Games', group: CategoryGroup.Entertainment, color: '#9333ea', icon: '🎮' },
  { id: 'cat-17' as CategoryId, name: 'Concerts', group: CategoryGroup.Entertainment, color: '#7c3aed', icon: '🎵' },
  { id: 'cat-18' as CategoryId, name: 'Clothing', group: CategoryGroup.Shopping, color: '#ec4899', icon: '👗' },
  { id: 'cat-19' as CategoryId, name: 'Electronics', group: CategoryGroup.Shopping, color: '#db2777', icon: '📱' },
  { id: 'cat-20' as CategoryId, name: 'Home & Garden', group: CategoryGroup.Shopping, color: '#be185d', icon: '🌿' },
  { id: 'cat-21' as CategoryId, name: 'Emergency Fund', group: CategoryGroup.Savings, color: '#14b8a6', icon: '🔒' },
  { id: 'cat-22' as CategoryId, name: 'Vacation Fund', group: CategoryGroup.Savings, color: '#0d9488', icon: '✈️' },
  { id: 'cat-23' as CategoryId, name: 'Internet', group: CategoryGroup.Housing, color: '#f97316', icon: '🌐' },
  { id: 'cat-24' as CategoryId, name: 'Insurance', group: CategoryGroup.Other, color: '#64748b', icon: '🛡️' },
  { id: 'cat-25' as CategoryId, name: 'Subscriptions', group: CategoryGroup.Other, color: '#475569', icon: '📦' },
];

// ─── Transactions (50, Jan–Jun 2024) ─────────────────────────────────────────
export const mockTransactions: Transaction[] = [
  // January 2024
  { id: 'tx-1' as TransactionId, type: TransactionType.Income, date: '2024-01-01', amount: 580000 as Cents, accountId: 'acc-1' as AccountId, categoryId: 'cat-1' as CategoryId, description: 'Monthly Salary', source: 'Employer', status: TransactionStatus.Cleared },
  { id: 'tx-2' as TransactionId, type: TransactionType.Expense, date: '2024-01-02', amount: 195000 as Cents, accountId: 'acc-1' as AccountId, categoryId: 'cat-4' as CategoryId, description: 'Rent Payment', merchant: 'City Apartments', status: TransactionStatus.Cleared },
  { id: 'tx-3' as TransactionId, type: TransactionType.Expense, date: '2024-01-05', amount: 8420 as Cents, accountId: 'acc-3' as AccountId, categoryId: 'cat-6' as CategoryId, description: 'Weekly Groceries', merchant: 'Whole Foods', status: TransactionStatus.Cleared },
  { id: 'tx-4' as TransactionId, type: TransactionType.Expense, date: '2024-01-07', amount: 1450 as Cents, accountId: 'acc-3' as AccountId, categoryId: 'cat-8' as CategoryId, description: 'Morning Coffee', merchant: 'Blue Bottle Coffee', status: TransactionStatus.Cleared },
  { id: 'tx-5' as TransactionId, type: TransactionType.Expense, date: '2024-01-10', amount: 4500 as Cents, accountId: 'acc-3' as AccountId, categoryId: 'cat-7' as CategoryId, description: 'Dinner Out', merchant: 'The Italian Place', status: TransactionStatus.Cleared },
  { id: 'tx-6' as TransactionId, type: TransactionType.Expense, date: '2024-01-12', amount: 1299 as Cents, accountId: 'acc-3' as AccountId, categoryId: 'cat-15' as CategoryId, description: 'Netflix', merchant: 'Netflix', status: TransactionStatus.Cleared },
  { id: 'tx-7' as TransactionId, type: TransactionType.Income, date: '2024-01-15', amount: 75000 as Cents, accountId: 'acc-1' as AccountId, categoryId: 'cat-2' as CategoryId, description: 'Website Project', source: 'Acme Corp', status: TransactionStatus.Cleared },
  { id: 'tx-8' as TransactionId, type: TransactionType.Expense, date: '2024-01-18', amount: 6200 as Cents, accountId: 'acc-3' as AccountId, categoryId: 'cat-6' as CategoryId, description: 'Grocery Run', merchant: 'Trader Joe\'s', status: TransactionStatus.Cleared },
  { id: 'tx-9' as TransactionId, type: TransactionType.Expense, date: '2024-01-20', amount: 3500 as Cents, accountId: 'acc-5' as AccountId, categoryId: 'cat-10' as CategoryId, description: 'Monthly Transit Pass', merchant: 'City Transit', status: TransactionStatus.Cleared },
  { id: 'tx-10' as TransactionId, type: TransactionType.Expense, date: '2024-01-25', amount: 9800 as Cents, accountId: 'acc-3' as AccountId, categoryId: 'cat-5' as CategoryId, description: 'Electric Bill', merchant: 'Power Co.', status: TransactionStatus.Cleared },
  // February 2024
  { id: 'tx-11' as TransactionId, type: TransactionType.Income, date: '2024-02-01', amount: 580000 as Cents, accountId: 'acc-1' as AccountId, categoryId: 'cat-1' as CategoryId, description: 'Monthly Salary', source: 'Employer', status: TransactionStatus.Cleared },
  { id: 'tx-12' as TransactionId, type: TransactionType.Expense, date: '2024-02-01', amount: 195000 as Cents, accountId: 'acc-1' as AccountId, categoryId: 'cat-4' as CategoryId, description: 'Rent Payment', merchant: 'City Apartments', status: TransactionStatus.Cleared },
  { id: 'tx-13' as TransactionId, type: TransactionType.Expense, date: '2024-02-03', amount: 12400 as Cents, accountId: 'acc-3' as AccountId, categoryId: 'cat-18' as CategoryId, description: 'Winter Jacket', merchant: 'North Face', status: TransactionStatus.Cleared },
  { id: 'tx-14' as TransactionId, type: TransactionType.Expense, date: '2024-02-08', amount: 7800 as Cents, accountId: 'acc-3' as AccountId, categoryId: 'cat-6' as CategoryId, description: 'Groceries', merchant: 'Costco', status: TransactionStatus.Cleared },
  { id: 'tx-15' as TransactionId, type: TransactionType.Expense, date: '2024-02-14', amount: 8900 as Cents, accountId: 'acc-3' as AccountId, categoryId: 'cat-7' as CategoryId, description: "Valentine's Dinner", merchant: 'Le Petit Bistro', status: TransactionStatus.Cleared },
  { id: 'tx-16' as TransactionId, type: TransactionType.Transfer, date: '2024-02-15', amount: 50000 as Cents, accountId: 'acc-1' as AccountId, categoryId: 'cat-21' as CategoryId, description: 'Emergency Fund Transfer', toAccountId: 'acc-2' as AccountId, status: TransactionStatus.Cleared },
  { id: 'tx-17' as TransactionId, type: TransactionType.Expense, date: '2024-02-18', amount: 4200 as Cents, accountId: 'acc-3' as AccountId, categoryId: 'cat-9' as CategoryId, description: 'Gas Station', merchant: 'Shell', status: TransactionStatus.Cleared },
  { id: 'tx-18' as TransactionId, type: TransactionType.Expense, date: '2024-02-22', amount: 2500 as Cents, accountId: 'acc-3' as AccountId, categoryId: 'cat-13' as CategoryId, description: 'Pharmacy', merchant: 'CVS', status: TransactionStatus.Cleared },
  // March 2024
  { id: 'tx-19' as TransactionId, type: TransactionType.Income, date: '2024-03-01', amount: 580000 as Cents, accountId: 'acc-1' as AccountId, categoryId: 'cat-1' as CategoryId, description: 'Monthly Salary', source: 'Employer', status: TransactionStatus.Cleared },
  { id: 'tx-20' as TransactionId, type: TransactionType.Expense, date: '2024-03-01', amount: 195000 as Cents, accountId: 'acc-1' as AccountId, categoryId: 'cat-4' as CategoryId, description: 'Rent Payment', merchant: 'City Apartments', status: TransactionStatus.Cleared },
  { id: 'tx-21' as TransactionId, type: TransactionType.Income, date: '2024-03-05', amount: 32000 as Cents, accountId: 'acc-1' as AccountId, categoryId: 'cat-3' as CategoryId, description: 'Q1 Dividends', source: 'Vanguard', status: TransactionStatus.Cleared },
  { id: 'tx-22' as TransactionId, type: TransactionType.Expense, date: '2024-03-07', amount: 9900 as Cents, accountId: 'acc-3' as AccountId, categoryId: 'cat-6' as CategoryId, description: 'Weekly Groceries', merchant: 'Whole Foods', status: TransactionStatus.Cleared },
  { id: 'tx-23' as TransactionId, type: TransactionType.Expense, date: '2024-03-10', amount: 5000 as Cents, accountId: 'acc-3' as AccountId, categoryId: 'cat-14' as CategoryId, description: 'Gym Membership', merchant: 'Equinox', status: TransactionStatus.Cleared },
  { id: 'tx-24' as TransactionId, type: TransactionType.Expense, date: '2024-03-15', amount: 35000 as Cents, accountId: 'acc-3' as AccountId, categoryId: 'cat-19' as CategoryId, description: 'New Headphones', merchant: 'Apple Store', status: TransactionStatus.Cleared },
  { id: 'tx-25' as TransactionId, type: TransactionType.Expense, date: '2024-03-20', amount: 6000 as Cents, accountId: 'acc-3' as AccountId, categoryId: 'cat-17' as CategoryId, description: 'Concert Tickets', merchant: 'Ticketmaster', status: TransactionStatus.Cleared },
  { id: 'tx-26' as TransactionId, type: TransactionType.Expense, date: '2024-03-28', amount: 11200 as Cents, accountId: 'acc-3' as AccountId, categoryId: 'cat-5' as CategoryId, description: 'Water & Gas Bill', merchant: 'Utility Co.', status: TransactionStatus.Cleared },
  // April 2024
  { id: 'tx-27' as TransactionId, type: TransactionType.Income, date: '2024-04-01', amount: 580000 as Cents, accountId: 'acc-1' as AccountId, categoryId: 'cat-1' as CategoryId, description: 'Monthly Salary', source: 'Employer', status: TransactionStatus.Cleared },
  { id: 'tx-28' as TransactionId, type: TransactionType.Expense, date: '2024-04-01', amount: 195000 as Cents, accountId: 'acc-1' as AccountId, categoryId: 'cat-4' as CategoryId, description: 'Rent Payment', merchant: 'City Apartments', status: TransactionStatus.Cleared },
  { id: 'tx-29' as TransactionId, type: TransactionType.Income, date: '2024-04-08', amount: 120000 as Cents, accountId: 'acc-1' as AccountId, categoryId: 'cat-2' as CategoryId, description: 'App Development Contract', source: 'Startup Inc.', status: TransactionStatus.Cleared },
  { id: 'tx-30' as TransactionId, type: TransactionType.Expense, date: '2024-04-10', amount: 8100 as Cents, accountId: 'acc-3' as AccountId, categoryId: 'cat-6' as CategoryId, description: 'Groceries', merchant: 'Safeway', status: TransactionStatus.Cleared },
  { id: 'tx-31' as TransactionId, type: TransactionType.Expense, date: '2024-04-12', amount: 14500 as Cents, accountId: 'acc-3' as AccountId, categoryId: 'cat-24' as CategoryId, description: 'Car Insurance', merchant: 'State Farm', status: TransactionStatus.Cleared },
  { id: 'tx-32' as TransactionId, type: TransactionType.Transfer, date: '2024-04-15', amount: 100000 as Cents, accountId: 'acc-1' as AccountId, categoryId: 'cat-22' as CategoryId, description: 'Vacation Savings', toAccountId: 'acc-2' as AccountId, status: TransactionStatus.Cleared },
  { id: 'tx-33' as TransactionId, type: TransactionType.Expense, date: '2024-04-18', amount: 3200 as Cents, accountId: 'acc-3' as AccountId, categoryId: 'cat-11' as CategoryId, description: 'Airport Ride', merchant: 'Uber', status: TransactionStatus.Cleared },
  // May 2024
  { id: 'tx-34' as TransactionId, type: TransactionType.Income, date: '2024-05-01', amount: 580000 as Cents, accountId: 'acc-1' as AccountId, categoryId: 'cat-1' as CategoryId, description: 'Monthly Salary', source: 'Employer', status: TransactionStatus.Cleared },
  { id: 'tx-35' as TransactionId, type: TransactionType.Expense, date: '2024-05-01', amount: 195000 as Cents, accountId: 'acc-1' as AccountId, categoryId: 'cat-4' as CategoryId, description: 'Rent Payment', merchant: 'City Apartments', status: TransactionStatus.Cleared },
  { id: 'tx-36' as TransactionId, type: TransactionType.Expense, date: '2024-05-05', amount: 22000 as Cents, accountId: 'acc-3' as AccountId, categoryId: 'cat-20' as CategoryId, description: 'Patio Furniture', merchant: 'Crate & Barrel', status: TransactionStatus.Cleared },
  { id: 'tx-37' as TransactionId, type: TransactionType.Expense, date: '2024-05-09', amount: 7400 as Cents, accountId: 'acc-3' as AccountId, categoryId: 'cat-6' as CategoryId, description: 'Groceries', merchant: 'Whole Foods', status: TransactionStatus.Cleared },
  { id: 'tx-38' as TransactionId, type: TransactionType.Expense, date: '2024-05-15', amount: 5500 as Cents, accountId: 'acc-3' as AccountId, categoryId: 'cat-7' as CategoryId, description: 'Birthday Dinner', merchant: 'Nobu', status: TransactionStatus.Cleared },
  { id: 'tx-39' as TransactionId, type: TransactionType.Expense, date: '2024-05-20', amount: 1099 as Cents, accountId: 'acc-3' as AccountId, categoryId: 'cat-16' as CategoryId, description: 'Xbox Game Pass', merchant: 'Microsoft', status: TransactionStatus.Cleared },
  { id: 'tx-40' as TransactionId, type: TransactionType.Expense, date: '2024-05-25', amount: 49900 as Cents, accountId: 'acc-1' as AccountId, categoryId: 'cat-12' as CategoryId, description: 'Annual Physical', merchant: 'Medical Center', status: TransactionStatus.Pending },
  { id: 'tx-41' as TransactionId, type: TransactionType.Expense, date: '2024-05-28', amount: 8900 as Cents, accountId: 'acc-3' as AccountId, categoryId: 'cat-23' as CategoryId, description: 'Internet Bill', merchant: 'Comcast', status: TransactionStatus.Cleared },
  // June 2024
  { id: 'tx-42' as TransactionId, type: TransactionType.Income, date: '2024-06-01', amount: 580000 as Cents, accountId: 'acc-1' as AccountId, categoryId: 'cat-1' as CategoryId, description: 'Monthly Salary', source: 'Employer', status: TransactionStatus.Cleared },
  { id: 'tx-43' as TransactionId, type: TransactionType.Expense, date: '2024-06-01', amount: 195000 as Cents, accountId: 'acc-1' as AccountId, categoryId: 'cat-4' as CategoryId, description: 'Rent Payment', merchant: 'City Apartments', status: TransactionStatus.Cleared },
  { id: 'tx-44' as TransactionId, type: TransactionType.Income, date: '2024-06-05', amount: 90000 as Cents, accountId: 'acc-1' as AccountId, categoryId: 'cat-2' as CategoryId, description: 'Consulting Project', source: 'Global Tech', status: TransactionStatus.Cleared },
  { id: 'tx-45' as TransactionId, type: TransactionType.Income, date: '2024-06-10', amount: 41500 as Cents, accountId: 'acc-4' as AccountId, categoryId: 'cat-3' as CategoryId, description: 'Q2 Dividends', source: 'Fidelity', status: TransactionStatus.Cleared },
  { id: 'tx-46' as TransactionId, type: TransactionType.Expense, date: '2024-06-12', amount: 9200 as Cents, accountId: 'acc-3' as AccountId, categoryId: 'cat-6' as CategoryId, description: 'Groceries', merchant: 'Trader Joe\'s', status: TransactionStatus.Cleared },
  { id: 'tx-47' as TransactionId, type: TransactionType.Expense, date: '2024-06-15', amount: 145000 as Cents, accountId: 'acc-3' as AccountId, categoryId: 'cat-18' as CategoryId, description: 'Summer Wardrobe', merchant: 'Bloomingdale\'s', status: TransactionStatus.Pending },
  { id: 'tx-48' as TransactionId, type: TransactionType.Expense, date: '2024-06-20', amount: 6800 as Cents, accountId: 'acc-3' as AccountId, categoryId: 'cat-7' as CategoryId, description: 'Team Lunch', merchant: 'Sweetgreen', status: TransactionStatus.Cleared },
  { id: 'tx-49' as TransactionId, type: TransactionType.Transfer, date: '2024-06-25', amount: 200000 as Cents, accountId: 'acc-1' as AccountId, categoryId: 'cat-22' as CategoryId, description: 'Europe Trip Fund', toAccountId: 'acc-2' as AccountId, status: TransactionStatus.Cleared },
  { id: 'tx-50' as TransactionId, type: TransactionType.Expense, date: '2024-06-28', amount: 4500 as Cents, accountId: 'acc-3' as AccountId, categoryId: 'cat-25' as CategoryId, description: 'Annual Subscriptions', merchant: 'Various', status: TransactionStatus.Pending },
];

// ─── Budgets ──────────────────────────────────────────────────────────────────
export const mockBudgets: Budget[] = [
  { id: 'bud-1' as BudgetId, userId: 'user-1' as UserId, categoryId: 'cat-4' as CategoryId, limitCents: 200000 as Cents, period: BudgetPeriod.Monthly, name: 'Rent' },
  { id: 'bud-2' as BudgetId, userId: 'user-1' as UserId, categoryId: 'cat-6' as CategoryId, limitCents: 30000 as Cents, period: BudgetPeriod.Monthly, name: 'Groceries' },
  { id: 'bud-3' as BudgetId, userId: 'user-1' as UserId, categoryId: 'cat-7' as CategoryId, limitCents: 20000 as Cents, period: BudgetPeriod.Monthly, name: 'Dining Out' },
  { id: 'bud-4' as BudgetId, userId: 'user-1' as UserId, categoryId: 'cat-9' as CategoryId, limitCents: 8000 as Cents, period: BudgetPeriod.Monthly, name: 'Gas' },
  { id: 'bud-5' as BudgetId, userId: 'user-1' as UserId, categoryId: 'cat-15' as CategoryId, limitCents: 3000 as Cents, period: BudgetPeriod.Monthly, name: 'Streaming' },
  { id: 'bud-6' as BudgetId, userId: 'user-1' as UserId, categoryId: 'cat-18' as CategoryId, limitCents: 25000 as Cents, period: BudgetPeriod.Monthly, name: 'Clothing' },
  { id: 'bud-7' as BudgetId, userId: 'user-1' as UserId, categoryId: 'cat-5' as CategoryId, limitCents: 15000 as Cents, period: BudgetPeriod.Monthly, name: 'Utilities' },
  { id: 'bud-8' as BudgetId, userId: 'user-1' as UserId, categoryId: 'cat-14' as CategoryId, limitCents: 6000 as Cents, period: BudgetPeriod.Monthly, name: 'Gym' },
];
