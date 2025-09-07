import React, { useMemo } from "react";
import { TrendingUp, TrendingDown, DollarSign, Wallet } from "lucide-react";
import KPICard from "../components/KPICard";

const Dashboard = ({ transactions = [], categories = [] }) => {
  const stats = useMemo(() => {
    const now = new Date();
    const currentMonth = now.getMonth();
    const currentYear = now.getFullYear();

    // Current month transactions
    const currentMonthTransactions = transactions.filter((t) => {
      const date = new Date(t.date);
      return (
        date.getMonth() === currentMonth && date.getFullYear() === currentYear
      );
    });

    const totalIncome = currentMonthTransactions
      .filter((t) => t.type === "income")
      .reduce((sum, t) => sum + t.amount, 0);

    const totalExpenses = currentMonthTransactions
      .filter((t) => t.type === "expense")
      .reduce((sum, t) => sum + t.amount, 0);

    const netIncome = totalIncome - totalExpenses;
    const balance = transactions.reduce(
      (sum, t) => (t.type === "income" ? sum + t.amount : sum - t.amount),
      0
    );

    // Previous month for comparison
    const prevMonth = currentMonth === 0 ? 11 : currentMonth - 1;
    const prevYear = currentMonth === 0 ? currentYear - 1 : currentYear;

    const prevMonthTransactions = transactions.filter((t) => {
      const date = new Date(t.date);
      return date.getMonth() === prevMonth && date.getFullYear() === prevYear;
    });

    const prevIncome = prevMonthTransactions
      .filter((t) => t.type === "income")
      .reduce((sum, t) => sum + t.amount, 0);

    const prevExpenses = prevMonthTransactions
      .filter((t) => t.type === "expense")
      .reduce((sum, t) => sum + t.amount, 0);

    return {
      balance,
      totalIncome,
      totalExpenses,
      netIncome,
      incomeChange: prevIncome
        ? ((totalIncome - prevIncome) / prevIncome) * 100
        : 0,
      expenseChange: prevExpenses
        ? ((totalExpenses - prevExpenses) / prevExpenses) * 100
        : 0,
    };
  }, [transactions]);

  const recentTransactions = useMemo(() => {
    return [...transactions]
      .sort((a, b) => new Date(b.date) - new Date(a.date))
      .slice(0, 5);
  }, [transactions]);

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
    }).format(amount);
  };

  const getCategoryName = (categoryId) => {
    const category = categories.find((c) => c.id === categoryId);
    return category ? category.name : "Unknown";
  };

  const getCategoryColor = (categoryId) => {
    const category = categories.find((c) => c.id === categoryId);
    return category ? category.color : "bg-gray-100 text-gray-800";
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
          Dashboard
        </h1>
        <p className="text-gray-600 dark:text-gray-400 mt-1">
          Welcome back! Here's an overview of your financial activity.
        </p>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
        <KPICard
          title="Current Balance"
          value={formatCurrency(stats.balance)}
          icon={Wallet}
          color={stats.balance >= 0 ? "success" : "error"}
        />
        <KPICard
          title="Monthly Income"
          value={formatCurrency(stats.totalIncome)}
          change={Math.round(stats.incomeChange)}
          trend={
            stats.incomeChange > 0
              ? "up"
              : stats.incomeChange < 0
              ? "down"
              : "neutral"
          }
          icon={TrendingUp}
          color="success"
        />
        <KPICard
          title="Monthly Expenses"
          value={formatCurrency(stats.totalExpenses)}
          change={Math.round(stats.expenseChange)}
          trend={
            stats.expenseChange > 0
              ? "up"
              : stats.expenseChange < 0
              ? "down"
              : "neutral"
          }
          icon={TrendingDown}
          color="error"
        />
        <KPICard
          title="Net Income"
          value={formatCurrency(stats.netIncome)}
          icon={DollarSign}
          color={stats.netIncome >= 0 ? "success" : "error"}
        />
      </div>

      {/* Recent Transactions */}
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-card border border-gray-200 dark:border-gray-700">
        <div className="p-6 border-b border-gray-200 dark:border-gray-700">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
            Recent Transactions
          </h2>
        </div>
        <div className="p-6">
          {recentTransactions.length > 0 ? (
            <div className="space-y-4">
              {recentTransactions.map((transaction) => (
                <div
                  key={transaction.id}
                  className="flex items-center justify-between p-4 rounded-lg bg-gray-50 dark:bg-gray-700/50"
                >
                  <div className="flex items-center space-x-4">
                    <div className="flex-shrink-0">
                      <span
                        className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${getCategoryColor(
                          transaction.categoryId
                        )}`}
                      >
                        {getCategoryName(transaction.categoryId)}
                      </span>
                    </div>
                    <div>
                      <p className="font-medium text-gray-900 dark:text-white">
                        {transaction.description}
                      </p>
                      <p className="text-sm text-gray-500 dark:text-gray-400">
                        {new Date(transaction.date).toLocaleDateString()}
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p
                      className={`font-semibold ${
                        transaction.type === "income"
                          ? "text-success-600 dark:text-success-400"
                          : "text-error-600 dark:text-error-400"
                      }`}
                    >
                      {transaction.type === "income" ? "+" : "-"}
                      {formatCurrency(transaction.amount)}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <p className="text-gray-500 dark:text-gray-400 text-lg">
                No transactions yet
              </p>
              <p className="text-gray-400 dark:text-gray-500 text-sm mt-2">
                Add your first transaction to get started
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Category Breakdown */}
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-card border border-gray-200 dark:border-gray-700 p-6">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
            Top Expense Categories
          </h3>
          {(() => {
            const expensesByCategory = transactions
              .filter((t) => t.type === "expense")
              .reduce((acc, t) => {
                acc[t.categoryId] = (acc[t.categoryId] || 0) + t.amount;
                return acc;
              }, {});

            const sortedCategories = Object.entries(expensesByCategory)
              .sort(([, a], [, b]) => b - a)
              .slice(0, 5);

            return sortedCategories.length > 0 ? (
              <div className="space-y-3">
                {sortedCategories.map(([categoryId, amount]) => (
                  <div
                    key={categoryId}
                    className="flex items-center justify-between"
                  >
                    <span
                      className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${getCategoryColor(
                        categoryId
                      )}`}
                    >
                      {getCategoryName(categoryId)}
                    </span>
                    <span className="font-semibold text-gray-900 dark:text-white">
                      {formatCurrency(amount)}
                    </span>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-gray-500 dark:text-gray-400 text-center py-4">
                No expense data available
              </p>
            );
          })()}
        </div>

        {/* Monthly Trend */}
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-card border border-gray-200 dark:border-gray-700 p-6">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
            Monthly Summary
          </h3>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-gray-600 dark:text-gray-400">
                Total Transactions
              </span>
              <span className="font-semibold text-gray-900 dark:text-white">
                {
                  transactions.filter((t) => {
                    const date = new Date(t.date);
                    const now = new Date();
                    return (
                      date.getMonth() === now.getMonth() &&
                      date.getFullYear() === now.getFullYear()
                    );
                  }).length
                }
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-gray-600 dark:text-gray-400">
                Average Transaction
              </span>
              <span className="font-semibold text-gray-900 dark:text-white">
                {transactions.length > 0
                  ? formatCurrency(
                      Math.abs(stats.totalExpenses + stats.totalIncome) /
                        transactions.length
                    )
                  : formatCurrency(0)}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-gray-600 dark:text-gray-400">
                Savings Rate
              </span>
              <span className="font-semibold text-gray-900 dark:text-white">
                {stats.totalIncome > 0
                  ? `${Math.round(
                      (stats.netIncome / stats.totalIncome) * 100
                    )}%`
                  : "0%"}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Footer Info */}
      <footer className="mt-10 text-center text-sm text-gray-800 dark:text-gray-400">
        This is an Expense Tracker app. For now, it uses mock data to
        demonstrate the full capacity of the app.
        <br />
        Click <b className="text-red-600">Add Transaction</b> to add or remove
        transactions. The theme can be set at the top right. <br />
        Profile functionality is not available right now.
      </footer>
    </div>
  );
};

export default Dashboard;
