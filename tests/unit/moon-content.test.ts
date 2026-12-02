import { describe, expect, it } from 'vitest';
import { CONTENT } from '../../src/content/index.ts';
import { moonKeys } from '../../src/content/modules/moon-keys.ts';
import { texts as de } from '../../src/content/modules/moon.de.ts';
import { texts as en } from '../../src/content/modules/moon.en.ts';
import { MODULE_RULES, validateModule } from '../../src/content/modules/validate.ts';
import { MOON_PHASES } from '../../src/domain/moon.ts';
import { MOON_RITUALS, RITUAL_FAMILIES, ritualFamily, ritualOfDay, visibleRituals } from '../../src/domain/moon-rituals.ts';

/* 0.9.0 Bulk 2: the content module `moon` and the ritual structure (PRODUCT_SYSTEMS I, CONTENT_MASTERPLAN §3, §7). */

const gate = (table: Record<string, string>, locale: 'de' | 'en' = 'de') =>
  validateModule('moon', MODULE_RULES.moon, CONTENT, locale === 'de' ? { de: table, en } : { de, en: table }).errors;

describe('moon module', () => {
  it('has 8 phases × 5, 2 explanations, 2 flows and 12 rituals × 3: 87 keys per language', () => {
    expect(moonKeys()).toHaveLength(87);
    expect(Object.keys(de).sort()).toEqual([...moonKeys()].sort());
    expect(Object.keys(en).sort()).toEqual([...moonKeys()].sort());
  });

  it('passes the content gate in both languages without warnings', () => {
    const report = validateModule('moon', MODULE_RULES.moon, CONTENT, { de, en });
    expect(report.errors).toEqual([]);
    expect(report.warnings).toEqual([]);
  });

  it('rejects an empty module with clear errors', () => {
    const report = validateModule('moon', MODULE_RULES.moon, CONTENT, { de: {}, en: {} });
    expect(report.errors).toContain('moon/de: missing phase.new.meaning');
    expect(report.errors).toContain('moon/en: missing ritual.still-water.body');
  });

  it('marks every meaning as tradition and rejects one that does not', () => {
    for (const p of MOON_PHASES) {
      expect(de[`phase.${p}.meaning`]).toMatch(/traditionell|Überlieferung|Traditionen|gilt/);
      expect(en[`phase.${p}.meaning`]).toMatch(/traditionally|tradition|is seen as/i);
    }
    const errors = gate({ ...de, 'phase.full.meaning': 'Der volle Mond ist ein Höhepunkt. Alles liegt im Licht. Das Gelungene wie das Unfertige zeigt sich. Eine Nacht zum Innehalten und Danken für alles, was in diesem Zyklus gewachsen ist.' });
    expect(errors.some((e) => e.includes('phase.full.meaning: does not name the tradition'))).toBe(true);
  });

  it('forbids effects of the moon, healing, cleansing energy and promises (§7 moon)', () => {
    const cases: [string, 'de' | 'en'][] = [
      ['Traditionell gilt: Der Mond bewirkt eine neue Kraft in dir. Das ist alles. Mehr braucht es nicht. Wirklich nicht.', 'de'],
      ['Traditionell heilt der Vollmond alte Wunden. Das ist alles. Mehr braucht es nicht. Wirklich nicht.', 'de'],
      ['Traditionell reinigt diese Nacht deine Energie. Das ist alles. Mehr braucht es nicht. Wirklich nicht.', 'de'],
      ['Traditionally, moon energy fills the room tonight. That is all. Nothing more is needed. Truly not.', 'en'],
      ['Traditionally, this night heals what hurts. That is all. Nothing more is needed. Truly not.', 'en'],
      ['Traditionally, you will meet someone new. That is all. Nothing more is needed. Truly not.', 'en'],
    ];
    for (const [t, locale] of cases) {
      const table = locale === 'de' ? { ...de, 'phase.full.meaning': t } : { ...en, 'phase.full.meaning': t };
      expect(gate(table, locale).some((e) => e.includes('forbidden phrasing')), t).toBe(true);
    }
  });

  it('keeps rituals free of candles, fire, incense and crystals', () => {
    const errors = gate({ ...de, 'ritual.still-water.body': 'Zünde eine Kerze an und schau hinein. Atme dreimal ruhig. Lösch sie danach.' });
    expect(errors.some((e) => e.includes('ritual.still-water.body: forbidden phrasing'))).toBe(true);
  });

  it('names only paper, pen, water, a window or the breath as what a ritual needs', () => {
    const allowedDe = new Set(['ein', 'Glas', 'Wasser', 'Fenster', 'dein', 'Atem', 'Papier', 'und', 'Stift', 'fließendes']);
    const allowedEn = new Set(['a', 'glass', 'of', 'water', 'window', 'your', 'breath', 'paper', 'and', 'pen', 'running']);
    for (const r of MOON_RITUALS) {
      for (const w of de[`ritual.${r.id}.needs`]!.split(/[\s,]+/)) expect(allowedDe, `${r.id}: ${w}`).toContain(w);
      for (const w of en[`ritual.${r.id}.needs`]!.split(/[\s,]+/)) expect(allowedEn, `${r.id}: ${w}`).toContain(w);
    }
  });

  it('asks the intention flow for the full moon date, in both languages', () => {
    expect(de['flow.intention.close']).toContain('{date}');
    expect(en['flow.intention.close']).toContain('{date}');
  });
});

describe('moon rituals', () => {
  it('has twelve rituals: four per family, two free and two Premium each', () => {
    expect(MOON_RITUALS).toHaveLength(12);
    expect(new Set(MOON_RITUALS.map((r) => r.id)).size).toBe(12);
    for (const f of RITUAL_FAMILIES) {
      const family = MOON_RITUALS.filter((r) => r.family === f);
      expect(family).toHaveLength(4);
      expect(family.filter((r) => !r.premium)).toHaveLength(2);
    }
    expect(visibleRituals(false)).toHaveLength(6);
    expect(visibleRituals(true)).toHaveLength(12);
  });

  it('gives every phase a family: the dark moon rests, the waxing moon grows, the full and waning moon let go', () => {
    expect(MOON_PHASES.map(ritualFamily)).toEqual(['rest', 'grow', 'grow', 'grow', 'release', 'release', 'release', 'rest']);
  });

  it('shows one ritual per day, the same all day, never a Premium one without Premium', () => {
    for (const p of MOON_PHASES) {
      for (let d = 1; d <= 28; d++) {
        const key = `2026-12-${String(d).padStart(2, '0')}`;
        const free = ritualOfDay(p, key, false);
        expect(free.premium).toBe(false);
        expect(free.family).toBe(ritualFamily(p));
        expect(ritualOfDay(p, key, false)).toBe(free);
      }
    }
    const seen = new Set(Array.from({ length: 28 }, (_, i) => ritualOfDay('full', `2026-12-${String(i + 1).padStart(2, '0')}`, true).id));
    expect(seen.size).toBe(4);
  });
});
