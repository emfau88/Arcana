/**
 * The moments of the app, felt and heard (0.8.1, D-95, D-96): one call gives the pulse (Android app)
 * and the sound. Never used for navigation, buttons or lists. Each has its own switch under
 * Ich › Einstellungen; a missing setting means on.
 */
import { pulse, type Pulse } from './haptics.ts';
import { phoneIsSilent } from './ringer.ts';
import type { SoundId } from './sound-synth.ts';

/** lay: a card is laid · turn: a card turns · reveal: the archetype · milestone: milestone and purchase. */
export type Moment = SoundId;

const PULSE: Record<Moment, Pulse> = { lay: 'light', turn: 'medium', reveal: 'success', milestone: 'success' };

let sounds = true;
/** Mirrors the person's setting; called by `useFeedbackSettings` whenever it changes. */
export function setSoundsEnabled(on: boolean): void {
  sounds = on;
}

function sound(id: SoundId, rate?: number): void {
  if (!sounds || typeof window === 'undefined') return;
  // A phone on silent or vibrate stays silent (D-97). The synthesis and Web Audio stay out of the start bundle.
  void phoneIsSilent()
    .then((silent) => (silent ? undefined : import('./sound.ts').then((m) => m.playSound(id, rate))))
    .catch(() => undefined);
}

export function moment(kind: Moment): void {
  pulse(PULSE[kind]);
  sound(kind);
}

/** One "lay" per card as it lands, each a touch different in pitch. Returns a function that cancels the rest. */
export function laySeries(count: number, firstMs: number, stepMs: number): () => void {
  const timers = Array.from({ length: count }, (_, i) =>
    window.setTimeout(() => {
      pulse('light');
      sound('lay', 0.96 + ((i * 5) % 4) * 0.035);
    }, firstMs + i * stepMs),
  );
  return () => timers.forEach((id) => window.clearTimeout(id));
}
