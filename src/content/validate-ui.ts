/**
 * Content gate for the interface texts (audit F-14, D-76): the strings in src/i18n follow the same
 * rules as the content modules (CONTENT_MASTERPLAN §7): no promise, diagnosis or claim about
 * others, no pressure, no future, no message from angels, no power of a symbol, no placeholder.
 * Pure; used by `npm run validate:content` and the unit tests.
 */
import { FORBIDDEN_ALL, FORBIDDEN_ANGEL, FORBIDDEN_FUTURE, FORBIDDEN_PRESSURE, FORBIDDEN_SYMBOL } from './modules/validate.ts';

/** Placeholder words. Not `{n}`: interface texts are templates and use placeholders on purpose. */
const PLACEHOLDER_WORDS = /\b(TODO|TBD|lorem|ipsum|xxx)\b/i;

export const UI_FORBIDDEN: readonly RegExp[] = [...FORBIDDEN_ALL, ...FORBIDDEN_PRESSURE, ...FORBIDDEN_FUTURE, ...FORBIDDEN_ANGEL, ...FORBIDDEN_SYMBOL, PLACEHOLDER_WORDS];

export interface UiException {
  /** Path of the string, e.g. 'de.welcome.symbolic'. */
  path: string;
  /** Source of the forbidden pattern that matches there, e.g. '\\bZukunft\\b'. */
  pattern: string;
  /** Why the text says what the rule forbids elsewhere. */
  why: string;
}

/**
 * Hits that are no breach. Each one names the string and the pattern, so a new hit elsewhere still
 * fails. An exception that no longer matches is an error too, so the list cannot go stale.
 */
export const UI_EXCEPTIONS: readonly UiException[] = [
  { path: 'de.welcome.symbolic', pattern: '\\bZukunft\\b', why: 'Says that the readings predict nothing (Leitplanke L1).' },
  { path: 'en.welcome.symbolic', pattern: '\\bfuture\\b', why: 'Says that the readings predict nothing (Leitplanke L1).' },
  { path: 'screensEn.why.noAnswers', pattern: '\\bsoon\\b', why: '"as soon as" is a condition, not a promise.' },
];

function* leaves(value: unknown, path: string): Generator<[string, string]> {
  if (typeof value === 'string') {
    yield [path, value];
    return;
  }
  if (value && typeof value === 'object') for (const [k, v] of Object.entries(value)) yield* leaves(v, path ? `${path}.${k}` : k);
}

export interface UiReport {
  /** Number of strings checked. */
  strings: number;
  errors: string[];
}

/** Checks every string of the given message sets, keyed by name ('de', 'screensEn' …). */
export function validateUiTexts(sets: Readonly<Record<string, unknown>>, exceptions: readonly UiException[] = UI_EXCEPTIONS): UiReport {
  const errors: string[] = [];
  const used = new Set<UiException>();
  let strings = 0;
  for (const [name, set] of Object.entries(sets)) {
    for (const [path, text] of leaves(set, name)) {
      strings++;
      for (const re of UI_FORBIDDEN) {
        if (!re.test(text)) continue;
        const ok = exceptions.find((e) => e.path === path && e.pattern === re.source);
        if (ok) used.add(ok);
        else errors.push(`ui ${path}: forbidden ${re} in "${text.slice(0, 80)}"`);
      }
    }
  }
  for (const e of exceptions) if (!used.has(e)) errors.push(`ui exception no longer needed: ${e.path} ${e.pattern}`);
  return { strings, errors };
}
