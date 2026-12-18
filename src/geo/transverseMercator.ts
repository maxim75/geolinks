/** An ellipsoid by its semi-major axis in metres and its flattening. */
export interface Ellipsoid {
  a: number;
  f: number;
}

export const WGS84: Ellipsoid = { a: 6378137, f: 1 / 298.257223563 };
export const GRS80: Ellipsoid = { a: 6378137, f: 1 / 298.257222101 };
export const AIRY1830: Ellipsoid = { a: 6377563.396, f: 1 / 299.3249646 };

/** A transverse Mercator grid such as UTM or the British National Grid. */
export interface TransverseMercatorGrid {
  ellipsoid: Ellipsoid;
  /** Latitude and longitude of the true origin, in degrees. */
  lat0: number;
  lon0: number;
  /** Scale factor on the central meridian. */
  k0: number;
  falseEasting: number;
  falseNorthing: number;
}

const toRad = (deg: number) => (deg * Math.PI) / 180;

/**
 * Krüger's series to the fourth order in n, accurate to well under a millimetre
 * within 30° of the central meridian (Karney 2011, "Transverse Mercator with an
 * accuracy of a few nanometers").
 */
function project(lat: number, dLon: number, { a, f }: Ellipsoid): [number, number] {
  const n = f / (2 - f);
  const n2 = n * n;
  const n3 = n2 * n;
  const n4 = n3 * n;
  const A = (a / (1 + n)) * (1 + n2 / 4 + n4 / 64);
  const alpha = [
    n / 2 - (2 * n2) / 3 + (5 * n3) / 16 + (41 * n4) / 180,
    (13 * n2) / 48 - (3 * n3) / 5 + (557 * n4) / 1440,
    (61 * n3) / 240 - (103 * n4) / 140,
    (49561 * n4) / 161280,
  ];
  const e = (2 * Math.sqrt(n)) / (1 + n);
  const phi = toRad(lat);
  const lambda = toRad(dLon);
  const t = Math.sinh(Math.atanh(Math.sin(phi)) - e * Math.atanh(e * Math.sin(phi)));
  const xi = Math.atan2(t, Math.cos(lambda));
  const eta = Math.atanh(Math.sin(lambda) / Math.sqrt(1 + t * t));
  let x = eta;
  let y = xi;
  alpha.forEach((al, i) => {
    const j = 2 * (i + 1);
    x += al * Math.cos(j * xi) * Math.sinh(j * eta);
    y += al * Math.sin(j * xi) * Math.cosh(j * eta);
  });
  return [A * x, A * y];
}

/** Easting and northing in metres of a point on the grid's own ellipsoid. */
export function toTransverseMercator(lat: number, lon: number, grid: TransverseMercatorGrid): [number, number] {
  const [x, y] = project(lat, lon - grid.lon0, grid.ellipsoid);
  const [, y0] = project(grid.lat0, 0, grid.ellipsoid);
  return [grid.falseEasting + grid.k0 * x, grid.falseNorthing + grid.k0 * (y - y0)];
}

/** The standard UTM zone (1–60) of a longitude, without the Norway and Svalbard exceptions. */
export function utmZone(lon: number): number {
  return Math.min(60, Math.floor((lon + 180) / 6) + 1);
}

/** The UTM grid of a zone; southern points use a false northing of 10,000 km. */
export function utmGrid(zone: number, south: boolean): TransverseMercatorGrid {
  return {
    ellipsoid: WGS84,
    lat0: 0,
    lon0: zone * 6 - 183,
    k0: 0.9996,
    falseEasting: 500000,
    falseNorthing: south ? 10000000 : 0,
  };
}
