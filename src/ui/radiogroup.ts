import type { KeyboardEvent } from 'react';

const NEXT = new Set(['ArrowDown', 'ArrowRight']);
const PREVIOUS = new Set(['ArrowUp', 'ArrowLeft']);

/**
 * Keyboard for a `radiogroup` built from buttons (audit F-15). Arrow keys move the focus to the
 * next or previous choice and wrap around, Home and End go to the first and last. Space or Enter
 * choose, as on any button. The arrows only move the focus and choose nothing: in the questions a
 * choice moves on to the next question, in the profile a choice is saved at once, so choosing on
 * every arrow step would skip answers or save each one. Tab still reaches every choice.
 */
export function onRadioGroupKey(e: KeyboardEvent<HTMLElement>): void {
  if (e.altKey || e.ctrlKey || e.metaKey) return;
  const step = NEXT.has(e.key) ? 1 : PREVIOUS.has(e.key) ? -1 : 0;
  if (step === 0 && e.key !== 'Home' && e.key !== 'End') return;
  const radios = Array.from(e.currentTarget.querySelectorAll<HTMLElement>('[role="radio"]')).filter((r) => !r.hasAttribute('disabled'));
  const at = radios.indexOf(e.target as HTMLElement);
  if (at < 0) return;
  e.preventDefault();
  const last = radios.length - 1;
  const to = e.key === 'Home' ? 0 : e.key === 'End' ? last : (at + step + radios.length) % radios.length;
  radios[to]?.focus();
}
