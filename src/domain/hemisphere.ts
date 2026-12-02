/**
 * Which way up the moon is drawn (0.9.0 Bulk 3, S-98). Seen from the southern half of the earth
 * the moon stands upside down: a waxing moon is lit on the left. ARCANA has no location, so the
 * device's time zone decides; only zones clearly south of the tropics count. Near the equator the
 * crescent lies on its back either way, so the northern picture stays.
 */
const SOUTHERN_PREFIXES = ['Australia/', 'Antarctica/', 'America/Argentina/'];
const SOUTHERN_ZONES = new Set([
  'Pacific/Auckland',
  'Pacific/Chatham',
  'Pacific/Norfolk',
  'Pacific/Easter',
  'Pacific/Fiji',
  'Pacific/Tongatapu',
  'Pacific/Noumea',
  'America/Buenos_Aires',
  'America/Santiago',
  'America/Punta_Arenas',
  'America/Sao_Paulo',
  'America/Montevideo',
  'America/Asuncion',
  'Atlantic/Stanley',
  'Africa/Johannesburg',
  'Africa/Maputo',
  'Africa/Windhoek',
  'Africa/Gaborone',
  'Africa/Maseru',
  'Africa/Mbabane',
  'Africa/Harare',
  'Africa/Lusaka',
  'Indian/Mauritius',
  'Indian/Reunion',
  'Indian/Antananarivo',
  'NZ',
]);

export function isSouthernZone(timeZone: string | undefined): boolean {
  if (!timeZone) return false;
  return SOUTHERN_ZONES.has(timeZone) || SOUTHERN_PREFIXES.some((p) => timeZone.startsWith(p));
}

/** The device's own time zone; false where it cannot be read. */
export function southernSky(): boolean {
  try {
    return isSouthernZone(Intl.DateTimeFormat().resolvedOptions().timeZone);
  } catch {
    return false;
  }
}
