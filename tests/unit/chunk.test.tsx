// @vitest-environment jsdom
import { act, cleanup, render, screen } from '@testing-library/react';
import { Component, Suspense, type ReactNode } from 'react';
import { afterEach, describe, expect, it } from 'vitest';
import { chunk } from '../../src/app/chunk.tsx';

const Hello = ({ name }: { name: string }) => <p>Hello {name}</p>;

class Boundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  override state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  override render() {
    return this.state.failed ? <p>failed</p> : this.props.children;
  }
}

function deferred<T>() {
  let resolve!: (v: T) => void;
  let reject!: (e: unknown) => void;
  const promise = new Promise<T>((res, rej) => ((resolve = res), (reject = rej)));
  return { promise, resolve, reject };
}

describe('screens in their own chunk (V07.0, B-08)', () => {
  afterEach(cleanup);

  it('a prefetched chunk renders at once, without the fallback', async () => {
    const c = chunk(() => Promise.resolve({ Hello }));
    const Screen = c.screen((m) => m.Hello);
    await c.load();
    render(
      <Suspense fallback={<p>loading</p>}>
        <Screen name="Ada" />
      </Suspense>,
    );
    // Synchronously after the first render: no fallback, as with a statically imported screen.
    expect(screen.queryByText('loading')).toBeNull();
    expect(screen.getByText('Hello Ada')).toBeTruthy();
  });

  it('a chunk still on its way shows the fallback, then the screen', async () => {
    const d = deferred<{ Hello: typeof Hello }>();
    const c = chunk(() => d.promise);
    const Screen = c.screen((m) => m.Hello);
    // A suspending render needs an awaited act, or React keeps its retry queued.
    await act(async () => {
      render(
        <Suspense fallback={<p>loading</p>}>
          <Screen name="Ada" />
        </Suspense>,
      );
    });
    expect(screen.getByText('loading')).toBeTruthy();
    await act(async () => d.resolve({ Hello }));
    expect(await screen.findByText('Hello Ada')).toBeTruthy();
  });

  it('a failed load reaches the screen boundary once, without loading again on each render; the prefetch may try again', async () => {
    let attempt = 0;
    const c = chunk(() => (++attempt === 1 ? Promise.reject(new Error('offline')) : Promise.resolve({ Hello })));
    const Screen = c.screen((m) => m.Hello);
    await act(async () => {
      render(
        <Boundary>
          <Suspense fallback={<p>loading</p>}>
            <Screen name="Ada" />
          </Suspense>
        </Boundary>,
      );
    });
    expect(await screen.findByText('failed')).toBeTruthy();
    expect(attempt).toBe(1);
    await expect(c.load()).resolves.toEqual({ Hello });
    expect(attempt).toBe(2);
  });
});
