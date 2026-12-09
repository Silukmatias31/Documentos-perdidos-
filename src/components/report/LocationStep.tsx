import { useCallback, useEffect, useRef, useState } from 'react';
import { Search } from 'lucide-react';
import LocationPicker, { type LatLng } from '@/components/map/LocationPicker';
import { StepNav } from '@/components/shared/FlowStepper';
import { useSettings } from '@/hooks/useSettings';
import { searchPlaces, type PlaceResult } from '@/lib/geocode';

interface LocationStepProps {
  point: LatLng | null;
  address: string;
  description: string;
  onPointChange: (point: LatLng, address?: string) => void;
  onDescriptionChange: (value: string) => void;
  onBack: () => void;
  onNext: () => void;
}

export default function LocationStep({
  point,
  address,
  description,
  onPointChange,
  onDescriptionChange,
  onBack,
  onNext,
}: LocationStepProps) {
  const { lang, t } = useSettings();
  const [query, setQuery] = useState('');
  const [searching, setSearching] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [userLocation, setUserLocation] = useState<LatLng | null>(null);
  const [candidates, setCandidates] = useState<PlaceResult[]>([]);
  const searchIdRef = useRef(0);

  useEffect(() => {
    let cancelled = false;
    const locate = async () => {
      if ('geolocation' in navigator) {
        const point = await new Promise<LatLng | null>((resolve) => {
          navigator.geolocation.getCurrentPosition(
            ({ coords }) => resolve({ lat: coords.latitude, lng: coords.longitude }),
            () => resolve(null),
            { enableHighAccuracy: false, timeout: 5000, maximumAge: 300000 }
          );
        });
        if (!cancelled && point) {
          setUserLocation(point);
          return;
        }
      }

      try {
        const response = await fetch('https://ipapi.co/json/');
        if (!response.ok) return;
        const data: unknown = await response.json();
        if (!data || typeof data !== 'object' || !('latitude' in data) || !('longitude' in data)) return;
        const lat = Number(data.latitude);
        const lng = Number(data.longitude);
        if (!cancelled && Number.isFinite(lat) && Number.isFinite(lng)) setUserLocation({ lat, lng });
      } catch {
        return;
      }
    };
    void locate();
    return () => {
      cancelled = true;
    };
  }, []);

  const runSearch = useCallback(async (searchTerm = query.trim()) => {
    const trimmed = searchTerm.trim();
    if (!trimmed) return;
    const searchId = ++searchIdRef.current;
    setSearching(true);
    setError(null);
    setCandidates([]);
    try {
      const results = await searchPlaces(trimmed, userLocation, lang);
      if (searchId !== searchIdRef.current) return;
      if (results.length === 0) {
        setError(t.addressNotFound);
      } else {
        setCandidates(results);
      }
    } catch {
      setError(t.networkError);
    } finally {
      if (searchId === searchIdRef.current) setSearching(false);
    }
  }, [lang, query, t.addressNotFound, t.networkError, userLocation]);

  useEffect(() => {
    const trimmed = query.trim();
    if (trimmed.length < 2) {
      setCandidates([]);
      return;
    }

    const timer = window.setTimeout(() => {
      void runSearch(trimmed);
    }, 350);
    return () => window.clearTimeout(timer);
  }, [query, userLocation, lang, runSearch]);

  function selectPlace(place: PlaceResult) {
    setCandidates([]);
    onPointChange({ lat: place.lat, lng: place.lng }, place.label);
  }

  function handleMapPick(next: LatLng) {
    setCandidates([]);
    onPointChange(next, '');
  }

  return (
    <div className="animate-fade-up space-y-6">
      <div>
        <h2 className="text-xl font-bold text-ink-50">{t.locationTitle}</h2>
        <p className="mt-2 text-sm text-ink-300">{t.locationHint}</p>
      </div>

      <form
        className="flex gap-2"
        onSubmit={(e) => {
          e.preventDefault();
          void runSearch();
        }}
      >
        <label htmlFor="address-search" className="sr-only">
          {t.addressSearch}
        </label>
        <input
          id="address-search"
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={t.addressSearch}
          className="field"
          autoComplete="off"
          aria-autocomplete="list"
          aria-controls="place-suggestions"
        />
        <button type="submit" disabled={searching || !query.trim()} className="btn-ghost shrink-0">
          <Search className="h-4 w-4" aria-hidden="true" />
          {searching ? t.loading : t.addressSearchButton}
        </button>
      </form>
      {error && (
        <p role="alert" className="error-text">
          {error}
        </p>
      )}

      {candidates.length > 0 && (
        <div id="place-suggestions" role="listbox" className="-mt-3 overflow-hidden rounded-xl border border-ink-700 bg-ink-900 shadow-xl">
          {candidates.map((place) => (
            <button
              key={`${place.lat}-${place.lng}-${place.label}`}
              type="button"
              role="option"
              onClick={() => selectPlace(place)}
              className="block w-full border-b border-ink-800 px-4 py-3 text-left text-sm text-ink-200 transition last:border-0 hover:bg-ink-800 hover:text-accent"
            >
              {place.label}
            </button>
          ))}
        </div>
      )}

      <LocationPicker
        value={point}
        onChange={handleMapPick}
        onLocate={setUserLocation}
        userLocation={userLocation}
        candidates={candidates}
        onSelectCandidate={selectPlace}
      />

      {candidates.length > 0 ? (
        <p className="text-sm text-accent">{t.pickPlaceHint}</p>
      ) : (
        <p className="text-sm text-ink-300">
          {point ? (address ? `${t.pinPlaced}: ${address}` : t.pinPlaced) : t.pinMissing}
        </p>
      )}

      <div className="space-y-2">
        <label htmlFor="description" className="label">
          {t.descriptionLabel}
        </label>
        <textarea
          id="description"
          className="field resize-none"
          rows={3}
          maxLength={500}
          placeholder={t.descriptionHint}
          value={description}
          onChange={(e) => onDescriptionChange(e.target.value)}
        />
      </div>

      <StepNav onBack={onBack} onNext={onNext} nextDisabled={!point} />
    </div>
  );
}