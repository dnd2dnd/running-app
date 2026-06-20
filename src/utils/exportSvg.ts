import type { Coordinate } from '@/types/route';

const PADDING_RATIO = 0.1;

export function coordsToSvg(coords: Coordinate[], size = 500): string {
  if (coords.length < 2) return '';

  const lats = coords.map((c) => c.lat);
  const lngs = coords.map((c) => c.lng);

  const minLat = Math.min(...lats);
  const maxLat = Math.max(...lats);
  const minLng = Math.min(...lngs);
  const maxLng = Math.max(...lngs);

  const latSpan = maxLat - minLat || 0.001;
  const lngSpan = maxLng - minLng || 0.001;

  const padding = Math.max(latSpan, lngSpan) * PADDING_RATIO;
  const padLat = minLat - padding;
  const padLng = minLng - padding;
  const totalLatSpan = latSpan + padding * 2;
  const totalLngSpan = lngSpan + padding * 2;

  const toX = (lng: number) => ((lng - padLng) / totalLngSpan) * size;
  // y축 반전: 위도가 높을수록 화면 위쪽
  const toY = (lat: number) => (1 - (lat - padLat) / totalLatSpan) * size;

  const points = coords.map((c) => `${toX(c.lng).toFixed(2)},${toY(c.lat).toFixed(2)}`).join(' ');

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${size} ${size}" width="${size}" height="${size}">
  <rect width="${size}" height="${size}" fill="#f5f5f5"/>
  <polyline
    points="${points}"
    fill="none"
    stroke="#FF6B35"
    stroke-width="4"
    stroke-linecap="round"
    stroke-linejoin="round"
  />
  <circle cx="${toX(coords[0].lng).toFixed(2)}" cy="${toY(coords[0].lat).toFixed(2)}" r="8" fill="#4CAF50"/>
  <circle cx="${toX(coords[coords.length - 1].lng).toFixed(2)}" cy="${toY(coords[coords.length - 1].lat).toFixed(2)}" r="8" fill="#F44336"/>
</svg>`;
}
