import { useState, useEffect, useCallback } from 'react';
import { supabase } from '../lib/supabase';
import type { AppData, UserSettings, DailyRecord } from '../types';
import { calculateTMB } from '../lib/calculations';

const DEFAULT_SETTINGS: UserSettings = {
  sex: 'M',
  age: 30,
  height: 180,
  weight: 80,
  activityLevel: 2,
  useNEAT: true,
  useTEF: true,
  neat: 150,
  tef: 10,
};

export function useAppData() {
  const [data, setData] = useState<AppData | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadData = useCallback(async () => {
    try {
      setIsLoading(true);
      const { data: records, error: err } = await supabase
        .from('get_real_data')
        .select('*')
        .limit(1);

      if (err) throw err;

      if (records && records.length > 0) {
        setData(records[0] as AppData);
      } else {
        const newData: AppData = {
          userId: 'default',
          settings: DEFAULT_SETTINGS,
          records: [],
          lastUpdated: new Date().toISOString(),
        };
        setData(newData);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Erro ao carregar dados');
      const newData: AppData = {
        userId: 'default',
        settings: DEFAULT_SETTINGS,
        records: [],
        lastUpdated: new Date().toISOString(),
      };
      setData(newData);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const saveData = useCallback(async (newData: AppData) => {
    try {
      newData.lastUpdated = new Date().toISOString();
      
      const { error: err } = await supabase
        .from('get_real_data')
        .upsert(newData, { onConflict: 'userId' });

      if (err) throw err;
      setData(newData);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Erro ao salvar dados');
    }
  }, []);

  const updateSettings = useCallback(
    async (settings: UserSettings) => {
      if (!data) return;
      const newData = { ...data, settings };
      await saveData(newData);
    },
    [data, saveData]
  );

  const addRecord = useCallback(
    async (record: DailyRecord) => {
      if (!data) return;
      const newRecords = [...data.records, record];
      const newData = { ...data, records: newRecords };
      await saveData(newData);
    },
    [data, saveData]
  );

  const updateRecord = useCallback(
    async (id: string, record: DailyRecord) => {
      if (!data) return;
      const newRecords = data.records.map(r => r.id === id ? record : r);
      const newData = { ...data, records: newRecords };
      await saveData(newData);
    },
    [data, saveData]
  );

  const deleteRecord = useCallback(
    async (id: string) => {
      if (!data) return;
      const newRecords = data.records.filter(r => r.id !== id);
      const newData = { ...data, records: newRecords };
      await saveData(newData);
    },
    [data, saveData]
  );

  return {
    data,
    isLoading,
    error,
    updateSettings,
    addRecord,
    updateRecord,
    deleteRecord,
    loadData,
  };
}
