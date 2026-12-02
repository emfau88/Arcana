import { useSyncExternalStore } from 'react';

/**
 * Hash routing: works on any static host, under the Vite preview and inside the
 * Capacitor WebView without server rewrites. Tabs replace history; details push.
 */
export type Route =
  | { name: 'welcome' }
  | { name: 'onboarding'; step: number }
  | { name: 'archetype' }
  | { name: 'why' }
  | { name: 'today' }
  | { name: 'oracle' }
  /** The book (V05.3): cover and contents. */
  | { name: 'grimoire' }
  /** Chapters of the book with their own page here; archetypes and journey have theirs since V04. */
  | { name: 'bookChapter'; chapter: BookPage }
  | { name: 'card'; id: string }
  | { name: 'day'; dateKey: string }
  | { name: 'reading'; id: string }
  | { name: 'profile' }
  | { name: 'settings' }
  /** Backup and restore (V07.3), a sub-page of the settings. */
  | { name: 'backup' }
  /** Privacy and licenses (V07.5, F-22), sub-pages of the settings. */
  | { name: 'privacy' }
  | { name: 'licenses' }
  /** Voluntary birth date (V06, G1). */
  | { name: 'birthdate' }
  /** The ARCANA Edition (V08): the page under "Ich" (K9) and the one-time page after the reveal (K2). */
  | { name: 'edition'; first: boolean }
  /** Pairing of two archetypes (C11); `other` '' = the choice. */
  | { name: 'pairing'; other: string }
  /** The Discover tab (V06.1): hub, numbers, angel numbers, symbols. */
  | { name: 'discover' }
  | { name: 'numbers' }
  | { name: 'number'; n: string }
  | { name: 'angels' }
  /** Any input as typed ('1111', '11:11'); the page reads it with `lookupAngel`. */
  | { name: 'angel'; raw: string }
  | { name: 'symbols' }
  | { name: 'symbol'; id: string }
  /** 0.9.0: the moon page with phase and calendar. */
  | { name: 'moon' }
  | { name: 'archetypes' }
  | { name: 'archetypeDetail'; id: string }
  | { name: 'journey' }
  | { name: 'review'; kind: 'week' | 'month'; index: number }
  | { name: 'chapter'; id: string }
  /** A share card: archetype (id '' = the own one), life path number, daily card, angel number, symbol, journey day or Ex Libris. */
  | { name: 'share'; template: ShareTemplate; id: string }
  | { name: 'notfound'; path: string };

/** Chapters with their own page in the book; archetypes and journey have theirs since V04. */
export type BookPage = 'cards' | 'symbols' | 'journal' | 'rituals' | 'numbers' | 'moon';
/** Share templates in `#/share/<template>/<id>` (V04.7 J2, V06.6 J4, V07.1 J1 J3 J5, 0.9.0 J6; table in share/templates.ts). */
export const SHARE_TEMPLATES = ['archetype', 'number', 'day', 'angel', 'symbol', 'journey', 'ex-libris', 'moon'] as const;
export type ShareTemplate = (typeof SHARE_TEMPLATES)[number];
const isShareTemplate = (v: string | undefined): v is ShareTemplate => (SHARE_TEMPLATES as readonly (string | undefined)[]).includes(v);

export interface ParsedRoute {
  route: Route;
  from: string | null;
  path: string;
}

