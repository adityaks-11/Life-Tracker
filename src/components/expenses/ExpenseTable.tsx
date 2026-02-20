import { useState } from 'react';
import { useExpenses } from '../../hooks/useExpenses';
import { ExpenseRecord, EXPENSE_CATEGORIES } from '../../db/database';
import { Card } from '../Card';
import { Pencil, Trash2 } from 'lucide-react';

export const ExpenseTable = () => {
  const { expenses, updateExpense, deleteExpense } = useExpenses();
  const [filterCategory, setFilterCategory] = useState<string>('all');
  const [sortBy, setSortBy] = useState<'date' | 'amount'>('date');
  const [editingId, setEditingId] = useState<number | null>(null);
  const [editForm, setEditForm] = useState<Partial<ExpenseRecord>>({});

  const filteredExpenses = expenses
    .filter(exp => filterCategory === 'all' || exp.category === filterCategory)
    .sort((a, b) => sortBy === 'date'
      ? new Date(b.date).getTime() - new Date(a.date).getTime()
      : b.amount - a.amount);

  const startEdit = (expense: ExpenseRecord) => {
    setEditingId(expense.id!);
    setEditForm(expense);
  };

  const saveEdit = async () => {
    if (editingId) {
      await updateExpense(editingId, editForm);
      setEditingId(null);
    }
  };

  return (
    <Card>
      <div className="flex gap-3 mb-4">
        <select
          value={filterCategory}
          onChange={(e) => setFilterCategory(e.target.value)}
          className="flex-1 px-3 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-white text-sm"
        >
          <option value="all">All</option>
          {EXPENSE_CATEGORIES.map(cat => (
            <option key={cat} value={cat}>{cat}</option>
          ))}
        </select>
        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value as 'date' | 'amount')}
          className="flex-1 px-3 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-white text-sm"
        >
          <option value="date">By Date</option>
          <option value="amount">By Amount</option>
        </select>
      </div>

      {filteredExpenses.length === 0 ? (
        <p className="text-center text-gray-500 py-8">No expenses</p>
      ) : (
        <div className="space-y-2">
          {filteredExpenses.map(expense => (
            <div key={expense.id} className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
              {editingId === expense.id ? (
                <>
                  <div className="flex-1">
                    <input
                      type="date"
                      value={editForm.date}
                      onChange={(e) => setEditForm({...editForm, date: e.target.value})}
                      className="w-full px-2 py-1 text-sm rounded border dark:bg-gray-700"
                    />
                  </div>
                  <div className="flex gap-2 ml-2">
                    <button onClick={saveEdit} className="text-xs px-2 py-1 bg-green-600 text-white rounded">Save</button>
                    <button onClick={() => setEditingId(null)} className="text-xs px-2 py-1 bg-gray-600 text-white rounded">Cancel</button>
                  </div>
                </>
              ) : (
                <>
                  <div className="flex-1">
                    <p className="text-sm font-medium text-gray-900 dark:text-white">{expense.description}</p>
                    <p className="text-xs text-gray-600 dark:text-gray-400">{expense.date} • {expense.category}</p>
                  </div>
                  <p className="text-sm font-semibold text-gray-900 dark:text-white mr-3">${expense.amount.toFixed(2)}</p>
                  <div className="flex gap-2">
                    <button onClick={() => startEdit(expense)} className="p-1 text-blue-600 dark:text-blue-400">
                      <Pencil className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => {
                        if (window.confirm('Are you sure you want to delete this expense?')) {
                          deleteExpense(expense.id!);
                        }
                      }}
                      className="p-1 text-red-600 dark:text-red-400"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </>
              )}
            </div>
          ))}
        </div>
      )}
    </Card>
  );
};
