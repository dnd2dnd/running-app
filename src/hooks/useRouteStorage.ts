import { useState, useEffect, useCallback } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import type { RunningRoute } from '@/types/route';

const STORAGE_KEY = 'running_routes';

type UseRouteStorageReturn = {
  routes: RunningRoute[];
  isLoading: boolean;
  saveRoute: (route: RunningRoute) => Promise<void>;
  deleteRoute: (id: string) => Promise<void>;
  refresh: () => Promise<void>;
};

async function loadRoutes(): Promise<RunningRoute[]> {
  const raw = await AsyncStorage.getItem(STORAGE_KEY);
  if (!raw) return [];
  return JSON.parse(raw) as RunningRoute[];
}

async function persistRoutes(routes: RunningRoute[]): Promise<void> {
  await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(routes));
}

export function useRouteStorage(): UseRouteStorageReturn {
  const [routes, setRoutes] = useState<RunningRoute[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const refresh = useCallback(async () => {
    setIsLoading(true);
    const loaded = await loadRoutes();
    setRoutes(loaded);
    setIsLoading(false);
  }, []);

  useEffect(() => {
    refresh();
  }, [refresh]);

  const saveRoute = useCallback(async (route: RunningRoute) => {
    const current = await loadRoutes();
    const updated = [route, ...current.filter((r) => r.id !== route.id)];
    await persistRoutes(updated);
    setRoutes(updated);
  }, []);

  const deleteRoute = useCallback(async (id: string) => {
    const current = await loadRoutes();
    const updated = current.filter((r) => r.id !== id);
    await persistRoutes(updated);
    setRoutes(updated);
  }, []);

  return { routes, isLoading, saveRoute, deleteRoute, refresh };
}
