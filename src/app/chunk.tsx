import { use, type ComponentType } from 'react';

/** A screen chunk that could not be fetched (web, offline before the prefetch). Audit F-18. */
export class ChunkLoadError extends Error {
  constructor(cause: unknown) {
    super('Screen chunk could not be loaded', { cause });
    this.name = 'ChunkLoadError';
  }
}

/**
 * Screens in their own chunk (V07.0, B-08). Unlike `React.lazy`, a screen renders at once when its
 * chunk has already arrived, for example through the idle prefetch. `lazy` suspends on its first
 * render in any case; a navigation is a synchronous update, so React then showed the empty
 * fallback for at least its reveal throttle of 300 ms (emulator: tap on "Begin" → first question
 * 330–350 ms with `lazy`). Only a screen whose chunk is still on its way suspends.
 */
export function chunk<M>(load: () => Promise<M>) {
  let mod: M | undefined;
  let rendering: Promise<M> | undefined;
  // The browser fetches and runs a module once; a second import() of it only waits for the first.
  const fetch = () =>
    load().then(
      (m) => (mod = m),
      (e: unknown) => {
        throw new ChunkLoadError(e);
      },
    );
  return {
    /** For the prefetch: starts a load. A failed one (web, offline) may be tried again later. */
    load: fetch,
    /** A screen from this chunk. It suspends only while the chunk is not there yet. */
    screen<P extends object>(pick: (m: M) => ComponentType<P>): ComponentType<P> {
      function ChunkScreen(props: P) {
        // One promise for every render, as `lazy` keeps it: a failure reaches the screen boundary
        // (its button reloads the app) instead of starting a new load on each render.
        const Screen = pick(mod ?? use((rendering ??= fetch())));
        return <Screen {...props} />;
      }
      return ChunkScreen;
    },
  };
}
