/**
 * Hands a backup file to the person (V07.3, IA §5.7, E19). Android: the system "save as" dialog
 * (Storage Access Framework, a small plugin of this app in MainActivity), so the person picks the
 * place themselves and the app needs no storage permission. Browser: a plain download. Nothing is
 * sent anywhere; the file only goes where the person puts it.
 */
import { registerPlugin } from '@capacitor/core';
import { isNative } from './native.ts';

interface BackupFilePlugin {
  save(options: { name: string; text: string }): Promise<{ saved: boolean }>;
}

const BackupFile = registerPlugin<BackupFilePlugin>('BackupFile');

export type SaveOutcome = 'saved' | 'downloaded' | 'cancelled';

export async function saveBackupFile(name: string, text: string): Promise<SaveOutcome> {
  if (isNative()) return (await BackupFile.save({ name, text })).saved ? 'saved' : 'cancelled';
  const url = URL.createObjectURL(new Blob([text], { type: 'application/json' }));
  try {
    const a = document.createElement('a');
    a.href = url;
    a.download = name;
    document.body.appendChild(a);
    a.click();
    a.remove();
  } finally {
    setTimeout(() => URL.revokeObjectURL(url), 10_000);
  }
  return 'downloaded';
}
