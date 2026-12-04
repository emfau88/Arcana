import type { CardFace } from '../content/cards-any.ts';
import { findMinor, type MinorSuit } from '../content/minor.ts';
import { toRoman } from '../i18n/index.ts';

/**
 * The four signs of the minor arcana (KA1, E25): cup, wand, sword and coin, in the line style of the
 * ornaments (inline SVG, stroke in the current colour, no image file). The only place they are drawn.
 */
const PATHS: Readonly<Record<MinorSuit, readonly string[]>> = {
  cups: ['M6 3.5h12c0 5.4-2.6 8.6-6 8.6s-6-3.2-6-8.6z', 'M12 12.1v6.4', 'M8 20.5c1.2-1.4 2.5-2 4-2s2.8.6 4 2z'],
  wands: ['M12 21V3', 'M12 7.5c2.3-.4 3.6-1.9 3.9-4', 'M12 11c-2.3-.4-3.6-1.9-3.9-4', 'M10.4 21h3.2'],
  swords: ['M12 2.5l1.7 2.6v10.4h-3.4V5.1z', 'M7.2 15.5h9.6', 'M12 15.5v3.6', 'M12 21.6a1.25 1.25 0 1 0 0-2.5a1.25 1.25 0 1 0 0 2.5z'],
  coins: ['M12 20.6a8.6 8.6 0 1 0 0-17.2a8.6 8.6 0 1 0 0 17.2z', 'M12 6.8l2.9 9-7.6-5.6h9.4l-7.6 5.6z'],
};

export function SuitGlyph({ suit, className }: { suit: MinorSuit; className?: string }) {
  return (
    <svg className={`suit-glyph ${className ?? ''}`} viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
      {PATHS[suit].map((d) => (
        <path key={d} d={d} />
      ))}
    </svg>
  );
}

/**
 * The number of a card as text and sign: the Roman numeral of a major; for a minor its number with
 * the sign of the suit, a court card only the sign (E25). Used wherever a card's numeral stands
 * beside its title. `order` is the stored number (a major's order, a minor's rank).
 */
export function CardNumeral({ card }: { card: Pick<CardFace, 'order' | 'suit' | 'rank'> }) {
  if (!card.suit) return <>{toRoman(card.order)}</>;
  const rank = card.rank ?? card.order;
  return (
    <span className="card-numeral">
      {rank <= 10 ? <span>{rank}</span> : null}
      <SuitGlyph suit={card.suit} />
    </span>
  );
}

/** The numeral of a stored card (history keeps its own number and title): by id, a minor or a major. */
export function StoredCardNumeral({ id, order }: { id: string; order: number }) {
  const minor = findMinor(id);
  return <CardNumeral card={minor ?? { order }} />;
}
