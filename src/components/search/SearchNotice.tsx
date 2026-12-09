import { ArrowRight, CheckCircle2, ShieldAlert } from 'lucide-react';
import { useSettings } from '@/hooks/useSettings';

interface SearchNoticeProps {
  onAccept: () => void;
}

export function SearchNotice({ onAccept }: SearchNoticeProps) {
  const { t } = useSettings();
  return (
    <div className="animate-fade-up space-y-6">
      <div className="card space-y-4 border-warning-500/40 p-6">
        <div className="flex items-center gap-3">
          <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-warning-500/15 text-warning-400">
            <ShieldAlert className="h-5 w-5" aria-hidden="true" />
          </span>
          <h2 className="text-lg font-semibold text-ink-50">{t.searchNoticeTitle}</h2>
        </div>
        <p className="text-sm leading-relaxed text-ink-200">{t.searchNoticeText}</p>
      </div>
      <button type="button" onClick={onAccept} className="btn-primary w-full">
        {t.searchNoticeAccept}
        <ArrowRight className="h-4 w-4" aria-hidden="true" />
      </button>
    </div>
  );
}

interface SearchDoneProps {
  title: string;
  text: string;
  onAgain: () => void;
}

export function SearchDone({ title, text, onAgain }: SearchDoneProps) {
  const { t } = useSettings();
  return (
    <div className="animate-fade-up card flex flex-col items-center gap-4 p-8 text-center">
      <span className="flex h-16 w-16 items-center justify-center rounded-full bg-ink-800 text-ink-200">
        <CheckCircle2 className="h-9 w-9" aria-hidden="true" />
      </span>
      <h2 className="text-xl font-bold text-ink-50">{title}</h2>
      <p className="text-sm text-ink-300">{text}</p>
      <button type="button" onClick={onAgain} className="btn-ghost mt-2 w-full">
        {t.searchAgain}
      </button>
    </div>
  );
}