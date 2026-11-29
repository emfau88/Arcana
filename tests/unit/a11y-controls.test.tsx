// @vitest-environment jsdom
import { act, cleanup, fireEvent, render, screen } from '@testing-library/react';
import { useState } from 'react';
import { afterEach, describe, expect, it, vi } from 'vitest';

afterEach(cleanup);
import { ToastProvider, useToast } from '../../src/ui/feedback.tsx';
import { onRadioGroupKey } from '../../src/ui/radiogroup.ts';

/* Audit F-15: keyboard in radiogroups built from buttons, errors read out at once. */

function Group() {
  const [chosen, setChosen] = useState('b');
  return (
    <div role="radiogroup" aria-label="Wahl" onKeyDown={onRadioGroupKey}>
      {['a', 'b', 'c'].map((id) => (
        <button key={id} type="button" role="radio" aria-checked={chosen === id} onClick={() => setChosen(id)}>
          {id}
        </button>
      ))}
    </div>
  );
}

describe('radiogroup keys (audit F-15)', () => {
  it('arrows move the focus and wrap around, Home and End jump, nothing is chosen on the way', () => {
    render(<Group />);
    const [a, b, c] = screen.getAllByRole('radio');
    b!.focus();
    fireEvent.keyDown(b!, { key: 'ArrowDown' });
    expect(document.activeElement).toBe(c);
    fireEvent.keyDown(c!, { key: 'ArrowRight' });
    expect(document.activeElement).toBe(a);
    fireEvent.keyDown(a!, { key: 'ArrowUp' });
    expect(document.activeElement).toBe(c);
    fireEvent.keyDown(c!, { key: 'Home' });
    expect(document.activeElement).toBe(a);
    fireEvent.keyDown(a!, { key: 'End' });
    expect(document.activeElement).toBe(c);
    expect(screen.getByRole('radio', { checked: true }).textContent).toBe('b');
  });

  it('other keys and keys with a modifier stay with the browser', () => {
    render(<Group />);
    const [a] = screen.getAllByRole('radio');
    a!.focus();
    expect(fireEvent.keyDown(a!, { key: 'Tab' })).toBe(true);
    expect(fireEvent.keyDown(a!, { key: 'ArrowDown', altKey: true })).toBe(true);
    expect(document.activeElement).toBe(a);
    expect(fireEvent.keyDown(a!, { key: 'ArrowDown' })).toBe(false);
  });
});

function Trigger({ tone }: { tone: 'info' | 'error' }) {
  const toast = useToast();
  return (
    <button type="button" onClick={() => toast(tone === 'error' ? 'Speichern fehlgeschlagen' : 'Gespeichert', tone)}>
      go
    </button>
  );
}

describe('toast (audit F-15)', () => {
  afterEach(() => vi.useRealTimers());

  it('an error is an alert, a note sits in the polite region that was there before', () => {
    vi.useFakeTimers();
    const { rerender } = render(
      <ToastProvider>
        <Trigger tone="info" />
      </ToastProvider>,
    );
    const status = screen.getByRole('status');
    expect(status.getAttribute('aria-live')).toBe('polite');
    expect(screen.queryByRole('alert')).toBeNull();
    fireEvent.click(screen.getByRole('button'));
    expect(status.textContent).toBe('Gespeichert');
    expect(screen.queryByRole('alert')).toBeNull();

    rerender(
      <ToastProvider>
        <Trigger tone="error" />
      </ToastProvider>,
    );
    fireEvent.click(screen.getByRole('button'));
    expect(screen.getByRole('alert').textContent).toBe('Speichern fehlgeschlagen');
    expect(screen.getByRole('status').textContent).toBe('');
    act(() => void vi.advanceTimersByTime(6000));
    expect(screen.queryByRole('alert')).toBeNull();
  });
});
