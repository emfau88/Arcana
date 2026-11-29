// @vitest-environment jsdom
import 'fake-indexeddb/auto';
import { IDBFactory } from 'fake-indexeddb';
import { act, cleanup, fireEvent, render, renderHook, screen, waitFor } from '@testing-library/react';
import type { ReactNode } from 'react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { AppProvider, useApp } from '../../src/app/store.tsx';
import { useReminderSync } from '../../src/app/useReminderSync.ts';
import { localDateKey } from '../../src/domain/clock.ts';
import { BUILD_FEATURES, hintForToday } from '../../src/domain/hints.ts';
import { seededRng } from '../../src/domain/random.ts';
import {
  DEFAULT_REMINDER_TIME,
  isReminderTime,
  REMINDER_OFFER_DAY,
  REMINDER_OFFER_KEY,
  REMINDER_WINDOW_DAYS,
  reminderMoments,
  reminderOfferDue,
  type OfferInput,
} from '../../src/domain/reminder.ts';
import { ReminderOffer } from '../../src/features/today/ReminderOffer.tsx';
import { DailyReminder } from '../../src/features/profile/DailyReminder.tsx';
import { screensDe } from '../../src/i18n/screens.de.ts';
import { screensEn } from '../../src/i18n/screens.en.ts';
import { normalizeSettings } from '../../src/platform/storage/validate.ts';
import { IndexedDbRepository } from '../../src/platform/storage/indexeddb.ts';
import { ToastProvider } from '../../src/ui/feedback.tsx';

/*
 * V07.2 daily reminder (PRODUCT_SYSTEMS K, E13): the pure rules (offer, moments), the setting in
 * storage and backup, and the parts that talk to Android, with the plugin replaced by a fake:
 * the offer is answered once, switching off cancels the planned reminders at once.
 */

const plugin = vi.hoisted(() => ({
  permission: 'prompt' as 'granted' | 'denied' | 'prompt',
  grant: true,
  plans: [] as Date[][],
}));

vi.mock('../../src/platform/native.ts', async (original) => ({
  ...(await original<typeof import('../../src/platform/native.ts')>()),
  reminderSupported: () => true,
}));

vi.mock('../../src/platform/reminder.ts', () => ({
  reminderPermission: () => Promise.resolve(plugin.permission),
  requestReminderPermission: () => {
    plugin.permission = plugin.grant ? 'granted' : 'denied';
    return Promise.resolve(plugin.grant);
  },
  planReminders: (moments: Date[]) => {
    plugin.plans.push([...moments]);
    return Promise.resolve(plugin.permission === 'granted' ? moments.length : 0);
  },
}));

const ORIGINAL_TZ = process.env.TZ;
beforeEach(() => {
  plugin.permission = 'prompt';
  plugin.grant = true;
  plugin.plans = [];
});
afterEach(() => {
  cleanup();
  if (ORIGINAL_TZ === undefined) delete process.env.TZ;
  else process.env.TZ = ORIGINAL_TZ;
});

const offer = (over: Partial<OfferInput> = {}): OfferInput => ({
  supported: true,
  revealed: true,
  journeyDay: REMINDER_OFFER_DAY,
  reminder: undefined,
  seen: [],
  todayKey: '2026-11-29',
  otherHint: false,
  ...over,
});

