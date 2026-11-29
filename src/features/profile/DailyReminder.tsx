import { useEffect, useId, useState } from 'react';
import { useApp } from '../../app/store.tsx';
import { DEFAULT_REMINDER_TIME, isReminderTime } from '../../domain/reminder.ts';
import { useScreenText } from '../../i18n/screens.ts';
import { onResume } from '../../platform/native.ts';
import type { ReminderPermission } from '../../platform/reminder.ts';
import { useToast } from '../../ui/feedback.tsx';
import { onRadioGroupKey } from '../../ui/radiogroup.ts';

const platform = () => import('../../platform/reminder.ts');

/**
 * Ich › Einstellungen › Tägliche Erinnerung (V07.2), only in the Android app. Switching on asks
 * Android for permission; switching off stores the choice and the planned reminders are cancelled
 * at once (`useReminderSync`). When Android does not allow notifications, the section says where
 * to allow them; it never nags.
 */
export function DailyReminder() {
  const { t, state, actions } = useApp();
  const r = useScreenText().reminder;
  const toast = useToast();
  const titleId = useId();
  const timeId = useId();
  const reminder = state.settings.reminder;
  const on = reminder?.on === true;
  const [time, setTime] = useState(reminder?.time ?? DEFAULT_REMINDER_TIME);
  const [permission, setPermission] = useState<ReminderPermission | null>(null);

  // What Android allows now; read again when the person comes back from the system settings.
  useEffect(() => {
    let alive = true;
    const read = () =>
      void platform()
        .then((m) => m.reminderPermission())
        .then((p) => alive && setPermission(p))
        .catch(() => undefined);
    read();
    const off = onResume(read);
    return () => {
      alive = false;
      off();
    };
  }, []);

  const save = (next: { on: boolean; time: string }) => actions.setReminder(next).catch(() => toast(t.errors.writeFailed, 'error'));

  const switchTo = async (next: boolean) => {
    const chosen = isReminderTime(time) ? time : DEFAULT_REMINDER_TIME;
    if (!next) return save({ on: false, time: chosen });
    const allowed = await platform()
      .then((m) => m.requestReminderPermission())
      .catch(() => false);
    setPermission(allowed ? 'granted' : 'denied');
    if (allowed) await save({ on: true, time: chosen });
  };

  const changeTime = (value: string) => {
    setTime(value);
    if (isReminderTime(value) && value !== reminder?.time) void save({ on, time: value });
  };

  return (
    <section className="profile__group" aria-labelledby={titleId}>
      <h2 id={titleId} className="panel__label">
        {r.title}
      </h2>
      <div className="panel profile__settings reminder-setting">
        <p className="small">{r.body}</p>
        <div className="segmented" role="radiogroup" onKeyDown={onRadioGroupKey} aria-labelledby={titleId}>
          {([true, false] as const).map((value) => (
            <button key={String(value)} type="button" role="radio" aria-checked={on === value} onClick={() => void switchTo(value)}>
              {value ? r.on : r.off}
            </button>
          ))}
        </div>
        <label className="reminder-setting__time" htmlFor={timeId}>
          <span className="setting__label">{r.time}</span>
          <input id={timeId} type="time" className="time-input" value={time} step={60} onChange={(e) => changeTime(e.target.value)} />
        </label>
        {/* Also when it is on but Android was never asked here (a backup from another device). */}
        {permission === 'denied' || (on && permission === 'prompt') ? (
          <p className="notice" role="status">
            {r.denied}
          </p>
        ) : null}
      </div>
    </section>
  );
}
