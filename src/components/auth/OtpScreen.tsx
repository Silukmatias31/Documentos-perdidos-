import { useEffect, useRef, useState, type ChangeEvent } from 'react';
import { ArrowLeft, RotateCw } from 'lucide-react';
import { supabase } from '@/lib/supabase';
import { useSettings } from '@/hooks/useSettings';
import LanguageSelect from '@/components/shell/LanguageSelect';

const CODE_LENGTH = 8;

interface OtpScreenProps {
  email: string;
  onBack: () => void;
}

export default function OtpScreen({ email, onBack }: OtpScreenProps) {
  const { t } = useSettings();
  const [code, setCode] = useState('');
  const [status, setStatus] = useState<'idle' | 'verifying' | 'error' | 'sent'>('idle');
  const [message, setMessage] = useState<string | null>(null);
  const [cooldown, setCooldown] = useState(30);
  const inputRef = useRef<HTMLInputElement>(null);
  const verifyingRef = useRef(false);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  useEffect(() => {
    if (cooldown <= 0) return;
    const timer = window.setTimeout(() => setCooldown((current) => current - 1), 1000);
    return () => window.clearTimeout(timer);
  }, [cooldown]);

  async function verify(token: string) {
    if (verifyingRef.current || token.length !== CODE_LENGTH) return;
    verifyingRef.current = true;
    setStatus('verifying');
    setMessage(null);
    try {
      const { error } = await supabase.auth.verifyOtp({ email, token, type: 'email' });
      if (error) {
        setStatus('error');
        setMessage(t.otpInvalid);
        setCode('');
      }
    } catch {
      setStatus('error');
      setMessage(t.networkError);
      setCode('');
    } finally {
      verifyingRef.current = false;
      inputRef.current?.focus();
    }
  }

  function handleChange(event: ChangeEvent<HTMLInputElement>) {
    const digits = event.target.value.replace(/\D/g, '').slice(0, CODE_LENGTH);
    setCode(digits);
    setMessage(null);
    setStatus('idle');
    if (digits.length === CODE_LENGTH) void verify(digits);
  }

  async function resend() {
    setMessage(null);
    try {
      const { error } = await supabase.auth.signInWithOtp({ email, options: { shouldCreateUser: true } });
      if (error) {
        setStatus('error');
        setMessage(error.message.toLowerCase().includes('rate') ? t.genericError : t.networkError);
        return;
      }
      setStatus('sent');
      setMessage(t.otpSent);
      setCode('');
      setCooldown(30);
      inputRef.current?.focus();
    } catch {
      setStatus('error');
      setMessage(t.networkError);
    }
  }

  const busy = status === 'verifying';

  return (
    <div className="mx-auto flex min-h-dvh w-full max-w-md flex-col justify-center px-6 py-10">
      <div className="absolute right-4 top-4">
        <LanguageSelect />
      </div>

      <div className="animate-fade-up">
        <button type="button" onClick={onBack} className="btn-ghost mb-6 !px-3 !py-2 text-sm">
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          {t.changeEmail}
        </button>
        <h1 className="text-2xl font-bold text-ink-50">{t.otpTitle}</h1>
        <p className="mt-3 text-ink-300">{t.otpSubtitle.replace('{email}', email)}</p>
      </div>

      <div className="card animate-fade-up mt-8 space-y-5 p-6 [animation-delay:120ms]">
        <label htmlFor="otp" className="label">
          {t.otpLabel}
        </label>
        <div className="relative grid grid-cols-8 gap-1.5 sm:gap-2" aria-describedby="otp-message">
          {Array.from({ length: CODE_LENGTH }, (_, index) => (
            <span
              key={index}
              aria-hidden="true"
              className={`flex aspect-[3/4] items-center justify-center rounded-lg border font-display text-xl tabular-nums transition sm:text-2xl ${
                code[index]
                  ? 'border-accent bg-accent/10 text-accent'
                  : 'border-ink-700 bg-ink-900 text-ink-500'
              }`}
            >
              {code[index] ?? ''}
            </span>
          ))}
          <input
            ref={inputRef}
            id="otp"
            type="text"
            inputMode="numeric"
            autoComplete="one-time-code"
            maxLength={CODE_LENGTH}
            value={code}
            onChange={handleChange}
            disabled={busy}
            aria-label={t.otpLabel}
            className="absolute inset-0 h-full w-full cursor-text opacity-0"
          />
        </div>

        <div className="flex h-5 items-center justify-center gap-2 text-sm text-ink-300">
          {busy && <span>{t.verifying}</span>}
        </div>

        {message && (
          <p id="otp-message" role="alert" className={status === 'error' ? 'error-text' : 'text-sm text-success-400'}>
            {message}
          </p>
        )}

        <button type="button" onClick={resend} disabled={cooldown > 0 || busy} className="btn-ghost w-full">
          <RotateCw className="h-4 w-4" aria-hidden="true" />
          {cooldown > 0 ? `${t.resendCode} (${cooldown})` : t.resendCode}
        </button>
      </div>
    </div>
  );
}