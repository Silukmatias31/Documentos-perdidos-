import { useSettings } from '@/hooks/useSettings';

export interface HolderDetails {
  holderName: string;
  documentNumber: string;
}

interface HolderFieldsProps {
  value: HolderDetails;
  onChange: (value: HolderDetails) => void;
}

export default function HolderFields({ value, onChange }: HolderFieldsProps) {
  const { t } = useSettings();
  return (
    <div className="space-y-5">
      <div>
        <label htmlFor="holder-name" className="label">
          {t.holderNameLabel}
        </label>
        <input
          id="holder-name"
          type="text"
          autoComplete="name"
          maxLength={120}
          value={value.holderName}
          onChange={(e) => onChange({ ...value, holderName: e.target.value })}
          placeholder={t.holderNamePlaceholder}
          className="field"
        />
      </div>
      <div>
        <label htmlFor="document-number" className="label">
          {t.documentNumberLabel}
        </label>
        <input
          id="document-number"
          type="text"
          inputMode="text"
          autoComplete="off"
          maxLength={30}
          value={value.documentNumber}
          onChange={(e) => onChange({ ...value, documentNumber: e.target.value })}
          placeholder={t.documentNumberPlaceholder}
          className="field"
        />
      </div>
      <p className="text-sm text-ink-400">{t.detailsHint}</p>
    </div>
  );
}

export function holderDetailsComplete(value: HolderDetails): boolean {
  return value.holderName.trim().length > 0 && value.documentNumber.trim().length >= 4;
}