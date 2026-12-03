import { useState } from 'react';
import DocumentTypePicker from '@/components/shared/DocumentTypePicker';
import HolderFields, { holderDetailsComplete } from '@/components/shared/HolderFields';
import CameraCapture from '@/components/camera/CameraCapture';
import { Stepper, StepNav } from '@/components/shared/FlowStepper';
import DataConfirmStep from '@/components/shared/DataConfirmStep';
import LocationStep from '@/components/report/LocationStep';
import ReviewStep from '@/components/report/ReviewStep';
import { useSettings } from '@/hooks/useSettings';
import { EMPTY_REPORT_DRAFT, type ReportDraft } from '@/types/reportDraft';
import type { LatLng } from '@/components/map/LocationPicker';

interface ReportFlowProps {
  onExit: () => void;
}

export default function ReportFlow({ onExit }: ReportFlowProps) {
  const { t } = useSettings();
  const [step, setStep] = useState(0);
  const [draft, setDraft] = useState<ReportDraft>(EMPTY_REPORT_DRAFT);

  const steps = [t.reportStepType, t.reportStepDetails, t.reportStepPhoto, t.reportStepLocation, t.reportStepReview];
  const stepperIndex = [0, 1, 2, 2, 3, 4][step];

  function patch(next: Partial<ReportDraft>) {
    setDraft((prev) => ({ ...prev, ...next }));
  }

  function setPoint(point: LatLng, address = '') {
    patch({ point, address });
  }

  function retakePhoto() {
    if (draft.photo) URL.revokeObjectURL(draft.photo.previewUrl);
    patch({ photo: null });
  }

  return (
    <div className="mx-auto w-full max-w-2xl space-y-8">
      <div className="space-y-6">
        <div className="flex items-center justify-between gap-4">
          <h1 className="text-xl font-bold text-ink-50">{t.reportTitle}</h1>
          <button type="button" onClick={onExit} className="text-sm text-ink-400 transition hover:text-accent">
            {t.cancel}
          </button>
        </div>
        <Stepper steps={steps} current={stepperIndex} />
      </div>

      {step === 0 && (
        <section className="animate-fade-up space-y-6">
          <h2 className="text-lg font-semibold text-ink-50">{t.docType}</h2>
          <DocumentTypePicker value={draft.documentType} onChange={(documentType) => patch({ documentType })} />
          <StepNav onNext={() => setStep(1)} nextDisabled={!draft.documentType} />
        </section>
      )}

      {step === 1 && (
        <section className="animate-fade-up space-y-6">
          <h2 className="text-lg font-semibold text-ink-50">{t.reportStepDetails}</h2>
          <HolderFields
            value={{ holderName: draft.holderName, documentNumber: draft.documentNumber }}
            onChange={(details) => patch(details)}
          />
          <StepNav
            onBack={() => setStep(0)}
            onNext={() => setStep(2)}
            nextDisabled={!holderDetailsComplete({ holderName: draft.holderName, documentNumber: draft.documentNumber })}
          />
        </section>
      )}

      {step === 2 && (
        <section className="animate-fade-up space-y-6">
          <div>
            <h2 className="text-lg font-semibold text-ink-50">{t.reportStepPhoto}</h2>
            <p className="mt-2 text-sm text-ink-300">{t.photoHint}</p>
          </div>
          <CameraCapture
            key={draft.photo ? 'captured' : 'live'}
            initialFacing="environment"
            shape="document"
            captured={draft.photo ? { previewUrl: draft.photo.previewUrl } : null}
            onCapture={(blob, previewUrl) => patch({ photo: { blob, previewUrl } })}
            onRetake={retakePhoto}
          />
          <StepNav onBack={() => setStep(1)} onNext={() => setStep(3)} nextDisabled={!draft.photo} />
        </section>
      )}

      {step === 3 && (
        <DataConfirmStep
          value={draft}
          onEdit={() => setStep(1)}
          onNext={() => setStep(4)}
          nextLabel={t.continueLabel}
        />
      )}

      {step === 4 && (
        <LocationStep
          point={draft.point}
          address={draft.address}
          description={draft.description}
          onPointChange={setPoint}
          onDescriptionChange={(description) => patch({ description })}
          onBack={() => setStep(3)}
          onNext={() => setStep(5)}
        />
      )}

      {step === 5 && <ReviewStep draft={draft} onBack={() => setStep(4)} onDone={onExit} />}
    </div>
  );
}