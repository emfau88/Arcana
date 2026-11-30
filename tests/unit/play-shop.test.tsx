// @vitest-environment jsdom
import 'fake-indexeddb/auto';
import { IDBFactory } from 'fake-indexeddb';
import { act, renderHook, waitFor } from '@testing-library/react';
import type { ReactNode } from 'react';
import { describe, expect, it } from 'vitest';
import { AppProvider, useApp } from '../../src/app/store.tsx';
import { EDITION_RIGHTS } from '../../src/domain/entitlements.ts';
import { cacheFor, settle, TestShop, type ShopState } from '../../src/domain/shop.ts';
import { PlayShop, toShopState, type BillingBridge } from '../../src/platform/play-shop.ts';
import { IndexedDbRepository } from '../../src/platform/storage/indexeddb.ts';

type State = Awaited<ReturnType<BillingBridge['getState']>>;
const ONLINE: State = { available: true, price: '4,99 €', owned: false, pending: false, verified: true };
const OFFLINE: State = { available: false, price: null, owned: false, pending: false, verified: false };

/** A stand-in for the native plugin: its state and the outcome of the next purchase can be set. */
function fakeBridge(initial: State, outcome = 'purchased') {
  const box = { state: initial, outcome, fail: false, listeners: [] as Array<() => void> };
  const bridge: BillingBridge = {
    getState: () => (box.fail ? Promise.reject(new Error('no plugin')) : Promise.resolve(box.state)),
    buy: () => {
      if (box.outcome === 'purchased') box.state = { ...box.state, owned: true };
      return Promise.resolve({ result: box.outcome });
    },
    addListener: (_event, listener) => {
      box.listeners.push(listener);
      return Promise.resolve({ remove: () => Promise.resolve(void box.listeners.splice(box.listeners.indexOf(listener), 1)) });
    },
  };
  return { box, bridge };
}

function setup(bridge: BillingBridge, factory = new IDBFactory()) {
  const repo = new IndexedDbRepository({ factory, name: 'play' });
  const wrapper = ({ children }: { children: ReactNode }) => (
    <AppProvider repo={repo} shop={PlayShop(bridge)}>
      {children}
    </AppProvider>
  );
  return { repo, factory, hook: renderHook(() => useApp(), { wrapper }) };
}

describe('answers of the billing plugin (V08.3)', () => {
  it('are read defensively', () => {
    expect(toShopState(ONLINE)).toEqual({ offer: { price: '4,99 €' }, owned: false, verified: true });
    expect(toShopState({ ...ONLINE, owned: true })).toEqual({ offer: { price: '4,99 €' }, owned: true, verified: true });
    expect(toShopState(OFFLINE)).toEqual({ offer: null, owned: false, verified: false });
    // Owned without a verified answer of Play is not owned; a price without "available" is no offer.
    expect(toShopState({ ...OFFLINE, owned: true }).owned).toBe(false);
    expect(toShopState({ ...ONLINE, available: false }).offer).toBeNull();
    expect(toShopState({ ...ONLINE, price: '' }).offer).toBeNull();
    expect(toShopState(null)).toEqual({ offer: null, owned: false, verified: false });
  });

  it('a missing plugin or an unknown result never throws', async () => {
    const { box, bridge } = fakeBridge(ONLINE, 'something-else');
    const shop = PlayShop(bridge);
    expect(await shop.buy()).toBe('failed');
    box.fail = true;
    expect(await shop.load()).toEqual({ offer: null, owned: false, verified: false });
  });
});

describe('last known state (offline)', () => {
  const owned: ShopState = { offer: null, owned: true, verified: true };
  const unknown: ShopState = { offer: null, owned: false, verified: false };
  const cache = { rights: [...EDITION_RIGHTS], checkedAt: '2026-12-01T10:00:00.000Z' };

  it('a verified answer counts as it is, also against the cache (refund)', () => {
    expect(settle('play-billing', { offer: { price: 'x' }, owned: false, verified: true }, cache).owned).toBe(false);
    expect(settle('play-billing', owned, null).owned).toBe(true);
  });

  it('without an answer the cache of a real store counts, and of nothing else', () => {
    expect(settle('play-billing', unknown, cache).owned).toBe(true);
    expect(settle('play-billing', unknown, null).owned).toBe(false);
    expect(settle('play-billing', unknown, { ...cache, rights: ['edition.spreads'] }).owned).toBe(false);
    expect(settle('none', unknown, cache).owned).toBe(false);
    expect(settle('test', unknown, cache).owned).toBe(false);
  });

  it('only a verified answer of a real store is stored', () => {
    expect(cacheFor('play-billing', owned, 'now')).toEqual({ rights: [...EDITION_RIGHTS], checkedAt: 'now' });
    expect(cacheFor('play-billing', { ...owned, owned: false }, 'now')).toEqual({ rights: [], checkedAt: 'now' });
    expect(cacheFor('play-billing', unknown, 'now')).toBeNull();
    expect(cacheFor('test', owned, 'now')).toBeNull();
  });
});

