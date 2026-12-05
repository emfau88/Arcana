import type { CardFace } from '../content/cards-any.ts';
import { findMinor, type MinorSuit } from '../content/minor.ts';
import { toRoman } from '../i18n/index.ts';
import { SUIT_PATHS as PATHS } from './suit-paths.ts';

/** The sign of a suit (KA1, E25) as inline SVG in the current colour; paths in `suit-paths.ts`. */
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
