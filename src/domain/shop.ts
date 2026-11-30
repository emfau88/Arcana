/**
 * The shop (V08, MONETIZATION_CONCEPT §2.3, §3): where the ARCANA Edition can be bought.
 *
 * The app knows exactly one product, the Edition, a one-time purchase. A `Shop` answers two
 * questions: can it be bought here (`offer`, with the price the store reports), and is it owned.
 * Purchase surfaces exist only while `canBuy` is true (M6: no dummies): in the browser and in
 * every build without billing the shop is `NoShop`, so no offer and no Edition content appears.
 *
 * The price is never fixed in code; it is the formatted string the store returns.
 */
import { localDateKey } from './clock.ts';
import { EDITION_RIGHTS, type Right } from './entitlements.ts';
import type { EntitlementCache, SeenFlag } from './types.ts';

export interface Offer {
  /** Formatted price from the store, e.g. "4,99 €". */
  price: string;
}

export interface ShopState {
  /** Null: buying is not possible here. */
  offer: Offer | null;
  owned: boolean;
  /**
   * False: the store could not say whether the Edition is owned (offline, Play not reachable).
   * The last known state then counts (`settle`). Missing means true.
   */
  verified?: boolean;
}

/** `pending`: the store has the purchase but has not confirmed payment yet (no right until then). */
export type PurchaseResult = 'purchased' | 'pending' | 'cancelled' | 'failed';

export interface Shop {
  readonly kind: 'none' | 'test' | 'play-billing';
  /** Current state from the store; offline: the last known state. Never throws. */
  load(): Promise<ShopState>;
  buy(): Promise<PurchaseResult>;
  /** Asks the store again ("restore purchases"). */
  restore(): Promise<ShopState>;
  /** Tells when the store reports a change by itself (a pending purchase was paid). */
  onChange?(listener: () => void): () => void;
}

export const NO_SHOP_STATE: ShopState = Object.freeze({ offer: null, owned: false });

/** Default: nothing can be bought, nothing is owned (browser, builds without billing). */
export const NoShop: Shop = {
  kind: 'none',
  load: () => Promise.resolve(NO_SHOP_STATE),
  buy: () => Promise.resolve('failed'),
  restore: () => Promise.resolve(NO_SHOP_STATE),
};

/**
 * What the app shows for an answer of the store. A verified answer counts as it is. Without one,
 * the last state a real store confirmed counts (offline: the Edition stays open). A cache is never
 * read for any other shop, so a stored flag alone grants nothing (D-12, D-48).
 */
export function settle(kind: Shop['kind'], answer: ShopState, cache: EntitlementCache | null): ShopState {
  if (answer.verified !== false) return answer;
  const cached = kind === 'play-billing' && cache !== null && EDITION_RIGHTS.every((r) => cache.rights.includes(r));
  return { ...answer, owned: cached };
}

/** The cache to store after a verified answer of a real store; null: nothing to store. */
export function cacheFor(kind: Shop['kind'], answer: ShopState, now: string): EntitlementCache | null {
  if (kind !== 'play-billing' || answer.verified === false) return null;
  return { rights: answer.owned ? [...EDITION_RIGHTS] : [], checkedAt: now };
}

/** A purchase surface may be shown: buying is possible and the Edition is not owned yet. */
export const canBuy = (s: ShopState): boolean => s.offer !== null && !s.owned;

/** Rights an owned Edition grants. */
export const shopRights = (s: ShopState): readonly Right[] => (s.owned ? EDITION_RIGHTS : []);

/* ------------------------------------------------------- Automatic offers */

/** Seen flag of the one-time page after the reveal (K2): once shown, it never comes back by itself. */
export const EDITION_FIRST_KEY = 'offer:edition-first';
/**
 * Journey days of the quiet hint on "Heute" (K8). Days 1 to 7 and 10 each carry a milestone, and
 * an offer never stands beside a milestone moment, so the hint takes the first free days after
 * the first week (S-86).
 */
export const EDITION_HINT_DAYS: readonly number[] = [8, 12];

export interface EditionHintInput {
  canBuy: boolean;
  /** Today's card is revealed: the hint never stands between drawing and the message. */
  revealed: boolean;
  journeyDay: number;
  seen: readonly SeenFlag[];
  /** Another hint or a milestone speaks today (A6: one hint per day). */
  otherHint: boolean;
  todayKey: string;
}

/**
 * Key of the Edition hint to show on "Heute" today, or null. Once per hint day; it stays for the
 * rest of the day it first showed. At most one automatic offer per day: not on the day the
 * one-time page (K2) was shown.
 */
export function editionHintKey({ canBuy: can, revealed, journeyDay, seen, otherHint, todayKey }: EditionHintInput): string | null {
  if (!can || !revealed || otherHint || !EDITION_HINT_DAYS.includes(journeyDay)) return null;
  const today = (f: SeenFlag) => localDateKey(new Date(f.seenAt)) === todayKey;
  if (seen.some((f) => f.key === EDITION_FIRST_KEY && today(f))) return null;
  const key = `offer:edition-day-${journeyDay}`;
  const flag = seen.find((f) => f.key === key);
  return flag === undefined || today(flag) ? key : null;
}

interface TestShopOptions {
  price?: string;
  owned?: boolean;
  /** What the next purchase does. */
  result?: PurchaseResult;
  /** Keeps "owned" across reloads (E2E): any key-value store such as `sessionStorage`. */
  storage?: Pick<Storage, 'getItem' | 'setItem'>;
}

const TEST_KEY = 'arcana-test-shop';

/**
 * For unit tests, E2E and screenshots (`VITE_SHOP=test`): a shop that sells without a store.
 * Never part of a shipped build.
 */
export function TestShop(options: TestShopOptions = {}): Shop {
  const { price = '4,99 €', result = 'purchased', storage } = options;
  let owned = options.owned ?? storage?.getItem(TEST_KEY) === 'owned';
  const state = (): ShopState => ({ offer: { price }, owned });
  return {
    kind: 'test',
    load: () => Promise.resolve(state()),
    buy: () => {
      if (result === 'purchased') {
        owned = true;
        storage?.setItem(TEST_KEY, 'owned');
      }
      return Promise.resolve(result);
    },
    restore: () => Promise.resolve(state()),
  };
}
