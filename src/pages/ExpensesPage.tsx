import { useState } from 'react';
import { Layout } from '../components/Layout';
import { TabBar } from '../components/TabBar';
import { ExpenseEntry } from '../components/expenses/ExpenseEntry';
import { ExpenseTable } from '../components/expenses/ExpenseTable';
import { ExpenseAnalytics } from '../components/expenses/ExpenseAnalytics';

export const ExpensesPage = () => {
  const [activeTab, setActiveTab] = useState('Entry');

  return (
    <Layout title="Expenses">
      <TabBar tabs={['Entry', 'Table', 'Analytics']} activeTab={activeTab} onTabChange={setActiveTab} />
      {activeTab === 'Entry' && <ExpenseEntry />}
      {activeTab === 'Table' && <ExpenseTable />}
      {activeTab === 'Analytics' && <ExpenseAnalytics />}
    </Layout>
  );
};
