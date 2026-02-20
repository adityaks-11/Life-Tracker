import { useHealth } from '../../hooks/useHealth';
import { Card } from '../Card';
import { Trash2 } from 'lucide-react';

export const HealthTable = () => {
  const { health, deleteHealth } = useHealth();
  const sorted = [...health].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  return (
    <Card>
      {sorted.length === 0 ? (
        <p className="text-center text-gray-500 py-8">No records</p>
      ) : (
        <div className="space-y-2">
          {sorted.map(record => (
            <div key={record.id} className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
              <div className="flex-1">
                <p className="text-sm font-medium text-gray-900 dark:text-white">{record.workout || 'No workout'}</p>
                <p className="text-xs text-gray-600 dark:text-gray-400">{record.date} {record.weight && `• ${record.weight} kg`}</p>
              </div>
              <button
                onClick={() => {
                  if (window.confirm('Are you sure you want to delete this record?')) {
                    deleteHealth(record.id!);
                  }
                }}
                className="p-1 text-red-600"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
      )}
    </Card>
  );
};
