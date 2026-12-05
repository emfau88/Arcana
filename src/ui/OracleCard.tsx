import { createContext, useContext, useEffect, useState } from 'react';
import { cardSrc } from '../content/assets.ts';
import { msUntilNextLocalDay } from '../domain/clock.ts';
import type { CardFace } from '../content/schema.ts';
import type { CardBackId } from '../domain/cardbacks.ts';
import type { Locale } from '../domain/types.ts';
import { toRoman } from '../i18n/index.ts';
import { SuitGlyph } from './SuitGlyph.tsx';
import './card.css';

const base = import.meta.env.BASE_URL;
export { cardSrc };

/** Image of a card back (V05.5): the standard back sits beside the cards, the others in `cards/backs/`. */
export const backSrc = (id: CardBackId, thumb = false) =>
  id === 'standard' ? cardSrc('card-back', thumb) : `${base}cards/backs/${thumb ? 'thumbs/' : ''}cardback-${id}.webp`;

/** The back every face-down card shows; App provides the chosen one, everything else sees the standard back. */
export const CardBackContext = createContext<CardBackId>('standard');

export type CardSize = 'hero' | 'spread' | 'grid' | 'mini';

/** The plaque holds ~10 capitals at full size; longer titles step down instead of being cut. */
export function titleFit(title: string): 'm' | 'l' | 'xl' | undefined {
  const n = title.length;
  if (n <= 11) return undefined;
  if (n <= 14) return 'm';
  if (n <= 18) return 'l';
  return 'xl';
}

export interface OracleCardProps {
  /** Any of the 78 cards (a minor needs no text module to be shown). */
  card: CardFace | null;
  locale: Locale;
  faceUp: boolean;
  size: CardSize;
  /** Accessible name. Required because the art carries no text. */
  label: string;
  onActivate?: () => void;
  /** Plays the flip/sheen when the card turns face up during this mount. */
  animated?: boolean;
  /** Title and numeral inside the card frame (hidden on small sizes). */
  inscription?: boolean;
  dimmed?: boolean;
  disabled?: boolean;
}

/**
 * A two-sided card with a real 3D flip (transform/opacity only).
 * Titles and numerals are rendered from localized content, never baked into the art.
 */
export function OracleCard({
  card,
  locale,
  faceUp,
  size,
  label,
  onActivate,
  animated = false,
  inscription = size === 'hero',
  dimmed = false,
  disabled = false,
}: OracleCardProps) {
  const thumb = size === 'grid' || size === 'mini' || size === 'spread';
  const back = useContext(CardBackContext);
  // QG-KA: the back is behind the card while it lies face up (backface-visibility), so its picture
  // is loaded only once the card has lain face down during this mount. A card that only ever shows
  // its face (journal, grimoire, today's card after the reveal) never loads it.
  const [backShown, setBackShown] = useState(!faceUp);
  if (!faceUp && !backShown) setBackShown(true);
  // A card of the day that lies face up turns face down again on a new day (at midnight, or on the
  // return from the background). Its back is fetched before that can happen: a minute before
  // midnight and when the app goes into the background, so the turn never shows an empty back.
  useEffect(() => {
    if (backShown || size !== 'hero') return;
    const show = () => setBackShown(true);
    const timer = window.setTimeout(show, Math.max(0, msUntilNextLocalDay(new Date()) - 60_000));
    const onHidden = () => {
      if (document.visibilityState === 'hidden') show();
    };
    document.addEventListener('visibilitychange', onHidden);
    return () => {
      window.clearTimeout(timer);
      document.removeEventListener('visibilitychange', onHidden);
    };
  }, [backShown, size]);
  const cls = [
    'ocard',
    `ocard--${size}`,
    faceUp ? 'is-up' : '',
    animated ? 'is-animated' : '',
    dimmed ? 'is-dimmed' : '',
    onActivate && !disabled ? 'is-interactive' : '',
  ]
    .filter(Boolean)
    .join(' ');

  const inner = (
    <span className="ocard__inner">
      <span className="ocard__face ocard__back">
        {backShown ? (
          <img
            src={backSrc(back, thumb)}
            alt=""
            draggable={false}
            decoding="async"
            loading={size === 'hero' ? 'eager' : 'lazy'}
            fetchPriority={size === 'hero' && !faceUp ? 'high' : undefined}
          />
        ) : null}
      </span>
      <span className="ocard__face ocard__front">
        {card ? (
          <>
            <img
              src={cardSrc(card.assetId, thumb)}
              alt=""
              draggable={false}
              decoding="async"
              loading={size === 'hero' ? 'eager' : 'lazy'}
              fetchPriority={size === 'hero' && faceUp ? 'high' : undefined}
            />
            {inscription ? (
              <>
                {card.suit ? (
                  // E25 (KA1): a minor shows its number with the sign of its suit, a court card only the sign.
                  <span className={`ocard__num ocard__num--minor${(card.rank ?? card.order) > 10 ? ' is-court' : ''}`} aria-hidden="true">
                    {(card.rank ?? card.order) <= 10 ? <span className="ocard__rank">{card.rank ?? card.order}</span> : null}
                    <SuitGlyph suit={card.suit} className="ocard__suit" />
                  </span>
                ) : (
                  <span className="ocard__num" data-len={Math.min(toRoman(card.order).length, 5)} aria-hidden="true">
                    {toRoman(card.order)}
                  </span>
                )}
                <span className="ocard__title" data-fit={titleFit(card.title[locale])} aria-hidden="true">
                  {card.title[locale]}
                </span>
              </>
            ) : (
              <>
                {card.suit ? (
                  // Small sizes: the sign of the suit takes the place of the star seal (E25, KA1).
                  <SuitGlyph suit={card.suit} className="ocard__seal-suit" />
                ) : (
                  <span className="ocard__seal" aria-hidden="true" />
                )}
                <span className="ocard__mark" aria-hidden="true" />
              </>
            )}
            <span className="ocard__sheen" aria-hidden="true" />
          </>
        ) : null}
      </span>
    </span>
  );

  if (onActivate) {
    return (
      <button type="button" className={cls} aria-label={label} onClick={onActivate} disabled={disabled}>
        {inner}
      </button>
    );
  }
  // Decorative thumbnails (label "") sit inside an element that already names the card.
  if (!label) {
    return (
      <span className={cls} aria-hidden="true">
        {inner}
      </span>
    );
  }
  return (
    <span className={cls} role="img" aria-label={label}>
      {inner}
    </span>
  );
}
