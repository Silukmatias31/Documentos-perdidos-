import { CheckCircle2 } from 'lucide-react';
import { useSettings } from '@/hooks/useSettings';
import type { DocumentType } from '@/i18n/translations';

export interface DataConfirmValue {
  documentType: DocumentType | null;
  holderName: string;
  documentNumber: string;
}

interface DataConfirmStepProps {
  value: DataConfirmValue;
  onEdit: () => void;
  onNext: () => void;
  nextLabel: string;
}

export default function DataConfirmStep({ value, onEdit, onNext, nextLabel }: DataConfirmStepProps) {
  const { t } = useSettings();
  return (
    <div className="animate-fade-up space-y-6">
      <div>
        <h2 className="text-xl font-bold text-ink-50">{t.searchConfirmTitle}</h2>
        <p className="mt-2 text-sm text-ink-300">{t.searchConfirmText}</p>
      </div>

      <dl className="card divide-y divide-ink-800 text-sm">
        <div className="flex justify-between gap-4 px-5 py-3">
          <dt className="text-ink-400">{t.docType}</dt>
          <dd className="text-right font-medium text-ink-100">
            {value.documentType ? t.docTypes[value.documentType] : '-'}
          </dd>
        </div>
        <div className="flex justify-between gap-4 px-5 py-3">
          <dt className="text-ink-400">{t.holderNameLabel}</dt>
          <dd className="text-right font-medium text-ink-100">{value.holderName.trim()}</dd>
        </div>
        <div className="flex justify-between gap-4 px-5 py-3">
          <dt className="text-ink-400">{t.documentNumberLabel}</dt>
          <dd className="text-right font-medium text-ink-100">{value.documentNumber.trim()}</dd>
        </div>
      </dl>

      <div className="grid grid-cols-[auto_1fr] gap-3">
        <button type="button" onClick={onEdit} className="btn-ghost">
          {t.modifyData}
        </button>
        <button type="button" onClick={onNext} className="btn-primary">
          <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
          {nextLabel}
        </button>
      </div>
    </div>
  );
}