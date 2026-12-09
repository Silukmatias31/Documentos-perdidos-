import { useEffect, useState } from 'react';
import { ShieldCheck } from 'lucide-react';
import { useSettings } from '@/hooks/useSettings';

const AD_SECONDS = 5;

interface SponsoredAdProps {
  onFinish?: () => void;
}

export default function SponsoredAd({ onFinish }: SponsoredAdProps) {
  const { t } = useSettings();
  const [remaining, setRemaining] = useState(AD_SECONDS);

  useEffect(() => {
    if (remaining <= 0) {
      onFinish?.();
      return;
    }
    const timer = window.setTimeout(() => setRemaining((r) => r - 1), 1000);
    return () => window.clearTimeout(timer);
  }, [remaining, onFinish]);

  const progress = ((AD_SECONDS - remaining) / AD_SECONDS) * 100;

  return (
    <div className="animate-fade-up space-y-6">
      <div className="flex items-center justify-between">
        <span className="rounded-full border border-ink-700 px-3 py-1 text-xs uppercase tracking-wider text-ink-300">
          {t.adLabel}
        </span>
        <span className="font-display text-sm tabular-nums text-accent">{Math.max(remaining, 0)} s</span>
      </div>

      <div className="card relative overflow-hidden p-8 text-center">
        <div className="absolute inset-x-0 top-0 h-1 bg-ink-800">
          <div
            className="h-full bg-accent transition-[width] duration-1000 ease-linear"
            style={{ width: `${progress}%` }}
          />
        </div>
        <span className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl border border-accent/40 bg-accent/10 text-accent">
          <ShieldCheck className="h-8 w-8" aria-hidden="true" />
        </span>
        <p className="font-display text-lg text-ink-50">Documentos Perdidos</p>
        <p className="mt-2 text-sm text-ink-300">
          {t.adWait.replace('{seconds}', String(Math.max(remaining, 0)))}
        </p>
      </div>
    </div>
  );
}
