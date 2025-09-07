import React from 'react';

const KPICard = ({ title, value, change, trend, icon: Icon, color = 'primary' }) => {
  const colors = {
    primary: 'text-primary-600 dark:text-primary-400 bg-primary-100 dark:bg-primary-900',
    success: 'text-success-600 dark:text-success-400 bg-success-100 dark:bg-success-900',
    warning: 'text-warning-600 dark:text-warning-400 bg-warning-100 dark:bg-warning-900',
    error: 'text-error-600 dark:text-error-400 bg-error-100 dark:bg-error-900',
  };

  const trendColors = {
    up: 'text-success-600 dark:text-success-400',
    down: 'text-error-600 dark:text-error-400',
    neutral: 'text-gray-500 dark:text-gray-400',
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-card border border-gray-200 dark:border-gray-700 hover:shadow-lg transition-shadow duration-150">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-gray-600 dark:text-gray-400 mb-1">{title}</p>
          <p className="text-3xl font-bold text-gray-900 dark:text-white">{value}</p>
          {change !== undefined && (
            <p className={`text-sm font-medium mt-2 ${trendColors[trend] || trendColors.neutral}`}>
              {change > 0 ? '+' : ''}{change}%
              <span className="text-gray-500 dark:text-gray-400 ml-1">from last month</span>
            </p>
          )}
        </div>
        {Icon && (
          <div className={`p-3 rounded-lg ${colors[color]}`}>
            <Icon size={24} />
          </div>
        )}
      </div>
    </div>
  );
};

export default KPICard;