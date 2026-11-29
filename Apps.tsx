import { useAuth } from '@/hooks/useAuth';
import { useSettings } from '@/hooks/useSettings';
import AuthFlow from '@/components/auth/AuthFlow';
import Workspace from '@/components/home/Workspace';

export default function App() {
  const { session, loading } = useAuth();
  const { t } = useSettings();

  if (loading) {
    return (
      <div className="flex min-h-dvh items-center justify-center text-ink-300">
        <p className="animate-pulse font-display text-sm tracking-widest">{t.loading}</p>
      </div>
    );
  }

  if (!session) return <AuthFlow />;
  return <Workspace />;
}