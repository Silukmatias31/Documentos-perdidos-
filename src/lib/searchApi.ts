import { callFunction } from '@/lib/api';
import type { DocumentType } from '@/i18n/translations';

export interface SearchMatchResponse {
  matched: boolean;
  searchId: string;
  documentType: DocumentType;
  blurredPhotoUrl: string | null;
  unlocked: boolean;
}

export interface CheckoutResponse {
  checkoutUrl: string;
  amountLocal: number;
  currency: string;
}

export interface RevealedLocation {
  latitude: number;
  longitude: number;
  address: string;
}

export interface RevealResponse {
  paid: boolean;
  location: RevealedLocation | null;
  photoUrl: string | null;
  emailSent: boolean;
}

export function searchDocuments(input: {
  documentType: DocumentType;
  holderName: string;
  documentNumber: string;
  selfiePath: string | null;
}): Promise<SearchMatchResponse> {
  return callFunction<SearchMatchResponse>('search-documents', input);
}

export function createCheckout(input: { searchId: string; currency: string }): Promise<CheckoutResponse> {
  return callFunction<CheckoutResponse>('create-payment', { ...input, returnOrigin: window.location.origin });
}

export function revealSearch(searchId: string): Promise<RevealResponse> {
  return callFunction<RevealResponse>('search-reveal', { searchId });
}