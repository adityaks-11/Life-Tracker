import { useState } from 'react';
import { Layout } from '../components/Layout';
import { TabBar } from '../components/TabBar';
import { HealthEntry } from '../components/health/HealthEntry';
import { HealthTable } from '../components/health/HealthTable';
import { HealthAnalytics } from '../components/health/HealthAnalytics';

export const HealthPage = () => {
  const [activeTab, setActiveTab] = useState('Entry');

  return (
    <Layout title="Health">
      <TabBar tabs={['Entry', 'Table', 'Analytics']} activeTab={activeTab} onTabChange={setActiveTab} />
      {activeTab === 'Entry' && <HealthEntry />}
      {activeTab === 'Table' && <HealthTable />}
      {activeTab === 'Analytics' && <HealthAnalytics />}
    </Layout>
  );
};
