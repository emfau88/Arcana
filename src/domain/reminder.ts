/**
 * Daily reminder (V07.2, PRODUCT_SYSTEMS K, E13/D-76): a local notification at a time the person
 * chooses, only in the Android app (no service, no account). Pure rules here; the platform part is
 * `platform/reminder.ts`.
 *
 * - Offered once on "Heute" from journey day 3, after the card, when no other hint speaks. It notes
 *   itself as seen when it shows and stays for that day; yes or no is stored as the setting. On a
 *   later day it never comes again, answered or not (no repeated asking); the settings keep it.
 * - Planned as single, inexact notifications for the next 14 days (no exact alarms, audit F-04).
 *   Every start of the app plans the window again. If the card of today is already drawn, today's
 *   notification is left out. After 14 days without opening the app the reminders end by themselves:
 *   a quiet invitation, never a stream of messages.
 */
import { dateFromKey, localDateKey } from './clock.ts';
import type { ReminderSetting, SeenFlag } from './types.ts';

/**
 * Journey day from which the reminder is offered (PRODUCT_SYSTEMS K: "ab Reisetag 3"). It yields to
 * the milestone of the day (A6), so in this build it first comes on day 8, the first quiet day.
 */
export const REMINDER_OFFER_DAY = 3;
/** Seen flag of the offer: set when it shows, so it never comes again on a later day. */
export const REMINDER_OFFER_KEY = 'offer:reminder';
/** Proposed time in the offer; the person can change it there and in the settings. */
export const DEFAULT_REMINDER_TIME = '09:00';
/** Days planned ahead; renewed on every start of the app. */
export const REMINDER_WINDOW_DAYS = 14;

const TIME = /^([01]\d|2[0-3]):([0-5]\d)$/;

/** A valid "HH:MM" (24 h). */
export function isReminderTime(value: unknown): value is string {
  return typeof value === 'string' && TIME.test(value);
}

export interface OfferInput {
  /** The app runs where a reminder is possible (Android app). */
  supported: boolean;
  /** Today's card is turned over. */
  revealed: boolean;
  journeyDay: number;
  reminder: ReminderSetting | undefined;
  seen: readonly SeenFlag[];
  /** Local calendar day: an offer seen today stays until it is answered or the day ends. */
  todayKey: string;
  /** Another hint speaks on "Heute" today (milestone, backup): at most one per day (A6). */
  otherHint: boolean;
}

/** Whether "Heute" offers the reminder now. */
export function reminderOfferDue(i: OfferInput): boolean {
  if (!i.supported || !i.revealed || i.otherHint || i.journeyDay < REMINDER_OFFER_DAY || i.reminder !== undefined) return false;
  const flag = i.seen.find((s) => s.key === REMINDER_OFFER_KEY);
  return !flag || localDateKey(new Date(flag.seenAt)) === i.todayKey;
}

export interface ScheduleInput {
  time: string;
  /** Local calendar day of "now". */
  todayKey: string;
  now: Date;
  /** The card of today is drawn: today's reminder would say nothing new. */
  drawnToday: boolean;
  days?: number;
}

/**
 * The moments of the next reminders in local time: one per calendar day at `time`, starting today
 * unless the card is drawn or the time has passed. Built from local date parts, so a day with a
 * clock change keeps its wall-clock time (09:00 stays 09:00).
 */
export function reminderMoments({ time, todayKey, now, drawnToday, days = REMINDER_WINDOW_DAYS }: ScheduleInput): Date[] {
  if (!isReminderTime(time)) return [];
  const [h, m] = time.split(':').map(Number) as [number, number];
  const out: Date[] = [];
  const base = dateFromKey(todayKey);
  for (let i = 0; out.length < days && i <= days; i++) {
    const at = new Date(base.getFullYear(), base.getMonth(), base.getDate() + i, h, m, 0, 0);
    if (i === 0 && (drawnToday || at.getTime() <= now.getTime())) continue;
    out.push(at);
  }
  return out.slice(0, days);
}

/** Local day key of a planned moment (tests and the platform log). */
export const momentKey = (d: Date) => localDateKey(d);
