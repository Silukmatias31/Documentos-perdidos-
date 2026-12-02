import { useEffect, useState } from 'react';
import AppHeader from '@/components/shell/AppHeader';
import ActionChooser, { type WorkspaceAction } from '@/components/home/ActionChooser';
import ReportFlow from '@/components/report/ReportFlow';
import SearchFlow from '@/components/search/SearchFlow';

type View = 'choose' | 'report' | 'search';

const RETURN_PARAM = 'search';
const PAYMENT_PARAMS = [RETURN_PARAM, 'payment_id', 'status', 'collection_status', 'preference_id'];

function readReturnedSearchId(): string | null {
  return new URL(window.location.href).searchParams.get(RETURN_PARAM);
}

export default function Workspace() {
  const [returnedSearchId] = useState<string | null>(readReturnedSearchId);
  const [view, setView] = useState<View>(returnedSearchId ? 'search' : 'choose');

  useEffect(() => {
    if (!returnedSearchId) return;
    const url = new URL(window.location.href);
    PAYMENT_PARAMS.forEach((param) => url.searchParams.delete(param));
    window.history.replaceState(null, '', url.pathname + url.search + url.hash);
  }, [returnedSearchId]);

  function handleContinue(action: WorkspaceAction) {
    setView(action);
  }

  return (
    <div className="min-h-dvh">
      <AppHeader />
      <main className="mx-auto w-full max-w-2xl px-5 pb-16 pt-8">
        {view === 'choose' && <ActionChooser onContinue={handleContinue} />}
        {view === 'report' && <ReportFlow onExit={() => setView('choose')} />}
        {view === 'search' && (
          <SearchFlow onExit={() => setView('choose')} returnedSearchId={returnedSearchId} />
        )}
      </main>
    </div>
  );
}
