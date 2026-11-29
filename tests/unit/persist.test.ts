import { afterEach, describe, expect, it, vi } from 'vitest';

describe('asking the browser to keep the data (audit F-20, 0.7.1)', () => {
  afterEach(() => {
    vi.unstubAllGlobals();
    vi.resetModules();
  });

  it('asks once, only when the data is not kept yet, and never throws', async () => {
    const persist = vi.fn(async () => true);
    vi.stubGlobal('navigator', { ...navigator, storage: { persisted: async () => false, persist } });
    const { askToKeepStorage } = await import('../../src/platform/persist.ts');
    askToKeepStorage();
    askToKeepStorage();
    await new Promise((r) => setTimeout(r, 0));
    expect(persist).toHaveBeenCalledTimes(1);
  });

  it('does nothing when the browser has no storage manager', async () => {
    vi.stubGlobal('navigator', { ...navigator, storage: undefined });
    const { askToKeepStorage } = await import('../../src/platform/persist.ts');
    expect(() => askToKeepStorage()).not.toThrow();
  });
});
