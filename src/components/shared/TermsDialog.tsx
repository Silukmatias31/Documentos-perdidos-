import { useEffect, useRef } from 'react';
import { X } from 'lucide-react';
import { useSettings } from '@/hooks/useSettings';
import { TERMS } from '@/i18n/terms';

interface TermsDialogProps {
  open: boolean;
  onClose: () => void;
}

export default function TermsDialog({ open, onClose }: TermsDialogProps) {
  const { lang } = useSettings();
  const closeRef = useRef<HTMLButtonElement>(null);
  const content = TERMS[lang];

  useEffect(() => {
    if (!open) return;
    closeRef.current?.focus();
    function onKey(event: KeyboardEvent) {
      if (event.key === 'Escape') onClose();
    }
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/70 p-0 backdrop-blur-sm sm:items-center sm:p-6"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <section
        role="dialog"
        aria-modal="true"
        aria-labelledby="terms-title"
        className="animate-fade-up flex max-h-[85dvh] w-full max-w-lg flex-col rounded-t-2xl border border-ink-800 bg-ink-950 shadow-2xl shadow-black/60 sm:rounded-2xl"
      >
        <header className="flex items-center justify-between gap-4 border-b border-ink-800 px-6 py-5">
          <h2 id="terms-title" className="text-lg font-bold text-ink-50">
            {content.title}
          </h2>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label={content.close}
            className="flex h-10 w-10 items-center justify-center rounded-lg border border-ink-700 text-ink-200 transition hover:border-accent hover:text-accent"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </header>

        <div className="space-y-6 overflow-y-auto overscroll-contain px-6 py-6">
          {content.sections.map((section) => (
            <div key={section.title} className="space-y-2">
              <h3 className="text-sm font-semibold text-accent">{section.title}</h3>
              <p className="text-sm leading-relaxed text-ink-200">{section.body}</p>
            </div>
          ))}
        </div>

        <footer className="border-t border-ink-800 px-6 py-4">
          <button type="button" onClick={onClose} className="btn-primary w-full">
            {content.close}
          </button>
        </footer>
      </section>
    </div>
  );
}