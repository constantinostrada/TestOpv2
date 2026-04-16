import {
  Account,
  AccountId,
  AccountType,
  Category,
  CategoryId,
  CategoryGroup,
  Cents,
  Transaction,
  TransactionId,
  TransactionStatus,
} from '@/types/finance'

// ─── Accounts ────────────────────────────────────────────────────────────────
export const mockAccounts: Account[] = [
  {
    id: 'acc_001' as AccountId,
    name: 'Main Checking',
    type: AccountType.CHECKING,
    balance: 847532 as Cents,
    currency: 'USD',
    institution: 'Chase Bank',
    lastFour: '4821',
    color: '#3B82F6',
  },
  {
    id: 'acc_002' as AccountId,
    name: 'High-Yield Savings',
    type: AccountType.SAVINGS,
    balance: 2340000 as Cents,
    currency: 'USD',
    institution: 'Marcus',
    lastFour: '9304',
    color: '#10B981',
  },
  {
    id: 'acc_003' as AccountId,
    name: 'Rewards Credit Card',
    type: AccountType.CREDIT,
    balance: -124800 as Cents,
    currency: 'USD',
    institution: 'Chase',
    lastFour: '7732',
    color: '#F59E0B',
  },
  {
    id: 'acc_004' as AccountId,
    name: 'Brokerage',
    type: AccountType.INVESTMENT,
    balance: 5120000 as Cents,
    currency: 'USD',
    institution: 'Fidelity',
    lastFour: '1190',
    color: '#8B5CF6',
  },
]

// ─── Categories ───────────────────────────────────────────────────────────────
export const mockCategories: Category[] = [
  { id: 'cat_salary' as CategoryId, name: 'Salary', group: CategoryGroup.INCOME, icon: '💼', color: '#10B981' },
  { id: 'cat_freelance' as CategoryId, name: 'Freelance', group: CategoryGroup.INCOME, icon: '💻', color: '#34D399' },
  { id: 'cat_rent' as CategoryId, name: 'Rent', group: CategoryGroup.HOUSING, icon: '🏠', color: '#6366F1' },
  { id: 'cat_groceries' as CategoryId, name: 'Groceries', group: CategoryGroup.FOOD, icon: '🛒', color: '#F59E0B' },
  { id: 'cat_dining' as CategoryId, name: 'Dining Out', group: CategoryGroup.FOOD, icon: '🍽️', color: '#EF4444' },
  { id: 'cat_transport' as CategoryId, name: 'Transport', group: CategoryGroup.TRANSPORT, icon: '🚗', color: '#3B82F6' },
  { id: 'cat_health' as CategoryId, name: 'Health', group: CategoryGroup.HEALTH, icon: '💊', color: '#EC4899' },
  { id: 'cat_subscriptions' as CategoryId, name: 'Subscriptions', group: CategoryGroup.ENTERTAINMENT, icon: '📺', color: '#8B5CF6' },
  { id: 'cat_shopping' as CategoryId, name: 'Shopping', group: CategoryGroup.SHOPPING, icon: '🛍️', color: '#F97316' },
  { id: 'cat_utilities' as CategoryId, name: 'Utilities', group: CategoryGroup.UTILITIES, icon: '⚡', color: '#06B6D4' },
  { id: 'cat_savings' as CategoryId, name: 'Savings', group: CategoryGroup.SAVINGS, icon: '🏦', color: '#14B8A6' },
  { id: 'cat_other' as CategoryId, name: 'Other', group: CategoryGroup.OTHER, icon: '📦', color: '#9CA3AF' },
]

