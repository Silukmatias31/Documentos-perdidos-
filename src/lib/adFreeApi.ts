import { callFunction } from '@/lib/api';

export interface AdFreeCheckoutResponse {
  checkoutUrl: string;
}

export interface AdFreeStatusResponse {
  adFree: boolean;
}

export function createAdFreeCheckout(): Promise<AdFreeCheckoutResponse> {
  return callFunction<AdFreeCheckoutResponse>('ad-free', {
    action: 'checkout',
    returnOrigin: window.location.origin,
  });
}

export function checkAdFreeStatus(): Promise<AdFreeStatusResponse> {
  return callFunction<AdFreeStatusResponse>('ad-free', { action: 'status' });
}