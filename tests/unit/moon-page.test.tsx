// @vitest-environment jsdom
import 'fake-indexeddb/auto';
import { IDBFactory } from 'fake-indexeddb';
import { cleanup, fireEvent, render, screen, within } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { backTarget, parsePath } from '../../src/app/router.ts';
import { AppProvider, useApp } from '../../src/app/store.tsx';
import type { LexiconSymbolId } from '../../src/content/symbols.ts';
import { searchDiscover } from '../../src/domain/discover-search.ts';
import { isSouthernZone } from '../../src/domain/hemisphere.ts';
import { seededRng } from '../../src/domain/random.ts';
import type { Locale } from '../../src/domain/types.ts';
import { MoonDisc } from '../../src/features/moon/MoonDisc.tsx';
import { MoonPage } from '../../src/features/moon/MoonPage.tsx';
import { discoverDe } from '../../src/i18n/discover.de.ts';
import { discoverEn } from '../../src/i18n/discover.en.ts';
import { moonDe } from '../../src/i18n/moon.de.ts';
import { moonEn } from '../../src/i18n/moon.en.ts';
import { IndexedDbRepository } from '../../src/platform/storage/indexeddb.ts';

/* 0.9.0 Bulk 3: the moon page `#/discover/moon` in variant A "Mondtor" (D-101). */

const ORIGINAL_TZ = process.env.TZ;
beforeEach(() => {
  process.env.TZ = 'Europe/Berlin';
});
afterEach(() => {
  cleanup();
  vi.useRealTimers();
  process.env.TZ = ORIGINAL_TZ;
});

describe('moon route', () => {
  it('opens the moon page under Discover and leads back to the hub', () => {
    expect(parsePath('#/discover/moon').route).toEqual({ name: 'moon' });
    expect(parsePath('#/discover/moon/2026-12').route.name).toBe('notfound');
    expect(backTarget(parsePath('#/discover/moon'))).toBe('/discover');
    expect(backTarget(parsePath('#/discover/moon?from=/discover'))).toBe('/discover');
  });
});

describe('moon in the Discover search', () => {
  const symbol = (id: LexiconSymbolId) => ({ moon: 'Mond', star: 'Stern' })[id as 'moon' | 'star'] ?? '';
  it('finds the moon page by its words, once, next to the moon symbol', () => {
    expect(searchDiscover('mond', symbol, discoverDe.hub.moonTerms)).toEqual([{ kind: 'moon' }, { kind: 'symbol', id: 'moon' }]);
    expect(searchDiscover('Vollmond', symbol, discoverDe.hub.moonTerms)).toEqual([{ kind: 'moon' }]);
    expect(searchDiscover('kalender', symbol, discoverDe.hub.moonTerms)).toEqual([{ kind: 'moon' }]);
    expect(searchDiscover('full moon', () => '', discoverEn.hub.moonTerms)).toEqual([{ kind: 'moon' }]);
    expect(searchDiscover('lunar', () => '', discoverEn.hub.moonTerms)).toEqual([{ kind: 'moon' }]);
    expect(searchDiscover('m', symbol, discoverDe.hub.moonTerms)).toEqual([]);
    expect(searchDiscover('7', symbol, discoverDe.hub.moonTerms).some((h) => h.kind === 'moon')).toBe(false);
  });
});

describe('moon drawn for the southern sky (S-98)', () => {
  it('turns the moon over only in time zones clearly south of the tropics', () => {
    for (const z of ['Australia/Sydney', 'Pacific/Auckland', 'America/Argentina/Buenos_Aires', 'America/Sao_Paulo', 'Africa/Johannesburg']) expect(isSouthernZone(z), z).toBe(true);
    for (const z of ['Europe/Berlin', 'America/New_York', 'Pacific/Honolulu', 'Asia/Singapore', 'Africa/Nairobi', 'UTC', undefined]) expect(isSouthernZone(z), String(z)).toBe(false);
  });

  it('draws the same light, upside down', () => {
    const { container } = render(<MoonDisc fraction={0.3} waxing size={40} south />);
    expect(container.querySelector('g[transform="rotate(180 50 50)"] .moon-disc__lit')).not.toBeNull();
    cleanup();
    const north = render(<MoonDisc fraction={0.3} waxing size={40} />);
    expect(north.container.querySelector('g[transform="rotate(180 50 50)"]')).toBeNull();
  });
});

