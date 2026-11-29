import { createContext, useCallback, useContext, useEffect, useId, useRef, useState, type ReactNode } from 'react';

/* ------------------------------------------------------------------ Toast */

interface ToastMsg {
  id: number;
  text: string;
  tone: 'info' | 'error';
}
const ToastCtx = createContext<(text: string, tone?: ToastMsg['tone']) => void>(() => undefined);

export function ToastProvider({ children }: { children: ReactNode }) {
  const [msg, setMsg] = useState<ToastMsg | null>(null);
  const seq = useRef(0);
  const show = useCallback((text: string, tone: ToastMsg['tone'] = 'info') => {
    seq.current += 1;
    setMsg({ id: seq.current, text, tone });
  }, []);
  useEffect(() => {
    if (!msg) return;
    const timer = window.setTimeout(() => setMsg(null), msg.tone === 'error' ? 6000 : 3200);
    return () => window.clearTimeout(timer);
  }, [msg]);
  // Audit F-15: notes are read out politely, errors at once. The polite region is always there (a
  // region that appears together with its text is often not read); an element with role "alert"
  // is read out when it is inserted. Both sit in the same place, so nothing changes on screen.
  return (
    <ToastCtx.Provider value={show}>
      {children}
      <div className="toast-region">
        <div role="status" aria-live="polite">
          {msg && msg.tone === 'info' ? (
            <div key={msg.id} className="toast">
              {msg.text}
            </div>
          ) : null}
        </div>
        {msg && msg.tone === 'error' ? (
          <div key={msg.id} className="toast toast--error" role="alert">
            {msg.text}
          </div>
        ) : null}
      </div>
    </ToastCtx.Provider>
  );
}

export const useToast = () => useContext(ToastCtx);

/* ------------------------------------------------------------ Confirm */

export interface ConfirmProps {
  open: boolean;
  title: string;
  body: string;
  confirmLabel: string;
  cancelLabel: string;
  danger?: boolean;
  /** A calm way out that does something useful first, e.g. "Back up first" before deleting (0.7.1). */
  secondary?: { label: string; onClick(): void };
  onConfirm(): void;
  onCancel(): void;
}

/** Native <dialog> for focus trapping, Escape and screen-reader semantics. */
export function ConfirmDialog({ open, title, body, confirmLabel, cancelLabel, danger, secondary, onConfirm, onCancel }: ConfirmProps) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
  }, [open]);
  const uid = useId();
  const ids = { t: `${uid}-title`, b: `${uid}-body` };
  return (
    <dialog
      ref={ref}
      className="dialog"
      aria-labelledby={ids.t}
      aria-describedby={ids.b}
      onCancel={(e) => {
        e.preventDefault();
        onCancel();
      }}
    >
      <h2 id={ids.t}>{title}</h2>
      <p id={ids.b}>{body}</p>
      <div className="btn-stack">
        <button type="button" className={`btn ${danger ? 'btn--danger' : 'btn--primary'}`} onClick={onConfirm}>
          {confirmLabel}
        </button>
        {secondary ? (
          <button type="button" className="btn btn--ghost" onClick={secondary.onClick}>
            {secondary.label}
          </button>
        ) : null}
        <button type="button" className="btn btn--quiet" onClick={onCancel} autoFocus>
          {cancelLabel}
        </button>
      </div>
    </dialog>
  );
}

/* ------------------------------------------------------------ Ornaments */

export function Divider() {
  return (
    <div className="divider" aria-hidden="true">
      <span />
    </div>
  );
}
