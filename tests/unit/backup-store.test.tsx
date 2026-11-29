// @vitest-environment jsdom
import 'fake-indexeddb/auto';
import { IDBFactory } from 'fake-indexeddb';
import { act, renderHook, waitFor } from '@testing-library/react';
import type { ReactNode } from 'react';
import { describe, expect, it } from 'vitest';
import { checkBackupFile, prepareBackup } from '../../src/app/backup.ts';
import { AppProvider, useApp } from '../../src/app/store.tsx';
import { CONTENT } from '../../src/content/index.ts';
import { lastBackup } from '../../src/domain/backup-reminder.ts';
import { seededRng } from '../../src/domain/random.ts';
import { IndexedDbRepository } from '../../src/platform/storage/indexeddb.ts';

async function device(name: string, locale: 'de' | 'en') {
  const repo = new IndexedDbRepository({ factory: new IDBFactory(), name });
  await repo.open();
  await repo.putProfile({ answers: {}, themeId: 'self', archetypeId: 'seeker', profileVersion: 1, updatedAt: '2026-11-26T10:00:00.000Z' });
  await repo.putSettings({ locale, motion: 'system', onboardingDone: true });
  repo.close();
  let now = new Date(2026, 10, 29, 9, 0, 0);
  const clock = { now: () => now };
  const wrapper = ({ children }: { children: ReactNode }) => (
    <AppProvider repo={repo} clock={clock} rng={seededRng(7)}>
      {children}
    </AppProvider>
  );
  const hook = renderHook(() => useApp(), { wrapper });
  await waitFor(() => expect(hook.result.current.state.status).toBe('ready'));
  return { ...hook, setNow: (d: Date) => (now = d) };
}

describe('backup and restore in the store (V07.3)', () => {
  it('a backup carries its own fact; restoring replaces everything and every screen sees the restored data at once', async () => {
    const source = await device('src', 'de');
    const a = () => source.result.current.actions;
    await act(async () => void (await a().revealToday()));
    await act(async () => void (await a().writeJournalEntry('free', 'Synthetischer Eintrag')));
    await act(() => a().setBirthDate('1990-05-17'));

    const prepared = await prepareBackup(a(), false);
    expect(prepared.fileName).toBe('arcana-sicherung-2026-11-29.json');
    expect(prepared.text).not.toContain('1990-05-17');
    expect(lastBackup(source.result.current.state.events)).toBeNull();
    await act(() => prepared.keep());
    const event = lastBackup(source.result.current.state.events)!;
    expect(JSON.parse(prepared.text).stores.events).toContainEqual(event);
    source.unmount();

    // Another device, another language, other data: after the restore it shows only the file.
    const target = await device('dst', 'en');
    const b = () => target.result.current.actions;
    target.setNow(new Date(2026, 10, 30, 9, 0, 0));
    await act(async () => void (await b().revealToday()));
    await act(() => b().setBirthDate('1985-01-02'));
    await act(() => b().startReading('love'));
    expect(target.result.current.state.draft).not.toBeNull();

    // jsdom's Blob cannot read text; a picked file in the browser and the WebView can.
    const picked = { size: prepared.text.length, text: () => Promise.resolve(prepared.text) } as Blob;
    const parsed = await checkBackupFile(picked, CONTENT, 'en');
    expect(parsed.ok).toBe(true);
    if (!parsed.ok) return;
    await act(() => b().restoreBackup(parsed.data));
    const s = target.result.current.state;
    expect(s.settings.locale).toBe('de');
    expect(s.dailies.map((d) => d.dateKey)).toEqual(['2026-11-29']);
    expect(s.journal.map((j) => j.text)).toEqual(['Synthetischer Eintrag']);
    // Without the tick, the file has no birth date, so the one of this device is gone (the preview says so).
    expect(s.personal).toBeNull();
    expect(s.draft).toBeNull();
    expect(lastBackup(s.events)?.id).toBe(event.id);
    expect(t(target)).toBe('Heute');
    target.unmount();
  });

  it('switches the quiet reminder off and on', async () => {
    const { result, unmount } = await device('reminder', 'de');
    expect(result.current.state.settings.backupReminder).toBeUndefined();
    await act(() => result.current.actions.setBackupReminder(false));
    expect(result.current.state.settings.backupReminder).toBe(false);
    await act(() => result.current.actions.setBackupReminder(true));
    expect(result.current.state.settings.backupReminder).toBe(true);
    unmount();
  });
});

/** The interface follows the restored language right away. */
function t(hook: { result: { current: ReturnType<typeof useApp> } }): string {
  return hook.result.current.t.nav.today;
}
