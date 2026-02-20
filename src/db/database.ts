import Dexie, { Table } from 'dexie';

export interface ExpenseRecord {
  id?: number;
  date: string;
  category: string;
  description: string;
  amount: number;
  month: string;
}

export interface HealthRecord {
  id?: number;
  date: string;
  weight?: number;
  workout?: string;
  cardio?: number;
  notes?: string;
  month: string;
}

export interface AppSettings {
  id?: number;
  key: string;
  value: string;
}

export class AppDatabase extends Dexie {
  expenses!: Table<ExpenseRecord>;
  health!: Table<HealthRecord>;
  settings!: Table<AppSettings>;

  constructor() {
    super('PersonalTrackerDB');
    this.version(1).stores({
      expenses: '++id, date, category, month',
      health: '++id, date, month',
      settings: '++id, key'
    });
  }
}

export const db = new AppDatabase();

export const EXPENSE_CATEGORIES = [
  'Food',
  'Personal',
  'Transport',
  'Shopping',
  'Fun',
  'Misc'
] as const;

export type ExpenseCategory = typeof EXPENSE_CATEGORIES[number];
