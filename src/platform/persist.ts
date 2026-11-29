import { isNative } from './native.ts';

let asked = false;

/**
 * Audit F-20 (0.7.1): asks the browser once per session to keep this app's data when the device
 * runs short of space. Chrome and Edge decide on their own without a prompt; Firefox may ask the
 * person. Not in the Android app, whose data stays until the app is uninstalled. Never throws and
 * never makes the caller wait.
 */
export function askToKeepStorage(): void {
  if (asked || isNative()) return;
  asked = true;
  const storage = typeof navigator === 'undefined' ? undefined : navigator.storage;
  if (!storage?.persist || !storage.persisted) return;
  void storage
    .persisted()
    .then((kept) => (kept ? true : storage.persist()))
    .catch(() => undefined);
}
