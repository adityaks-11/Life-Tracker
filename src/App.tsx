import { useState, useEffect } from 'react';
import { BottomNav } from './components/BottomNav';
import { ExpensesPage } from './pages/ExpensesPage';
import { HealthPage } from './pages/HealthPage';
import { ReportsPage } from './pages/ReportsPage';
import { SettingsPage } from './pages/SettingsPage';
// seedSampleData removed to prevent auto-inserting demo data on app start

function App() {
  const [activeTab, setActiveTab] = useState<'expenses' | 'health' | 'reports' | 'settings'>('expenses');

  // Do not auto-seed demo data. Keeping the app empty when there's no user data
  // preserves user expectations: if they delete demo rows, they should not reappear.

  return (
    <>
      {activeTab === 'expenses' && <ExpensesPage />}
      {activeTab === 'health' && <HealthPage />}
      {activeTab === 'reports' && <ReportsPage />}
      {activeTab === 'settings' && <SettingsPage />}

      <BottomNav activeTab={activeTab} onTabChange={setActiveTab} />
    </>
  );
}

export default App;
