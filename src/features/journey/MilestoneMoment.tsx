import { useEffect } from 'react';
import { moment } from '../../platform/feedback.ts';
import { navigate } from '../../app/router.ts';
import { useApp } from '../../app/store.tsx';
import { useModules } from '../../app/useModules.ts';
import { useRatingAsk } from '../../app/useRatingAsk.ts';
import { milestoneTextKey } from '../../domain/journey.ts';
import { isCardBackId } from '../../domain/cardbacks.ts';
import { milestoneAt, type Reward } from '../../domain/progress.ts';
import { milestoneTextShown } from '../../domain/unlocks.ts';
import { fmt, type Messages } from '../../i18n/index.ts';
import { StarGlyph } from '../../ui/Ornaments.tsx';

/* ----------------------------------------------------- Milestone moment */

/** Short name of a built reward, also used by the milestone list on the journey page. */
export function rewardLabel(t: Messages, r: Reward): string | null {
  const [kind, sub] = r.id.split(':');
  if (kind === 'archetype-chapter') return t.milestone.chapter;
  if (kind === 'review') return sub === 'week' ? t.milestone.reviewWeek : t.milestone.reviewMonth;
  if (kind === 'constellation') return t.milestone.constellation;
  if (kind === 'cardback' && isCardBackId(sub)) return fmt(t.milestone.cardBack, { name: t.profile.backs[sub] });
  if (kind === 'world-intro') return sub === 'numerology' ? t.milestone.worldNumbers : sub === 'angel-numbers' ? t.milestone.worldAngels : t.milestone.worldSymbols;
  if (kind === 'personal-symbol') return t.milestone.personalSymbol;
  return null;
}

/** World introductions lead to their world in Discover (A9), the personal symbol to the Ex Libris. */
const WORLD_PATH: Readonly<Record<string, string>> = {
  'world-intro:numerology': '/discover/numbers?from=/today',
  'world-intro:angel-numbers': '/discover/angel?from=/today',
  'world-intro:symbols': '/discover/symbols?from=/today',
};

function targetOf(rewards: readonly Reward[]): string {
  const world = rewards.find((r) => WORLD_PATH[r.id]);
  if (world) return WORLD_PATH[world.id]!;
  if (rewards.some((r) => r.id === 'personal-symbol')) return '/grimoire';
  // A card back lives in the settings, not in the grimoire (V05.5).
  if (rewards.every((r) => r.id.startsWith('cardback:'))) return '/me/settings?from=/today';
  return '/grimoire/journey?from=/today';
}

/**
 * A day that only brings a new world or card back (days 2, 4, 5, 6) is "new on your journey", not a
 * milestone: six milestones in a row took the weight out of the word (review 29.11.2026, 0.7.1).
 */
export function onlyNewThings(rewards: ReadonlyArray<Reward>): boolean {
  return rewards.length > 0 && rewards.every((r) => r.id.startsWith('cardback:') || r.id.startsWith('world-intro:'));
}

/** Shown once on "Today" after the card, on a journey day that opened something (A6). */
export function MilestoneMoment({ milestone, rewards }: { milestone: { day: number; key: string }; rewards: Reward[] }) {
  const { t, tx, actions } = useApp();
  useModules(['journey']);
  const askForRating = useRatingAsk();
  // 0.8.1: a milestone is felt and heard once when it appears.
  useEffect(() => {
    moment('milestone');
  }, [milestone.key]);
  // The day text may speak of every reward of the day. Until all of them exist, only the built
  // rewards are named (D-54); same rule as the milestone list on the journey page.
  const day = milestoneAt(milestone.day);
  const complete = day ? milestoneTextShown(day) : false;
  const key = complete ? milestoneTextKey(milestone.day) : null;
  const text = key ? tx('journey', key) : '';
  const labels = [...new Set(rewards.map((r) => rewardLabel(t, r)).filter((l): l is string => l !== null))];
  const onlyBacks = rewards.length > 0 && rewards.every((r) => r.id.startsWith('cardback:'));
  // A world (Discover) or a card back (settings) next to something else is not "in the grimoire".
  const mixed = !onlyBacks && rewards.some((r) => r.id.startsWith('cardback:') || r.id.startsWith('world-intro:'));
  const target = targetOf(rewards);
  const close = (then?: () => void) => {
    actions.markSeen(milestone.key).catch(() => undefined);
    then?.();
  };
  return (
    <section className="panel panel--brass milestone-moment rise" aria-labelledby="ms-title">
      <p className="eyebrow">{onlyNewThings(rewards) ? t.milestone.eyebrowNew : t.milestone.eyebrow}</p>
      <h2 id="ms-title" className="display h3">
        {fmt(t.today.journeyDay, { n: milestone.day })}
      </h2>
      {text ? <p className="italic-serif milestone-moment__text">{text}</p> : null}
      {labels.length ? (
        <>
          <p className="panel__label milestone-moment__label">{onlyBacks ? t.milestone.openedBacks : mixed ? t.milestone.openedMixed : t.milestone.opened}</p>
          <ul className="star-list">
            {labels.map((l) => (
              <li key={l}>
                <StarGlyph size={10} className="star-list__mark" />
                <span>{l}</span>
              </li>
            ))}
          </ul>
        </>
      ) : null}
      <div className="milestone-moment__actions">
        <button type="button" className="btn btn--ghost" onClick={() => close(() => navigate(target))}>
          {t.milestone.view}
        </button>
        {/* 0.9.3: a milestone taken in is a good moment for the rating request (from journey day 5). */}
        <button type="button" className="btn btn--quiet" onClick={() => close(askForRating)}>
          {t.milestone.dismiss}
        </button>
      </div>
    </section>
  );
}
