import { Parser } from '../types';

/** A GeoHack URL with decimal `params`, e.g. `…geohack.php?params=-33.8568_N_151.2153_E`. */
export const geohackParser: Parser = {
  name: 'geohack',
  pattern: /https:\/\/tools.wmflabs.org\/geohack.*=(-?\d+\.?\d+?)_([NS])_(-?\d+\.?\d+?)_([EW])/,
  parse: (match) => (match && match.length === 5 ? { lat: match[1], lng: match[3] } : null),
};
