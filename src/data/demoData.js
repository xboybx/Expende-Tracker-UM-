// Demo data for the expense tracker
export const demoCategories = [
  { id: '1', name: 'Food & Dining', color: 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300', icon: '🍕' },
  { id: '2', name: 'Transportation', color: 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300', icon: '🚗' },
  { id: '3', name: 'Entertainment', color: 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-300', icon: '🎬' },
  { id: '4', name: 'Bills & Utilities', color: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300', icon: '💡' },
  { id: '5', name: 'Shopping', color: 'bg-pink-100 text-pink-800 dark:bg-pink-900 dark:text-pink-300', icon: '🛍️' },
  { id: '6', name: 'Health & Medical', color: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300', icon: '🏥' },
  { id: '7', name: 'Travel', color: 'bg-indigo-100 text-indigo-800 dark:bg-indigo-900 dark:text-indigo-300', icon: '✈️' },
  { id: '8', name: 'Salary', color: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900 dark:text-emerald-300', icon: '💰' },
  { id: '9', name: 'Freelance', color: 'bg-teal-100 text-teal-800 dark:bg-teal-900 dark:text-teal-300', icon: '💻' },
  { id: '10', name: 'Other', color: 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300', icon: '📂' },
];

export const demoTransactions = [
  {
    id: '1',
    type: 'income',
    date: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
    description: 'Salary Payment',
    categoryId: '8',
    amount: 3500.00
  },
  {
    id: '2',
    type: 'expense',
    date: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
    description: 'Grocery Shopping',
    categoryId: '1',
    amount: 125.50
  },
  {
    id: '3',
    type: 'expense',
    date: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
    description: 'Gas Station',
    categoryId: '2',
    amount: 45.00
  },
  {
    id: '4',
    type: 'expense',
    date: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
    description: 'Netflix Subscription',
    categoryId: '3',
    amount: 15.99
  },
  {
    id: '5',
    type: 'expense',
    date: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000).toISOString(),
    description: 'Electric Bill',
    categoryId: '4',
    amount: 89.00
  },
  {
    id: '6',
    type: 'income',
    date: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
    description: 'Freelance Project',
    categoryId: '9',
    amount: 800.00
  },
  {
    id: '7',
    type: 'expense',
    date: new Date(Date.now() - 6 * 24 * 60 * 60 * 1000).toISOString(),
    description: 'Coffee Shop',
    categoryId: '1',
    amount: 12.50
  },
  {
    id: '8',
    type: 'expense',
    date: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString(),
    description: 'Movie Tickets',
    categoryId: '3',
    amount: 28.00
  },
  {
    id: '9',
    type: 'expense',
    date: new Date(Date.now() - 8 * 24 * 60 * 60 * 1000).toISOString(),
    description: 'Online Shopping',
    categoryId: '5',
    amount: 156.75
  },
  {
    id: '10',
    type: 'expense',
    date: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000).toISOString(),
    description: 'Doctor Visit',
    categoryId: '6',
    amount: 150.00
  }
];

export const demoBudgets = [
  { id: '1', categoryId: '1', limit: 400, period: 'month', start: new Date().toISOString() },
  { id: '2', categoryId: '2', limit: 200, period: 'month', start: new Date().toISOString() },
  { id: '3', categoryId: '3', limit: 100, period: 'month', start: new Date().toISOString() },
  { id: '4', categoryId: '4', limit: 300, period: 'month', start: new Date().toISOString() },
  { id: '5', categoryId: '5', limit: 250, period: 'month', start: new Date().toISOString() },
];