// Writes the four sounds of the app as WAV files, for listening outside the app (0.8.1, D-96).
// Usage: node --experimental-strip-types scripts/sound-samples.mjs <outDir>
// The samples come from the same code the app plays (src/platform/sound-synth.ts): 16-bit mono.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { renderSound, SOUND_RATE } from '../src/platform/sound-synth.ts';

const outDir = process.argv[2] ?? 'art/sound-samples';
mkdirSync(outDir, { recursive: true });

const FILES = { turn: '1-karte-umdrehen', reveal: '2-enthuellung', lay: '3-karte-hinlegen', milestone: '4-meilenstein' };

for (const [id, name] of Object.entries(FILES)) {
  const samples = renderSound(id);
  const data = Buffer.alloc(samples.length * 2);
  samples.forEach((v, i) => data.writeInt16LE(Math.round(Math.max(-1, Math.min(1, v)) * 32767), i * 2));
  const head = Buffer.alloc(44);
  head.write('RIFF', 0);
  head.writeUInt32LE(36 + data.length, 4);
  head.write('WAVEfmt ', 8);
  head.writeUInt32LE(16, 16);
  head.writeUInt16LE(1, 20);
  head.writeUInt16LE(1, 22);
  head.writeUInt32LE(SOUND_RATE, 24);
  head.writeUInt32LE(SOUND_RATE * 2, 28);
  head.writeUInt16LE(2, 32);
  head.writeUInt16LE(16, 34);
  head.write('data', 36);
  head.writeUInt32LE(data.length, 40);
  const file = join(outDir, `${name}.wav`);
  writeFileSync(file, Buffer.concat([head, data]));
  console.log(`${file}  ${(samples.length / SOUND_RATE).toFixed(2)} s`);
}
