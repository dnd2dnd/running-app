export type Coordinate = {
  lat: number;
  lng: number;
};

export type RunningRoute = {
  id: string;
  name: string;
  coordinates: Coordinate[];
  distanceMeters: number;
  estimatedMinutes: number;
  createdAt: string;
};