// ─── Transactions (last 3 months) ─────────────────────────────────────────────
export const mockTransactions: Transaction[] = [
  // April 2024 - Income
  { id: 'tx_001' as TransactionId, type: 'income', date: '2024-04-01', amountCents: 620000 as Cents, description: 'Monthly Salary', status: TransactionStatus.CLEARED, categoryId: 'cat_salary' as CategoryId, accountId: 'acc_001' as AccountId },
  { id: 'tx_002' as TransactionId, type: 'income', date: '2024-04-15', amountCents: 85000 as Cents, description: 'Freelance Project', status: TransactionStatus.CLEARED, categoryId: 'cat_freelance' as CategoryId, accountId: 'acc_001' as AccountId },
  // April 2024 - Expenses
  { id: 'tx_003' as TransactionId, type: 'expense', date: '2024-04-01', amountCents: 195000 as Cents, description: 'Rent Payment', status: TransactionStatus.CLEARED, categoryId: 'cat_rent' as CategoryId, accountId: 'acc_001' as AccountId, merchant: 'landlord' },
  { id: 'tx_004' as TransactionId, type: 'expense', date: '2024-04-03', amountCents: 13490 as Cents, description: 'Weekly Groceries', status: TransactionStatus.CLEARED, categoryId: 'cat_groceries' as CategoryId, accountId: 'acc_003' as AccountId, merchant: 'Whole Foods' },
  { id: 'tx_005' as TransactionId, type: 'expense', date: '2024-04-05', amountCents: 4200 as Cents, description: 'Uber Eats', status: TransactionStatus.CLEARED, categoryId: 'cat_dining' as CategoryId, accountId: 'acc_003' as AccountId, merchant: 'Uber Eats' },
  { id: 'tx_006' as TransactionId, type: 'expense', date: '2024-04-07', amountCents: 5500 as Cents, description: 'Metro Card', status: TransactionStatus.CLEARED, categoryId: 'cat_transport' as CategoryId, accountId: 'acc_001' as AccountId, merchant: 'MTA' },
  { id: 'tx_007' as TransactionId, type: 'expense', date: '2024-04-09', amountCents: 1599 as Cents, description: 'Netflix', status: TransactionStatus.CLEARED, categoryId: 'cat_subscriptions' as CategoryId, accountId: 'acc_003' as AccountId, merchant: 'Netflix' },
  { id: 'tx_008' as TransactionId, type: 'expense', date: '2024-04-10', amountCents: 1299 as Cents, description: 'Spotify', status: TransactionStatus.CLEARED, categoryId: 'cat_subscriptions' as CategoryId, accountId: 'acc_003' as AccountId, merchant: 'Spotify' },
  { id: 'tx_009' as TransactionId, type: 'expense', date: '2024-04-12', amountCents: 8750 as Cents, description: 'Doctor Visit', status: TransactionStatus.CLEARED, categoryId: 'cat_health' as CategoryId, accountId: 'acc_001' as AccountId, merchant: 'NYU Langone' },
  { id: 'tx_010' as TransactionId, type: 'expense', date: '2024-04-14', amountCents: 23400 as Cents, description: 'Online Shopping', status: TransactionStatus.CLEARED, categoryId: 'cat_shopping' as CategoryId, accountId: 'acc_003' as AccountId, merchant: 'Amazon' },
  { id: 'tx_011' as TransactionId, type: 'expense', date: '2024-04-16', amountCents: 12800 as Cents, description: 'Groceries', status: TransactionStatus.CLEARED, categoryId: 'cat_groceries' as CategoryId, accountId: 'acc_003' as AccountId, merchant: 'Trader Joe\'s' },
  { id: 'tx_012' as TransactionId, type: 'expense', date: '2024-04-18', amountCents: 9200 as Cents, description: 'Electric Bill', status: TransactionStatus.CLEARED, categoryId: 'cat_utilities' as CategoryId, accountId: 'acc_001' as AccountId, merchant: 'ConEdison' },
  { id: 'tx_013' as TransactionId, type: 'expense', date: '2024-04-20', amountCents: 6750 as Cents, description: 'Dinner with friends', status: TransactionStatus.CLEARED, categoryId: 'cat_dining' as CategoryId, accountId: 'acc_003' as AccountId, merchant: 'Via Carota' },
  { id: 'tx_014' as TransactionId, type: 'expense', date: '2024-04-22', amountCents: 4500 as Cents, description: 'Gas', status: TransactionStatus.CLEARED, categoryId: 'cat_transport' as CategoryId, accountId: 'acc_003' as AccountId, merchant: 'Shell' },
  { id: 'tx_015' as TransactionId, type: 'expense', date: '2024-04-25', amountCents: 11200 as Cents, description: 'New Shoes', status: TransactionStatus.CLEARED, categoryId: 'cat_shopping' as CategoryId, accountId: 'acc_003' as AccountId, merchant: 'Nike' },
  { id: 'tx_016' as TransactionId, type: 'transfer', date: '2024-04-28', amountCents: 100000 as Cents, description: 'Monthly Savings Transfer', status: TransactionStatus.CLEARED, categoryId: 'cat_savings' as CategoryId, fromAccountId: 'acc_001' as AccountId, toAccountId: 'acc_002' as AccountId },

  // May 2024 - Income
  { id: 'tx_017' as TransactionId, type: 'income', date: '2024-05-01', amountCents: 620000 as Cents, description: 'Monthly Salary', status: TransactionStatus.CLEARED, categoryId: 'cat_salary' as CategoryId, accountId: 'acc_001' as AccountId },
  { id: 'tx_018' as TransactionId, type: 'income', date: '2024-05-10', amountCents: 45000 as Cents, description: 'Freelance Project', status: TransactionStatus.CLEARED, categoryId: 'cat_freelance' as CategoryId, accountId: 'acc_001' as AccountId },
  // May 2024 - Expenses
  { id: 'tx_019' as TransactionId, type: 'expense', date: '2024-05-01', amountCents: 195000 as Cents, description: 'Rent Payment', status: TransactionStatus.CLEARED, categoryId: 'cat_rent' as CategoryId, accountId: 'acc_001' as AccountId, merchant: 'landlord' },
  { id: 'tx_020' as TransactionId, type: 'expense', date: '2024-05-03', amountCents: 15200 as Cents, description: 'Weekly Groceries', status: TransactionStatus.CLEARED, categoryId: 'cat_groceries' as CategoryId, accountId: 'acc_003' as AccountId, merchant: 'Whole Foods' },
  { id: 'tx_021' as TransactionId, type: 'expense', date: '2024-05-05', amountCents: 5800 as Cents, description: 'Lunch', status: TransactionStatus.CLEARED, categoryId: 'cat_dining' as CategoryId, accountId: 'acc_003' as AccountId, merchant: 'Sweetgreen' },
  { id: 'tx_022' as TransactionId, type: 'expense', date: '2024-05-08', amountCents: 5500 as Cents, description: 'Metro Card', status: TransactionStatus.CLEARED, categoryId: 'cat_transport' as CategoryId, accountId: 'acc_001' as AccountId, merchant: 'MTA' },
  { id: 'tx_023' as TransactionId, type: 'expense', date: '2024-05-09', amountCents: 1599 as Cents, description: 'Netflix', status: TransactionStatus.CLEARED, categoryId: 'cat_subscriptions' as CategoryId, accountId: 'acc_003' as AccountId, merchant: 'Netflix' },
  { id: 'tx_024' as TransactionId, type: 'expense', date: '2024-05-09', amountCents: 1299 as Cents, description: 'Spotify', status: TransactionStatus.CLEARED, categoryId: 'cat_subscriptions' as CategoryId, accountId: 'acc_003' as AccountId, merchant: 'Spotify' },
  { id: 'tx_025' as TransactionId, type: 'expense', date: '2024-05-12', amountCents: 14900 as Cents, description: 'New Laptop Stand', status: TransactionStatus.CLEARED, categoryId: 'cat_shopping' as CategoryId, accountId: 'acc_003' as AccountId, merchant: 'Apple' },
  { id: 'tx_026' as TransactionId, type: 'expense', date: '2024-05-15', amountCents: 11000 as Cents, description: 'Groceries', status: TransactionStatus.CLEARED, categoryId: 'cat_groceries' as CategoryId, accountId: 'acc_003' as AccountId, merchant: 'Trader Joe\'s' },
  { id: 'tx_027' as TransactionId, type: 'expense', date: '2024-05-18', amountCents: 8900 as Cents, description: 'Electric Bill', status: TransactionStatus.CLEARED, categoryId: 'cat_utilities' as CategoryId, accountId: 'acc_001' as AccountId, merchant: 'ConEdison' },
  { id: 'tx_028' as TransactionId, type: 'expense', date: '2024-05-22', amountCents: 8400 as Cents, description: 'Birthday Dinner', status: TransactionStatus.CLEARED, categoryId: 'cat_dining' as CategoryId, accountId: 'acc_003' as AccountId, merchant: 'Le Bernardin' },
  { id: 'tx_029' as TransactionId, type: 'transfer', date: '2024-05-28', amountCents: 100000 as Cents, description: 'Monthly Savings Transfer', status: TransactionStatus.CLEARED, categoryId: 'cat_savings' as CategoryId, fromAccountId: 'acc_001' as AccountId, toAccountId: 'acc_002' as AccountId },

  // June 2024 - Income
  { id: 'tx_030' as TransactionId, type: 'income', date: '2024-06-01', amountCents: 620000 as Cents, description: 'Monthly Salary', status: TransactionStatus.CLEARED, categoryId: 'cat_salary' as CategoryId, accountId: 'acc_001' as AccountId },
  { id: 'tx_031' as TransactionId, type: 'income', date: '2024-06-05', amountCents: 120000 as Cents, description: 'Freelance Project — Big Client', status: TransactionStatus.CLEARED, categoryId: 'cat_freelance' as CategoryId, accountId: 'acc_001' as AccountId },
  // June 2024 - Expenses
  { id: 'tx_032' as TransactionId, type: 'expense', date: '2024-06-01', amountCents: 195000 as Cents, description: 'Rent Payment', status: TransactionStatus.CLEARED, categoryId: 'cat_rent' as CategoryId, accountId: 'acc_001' as AccountId, merchant: 'landlord' },
  { id: 'tx_033' as TransactionId, type: 'expense', date: '2024-06-03', amountCents: 14100 as Cents, description: 'Groceries', status: TransactionStatus.CLEARED, categoryId: 'cat_groceries' as CategoryId, accountId: 'acc_003' as AccountId, merchant: 'Whole Foods' },
  { id: 'tx_034' as TransactionId, type: 'expense', date: '2024-06-06', amountCents: 6200 as Cents, description: 'Dinner', status: TransactionStatus.CLEARED, categoryId: 'cat_dining' as CategoryId, accountId: 'acc_003' as AccountId, merchant: 'Lilia' },
  { id: 'tx_035' as TransactionId, type: 'expense', date: '2024-06-09', amountCents: 1599 as Cents, description: 'Netflix', status: TransactionStatus.PENDING, categoryId: 'cat_subscriptions' as CategoryId, accountId: 'acc_003' as AccountId, merchant: 'Netflix' },
  { id: 'tx_036' as TransactionId, type: 'expense', date: '2024-06-09', amountCents: 1299 as Cents, description: 'Spotify', status: TransactionStatus.PENDING, categoryId: 'cat_subscriptions' as CategoryId, accountId: 'acc_003' as AccountId, merchant: 'Spotify' },
  { id: 'tx_037' as TransactionId, type: 'expense', date: '2024-06-10', amountCents: 5500 as Cents, description: 'Metro Card', status: TransactionStatus.CLEARED, categoryId: 'cat_transport' as CategoryId, accountId: 'acc_001' as AccountId, merchant: 'MTA' },
  { id: 'tx_038' as TransactionId, type: 'expense', date: '2024-06-12', amountCents: 9500 as Cents, description: 'Electric Bill', status: TransactionStatus.CLEARED, categoryId: 'cat_utilities' as CategoryId, accountId: 'acc_001' as AccountId, merchant: 'ConEdison' },
  { id: 'tx_039' as TransactionId, type: 'expense', date: '2024-06-14', amountCents: 31500 as Cents, description: 'Flight to SF', status: TransactionStatus.CLEARED, categoryId: 'cat_transport' as CategoryId, accountId: 'acc_003' as AccountId, merchant: 'Delta' },
  { id: 'tx_040' as TransactionId, type: 'expense', date: '2024-06-15', amountCents: 12800 as Cents, description: 'Groceries', status: TransactionStatus.CLEARED, categoryId: 'cat_groceries' as CategoryId, accountId: 'acc_003' as AccountId, merchant: 'Trader Joe\'s' },
  { id: 'tx_041' as TransactionId, type: 'expense', date: '2024-06-17', amountCents: 19000 as Cents, description: 'New Clothes', status: TransactionStatus.CLEARED, categoryId: 'cat_shopping' as CategoryId, accountId: 'acc_003' as AccountId, merchant: 'Zara' },
  { id: 'tx_042' as TransactionId, type: 'expense', date: '2024-06-19', amountCents: 7800 as Cents, description: 'Pharmacy', status: TransactionStatus.CLEARED, categoryId: 'cat_health' as CategoryId, accountId: 'acc_001' as AccountId, merchant: 'CVS' },
  { id: 'tx_043' as TransactionId, type: 'expense', date: '2024-06-21', amountCents: 9400 as Cents, description: 'Restaurant', status: TransactionStatus.CLEARED, categoryId: 'cat_dining' as CategoryId, accountId: 'acc_003' as AccountId, merchant: 'Gramercy Tavern' },
  { id: 'tx_044' as TransactionId, type: 'expense', date: '2024-06-25', amountCents: 3200 as Cents, description: 'Parking', status: TransactionStatus.CLEARED, categoryId: 'cat_transport' as CategoryId, accountId: 'acc_003' as AccountId, merchant: 'SpotHero' },
  { id: 'tx_045' as TransactionId, type: 'transfer', date: '2024-06-28', amountCents: 150000 as Cents, description: 'Savings Transfer', status: TransactionStatus.CLEARED, categoryId: 'cat_savings' as CategoryId, fromAccountId: 'acc_001' as AccountId, toAccountId: 'acc_002' as AccountId },
  { id: 'tx_046' as TransactionId, type: 'expense', date: '2024-06-29', amountCents: 2900 as Cents, description: 'Coffee', status: TransactionStatus.PENDING, categoryId: 'cat_dining' as CategoryId, accountId: 'acc_003' as AccountId, merchant: 'Blue Bottle' },
]
