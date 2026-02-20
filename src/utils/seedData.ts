import { db } from '../db/database';
import { getCurrentMonth, getTodayString } from './dateHelpers';

export const seedSampleData = async () => {
  const currentMonth = getCurrentMonth();
  const today = getTodayString();

  const existingExpenses = await db.expenses.count();
  if (existingExpenses > 0) return;

  const sampleExpenses = [
    { date: today, category: 'Food', description: 'Grocery shopping', amount: 85.50, month: currentMonth },
    { date: today, category: 'Transport', description: 'Gas', amount: 45.00, month: currentMonth },
    { date: today, category: 'Food', description: 'Lunch', amount: 12.50, month: currentMonth },
    { date: today, category: 'Personal', description: 'Haircut', amount: 30.00, month: currentMonth },
    { date: today, category: 'Shopping', description: 'Shoes', amount: 75.00, month: currentMonth },
    { date: today, category: 'Fun', description: 'Movie', amount: 25.00, month: currentMonth }
  ];

  const sampleHealth = [
    { date: today, weight: 70.5, workout: '30 min run', cardio: 5000, notes: 'Great!', month: currentMonth },
    { date: today, weight: 70.3, workout: 'Gym', cardio: 3000, notes: 'Upper body', month: currentMonth }
  ];

  await db.expenses.bulkAdd(sampleExpenses);
  await db.health.bulkAdd(sampleHealth);
};
