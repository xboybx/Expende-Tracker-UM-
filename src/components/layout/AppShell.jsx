import React from 'react';
import Sidebar from './Sidebar';
import TopBar from './TopBar';

const AppShell = ({ 
  children, 
  sidebarCollapsed, 
  onSidebarToggle, 
  activeTab, 
  onTabChange,
  searchQuery,
  onSearchChange,
  onAddTransaction,
  theme,
  onThemeChange
}) => {
  return (
    <div className="h-screen bg-gray-50 dark:bg-gray-900 overflow-hidden">
      <Sidebar 
        isCollapsed={sidebarCollapsed}
        onToggle={onSidebarToggle}
        activeTab={activeTab}
        onTabChange={onTabChange}
      />
      <TopBar 
        searchQuery={searchQuery}
        onSearchChange={onSearchChange}
        onAddTransaction={onAddTransaction}
        theme={theme}
        onThemeChange={onThemeChange}
        sidebarCollapsed={sidebarCollapsed}
      />
      <main 
        className={`
          pt-16 h-full overflow-auto transition-all duration-200
          ${sidebarCollapsed ? 'ml-16' : 'ml-64'}
        `}
      >
        <div className="p-6">
          {children}
        </div>
      </main>
    </div>
  );
};

export default AppShell;