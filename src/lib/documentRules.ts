import type { DocumentType } from '@/i18n/translations';

const PHOTO_DOCUMENT_TYPES: readonly DocumentType[] = [
  'dni',
  'passport',
  'driver_license',
  'student_id',
  'work_badge',
  'military_card',
];

export function documentHasPhoto(type: DocumentType | null): boolean {
  return type !== null && PHOTO_DOCUMENT_TYPES.includes(type);
}

export interface DocumentIdentity {
  documentType: DocumentType | null;
  holderName: string;
  documentNumber: string;
}

function normalizeDocumentNumber(value: string): string {
  return value.replace(/[^a-zA-Z0-9]/g, '').toUpperCase();
}

function documentNameKey(value: string): string {
  const words = value
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .split(/[^a-z0-9]+/)
    .filter((word) => word.length > 0);
  return [...new Set(words)].sort().join(' ');
}

export function isSameDocument(a: DocumentIdentity, b: DocumentIdentity): boolean {
  const numberA = normalizeDocumentNumber(a.documentNumber);
  const numberB = normalizeDocumentNumber(b.documentNumber);
  const nameA = documentNameKey(a.holderName);
  const nameB = documentNameKey(b.holderName);
  return (
    a.documentType !== null &&
    a.documentType === b.documentType &&
    numberA.length >= 4 &&
    numberA === numberB &&
    nameA.length > 0 &&
    nameA === nameB
  );
}