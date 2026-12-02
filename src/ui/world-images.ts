import { warmImage } from './warm.ts';

/**
 * The painted backgrounds of the world by scene, and the head start for them. Kept apart from
 * World.tsx and its stylesheet, so src/app/head-start.ts can use them as the very first module
 * without changing the order of the stylesheets (QG-V07).
 */
export type WorldScene = 'today' | 'calm' | 'welcome' | 'profile' | 'profile-calm' | 'starmap' | 'grimoire' | 'oracle' | 'discover' | 'discover-calm' | 'moon' | 'moon-calm';

const base = import.meta.env.BASE_URL;
/** Painted backgrounds by scene; filled when the assets from ASSET_REQUESTS.md arrive. */
export const WORLD_IMAGES: Partial<Record<WorldScene, { src: string; srcSmall: string; foliage?: string }>> = {
  // A01 "Nachtterrasse" + A02 "Pflanzenecken" (ChatGPT, 26.11.2026; masters outside the repo)
  today: { src: 'world/bg-today.webp', srcSmall: 'world/bg-today-720.webp', foliage: 'world/fg-today' },
  // V03.5: the same night world, dimmed, as the neutral backdrop of screens without their own
  // world yet (ASSET_REQUESTS: A01 "neutraler Hintergrund in V03"). Same file: no extra download.
  calm: { src: 'world/bg-today.webp', srcSmall: 'world/bg-today-720.webp' },
  // B2 (26.11.2026, D-55): A06 welcome and questions, A05 reveal and "Ich", A19 star map.
  welcome: { src: 'world/bg-welcome.webp', srcSmall: 'world/bg-welcome-720.webp' },
  profile: { src: 'world/bg-profile.webp', srcSmall: 'world/bg-profile-720.webp' },
  'profile-calm': { src: 'world/bg-profile.webp', srcSmall: 'world/bg-profile-720.webp' },
  starmap: { src: 'world/bg-starmap.webp', srcSmall: 'world/bg-starmap-720.webp' },
  // B3 (S-50): A04 the grimoire library, behind the book and its chapters (V05.3).
  grimoire: { src: 'world/bg-grimoire.webp', srcSmall: 'world/bg-grimoire-720.webp' },
  // B3 (S-50, S-58): A03 the observatory; the cards of the oracle stand on its table (V05.6).
  oracle: { src: 'world/bg-oracle.webp', srcSmall: 'world/bg-oracle-720.webp' },
  // B4 (V06.5): A32 the hall of knowledge with the armillary sphere; dimmed behind the long pages.
  discover: { src: 'world/bg-discover.webp', srcSmall: 'world/bg-discover-720.webp' },
  'discover-calm': { src: 'world/bg-discover.webp', srcSmall: 'world/bg-discover-720.webp' },
  // Proposal muster/mond (S-94): A34 the moon gate; the app draws the phase into its opening.
  moon: { src: 'world/bg-moon.webp', srcSmall: 'world/bg-moon-720.webp' },
  'moon-calm': { src: 'world/bg-moon.webp', srcSmall: 'world/bg-moon-720.webp' },
};
export const SMALL_SCREEN = '(max-width: 520px)';

/** The painting of `scene` for this screen size: the same file the <picture> of World picks. */
export function worldSrc(scene: WorldScene): string | null {
  const image = WORLD_IMAGES[scene];
  if (!image) return null;
  const small = typeof window.matchMedia === 'function' && window.matchMedia(SMALL_SCREEN).matches;
  return `${base}${small ? image.srcSmall : image.src}`;
}

/** Loads and decodes the painting of `scene` ahead of a screen change (B-13). */
export function warmWorld(scene: WorldScene): void {
  const src = worldSrc(scene);
  if (src) warmImage(src);
}
