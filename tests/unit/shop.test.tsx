// @vitest-environment jsdom
import 'fake-indexeddb/auto';
import { IDBFactory } from 'fake-indexeddb';
import { act, renderHook, waitFor } from '@testing-library/react';
import type { ReactNode } from 'react';
import { describe, expect, it } from 'vitest';
import { backTarget, parsePath } from '../../src/app/router.ts';
import { AppProvider, useApp } from '../../src/app/store.tsx';
import { EDITION_RIGHTS } from '../../src/domain/entitlements.ts';
import { activeBack, openBacks } from '../../src/domain/cardbacks.ts';
import { milestoneAt } from '../../src/domain/progress.ts';
import { canBuy, EDITION_FIRST_KEY, EDITION_HINT_DAYS, editionHintKey, NoShop, shopRights, TestShop, type Shop } from '../../src/domain/shop.ts';
import { IndexedDbRepository } from '../../src/platform/storage/indexeddb.ts';

function wrapper(shop?: Shop) {
  const repo = new IndexedDbRepository({ factory: new IDBFactory(), name: 'shop' });
  return ({ children }: { children: ReactNode }) => (
    <AppProvider repo={repo} shop={shop}>
      {children}
    </AppProvider>
  );
}

describe('shop (V08, M6)', () => {
  it('without a shop nothing can be bought and nothing is owned', async () => {
    const s = await NoShop.load();
    expect(canBuy(s)).toBe(false);
    expect(shopRights(s)).toEqual([]);
    expect(await NoShop.buy()).toBe('failed');
  });

  it('an offer exists until the Edition is owned; owning grants the edition rights', async () => {
    const shop = TestShop({ price: '4,99 €' });
    expect(canBuy(await shop.load())).toBe(true);
    expect(await shop.buy()).toBe('purchased');
    const after = await shop.restore();
    expect(canBuy(after)).toBe(false);
    expect(shopRights(after)).toEqual(EDITION_RIGHTS);
    expect(after.offer?.price).toBe('4,99 €');
  });

  it('a pending or cancelled purchase grants nothing', async () => {
    for (const result of ['pending', 'cancelled', 'failed'] as const) {
      const shop = TestShop({ result });
      expect(await shop.buy()).toBe(result);
      expect((await shop.load()).owned).toBe(false);
    }
  });

  it('the test shop can keep "owned" across reloads', async () => {
    const mem = new Map<string, string>();
    const storage = { getItem: (k: string) => mem.get(k) ?? null, setItem: (k: string, v: string) => void mem.set(k, v) };
    await TestShop({ storage }).buy();
    expect((await TestShop({ storage }).load()).owned).toBe(true);
  });
});

describe('the store offers and grants the Edition through its shop', () => {
  it('default: no offer, no edition right', async () => {
    const { result } = renderHook(() => useApp(), { wrapper: wrapper() });
    await waitFor(() => expect(result.current.state.status).toBe('ready'));
    expect(result.current.edition.canBuy).toBe(false);
    expect(result.current.edition.offer).toBeNull();
    expect(result.current.has('edition.identity')).toBe(false);
  });

  it('with a shop: offer first, after the purchase the rights and no offer', async () => {
    const { result } = renderHook(() => useApp(), { wrapper: wrapper(TestShop()) });
    await waitFor(() => expect(result.current.edition.canBuy).toBe(true));
    expect(result.current.has('edition.spreads')).toBe(false);
    expect(result.current.has('core.daily')).toBe(true);
    await act(async () => {
      expect(await result.current.edition.buy()).toBe('purchased');
    });
    expect(result.current.edition.canBuy).toBe(false);
    expect(result.current.edition.owned).toBe(true);
    for (const right of EDITION_RIGHTS) expect(result.current.has(right)).toBe(true);
  });

  it('a pending purchase leaves the offer and grants nothing', async () => {
    const { result } = renderHook(() => useApp(), { wrapper: wrapper(TestShop({ result: 'pending' })) });
    await waitFor(() => expect(result.current.edition.canBuy).toBe(true));
    await act(async () => {
      expect(await result.current.edition.buy()).toBe('pending');
    });
    expect(result.current.edition.canBuy).toBe(true);
    expect(result.current.has('edition.identity')).toBe(false);
  });

  it('restore finds an earlier purchase', async () => {
    const { result } = renderHook(() => useApp(), { wrapper: wrapper(TestShop({ owned: true })) });
    await waitFor(() => expect(result.current.edition.owned).toBe(true));
    await act(async () => {
      expect(await result.current.edition.restore()).toBe(true);
    });
    expect(result.current.has('edition.numbers')).toBe(true);
  });
});

