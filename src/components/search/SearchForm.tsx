import { useState } from 'react';
import { Info } from 'lucide-react';
import { useSettings } from '@/hooks/useSettings';
import { useOwnActiveReports } from '@/hooks/useOwnActiveReports';
import DocumentTypePicker from '@/components/shared/DocumentTypePicker';
import HolderFields, { holderDetailsComplete } from '@/components/shared/HolderFields';
import { StepNav } from '@/components/shared/FlowStepper';
import CameraCapture from '@/components/camera/CameraCapture';
import { isSameDocument } from '@/lib/documentRules';
import type { CapturedPhoto } from '@/types/reportDraft';
import type { DocumentType } from '@/i18n/translations';

export interface SearchDetails {
  documentType: DocumentType | null;
  holderName: string;
  documentNumber: string;
}

interface SearchDetailsStepProps {
  value: SearchDetails;
  onChange: (value: SearchDetails) => void;
  onNext: () => void;
}

export function SearchDetailsStep({ value, onChange, onNext }: SearchDetailsStepProps) {
  const { t } = useSettings();
  const ownReports = useOwnActiveReports();
  const [editing, setEditing] = useState(Boolean(value.documentType));
  const isOwnReport = ownReports.some((report) => isSameDocument(value, report));

  if (editing && value.documentType) {
    return (
      <div className="animate-fade-up space-y-6">
        <div>
          <p className="label">{t.docType}</p>
          <h2 className="mt-2 text-lg font-semibold text-ink-50">{t.docTypes[value.documentType]}</h2>
        </div>
        <div className="card space-y-6 p-5">
          <HolderFields
            value={{ holderName: value.holderName, documentNumber: value.documentNumber }}
            onChange={(details) => onChange({ ...value, ...details })}
          />
          {isOwnReport && (
            <div role="status" className="flex items-start gap-3 rounded-xl border border-accent/30 bg-ink-900 p-4 text-sm text-ink-200">
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
              <p>{t.ownReportNotice}</p>
            </div>
          )}
        </div>
        <StepNav onBack={() => setEditing(false)} onNext={onNext} nextDisabled={!holderDetailsComplete(value)} />
      </div>
    );
  }

  return (
    <div className="animate-fade-up space-y-6">
      <h2 className="text-lg font-semibold text-ink-50">{t.searchFormTitle}</h2>
      <div className="space-y-3">
        <p className="label">{t.docType}</p>
        <DocumentTypePicker
          value={value.documentType}
          onChange={(documentType) => {
            onChange({ ...value, documentType });
            setEditing(true);
          }}
        />
      </div>
    </div>
  );
}


interface SelfieStepProps {
  selfie: CapturedPhoto | null;
  onCapture: (photo: CapturedPhoto) => void;
  onRetake: () => void;
  onBack: () => void;
  onSearch: () => void;
}

const SELFIE_GUIDE_KEYS = ['selfieGuide1', 'selfieGuide2', 'selfieGuide3'] as const;

export function SelfieStep({ selfie, onCapture, onRetake, onBack, onSearch }: SelfieStepProps) {
  const { t } = useSettings();
  return (
    <div className="animate-fade-up space-y-6">
      <div>
        <h2 className="text-lg font-semibold text-ink-50">{t.selfieTitle}</h2>
        <p className="mt-2 text-sm text-ink-300">{t.selfieHint}</p>
      </div>
      <div className="card space-y-4 p-5">
        <p className="text-xs font-semibold uppercase tracking-widest text-accent">{t.selfieGuideTitle}</p>
        <ol className="space-y-3 text-sm text-ink-200">
          {SELFIE_GUIDE_KEYS.map((key, index) => (
            <li key={key} className="flex items-start gap-3">
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-accent/50 text-xs font-semibold text-accent">
                {index + 1}
              </span>
              <span>{t[key]}</span>
            </li>
          ))}
        </ol>
      </div>
      <CameraCapture
        initialFacing="user"
        shape="face"
        captured={selfie ? { previewUrl: selfie.previewUrl } : null}
        onCapture={(blob, previewUrl) => onCapture({ blob, previewUrl })}
        onRetake={onRetake}
        allowSwitch={false}
      />
      <StepNav onBack={onBack} onNext={onSearch} nextDisabled={!selfie} nextLabel={t.actionSearch} />
    </div>
  );
}