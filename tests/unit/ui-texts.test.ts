import { describe, expect, it } from 'vitest';
import { UI_EXCEPTIONS, validateUiTexts } from '../../src/content/validate-ui.ts';
import { de } from '../../src/i18n/de.ts';
import { en } from '../../src/i18n/en.ts';
import { screensDe } from '../../src/i18n/screens.de.ts';
import { screensEn } from '../../src/i18n/screens.en.ts';
import { discoverDe } from '../../src/i18n/discover.de.ts';
import { discoverEn } from '../../src/i18n/discover.en.ts';
import { moonDe } from '../../src/i18n/moon.de.ts';
import { moonEn } from '../../src/i18n/moon.en.ts';

describe('content gate for interface texts (audit F-14)', () => {
  it('passes for all interface texts in both languages', () => {
    const report = validateUiTexts({ de, en, screensDe, screensEn, discoverDe, discoverEn, moonDe, moonEn });
    expect(report.errors).toEqual([]);
    expect(report.strings).toBeGreaterThan(1000);
  });

  it('finds pressure, promises and placeholders in nested strings', () => {
    const report = validateUiTexts({ x: { a: 'Beeil dich', b: { c: 'You will find love' }, d: ['TODO later'], e: 'Tag {n} der Reise' } }, []);
    expect(report.errors).toHaveLength(3);
    expect(report.errors.join('\n')).toMatch(/x\.a:/);
    expect(report.errors.join('\n')).toMatch(/x\.b\.c:/);
    expect(report.errors.join('\n')).toMatch(/x\.d\.0:/);
  });

  it('allows an exception only for its own string and reports one that is no longer needed', () => {
    const exceptions = [{ path: 'x.a', pattern: '\\bsoon\\b', why: 'test' }];
    expect(validateUiTexts({ x: { a: 'as soon as you like' } }, exceptions).errors).toEqual([]);
    expect(validateUiTexts({ x: { b: 'as soon as you like' } }, exceptions).errors).toHaveLength(2);
    expect(UI_EXCEPTIONS.every((e) => e.why.length > 0)).toBe(true);
  });
});
