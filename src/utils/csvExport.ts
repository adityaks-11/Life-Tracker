import { ExpenseRecord, HealthRecord } from '../db/database';

export const exportExpensesToCSV = (expenses: ExpenseRecord[], month: string): void => {
  const headers = ['Date', 'Category', 'Description', 'Amount'];
  const rows = expenses.map(exp => [
    exp.date,
    exp.category,
    exp.description,
    exp.amount.toString()
  ]);

  const csvContent = [
    headers.join(','),
    ...rows.map(row => row.map(cell => `"${cell}"`).join(','))
  ].join('\n');

  downloadCSV(csvContent, `expenses-${month}.csv`);
};

export const exportHealthToCSV = (health: HealthRecord[], month: string): void => {
  const headers = ['Date', 'Weight', 'Workout', 'Cardio/Steps', 'Notes'];
  const rows = health.map(h => [
    h.date,
    h.weight?.toString() || '',
    h.workout || '',
    h.cardio?.toString() || '',
    h.notes || ''
  ]);

  const csvContent = [
    headers.join(','),
    ...rows.map(row => row.map(cell => `"${cell}"`).join(','))
  ].join('\n');

  downloadCSV(csvContent, `health-${month}.csv`);
};

export const exportAllDataToJSON = async (db: any): Promise<void> => {
  const expenses = await db.expenses.toArray();
  const health = await db.health.toArray();
  const settings = await db.settings.toArray();

  const data = {
    expenses,
    health,
    settings,
    exportDate: new Date().toISOString()
  };

  const jsonContent = JSON.stringify(data, null, 2);
  const blob = new Blob([jsonContent], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `backup-${new Date().toISOString().split('T')[0]}.json`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
};

const downloadCSV = (content: string, filename: string): void => {
  const blob = new Blob([content], { type: 'text/csv' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
};
