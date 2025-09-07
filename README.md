# Expense Tracker

## How This App Works

Expense Tracker is a modern web application that helps you manage your personal finances by tracking your income and expenses. The app is designed for ease of use, speed, and clarity, with a beautiful interface and powerful features. All your data is stored locally in your browser, so you can start using it instantly—no signup or server required.

When you first open the app, you’ll see a dashboard with demo data (sample transactions and categories) to help you get started. You can add, edit, or delete your own transactions, organize them into categories, and instantly see your financial status with real-time analytics. The app supports both light and dark modes, adapts to your device, and is fully keyboard-accessible.

## Why Use This App?

- **Take Control of Your Finances:** Easily track where your money goes, spot trends, and make informed decisions.
- **Instant Insights:** The dashboard provides key financial metrics (KPIs) and trends at a glance.
- **No Account Needed:** All data is saved locally—your privacy is protected.
- **Beautiful & Fast:** Enjoy a modern SaaS-style interface with smooth animations and responsive design.
- **Customizable:** Organize transactions with your own categories and icons.
- **Accessible:** Full keyboard navigation and dark/light mode support.
- **Free & Open Source:** No hidden fees or subscriptions.

## What’s Inside the App?

- **Dashboard:** See your total balance, income, expenses, and trends with KPI cards and charts.
- **Transactions Page:** View, filter, add, edit, or delete your income and expense records.
- **Categories Page:** Manage your categories, assign colors and icons, and organize your spending.
- **Filter Bar:** Quickly filter transactions by category, type, date range, or keyword.
- **Transaction Form:** Add or edit transactions in a simple modal dialog.
- **Sidebar & TopBar:** Navigate between pages, search, and access quick actions.
- **Keyboard Shortcuts:** Power users can use shortcuts for faster navigation (see below).
- **Demo Data:** Sample data is loaded on first use; you can clear or replace it anytime.

## How to Navigate and Use the App

1. **Dashboard:**
  - On launch, you land on the dashboard. Here you’ll see KPI cards showing your total balance, income, expenses, and trends.
  - Use the sidebar to switch between Dashboard, Transactions, and Categories.

2. **Adding a Transaction:**
  - Click the “Add Transaction” button or press **A** on your keyboard.
  - Fill in the form: choose type (income/expense), date, description, category, and amount.
  - Save to add it to your records.

3. **Filtering Transactions:**
  - Go to the Transactions page.
  - Use the filter bar to search by keyword, select categories, types, or date ranges.
  - The list updates instantly as you filter.

4. **Editing or Deleting Transactions:**
  - Click on a transaction to edit or delete it.

5. **Managing Categories:**
  - Go to the Categories page.
  - Add, edit, or remove categories. Assign colors and icons for easy identification.

6. **Keyboard Shortcuts:**
  - **A**: Open Add Transaction dialog
  - **/**: Focus search input
  - **Esc**: Close modals or clear search

7. **Dark/Light Mode:**
  - The app automatically matches your system theme, or you can toggle it in the interface.

8. **Data Persistence:**
  - All your data is saved in your browser’s local storage. Demo data is loaded on first use.
  - You can clear or export/import your data from the app interface.

## Getting Started

### Prerequisites
- Node.js (version 16 or higher)
- npm or yarn

### Installation

1. Clone the repository
2. Install dependencies:
  ```bash
  npm install
  ```
3. Start the development server:
  ```bash
  npm run dev
  ```
4. Open your browser to `http://localhost:5173`

### Build for Production

```bash
npm run build
```

## Project Structure (for Developers)

```
src/
├── components/           # Reusable UI components
│   ├── ui/              # Base UI components (Button, Modal, Input, etc.)
│   ├── layout/          # Layout components (AppShell, Sidebar, TopBar)
│   └── *.jsx           # Feature-specific components
├── pages/               # Page components
├── hooks/               # Custom React hooks
├── data/                # Demo data and constants
└── App.jsx             # Main application component
```

## Data Models

### Transaction
```javascript
{
  id: string,
  type: 'income' | 'expense',
  date: ISO string,
  description: string,
  categoryId: string,
  amount: number
}
```

### Category
```javascript
{
  id: string,
  name: string,
  color: string, // Tailwind classes
  icon: string   // Emoji
}
```

### Budget (coming soon)
```javascript
{
  id: string,
  categoryId: string,
  limit: number,
  period: 'month',
  start: ISO string
}
```

