import { useCallback, useEffect, useRef, useState } from 'react';
import { Loader2 } from 'lucide-react';
import { Stepper } from '@/components/shared/FlowStepper';
import DataConfirmStep from '@/components/shared/DataConfirmStep';
import SponsoredAd from '@/components/search/SponsoredAd';
import { SearchDetailsStep, SelfieStep, type SearchDetails } from '@/components/search/SearchForm';
import { SearchDone, SearchNotice } from '@/components/search/SearchNotice';
import { MatchResult, RevealedLocationView } from '@/components/search/SearchResults';
import { useAdFree } from '@/hooks/useAdFree';
import { useSettings } from '@/hooks/useSettings';
import { useAuth } from '@/hooks/useAuth';
import { documentHasPhoto } from '@/lib/documentRules';
import { ApiError } from '@/lib/api';
import { uploadDocumentPhoto } from '@/lib/documents';
import {
  createCheckout,
  revealSearch,
  searchDocuments,
  type RevealResponse,
  type SearchMatchResponse,
} from '@/lib/searchApi';
import type { CapturedPhoto } from '@/types/reportDraft';

type Phase =
  | 'notice'
  | 'details'
  | 'confirm'
  | 'access_ad'
  | 'selfie'
  | 'processing'
  | 'match'
  | 'no_match'
  | 'verifying'
  | 'unpaid'
  | 'revealed'
  | 'error';

const EMPTY_DETAILS: SearchDetails = { documentType: null, holderName: '', documentNumber: '' };

interface SearchFlowProps {
  onExit: () => void;
  returnedSearchId: string | null;
}

