import { useEffect, useRef, useState, type ChangeEvent } from 'react';
import { navigate, type ParsedRoute } from '../../app/router.ts';
import { checkBackupFile, prepareBackup, type BackupProblem, type CheckedBackup } from '../../app/backup.ts';
import { factsOf, useApp } from '../../app/store.tsx';
import { lastBackup } from '../../domain/backup-reminder.ts';
import { dateFromKey } from '../../domain/clock.ts';
import { journalItems } from '../../domain/journal.ts';
import { journeyDays, type Facts } from '../../domain/progress.ts';
import { fmt, formatDate } from '../../i18n/index.ts';
import { SCREEN_MESSAGES, useScreenText, type ScreenMessages } from '../../i18n/screens.ts';
import { saveBackupFile } from '../../platform/backupFile.ts';
import { ConfirmDialog, useToast } from '../../ui/feedback.tsx';
import { Flank } from '../../ui/Ornaments.tsx';
import { DetailHeader } from '../grimoire/DetailShell.tsx';
import './backup.css';
import { onRadioGroupKey } from '../../ui/radiogroup.ts';

type Texts = ScreenMessages['backup'];
type Counts = { days: number; readings: number; entries: number };
type ReadyFile = Extract<CheckedBackup, { ok: true }>;

/** What the preview counts (IA §5.7): journey days, readings, and own notes and entries with text. */
function countsOf(facts: Facts): Counts {
  return {
    days: journeyDays(facts),
    readings: facts.readings.length,
    entries: journalItems(facts).filter((i) => i.text.trim() !== '').length,
  };
}

function CountList({ counts, b }: { counts: Counts; b: Texts }) {
  return (
    <dl className="backup__counts">
      <div>
        <dt>{b.days}</dt>
        <dd>{counts.days}</dd>
      </div>
      <div>
        <dt>{b.readings}</dt>
        <dd>{counts.readings}</dd>
      </div>
      <div>
        <dt>{b.entries}</dt>
        <dd>{counts.entries}</dd>
      </div>
    </dl>
  );
}

/**
 * Backup and restore (V07.3, IA §5.7) under Ich › Einstellungen › Sicherung. Creating shows what
 * goes into the file; restoring checks the file first, shows what it replaces and asks once more.
 * Everything stays on the device: the file goes only where the person puts it.
 */
