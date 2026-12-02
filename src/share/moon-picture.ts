/**
 * The moon in the medallion of the share card J6 (0.9.0 Bulk 5): drawn as an SVG on this device,
 * with the same shape, light and maria as the moon on the screens (features/moon/moon-shape.ts).
 * No image file and nothing loaded from outside: the SVG travels as a data URL.
 */
import { litPath, MARIA, MIRROR, TURN } from '../features/moon/moon-shape.ts';

export function moonPictureSrc(fraction: number, waxing: boolean, south: boolean): string {
  const lit = litPath(fraction);
  const flip = waxing ? '' : ` transform="${MIRROR}"`;
  const shape = lit === 'full' ? '<circle cx="50" cy="50" r="50"/>' : lit ? `<path d="${lit}"${flip}/>` : '';
  const maria = MARIA.map(([cx, cy, rx, ry]) => `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}"/>`).join('');
  const svg =
    '<svg xmlns="http://www.w3.org/2000/svg" width="512" height="512" viewBox="-4 -4 108 108">' +
    '<defs>' +
    '<radialGradient id="l" cx="42%" cy="38%" r="70%"><stop offset="0%" stop-color="#fff8e6"/><stop offset="55%" stop-color="#efe2c0"/><stop offset="100%" stop-color="#cbb98f"/></radialGradient>' +
    `<clipPath id="c">${shape}</clipPath>` +
    '<filter id="s" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="2.6"/></filter>' +
    '</defs>' +
    `<g${south ? ` transform="${TURN}"` : ''}>` +
    // earthshine: the dark part stays visible, so the new moon shows as a dim disc with a rim
    '<circle cx="50" cy="50" r="50" fill="rgba(120,132,178,0.2)"/>' +
    '<circle cx="50" cy="50" r="50" fill="none" stroke="rgba(207,194,234,0.4)" stroke-width="0.9"/>' +
    (shape ? `<g clip-path="url(#c)"><circle cx="50" cy="50" r="50" fill="url(#l)"/><g filter="url(#s)" fill="rgba(128,116,98,0.16)">${maria}</g></g>` : '') +
    '</g></svg>';
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}
