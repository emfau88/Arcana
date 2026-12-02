/**
 * Playback of the four sounds (0.8.1, D-96) through Web Audio. Loaded on first use only; each sound
 * is computed once and kept. The volume follows the media volume of the device. Nothing here may
 * disturb the app: without Web Audio, or when the browser refuses to start it, every call is silent.
 */
import { renderSound, SOUND_RATE, type SoundId } from './sound-synth.ts';

type Ctor = typeof AudioContext;
let context: AudioContext | null | undefined;
const cache = new Map<SoundId, AudioBuffer>();

function audio(): AudioContext | null {
  if (context !== undefined) return context;
  const AC: Ctor | undefined = window.AudioContext ?? (window as unknown as { webkitAudioContext?: Ctor }).webkitAudioContext;
  try {
    context = AC ? new AC() : null;
  } catch {
    context = null;
  }
  return context;
}

/**
 * `rate` shifts the pitch a little, so several cards in a row do not sound stamped. `gain` below 1
 * plays it quieter (the later cards of a spread).
 */
export function playSound(id: SoundId, rate = 1, gain = 1): void {
  const ctx = audio();
  if (!ctx) return;
  try {
    if (ctx.state === 'suspended') void ctx.resume().catch(() => undefined);
    let buf = cache.get(id);
    if (!buf) {
      const samples = renderSound(id);
      buf = ctx.createBuffer(1, samples.length, SOUND_RATE);
      buf.getChannelData(0).set(samples);
      cache.set(id, buf);
    }
    const source = ctx.createBufferSource();
    source.buffer = buf;
    source.playbackRate.value = rate;
    if (gain < 1) {
      const level = ctx.createGain();
      level.gain.value = Math.max(0, gain);
      source.connect(level);
      level.connect(ctx.destination);
    } else source.connect(ctx.destination);
    source.start();
  } catch {
    // A sound is an extra.
  }
}
