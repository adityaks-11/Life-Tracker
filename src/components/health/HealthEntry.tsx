import { useState } from 'react';
import { useHealth } from '../../hooks/useHealth';
import { getTodayString } from '../../utils/dateHelpers';
import { Card } from '../Card';
import { Button } from '../Button';

export const HealthEntry = () => {
  const { addHealth } = useHealth();
  const [date, setDate] = useState(getTodayString());
  const [weight, setWeight] = useState('');
  const [workout, setWorkout] = useState('');
  const [cardio, setCardio] = useState('');
  const [notes, setNotes] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await addHealth({
      date,
      weight: weight ? parseFloat(weight) : undefined,
      workout: workout || undefined,
      cardio: cardio ? parseInt(cardio) : undefined,
      notes: notes || undefined
    });
    setWeight('');
    setWorkout('');
    setCardio('');
    setNotes('');
  };

  return (
    <Card>
      <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Add Record</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Date</label>
          <input type="date" value={date} onChange={(e) => setDate(e.target.value)} className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-white" />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Weight (kg)</label>
          <input type="number" step="0.1" value={weight} onChange={(e) => setWeight(e.target.value)} placeholder="Optional" className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-white" />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Workout</label>
          <input type="text" value={workout} onChange={(e) => setWorkout(e.target.value)} placeholder="e.g., 30 min run" className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-white" />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Cardio/Steps</label>
          <input type="number" value={cardio} onChange={(e) => setCardio(e.target.value)} placeholder="Optional" className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-white" />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Notes</label>
          <textarea value={notes} onChange={(e) => setNotes(e.target.value)} placeholder="Optional" rows={2} className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-white" />
        </div>
        <Button type="submit" fullWidth>Save</Button>
      </form>
    </Card>
  );
};
