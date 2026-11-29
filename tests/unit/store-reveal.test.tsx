// @vitest-environment jsdom
import 'fake-indexeddb/auto';
import { IDBFactory } from 'fake-indexeddb';
import { act, renderHook, waitFor } from '@testing-library/react';
import type { ReactNode } from 'react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { AppProvider, useApp } from '../../src/app/store.tsx';
import { CONTENT, getArchetype } from '../../src/content/index.ts';
import { lensKey } from '../../src/domain/lens.ts';
import type { Clock } from '../../src/domain/clock.ts';
import { IndexedDbRepository } from '../../src/platform/storage/indexeddb.ts';

/*
 * Audit F-13: since B-08 the start no longer waits for the module `identity`. A daily card drawn
 * before it arrives must still store the lens of the archetype for that card, because the record
 * never changes later (D-09). The moment of the tap decides the day, also when loading the texts
 * crosses midnight.
 */

// The first load of `identity` (the one at the start) never arrives; later loads go through.
const startup = vi.hoisted(() => ({ hold: true }));
vi.mock('../../src/content/modules/registry.ts', async (importOriginal) => {
  const real = await importOriginal<typeof import('../../src/content/modules/registry.ts')>();
  return {
    ...real,
    loadModules: (ids: Parameters<typeof real.loadModules>[0], locale: Parameters<typeof real.loadModules>[1]) => {
      if (startup.hold && ids.includes('identity')) {
        startup.hold = false;
        return new Promise<never>(() => undefined);
      }
      return real.loadModules(ids, locale);
    },
  };
});

beforeEach(() => {
  startup.hold = true;
});

async function setup(clock?: Clock) {
  const repo = new IndexedDbRepository({ factory: new IDBFactory(), name: 'reveal' });
  await repo.open();
  await repo.putProfile({ answers: {}, themeId: 'self', archetypeId: 'seeker', profileVersion: 1, updatedAt: '2026-11-26T10:00:00.000Z' });
  repo.close();
  const wrapper = ({ children }: { children: ReactNode }) => (
    <AppProvider repo={repo} clock={clock}>
      {children}
    </AppProvider>
  );
  const view = renderHook(() => useApp(), { wrapper });
  await waitFor(() => expect(view.result.current.state.status).toBe('ready'));
  return view;
}

describe('revealing the daily card before the texts arrive (audit F-13)', () => {
  it('waits for the module identity and stores the lens of the archetype for that card', async () => {
    const { result } = await setup();
    expect(result.current.state.modules.identity).toBeUndefined();
    let record = null as Awaited<ReturnType<typeof result.current.actions.revealToday>> | null;
    await act(async () => {
      record = await result.current.actions.revealToday();
    });
    const identity = result.current.state.modules.identity;
    expect(identity).toBeDefined();
    const specific = identity![lensKey('seeker', record!.cardId)];
    expect(specific).toBeTruthy();
    expect(record!.content.lens).toBe(specific);
    expect(record!.content.lens).not.toBe(getArchetype(CONTENT, 'seeker').lens[record!.locale]);
  });

  it('keeps the day of the tap when loading crosses midnight', async () => {
    let t = new Date(2026, 10, 29, 23, 59, 59, 900);
    const tap = t.toISOString();
    const { result } = await setup({ now: () => new Date(t) });
    let pending: ReturnType<typeof result.current.actions.revealToday> | null = null;
    act(() => {
      pending = result.current.actions.revealToday();
    });
    t = new Date(2026, 10, 30, 0, 0, 0, 500);
    let record = null as Awaited<ReturnType<typeof result.current.actions.revealToday>> | null;
    await act(async () => {
      record = await pending!;
    });
    expect(record!.dateKey).toBe('2026-11-29');
    expect(record!.revealedAt).toBe(tap);
    expect(result.current.state.dailies.map((d) => d.dateKey)).toEqual(['2026-11-29']);
  });
});
