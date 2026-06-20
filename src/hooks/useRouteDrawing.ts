import { useState, useCallback } from 'react';
import type { Coordinate } from '@/types/route';
import { calcDistanceMeters, calcEstimatedMinutes } from '@/utils/geo';

type UseRouteDrawingReturn = {
  coordinates: Coordinate[];
  isDrawing: boolean;
  distanceMeters: number;
  estimatedMinutes: number;
  toggleDrawing: () => void;
  addCoordinate: (coord: Coordinate) => void;
  removeLastPoint: () => void;
  clearAll: () => void;
};

export function useRouteDrawing(): UseRouteDrawingReturn {
  const [coordinates, setCoordinates] = useState<Coordinate[]>([]);
  const [isDrawing, setIsDrawing] = useState(false);

  const toggleDrawing = useCallback(() => {
    setIsDrawing((prev) => !prev);
  }, []);

  const addCoordinate = useCallback((coord: Coordinate) => {
    setCoordinates((prev) => [...prev, coord]);
  }, []);

  const removeLastPoint = useCallback(() => {
    setCoordinates((prev) => prev.slice(0, -1));
  }, []);

  const clearAll = useCallback(() => {
    setCoordinates([]);
  }, []);

  const distanceMeters = calcDistanceMeters(coordinates);
  const estimatedMinutes = calcEstimatedMinutes(distanceMeters);

  return {
    coordinates,
    isDrawing,
    distanceMeters,
    estimatedMinutes,
    toggleDrawing,
    addCoordinate,
    removeLastPoint,
    clearAll,
  };
}
