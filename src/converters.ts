import { toBoundingBox } from './geo/boundingBox';
import { toDms } from './geo/dms';
import { zoomToAltitude, zoomToScale } from './geo/scale';
import { ConverterMap } from './types';

const pad2 = (n: number) => (n < 10 ? '0' : '') + n;

/** Whole minutes plus the seconds as a fraction of a minute, to 3 places: 29.500 */
const toMinutes = (deg: number) => (toDms(deg)[1] + toDms(deg)[2] / 60).toFixed(3);

/** Unsigned degrees, then two-digit minutes and seconds, rounded to the nearest second: 272930 */
const toPackedDms = (deg: number) => {
  const seconds = Math.round(Math.abs(deg) * 3600);
  return `${Math.floor(seconds / 3600)}${pad2(Math.floor((seconds % 3600) / 60))}${pad2(seconds % 60)}`;
};

/** The built-in template placeholders, keyed by name without braces. */
export const defaultConverters: ConverterMap = {
  // Decimal degrees, zoom and text
  latdegdec: (data) => data.lat,
  londegdec: (data) => data.lng,
  osmzoom: (data) => data.zoom,
  title: (data) => data.title,
  titlee: (data) => encodeURIComponent(data.title || ''),
  language: (data) => data.language || 'en',

  // Map scale (1:N) and camera distance in metres, both derived from the zoom
  scale: (data) => (data.zoom === undefined ? undefined : zoomToScale(data.zoom)),
  altitudem: (data) => (data.zoom === undefined ? undefined : zoomToAltitude(data.zoom)),

  // Degrees, minutes and seconds
  latdegabs: (data) => Math.abs(toDms(data.lat)[0]),
  latminint: (data) => toDms(data.lat)[1],
  latsecdec: (data) => toDms(data.lat)[2].toFixed(4),
  // Whole seconds round down, so they stay consistent with latminint
  latsecint: (data) => Math.floor(toDms(data.lat)[2]),
  latmindec: (data) => toMinutes(data.lat),
  latNS: (data) => (data.lat < 0 ? 'S' : 'N'),
  londegabs: (data) => Math.abs(toDms(data.lng)[0]),
  lonminint: (data) => toDms(data.lng)[1],
  lonsecdec: (data) => toDms(data.lng)[2].toFixed(4),
  lonsecint: (data) => Math.floor(toDms(data.lng)[2]),
  lonmindec: (data) => toMinutes(data.lng),
  lonEW: (data) => (data.lng < 0 ? 'W' : 'E'),

  // Packed degrees, minutes and whole seconds with the hemisphere: 272930N, 892148E
  latdmspacked: (data) => toPackedDms(data.lat) + (data.lat < 0 ? 'S' : 'N'),
  londmspacked: (data) => toPackedDms(data.lng) + (data.lng < 0 ? 'W' : 'E'),

  // Bounding box around the point
  bbSouth: (data) => toBoundingBox(data).south,
  bbNorth: (data) => toBoundingBox(data).north,
  bbEast: (data) => toBoundingBox(data).east,
  bbWest: (data) => toBoundingBox(data).west,
};
