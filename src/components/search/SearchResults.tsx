import { Check, ExternalLink, Loader2, Mail, MapPin, Share2, ShieldOff } from 'lucide-react';
import LocationPicker from '@/components/map/LocationPicker';
import { useSettings } from '@/hooks/useSettings';
import type { RevealedLocation } from '@/lib/searchApi';
import type { DocumentType } from '@/i18n/translations';
import { useState } from 'react';

interface MatchResultProps {
  documentType: DocumentType;
  blurredPhotoUrl: string | null;
  paying: boolean;
  error: string | null;
  onPay: () => void;
}

export function MatchResult({ documentType, blurredPhotoUrl, paying, error, onPay }: MatchResultProps) {
  const { t } = useSettings();
  return (
    <div className="animate-fade-up space-y-6">
      <div>
        <h2 className="text-xl font-bold text-ink-50">{t.matchTitle}</h2>
        <p className="mt-2 text-sm text-ink-300">{t.matchText}</p>
      </div>

      <div className="card overflow-hidden">
        <div className="relative bg-ink-900">
          {blurredPhotoUrl ? (
            <img
              src={blurredPhotoUrl}
              alt={t.docTypes[documentType]}
              className="max-h-72 w-full select-none object-contain blur-[1px]"
              draggable={false}
              onContextMenu={(e) => e.preventDefault()}
            />
          ) : (
            <div className="flex h-56 items-center justify-center text-sm text-ink-400">{t.docTypes[documentType]}</div>
          )}
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink-950/80 to-transparent" />
        </div>
        <div className="flex items-center justify-between gap-4 px-5 py-4 text-sm">
          <span className="text-ink-300">{t.docTypes[documentType]}</span>
          <span className="text-xs text-ink-400">{t.blurredNote}</span>
        </div>
      </div>

      {error && (
        <p role="alert" className="error-text">
          {error}
        </p>
      )}

      <button type="button" onClick={onPay} disabled={paying} className="btn-primary w-full">
        {paying && <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />}
        {paying ? t.paying : t.payNow.replace('{amount}', '$1.40 USD')}
      </button>
    </div>
  );
}

interface RevealedLocationViewProps {
  location: RevealedLocation;
  photoUrl: string | null;
  emailSent: boolean;
}

export function RevealedLocationView({ location, photoUrl, emailSent }: RevealedLocationViewProps) {
  const { t } = useSettings();
  const [shared, setShared] = useState(false);
  const point = { lat: location.latitude, lng: location.longitude };
  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${location.latitude},${location.longitude}`;

  async function shareLocation() {
    const shareText = `${t.revealTitle}: ${location.address || t.pinPlaced}\n${mapsUrl}`;
    if (navigator.share) {
      await navigator.share({ title: t.revealTitle, text: shareText, url: mapsUrl });
    } else {
      await navigator.clipboard.writeText(shareText);
    }
    setShared(true);
    window.setTimeout(() => setShared(false), 2200);
  }

  return (
    <div className="animate-fade-up space-y-6">
      <div>
        <h2 className="text-xl font-bold text-ink-50">{t.revealTitle}</h2>
        <p className="mt-2 text-sm text-ink-300">{t.revealText}</p>
      </div>

      {photoUrl && (
        <div className="card overflow-hidden">
          <img
            src={photoUrl}
            alt={t.revealTitle}
            className="max-h-96 w-full bg-ink-900 object-contain"
            draggable={false}
            onContextMenu={(e) => e.preventDefault()}
          />
        </div>
      )}

      <LocationPicker value={point} />

      <div className="card space-y-3 p-5 text-sm">
        <p className="flex items-start gap-3 text-ink-100">
          <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
          <span>{location.address || t.pinPlaced}</span>
        </p>
        <p className={`flex items-start gap-3 ${emailSent ? 'text-success-400' : 'text-warning-400'}`}>
          {emailSent ? (
            <Mail className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          ) : (
            <ShieldOff className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          )}
          <span>{emailSent ? t.revealEmailSent : t.revealEmailFailed}</span>
        </p>
        <button type="button" onClick={() => void shareLocation()} className="btn-ghost w-full">
          {shared ? <Check className="h-4 w-4" aria-hidden="true" /> : <Share2 className="h-4 w-4" aria-hidden="true" />}
          {shared ? t.shareCopied : t.shareNative}
        </button>
      </div>

      <a href={mapsUrl} target="_blank" rel="noopener noreferrer" className="btn-ghost w-full">
        <ExternalLink className="h-4 w-4" aria-hidden="true" />
        {t.openInMaps}
      </a>
    </div>
  );
}