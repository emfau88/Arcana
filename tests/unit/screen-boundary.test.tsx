// @vitest-environment jsdom
import { act, cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { chunk, ChunkLoadError } from '../../src/app/chunk.tsx';
import { ScreenBoundary } from '../../src/app/ScreenBoundary.tsx';
import { ModuleLoadError } from '../../src/content/modules/registry.ts';
import { Suspense } from 'react';

/* Audit F-18: load errors offer a reload, other errors the way to "Heute" and a console entry. */

const load = { title: 'Laden fehlgeschlagen', body: 'Verbindung', action: 'Neu laden' };
const other = { title: 'Fehler', body: 'Daten unverändert', action: 'Zu Heute' };

function Throws({ error }: { error: unknown }): never {
  throw error;
}

function setup(error: unknown, atHome = false) {
  const onHome = vi.fn();
  render(
    <ScreenBoundary load={load} other={other} atHome={atHome} onHome={onHome}>
      <Throws error={error} />
    </ScreenBoundary>,
  );
  return onHome;
}

describe('screen boundary (audit F-18)', () => {
  afterEach(() => {
    cleanup();
    vi.restoreAllMocks();
  });

  it('a missing text module shows the load error with "Reload" and logs nothing of its own', () => {
    const log = vi.spyOn(console, 'error').mockImplementation(() => undefined);
    setup(new ModuleLoadError('identity', 'de'));
    expect(screen.getByRole('heading', { level: 1 }).textContent).toBe(load.title);
    expect(screen.getByRole('button').textContent).toBe(load.action);
    expect(log.mock.calls.some((c) => String(c[0]).startsWith('[screen]'))).toBe(false);
  });

  it('a screen chunk that cannot be fetched counts as a load error', async () => {
    vi.spyOn(console, 'error').mockImplementation(() => undefined);
    const broken = chunk<{ X: () => null }>(() => Promise.reject(new TypeError('Failed to fetch dynamically imported module')));
    await expect(broken.load()).rejects.toBeInstanceOf(ChunkLoadError);
    const Screen = broken.screen((m) => m.X);
    // A suspending render needs an awaited act, or React keeps its retry queued.
    await act(async () => {
      render(
        <ScreenBoundary load={load} other={other} atHome={false} onHome={() => undefined}>
          <Suspense fallback={null}>
            <Screen />
          </Suspense>
        </ScreenBoundary>,
      );
    });
    expect((await screen.findByRole('heading', { level: 1 })).textContent).toBe(load.title);
  });

  it('any other error offers the way to "Heute" and writes one readable line to the console', () => {
    const log = vi.spyOn(console, 'error').mockImplementation(() => undefined);
    const onHome = setup(new TypeError("Cannot read properties of undefined (reading 'cardId')"));
    expect(screen.getByRole('heading', { level: 1 }).textContent).toBe(other.title);
    fireEvent.click(screen.getByRole('button', { name: other.action }));
    expect(onHome).toHaveBeenCalledOnce();
    const ours = log.mock.calls.filter((c) => String(c[0]).startsWith('[screen]'));
    expect(ours).toHaveLength(1);
    expect(ours[0]).toHaveLength(1);
    expect(ours[0]![0]).toContain("reading 'cardId'");
  });

  it('on "Heute" itself the way out is a reload', () => {
    vi.spyOn(console, 'error').mockImplementation(() => undefined);
    const onHome = setup(new Error('broken record'), true);
    expect(screen.getByRole('heading', { level: 1 }).textContent).toBe(other.title);
    expect(screen.getByRole('button').textContent).toBe(load.action);
    expect(onHome).not.toHaveBeenCalled();
  });
});
