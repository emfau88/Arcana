import { useCallback, useEffect, useRef } from 'react';
import { journeyDayToday } from '../domain/progress.ts';
import { ratingAskKey } from '../domain/rating.ts';
import { ratingAvailable, requestRating } from '../platform/rating.ts';
import { factsOf, useApp } from './store.tsx';

/** The screen settles first (a saved reading opens its page), then Google Play may show its dialog. */
const SETTLE_MS = 1200;

/**
 * The rating request (0.9.3). The returned function is called right after something went well:
 * a reading was saved, a picture was shared, a milestone was taken in. It asks Google Play for
 * its rating dialog when the rule allows it (`domain/rating.ts`), and does nothing in the browser.
 */
export function useRatingAsk(): () => void {
  const { state, actions } = useApp();
  const latest = useRef(state);
  useEffect(() => {
    latest.current = state;
  }, [state]);
  return useCallback(() => {
    void ratingAvailable().then((available) => {
      if (!available) return;
      window.setTimeout(() => {
        const s = latest.current;
        const key = ratingAskKey({ journeyDay: journeyDayToday(factsOf(s), s.todayKey), seen: s.seen, now: new Date() });
        if (key === null) return;
        // The request is noted first: if the note cannot be written, nothing is asked.
        actions
          .markSeen(key)
          .then(requestRating)
          .catch(() => undefined);
      }, SETTLE_MS);
    });
  }, [actions]);
}
