import { useState } from 'react';
import { navigate } from '../../app/router.ts';
import { useApp } from '../../app/store.tsx';
import { useModules } from '../../app/useModules.ts';
import { isMinorId } from '../../content/minor.ts';
import { shadowKey } from '../../domain/shadow.ts';
import type { ArchetypeId, CardId } from '../../domain/types.ts';
import { useScreenText } from '../../i18n/screens.ts';
import { PremiumMark } from '../../ui/PremiumMark.tsx';
import { Sigil } from '../../ui/Sigil.tsx';

interface Props {
  /** The archetype whose lens the day uses (on complement days the second voice). */
  archetypeId: ArchetypeId;
  cardId: CardId;
  /** The day speaks through the second voice. */
  complement: boolean;
}

function useShadowText({ archetypeId, cardId, complement }: Props): { title: string; text: string } | null {
  const { tx } = useApp();
  const s = useScreenText().edition;
  // KA8: a minor as daily card has its own table, with the same key per archetype × card.
  const module = isMinorId(cardId) ? 'minor-shadow' : 'shadow';
  const { status } = useModules([module]);
  if (status !== 'ready') return null;
  return { title: complement ? s.shadowComplement : s.shadow, text: tx(module, shadowKey(archetypeId, cardId)) };
}

/**
 * 0.9.3 (PREMIUM_PLAN §5): the shadow of the daily card for people who own ARCANA Premium. A panel
 * of its own after the reading of the day, in the shape of the lens panel it answers.
 */
export function DailyShadow(props: Props) {
  const shadow = useShadowText(props);
  if (!shadow) return null;
  return (
    <section className="panel today__lens today__shadow" aria-labelledby="today-shadow-title">
      <Sigil archetype={props.archetypeId} size={44} />
      <div>
        <h3 id="today-shadow-title" className="panel__label">
          {shadow.title}
          <PremiumMark />
        </h3>
        <p>{shadow.text}</p>
      </div>
    </section>
  );
}

/**
 * K10: the same text as a reading sample on one journey day per week, where Premium can be bought.
 * It stands at the end of the day's page like the quiet Premium hint (K8), and one tap closes it.
 */
export function DailyShadowSample(props: Props) {
  const { t } = useApp();
  const s = useScreenText().edition;
  const shadow = useShadowText(props);
  const [closed, setClosed] = useState(false);
  if (!shadow || closed) return null;
  return (
    <section className="panel backup-hint edition-hint rise" aria-labelledby="shadow-sample-title">
      <h2 id="shadow-sample-title" className="panel__label">
        {s.sample} · {shadow.title}
      </h2>
      <p>{shadow.text}</p>
      <p className="small">{s.shadowRest}</p>
      <div className="milestone-moment__actions">
        <button type="button" className="btn btn--ghost" onClick={() => navigate('/me/edition?from=/today')}>
          {s.open}
        </button>
        <button type="button" className="btn btn--quiet" onClick={() => setClosed(true)}>
          {t.common.close}
        </button>
      </div>
    </section>
  );
}
