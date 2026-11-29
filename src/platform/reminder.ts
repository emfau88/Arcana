/**
 * Daily reminder on Android (V07.2): local notifications through the Capacitor plugin, no service,
 * no account. Loaded on demand only in the Android app (`reminderSupported`), never in the browser.
 *
 * Every notification is inexact (`isExactNotification: false`): the app does not ask for exact
 * alarms (audit F-04; the permission is removed in the manifest), and the plugin would otherwise
 * open the system screen "Alarms & reminders". Android may shift the moment a little to save power.
 */
import { LocalNotifications } from '@capacitor/local-notifications';
import { REMINDER_WINDOW_DAYS } from '../domain/reminder.ts';

/** Own channel, so the person can tune it in the system settings apart from anything else. */
export const REMINDER_CHANNEL = 'arcana-daily';
/** Small monochrome icon (res/drawable) and its tint. */
const SMALL_ICON = 'ic_stat_arcana';
const ICON_COLOR = '#D9B56E'; // --gold-400
/** Ids of the planned window: one per day, 7001 … 7014. */
export const REMINDER_IDS: readonly number[] = Array.from({ length: REMINDER_WINDOW_DAYS }, (_, i) => 7001 + i);

export type ReminderPermission = 'granted' | 'denied' | 'prompt';

export interface ReminderTexts {
  title: string;
  body: string;
  channel: string;
  channelDescription: string;
}

/** Whether notifications may be shown (Android 13+: the permission; before: the app's switch). */
export async function reminderPermission(): Promise<ReminderPermission> {
  const { display } = await LocalNotifications.checkPermissions();
  return display === 'granted' ? 'granted' : display === 'denied' ? 'denied' : 'prompt';
}

/** Asks once through the system dialog; resolves true when notifications may be shown. */
export async function requestReminderPermission(): Promise<boolean> {
  const { display } = await LocalNotifications.requestPermissions();
  return display === 'granted';
}

// Plans run one after the other, so two quick changes never interleave their cancel and schedule.
let queue: Promise<unknown> = Promise.resolve();

/**
 * Replaces the planned window with `moments` (empty = nothing planned, e.g. switched off).
 * Without permission nothing is planned. Resolves with the number of planned notifications.
 */
export function planReminders(moments: readonly Date[], texts: ReminderTexts): Promise<number> {
  const run = queue.then(async () => {
    await LocalNotifications.cancel({ notifications: REMINDER_IDS.map((id) => ({ id })) });
    if (moments.length === 0 || (await reminderPermission()) !== 'granted') return 0;
    await LocalNotifications.createChannel({ id: REMINDER_CHANNEL, name: texts.channel, description: texts.channelDescription, importance: 3 });
    await LocalNotifications.schedule({
      notifications: moments.slice(0, REMINDER_IDS.length).map((at, i) => ({
        id: REMINDER_IDS[i]!,
        title: texts.title,
        body: texts.body,
        channelId: REMINDER_CHANNEL,
        smallIcon: SMALL_ICON,
        iconColor: ICON_COLOR,
        schedule: { at, allowWhileIdle: true },
        isExactNotification: false,
      })),
    });
    return Math.min(moments.length, REMINDER_IDS.length);
  });
  queue = run.catch(() => undefined);
  return run;
}
