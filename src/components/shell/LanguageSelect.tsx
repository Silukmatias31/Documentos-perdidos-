import { Globe } from 'lucide-react';
import { useSettings } from '@/hooks/useSettings';
import { LANGUAGE_NAMES, LANGUAGES, type Lang } from '@/i18n/translations';

export default function LanguageSelect() {
  const { lang, setLang, t } = useSettings();
  return (
    <label className="relative inline-flex items-center gap-2 rounded-lg border border-ink-700 bg-ink-900/90 px-3 py-2 text-sm text-ink-100 transition hover:border-accent">
      <Globe className="h-4 w-4 text-accent" aria-hidden="true" />
      <span className="sr-only">{t.menuLanguage}</span>
      <select
        value={lang}
        onChange={(e) => setLang(e.target.value as Lang)}
        className="cursor-pointer bg-transparent pr-1 focus:outline-none"
      >
        {LANGUAGES.map((code) => (
          <option key={code} value={code} className="bg-ink-900">
            {LANGUAGE_NAMES[code]}
          </option>
        ))}
      </select>
    </label>
  );
}
