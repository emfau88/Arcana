/**
 * Backup file for the backup page (V07.3, IA §5.7). The app layer between the screen and storage
 * (D-48: screens never read storage): it builds the file from a fresh read of the database and
 * checks a picked file before anything changes. Loads with the backup page, not with the start.
 */
import type { ContentPack } from '../content/schema.ts';
import type { Locale } from '../domain/types.ts';
import {
  backupFileName,
  createBackup,
  MAX_BACKUP_BYTES,
  parseBackup,
  restoreCatalog,
  serializeBackup,
  type BackupProblem,
  type ParsedBackup,
} from '../platform/storage/backup.ts';
import type { AppActions } from './store.tsx';
import { APP_VERSION } from './version.ts';

export type { BackupProblem };
/** A checked file: ready to restore, or why not. Nothing has changed in either case. */
export type CheckedBackup = ParsedBackup | { ok: false; problem: 'unreadable' };

/** A file ready to hand over; keep() stores the fact of the backup once it was handed over. */
export interface PreparedBackup {
  fileName: string;
  text: string;
  keep(): Promise<void>;
}

/**
 * Builds the file from a fresh read of the database. The fact of this backup ('backup.created')
 * goes into the file it describes, so a restored device knows when its data was backed up.
 */
export async function prepareBackup(actions: Pick<AppActions, 'loadSnapshot' | 'newBackupEvent' | 'recordBackup'>, includePersonal: boolean): Promise<PreparedBackup> {
  const snapshot = await actions.loadSnapshot();
  const event = actions.newBackupEvent();
  const file = createBackup({ ...snapshot, events: [...snapshot.events, event] }, { appVersion: APP_VERSION, createdAt: event.at, includePersonal });
  return { fileName: backupFileName(event.dateKey), text: serializeBackup(file), keep: () => actions.recordBackup(event) };
}

/** Checks a picked file: size first (before reading it), then frame, version and every record (F-01). */
export async function checkBackupFile(file: Blob, pack: ContentPack, locale: Locale): Promise<CheckedBackup> {
  if (file.size > MAX_BACKUP_BYTES) return { ok: false, problem: 'too-large' };
  let text: string;
  try {
    text = await file.text();
  } catch {
    return { ok: false, problem: 'unreadable' };
  }
  return parseBackup(text, { catalog: restoreCatalog(pack), locale });
}