describe('the store with Google Play as its shop', () => {
  it('buys, keeps the right for a start without Play, and takes it back after a refund', async () => {
    const { box, bridge } = fakeBridge(ONLINE);
    const first = setup(bridge);
    await waitFor(() => expect(first.hook.result.current.edition.canBuy).toBe(true));
    expect(first.hook.result.current.edition.offer?.price).toBe('4,99 €');
    await act(async () => {
      expect(await first.hook.result.current.edition.buy()).toBe('purchased');
    });
    expect(first.hook.result.current.has('edition.identity')).toBe(true);
    await waitFor(async () => expect((await first.repo.loadAll()).entitlements?.rights).toEqual([...EDITION_RIGHTS]));
    first.hook.unmount();

    // Next start without Play: the last known state counts, nothing is offered.
    box.state = OFFLINE;
    const second = setup(bridge, first.factory);
    await waitFor(() => expect(second.hook.result.current.has('edition.identity')).toBe(true));
    expect(second.hook.result.current.edition.canBuy).toBe(false);
    second.hook.unmount();

    // Play answers again and no longer lists the purchase (refund): the right is gone.
    box.state = ONLINE;
    const third = setup(bridge, first.factory);
    await waitFor(() => expect(third.hook.result.current.edition.canBuy).toBe(true));
    expect(third.hook.result.current.has('edition.identity')).toBe(false);
    await waitFor(async () => expect((await third.repo.loadAll()).entitlements?.rights).toEqual([]));
  });

  it('pending and cancelled purchases grant nothing; a pending one that is paid later arrives by itself', async () => {
    const { box, bridge } = fakeBridge(ONLINE, 'pending');
    const { hook } = setup(bridge);
    await waitFor(() => expect(hook.result.current.edition.canBuy).toBe(true));
    await act(async () => {
      expect(await hook.result.current.edition.buy()).toBe('pending');
    });
    expect(hook.result.current.has('edition.identity')).toBe(false);
    box.outcome = 'cancelled';
    await act(async () => {
      expect(await hook.result.current.edition.buy()).toBe('cancelled');
    });
    expect(hook.result.current.has('edition.identity')).toBe(false);
    // Google Play reports the payment: the plugin fires "purchased", the store asks again.
    box.state = { ...ONLINE, owned: true };
    await waitFor(() => expect(box.listeners.length).toBe(1));
    act(() => box.listeners.forEach((l) => l()));
    await waitFor(() => expect(hook.result.current.has('edition.identity')).toBe(true));
  });

  it('restore asks Play again', async () => {
    const { box, bridge } = fakeBridge(ONLINE);
    const { hook } = setup(bridge);
    await waitFor(() => expect(hook.result.current.edition.canBuy).toBe(true));
    box.state = { ...ONLINE, owned: true };
    await act(async () => {
      expect(await hook.result.current.edition.restore()).toBe(true);
    });
    expect(hook.result.current.edition.owned).toBe(true);
  });

  it('a stored cache alone never opens the Edition in another shop', async () => {
    const factory = new IDBFactory();
    const repo = new IndexedDbRepository({ factory, name: 'play' });
    await repo.open();
    await repo.putEntitlements({ rights: [...EDITION_RIGHTS], checkedAt: '2026-12-01T10:00:00.000Z' });
    const wrapper = ({ children }: { children: ReactNode }) => (
      <AppProvider repo={repo} shop={TestShop()}>
        {children}
      </AppProvider>
    );
    const { result } = renderHook(() => useApp(), { wrapper });
    await waitFor(() => expect(result.current.edition.canBuy).toBe(true));
    expect(result.current.has('edition.identity')).toBe(false);
  });
});
