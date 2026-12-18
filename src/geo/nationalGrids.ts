import { AIRY1830, Ellipsoid, GRS80, toTransverseMercator, TransverseMercatorGrid, WGS84 } from './transverseMercator';

const toRad = (deg: number) => (deg * Math.PI) / 180;
const toDeg = (rad: number) => (rad * 180) / Math.PI;

/** British National Grid (EPSG:27700) on OSGB36. */
export const britishNationalGrid: TransverseMercatorGrid = {
  ellipsoid: AIRY1830,
  lat0: 49,
  lon0: -2,
  k0: 0.9996012717,
  falseEasting: 400000,
  falseNorthing: -100000,
};

/** Lithuania's LKS-94 (EPSG:3346); ETRS89 and WGS-84 agree to well under a metre. */
export const lks94: TransverseMercatorGrid = {
  ellipsoid: GRS80,
  lat0: 0,
  lon0: 24,
  k0: 0.9998,
  falseEasting: 500000,
  falseNorthing: 0,
};

/** UTM zone 33 on ETRS89 (EPSG:25833), Norway's national grid. */
export const utm33: TransverseMercatorGrid = {
  ellipsoid: GRS80,
  lat0: 0,
  lon0: 15,
  k0: 0.9996,
  falseEasting: 500000,
  falseNorthing: 0,
};

function toCartesian(lat: number, lon: number, { a, f }: Ellipsoid): [number, number, number] {
  const e2 = f * (2 - f);
  const phi = toRad(lat);
  const lambda = toRad(lon);
  const nu = a / Math.sqrt(1 - e2 * Math.sin(phi) ** 2);
  return [nu * Math.cos(phi) * Math.cos(lambda), nu * Math.cos(phi) * Math.sin(lambda), nu * (1 - e2) * Math.sin(phi)];
}

function fromCartesian([x, y, z]: [number, number, number], { a, f }: Ellipsoid): [number, number] {
  const e2 = f * (2 - f);
  const p = Math.sqrt(x * x + y * y);
  let phi = Math.atan2(z, p * (1 - e2));
  for (let i = 0; i < 5; i++) {
    const nu = a / Math.sqrt(1 - e2 * Math.sin(phi) ** 2);
    phi = Math.atan2(z + e2 * nu * Math.sin(phi), p);
  }
  return [toDeg(phi), toDeg(Math.atan2(y, x))];
}

/**
 * WGS-84 to OSGB36 with Ordnance Survey's published Helmert transformation,
 * which is good to about 5 metres across Great Britain.
 */
export function wgs84ToOsgb36(lat: number, lon: number): [number, number] {
  const [x, y, z] = toCartesian(lat, lon, WGS84);
  const s = 20.4894e-6;
  const sec = Math.PI / 180 / 3600;
  const rx = -0.1502 * sec;
  const ry = -0.247 * sec;
  const rz = -0.8421 * sec;
  const shifted: [number, number, number] = [
    -446.448 + (1 + s) * x - rz * y + ry * z,
    125.157 + rz * x + (1 + s) * y - rx * z,
    -542.06 - ry * x + rx * y + (1 + s) * z,
  ];
  return fromCartesian(shifted, AIRY1830);
}

/** British National Grid easting and northing in metres. */
export function toBritishNationalGrid(lat: number, lon: number): [number, number] {
  const [osLat, osLon] = wgs84ToOsgb36(lat, lon);
  return toTransverseMercator(osLat, osLon, britishNationalGrid);
}

/**
 * Swiss LV95 easting and northing (EPSG:2056) with swisstopo's approximate
 * formulas, which are good to about a metre across Switzerland.
 * LV03 coordinates are these minus 2,000,000 and 1,000,000.
 */
export function toSwissLv95(lat: number, lon: number): [number, number] {
  const p = (lat * 3600 - 169028.66) / 10000;
  const l = (lon * 3600 - 26782.5) / 10000;
  const e = 2600072.37 + 211455.93 * l - 10938.51 * l * p - 0.36 * l * p * p - 44.54 * l * l * l;
  const n = 1200147.07 + 308807.95 * p + 3745.25 * l * l + 76.63 * p * p - 194.56 * l * l * p + 119.79 * p * p * p;
  return [e, n];
}
