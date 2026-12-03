/**
 * 0.9.3 (PREMIUM_PLAN §7): the quiet mark on content that belongs to ARCANA Premium, shown to
 * people who own it. A small star and the word, no colour field and no banner. It stands in the
 * heading of a Premium panel or beside a Premium entry of a list, never inside a running reading
 * or ritual.
 */
import { useScreenText } from '../i18n/screens.ts';
import { StarGlyph } from './Ornaments.tsx';

export function PremiumMark({ inline = false }: { inline?: boolean }) {
  const s = useScreenText();
  return (
    <span className={`premium-mark${inline ? ' premium-mark--inline' : ''}`}>
      <StarGlyph size={8} />
      {s.edition.spreadTag}
    </span>
  );
}
