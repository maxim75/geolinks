import { toBoundingBox } from './geo/boundingBox';
import { toDms } from './geo/dms';
import { ConverterMap } from './types';

/** The built-in template placeholders, keyed by name without braces. */
export const defaultConverters: ConverterMap = {
  // Decimal degrees, zoom and text
  latdegdec: (data) => data.lat,
  londegdec: (data) => data.lng,
  osmzoom: (data) => data.zoom,
  title: (data) => data.title,
  titlee: (data) => encodeURIComponent(data.title || ''),
  language: (data) => data.language || 'en',

  // Degrees, minutes and seconds
  latdegabs: (data) => Math.abs(toDms(data.lat)[0]),
  latminint: (data) => toDms(data.lat)[1],
  latsecdec: (data) => toDms(data.lat)[2].toFixed(4),
  latNS: (data) => (data.lat < 0 ? 'S' : 'N'),
  londegabs: (data) => Math.abs(toDms(data.lng)[0]),
  lonminint: (data) => toDms(data.lng)[1],
  lonsecdec: (data) => toDms(data.lng)[2].toFixed(4),
  lonEW: (data) => (data.lng < 0 ? 'W' : 'E'),

  // Bounding box around the point
  bbSouth: (data) => toBoundingBox(data).south,
  bbNorth: (data) => toBoundingBox(data).north,
  bbEast: (data) => toBoundingBox(data).east,
  bbWest: (data) => toBoundingBox(data).west,
};
