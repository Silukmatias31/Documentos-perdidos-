import { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase';
import { DOCUMENT_TYPES, type DocumentType } from '@/i18n/translations';
import type { DocumentIdentity } from '@/lib/documentRules';

interface ReportRow {
  document_type: string;
  holder_name: string;
  document_number: string;
}

function toIdentity(row: ReportRow): DocumentIdentity | null {
  if (!(DOCUMENT_TYPES as readonly string[]).includes(row.document_type)) return null;
  return {
    documentType: row.document_type as DocumentType,
    holderName: row.holder_name ?? '',
    documentNumber: row.document_number ?? '',
  };
}

export function useOwnActiveReports(): DocumentIdentity[] {
  const [reports, setReports] = useState<DocumentIdentity[]>([]);

  useEffect(() => {
    let active = true;
    supabase
      .from('reports')
      .select('document_type, holder_name, document_number')
      .gt('expires_at', new Date().toISOString())
      .then(({ data, error }) => {
        if (!active || error || !data) return;
        setReports((data as ReportRow[]).map(toIdentity).filter((r): r is DocumentIdentity => r !== null));
      });
    return () => {
      active = false;
    };
  }, []);

  return reports;
}