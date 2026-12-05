/**
 * Share preview (V04.7; IA #/share/:template): a share card drawn on this device in Story or Post
 * format, then handed to the system share sheet (S-16). What a card shows, needs and is called comes
 * from the template table (share/templates.ts, V07.1, audit F-06); the models hold published
 * content, ids and counts only, never answers, notes, places, the birth date or a calculation.
 */
import { useEffect, useState } from 'react';
import type { ParsedRoute, ShareTemplate } from '../../app/router.ts';
import { useApp } from '../../app/store.tsx';
import { useModules } from '../../app/useModules.ts';
import { useRatingAsk } from '../../app/useRatingAsk.ts';
import { useScreenText } from '../../i18n/screens.ts';
import { isComplete, SHARE_SIZE, type ShareFormat } from '../../share/model.ts';
import { TEMPLATES } from '../../share/templates.ts';
import { useToast } from '../../ui/feedback.tsx';
import { Flank } from '../../ui/Ornaments.tsx';
import { onRadioGroupKey } from '../../ui/radiogroup.ts';
import { DetailHeader, NotFound } from '../grimoire/DetailShell.tsx';
import './share.css';

interface Rendered {
  key: string;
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

export function SharePreview({ template, id, parsed }: { template: ShareTemplate; id: string; parsed: ParsedRoute }) {
  const { t, pack, state, tx } = useApp();
  const s = useScreenText().share;
  const toast = useToast();
  const askForRating = useRatingAsk();
  const def = TEMPLATES[template];
  const { status } = useModules([...def.modules, ...(def.moreModules?.(state) ?? [])]);
  const [format, setFormat] = useState<ShareFormat>('story');
  const [showDate, setShowDate] = useState(false);
  const [rendered, setRendered] = useState<Rendered | null>(null);
  const [failed, setFailed] = useState(false);
  const [busy, setBusy] = useState(false);

  const invalid = def.invalidId(id);
  const model = invalid || status !== 'ready' ? null : def.build({ state, pack, tx, s, id, showDate });
  // Until the texts are there the model is incomplete: nothing is drawn and nothing can be shared.
  const modelKey = model && isComplete(model) ? `${template}|${def.key(model)}|${format}` : null;

  useEffect(() => {
    if (!modelKey || !model) return;
    let live = true;
    // The renderer (canvas, fonts, pictures) loads only when someone opens this page.
    // The preview is a data: URL because the CSP allows images only from 'self' and data:.
    import('../../share/render.ts')
      .then((r) => def.render(r, model, format))
      .then(async (r) => {
        const url = await blobToDataUrl(r.blob);
        if (live) {
          setFailed(false);
          setRendered({ key: modelKey, blob: r.blob, url, ms: r.ms });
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

  if (invalid) return <NotFound parsed={parsed} />;

  // Before the module is loaded the page cannot know yet whether there is something to share.
  const available = status !== 'ready' || model !== null;
  const current = rendered && rendered.key === modelKey ? rendered : null;
  const size = SHARE_SIZE[format];
  const subtitle = model && def.subtitle ? def.subtitle(model) : '';

  const share = async () => {
    if (!current || !model) return;
    setBusy(true);
    try {
      const { shareImage } = await import('../../share/share.ts');
      const outcome = await shareImage(current.blob, def.fileName(model, format), `${t.common.appName} · ${def.shareTitle(model, s)}`);
      if (outcome === 'downloaded') toast(s.downloaded);
      // 0.9.3: after a picture was handed on, the rating request may follow.
      else if (outcome === 'shared') askForRating();
    } catch {
      toast(s.failed, 'error');
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="screen detail share-page">
      <DetailHeader parsed={parsed} />
      <header className="screen-head">
        <Flank className="screen-head__flank">{s.eyebrow}</Flank>
        <h1 className="display h1" tabIndex={-1}>
          {def.title(s)}
        </h1>
        {subtitle ? <p className="muted">{subtitle}</p> : null}
      </header>

      {!available ? (
        <div className="empty">
          <p className="muted">{def.unavailable(s)}</p>
        </div>
      ) : (
        <>
          <div className="segmented share-page__formats" role="radiogroup" onKeyDown={onRadioGroupKey} aria-label={s.formatLabel}>
            {(['story', 'feed'] as const).map((f) => (
              <button key={f} type="button" role="radio" aria-checked={format === f} onClick={() => setFormat(f)}>
                {f === 'story' ? s.story : s.feed}
              </button>
            ))}
          </div>

          {def.dateOption ? (
            <label className="share-page__option">
              <input type="checkbox" checked={showDate} onChange={(e) => setShowDate(e.target.checked)} />
              <span>{s.dateOption}</span>
            </label>
          ) : null}

          <figure
            className={`share-page__preview share-page__preview--${format}`}
            style={{ aspectRatio: `${size.width} / ${size.height}` }}
            data-export-ms={current ? current.ms : undefined}
            aria-busy={!current && !failed}
          >
            {current && model ? (
              <img src={current.url} alt={def.alt(model, s)} width={size.width} height={size.height} />
            ) : (
              <figcaption className="small" role="status">
                {failed ? s.failed : s.preparing}
              </figcaption>
            )}
          </figure>

          <button type="button" className="btn btn--primary btn--block" onClick={() => void share()} disabled={!current || busy}>
            {s.action}
          </button>
          <p className="small share-page__privacy">{def.privacy(s)}</p>
        </>
      )}
    </div>
  );
}
