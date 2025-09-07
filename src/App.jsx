import React, { useState, useEffect } from 'react';
import { useLocalStorage } from './hooks/useLocalStorage';
import { useKeyboardShortcuts } from './hooks/useKeyboardShortcuts';
import AppShell from './components/layout/AppShell';
import Dashboard from './pages/Dashboard';
import Transactions from './pages/Transactions';
import Categories from './pages/Categories';
import { demoCategories, demoTransactions, demoBudgets } from './data/demoData';

function App() {
  // State management
  const [activeTab, setActiveTab] = useState('dashboard');
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [showTransactionForm, setShowTransactionForm] = useState(false);

  // Theme management
  const [theme, setTheme] = useLocalStorage('expense-tracker-theme', 'system');

  // Data management
  const [transactions, setTransactions] = useLocalStorage('expense-tracker-transactions', []);
  const [categories, setCategories] = useLocalStorage('expense-tracker-categories', []);
  const [budgets, setBudgets] = useLocalStorage('expense-tracker-budgets', []);

  // Initialize with demo data if empty
  useEffect(() => {
    if (categories.length === 0) {
      setCategories(demoCategories);
    }
    if (transactions.length === 0) {
      setTransactions(demoTransactions);
    }
    if (budgets.length === 0) {
      setBudgets(demoBudgets);
    }
  }, [categories.length, transactions.length, budgets.length, setCategories, setTransactions, setBudgets]);

  // Theme handling
  useEffect(() => {
    const root = window.document.documentElement;
    root.classList.remove('light', 'dark');

    if (theme === 'system') {
      const systemTheme = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
      root.classList.add(systemTheme);
    } else {
      root.classList.add(theme);
    }
  }, [theme]);

  // Transaction management
  const handleAddTransaction = async (transactionData) => {
    const newTransaction = {
      id: Date.now().toString(),
      ...transactionData,
    };
    setTransactions(prev => [...prev, newTransaction]);
  };

  const handleUpdateTransaction = async (id, transactionData) => {
    setTransactions(prev => 
      prev.map(t => t.id === id ? { ...t, ...transactionData } : t)
    );
  };

  const handleDeleteTransaction = async (id) => {
    if (window.confirm('Are you sure you want to delete this transaction?')) {
      setTransactions(prev => prev.filter(t => t.id !== id));
    }
  };

  // Category management
  const handleAddCategory = async (categoryData) => {
    const newCategory = {
      id: Date.now().toString(),
      ...categoryData,
    };
    setCategories(prev => [...prev, newCategory]);
  };

  const handleUpdateCategory = async (id, categoryData) => {
    setCategories(prev => 
      prev.map(c => c.id === id ? { ...c, ...categoryData } : c)
    );
  };

  const handleDeleteCategory = async (id) => {
    const transactionsUsingCategory = transactions.filter(t => t.categoryId === id);
    
    if (transactionsUsingCategory.length > 0) {
      alert(`Cannot delete category. ${transactionsUsingCategory.length} transaction(s) are using this category.`);
      return;
    }

    if (window.confirm('Are you sure you want to delete this category?')) {
      setCategories(prev => prev.filter(c => c.id !== id));
    }
  };

  // Budget management
  const handleAddBudget = async (budgetData) => {
    const newBudget = {
      id: Date.now().toString(),
      ...budgetData,
    };
    setBudgets(prev => [...prev, newBudget]);
  };

  const handleUpdateBudget = async (id, budgetData) => {
    setBudgets(prev => 
      prev.map(b => b.id === id ? { ...b, ...budgetData } : b)
    );
  };

  const handleDeleteBudget = async (id) => {
    if (window.confirm('Are you sure you want to delete this budget?')) {
      setBudgets(prev => prev.filter(b => b.id !== id));
    }
  };

  // Keyboard shortcuts
  useKeyboardShortcuts({
    'a': () => setShowTransactionForm(true),
    '/': () => {
      const searchInput = document.querySelector('input[placeholder*="Search"]');
      if (searchInput) {
        searchInput.focus();
      }
    },
    'escape': () => {
      setShowTransactionForm(false);
      setSearchQuery('');
    },
  });

  // Render current page
  const renderCurrentPage = () => {
    const commonProps = {
      transactions,
      categories,
      budgets,
    };

    switch (activeTab) {
      case 'transactions':
        return (
          <Transactions
            {...commonProps}
            onAddTransaction={handleAddTransaction}
            onUpdateTransaction={handleUpdateTransaction}
            onDeleteTransaction={handleDeleteTransaction}
            searchQuery={searchQuery}
          />
        );
      case 'categories':
        return (
          <Categories
            categories={categories}
            onAddCategory={handleAddCategory}
            onUpdateCategory={handleUpdateCategory}
            onDeleteCategory={handleDeleteCategory}
          />
        );
      case 'budgets':
        return (
          <div className="space-y-6">
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Budgets</h1>
            <p className="text-gray-600 dark:text-gray-400">Budget management coming soon!</p>
          </div>
        );
      case 'analytics':
        return (
          <div className="space-y-6">
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Analytics</h1>
            <p className="text-gray-600 dark:text-gray-400">Analytics dashboard coming soon!</p>
          </div>
        );
      case 'settings':
        return (
          <div className="space-y-6">
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Settings</h1>
            <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-card border border-gray-200 dark:border-gray-700">
              <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Theme Settings</h2>
              <div className="space-y-2">
                {['light', 'dark', 'system'].map((themeOption) => (
                  <label key={themeOption} className="flex items-center space-x-2">
                    <input
                      type="radio"
                      name="theme"
                      value={themeOption}
                      checked={theme === themeOption}
                      onChange={(e) => setTheme(e.target.value)}
                      className="text-primary-600 focus:ring-primary-500"
                    />
                    <span className="text-gray-700 dark:text-gray-300 capitalize">
                      {themeOption}
                    </span>
                  </label>
                ))}
              </div>
            </div>
          </div>
        );
      default:
        return <Dashboard {...commonProps} />;
    }
  };

  return (
    <AppShell
      sidebarCollapsed={sidebarCollapsed}
      onSidebarToggle={() => setSidebarCollapsed(!sidebarCollapsed)}
      activeTab={activeTab}
      onTabChange={setActiveTab}
      searchQuery={searchQuery}
      onSearchChange={setSearchQuery}
      onAddTransaction={() => setShowTransactionForm(true)}
      theme={theme}
      onThemeChange={setTheme}
    >
      {renderCurrentPage()}
    </AppShell>
  );
}

export default App;