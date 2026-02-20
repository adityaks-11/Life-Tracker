import { useMemo } from 'react';
import { useExpenses } from '../../hooks/useExpenses';
import { getLast7Days } from '../../utils/dateHelpers';
import { Card } from '../Card';
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';

export const ExpenseAnalytics = () => {
  const { expenses } = useExpenses();
  const currentMonth = new Date().toISOString().substring(0, 7);

  const todayTotal = useMemo(() => {
    const today = new Date().toISOString().split('T')[0];
    return expenses
      .filter(e => e.date === today)
      .reduce((sum, e) => sum + e.amount, 0);
  }, [expenses]);

  const last7DaysTotal = useMemo(() => {
    const last7 = getLast7Days();
    return expenses
      .filter(e => last7.includes(e.date))
      .reduce((sum, e) => sum + e.amount, 0);
  }, [expenses]);

  const monthTotal = useMemo(() => {
    return expenses.reduce((sum, e) => sum + e.amount, 0);
  }, [expenses]);

  const categoryData = useMemo(() => {
    const grouped = expenses.reduce((acc, exp) => {
      acc[exp.category] = (acc[exp.category] || 0) + exp.amount;
      return acc;
    }, {} as Record<string, number>);

    return Object.entries(grouped).map(([name, value]) => ({
      name,
      value: Math.round(value * 100) / 100
    }));
  }, [expenses]);

  const topCategory = useMemo(() => {
    if (categoryData.length === 0) return 'N/A';
    return categoryData.reduce((max, cat) => cat.value > max.value ? cat : max, categoryData[0]).name;
  }, [categoryData]);

  const avgDaily = useMemo(() => {
    if (expenses.length === 0) return 0;
    const days = new Set(expenses.map(e => e.date)).size;
    return monthTotal / days;
  }, [expenses, monthTotal]);

  const COLORS = ['#2563EB', '#16A34A', '#DC2626', '#F59E0B', '#8B5CF6', '#6B7280'];

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Card>
          <h3 className="text-sm font-medium text-gray-600 dark:text-gray-400 mb-1">Today</h3>
          <p className="text-2xl font-bold text-gray-900 dark:text-white">
            ${todayTotal.toFixed(2)}
          </p>
        </Card>

        <Card>
          <h3 className="text-sm font-medium text-gray-600 dark:text-gray-400 mb-1">Last 7 Days</h3>
          <p className="text-2xl font-bold text-gray-900 dark:text-white">
            ${last7DaysTotal.toFixed(2)}
          </p>
        </Card>

        <Card>
          <h3 className="text-sm font-medium text-gray-600 dark:text-gray-400 mb-1">This Month</h3>
          <p className="text-2xl font-bold text-gray-900 dark:text-white">
            ${monthTotal.toFixed(2)}
          </p>
        </Card>
      </div>

      {categoryData.length > 0 && (
        <Card>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
            Category Breakdown
          </h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={categoryData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percent }) => `${name} ${((percent ?? 0) * 100).toFixed(0)}%`}
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
              >
                {categoryData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </Card>
      )}

      {categoryData.length > 0 && (
        <Card>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
            Category Spending
          </h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={categoryData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="value" fill="#2563EB" />
            </BarChart>
          </ResponsiveContainer>
        </Card>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Card>
          <h3 className="text-sm font-medium text-gray-600 dark:text-gray-400 mb-1">Top Category</h3>
          <p className="text-xl font-bold text-gray-900 dark:text-white">{topCategory}</p>
        </Card>

        <Card>
          <h3 className="text-sm font-medium text-gray-600 dark:text-gray-400 mb-1">Avg Daily Spend</h3>
          <p className="text-xl font-bold text-gray-900 dark:text-white">
            ${avgDaily.toFixed(2)}
          </p>
        </Card>
      </div>
    </div>
  );
};
