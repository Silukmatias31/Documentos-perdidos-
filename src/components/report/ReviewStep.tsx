import { useCallback, useState } from 'react';
import { CheckCircle2, Loader2, MapPin, UploadCloud } from 'lucide-react';
import { useSettings } from '@/hooks/useSettings';
import { useAuth } from '@/hooks/useAuth';
import { supabase } from '@/lib/supabase';
import { uploadDocumentPhoto, createPreviewBlob } from '@/lib/documents';
import AdSenseBanner from '@/components/shared/AdSenseBanner';
import type { ReportDraft } from '@/types/reportDraft';

interface ReviewStepProps {
  draft: ReportDraft;
  onBack: () => void;
  onDone: () => void;
}

export default function ReviewStep({ draft, onBack, onDone }: ReviewStepProps) {
  const { t } = useSettings();
  const { session } = useAuth();
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  const submit = useCallback(async () => {
    const userId = session?.user.id;
    const email = session?.user.email;
    const { documentType, holderName, documentNumber, photo, point, address, description } = draft;
    if (!userId || !email || !documentType || !photo || !point) {
      setError(t.genericError);
      return;
    }
    setSubmitting(true);
    setError(null);
    try {
      const previewBlob = await createPreviewBlob(photo.blob);
      const photoPath = await uploadDocumentPhoto(photo.blob, userId);
      const previewPath = await uploadDocumentPhoto(previewBlob, userId);
      const { error: insertError } = await supabase.from('reports').insert({
        reporter_email: email,
        document_type: documentType,
        holder_name: holderName.trim(),
        document_number: documentNumber.trim(),
        description: description.trim(),
        photo_path: photoPath,
        preview_path: previewPath,
        latitude: point.lat,
        longitude: point.lng,
        address,
      });
      if (insertError) throw insertError;
      setSuccess(true);
    } catch (err) {
      const message = err instanceof Error && err.message === 'upload_failed' ? t.uploadError : t.genericError;
      setError(message);
    } finally {
      setSubmitting(false);
    }
  }, [draft, session, t.genericError, t.uploadError]);

  if (success) {
    return (
      <div className="animate-fade-up card flex flex-col items-center gap-4 p-8 text-center">
        <span className="flex h-16 w-16 items-center justify-center rounded-full bg-success-500/15 text-success-400">
          <CheckCircle2 className="h-9 w-9" aria-hidden="true" />
        </span>
        <h2 className="text-xl font-bold text-ink-50">{t.reportSuccessTitle}</h2>
        <p className="text-sm text-ink-300">{t.reportSuccessText}</p>
        <button type="button" onClick={onDone} className="btn-primary mt-2 w-full">
          {t.next}
        </button>
      </div>
    );
  }

  return (
    <div className="animate-fade-up space-y-6">
      <div>
        <h2 className="text-xl font-bold text-ink-50">{t.reviewTitle}</h2>
      </div>

      <div className="card overflow-hidden">
        {draft.photo && (
          <img
            src={draft.photo.previewUrl}
            alt={draft.documentType ? t.docTypes[draft.documentType] : t.docType}
            className="max-h-64 w-full bg-ink-900 object-contain"
            draggable={false}
          />
        )}
        <dl className="divide-y divide-ink-800 text-sm">
          <div className="flex justify-between gap-4 px-5 py-3">
            <dt className="text-ink-400">{t.docType}</dt>
            <dd className="text-right font-medium text-ink-100">
              {draft.documentType ? t.docTypes[draft.documentType] : '-'}
            </dd>
          </div>
          <div className="flex justify-between gap-4 px-5 py-3">
            <dt className="text-ink-400">{t.reviewLocation}</dt>
            <dd className="flex items-center gap-2 text-right font-medium text-ink-100">
              <MapPin className="h-4 w-4 text-accent" aria-hidden="true" />
              {draft.address || t.pinPlaced}
            </dd>
          </div>
          {draft.description.trim() && (
            <div className="px-5 py-3">
              <dt className="mb-1 text-ink-400">{t.descriptionLabel}</dt>
              <dd className="text-ink-100">{draft.description}</dd>
            </div>
          )}
        </dl>
      </div>

      {error && (
        <p role="alert" className="error-text">
          {error}
        </p>
      )}

      <div className="grid grid-cols-[auto_1fr] gap-3">
        <button type="button" onClick={onBack} disabled={submitting} className="btn-ghost">
          {t.back}
        </button>
        <button type="button" onClick={() => void submit()} disabled={submitting} className="btn-primary">
          {submitting ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" /> : <UploadCloud className="h-4 w-4" aria-hidden="true" />}
          {submitting ? t.submitting : t.submitReport}
        </button>
      </div>

      <AdSenseBanner />
    </div>
  );
}