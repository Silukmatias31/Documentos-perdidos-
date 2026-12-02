import { createContext, useCallback, useEffect, useMemo, useState, type ReactNode } from 'react';
import { LANGUAGES, TRANSLATIONS, type Lang, type Translations } from '@/i18n/translations';

export type ThemeName = 'green' | 'red' | 'gold';

export interface Settings {
  lang: Lang;
  setLang: (lang: Lang) => void;
  t: Translations;
  theme: ThemeName;
  setTheme: (theme: ThemeName) => void;
  currency: string;
}

export const SettingsContext = createContext<Settings | null>(null);

const LANG_KEY = 'dp-lang';
const THEME_KEY = 'dp-theme';
const CURRENCY_KEY = 'dp-currency';
const DEFAULT_CURRENCY = 'USD';

function languageFromBrowser(): Lang {
  const code = navigator.language.slice(0, 2).toLowerCase();
  return (LANGUAGES as readonly string[]).includes(code) ? (code as Lang) : 'en';
}

function readStored<T extends string>(key: string, allowed: readonly T[], fallback: T): T {
  const value = localStorage.getItem(key);
  return value && (allowed as readonly string[]).includes(value) ? (value as T) : fallback;
}

async function detectCurrencyByIp(): Promise<string | null> {
  try {
    const response = await fetch('https://ipapi.co/json/');
    if (!response.ok) return null;
    const data: unknown = await response.json();
    if (data && typeof data === 'object' && 'currency' in data && typeof data.currency === 'string') {
      return /^[A-Z]{3}$/.test(data.currency) ? data.currency : null;
    }
    return null;
  } catch {
    return null;
  }
}

export function SettingsProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(() => readStored(LANG_KEY, LANGUAGES, languageFromBrowser()));
  const [theme, setThemeState] = useState<ThemeName>(() =>
    readStored<ThemeName>(THEME_KEY, ['green', 'red', 'gold'], 'green')
  );
  const [currency, setCurrency] = useState<string>(() => localStorage.getItem(CURRENCY_KEY) || DEFAULT_CURRENCY);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  useEffect(() => {
    let cancelled = false;
    detectCurrencyByIp().then((detected) => {
      if (cancelled || !detected) return;
      localStorage.setItem(CURRENCY_KEY, detected);
      setCurrency(detected);
    });
    return () => {
      cancelled = true;
    };
  }, []);

  const setLang = useCallback((next: Lang) => {
    localStorage.setItem(LANG_KEY, next);
    setLangState(next);
  }, []);

  const setTheme = useCallback((next: ThemeName) => {
    localStorage.setItem(THEME_KEY, next);
    setThemeState(next);
  }, []);

  const value = useMemo<Settings>(
    () => ({
      lang,
      setLang,
      t: TRANSLATIONS[lang],
      theme,
      setTheme,
      currency,
    }),
    [lang, setLang, theme, setTheme, currency]
  );

  return <SettingsContext.Provider value={value}>{children}</SettingsContext.Provider>;
}
