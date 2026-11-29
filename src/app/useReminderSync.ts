import { useEffect } from 'react';
import { reminderMoments } from '../domain/reminder.ts';
import { reminderSupported } from '../platform/native.ts';
import { useApp } from './store.tsx';

/**
 * Keeps the planned reminders (V07.2) in line with the choice: on every start, a new day, a drawn
 * card, a new time or language, and at once when switched off. Only in the Android app, and only
 * once the reminder was ever set up: before that the plugin is not even loaded.
 */
export function useReminderSync() {
  const { state, today } = useApp();
  const ready = state.status === 'ready';
  const reminder = state.settings.reminder;
  const setUp = reminder !== undefined;
  const on = reminder?.on === true;
  const time = reminder?.time ?? '';
  const drawnToday = today !== null;
  const { todayKey } = state;
  const locale = state.settings.locale;

  useEffect(() => {
    if (!ready || !setUp || !reminderSupported()) return;
    let stale = false;
    void Promise.all([import('../platform/reminder.ts'), import('../i18n/screens.ts')])
      .then(([platform, screens]) => {
        if (stale) return;
        const r = screens.SCREEN_MESSAGES[locale].reminder;
        const moments = on ? reminderMoments({ time, todayKey, now: new Date(), drawnToday }) : [];
        return platform.planReminders(moments, { title: r.notificationTitle, body: r.notificationBody, channel: r.channel, channelDescription: r.channelDescription });
      })
      .catch(() => undefined);
    return () => {
      stale = true;
    };
  }, [ready, setUp, on, time, todayKey, drawnToday, locale]);
}
