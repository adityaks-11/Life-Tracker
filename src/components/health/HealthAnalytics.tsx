import { useMemo } from 'react';
import { useHealth } from '../../hooks/useHealth';
import { getLast7Days } from '../../utils/dateHelpers';
import { Card } from '../Card';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

export const HealthAnalytics = () => {
  const { health } = useHealth();

  const workoutCount = useMemo(() => health.filter(h => h.workout).length, [health]);
  const last7 = getLast7Days();
  const weeklyWorkouts = useMemo(() => health.filter(h => last7.includes(h.date) && h.workout).length, [health, last7]);

  const weightData = useMemo(() => {
    return health.filter(h => h.weight).sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())
      .map(h => ({ date: h.date, weight: h.weight }));
  }, [health]);

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 gap-4">
        <Card>
          <h3 className="text-sm text-gray-600 dark:text-gray-400">Workouts</h3>
          <p className="text-2xl font-bold text-gray-900 dark:text-white">{workoutCount}</p>
        </Card>
        <Card>
          <h3 className="text-sm text-gray-600 dark:text-gray-400">This Week</h3>
          <p className="text-2xl font-bold text-gray-900 dark:text-white">{weeklyWorkouts}/7</p>
        </Card>
      </div>

      {weightData.length > 1 && (
        <Card>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Weight Trend</h3>
          <ResponsiveContainer width="100%" height={250}>
            <LineChart data={weightData}>
              <CartesianGrid />
              <XAxis dataKey="date" />
              <YAxis domain={['dataMin - 2', 'dataMax + 2']} />
              <Tooltip />
              <Line type="monotone" dataKey="weight" stroke="#16A34A" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        </Card>
      )}
    </div>
  );
};
