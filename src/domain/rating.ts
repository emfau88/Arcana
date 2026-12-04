/**
 * The rating request (0.9.3, docs/TODO.md stage A): when the app may ask Google Play to show its
 * rating dialog. The app only asks; Google Play decides whether the dialog appears and limits it
 * on its own. There is no question before it ("Do you like the app?"): Google forbids sorting
 * people by mood, and so does M4 (no dark patterns).
 *
 * The rule is derived from stored facts: the journey day and the seen flags of earlier requests.
 */
import { localDateKey } from './clock.ts';
import type { SeenFlag } from './types.ts';

/** Never in the first days: the person has seen a few cards and milestones by then. */
export const RATING_FROM_DAY = 5;
/** At most one request in this many days. */
export const RATING_PAUSE_DAYS = 60;
/** Seen flags of the requests: `rating:asked:<local day>`, one per request. */
export const RATING_PREFIX = 'rating:asked:';

const DAY_MS = 86_400_000;

export interface RatingInput {
  journeyDay: number;
  seen: readonly SeenFlag[];
  now: Date;
}

/**
 * Seen key to store for a request made now, or null when it is too early. Called only after
 * something went well (a saved reading, a shared picture, a milestone), never before or inside one.
 */
export function ratingAskKey({ journeyDay, seen, now }: RatingInput): string | null {
  if (!Number.isInteger(journeyDay) || journeyDay < RATING_FROM_DAY) return null;
  let last = -Infinity;
  for (const f of seen) {
    if (!f.key.startsWith(RATING_PREFIX)) continue;
    const at = Date.parse(f.seenAt);
    if (Number.isFinite(at) && at > last) last = at;
  }
  // A clock set back counts as "too early": better one request less than two close together.
  if (now.getTime() - last < RATING_PAUSE_DAYS * DAY_MS) return null;
  return `${RATING_PREFIX}${localDateKey(now)}`;
}