describe('reminder rules (V07.2)', () => {
  it('offers once from journey day 3, after the card, when nothing else speaks, only in the app', () => {
    expect(reminderOfferDue(offer())).toBe(true);
    expect(reminderOfferDue(offer({ journeyDay: REMINDER_OFFER_DAY - 1 }))).toBe(false);
    expect(reminderOfferDue(offer({ revealed: false }))).toBe(false);
    expect(reminderOfferDue(offer({ supported: false }))).toBe(false);
    expect(reminderOfferDue(offer({ otherHint: true }))).toBe(false);
    // Answered (yes or no) is a stored setting: never again.
    expect(reminderOfferDue(offer({ reminder: { on: false, time: '09:00' } }))).toBe(false);
    expect(reminderOfferDue(offer({ reminder: { on: true, time: '07:30' } }))).toBe(false);
  });

  it('in this build the offer first comes on journey day 8: days 2 to 7 carry a milestone (A6)', () => {
    const quiet = (journeyDay: number) => hintForToday({ journeyDay, features: BUILD_FEATURES }) === null;
    const first = Array.from({ length: 40 }, (_, i) => i + 1).find((d) => reminderOfferDue(offer({ journeyDay: d, otherHint: !quiet(d) })));
    expect(first).toBe(8);
  });

  it('a shown offer stays for that day and never comes back on a later day, answered or not', () => {
    const shown = [{ key: REMINDER_OFFER_KEY, seenAt: new Date(2026, 10, 29, 9, 15).toISOString() }];
    expect(reminderOfferDue(offer({ seen: shown }))).toBe(true);
    expect(reminderOfferDue(offer({ seen: shown, todayKey: '2026-11-30', journeyDay: 4 }))).toBe(false);
  });

  it('accepts only a 24-hour clock time', () => {
    for (const ok of ['00:00', '09:00', '23:59', DEFAULT_REMINDER_TIME]) expect(isReminderTime(ok)).toBe(true);
    for (const bad of ['24:00', '9:00', '09:60', '09:00:00', '', null, 900]) expect(isReminderTime(bad)).toBe(false);
  });

  it('plans one reminder a day for 14 days; today only while the card is not drawn and the time is ahead', () => {
    const base = { time: '09:00', todayKey: '2026-11-29' };
    const early = reminderMoments({ ...base, now: new Date(2026, 10, 29, 7, 0), drawnToday: false });
    expect(early).toHaveLength(REMINDER_WINDOW_DAYS);
    expect(localDateKey(early[0]!)).toBe('2026-11-29');
    expect(localDateKey(early.at(-1)!)).toBe('2026-12-12');
    expect(early.every((d) => d.getHours() === 9 && d.getMinutes() === 0)).toBe(true);

    const drawn = reminderMoments({ ...base, now: new Date(2026, 10, 29, 7, 0), drawnToday: true });
    expect(localDateKey(drawn[0]!)).toBe('2026-11-30');
    expect(drawn).toHaveLength(REMINDER_WINDOW_DAYS);
    const late = reminderMoments({ ...base, now: new Date(2026, 10, 29, 9, 0), drawnToday: false });
    expect(localDateKey(late[0]!)).toBe('2026-11-30');
    expect(reminderMoments({ ...base, time: '25:00', now: new Date(), drawnToday: false })).toEqual([]);
  });

  it('keeps the wall-clock time across both clock changes of 2026 (Europe/Berlin)', () => {
    process.env.TZ = 'Europe/Berlin';
    for (const todayKey of ['2026-03-27', '2026-10-23']) {
      const [y, m, d] = todayKey.split('-').map(Number) as [number, number, number];
      const moments = reminderMoments({ time: '09:00', todayKey, now: new Date(y, m - 1, d, 6, 0), drawnToday: false });
      expect(moments.map((x) => `${x.getHours()}:${x.getMinutes()}`)).toEqual(Array(REMINDER_WINDOW_DAYS).fill('9:0'));
      expect(new Set(moments.map(localDateKey)).size).toBe(REMINDER_WINDOW_DAYS);
    }
  });

  it('texts in both languages carry no pressure words', () => {
    for (const r of [screensDe.reminder, screensEn.reminder]) {
      const all = Object.values(r).join(' ');
      expect(all).not.toMatch(/vergiss nicht|verpasst|don[’']t forget|missed|streak|Serie/i);
    }
  });
});

describe('reminder setting in storage (V07.2, additive)', () => {
  const base = { locale: 'de', motion: 'system', onboardingDone: true };
  it('keeps a valid choice and drops a broken one, nothing else changes', () => {
    expect(normalizeSettings({ ...base, reminder: { on: true, time: '07:45' } })).toEqual({ ...base, reminder: { on: true, time: '07:45' } });
    expect(normalizeSettings(base)).toEqual(base);
    for (const broken of [{ on: 'yes', time: '07:45' }, { on: true, time: '7:45' }, { on: true }, 'on', { on: true, time: '07:45', extra: 1 }]) {
      expect(normalizeSettings({ ...base, backupReminder: false, reminder: broken })).toEqual({ ...base, backupReminder: false });
    }
  });
});

/* ------------------------------------------------- With the store and the fake plugin */

async function device(name: string) {
  const repo = new IndexedDbRepository({ factory: new IDBFactory(), name });
  await repo.open();
  await repo.putProfile({ answers: {}, themeId: 'self', archetypeId: 'seeker', profileVersion: 1, updatedAt: '2026-11-26T10:00:00.000Z' });
  await repo.putSettings({ locale: 'de', motion: 'system', onboardingDone: true });
  repo.close();
  const clock = { now: () => new Date(2026, 10, 29, 7, 0, 0) };
  const wrapper = ({ children }: { children: ReactNode }) => (
    <AppProvider repo={repo} clock={clock} rng={seededRng(3)}>
      <ToastProvider>{children}</ToastProvider>
    </AppProvider>
  );
  return { wrapper };
}

describe('reminder in the app (V07.2, plugin faked)', () => {
  it('plans nothing and loads nothing before it is set up; plans 14 days when on, cancels at once when off', async () => {
    const { wrapper } = await device('sync');
    const hook = renderHook(
      () => {
        useReminderSync();
        return useApp();
      },
      { wrapper },
    );
    await waitFor(() => expect(hook.result.current.state.status).toBe('ready'));
    await new Promise((r) => setTimeout(r, 20));
    expect(plugin.plans).toEqual([]);

    plugin.permission = 'granted';
    await act(() => hook.result.current.actions.setReminder({ on: true, time: '20:30' }));
    await waitFor(() => expect(plugin.plans.at(-1)).toHaveLength(REMINDER_WINDOW_DAYS));
    expect(plugin.plans.at(-1)!.every((d) => d.getHours() === 20 && d.getMinutes() === 30)).toBe(true);

    await act(() => hook.result.current.actions.setReminder({ on: false, time: '20:30' }));
    await waitFor(() => expect(plugin.plans.at(-1)).toEqual([]));
    expect(hook.result.current.state.settings.reminder).toEqual({ on: false, time: '20:30' });
    await expect(hook.result.current.actions.setReminder({ on: true, time: '8:00' })).rejects.toThrow();
    hook.unmount();
  });

  it('the offer: "No" stores off without asking Android; it notes itself as seen', async () => {
    const { wrapper } = await device('offer-no');
    const hook = renderHook(() => useApp(), { wrapper });
    await waitFor(() => expect(hook.result.current.state.status).toBe('ready'));
    hook.unmount();
    const probe: { app?: ReturnType<typeof useApp> } = {};
    function Probe() {
      probe.app = useApp();
      return <ReminderOffer />;
    }
    render(<Probe />, { wrapper });
    await waitFor(() => expect(probe.app?.state.seen.some((s) => s.key === REMINDER_OFFER_KEY)).toBe(true));
    fireEvent.click(await screen.findByRole('button', { name: screensDe.reminder.no }));
    await waitFor(() => expect(probe.app?.state.settings.reminder).toEqual({ on: false, time: DEFAULT_REMINDER_TIME }));
    expect(plugin.permission).toBe('prompt');
  });

  it('the offer: "Yes" asks Android; allowed, it is on at the chosen time; refused, it stays off', async () => {
    for (const grant of [true, false]) {
      plugin.permission = 'prompt';
      plugin.grant = grant;
      const { wrapper } = await device(`offer-yes-${grant}`);
      const probe: { app?: ReturnType<typeof useApp> } = {};
      function Probe() {
        probe.app = useApp();
        return probe.app.state.status === 'ready' ? <ReminderOffer /> : null;
      }
      render(<Probe />, { wrapper });
      fireEvent.change(await screen.findByLabelText(screensDe.reminder.time), { target: { value: '07:15' } });
      fireEvent.click(screen.getByRole('button', { name: screensDe.reminder.yes }));
      await waitFor(() => expect(probe.app?.state.settings.reminder).toEqual({ on: grant, time: '07:15' }));
      expect(await screen.findByText(grant ? '07:15' : screensDe.reminder.deniedShort, { exact: false })).toBeTruthy();
      cleanup();
    }
  });

  it('settings: switching on asks Android, a refusal says where to allow it, the time is saved', async () => {
    plugin.grant = false;
    const { wrapper } = await device('settings');
    const probe: { app?: ReturnType<typeof useApp> } = {};
    function Probe() {
      probe.app = useApp();
      return probe.app.state.status === 'ready' ? <DailyReminder /> : null;
    }
    render(<Probe />, { wrapper });
    fireEvent.click(await screen.findByRole('radio', { name: screensDe.reminder.on }));
    expect(await screen.findByText(screensDe.reminder.denied)).toBeTruthy();
    expect(probe.app?.state.settings.reminder).toBeUndefined();

    plugin.grant = true;
    fireEvent.click(screen.getByRole('radio', { name: screensDe.reminder.on }));
    await waitFor(() => expect(probe.app?.state.settings.reminder).toEqual({ on: true, time: DEFAULT_REMINDER_TIME }));
    expect(screen.queryByText(screensDe.reminder.denied)).toBeNull();
    fireEvent.change(screen.getByLabelText(screensDe.reminder.time), { target: { value: '21:05' } });
    await waitFor(() => expect(probe.app?.state.settings.reminder).toEqual({ on: true, time: '21:05' }));
    fireEvent.click(screen.getByRole('radio', { name: screensDe.reminder.off }));
    await waitFor(() => expect(probe.app?.state.settings.reminder).toEqual({ on: false, time: '21:05' }));
  });
});
