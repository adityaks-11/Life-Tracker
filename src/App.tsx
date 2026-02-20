import { useState, useEffect } from 'react';
import { BottomNav } from './components/BottomNav';
import { ExpensesPage } from './pages/ExpensesPage';
import { HealthPage } from './pages/HealthPage';
import { ReportsPage } from './pages/ReportsPage';
import { SettingsPage } from './pages/SettingsPage';
import { seedSampleData } from './utils/seedData';

function App() {
  const [activeTab, setActiveTab] = useState<'expenses' | 'health' | 'reports' | 'settings'>('expenses');

  useEffect(() => {
    seedSampleData();
  }, []);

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
