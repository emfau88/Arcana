import { describe, expect, it } from 'vitest';
import { BACKUP_HINT_EVERY, backupHintKey, journeyDaysSinceBackup, lastBackup } from '../../src/domain/backup-reminder.ts';
import { journeyDays, type Facts } from '../../src/domain/progress.ts';
import type { ActivityEvent, JournalEntry } from '../../src/domain/types.ts';

/** `n` journey days from 1 March 2026 on, as free journal entries (the cheapest counting fact). */
function days(n: number, from = 0): JournalEntry[] {
  return Array.from({ length: n }, (_, i) => {
    const d = new Date(2026, 2, 1 + from + i, 12);
    const dateKey = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
    return { id: `j${from + i}`, kind: 'free', dateKey, text: 'x', refs: {}, createdAt: `${dateKey}T12:00:00.000Z`, updatedAt: `${dateKey}T12:00:00.000Z` };
  });
}
const backup = (id: string, dateKey: string): ActivityEvent => ({ id, type: 'backup.created', dateKey, at: `${dateKey}T10:00:00.000Z`, refs: {} });
const facts = (journal: JournalEntry[], events: ActivityEvent[] = []): Facts => ({ dailies: [], readings: [], journal, events });
const base = { settings: {}, seen: [], otherHint: false, todayKey: '2026-06-01' };

describe('backup reminder (V07.3, IA §5.7)', () => {
  it('takes the newest backup and counts the journey days after its day; a backup is no journey day', () => {
    const events = [backup('b1', '2026-03-05'), backup('b2', '2026-03-10'), backup('b0', '2026-03-02')];
    expect(lastBackup(events)?.id).toBe('b2');
    expect(lastBackup([])).toBeNull();
    const f = facts(days(20), events);
    expect(journeyDays(f)).toBe(20);
    expect(journeyDaysSinceBackup(f)).toBe(10); // 11 to 20 March
    expect(journeyDaysSinceBackup(facts(days(20)))).toBe(20);
  });

  it('speaks after every 30 journey days without a backup, never before', () => {
    expect(backupHintKey({ ...base, facts: facts(days(BACKUP_HINT_EVERY - 1)) })).toBeNull();
    expect(backupHintKey({ ...base, facts: facts(days(30)) })).toBe('backup-hint:none:1');
    expect(backupHintKey({ ...base, facts: facts(days(61)) })).toBe('backup-hint:none:2');
    const after = facts(days(45), [backup('b1', '2026-03-10')]);
    expect(backupHintKey({ ...base, facts: after })).toBe('backup-hint:b1:1');
  });

  it('shows once per block: on the day it was first shown, then not again until the next 30 days', () => {
    const f = facts(days(30));
    const key = 'backup-hint:none:1';
    expect(backupHintKey({ ...base, facts: f, seen: [{ key, seenAt: new Date(2026, 5, 1, 9).toISOString() }] })).toBe(key);
    expect(backupHintKey({ ...base, facts: f, seen: [{ key, seenAt: new Date(2026, 4, 31, 9).toISOString() }] })).toBeNull();
    expect(backupHintKey({ ...base, facts: facts(days(60)), seen: [{ key, seenAt: new Date(2026, 4, 1).toISOString() }] })).toBe('backup-hint:none:2');
  });

  it('stays quiet when switched off or when another hint speaks today (at most one per day, A6)', () => {
    const f = facts(days(30));
    expect(backupHintKey({ ...base, facts: f, settings: { backupReminder: false } })).toBeNull();
    expect(backupHintKey({ ...base, facts: f, settings: { backupReminder: true } })).toBe('backup-hint:none:1');
    expect(backupHintKey({ ...base, facts: f, otherHint: true })).toBeNull();
  });
});
