import { useEffect, useId, useState } from 'react';
import { useApp } from '../../app/store.tsx';
import { DEFAULT_REMINDER_TIME, isReminderTime, REMINDER_OFFER_KEY } from '../../domain/reminder.ts';
import { fmt } from '../../i18n/index.ts';
import { useScreenText } from '../../i18n/screens.ts';
import { useToast } from '../../ui/feedback.tsx';

/**
 * V07.2 (PRODUCT_SYSTEMS K): the one offer of a daily reminder on "Heute", from journey day 3, in the
 * Android app. It notes itself as seen when it shows and stays for that day. "Yes" asks Android for
 * permission and plans the reminder; "No" stores the choice as off. Either way it never comes again.
 */
export function ReminderOffer() {
  const { t, actions } = useApp();
  const r = useScreenText().reminder;
  const toast = useToast();
  const timeId = useId();
  const [time, setTime] = useState(DEFAULT_REMINDER_TIME);
  const [busy, setBusy] = useState(false);
  useEffect(() => {
    actions.markSeen(REMINDER_OFFER_KEY).catch(() => undefined);
  }, [actions]);

  const answer = async (yes: boolean) => {
    const chosen = isReminderTime(time) ? time : DEFAULT_REMINDER_TIME;
    setBusy(true);
    try {
      const allowed = yes && (await import('../../platform/reminder.ts').then((m) => m.requestReminderPermission()).catch(() => false));
      await actions.setReminder({ on: allowed, time: chosen });
      if (yes) toast(allowed ? fmt(r.set, { time: chosen }) : r.deniedShort);
    } catch {
      toast(t.errors.writeFailed, 'error');
      setBusy(false);
    }
  };

  return (
    <section className="panel reminder-offer rise" aria-labelledby="reminder-offer-title">
      <h2 id="reminder-offer-title" className="panel__label">
        {r.offerTitle}
      </h2>
      <p>{r.offerBody}</p>
      <label className="reminder-offer__time" htmlFor={timeId}>
        <span>{r.time}</span>
        <input id={timeId} type="time" className="time-input" value={time} step={60} onChange={(e) => setTime(e.target.value)} disabled={busy} />
      </label>
      <p className="small muted">{r.offerLater}</p>
      <div className="milestone-moment__actions">
        <button type="button" className="btn btn--ghost" onClick={() => void answer(true)} disabled={busy}>
          {r.yes}
        </button>
        <button type="button" className="btn btn--quiet" onClick={() => void answer(false)} disabled={busy}>
          {r.no}
        </button>
      </div>
    </section>
  );
}
