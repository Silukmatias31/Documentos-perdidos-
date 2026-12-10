import { useEffect, useRef, useState } from 'react';
import L from 'leaflet';
import { useSettings } from '@/hooks/useSettings';
import type { PlaceResult } from '@/lib/geocode';

export interface LatLng {
  lat: number;
  lng: number;
}

interface LocationPickerProps {
  value: LatLng | null;
  onChange?: (point: LatLng) => void;
  onLocate?: (point: LatLng) => void;
  userLocation?: LatLng | null;
  candidates?: PlaceResult[];
  onSelectCandidate?: (place: PlaceResult) => void;
}

const DEFAULT_CENTER: L.LatLngTuple = [20, 0];
const NO_CANDIDATES: PlaceResult[] = [];
const PIN_ICON = L.divIcon({
  className: '',
  html: '<div class="dp-pin"><span></span></div>',
  iconSize: [36, 36],
  iconAnchor: [18, 34],
});
const CANDIDATE_ICON = L.divIcon({
  className: '',
  html: '<div class="dp-pin dp-pin-candidate"><span></span></div>',
  iconSize: [36, 36],
  iconAnchor: [18, 34],
});
const USER_DOT_STYLE: L.CircleMarkerOptions = {
  radius: 7,
  color: '#ffffff',
  weight: 2,
  fillColor: '#3b82f6',
  fillOpacity: 1,
};

export default function LocationPicker({
  value,
  onChange,
  onLocate,
  userLocation = null,
  candidates = NO_CANDIDATES,
  onSelectCandidate,
}: LocationPickerProps) {
  const { t } = useSettings();
  const containerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<L.Map | null>(null);
  const markerRef = useRef<L.Marker | null>(null);
  const userMarkerRef = useRef<L.CircleMarker | null>(null);
  const candidatesLayerRef = useRef<L.LayerGroup | null>(null);
  const onChangeRef = useRef(onChange);
  const onSelectRef = useRef(onSelectCandidate);
  const [locateError, setLocateError] = useState<string | null>(null);

  useEffect(() => {
    onChangeRef.current = onChange;
  }, [onChange]);

  useEffect(() => {
    onSelectRef.current = onSelectCandidate;
  }, [onSelectCandidate]);

  useEffect(() => {
    if (!containerRef.current || mapRef.current) return;
    const map = L.map(containerRef.current, {
      center: DEFAULT_CENTER,
      zoom: 2,
      zoomControl: false,
      attributionControl: true,
    });
    L.control.zoom({ position: 'bottomright' }).addTo(map);
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 19,
      attribution: '&copy; OpenStreetMap',
    }).addTo(map);

    map.on('click', (event: L.LeafletMouseEvent) => {
      onChangeRef.current?.({ lat: event.latlng.lat, lng: event.latlng.lng });
    });
    candidatesLayerRef.current = L.layerGroup().addTo(map);
    mapRef.current = map;

    return () => {
      map.remove();
      mapRef.current = null;
      markerRef.current = null;
      userMarkerRef.current = null;
      candidatesLayerRef.current = null;
    };
  }, []);

  useEffect(() => {
    const map = mapRef.current;
    if (!map || !value) return;
    if (!markerRef.current) {
      const marker = L.marker([value.lat, value.lng], {
        icon: PIN_ICON,
        draggable: Boolean(onChangeRef.current),
        keyboard: false,
      });
      marker.on('dragend', () => {
        const pos = marker.getLatLng();
        onChangeRef.current?.({ lat: pos.lat, lng: pos.lng });
      });
      marker.addTo(map);
      markerRef.current = marker;
    } else {
      markerRef.current.setLatLng([value.lat, value.lng]);
    }
    map.setView([value.lat, value.lng], Math.max(map.getZoom(), 16));
  }, [value]);

  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;
    if (!userLocation) {
      userMarkerRef.current?.remove();
      userMarkerRef.current = null;
      return;
    }
    if (!userMarkerRef.current) {
      userMarkerRef.current = L.circleMarker([userLocation.lat, userLocation.lng], USER_DOT_STYLE).addTo(map);
    } else {
      userMarkerRef.current.setLatLng([userLocation.lat, userLocation.lng]);
    }
  }, [userLocation]);

  useEffect(() => {
    const map = mapRef.current;
    const layer = candidatesLayerRef.current;
    if (!map || !layer) return;
    layer.clearLayers();
    if (candidates.length === 0) return;
    for (const place of candidates) {
      L.marker([place.lat, place.lng], { icon: CANDIDATE_ICON, title: place.label, alt: place.label })
        .on('click', () => onSelectRef.current?.(place))
        .addTo(layer);
    }
    const bounds = L.latLngBounds(candidates.map((place) => [place.lat, place.lng] as L.LatLngTuple));
    map.fitBounds(bounds.pad(0.2), { maxZoom: 16 });
  }, [candidates]);

  function handleLocate() {
    if (!navigator.geolocation) {
      setLocateError(t.locationDenied);
      return;
    }
    setLocateError(null);
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const point = { lat: pos.coords.latitude, lng: pos.coords.longitude };
        mapRef.current?.setView([point.lat, point.lng], 16);
        onLocate?.(point);
      },
      () => setLocateError(t.locationDenied),
      { enableHighAccuracy: true, timeout: 8000 }
    );
  }

  return (
    <div className="space-y-2">
      <div className="relative overflow-hidden rounded-2xl border border-ink-700">
        <div ref={containerRef} className="h-72 w-full sm:h-80" role="application" aria-label={t.locationTitle} />
        <button
          type="button"
          onClick={handleLocate}
          className="absolute left-3 top-3 z-[500] rounded-lg border border-ink-600 bg-ink-900/90 px-3 py-2 text-xs font-medium text-ink-100 backdrop-blur transition hover:border-accent hover:text-accent"
        >
          {t.myLocation}
        </button>
      </div>
      {locateError && (
        <p role="alert" className="error-text">
          {locateError}
        </p>
      )}
    </div>
  );
}