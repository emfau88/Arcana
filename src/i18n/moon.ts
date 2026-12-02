import { useApp } from '../app/store.tsx';
import type { Locale } from '../domain/types.ts';
import { moonDe, type MoonMessages } from './moon.de.ts';
import { moonEn } from './moon.en.ts';

export type { MoonMessages };
export const MOON_MESSAGES: Record<Locale, MoonMessages> = { de: moonDe, en: moonEn };

/** Interface texts of the moon page in the current language. */
export function useMoonText(): MoonMessages {
  const { state } = useApp();
  return MOON_MESSAGES[state.settings.locale];
}
