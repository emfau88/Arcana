/**
 * Is the phone set to silent or vibrate? (0.8.1, D-97.) Android app: a small plugin of this app
 * (RingerPlugin in MainActivity) reads the ringer mode. Everywhere else, and whenever the question
 * fails, the answer is "not silent": a browser has no ringer switch.
 */
import { registerPlugin } from '@capacitor/core';
import { isNative, platformName } from './native.ts';

interface RingerPlugin {
  state(): Promise<{ silent: boolean }>;
}

const Ringer = registerPlugin<RingerPlugin>('Ringer');

/** The answer is kept for a moment, so a row of cards asks once, not once per card. */
const KEEP_MS = 1500;
let last: { at: number; answer: Promise<boolean> } | null = null;

export function phoneIsSilent(): Promise<boolean> {
  if (!isNative() || platformName() !== 'android') return Promise.resolve(false);
  const now = Date.now();
  if (last && now - last.at < KEEP_MS) return last.answer;
  const answer = Ringer.state().then(
    (r) => r.silent === true,
    () => false,
  );
  last = { at: now, answer };
  return answer;
}
