// @vitest-environment jsdom
import 'fake-indexeddb/auto';
import { IDBFactory } from 'fake-indexeddb';
import { render, screen, waitFor } from '@testing-library/react';
import type { ReactNode } from 'react';
import { describe, expect, it } from 'vitest';
import { AppProvider, useApp } from '../../src/app/store.tsx';
import { texts as minorDe } from '../../src/content/modules/minor-shadow.de.ts';
import { texts as majorDe } from '../../src/content/modules/shadow.de.ts';
import { seededRng } from '../../src/domain/random.ts';
import { shadowKey } from '../../src/domain/shadow.ts';
import type { CardId } from '../../src/domain/types.ts';
import { DailyShadow, DailyShadowSample } from '../../src/features/today/DailyShadow.tsx';
import { IndexedDbRepository } from '../../src/platform/storage/indexeddb.ts';

/** Like "Heute", the panel stands only on a ready app. */
function WhenReady({ children }: { children: ReactNode }) {
  return useApp().state.status === 'ready' ? children : null;
}

/** KA8: on a day with a minor the Premium panel and its reading sample read the minor's own table. */
async function show(node: (cardId: CardId) => ReactNode, cardId: CardId) {
  const repo = new IndexedDbRepository({ factory: new IDBFactory(), name: `shadow-${cardId}` });
  await repo.open();
  await repo.putSettings({ locale: 'de', motion: 'system', onboardingDone: true });
  repo.close();
  const clock = { now: () => new Date(2026, 11, 5, 9, 0, 0) };
  return render(
    <AppProvider repo={repo} clock={clock} rng={seededRng(5)}>
      <WhenReady>{node(cardId)}</WhenReady>
    </AppProvider>,
  );
}
describe('shadow of a minor as daily card (KA8)', () => {
  it('the panel shows the text of the minor for the archetype of the day', async () => {
    await show((id) => <DailyShadow archetypeId="guardian" cardId={id} complement={false} />, 'swords-07');
    const text = minorDe[shadowKey('guardian', 'swords-07')]!;
    await waitFor(() => expect(screen.getByText(text)).toBeTruthy(), { timeout: 4000 });
  });

  it('the reading sample shows it too, and a major still reads the major table', async () => {
    await show((id) => <DailyShadowSample archetypeId="seeker" cardId={id} complement={false} />, 'cups-page');
    await waitFor(() => expect(screen.getByText(minorDe[shadowKey('seeker', 'cups-page')]!)).toBeTruthy(), { timeout: 4000 });
    await show((id) => <DailyShadow archetypeId="seeker" cardId={id} complement />, 'major-17-star');
    await waitFor(() => expect(screen.getByText(majorDe[shadowKey('seeker', 'major-17-star')]!)).toBeTruthy(), { timeout: 4000 });
  });
});
