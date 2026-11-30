import { useEffect, useState } from 'react';
import { navigate } from '../../app/router.ts';
import { useApp } from '../../app/store.tsx';
import { useScreenText } from '../../i18n/screens.ts';

/**
 * K8 (V08, MONETIZATION_CONCEPT §2.3): one quiet hint to the Edition on "Heute", on two journey
 * days without a milestone, after the card of the day is revealed. It marks itself as seen when it
 * shows, stays for that day and never returns for that day number. One tap closes it.
 */
export function EditionHint({ hintKey }: { hintKey: string }) {
  const { t, actions } = useApp();
  const s = useScreenText().edition;
  const [closed, setClosed] = useState(false);
  useEffect(() => {
    actions.markSeen(hintKey).catch(() => undefined);
  }, [hintKey, actions]);
  if (closed) return null;
  return (
    <section className="panel backup-hint edition-hint rise" aria-labelledby="edition-hint-title">
      <h2 id="edition-hint-title" className="panel__label">
        {s.entry}
      </h2>
      <p>{s.hint}</p>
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
