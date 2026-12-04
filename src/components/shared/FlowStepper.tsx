import { ArrowLeft, ArrowRight, Check } from 'lucide-react';
import { useSettings } from '@/hooks/useSettings';

interface StepperProps {
  steps: string[];
  current: number;
}

export function Stepper({ steps, current }: StepperProps) {
  return (
    <ol className="flex items-center gap-2">
      {steps.map((label, index) => {
        const done = index < current;
        const active = index === current;
        return (
          <li key={label} className="flex flex-1 flex-col gap-2">
            <span
              className={`h-1 w-full rounded-full transition-colors duration-500 ${
                done || active ? 'bg-accent shadow-[0_0_10px_rgb(var(--accent)/0.6)]' : 'bg-ink-800'
              }`}
            />
            <span
              className={`flex items-center gap-1 text-[11px] font-medium uppercase tracking-wider ${
                active ? 'text-accent' : done ? 'text-ink-200' : 'text-ink-500'
              }`}
            >
              {done && <Check className="h-3 w-3" aria-hidden="true" />}
              {label}
            </span>
          </li>
        );
      })}
    </ol>
  );
}

interface StepNavProps {
  onBack?: () => void;
  onNext: () => void;
  nextDisabled?: boolean;
  nextLabel?: string;
}

export function StepNav({ onBack, onNext, nextDisabled, nextLabel }: StepNavProps) {
  const { t } = useSettings();
  return (
    <div className="grid grid-cols-[auto_1fr] gap-3 pt-2">
      {onBack ? (
        <button type="button" onClick={onBack} className="btn-ghost">
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          {t.back}
        </button>
      ) : (
        <span />
      )}
      <button type="button" onClick={onNext} disabled={nextDisabled} className="btn-primary">
        {nextLabel ?? t.next}
        <ArrowRight className="h-4 w-4" aria-hidden="true" />
      </button>
    </div>
  );
}