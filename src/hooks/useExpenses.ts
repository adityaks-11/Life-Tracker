import { useLiveQuery } from 'dexie-react-hooks';
import { db, ExpenseRecord } from '../db/database';
import { getCurrentMonth } from '../utils/dateHelpers';

export const useExpenses = (month?: string) => {
  const currentMonth = month || getCurrentMonth();

  const expenses = useLiveQuery(
    () => db.expenses.where('month').equals(currentMonth).toArray(),
    [currentMonth]
  );

  const addExpense = async (expense: Omit<ExpenseRecord, 'id' | 'month'>) => {
    await db.expenses.add({ ...expense, month: currentMonth });
  };

  const updateExpense = async (id: number, expense: Partial<ExpenseRecord>) => {
    await db.expenses.update(id, expense);
  };

  const deleteExpense = async (id: number) => {
    await db.expenses.delete(id);
  };

  const clearMonthExpenses = async () => {
    const toDelete = await db.expenses.where('month').equals(currentMonth).toArray();
    await db.expenses.bulkDelete(toDelete.map(e => e.id!));
  };

  return { expenses: expenses || [], addExpense, updateExpense, deleteExpense, clearMonthExpenses };
};
