/**
 * Neumond-Intention and Vollmond-Reflexion on the moon page (0.9.0 Bulk 4, PRODUCT_SYSTEMS I4).
 * One panel that knows where the cycle stands (src/domain/moon-journal.ts): it invites, guides
 * through three short steps, saves a journal entry with the cycle's id, and then shows the words.
 * Nothing is counted and nothing is lost by skipping a moon.
 */
import { useEffect, useRef, useState } from 'react';
import { navigate } from '../../app/router.ts';
import { useApp } from '../../app/store.tsx';
import { ENTRY_MAX } from '../../domain/journal.ts';
import { moonJournalDay, type MoonWindow } from '../../domain/moon-journal.ts';
import { fmt } from '../../i18n/index.ts';
import type { MoonMessages } from '../../i18n/moon.ts';
import { useToast } from '../../ui/feedback.tsx';
import { MoonDisc } from './MoonDisc.tsx';

type Long = Intl.DateTimeFormat;
const noonOf = (key: string) => {
  const [y, m, d] = key.split('-').map(Number);
  return new Date(y!, m! - 1, d!, 12);
};

export function MoonJournal({ mt, long, south, from }: { mt: MoonMessages; long: Long; south: boolean; from: string }) {
  const { state, tx } = useApp();
  const day = moonJournalDay(state.todayKey, state.journal);
  const [flow, setFlow] = useState<MoonWindow | null>(null);
  const [justSaved, setJustSaved] = useState<MoonWindow | null>(null);
  const date = (key: string) => long.format(noonOf(key));
  const full = date(day.fullMoonKey);
  const intentionWindow = day.window === 'intention';
  const label = intentionWindow ? mt.intention : mt.reflection;

  let body;
  if (flow) {
    body = (
      <MoonFlow
        win={flow}
        mt={mt}
        cycleId={day.cycle.id}
        intention={day.intention?.text ?? null}
        onCancel={() => setFlow(null)}
        onSaved={() => {
          setJustSaved(flow);
          setFlow(null);
        }}
      />
    );
  } else if (intentionWindow && day.intention) {
    body = (
      <>
        <p className="moon-journal__caption">{mt.intentionYours}</p>
        <blockquote className="moon-journal__quote">{day.intention.text}</blockquote>
        <p className="small moon-journal__then">{justSaved === 'intention' ? fmt(tx('moon', 'flow.intention.close'), { date: full }) : fmt(mt.intentionThen, { date: full })}</p>
        <JournalLink mt={mt} from={from} />
      </>
    );
  } else if (intentionWindow) {
    body = (
      <>
        <p>{state.todayKey === day.newMoonKey ? fmt(mt.intentionToday, { full }) : fmt(mt.intentionOpen, { date: date(day.newMoonKey), full })}</p>
        <button type="button" className="btn btn--primary btn--block" onClick={() => setFlow('intention')}>
          {mt.intentionStart}
        </button>
      </>
    );
  } else if (day.reflection) {
    body = (
      <>
        <p className="moon-journal__caption">{mt.reflectionYours}</p>
        <blockquote className="moon-journal__quote">{day.reflection.text}</blockquote>
        <p className="small moon-journal__then">{justSaved === 'reflection' ? tx('moon', 'flow.reflection.close') : fmt(mt.nextCycle, { date: date(day.nextNewMoonKey) })}</p>
        <JournalLink mt={mt} from={from} />
      </>
    );
  } else {
    body = (
      <>
        <p>{state.todayKey === day.fullMoonKey ? mt.reflectionToday : fmt(mt.reflectionOpen, { date: full })}</p>
        {day.intention ? (
          <>
            <p className="moon-journal__caption">{mt.intentionWas}</p>
            <blockquote className="moon-journal__quote">{day.intention.text}</blockquote>
          </>
        ) : null}
        <button type="button" className="btn btn--primary btn--block" onClick={() => setFlow('reflection')}>
          {mt.reflectionStart}
        </button>
      </>
    );
  }

  return (
    <section className="panel panel--brass moon-journal" aria-labelledby="moon-journal">
      <h2 id="moon-journal" className="panel__label">
        <MoonDisc fraction={intentionWindow ? 0 : 1} waxing size={18} south={south} /> {label}
      </h2>
      {body}
    </section>
  );
}

function JournalLink({ mt, from }: { mt: MoonMessages; from: string }) {
  return (
    <button type="button" className="text-link moon-journal__link" onClick={() => navigate(`/grimoire/journal?from=${from}`)}>
      {mt.toJournal} <span aria-hidden="true">›</span>
    </button>
  );
}

/** Three steps from the module `moon`; the third holds the writing field. */
function MoonFlow({
  win,
  mt,
  cycleId,
  intention,
  onCancel,
  onSaved,
}: {
  win: MoonWindow;
  mt: MoonMessages;
  cycleId: string;
  intention: string | null;
  onCancel: () => void;
  onSaved: () => void;
}) {
  const { actions, t, tx } = useApp();
  const toast = useToast();
  const [step, setStep] = useState(1);
  const [draft, setDraft] = useState('');
  const [busy, setBusy] = useState(false);
  const stepRef = useRef<HTMLParagraphElement>(null);
  const kind = win === 'intention' ? 'moon-intention' : 'moon-reflection';
  const first = win === 'reflection' && intention === null ? 'flow.reflection.1.none' : `flow.${win}.1`;
  const text = step === 1 ? tx('moon', first) : tx('moon', `flow.${win}.${step}`);
  const fieldId = `moon-flow-${win}`;

  // each step moves the reading position to its text, so a screen reader hears the new step
  useEffect(() => {
    if (step > 1) stepRef.current?.focus();
  }, [step]);

  const save = async () => {
    if (busy || draft.trim().length === 0) return;
    setBusy(true);
    try {
      await actions.writeJournalEntry(kind, draft, { moonCycle: cycleId });
      toast(mt.saved);
      onSaved();
    } catch {
      toast(t.errors.writeFailed, 'error');
      setBusy(false);
    }
  };

  return (
    <div className="moon-flow">
      <p className="small moon-flow__step">{fmt(mt.step, { n: step })}</p>
      {win === 'reflection' && step === 1 && intention !== null ? (
        <>
          <p className="moon-journal__caption">{mt.intentionWas}</p>
          <blockquote className="moon-journal__quote">{intention}</blockquote>
        </>
      ) : null}
      <p ref={stepRef} tabIndex={-1} className="moon-flow__text">
        {text}
      </p>
      {step === 3 ? (
        <>
          <label className="sr-only" htmlFor={fieldId}>
            {win === 'intention' ? mt.intentionField : mt.reflectionField}
          </label>
          <textarea id={fieldId} className="note__field" value={draft} maxLength={ENTRY_MAX} rows={3} onChange={(e) => setDraft(e.target.value)} />
        </>
      ) : null}
      <div className="moon-flow__actions">
        <button type="button" className="btn btn--ghost" onClick={() => (step === 1 ? onCancel() : setStep(step - 1))} disabled={busy}>
          {step === 1 ? mt.cancel : mt.back}
        </button>
        {step < 3 ? (
          <button type="button" className="btn btn--primary" onClick={() => setStep(step + 1)}>
            {mt.next}
          </button>
        ) : (
          <button type="button" className="btn btn--primary" onClick={() => void save()} disabled={busy || draft.trim().length === 0}>
            {mt.save}
          </button>
        )}
      </div>
    </div>
  );
}
