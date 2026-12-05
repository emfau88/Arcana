// @vitest-environment jsdom
import { act, render } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import { OracleCard } from '../../src/ui/OracleCard.tsx';

// QG-KA: the back of a card is fetched only when it can be seen, or before a new day can turn the
// card of the day face down again.
const backImg = (root: HTMLElement) => root.querySelector('.ocard__back img');
const setVisibility = (state: 'hidden' | 'visible') => {
  Object.defineProperty(document, 'visibilityState', { configurable: true, get: () => state });
  document.dispatchEvent(new Event('visibilitychange'));
};

afterEach(() => setVisibility('visible'));

describe('OracleCard back', () => {
  it('loads the back of a face-down card at once and keeps it after the turn', () => {
    const { container, rerender } = render(<OracleCard card={null} locale="de" faceUp={false} size="hero" label="Karte" />);
    expect(backImg(container)).not.toBeNull();
    rerender(<OracleCard card={null} locale="de" faceUp size="hero" label="Karte" />);
    expect(backImg(container)).not.toBeNull();
  });

  it('does not load the back of a card that only shows its face', () => {
    const { container } = render(<OracleCard card={null} locale="de" faceUp size="grid" label="Karte" />);
    expect(backImg(container)).toBeNull();
    act(() => setVisibility('hidden'));
    expect(backImg(container)).toBeNull();
  });

  it('fetches the back of the face-up card of the day when the app goes into the background', () => {
    const { container } = render(<OracleCard card={null} locale="de" faceUp size="hero" label="Karte" />);
    expect(backImg(container)).toBeNull();
    act(() => setVisibility('hidden'));
    expect(backImg(container)).not.toBeNull();
  });

  it('shows the back when a face-up card turns face down', () => {
    const { container, rerender } = render(<OracleCard card={null} locale="de" faceUp size="hero" label="Karte" />);
    rerender(<OracleCard card={null} locale="de" faceUp={false} size="hero" label="Karte" />);
    expect(backImg(container)).not.toBeNull();
  });
});
