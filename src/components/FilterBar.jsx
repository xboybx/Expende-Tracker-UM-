import React from "react";
import { Filter, X } from "lucide-react";
import Button from "./ui/Button";
import Badge from "./ui/Badge";

const FilterBar = ({
  categories = [],
  selectedCategory,
  onCategoryChange,
  selectedType,
  onTypeChange,
  dateRange,
  onDateRangeChange,
  onClearFilters,
  hasActiveFilters,
}) => {
  const typeOptions = [
    { value: "all", label: "All Transactions" },
    { value: "income", label: "Income" },
    { value: "expense", label: "Expenses" },
  ];

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl p-4 shadow-card border border-gray-200 dark:border-gray-700 mb-6">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-2">
          <Filter size={20} className="text-gray-500 dark:text-gray-400" />
          <h3 className="font-semibold text-gray-900 dark:text-white">
            Filters
          </h3>
          {hasActiveFilters && (
            <Badge variant="primary" size="sm">
              Active
            </Badge>
          )}
        </div>
        {hasActiveFilters && (
          <Button
            variant="ghost"
            size="sm"
            onClick={onClearFilters}
            className="text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-300"
          >
            <X size={16} className="mr-1" />
            Clear All
          </Button>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Transaction Type Filter */}
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Transaction Type
          </label>
          <div className="flex space-x-1">
            {typeOptions.map((option) => (
              <button
                key={option.value}
                onClick={() => onTypeChange(option.value)}
                className={`
                  px-3 py-1.5 text-sm font-medium rounded-lg transition-colors
                  ${
                    selectedType === option.value
                      ? "bg-primary-100 text-primary-700 dark:bg-primary-900 dark:text-primary-300"
                      : "text-gray-600 hover:bg-gray-100 dark:text-gray-400 dark:hover:bg-gray-700"
                  }
                `}
              >
                {option.label}
              </button>
            ))}
          </div>
        </div>

        {/* Category Filter */}
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Category
          </label>
          <select
            value={selectedCategory}
            onChange={(e) => onCategoryChange(e.target.value)}
            className="
              block w-full px-3 py-1.5 border border-gray-300 dark:border-gray-600 rounded-lg
              text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent
              bg-white dark:bg-gray-800 text-gray-900 dark:text-white
            "
          >
            <option value="">All Categories</option>
            {categories.map((category) => (
              <option key={category.id} value={category.id}>
                {category.name}
              </option>
            ))}
          </select>
        </div>

        {/* Date Range Filter */}
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Date Range
          </label>
          <select
            value={dateRange}
            onChange={(e) => onDateRangeChange(e.target.value)}
            className="
              block w-full px-3 py-1.5 border border-gray-300 dark:border-gray-600 rounded-lg
              text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent
              bg-white dark:bg-gray-800 text-gray-900 dark:text-white
            "
          >
            <option value="all">All Time</option>
            <option value="today">Today</option>
            <option value="week">This Week</option>
            <option value="month">This Month</option>
            <option value="quarter">This Quarter</option>
            <option value="year">This Year</option>
          </select>
        </div>
      </div>
    </div>
  );
};

export default FilterBar;
