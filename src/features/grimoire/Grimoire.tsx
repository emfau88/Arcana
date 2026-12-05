import { cardFace, cardLabel, storedCardLabel } from '../../content/cards-any.ts';
import { findMinor } from '../../content/minor.ts';
import { minorModuleId, minorPage } from '../../content/modules/minor-keys.ts';
import { useModules } from '../../app/useModules.ts';
import { CardNumeral, StoredCardNumeral } from '../../ui/SuitGlyph.tsx';
import { lazy, Suspense, useEffect, useState } from 'react';
import { navigate, type ParsedRoute } from '../../app/router.ts';
import { factsOf, useApp } from '../../app/store.tsx';
import { findCard } from '../../content/index.ts';
import { dateFromKey } from '../../domain/clock.ts';
import { lensArchetypeOf } from '../../domain/lens.ts';
import { buildHistory, deriveCollection } from '../../domain/oracle.ts';
import { levelSeenKey } from '../../domain/book.ts';
import { cardEncounters, cardLevel } from '../../domain/progress.ts';
import { fmt, formatDate } from '../../i18n/index.ts';
import { Divider, useToast } from '../../ui/feedback.tsx';
import { Flank } from '../../ui/Ornaments.tsx';
import { IconCandle, IconEye, IconQuill, IconSparkle } from '../../ui/Icons.tsx';
import { OracleCard } from '../../ui/OracleCard.tsx';
import { Interpretation, savedSpread, Spread } from '../oracle/Oracle.tsx';
import { DetailHeader, NotFound } from './DetailShell.tsx';

const toDate = (iso: string) => new Date(iso);

/* ------------------------------------------------------------- Card detail */

const CardLayers = lazy(() => import('../cards/CardLayers.tsx'));
/** KA5: the page of a minor (picture text, own words), its own chunk as well. */
const MinorLayers = lazy(() => import('../cards/MinorLayers.tsx'));
/** G9 (V06.6): the life card mark, its own chunk, fetched only with a birth date. */
const LifeCardMark = lazy(() => import('../pillar/Pillar.tsx').then((m) => ({ default: m.LifeCardMark })));

