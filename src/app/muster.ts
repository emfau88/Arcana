/**
 * Design proposals ("Muster", S-42, S-94): a proposal shows only when it is switched on in the
 * browser, e.g. `localStorage.setItem('arcana.muster', 'moon=a;today=1;moondate=2026-12-24')`.
 * Without the switch the app is the same as on `main`. This branch is never merged.
 */
export function muster(key: string): string | null {
  try {
    const raw = localStorage.getItem('arcana.muster') ?? '';
    for (const part of raw.split(';')) {
      const [k, v] = part.split('=');
      if (k?.trim() === key) return (v ?? '').trim();
    }
  } catch {
    /* storage blocked: no proposal */
  }
  return null;
}

/** The moment the moon proposal shows: `moondate=YYYY-MM-DD` (local noon) or now. */
export function musterNow(): Date {
  const d = muster('moondate');
  if (d && /^\d{4}-\d{2}-\d{2}$/.test(d)) {
    const [y, m, day] = d.split('-').map(Number);
    return new Date(y!, m! - 1, day!, 12, 0, 0);
  }
  return new Date();
}
