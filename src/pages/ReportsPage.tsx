import { useMemo } from 'react';
import { Layout } from '../components/Layout';
import { Card } from '../components/Card';
import { Button } from '../components/Button';
import { useExpenses } from '../hooks/useExpenses';
import { useHealth } from '../hooks/useHealth';
import { exportExpensesToCSV, exportHealthToCSV } from '../utils/csvExport';
import { getCurrentMonth } from '../utils/dateHelpers';
import { Download } from 'lucide-react';

export const ReportsPage = () => {
  const currentMonth = getCurrentMonth();
  const { expenses } = useExpenses();
  const { health } = useHealth();

  const monthTotal = useMemo(() => expenses.reduce((sum, e) => sum + e.amount, 0), [expenses]);
  const categoryBreakdown = useMemo(() => {
    const grouped = expenses.reduce((acc, exp) => {
      acc[exp.category] = (acc[exp.category] || 0) + exp.amount;
      return acc;
    }, {} as Record<string, number>);
    return Object.entries(grouped).map(([category, amount]) => ({ category, amount }));
  }, [expenses]);
  const workoutDays = useMemo(() => health.filter(h => h.workout).length, [health]);

  return (
    <Layout title="Reports">
      <div className="space-y-4">
        <Card>
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">Export</h2>
          <div className="space-y-2">
            <Button onClick={() => exportExpensesToCSV(expenses, currentMonth)} variant="secondary" fullWidth>
              <Download className="w-4 h-4 mr-2 inline" /> Expenses CSV
            </Button>
            <Button onClick={() => exportHealthToCSV(health, currentMonth)} variant="secondary" fullWidth>
              <Download className="w-4 h-4 mr-2 inline" /> Health CSV
            </Button>
          </div>
        </Card>

        <Card>
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">Summary</h2>
          <div className="space-y-3">
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400">Total Spending</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">${monthTotal.toFixed(2)}</p>
            </div>
            {categoryBreakdown.length > 0 && (
              <div>
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400 mb-2">Categories</p>
                {categoryBreakdown.map(({ category, amount }) => (
                  <div key={category} className="flex justify-between text-sm">
                    <span className="text-gray-700 dark:text-gray-300">{category}</span>
                    <span className="font-medium text-gray-900 dark:text-white">${amount.toFixed(2)}</span>
                  </div>
                ))}
              </div>
            )}
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400">Workouts</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">{workoutDays} days</p>
            </div>
          </div>
        </Card>
      </div>
    </Layout>
  );
};
