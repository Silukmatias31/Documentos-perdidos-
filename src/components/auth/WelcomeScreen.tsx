import { useCallback, useState, type FormEvent } from 'react';
import { Mail } from 'lucide-react';
import { supabase } from '@/lib/supabase';
import { useSettings } from '@/hooks/useSettings';
import LanguageSelect from '@/components/shell/LanguageSelect';
import TermsDialog from '@/components/shared/TermsDialog';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

interface WelcomeScreenProps {
  onCodeSent: (email: string) => void;
}

export default function WelcomeScreen({ onCodeSent }: WelcomeScreenProps) {
  const { t } = useSettings();
  const [email, setEmail] = useState('');
  const [accepted, setAccepted] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [sending, setSending] = useState(false);
  const [termsOpen, setTermsOpen] = useState(false);
  const closeTerms = useCallback(() => setTermsOpen(false), []);
  const [termsBefore, termsAfter] = t.termsText.split('{terms}');

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const normalized = email.trim().toLowerCase();
    if (!EMAIL_PATTERN.test(normalized)) {
      setError(t.invalidEmail);
      return;
    }
    if (!accepted) {
      setError(t.termsRequired);
      return;
    }
    setError(null);
    setSending(true);
    const { error: sendError } = await supabase.auth.signInWithOtp({
      email: normalized,
      options: { shouldCreateUser: true },
    });
    setSending(false);
    if (sendError) {
      setError(sendError.message.toLowerCase().includes('rate') ? t.genericError : t.networkError);
      return;
    }
    onCodeSent(normalized);
  }

  return (
    <div className="mx-auto flex min-h-dvh w-full max-w-md flex-col justify-center px-6 py-10">
      <div className="absolute right-4 top-4">
        <LanguageSelect />
      </div>

      <div className="animate-fade-up">
        <div className="mb-8 w-full max-w-[280px] overflow-hidden rounded-2xl border border-white/15 bg-ink-900 shadow-[0_0_36px_rgb(var(--accent)/0.18)]">
          <img
            src="/logo.png"
            alt={t.appName}
            className="block h-auto w-full object-contain"
          />
        </div>
        <h1 className="text-3xl font-bold text-ink-50">{t.welcomeTitle}</h1>
        <p className="mt-3 text-ink-300">{t.welcomeSubtitle}</p>
      </div>

      <form onSubmit={handleSubmit} className="card animate-fade-up mt-8 space-y-5 p-6 [animation-delay:120ms]" noValidate>
        <div>
          <label htmlFor="email" className="label">
            {t.emailLabel}
          </label>
          <div className="relative">
            <Mail className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-ink-400" aria-hidden="true" />
            <input
              id="email"
              type="email"
              inputMode="email"
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder={t.emailPlaceholder}
              className="field pl-12"
            />
          </div>
        </div>

        <div className="flex items-start gap-3 text-sm text-ink-200">
          <input
            id="accept-terms"
            type="checkbox"
            checked={accepted}
            onChange={(e) => setAccepted(e.target.checked)}
            className="mt-0.5 h-5 w-5 shrink-0 cursor-pointer accent-[rgb(var(--accent))]"
          />
          <label htmlFor="accept-terms" className="cursor-pointer leading-relaxed">
            {termsBefore}
            <button
              type="button"
              onClick={(e) => {
                e.preventDefault();
                setTermsOpen(true);
              }}
              className="font-semibold text-accent underline underline-offset-4 transition hover:brightness-125"
            >
              {t.termsLinkLabel}
            </button>
            {termsAfter}
          </label>
        </div>

        {error && (
          <p role="alert" className="error-text">
            {error}
          </p>
        )}

        <button type="submit" disabled={sending} className="btn-primary w-full">
          {sending ? t.sending : t.sendCode}
        </button>
      </form>

      <TermsDialog open={termsOpen} onClose={closeTerms} />
    </div>
  );
}