export default function SearchFlow({ onExit, returnedSearchId }: SearchFlowProps) {
  const { t, currency } = useSettings();
  const { session } = useAuth();
  const { adFree } = useAdFree();
  const userId = session?.user.id;

  const [phase, setPhase] = useState<Phase>(returnedSearchId ? 'verifying' : 'notice');
  const [details, setDetails] = useState<SearchDetails>(EMPTY_DETAILS);
  const [selfie, setSelfie] = useState<CapturedPhoto | null>(null);
  const [match, setMatch] = useState<SearchMatchResponse | null>(null);
  const [reveal, setReveal] = useState<RevealResponse | null>(null);
  const [returnId, setReturnId] = useState<string | null>(returnedSearchId);
  const [error, setError] = useState<string | null>(null);
  const [paying, setPaying] = useState(false);
  const verifiedRef = useRef(false);

  const describeError = useCallback(
    (err: unknown) => {
      if (err instanceof ApiError && err.code === 'network') return t.networkError;
      if (err instanceof Error && err.message === 'upload_failed') return t.uploadError;
      return t.searchErrorGeneric;
    },
    [t]
  );

  const verifyPayment = useCallback(
    async (searchId: string) => {
      setPhase('verifying');
      setError(null);
      try {
        const result = await revealSearch(searchId);
        if (result.paid && result.location) {
          setReveal(result);
          setPhase('revealed');
        } else {
          setReturnId(searchId);
          setError(t.paymentPending);
          setPhase('unpaid');
        }
      } catch (err) {
        setError(describeError(err));
        setPhase('error');
      }
    },
    [describeError, t.paymentPending]
  );

  useEffect(() => {
    if (!returnedSearchId || verifiedRef.current) return;
    verifiedRef.current = true;
    void verifyPayment(returnedSearchId);
  }, [returnedSearchId, verifyPayment]);

  const runSearch = useCallback(async () => {
    const { documentType, holderName, documentNumber } = details;
    if (!userId || !documentType) return;
    setPhase('processing');
    setError(null);
    try {
      const selfiePath = selfie ? await uploadDocumentPhoto(selfie.blob, userId) : null;
      const result = await searchDocuments({
        documentType,
        holderName: holderName.trim(),
        documentNumber: documentNumber.trim(),
        selfiePath,
      });
      setMatch(result);
      if (result.matched && result.unlocked) {
        await verifyPayment(result.searchId);
        return;
      }
      setPhase(result.matched ? 'match' : 'no_match');
    } catch (err) {
      setError(describeError(err));
      setPhase('error');
    }
  }, [describeError, details, selfie, userId, verifyPayment]);

  const proceedToVerification = useCallback(() => {
    if (documentHasPhoto(details.documentType)) setPhase('selfie');
    else void runSearch();
  }, [details.documentType, runSearch]);

  async function pay() {
    if (!match) return;
    setPaying(true);
    setError(null);
    try {
      const checkout = await createCheckout({ searchId: match.searchId, currency });
      window.location.assign(checkout.checkoutUrl);
    } catch (err) {
      setError(describeError(err));
      setPaying(false);
    }
  }

  function resetSearch() {
    if (selfie) URL.revokeObjectURL(selfie.previewUrl);
    setSelfie(null);
    setDetails(EMPTY_DETAILS);
    setMatch(null);
    setReveal(null);
    setReturnId(null);
    setError(null);
    setPaying(false);
    setPhase('notice');
  }

  const showStepper = phase === 'details' || phase === 'confirm' || phase === 'selfie';

  return (
    <div className="mx-auto w-full max-w-2xl space-y-8">
      <div className="space-y-6">
        <div className="flex items-center justify-between gap-4">
          <h1 className="text-xl font-bold text-ink-50">{t.actionSearch}</h1>
          <button type="button" onClick={onExit} className="text-sm text-ink-400 transition hover:text-accent">
            {t.cancel}
          </button>
        </div>
        {showStepper && <Stepper steps={[t.docType, t.selfieTitle]} current={phase === 'selfie' ? 1 : 0} />}
      </div>

      {phase === 'verifying' && (
        <div className="animate-fade-up flex flex-col items-center gap-4 py-16 text-ink-300">
          <Loader2 className="h-8 w-8 animate-spin text-accent" aria-hidden="true" />
          <p>{t.paymentChecking}</p>
        </div>
      )}

      {phase === 'notice' && <SearchNotice onAccept={() => setPhase('details')} />}

      {phase === 'details' && (
        <SearchDetailsStep value={details} onChange={setDetails} onNext={() => setPhase('confirm')} />
      )}

      {phase === 'confirm' && (
        <DataConfirmStep
          value={details}
          onEdit={() => setPhase('details')}
          onNext={() => (adFree ? proceedToVerification() : setPhase('access_ad'))}
          nextLabel={t.next}
        />
      )}

      {phase === 'access_ad' && <SponsoredAd onFinish={proceedToVerification} />}

      {phase === 'selfie' && (
        <SelfieStep
          selfie={selfie}
          onCapture={setSelfie}
          onRetake={() => setSelfie(null)}
          onBack={() => setPhase('confirm')}
          onSearch={() => void runSearch()}
        />
      )}

      {phase === 'processing' && (
        <div className="animate-fade-up space-y-8">
          <div className="flex flex-col items-center gap-4 py-8 text-ink-300">
            <Loader2 className="h-8 w-8 animate-spin text-accent" aria-hidden="true" />
            <p>{t.searching}</p>
          </div>
          {!adFree && <SponsoredAd />}
        </div>
      )}

      {phase === 'match' && match?.documentType && (
        <MatchResult
          documentType={match.documentType}
          blurredPhotoUrl={match.blurredPhotoUrl}
          paying={paying}
          error={error}
          onPay={() => void pay()}
        />
      )}

      {phase === 'no_match' && (
        <SearchDone title={t.noMatchTitle} text={t.noMatchText} onAgain={resetSearch} />
      )}

      {phase === 'unpaid' && (
        <div className="animate-fade-up space-y-6">
          <p role="alert" className="card p-5 text-sm text-warning-400">
            {error}
          </p>
          <button
            type="button"
            onClick={() => returnId && void verifyPayment(returnId)}
            className="btn-primary w-full"
          >
            {t.retry}
          </button>
        </div>
      )}

      {phase === 'revealed' && reveal?.location && (
        <div className="space-y-6">
          <RevealedLocationView
            location={reveal.location}
            photoUrl={reveal.photoUrl}
            emailSent={reveal.emailSent}
          />
          <button type="button" onClick={resetSearch} className="btn-ghost w-full">
            {t.searchAgain}
          </button>
        </div>
      )}

      {phase === 'error' && (
        <div className="animate-fade-up space-y-6">
          <p role="alert" className="error-text">
            {error}
          </p>
          <button type="button" onClick={() => setPhase('selfie')} className="btn-primary w-full">
            {t.retry}
          </button>
        </div>
      )}
    </div>
  );
}