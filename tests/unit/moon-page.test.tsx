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
import { MOON_RITUALS } from '../../src/domain/moon-rituals.ts';
import { seededRng } from '../../src/domain/random.ts';
import { TestShop, type Shop } from '../../src/domain/shop.ts';
import type { JournalEntry, Locale } from '../../src/domain/types.ts';
import { MoonDisc } from '../../src/features/moon/MoonDisc.tsx';
import { MoonPage } from '../../src/features/moon/MoonPage.tsx';
import { MoonPanel } from '../../src/features/moon/MoonToday.tsx';
import { texts as moonTextsDe } from '../../src/content/modules/moon.de.ts';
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
function WhenReady({ today = false, hash = '#/discover/moon' }: { today?: boolean; hash?: string }) {
  const { state } = useApp();
  if (state.status !== 'ready') return null;
  return today ? <MoonPanel /> : <MoonPage parsed={parsePath(hash)} />;
}

async function page(locale: Locale, at: Date, journal: JournalEntry[] = [], options: { shop?: Shop; today?: boolean; hash?: string } = {}) {
  vi.useFakeTimers({ toFake: ['Date'], now: at });
  const factory = new IDBFactory();
  const repo = new IndexedDbRepository({ factory, name: `moon-${locale}` });
  await repo.open();
  await repo.putProfile({ answers: {}, themeId: 'self', archetypeId: 'seeker', profileVersion: 1, updatedAt: '2026-11-26T10:00:00.000Z' });
  await repo.putSettings({ locale, motion: 'system', onboardingDone: true });
  for (const j of journal) await repo.putJournalEntry(j);
  repo.close();
  render(
    <AppProvider repo={repo} clock={{ now: () => new Date() }} rng={seededRng(3)} shop={options.shop}>
      <WhenReady today={options.today} hash={options.hash} />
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

describe('Neumond-Intention and Vollmond-Reflexion on the moon page (Bulk 4)', () => {
  const intention = (text: string): JournalEntry => ({
    id: 'i1',
    kind: 'moon-intention',
    dateKey: '2026-12-10',
    text,
    refs: { moonCycle: '2026-12-09' },
    createdAt: '2026-12-10T19:00:00.000Z',
    updatedAt: '2026-12-10T19:00:00.000Z',
  });
  const next = (label: string) => fireEvent.click(screen.getByRole('button', { name: label }));

  it('guides through three steps at the new moon and then shows the intention (DE, 09.12.2026)', async () => {
    await page('de', new Date(2026, 11, 9, 12, 0));
    expect(await screen.findByText(/^Heute ist Neumond, ein neuer Zyklus beginnt\./)).toBeTruthy();
    next('Intention festhalten');
    expect(screen.getByText('Schritt 1 von 3')).toBeTruthy();
    next('Weiter');
    next('Weiter');
    expect(screen.getByText('Schritt 3 von 3')).toBeTruthy();
    const save = screen.getByRole('button', { name: 'Festhalten' });
    expect(save.hasAttribute('disabled')).toBe(true);
    fireEvent.change(screen.getByLabelText('Deine Intention'), { target: { value: 'Ich lasse Geduld wachsen.' } });
    fireEvent.click(save);
    // the field also holds the words while saving, so wait for the panel that shows them afterwards
    expect(await screen.findByText('Deine Intention für diesen Zyklus')).toBeTruthy();
    expect(screen.getByText('Ich lasse Geduld wachsen.').tagName).toBe('BLOCKQUOTE');
    expect(screen.getByText(/Zum Vollmond am 24\. Dezember kannst du auf sie zurückschauen\./)).toBeTruthy();
  });

  it('can step back and cancel without writing anything', async () => {
    await page('de', new Date(2026, 11, 15, 12, 0));
    expect(await screen.findByText(/^Seit dem Neumond am 9\. Dezember läuft ein neuer Zyklus\./)).toBeTruthy();
    next('Intention festhalten');
    next('Weiter');
    // the step back inside the panel, not the back link of the page above
    fireEvent.click(within(screen.getByRole('region', { name: moonDe.intention })).getByRole('button', { name: 'Zurück' }));
    next('Abbrechen');
    expect(screen.getByRole('button', { name: 'Intention festhalten' })).toBeTruthy();
  });

  it('looks back on the intention of the same cycle at the full moon (EN, 24.12.2026)', async () => {
    await page('en', new Date(2026, 11, 24, 12, 0), [intention('In this cycle, I am growing patience.')]);
    expect(await screen.findByText('Today is the full moon. If you like, look back on this cycle.')).toBeTruthy();
    expect(screen.getByText('In this cycle, I am growing patience.')).toBeTruthy();
    next('Look back');
    expect(screen.getByText(/^Read your intention from the new moon/)).toBeTruthy();
    next('Next');
    next('Next');
    fireEvent.change(screen.getByLabelText('Your reflection'), { target: { value: 'Patience grew in small ways.' } });
    next('Save');
    expect(await screen.findByText(/^Your reflection is now in your journal\./)).toBeTruthy();
    expect(screen.getByText('Patience grew in small ways.').tagName).toBe('BLOCKQUOTE');
  });

  it('reflects without an intention and names nothing as missed (DE, 26.12.2026)', async () => {
    await page('de', new Date(2026, 11, 26, 12, 0));
    expect(await screen.findByText('Am 24. Dezember war Vollmond. Wenn du magst, schau auf diesen Zyklus zurück.')).toBeTruthy();
    next('Zurückschauen');
    expect(screen.getByText(/keine Intention festgehalten, und das ist in Ordnung/)).toBeTruthy();
    expect(screen.queryByText(/verpasst|vergessen|leider/i)).toBeNull();
  });
});

/* 0.9.0 Bulk 5: rituals, the moon on "Heute" and the share card J6. */

const title = (id: string) => moonTextsDe[`ritual.${id}.title`]!;
const FREE = MOON_RITUALS.filter((r) => !r.premium).map((r) => title(r.id));
const PREMIUM = MOON_RITUALS.filter((r) => r.premium).map((r) => title(r.id));

describe('moon rituals', () => {
  it('shows the ritual for this phase and, on request, the six free rituals; Premium stays invisible without billing', async () => {
    await page('de', new Date(2026, 11, 2, 12, 0));
    const panel = await screen.findByRole('region', { name: 'Ritual für diese Phase' });
    // 2 December: waning crescent, so a ritual of rest
    const shown = within(panel).getByRole('heading', { level: 3 }).textContent!;
    expect(['Stilles Wasser', 'Das dunkle Fenster']).toContain(shown);
    expect(within(panel).getByText(/^Du brauchst: /)).toBeTruthy();
    const more = within(panel).getByRole('button', { name: /Alle Rituale ansehen/ });
    expect(more.getAttribute('aria-expanded')).toBe('false');
    fireEvent.click(more);
    expect(within(panel).getByRole('button', { name: /Weniger anzeigen/ }).getAttribute('aria-expanded')).toBe('true');
    expect(within(panel).getAllByRole('listitem')).toHaveLength(6);
    for (const t of FREE) expect(within(panel).getAllByText(t).length).toBeGreaterThan(0);
    for (const t of PREMIUM) expect(within(panel).queryByText(t)).toBeNull();
    expect(within(panel).getByRole('heading', { name: 'Ruhe' })).toBeTruthy();
    expect(within(panel).getByRole('heading', { name: 'Wachstum' })).toBeTruthy();
    expect(within(panel).getByRole('heading', { name: 'Loslassen' })).toBeTruthy();
    // no shop: no line about Premium at all (M6)
    expect(within(panel).queryByText(/Premium/)).toBeNull();
  });

  it('names the six more rituals once where Premium can be bought, and shows all twelve with it', async () => {
    await page('de', new Date(2026, 11, 2, 12, 0), [], { shop: TestShop() });
    let panel = await screen.findByRole('region', { name: 'Ritual für diese Phase' });
    fireEvent.click(within(panel).getByRole('button', { name: /Alle Rituale ansehen/ }));
    expect(await within(panel).findByText('Sechs weitere Rituale gehören zu Premium.')).toBeTruthy();
    expect(within(panel).getAllByRole('listitem')).toHaveLength(6);
    cleanup();
    await page('en', new Date(2026, 11, 2, 12, 0), [], { shop: TestShop({ owned: true }) });
    panel = await screen.findByRole('region', { name: 'Ritual for this phase' });
    fireEvent.click(within(panel).getByRole('button', { name: /See all rituals/ }));
    expect(await within(panel).findAllByRole('listitem')).toHaveLength(12);
    // 0.9.3: no offer for owners; the six Premium rituals carry the quiet mark instead.
    expect(within(panel).queryByText(/come with Premium/)).toBeNull();
    expect(within(panel).getAllByText('Premium')).toHaveLength(6);
  });

  it('offers to share the phase of today, nothing else', async () => {
    await page('de', new Date(2026, 11, 2, 12, 0));
    fireEvent.click(await screen.findByRole('button', { name: 'Mondphase teilen' }));
    expect(window.location.hash).toBe('#/share/moon/waning-crescent?from=/discover/moon');
  });

  it('has the back link of the other Entdecken pages, to where it was opened from', async () => {
    // opened from "Heute": back leads there, and from the share card back to the moon page and on
    await page('de', new Date(2026, 11, 2, 12, 0), [], { hash: '#/discover/moon?from=/today' });
    fireEvent.click(await screen.findByRole('button', { name: 'Mondphase teilen' }));
    expect(backTarget(parsePath(window.location.hash))).toBe('/discover/moon?from=/today');
    fireEvent.click(screen.getByRole('button', { name: 'Zurück' }));
    expect(window.location.hash).toBe('#/today');
    cleanup();
    // opened from the hub, in English
    await page('en', new Date(2026, 11, 2, 12, 0), [], { hash: '#/discover/moon?from=/discover' });
    fireEvent.click(await screen.findByRole('button', { name: 'Back' }));
    expect(window.location.hash).toBe('#/discover');
  });
});

describe('moon on "Heute"', () => {
  it('shows the phase and its line as one way to the moon page (DE without a birth date)', async () => {
    window.location.hash = '#/today';
    await page('de', new Date(2026, 11, 24, 12, 0), [], { today: true });
    const row = await screen.findByRole('button', { name: /^Mond · Vollmond/ });
    expect(row.textContent).toContain('Zum Mondkalender');
    expect(screen.getByRole('region', { name: 'Mond' })).toBeTruthy();
    fireEvent.click(row);
    expect(window.location.hash).toBe('#/discover/moon?from=/today');
  });

  it('speaks English as well', async () => {
    await page('en', new Date(2026, 11, 9, 12, 0), [], { today: true });
    expect(await screen.findByRole('button', { name: /^Moon · New Moon/ })).toBeTruthy();
  });
});
