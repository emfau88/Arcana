/**
 * Touch feedback (0.8.1, D-95): a short pulse at the moments of the app, never for navigation.
 * Only in the Android app; in the browser every call does nothing. The plugin is loaded on first
 * use, so it costs nothing at start. The switch lives under Ich › Einstellungen (missing = on).
 */
import { isNative, platformName } from './native.ts';

/** light: a card is laid · medium: a card turns · success: reveal, milestone, purchase. */
export type Pulse = 'light' | 'medium' | 'success';

export const hapticsSupported = (): boolean => isNative() && platformName() === 'android';

let enabled = true;
/** Mirrors the person's setting; called by `useHapticsSetting` whenever it changes. */
export function setHapticsEnabled(on: boolean): void {
  enabled = on;
}

export function pulse(kind: Pulse = 'light'): void {
  if (!enabled || !hapticsSupported()) return;
  void import('@capacitor/haptics')
    .then(({ Haptics, ImpactStyle, NotificationType }) =>
      kind === 'success' ? Haptics.notification({ type: NotificationType.Success }) : Haptics.impact({ style: kind === 'medium' ? ImpactStyle.Medium : ImpactStyle.Light }),
    )
    // Feedback is an extra: a device without a vibration motor must not disturb anything.
    .catch(() => undefined);
}

/** One light pulse per card as it lands. Returns a function that cancels the pulses still to come. */
export function pulseSeries(count: number, firstMs: number, stepMs: number): () => void {
  if (!enabled || !hapticsSupported()) return () => undefined;
  const timers = Array.from({ length: count }, (_, i) => window.setTimeout(() => pulse('light'), firstMs + i * stepMs));
  return () => timers.forEach((id) => window.clearTimeout(id));
}
