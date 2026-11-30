/**
 * The painted background keeps its size while the keyboard is open (0.8.1, D-97).
 *
 * The painting is scaled from the screen height. In the Android app the on-screen keyboard shrinks
 * the window, so the painting shrank and jumped with every text field. `--world-h` holds the full
 * height of the phone screen in px: it follows a change of width (rotation) and only ever grows
 * while the width stays the same. Wide layouts (the framed stage on a desktop) keep their own rule.
 */
export function trackWorldHeight(): void {
  const root = document.documentElement;
  let width = 0;
  let height = 0;
  const update = () => {
    const w = window.innerWidth;
    const h = window.innerHeight;
    if (w >= 760) {
      width = 0;
      height = 0;
      root.style.removeProperty('--world-h');
      return;
    }
    if (w !== width) {
      width = w;
      height = h;
    } else if (h > height) {
      height = h;
    } else {
      return;
    }
    root.style.setProperty('--world-h', `${height}px`);
  };
  update();
  window.addEventListener('resize', update);
}
