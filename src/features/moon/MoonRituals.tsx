/**
 * The rituals of the moon page (0.9.0 Bulk 5, PRODUCT_SYSTEMS I5): the ritual for today's phase
 * and, on request, every ritual a person can see, by family. Six are free; the six of ARCANA
 * Premium appear only with the right `edition.rituals` and are never shown locked (no
 * placeholders). Where Premium can be bought, one quiet line says that there are more (M6).
 */
import { useState } from 'react';
import { navigate } from '../../app/router.ts';
import { useApp } from '../../app/store.tsx';
import { ritualOfDay, RITUAL_FAMILIES, visibleRituals, type MoonRitual } from '../../domain/moon-rituals.ts';
import type { MoonPhaseId } from '../../domain/moon.ts';
import { fmt } from '../../i18n/index.ts';
import type { MoonMessages } from '../../i18n/moon.ts';
import { PremiumMark } from '../../ui/PremiumMark.tsx';

type Part = 'title' | 'body' | 'needs';

export function MoonRituals({ mt, phase, from }: { mt: MoonMessages; phase: MoonPhaseId; from: string }) {
  const { state, tx, has, edition } = useApp();
  const premium = has('edition.rituals');
  const [all, setAll] = useState(false);
  const ritual = ritualOfDay(phase, state.todayKey, premium);
  const text = (r: MoonRitual, part: Part) => tx('moon', `ritual.${r.id}.${part}`);
  const visible = visibleRituals(premium);

  return (
    <section className="panel moon-ritual" aria-labelledby="moon-ritual">
      <h2 id="moon-ritual" className="panel__label">
        {mt.ritualLabel}
      </h2>
      <h3 className="display h3 moon-ritual__title">{text(ritual, 'title')}</h3>
      <p>{text(ritual, 'body')}</p>
      <p className="small moon-ritual__needs">{fmt(mt.ritualNeeds, { needs: text(ritual, 'needs') })}</p>
      <button type="button" className="text-link" aria-expanded={all} onClick={() => setAll(!all)}>
        {all ? mt.ritualsLess : mt.ritualsAll} <span aria-hidden="true">{all ? '‹' : '›'}</span>
      </button>
      {all ? (
        <div className="moon-rituals">
          {RITUAL_FAMILIES.map((family) => (
            <section key={family} className="moon-rituals__family" aria-labelledby={`moon-rituals-${family}`}>
              <h3 id={`moon-rituals-${family}`} className="eyebrow moon-rituals__label">
                {mt.ritualFamilies[family]}
              </h3>
              <ul className="moon-rituals__list">
                {visible
                  .filter((r) => r.family === family)
                  .map((r) => (
                    <li key={r.id} className="moon-rituals__item">
                      <p className="moon-rituals__title">
                        {text(r, 'title')}
                        {r.premium ? <PremiumMark inline /> : null}
                      </p>
                      <p className="small">{text(r, 'body')}</p>
                      <p className="small moon-ritual__needs">{fmt(mt.ritualNeeds, { needs: text(r, 'needs') })}</p>
                    </li>
                  ))}
              </ul>
            </section>
          ))}
          {!premium && edition.canBuy ? (
            <p className="small moon-rituals__more">
              {mt.ritualsPremium}{' '}
              <button type="button" className="text-link" onClick={() => navigate(`/me/edition?from=${from}`)}>
                {mt.premiumOpen} <span aria-hidden="true">›</span>
              </button>
            </p>
          ) : null}
        </div>
      ) : null}
    </section>
  );
}
