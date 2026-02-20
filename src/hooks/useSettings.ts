import { useLiveQuery } from 'dexie-react-hooks';
import { db } from '../db/database';

export const useSettings = () => {
  const settings = useLiveQuery(() => db.settings.toArray());

  const getSetting = (key: string): string | null => {
    const setting = settings?.find(s => s.key === key);
    return setting?.value || null;
  };

  const setSetting = async (key: string, value: string) => {
    const existing = await db.settings.where('key').equals(key).first();
    if (existing) {
      await db.settings.update(existing.id!, { value });
    } else {
      await db.settings.add({ key, value });
    }
  };

  return { settings: settings || [], getSetting, setSetting };
};
