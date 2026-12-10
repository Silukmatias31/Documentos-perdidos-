import { useEffect, useState } from 'react';
import { useAuth } from '@/hooks/useAuth';
import { checkAdFreeStatus } from '@/lib/adFreeApi';
import { supabase } from '@/lib/supabase';

const RETURN_PARAM = 'adfree';

interface UseAdFreeOptions {
  checkReturn?: boolean;
}

export function useAdFree({ checkReturn = false }: UseAdFreeOptions = {}) {
  const { session } = useAuth();
  const userId = session?.user.id;
  const [adFree, setAdFree] = useState(false);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    if (!userId) return;
    let cancelled = false;

    async function load() {
      const url = new URL(window.location.href);
      const returned = checkReturn && url.searchParams.has(RETURN_PARAM);
      if (returned) {
        url.searchParams.delete(RETURN_PARAM);
        window.history.replaceState(null, '', url.pathname + url.search + url.hash);
        try {
          await checkAdFreeStatus();
        } catch {
          // The grant is re-read below; a failed check leaves the ads enabled until the next visit.
        }
      }
      const { data, error } = await supabase
        .from('ad_free_grants')
        .select('user_id')
        .eq('user_id', userId!)
        .maybeSingle();
      if (cancelled) return;
      if (!error) {
        setAdFree(!!data);
        setLoaded(true);
      }
    }

    void load();
    return () => {
      cancelled = true;
    };
  }, [userId, checkReturn]);

  return { adFree, loaded };
}