export function parsePath(rawPath: string): ParsedRoute {
  const [pathPart = '', query = ''] = rawPath.replace(/^#/, '').split('?');
  const path = pathPart.startsWith('/') ? pathPart : `/${pathPart}`;
  const from = new URLSearchParams(query).get('from');
  const seg = path.split('/').filter(Boolean).map(decodeURIComponent);
  const route = ((): Route => {
    switch (seg[0]) {
      case undefined:
        return { name: 'today' };
      case 'welcome':
        return { name: 'welcome' };
      case 'onboarding': {
        const step = Number(seg[1] ?? '1');
        return Number.isInteger(step) && step >= 1 ? { name: 'onboarding', step } : { name: 'notfound', path };
      }
      case 'archetype':
      case 'reveal':
        if (seg[1] === 'why') return { name: 'why' };
        return seg[1] === undefined ? { name: 'archetype' } : { name: 'notfound', path };
      case 'edition':
        return seg[1] === 'welcome' && seg[2] === undefined ? { name: 'edition', first: true } : { name: 'notfound', path };
      case 'today':
        return { name: 'today' };
      case 'oracle':
        return { name: 'oracle' };
      case 'grimoire':
        if (seg[1] === 'card' && seg[2]) return { name: 'card', id: seg[2] };
        if (seg[1] === 'day' && seg[2]) return { name: 'day', dateKey: seg[2] };
        if (seg[1] === 'reading' && seg[2]) return { name: 'reading', id: seg[2] };
        // V04 links to the history land in the journal, which now holds it (V05.3).
        if ((seg[1] === 'history' || seg[1] === 'journal') && seg[2] === undefined) return { name: 'bookChapter', chapter: 'journal' };
        if ((seg[1] === 'cards' || seg[1] === 'rituals' || seg[1] === 'symbols' || seg[1] === 'numbers' || seg[1] === 'moon') && seg[2] === undefined) return { name: 'bookChapter', chapter: seg[1] };
        if (seg[1] === 'archetypes') return seg[2] ? { name: 'archetypeDetail', id: seg[2] } : { name: 'archetypes' };
        if (seg[1] === 'journey' && seg[2] === undefined) return { name: 'journey' };
        if (seg[1] === 'chapter' && seg[2]) return { name: 'chapter', id: seg[2] };
        if (seg[1] === 'review' && (seg[2] === 'week' || seg[2] === 'month')) {
          const index = Number(seg[3]);
          if (Number.isInteger(index) && index >= 1) return { name: 'review', kind: seg[2], index };
        }
        if (seg[1] === undefined) return { name: 'grimoire' };
        return { name: 'notfound', path };
      case 'me':
      case 'profile': // V04: "Profil" became "Ich" (#/me); the old path stays valid.
        if (seg[1] === undefined) return { name: 'profile' };
        if (seg[1] === 'birthdate' && seg[2] === undefined) return { name: 'birthdate' };
        if (seg[1] === 'edition' && seg[2] === undefined) return { name: 'edition', first: false };
        if (seg[1] === 'pairing' && seg[3] === undefined) return { name: 'pairing', other: seg[2] ?? '' };
        if (seg[1] === 'backup' && seg[2] === undefined) return { name: 'backup' };
        if (seg[1] === 'privacy' && seg[2] === undefined) return { name: 'privacy' };
        if (seg[1] === 'licenses' && seg[2] === undefined) return { name: 'licenses' };
        return seg[1] === 'settings' && seg[2] === undefined ? { name: 'settings' } : { name: 'notfound', path };
      case 'discover':
        if (seg.length > 3) return { name: 'notfound', path };
        switch (seg[1]) {
          case undefined:
            return { name: 'discover' };
          case 'numbers':
            return seg[2] ? { name: 'number', n: seg[2] } : { name: 'numbers' };
          case 'angel':
            return seg[2] ? { name: 'angel', raw: seg[2] } : { name: 'angels' };
          case 'symbols':
            return seg[2] ? { name: 'symbol', id: seg[2] } : { name: 'symbols' };
          case 'moon':
            return seg[2] ? { name: 'notfound', path } : { name: 'moon' };
          default:
            return { name: 'notfound', path };
        }
      case 'share':
        // The template decides whether its id is valid (share/templates.ts); unknown names are not found.
        if (isShareTemplate(seg[1]) && seg.length <= 3) return { name: 'share', template: seg[1], id: seg[2] ?? '' };
        return { name: 'notfound', path };
      default:
        return { name: 'notfound', path };
    }
  })();
  return { route, from, path };
}

const ALLOWED_FROM = new Set([
  '/today',
  '/oracle',
  '/grimoire',
  '/grimoire/history',
  '/grimoire/cards',
  '/grimoire/journal',
  '/grimoire/rituals',
  '/grimoire/symbols',
  '/grimoire/numbers',
  '/grimoire/moon',
  '/me',
  '/me/edition',
  '/me/pairing',
  '/profile',
  '/archetype',
  '/grimoire/archetypes',
  '/grimoire/journey',
  '/discover',
  '/discover/numbers',
  '/discover/angel',
  '/discover/symbols',
  '/discover/moon',
]);
/** Pages with an id that may be the origin of another page (`from` carries the id). */
const FROM_PATTERN = /^\/(?:grimoire\/(archetypes\/[a-z]+|review\/(week|month)\/\d{1,3})|discover\/(numbers\/\d{1,2}|symbols\/[a-z]+|angel\/\d{1,2}(:\d{2}|\d{0,4})))$/;

function isSafePath(path: string): boolean {
  return ALLOWED_FROM.has(path) || FROM_PATTERN.test(path);
}

/**
 * A `from` may carry the origin of that page once more ("Ich" → the eight archetypes → one of
 * them → back → the eight → back → "Ich"). Deeper chains fall back to the fixed parent.
 */
function isSafeFrom(from: string | null): from is string {
  if (from === null) return false;
  const [path = '', query, ...rest] = from.split('?');
  if (rest.length > 0 || !isSafePath(path)) return false;
  if (query === undefined) return true;
  const params = [...new URLSearchParams(query)];
  return params.length === 1 && params[0]![0] === 'from' && isSafePath(params[0]![1]);
}

/** This page as the `from` of the next one, its own origin carried along (one level). */
export function originOf(parsed: ParsedRoute): string {
  if (parsed.from === null || !isSafePath(parsed.from)) return parsed.path;
  return encodeURIComponent(`${parsed.path}?from=${parsed.from}`);
}

/**
 * Where "back" leads from a route (Android back gesture and the in-app back link share this).
 * 'exit' means leave the app (Android) – the browser simply stays.
 */
export function backTarget(parsed: ParsedRoute): string | 'exit' {
  const { route, from } = parsed;
  const safeFrom = isSafeFrom(from) ? from : null;
  switch (route.name) {
    case 'welcome':
    case 'today':
      return 'exit';
    case 'onboarding':
      return route.step > 1 ? `/onboarding/${route.step - 1}` : '/welcome';
    case 'archetype':
      return safeFrom ?? '/today';
    case 'why':
      return safeFrom ?? '/me';
    case 'archetypes':
      return safeFrom ?? '/grimoire';
    case 'journey':
      return safeFrom ?? '/grimoire';
    case 'settings':
      return '/me';
    case 'backup':
    case 'privacy':
    case 'licenses':
      return safeFrom ?? '/me/settings';
    case 'birthdate':
      return safeFrom ?? '/me';
    case 'edition':
      return route.first ? '/today' : (safeFrom ?? '/me');
    case 'pairing':
      return route.other ? '/me/pairing' : (safeFrom ?? '/me');
    case 'discover':
      return '/today';
    case 'numbers':
    case 'angels':
    case 'symbols':
    case 'moon':
      return safeFrom ?? '/discover';
    case 'number':
      return safeFrom ?? '/discover/numbers';
    case 'angel':
      return safeFrom ?? '/discover/angel';
    case 'symbol':
      return safeFrom ?? '/discover/symbols';
    case 'archetypeDetail':
      return safeFrom ?? '/grimoire/archetypes';
    case 'review':
    case 'chapter':
      return safeFrom ?? '/grimoire/journey';
    case 'share':
      return safeFrom ?? '/me';
    case 'oracle':
    case 'profile':
    case 'notfound':
      return '/today';
    case 'grimoire':
      return '/today';
    case 'bookChapter':
      return '/grimoire';
    case 'card':
      return safeFrom ?? '/grimoire/cards';
    case 'day':
    case 'reading':
      return safeFrom ?? '/grimoire/journal';
  }
}

function currentHash(): string {
  return window.location.hash || '#/';
}

function subscribe(cb: () => void): () => void {
  window.addEventListener('hashchange', cb);
  return () => window.removeEventListener('hashchange', cb);
}

export function useRoute(): ParsedRoute {
  const hash = useSyncExternalStore(subscribe, currentHash, () => '#/');
  return parseRoute(hash);
}

/** The route of the address right now, outside of rendering (for effects that must not act on a stale render). */
export function currentRoute(): ParsedRoute {
  return parseRoute(currentHash());
}

let cache: { hash: string; parsed: ParsedRoute } | null = null;
function parseRoute(hash: string): ParsedRoute {
  if (cache?.hash === hash) return cache.parsed;
  const parsed = parsePath(hash);
  cache = { hash, parsed };
  return parsed;
}

export function navigate(path: string, options: { replace?: boolean } = {}): void {
  const target = `#${path}`;
  if (window.location.hash === target) return;
  if (options.replace) {
    history.replaceState(history.state, '', target);
    window.dispatchEvent(new HashChangeEvent('hashchange'));
  } else {
    window.location.hash = path;
  }
}

export function goBack(parsed: ParsedRoute): 'handled' | 'exit' {
  const target = backTarget(parsed);
  if (target === 'exit') return 'exit';
  navigate(target, { replace: true });
  return 'handled';
}

/**
 * Android back on a screen with scenes of its own (S-105): the oracle's table goes back to its choice
 * before back leaves the tab. The handler registered last is asked first and returns true when it took
 * the step. In-app back links keep using goBack.
 */
const sceneBacks: Array<() => boolean> = [];
export function onSceneBack(handler: () => boolean): () => void {
  sceneBacks.push(handler);
  return () => {
    const i = sceneBacks.lastIndexOf(handler);
    if (i >= 0) sceneBacks.splice(i, 1);
  };
}
export function deviceBack(parsed: ParsedRoute): 'handled' | 'exit' {
  for (let i = sceneBacks.length - 1; i >= 0; i--) if (sceneBacks[i]!()) return 'handled';
  return goBack(parsed);
}
