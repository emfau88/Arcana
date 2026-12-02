import { useId } from 'react';
import './moon-disc.css';

/**
 * The moon as drawn by the app (no image: PRODUCT_SYSTEMS I2, ASSET_REQUESTS §5). `fraction` is
 * the lit share 0…1; waxing is lit on the right, waning on the left (northern sky). `south` turns
 * the whole moon upside down, as it is seen south of the tropics (S-98).
 * `detailed`: the large moon in the gate, with a soft light, faint maria and earthshine.
 */
export function MoonDisc({
  fraction,
  waxing,
  size,
  detailed = false,
  south = false,
  className,
}: {
  fraction: number;
  waxing: boolean;
  size: number;
  detailed?: boolean;
  south?: boolean;
  className?: string;
}) {
  const id = useId().replace(/:/g, '');
  const f = Math.min(1, Math.max(0, fraction));
  const k = Math.abs(1 - 2 * f) * 50;
  const lit = f < 0.004 ? null : f > 0.996 ? 'full' : `M 50 0 A 50 50 0 0 1 50 100 A ${k.toFixed(2)} 50 0 0 ${f > 0.5 ? 1 : 0} 50 0 Z`;
  const flip = waxing ? undefined : 'translate(100 0) scale(-1 1)';
  const turn = south ? 'rotate(180 50 50)' : undefined;
  const litShape = lit === 'full' ? <circle cx="50" cy="50" r="50" /> : lit ? <path d={lit} /> : null;
  // a clipPath takes shapes only (no <g>), so the mirror sits on the shape itself
  const clipShape = lit === 'full' ? <circle cx="50" cy="50" r="50" /> : lit ? <path d={lit} transform={flip} /> : null;

  if (!detailed) {
    return (
      <svg className={`moon-disc ${className ?? ''}`} width={size} height={size} viewBox="-2 -2 104 104" aria-hidden="true">
        <g transform={turn}>
          <circle cx="50" cy="50" r="50" className="moon-disc__dark" />
          {litShape ? (
            <g transform={flip} className="moon-disc__lit">
              {litShape}
            </g>
          ) : null}
          <circle cx="50" cy="50" r="50" className="moon-disc__rim" />
        </g>
      </svg>
    );
  }

  return (
    <svg className={`moon-disc moon-disc--detailed ${className ?? ''}`} width={size} height={size} viewBox="-30 -30 160 160" aria-hidden="true">
      <defs>
        <radialGradient id={`${id}-light`} cx="42%" cy="38%" r="70%">
          <stop offset="0%" stopColor="#fff8e6" />
          <stop offset="55%" stopColor="#efe2c0" />
          <stop offset="100%" stopColor="#cbb98f" />
        </radialGradient>
        <radialGradient id={`${id}-glow`} cx="50%" cy="50%" r="50%">
          <stop offset="45%" stopColor="rgba(246, 230, 184, 0.34)" />
          <stop offset="100%" stopColor="rgba(246, 230, 184, 0)" />
        </radialGradient>
        <clipPath id={`${id}-lit`}>{clipShape}</clipPath>
        <filter id={`${id}-soft`} x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="2.6" />
        </filter>
      </defs>
      {/* the halo grows with the lit share; nothing moves */}
      {f > 0.004 ? <circle cx="50" cy="50" r={62 + 18 * f} fill={`url(#${id}-glow)`} opacity={0.35 + 0.65 * f} /> : null}
      <g transform={turn}>
        {/* earthshine: the dark part stays faintly visible */}
        <circle cx="50" cy="50" r="50" fill="rgba(120, 132, 178, 0.16)" />
        <circle cx="50" cy="50" r="50" fill="none" stroke="rgba(207, 194, 234, 0.22)" strokeWidth="0.8" />
        {litShape ? (
          <g clipPath={`url(#${id}-lit)`}>
            <circle cx="50" cy="50" r="50" fill={`url(#${id}-light)`} />
            {/* the large maria of the near side, roughly where they lie: Imbrium, Serenitatis,
                Tranquillitatis, Crisium, Fecunditatis, Procellarum, Nubium */}
            <g filter={`url(#${id}-soft)`} fill="rgba(128, 116, 98, 0.16)">
              <ellipse cx="38" cy="31" rx="12" ry="10" />
              <ellipse cx="57" cy="32" rx="7.5" ry="7" />
              <ellipse cx="63" cy="45" rx="9" ry="8" />
              <ellipse cx="80" cy="37" rx="4.5" ry="5.5" />
              <ellipse cx="74" cy="58" rx="5" ry="7" />
              <ellipse cx="22" cy="50" rx="10" ry="17" />
              <ellipse cx="41" cy="66" rx="7" ry="6" />
            </g>
          </g>
        ) : null}
      </g>
    </svg>
  );
}
