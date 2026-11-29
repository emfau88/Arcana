import { useEffect, useState } from 'react';
import { navigate } from '../../app/router.ts';
import { factsOf, useApp } from '../../app/store.tsx';
import { journeyDaysSinceBackup, lastBackup } from '../../domain/backup-reminder.ts';
import { fmt } from '../../i18n/index.ts';
import { useScreenText } from '../../i18n/screens.ts';

/**
 * V07.3: after every 30 journey days without a backup, one quiet hint on "Heute" (A6, IA §5.7).
 * It marks itself as seen when it shows, stays for that day and then rests until the next 30 days.
 * No pressure: it names what a backup keeps and where the reminder can be switched off.
 */
export function BackupHint({ hintKey }: { hintKey: string }) {
  const { t, state, actions } = useApp();
  const b = useScreenText().backup;
  const [closed, setClosed] = useState(false);
  useEffect(() => {
    actions.markSeen(hintKey).catch(() => undefined);
  }, [hintKey, actions]);
  if (closed) return null;
  const n = journeyDaysSinceBackup(factsOf(state));
  return (
    <section className="panel backup-hint rise" aria-labelledby="backup-hint-title">
      <h2 id="backup-hint-title" className="panel__label">
        {b.hintTitle}
      </h2>
      <p>{fmt(lastBackup(state.events) ? b.hint : b.hintFirst, { n })}</p>
      <p className="small muted">{b.hintOff}</p>
      <div className="milestone-moment__actions">
        <button type="button" className="btn btn--ghost" onClick={() => navigate('/me/backup?from=/today')}>
          {b.hintOpen}
        </button>
        <button type="button" className="btn btn--quiet" onClick={() => setClosed(true)}>
          {t.common.close}
        </button>
      </div>
    </section>
  );
}