describe('Edition routes', () => {
  it('parse and lead back', () => {
    expect(parsePath('#/me/edition').route).toEqual({ name: 'edition', first: false });
    expect(parsePath('#/edition/welcome').route).toEqual({ name: 'edition', first: true });
    expect(parsePath('#/me/pairing').route).toEqual({ name: 'pairing', other: '' });
    expect(parsePath('#/me/pairing/sage').route).toEqual({ name: 'pairing', other: 'sage' });
    expect(parsePath('#/edition').route.name).toBe('notfound');
    expect(backTarget(parsePath('#/me/edition?from=/oracle'))).toBe('/oracle');
    expect(backTarget(parsePath('#/me/edition'))).toBe('/me');
    expect(backTarget(parsePath('#/edition/welcome'))).toBe('/today');
    expect(backTarget(parsePath('#/me/pairing/sage'))).toBe('/me/pairing');
  });
});

describe('the quiet Edition hint on "Heute" (K8)', () => {
  const base = { canBuy: true, revealed: true, journeyDay: EDITION_HINT_DAYS[0]!, seen: [], otherHint: false, todayKey: '2026-12-08' };
  const at = (key: string, day: string) => ({ key, seenAt: new Date(`${day}T10:00:00`).toISOString() });

  it('shows on its journey days only, after the card is revealed, where the Edition can be bought', () => {
    expect(editionHintKey(base)).toBe(`offer:edition-day-${EDITION_HINT_DAYS[0]}`);
    expect(editionHintKey({ ...base, journeyDay: 3 })).toBeNull();
    expect(editionHintKey({ ...base, revealed: false })).toBeNull();
    expect(editionHintKey({ ...base, canBuy: false })).toBeNull();
  });

  it('never stands beside a milestone: its days carry none', () => {
    for (const day of EDITION_HINT_DAYS) expect(milestoneAt(day), `day ${day}`).toBeNull();
  });

  it('yields to another hint, stays for the day it showed and does not return', () => {
    const key = editionHintKey(base)!;
    expect(editionHintKey({ ...base, otherHint: true })).toBeNull();
    expect(editionHintKey({ ...base, seen: [at(key, '2026-12-08')] })).toBe(key);
    expect(editionHintKey({ ...base, seen: [at(key, '2026-12-07')] })).toBeNull();
  });

  it('at most one automatic offer per day: not on the day of the one-time page', () => {
    expect(editionHintKey({ ...base, seen: [at(EDITION_FIRST_KEY, '2026-12-08')] })).toBeNull();
    expect(editionHintKey({ ...base, seen: [at(EDITION_FIRST_KEY, '2026-12-01')] })).not.toBeNull();
  });
});

describe('the card back of the Edition (A31)', () => {
  it('opens with the Edition only, never with the journey', () => {
    expect(openBacks(400)).not.toContain('edition');
    expect(openBacks(1, true)).toEqual(['standard', 'edition']);
    expect(activeBack('edition', 400)).toBe('standard');
    expect(activeBack('edition', 1, true)).toBe('edition');
    expect(activeBack('compass', 5, true)).toBe('compass');
  });
});
