/**
 * Share preview (V04.7, PRODUCT_SYSTEMS J2 and since V06.6 J4, IA #/share/:template): the archetype
 * card or the life path number drawn on this device in Story or Post format, then handed to the
 * system share sheet (S-16). The models hold content only (name, essence, strengths; number,
 * keywords, essence), never answers, notes, dates or the calculation.
 */
import { useEffect, useState } from 'react';
import type { ParsedRoute, ShareTemplate } from '../../app/router.ts';
import { useApp } from '../../app/store.tsx';
import { useModules } from '../../app/useModules.ts';
import { getArchetype } from '../../content/index.ts';
import { numerology } from '../../domain/numerology.ts';
import { isArchetypeId } from '../../domain/types.ts';
import { useScreenText } from '../../i18n/screens.ts';
import { fmt } from '../../i18n/index.ts';
import { archetypeShareModel, isComplete, lifeNumberShareModel, SHARE_SIZE, type ShareFormat, type ShareModel } from '../../share/model.ts';
import { useToast } from '../../ui/feedback.tsx';
import { Flank } from '../../ui/Ornaments.tsx';
import { DetailHeader, NotFound } from '../grimoire/DetailShell.tsx';
import './share.css';
import { onRadioGroupKey } from '../../ui/radiogroup.ts';

interface Rendered {
  format: ShareFormat;
  blob: Blob;
  url: string;
  ms: number;
}

function blobToDataUrl(blob: Blob): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.onerror = () => reject(reader.error ?? new Error('read failed'));
    reader.readAsDataURL(blob);
  });
}

/** What the image depends on; the same key means the same picture. */
const keyOf = (m: ShareModel, format: ShareFormat) => `${m.template}|${m.template === 'archetype' ? m.archetypeId : m.number}|${m.locale}|${format}`;

export function SharePreview({ template, id, parsed }: { template: ShareTemplate; id: string; parsed: ParsedRoute }) {
  const { t, pack, state, tx } = useApp();
  const s = useScreenText();
  const toast = useToast();
  const isNumber = template === 'number';
  const { status } = useModules(isNumber ? ['numbers'] : ['archetypes']);
  const locale = state.settings.locale;
  const archetypeId = isNumber ? null : id === '' ? (state.profile?.archetypeId ?? null) : isArchetypeId(id) ? id : null;
  const birthDate = isNumber ? state.personal?.birthDate : undefined;
  const life = birthDate ? numerology(birthDate, state.todayKey).lifePath.value : null;
  const [format, setFormat] = useState<ShareFormat>('story');
  const [rendered, setRendered] = useState<Rendered | null>(null);
  const [failed, setFailed] = useState(false);
  const [busy, setBusy] = useState(false);

  const model: ShareModel | null =
    status !== 'ready'
      ? null
      : archetypeId
        ? archetypeShareModel(pack, archetypeId, locale, (k) => tx('archetypes', k))
        : life !== null
          ? lifeNumberShareModel(life, locale, life > 9 ? s.share.masterLabel : s.share.numberLabel, (k) => tx('numbers', k))
          : null;
  const modelKey = model && isComplete(model) ? keyOf(model, format) : null;

  useEffect(() => {
    if (!modelKey || !model) return;
    let live = true;
    // The renderer (canvas, fonts, 1024 px portrait) loads only when someone opens this page.
    // The preview is a data: URL because the CSP allows images only from 'self' and data:.
    import('../../share/render.ts')
      .then((r): Promise<{ blob: Blob; ms: number }> => (model.template === 'archetype' ? r.renderArchetypeCard(model, format) : r.renderLifeNumberCard(model, format)))
      .then(async (r) => {
        const url = await blobToDataUrl(r.blob);
        if (live) {
          setFailed(false);
          setRendered({ format, blob: r.blob, url, ms: r.ms });
        }
      })
      .catch(() => {
        if (live) setFailed(true);
      });
    return () => {
      live = false;
    };
    // modelKey captures everything the image depends on.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [modelKey]);

  if (!isNumber && id !== '' && !isArchetypeId(id)) return <NotFound parsed={parsed} />;

  const name = archetypeId ? getArchetype(pack, archetypeId).name[locale] : life !== null ? `${s.share.numberLabel} ${life}` : '';
  const available = isNumber ? life !== null : archetypeId !== null;
  const current = rendered && rendered.format === format ? rendered : null;
  const size = SHARE_SIZE[format];

  const share = async () => {
    if (!current || !available) return;
    setBusy(true);
    try {
      const { shareImage } = await import('../../share/share.ts');
      const file = isNumber ? `arcana-life-number-${life}-${format}.png` : `arcana-${archetypeId}-${format}.png`;
      const outcome = await shareImage(current.blob, file, `${t.common.appName} · ${name}`);
      if (outcome === 'downloaded') toast(s.share.downloaded);
    } catch {
      toast(s.share.failed, 'error');
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="screen detail share-page">
      <DetailHeader parsed={parsed} />
      <header className="screen-head">
        <Flank className="screen-head__flank">{s.share.eyebrow}</Flank>
        <h1 className="display h1" tabIndex={-1}>
          {isNumber ? s.share.numberTitle : s.share.title}
        </h1>
        {name && !isNumber ? <p className="muted">{name}</p> : null}
      </header>

      {!available ? (
        <div className="empty">
          <p className="muted">{isNumber ? s.share.numberUnavailable : s.share.unavailable}</p>
        </div>
      ) : (
        <>
          <div className="segmented share-page__formats" role="radiogroup" onKeyDown={onRadioGroupKey} aria-label={s.share.formatLabel}>
            {(['story', 'feed'] as const).map((f) => (
              <button key={f} type="button" role="radio" aria-checked={format === f} onClick={() => setFormat(f)}>
                {f === 'story' ? s.share.story : s.share.feed}
              </button>
            ))}
          </div>

          <figure
            className={`share-page__preview share-page__preview--${format}`}
            style={{ aspectRatio: `${size.width} / ${size.height}` }}
            data-export-ms={current ? current.ms : undefined}
            aria-busy={!current && !failed}
          >
            {current ? (
              <img
                src={current.url}
                alt={isNumber ? fmt(s.share.numberPreviewAlt, { n: life ?? '' }) : fmt(s.share.previewAlt, { name })}
                width={size.width}
                height={size.height}
              />
            ) : (
              <figcaption className="small" role="status">
                {failed ? s.share.failed : s.share.preparing}
              </figcaption>
            )}
          </figure>

          <button type="button" className="btn btn--primary btn--block" onClick={() => void share()} disabled={!current || busy}>
            {s.share.action}
          </button>
          <p className="small share-page__privacy">{isNumber ? s.share.numberPrivacy : s.share.privacy}</p>
        </>
      )}
    </div>
  );
}
