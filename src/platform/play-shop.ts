/**
 * The shop of the Android app (V08.3): the ARCANA Edition through Google Play Billing, via the
 * app's own small plugin (`BillingPlugin.java`). Price and ownership come from Google Play; the
 * app itself sends nothing. Where Play does not answer, `verified` is false and the app keeps its
 * last known state (`settle` in domain/shop.ts).
 */
import { registerPlugin, type PluginListenerHandle } from '@capacitor/core';
import type { PurchaseResult, Shop, ShopState } from '../domain/shop.ts';

interface BillingState {
  available: boolean;
  price: string | null;
  owned: boolean;
  pending: boolean;
  verified: boolean;
}

export interface BillingBridge {
  getState(): Promise<BillingState>;
  buy(): Promise<{ result: string }>;
  addListener(event: 'purchased', listener: () => void): Promise<PluginListenerHandle>;
}

const RESULTS: readonly PurchaseResult[] = ['purchased', 'pending', 'cancelled', 'failed'];
const UNKNOWN: ShopState = { offer: null, owned: false, verified: false };

/** Reads an answer of the plugin defensively: anything unexpected means "not known". */
export function toShopState(s: Partial<BillingState> | null | undefined): ShopState {
  if (!s || typeof s !== 'object') return UNKNOWN;
  const price = s.available === true && typeof s.price === 'string' && s.price.trim() !== '' ? s.price : null;
  return { offer: price === null ? null : { price }, owned: s.owned === true && s.verified === true, verified: s.verified === true };
}

export function PlayShop(bridge: BillingBridge = registerPlugin<BillingBridge>('Billing')): Shop {
  const load = (): Promise<ShopState> => bridge.getState().then(toShopState, () => UNKNOWN);
  return {
    kind: 'play-billing',
    load,
    restore: load,
    buy: () =>
      bridge.buy().then(
        (r) => (RESULTS.includes(r?.result as PurchaseResult) ? (r.result as PurchaseResult) : 'failed'),
        () => 'failed' as const,
      ),
    onChange(listener) {
      const handle = bridge.addListener('purchased', listener);
      return () => void handle.then((h) => h.remove()).catch(() => undefined);
    },
  };
}
