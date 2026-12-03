import { useSettings } from '@/hooks/useSettings';
import { useAuth } from '@/hooks/useAuth';
import { nameFromEmail } from '@/lib/displayName';
import SettingsMenu from '@/components/shell/SettingsMenu';

export default function AppHeader() {
  const { t } = useSettings();
  const { session } = useAuth();
  const email = session?.user.email ?? '';
  const name = nameFromEmail(email);

  return (
    <header className="sticky top-0 z-30 border-b border-ink-800/80 bg-ink-950/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-2xl items-center justify-between gap-4 px-5 py-3">
        <div className="flex min-w-0 items-center gap-3">
          <img
            src="/logo.png"
            alt={t.appName}
            className="h-10 w-auto max-w-[148px] rounded-lg border border-white/10 object-contain shadow-sm"
          />
          <p className="min-w-0 truncate font-display text-sm text-ink-50 sm:text-base" aria-live="polite">
            {t.greeting.replace('{name}', name)}
          </p>
        </div>
        <SettingsMenu />
      </div>
    </header>
  );
}