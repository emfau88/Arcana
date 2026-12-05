/**
 * Card page of a minor (KA5, MINOR_ARCANA_PLAN §5): what stage 1 gives, below the card. The picture
 * text of its suit module and the own words written to this card. No level, no study, no lens: a
 * minor has none of them yet (stage 3), and nothing empty stands in for them (plan §2).
 * Its own chunk, like the layers of a major.
 */
import { factsOf, useApp } from '../../app/store.tsx';
import { useModules } from '../../app/useModules.ts';
import { findMinor } from '../../content/minor.ts';
import { minorModuleId, minorPage } from '../../content/modules/minor-keys.ts';
import { dateFromKey } from '../../domain/clock.ts';
import { journalItems } from '../../domain/journal.ts';
import { formatDate } from '../../i18n/index.ts';
import { useScreenText } from '../../i18n/screens.ts';
import './card-page.css';

export default function MinorLayers({ id }: { id: string }) {
  const { state } = useApp();
  const s = useScreenText().card;
  const locale = state.settings.locale;
  const minor = findMinor(id);
  const moduleId = minor ? minorModuleId(minor.suit) : null;
  const { status, retry } = useModules(moduleId ? [moduleId] : []);
  if (!minor || !moduleId) return null;
  const page = minorPage(state.modules[moduleId], id);
  const own = journalItems(factsOf(state)).filter((i) => i.text && i.cardIds.includes(id));

  return (
    <div className="card-layers">
      {status === 'error' ? (
        <div className="panel card-layer">
          <p className="muted">{s.textsMissing}</p>
          <button type="button" className="text-link" onClick={retry}>
            {s.retry}
          </button>
        </div>
      ) : null}
      {page ? (
        <section className="panel card-layer">
          <h2 className="panel__label">{s.picture}</h2>
          <p className="card-layer__text">{page.image}</p>
        </section>
      ) : null}
      {own.length > 0 ? (
        <section className="panel card-layer">
          <h2 className="panel__label">{s.notes}</h2>
          <ul className="card-layer__notes">
            {own.map((i) => (
              <li key={i.key}>
                <span className="small muted">{formatDate(dateFromKey(i.dateKey), locale)}</span>
                <p className="italic-serif">{i.text}</p>
              </li>
            ))}
          </ul>
        </section>
      ) : null}
    </div>
  );
}
