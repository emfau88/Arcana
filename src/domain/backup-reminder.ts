/**
 * Backup facts and the reminder (V07.3, IA §5.7). Derived from stored facts only (D-09): the last
 * backup is the newest 'backup.created' event, the journey days since then come from the journey.
 */
import { localDateKey } from './clock.ts';
import { journeyDayKeys, type Facts } from './progress.ts';
import type { ActivityEvent, SeenFlag, Settings } from './types.ts';

/** A hint after every this many journey days without a backup. */
export const BACKUP_HINT_EVERY = 30;

/** The newest backup, or null. */
export function lastBackup(events: readonly ActivityEvent[]): ActivityEvent | null {
  let last: ActivityEvent | null = null;
  for (const e of events) if (e.type === 'backup.created' && (last === null || e.at > last.at)) last = e;
  return last;
}

/** Journey days after the day of the last backup (all journey days without one). */
export function journeyDaysSinceBackup(facts: Facts): number {
  const last = lastBackup(facts.events ?? []);
  const keys = journeyDayKeys(facts);
  return last ? keys.filter((k) => k > last.dateKey).length : keys.length;
}

export interface BackupHintInput {
  facts: Facts;
  settings: Pick<Settings, 'backupReminder'>;
  seen: readonly SeenFlag[];
  /** A milestone of the day speaks on "Heute" (with its worlds): at most one hint per day (A6). */
  otherHint: boolean;
  todayKey: string;
}

/**
 * The key of the backup hint to show today, or null. At most one hint per 30 journey days without
 * a backup: the key names the backup and the block of 30 days. "Heute" marks it as seen when it
 * shows; it stays for the rest of that day and then away until the next block. Off when the person
 * switched the reminder off.
 */
export function backupHintKey({ facts, settings, seen, otherHint, todayKey }: BackupHintInput): string | null {
  if (settings.backupReminder === false || otherHint) return null;
  const block = Math.floor(journeyDaysSinceBackup(facts) / BACKUP_HINT_EVERY);
  if (block < 1) return null;
  const key = `backup-hint:${lastBackup(facts.events ?? [])?.id ?? 'none'}:${block}`;
  const flag = seen.find((s) => s.key === key);
  return flag === undefined || localDateKey(new Date(flag.seenAt)) === todayKey ? key : null;
}
