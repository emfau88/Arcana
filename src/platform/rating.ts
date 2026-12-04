/**
 * Rating through Google Play (0.9.3): the rating dialog of Google Play inside the app, and the
 * store entry for "Rate ARCANA" in the settings. Both exist only in the Android app installed from
 * Google Play (`RatingPlugin.java`); in the browser and in any other build nothing is shown and
 * nothing is asked. The app sends nothing itself: the dialog belongs to the Play Store app.
 */
import { registerPlugin } from '@capacitor/core';
import { isNative, platformName } from './native.ts';

export interface RatingBridge {
  /** `store`: the app was installed from Google Play. */
  state(): Promise<{ store: boolean }>;
  /** Asks Google Play for its rating dialog. Resolves when Play is done, shown or not. */
  request(): Promise<void>;
  /** Opens the app's entry in the Play Store app. */
  openStore(): Promise<void>;
}

// `VITE_SHOP=test` (E2E, screenshots) also shows the settings row; nothing is opened there.
const TEST_STORE = import.meta.env.VITE_SHOP === 'test';

let bridge: RatingBridge | null = null;
const plugin = (): RatingBridge => (bridge ??= registerPlugin<RatingBridge>('Rating'));

let known: Promise<boolean> | null = null;

/** True where a rating can be given: the Android app from Google Play. Asked once per start. */
export function ratingAvailable(): Promise<boolean> {
  if (TEST_STORE) return Promise.resolve(true);
  if (!isNative() || platformName() !== 'android') return Promise.resolve(false);
  return (known ??= plugin()
    .state()
    .then(
      (s) => s?.store === true,
      () => false,
    ));
}

/** Never throws: a request that fails is simply not shown. */
export function requestRating(): Promise<void> {
  if (TEST_STORE || !isNative()) return Promise.resolve();
  return plugin()
    .request()
    .catch(() => undefined);
}

export function openStorePage(): Promise<void> {
  if (TEST_STORE || !isNative()) return Promise.resolve();
  return plugin()
    .openStore()
    .catch(() => undefined);
}
