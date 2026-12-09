import type { DocumentType } from '@/i18n/translations';
import type { LatLng } from '@/components/map/LocationPicker';

export interface CapturedPhoto {
  blob: Blob;
  previewUrl: string;
}

export interface ReportDraft {
  documentType: DocumentType | null;
  holderName: string;
  documentNumber: string;
  photo: CapturedPhoto | null;
  point: LatLng | null;
  address: string;
  description: string;
}

export const EMPTY_REPORT_DRAFT: ReportDraft = {
  documentType: null,
  holderName: '',
  documentNumber: '',
  photo: null,
  point: null,
  address: '',
  description: '',
};