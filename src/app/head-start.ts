/**
 * Head start for the first screen (QG-V07). The first launch is done when the welcome painting
 * and the card backs have loaded. Welcome used to request them only after the stored state was
 * read and the screen was drawn, 150–200 ms after the start JS had arrived, while the network was
 * idle. This module is the first one main.tsx evaluates: it asks the browser whether the app's
 * database exists yet and loads the files of the screen that will most likely come first, the
 * same files that screen then shows. Nothing is drawn, nothing is read from the database and
 * nothing is stored; a wrong guess only loads one picture early.
 */
import { cardSrc } from '../content/assets.ts';
import { DB_NAME } from '../platform/storage/name.ts';
import { warmImage } from '../ui/warm.ts';
import { worldSrc } from '../ui/world-images.ts';

/** The pictures of the likely first screen: Welcome without a database, "Heute" with one when the address leads there. */
export function headStartImages(databases: readonly string[], hash: string): string[] {
  if (!databases.includes(DB_NAME)) {
    // Welcome shows its painting, two small backs and one large back.
    return [worldSrc('welcome'), cardSrc('card-back', true), cardSrc('card-back')].filter((src): src is string => src !== null);
  }
  const today = /^#?\/?(today)?$/.test(hash) ? worldSrc('today') : null;
  return today ? [today] : [];
}

function headStart(): void {
  if (typeof indexedDB === 'undefined' || typeof indexedDB.databases !== 'function') return;
  indexedDB
    .databases()
    .then((dbs) => {
      const names = dbs.map((db) => db.name ?? '');
      for (const src of headStartImages(names, location.hash)) warmImage(src);
    })
    .catch(() => undefined);
}

headStart();