describe('moon page texts', () => {
  type Tree = { [k: string]: string | string[] | Tree };
  const values = (t: Tree, prefix = ''): [string, string][] =>
    Object.entries(t).flatMap(([k, v]) => (typeof v === 'string' ? [[`${prefix}${k}`, v] as [string, string]] : Array.isArray(v) ? v.map((x, i) => [`${prefix}${k}.${i}`, x] as [string, string]) : values(v, `${prefix}${k}.`)));
  const placeholders = (s: string) => [...s.matchAll(/\{(\w+)\}/g)].map((m) => m[1]).sort();

  it('has the same keys and placeholders in both languages and seven weekdays from Monday', () => {
    const de = values(moonDe as unknown as Tree);
    const en = new Map(values(moonEn as unknown as Tree));
    expect([...en.keys()].sort()).toEqual(de.map(([k]) => k).sort());
    for (const [k, v] of de) {
      expect(v.trim(), k).not.toBe('');
      expect(placeholders(en.get(k)!), k).toEqual(placeholders(v));
    }
    expect(moonDe.weekdays).toHaveLength(7);
    expect(moonDe.weekdays[0]).toBe('Mo');
    expect(moonEn.weekdays[0]).toBe('Mo');
  });
});

/** Like the app: screens show only once the store has read its data. */
function WhenReady() {
  const { state } = useApp();
  return state.status === 'ready' ? <MoonPage parsed={parsePath('#/discover/moon')} /> : null;
}

async function page(locale: Locale, at: Date) {
  vi.useFakeTimers({ toFake: ['Date'], now: at });
  const factory = new IDBFactory();
  const repo = new IndexedDbRepository({ factory, name: `moon-${locale}` });
  await repo.open();
  await repo.putProfile({ answers: {}, themeId: 'self', archetypeId: 'seeker', profileVersion: 1, updatedAt: '2026-11-26T10:00:00.000Z' });
  await repo.putSettings({ locale, motion: 'system', onboardingDone: true });
  repo.close();
  render(
    <AppProvider repo={repo} clock={{ now: () => new Date() }} rng={seededRng(3)}>
      <WhenReady />
    </AppProvider>,
  );
}

describe('moon page', () => {
  it('shows today, the astronomy apart from the meaning, and the month (DE, 02.12.2026)', async () => {
    await page('de', new Date(2026, 11, 2, 12, 0));
    expect(await screen.findByRole('heading', { level: 2, name: 'Abnehmende Sichel' })).toBeTruthy();
    expect(screen.getByText('Heute, 2. Dezember')).toBeTruthy();
    expect(screen.getByText(/^\d{2}\s% beleuchtet, abnehmend$/)).toBeTruthy();
    expect(screen.getByText(/Neumond · Mi\., 9\. Dez\., 01:51/)).toBeTruthy();
    expect(screen.getByText(/Vollmond · Do\., 24\. Dez\., 02:28/)).toBeTruthy();
    const meaning = screen.getByRole('region', { name: 'Symbolische Deutung' });
    expect(within(meaning).getByText(/traditionell|Überlieferung|gilt/)).toBeTruthy();

    const calendar = screen.getByRole('group', { name: 'Mondkalender Dezember 2026' });
    const days = within(calendar).getAllByRole('button');
    expect(days).toHaveLength(31);
    const today = days.find((b) => b.getAttribute('aria-current') === 'date')!;
    expect(today.getAttribute('aria-label')).toMatch(/^Mittwoch, 2\. Dezember: Abnehmende Sichel, \d{2}\u00a0% beleuchtet$/);
    const legend = screen.getByText(/Neumond.9\. Dez\. · Erstes.Viertel.17\. Dez\. · Vollmond.24\. Dez\. · Letztes.Viertel.30\. Dez\./);
    expect(legend.textContent).toContain('Erstes Viertel 17. Dez.');

    fireEvent.click(days[23]!);
    const detail = await screen.findByRole('region', { name: 'Am Donnerstag, 24. Dezember' });
    expect(within(detail).getByText('Vollmond')).toBeTruthy();
    expect(within(detail).getByText(/^02:28\sUhr · 100\s% beleuchtet$/)).toBeTruthy();

    fireEvent.click(screen.getByRole('button', { name: 'Nächster Monat' }));
    expect(screen.getByRole('group', { name: 'Mondkalender Januar 2027' })).toBeTruthy();
    expect(screen.getByText(/ARCANA rechnet das auf deinem Gerät aus/)).toBeTruthy();
  });

  it('names the exact time on a main phase day (EN, 24.12.2026)', async () => {
    await page('en', new Date(2026, 11, 24, 12, 0));
    expect(await screen.findByRole('heading', { level: 2, name: 'Full Moon' })).toBeTruthy();
    expect(screen.getByText('Today, 24 December')).toBeTruthy();
    expect(screen.getByText(/^Full Moon at 02:28 · (99|100)% lit$/)).toBeTruthy();
    expect(screen.getByText(/New Moon · Thu 7 Jan, 21:24/)).toBeTruthy();
    expect(screen.getByRole('group', { name: 'Moon calendar December 2026' })).toBeTruthy();
  });
});
