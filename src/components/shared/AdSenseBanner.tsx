import { useEffect } from 'react';
import { useAdFree } from '@/hooks/useAdFree';
import { useSettings } from '@/hooks/useSettings';

const AD_CLIENT = 'ca-pub-8776802189189795';

type AdsWindow = Window & { adsbygoogle?: unknown[] };

export default function AdSenseBanner() {
  const { t } = useSettings();
  const { adFree, loaded } = useAdFree();
  const visible = loaded && !adFree;

  useEffect(() => {
    if (!visible) return;
    try {
      const adsWindow = window as AdsWindow;
      (adsWindow.adsbygoogle = adsWindow.adsbygoogle ?? []).push({});
    } catch {
      return;
    }
  }, [visible]);

  if (!visible) return null;

  return (
    <div className="card space-y-3 p-4">
      <span className="block text-center text-xs uppercase tracking-wider text-ink-400">{t.adLabel}</span>
      <ins
        className="adsbygoogle block min-h-[100px] w-full"
        style={{ display: 'block' }}
        data-ad-client={AD_CLIENT}
        data-ad-format="auto"
        data-full-width-responsive="true"
      />
    </div>
  );
}