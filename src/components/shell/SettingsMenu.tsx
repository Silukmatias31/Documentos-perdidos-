import { useEffect, useRef, useState } from 'react';
import { Check, EyeOff, Globe, Loader2, LogOut, Menu, Palette, Share2, X } from 'lucide-react';
import { useAuth } from '@/hooks/useAuth';
import { useAdFree } from '@/hooks/useAdFree';
import { useSettings } from '@/hooks/useSettings';
import { createAdFreeCheckout } from '@/lib/adFreeApi';
import { LANGUAGE_NAMES, LANGUAGES, type Lang } from '@/i18n/translations';
import { type ThemeName } from '@/context/SettingsContext';

const APP_URL = typeof window !== 'undefined' ? window.location.origin : '';

const THEMES: { id: ThemeName; labelKey: 'colorGreen' | 'colorRed' | 'colorGold'; swatch: string }[] = [
  { id: 'green', labelKey: 'colorGreen', swatch: '#39ff14' },
  { id: 'red', labelKey: 'colorRed', swatch: '#ff2e4d' },
  { id: 'gold', labelKey: 'colorGold', swatch: '#ffb800' },
];

export default function SettingsMenu() {
  const { t, lang, setLang, theme, setTheme } = useSettings();
  const { signOut } = useAuth();
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const [adsBusy, setAdsBusy] = useState(false);
  const [adsError, setAdsError] = useState<string | null>(null);
  const { adFree, loaded: adFreeLoaded } = useAdFree({ checkReturn: true });
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    function onPointer(event: MouseEvent) {
      if (panelRef.current && !panelRef.current.contains(event.target as Node)) setOpen(false);
    }
    function onKey(event: KeyboardEvent) {
      if (event.key === 'Escape') setOpen(false);
    }
    document.addEventListener('mousedown', onPointer);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onPointer);
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  async function shareApp() {
    if (navigator.share) {
      try {
        await navigator.share({ title: t.appName, text: t.shareText, url: APP_URL });
      } catch {
        return;
      }
      return;
    }
    try {
      await navigator.clipboard.writeText(`${t.shareText} ${APP_URL}`);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  }

  async function removeAds() {
    setAdsBusy(true);
    setAdsError(null);
    try {
      const { checkoutUrl } = await createAdFreeCheckout();
      if (!checkoutUrl) throw new Error('invalid_response');
      window.location.assign(checkoutUrl);
    } catch {
      setAdsError(t.genericError);
      setAdsBusy(false);
    }
  }

  return (
    <div ref={panelRef} className="relative">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-haspopup="menu"
        aria-label={t.menu}
        className="flex h-11 w-11 items-center justify-center rounded-xl border border-ink-700 bg-ink-900/80 text-ink-100 transition hover:border-accent hover:text-accent"
      >
        {open ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
      </button>

      {open && (
        <div
          role="menu"
          className="absolute right-0 z-40 mt-3 max-h-[min(78vh,40rem)] w-[min(22rem,calc(100vw-2rem))] origin-top-right animate-fade-up space-y-6 overflow-y-auto overscroll-contain rounded-2xl border border-ink-800 bg-ink-950 p-5 shadow-2xl shadow-black/60"
        >
          <section className="grid gap-3">
            {adFree ? (
              <p className="flex items-center gap-2 rounded-lg border border-success-500/40 bg-ink-900 px-4 py-3 text-sm font-medium text-success-400">
                <Check className="h-4 w-4" aria-hidden="true" />
                {t.menuAdsRemoved}
              </p>
            ) : (
              <button
                type="button"
                onClick={() => void removeAds()}
                disabled={!adFreeLoaded || adsBusy}
                className="btn-primary w-full"
              >
                {adsBusy ? (
                  <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                ) : (
                  <EyeOff className="h-4 w-4" aria-hidden="true" />
                )}
                {t.menuRemoveAds}
              </button>
            )}
            {adsError && (
              <p role="alert" className="error-text">
                {adsError}
              </p>
            )}
            <button type="button" onClick={() => void shareApp()} className="btn-ghost w-full">
              {copied ? <Check className="h-4 w-4 text-success-400" aria-hidden="true" /> : <Share2 className="h-4 w-4" aria-hidden="true" />}
              {copied ? t.shareCopied : t.shareNative}
            </button>
            <button
              type="button"
              onClick={() => void signOut()}
              className="btn-ghost w-full border-danger-500/60 text-danger-400 hover:border-danger-400"
            >
              <LogOut className="h-4 w-4" aria-hidden="true" />
              {t.menuSignOut}
            </button>
          </section>

          <section className="space-y-3">
            <h2 className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-accent">
              <Globe className="h-4 w-4" aria-hidden="true" />
              {t.menuLanguage}
            </h2>
            <div className="grid grid-cols-2 gap-2">
              {LANGUAGES.map((code: Lang) => (
                <button
                  key={code}
                  type="button"
                  onClick={() => setLang(code)}
                  aria-pressed={lang === code}
                  className={`rounded-lg border px-3 py-2 text-left text-sm transition ${
                    lang === code
                      ? 'border-accent bg-accent/10 text-accent'
                      : 'border-ink-700 text-ink-200 hover:border-ink-500'
                  }`}
                >
                  {LANGUAGE_NAMES[code]}
                </button>
              ))}
            </div>
          </section>

          <section className="space-y-3">
            <h2 className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-accent">
              <Palette className="h-4 w-4" aria-hidden="true" />
              {t.menuColor}
            </h2>
            <div className="grid grid-cols-3 gap-2">
              {THEMES.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setTheme(item.id)}
                  aria-pressed={theme === item.id}
                  className={`flex flex-col items-center gap-2 rounded-lg border px-2 py-3 text-xs transition ${
                    theme === item.id ? 'border-accent text-ink-50' : 'border-ink-700 text-ink-300 hover:border-ink-500'
                  }`}
                >
                  <span
                    className="h-6 w-6 rounded-full shadow-[0_0_14px_currentColor]"
                    style={{ backgroundColor: item.swatch, color: item.swatch }}
                    aria-hidden="true"
                  />
                  <span className="text-center leading-tight">{t[item.labelKey]}</span>
                </button>
              ))}
            </div>
          </section>
        </div>
      )}
    </div>
  );
}