export function BackupPage({ parsed }: { parsed: ParsedRoute }) {
  const { t, pack, state, actions } = useApp();
  const b = useScreenText().backup;
  const toast = useToast();
  const locale = state.settings.locale;
  const birthDate = state.personal?.birthDate;
  const last = lastBackup(state.events);
  const now = countsOf(factsOf(state));
  const [withBirthDate, setWithBirthDate] = useState(false);
  const [busy, setBusy] = useState<'create' | 'read' | 'restore' | null>(null);
  const [problem, setProblem] = useState<BackupProblem | 'unreadable' | null>(null);
  const [file, setFile] = useState<ReadyFile | null>(null);
  const [confirm, setConfirm] = useState(false);
  const input = useRef<HTMLInputElement>(null);
  const previewHeading = useRef<HTMLHeadingElement>(null);

  // The preview appears below the button: move focus there, so a screen reader reads it next.
  useEffect(() => {
    if (file) previewHeading.current?.focus();
  }, [file]);

  const create = async () => {
    setBusy('create');
    try {
      const prepared = await prepareBackup(actions, withBirthDate && birthDate !== undefined);
      const outcome = await saveBackupFile(prepared.fileName, prepared.text);
      if (outcome === 'cancelled') return;
      toast(outcome === 'saved' ? b.saved : b.downloaded);
      // The last backup counts once the file was handed over; the file itself is there already.
      await prepared.keep().catch(() => undefined);
    } catch {
      toast(b.createFailed, 'error');
    } finally {
      setBusy(null);
    }
  };

  const choose = () => {
    setProblem(null);
    setFile(null);
    input.current?.click();
  };

  const read = async (e: ChangeEvent<HTMLInputElement>) => {
    const picked = e.target.files?.[0];
    e.target.value = '';
    if (!picked) return;
    setBusy('read');
    try {
      const result = await checkBackupFile(picked, pack, locale);
      if (result.ok) setFile(result);
      else setProblem(result.problem);
    } catch {
      setProblem('unreadable');
    } finally {
      setBusy(null);
    }
  };

  const restore = async () => {
    setConfirm(false);
    if (!file) return;
    setBusy('restore');
    // The toast speaks the language the restored data brings along.
    const done = SCREEN_MESSAGES[file.data.kv.settings?.locale ?? locale].backup.restored;
    try {
      await actions.restoreBackup(file.data);
      setFile(null);
      navigate('/today', { replace: true });
      toast(done);
    } catch {
      toast(b.restoreFailed, 'error');
    } finally {
      setBusy(null);
    }
  };

  const created = file ? new Date(file.meta.createdAt) : null;
  const fileDate = created && !Number.isNaN(created.getTime()) ? formatDate(created, locale) : '';
  const fileCounts = file ? countsOf({ dailies: file.data.daily, readings: file.data.readings, journal: file.data.journal, events: file.data.events }) : null;
  const reminderOn = state.settings.backupReminder !== false;

  return (
    <div className="screen detail profile backup">
      <DetailHeader parsed={parsed} />
      <header className="screen-head">
        <Flank className="screen-head__flank">{t.profile.settings}</Flank>
        <h1 className="display h1" tabIndex={-1}>
          {b.title}
        </h1>
      </header>
      <p className="muted backup__intro">{b.intro}</p>

      <section className="profile__group" aria-labelledby="backup-create">
        <h2 id="backup-create" className="panel__label">
          {b.createTitle}
        </h2>
        <div className="panel backup__panel">
          <CountList counts={now} b={b} />
          <p className="small">{last ? fmt(b.last, { date: formatDate(dateFromKey(last.dateKey), locale) }) : b.none}</p>
          {state.skippedCorrupt > 0 ? <p className="notice">{fmt(b.unreadable, { n: state.skippedCorrupt })}</p> : null}
          {birthDate ? (
            <label className="backup__check">
              <input type="checkbox" checked={withBirthDate} onChange={(e) => setWithBirthDate(e.target.checked)} />
              <span className="backup__check-text">
                <span>{b.includeBirthdate}</span>
                <span className="small muted">{b.includeBirthdateHint}</span>
              </span>
            </label>
          ) : null}
          <p className="small">{b.plain}</p>
          <button type="button" className="btn btn--primary btn--block" disabled={busy !== null} onClick={() => void create()}>
            {busy === 'create' ? b.working : b.create}
          </button>
        </div>
      </section>

      <section className="profile__group" aria-labelledby="backup-restore">
        <h2 id="backup-restore" className="panel__label">
          {b.restoreTitle}
        </h2>
        <div className="panel backup__panel">
          <p className="small">{b.restoreIntro}</p>
          <input ref={input} type="file" accept="application/json,.json" className="sr-only" tabIndex={-1} aria-hidden="true" onChange={(e) => void read(e)} />
          <button type="button" className="btn btn--ghost btn--block" disabled={busy !== null} onClick={choose}>
            {busy === 'read' ? b.working : b.choose}
          </button>
          {problem ? (
            <p className="notice notice--error" role="alert">
              {b.problem[problem]}
            </p>
          ) : null}
        </div>

        {file && fileCounts ? (
          <div className="panel panel--brass backup__preview">
            <h3 ref={previewHeading} className="display h3" tabIndex={-1}>
              {fileDate ? fmt(b.previewTitle, { date: fileDate }) : b.restoreTitle}
            </h3>
            <p className="small muted">{fmt(b.previewVersion, { v: file.meta.appVersion.slice(0, 24) })}</p>
            <div className="backup__compare">
              <div>
                <p className="panel__label">{b.inFile}</p>
                <CountList counts={fileCounts} b={b} />
              </div>
              <div>
                <p className="panel__label">{b.onDevice}</p>
                <CountList counts={now} b={b} />
              </div>
            </div>
            {file.skippedTotal > 0 ? <p className="notice">{fmt(b.skipped, { n: file.skippedTotal })}</p> : null}
            {file.meta.includesPersonal ? <p className="small">{b.birthdateIn}</p> : birthDate ? <p className="small">{b.birthdateRemoved}</p> : null}
            {state.draft ? <p className="small">{b.draftDropped}</p> : null}
            <p className="small">{b.replaceHint}</p>
            <div className="btn-stack">
              <button type="button" className="btn btn--ghost" disabled={busy !== null} onClick={() => void create()}>
                {busy === 'create' ? b.working : b.saveCurrent}
              </button>
              <button type="button" className="btn btn--danger" disabled={busy !== null} onClick={() => setConfirm(true)}>
                {busy === 'restore' ? b.working : b.replace}
              </button>
              <button type="button" className="btn btn--quiet" disabled={busy !== null} onClick={() => setFile(null)}>
                {t.common.cancel}
              </button>
            </div>
          </div>
        ) : null}
      </section>

      <section className="profile__group" aria-labelledby="backup-reminder">
        <h2 id="backup-reminder" className="panel__label">
          {b.reminderTitle}
        </h2>
        <div className="panel backup__panel">
          <p className="small">{b.reminderBody}</p>
          <div className="segmented" role="radiogroup" onKeyDown={onRadioGroupKey} aria-labelledby="backup-reminder">
            {([true, false] as const).map((on) => (
              <button
                key={String(on)}
                type="button"
                role="radio"
                aria-checked={reminderOn === on}
                onClick={() => void actions.setBackupReminder(on).catch(() => toast(t.errors.writeFailed, 'error'))}
              >
                {on ? b.reminderOn : b.reminderOff}
              </button>
            ))}
          </div>
        </div>
      </section>

      <ConfirmDialog
        open={confirm}
        title={b.confirmTitle}
        body={fmt(b.confirmBody, { date: fileDate || '–' })}
        confirmLabel={b.confirm}
        cancelLabel={t.common.cancel}
        danger
        onConfirm={() => void restore()}
        onCancel={() => setConfirm(false)}
      />
    </div>
  );
}
