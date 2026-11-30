// Lists the hedged sentences of a content module, German and English side by side (0.8.1, D-94).
// Usage: node --experimental-strip-types scripts/hedge-report.mjs <module> [--all]
const [, , name = 'chapters', flag] = process.argv;
const { texts: de } = await import(`../src/content/modules/${name}.de.ts`);
const { texts: en } = await import(`../src/content/modules/${name}.en.ts`);

const HEDGE_DE = /\b(vielleicht|kann|kannst|können|könnte|könntest|könnten|manchmal|mag|womöglich|eventuell|möglicherweise)\b/i;
const HEDGE_EN = /\b(perhaps|maybe|may|might|can|could|sometimes|possibly)\b/i;
const split = (text) => text.split(/(?<=[.?!])\s+|\n+/).filter(Boolean);

let count = 0;
for (const key of Object.keys(de)) {
  const a = split(de[key]);
  const b = split(en[key] ?? '');
  const rows = a.map((s, i) => [i, s, b[i] ?? '']).filter(([, s, e]) => flag === '--all' || HEDGE_DE.test(s) || HEDGE_EN.test(e));
  if (!rows.length) continue;
  console.log(`\n## ${key}${a.length !== b.length ? `  (DE ${a.length} / EN ${b.length} sentences)` : ''}`);
  for (const [i, s, e] of rows) {
    count++;
    console.log(`${i} DE ${s}\n${i} EN ${e}`);
  }
}
console.log(`\n${count} sentences`);
