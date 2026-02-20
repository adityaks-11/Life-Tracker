import { useLiveQuery } from 'dexie-react-hooks';
import { db, HealthRecord } from '../db/database';
import { getCurrentMonth } from '../utils/dateHelpers';

export const useHealth = (month?: string) => {
  const currentMonth = month || getCurrentMonth();

  const health = useLiveQuery(
    () => db.health.where('month').equals(currentMonth).toArray(),
    [currentMonth]
  );

  const addHealth = async (record: Omit<HealthRecord, 'id' | 'month'>) => {
    await db.health.add({ ...record, month: currentMonth });
  };

  const updateHealth = async (id: number, record: Partial<HealthRecord>) => {
    await db.health.update(id, record);
  };

  const deleteHealth = async (id: number) => {
    await db.health.delete(id);
  };

  const clearMonthHealth = async () => {
    const toDelete = await db.health.where('month').equals(currentMonth).toArray();
    await db.health.bulkDelete(toDelete.map(h => h.id!));
  };

  return { health: health || [], addHealth, updateHealth, deleteHealth, clearMonthHealth };
};