export function CardDetail({ id, parsed }: { id: string; parsed: ParsedRoute }) {
  const { t, pack, state, actions } = useApp();
  const locale = state.settings.locale;
  // Any of the 78 (KA5): picture and title from core; a minor's texts come with its suit module.
  const card = cardFace(pack, id);
  const minor = findMinor(id);
  const minorModule = minor ? minorModuleId(minor.suit) : null;
  useModules(minorModule ? [minorModule] : []);
  const minorTexts = minorModule ? minorPage(state.modules[minorModule], id) : null;
  const essence = minor ? minorTexts?.essence : findCard(pack, id)?.essence[locale];
  const entry = deriveCollection(state.dailies, state.readings).get(id);
  const level = cardLevel(cardEncounters(factsOf(state)).get(id));
  const seenKey = levelSeenKey(id, level);
  const seen = state.seen.some((f) => f.key === seenKey);
  // Opening the card page settles its "new" glow in the cards chapter (E2).
  useEffect(() => {
    if (level > 0 && !seen) void actions.markSeen(seenKey).catch(() => undefined);
  }, [level, seen, seenKey, actions]);
  if (!card || !entry) return <NotFound parsed={parsed} />;
  const history = buildHistory(state.dailies, state.readings).filter((h) =>
    h.kind === 'daily' ? h.record.cardId === id : h.reading.cardIds.includes(id),
  );
  return (
    <div className="screen detail">
      <DetailHeader parsed={parsed} />
      <div className="card-stage is-revealed">
        <span className="card-stage__aura" aria-hidden="true" />
        <OracleCard card={card} locale={locale} faceUp size="hero" label={cardLabel(card, locale)} />
      </div>
      <div className="today__title">
        <p className="today__numeral">
          <CardNumeral card={card} />
        </p>
        <h1 className="display h1" tabIndex={-1}>
          {card.title[locale]}
        </h1>
        {essence ? <p className="italic-serif today__essence">{essence}</p> : null}
        {minorTexts?.keywords ? <Keywords text={minorTexts.keywords} /> : null}
        <p className="small">{fmt(t.grimoire.firstSeen, { date: formatDate(toDate(entry.firstSeenAt), locale) })}</p>
      </div>
      <Suspense fallback={null}>{minor ? <MinorLayers id={id} /> : <CardLayers id={id} />}</Suspense>
      <Divider />
      <section>
        <h2 className="panel__label">{t.detail.appearances}</h2>
        <ul className="history">
          {state.personal?.birthDate ? (
            <Suspense fallback={null}>
              <LifeCardMark id={id} />
            </Suspense>
          ) : null}
          {history.map((h) => {
            const isDaily = h.kind === 'daily';
            const to = isDaily ? `/grimoire/day/${h.record.dateKey}?from=/grimoire` : `/grimoire/reading/${h.reading.id}?from=/grimoire`;
            const date = isDaily ? formatDate(dateFromKey(h.record.dateKey), locale) : formatDate(toDate(h.reading.createdAt), locale);
            return (
              <li key={isDaily ? h.record.dateKey : h.reading.id}>
                <button type="button" className="history__row history__row--compact" onClick={() => navigate(to)}>
                  <span className="history__text">
                    <span className="eyebrow">{isDaily ? t.grimoire.daily : t.grimoire.reading}</span>
                    <span className="history__title">{isDaily ? h.record.content.themeLabel : h.reading.content.themeLabel}</span>
                    <span className="small">{date}</span>
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </section>
    </div>
  );
}

/** Three key words of a minor under its name, set like the key words on "Heute" (KA5). */
function Keywords({ text }: { text: string }) {
  return (
    <p className="today__keywords">
      {text.split(' · ').map((k, i) => (
        <span key={k}>
          {i > 0 ? (
            <>
              <span className="sr-only">, </span>
              <span className="today__kw-sep" aria-hidden="true">
                {' ✦ '}
              </span>
            </>
          ) : null}
          {k}
        </span>
      ))}
    </p>
  );
}

/* -------------------------------------------------------------- Day detail */

export function DayDetail({ dateKey, parsed }: { dateKey: string; parsed: ParsedRoute }) {
  const { t, pack, state, actions } = useApp();
  const locale = state.settings.locale;
  const record = state.dailies.find((d) => d.dateKey === dateKey);
  if (!record) return <NotFound parsed={parsed} />;
  const card = cardFace(pack, record.cardId) ?? null;
  const c = record.content;
  return (
    <div className="screen detail">
      <DetailHeader parsed={parsed} />
      <header className="screen-head">
        <Flank className="screen-head__flank">
          {t.grimoire.daily} · {formatDate(dateFromKey(record.dateKey), locale)}
        </Flank>
        <span className="chip">{c.themeLabel}</span>
      </header>
      <div className="card-stage is-revealed">
        <span className="card-stage__aura" aria-hidden="true" />
        <OracleCard card={card} locale={record.locale} faceUp size="hero" label={storedCardLabel(record.cardId, c.cardOrder, c.cardTitle)} />
      </div>
      <div className="today__title">
        <p className="today__numeral">
          <StoredCardNumeral id={record.cardId} order={c.cardOrder} />
        </p>
        <h1 className="display h1" tabIndex={-1}>
          {c.cardTitle}
        </h1>
        <p className="italic-serif today__essence">{c.essence}</p>
      </div>
      <Divider />
      <div className="panel-stack">
        <section className="panel panel--brass">
          <h2 className="panel__label">
            <IconSparkle size={16} /> {t.today.message}
          </h2>
          <p className="today__message">{c.message}</p>
        </section>
        {c.lens ? (
          <section className="panel">
            <h2 className="panel__label">{lensArchetypeOf(record) === record.archetypeId ? t.today.lens : t.today.lensComplement}</h2>
            <p>{c.lens}</p>
          </section>
        ) : null}
        <section className="panel">
          <h2 className="panel__label">
            <IconEye size={16} /> {t.today.reflection}
          </h2>
          <p className="italic-serif today__question">{c.reflection}</p>
        </section>
        <section className="panel">
          <h2 className="panel__label">
            <IconCandle size={16} /> {t.today.ritual}
          </h2>
          <p>{c.ritual}</p>
        </section>
        <p className="small detail__original">
          {fmt(t.detail.original, { date: formatDate(dateFromKey(record.dateKey), locale) })}
          {record.locale !== locale ? ` · ${fmt(t.today.storedLocale, { lang: t.languageNames[record.locale] })}` : ''}
        </p>
        <NoteEditor key={record.dateKey} initial={record.note} onSave={(note) => actions.updateDailyNote(record.dateKey, note)} />
      </div>
    </div>
  );
}

/* ---------------------------------------------------------- Reading detail */

export function ReadingDetail({ id, parsed }: { id: string; parsed: ParsedRoute }) {
  const { t, state, actions } = useApp();
  const locale = state.settings.locale;
  const reading = state.readings.find((r) => r.id === id);
  if (!reading) return <NotFound parsed={parsed} />;
  return (
    <div className="screen detail">
      <DetailHeader parsed={parsed} />
      <header className="screen-head">
        <Flank className="screen-head__flank">
          {t.grimoire.reading} · {formatDate(toDate(reading.createdAt), locale)}
        </Flank>
        <h1 className="display h2" tabIndex={-1}>
          {reading.content.themeLabel}
        </h1>
      </header>
      <Spread {...savedSpread(reading)} />
      <Interpretation content={reading.content} />
      <p className="small detail__original">
        {fmt(t.detail.original, { date: formatDate(toDate(reading.createdAt), locale) })}
        {reading.locale !== locale ? ` · ${fmt(t.today.storedLocale, { lang: t.languageNames[reading.locale] })}` : ''}
      </p>
      <NoteEditor key={reading.id} initial={reading.note} onSave={(note) => actions.updateReadingNote(reading.id, note)} />
    </div>
  );
}

/* ------------------------------------------------------------- Note editor */

function NoteEditor({ initial, onSave }: { initial: string; onSave(note: string): Promise<void> }) {
  const { t } = useApp();
  const toast = useToast();
  const [value, setValue] = useState(initial);
  const [saved, setSaved] = useState(initial);
  const [busy, setBusy] = useState(false);
  const dirty = value !== saved;
  const save = async () => {
    setBusy(true);
    try {
      await onSave(value.trim());
      setSaved(value.trim());
      setValue(value.trim());
      toast(t.detail.noteSaved);
    } catch {
      toast(t.errors.writeFailed, 'error');
    } finally {
      setBusy(false);
    }
  };
  return (
    <section className="panel note">
      <label className="panel__label" htmlFor="note-field">
        <IconQuill size={16} /> {t.detail.note}
      </label>
      <textarea
        id="note-field"
        className="note__field"
        value={value}
        maxLength={2000}
        rows={4}
        placeholder={t.detail.notePlaceholder}
        onChange={(e) => setValue(e.target.value)}
      />
      <button type="button" className="btn btn--ghost note__save" onClick={save} disabled={!dirty || busy}>
        {t.detail.saveNote}
      </button>
    </section>
  );
}
