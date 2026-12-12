import type { LatLng } from '@/components/map/LocationPicker';

export interface PlaceResult {
  lat: number;
  lng: number;
  label: string;
}

const SEARCH_RADIUS_KM = 10;
const NOMINATIM_LIMIT = 20;
const MAX_RESULTS = 8;
const KM_PER_DEGREE_LAT = 111.32;
const EARTH_RADIUS_KM = 6371;

function distanceKm(a: LatLng, b: LatLng): number {
  const dLat = ((b.lat - a.lat) * Math.PI) / 180;
  const dLng = ((b.lng - a.lng) * Math.PI) / 180;
  const h =
    Math.sin(dLat / 2) ** 2 +
    Math.cos((a.lat * Math.PI) / 180) * Math.cos((b.lat * Math.PI) / 180) * Math.sin(dLng / 2) ** 2;
  return 2 * EARTH_RADIUS_KM * Math.asin(Math.min(1, Math.sqrt(h)));
}

function parsePlaces(data: unknown, fallbackLabel: string): PlaceResult[] {
  if (!Array.isArray(data)) return [];
  const places: PlaceResult[] = [];
  for (const item of data) {
    if (!item || typeof item !== 'object') continue;
    const { lat, lon, display_name: label } = item as Record<string, unknown>;
    const latitude = Number(lat);
    const longitude = Number(lon);
    if (!Number.isFinite(latitude) || !Number.isFinite(longitude)) continue;
    places.push({ lat: latitude, lng: longitude, label: typeof label === 'string' ? label : fallbackLabel });
  }
  return places;
}

async function queryPlaces(query: string, language: string, extra: Record<string, string>): Promise<PlaceResult[]> {
  const params = new URLSearchParams({
    format: 'jsonv2',
    limit: String(NOMINATIM_LIMIT),
    q: query,
    'accept-language': language,
    addressdetails: '1',
    ...extra,
  });
  const response = await fetch(`https://nominatim.openstreetmap.org/search?${params.toString()}`);
  if (!response.ok) throw new Error(`geocode_${response.status}`);
  return parsePlaces(await response.json(), query);
}

function viewboxAround(center: LatLng, radiusKm: number): string {
  const latDelta = radiusKm / KM_PER_DEGREE_LAT;
  const lngDelta = radiusKm / (KM_PER_DEGREE_LAT * Math.cos((center.lat * Math.PI) / 180));
  return [center.lng - lngDelta, center.lat + latDelta, center.lng + lngDelta, center.lat - latDelta].join(',');
}

export async function searchPlaces(query: string, near: LatLng | null, language = 'en'): Promise<PlaceResult[]> {
  if (!near) return queryPlaces(query, language, {});

  const found = await queryPlaces(query, language, {
    viewbox: viewboxAround(near, SEARCH_RADIUS_KM),
    bounded: '1',
  });
  return found
    .map((place) => ({ place, km: distanceKm(near, place) }))
    .filter(({ km }) => km <= SEARCH_RADIUS_KM)
    .sort((a, b) => a.km - b.km)
    .slice(0, MAX_RESULTS)
    .map(({ place }) => place);
}