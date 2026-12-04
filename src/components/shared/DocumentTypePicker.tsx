import {
  Baby,
  BookUser,
  Briefcase,
  Car,
  CreditCard,
  FileCheck,
  FileText,
  GraduationCap,
  HeartPulse,
  IdCard,
  Shield,
  type LucideIcon,
} from 'lucide-react';
import { useSettings } from '@/hooks/useSettings';
import { DOCUMENT_TYPES, type DocumentType } from '@/i18n/translations';

const ICONS: Record<DocumentType, LucideIcon> = {
  dni: IdCard,
  passport: BookUser,
  driver_license: Car,
  credit_card: CreditCard,
  student_id: GraduationCap,
  other: FileText,
  birth_certificate: Baby,
  health_card: HeartPulse,
  vehicle_registration: FileCheck,
  work_badge: Briefcase,
  military_card: Shield,
};

interface DocumentTypePickerProps {
  value: DocumentType | null;
  onChange: (type: DocumentType) => void;
}

export default function DocumentTypePicker({ value, onChange }: DocumentTypePickerProps) {
  const { t } = useSettings();
  return (
    <div role="radiogroup" aria-label={t.docType} className="grid grid-cols-2 gap-3">
      {DOCUMENT_TYPES.map((type) => {
        const Icon = ICONS[type];
        const selected = value === type;
        return (
          <button
            key={type}
            type="button"
            role="radio"
            aria-checked={selected}
            onClick={() => onChange(type)}
            className={`card flex flex-col items-start gap-3 p-4 text-left transition duration-200 hover:-translate-y-0.5 ${
              selected ? 'border-accent shadow-[0_0_24px_rgb(var(--accent)/0.25)]' : 'hover:border-ink-600'
            }`}
          >
            <span
              className={`flex h-11 w-11 items-center justify-center rounded-xl border ${
                selected ? 'border-accent bg-accent text-ink-950' : 'border-ink-700 text-accent'
              }`}
            >
              <Icon className="h-5 w-5" aria-hidden="true" />
            </span>
            <span className="text-sm font-medium leading-snug text-ink-100">{t.docTypes[type]}</span>
          </button>
        );
      })}
    </div>
  );
}