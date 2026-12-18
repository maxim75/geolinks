import { defaultConverters } from '../Geolinks';
import { britishNationalGrid, toBritishNationalGrid, toSwissLv95, wgs84ToOsgb36 } from '../geo/nationalGrids';
import { toTransverseMercator, utmGrid, utmZone } from '../geo/transverseMercator';

const dms = (d: number, m: number, s: number) => d + m / 60 + s / 3600;

test("transverse Mercator matches Ordnance Survey's worked example", () => {
  // "A guide to coordinate systems in Great Britain", annex C: a point given on OSGB36.
  const [e, n] = toTransverseMercator(dms(52, 39, 27.2531), dms(1, 43, 4.5177), britishNationalGrid);
  expect(e).toBeCloseTo(651409.903, 2);
  expect(n).toBeCloseTo(313177.27, 2);
});

test('UTM origin and symmetry', () => {
  const [e, n] = toTransverseMercator(0, 3, utmGrid(31, false));
  expect(e).toBeCloseTo(500000, 6);
  expect(n).toBeCloseTo(0, 6);
  const [eWest] = toTransverseMercator(60, 0, utmGrid(31, false));
  const [eEast] = toTransverseMercator(60, 6, utmGrid(31, false));
  expect(eWest + eEast).toBeCloseTo(1000000, 6);
  const [, nSouth] = toTransverseMercator(-33.8568, 151.2153, utmGrid(56, true));
  const [, nNorth] = toTransverseMercator(33.8568, 151.2153, utmGrid(56, false));
  expect(nSouth + nNorth).toBeCloseTo(10000000, 6);
});

test('UTM zones', () => {
  expect(utmZone(-180)).toBe(1);
  expect(utmZone(3)).toBe(31);
  expect(utmZone(151.2)).toBe(56);
  expect(utmZone(180)).toBe(60);
});

test('WGS-84 to OSGB36 moves a London point by the expected ~100 m', () => {
  const [lat, lon] = wgs84ToOsgb36(51.5, -0.1);
  // Around London, OSGB36 coordinates lie slightly south and about 0.0015° east of WGS-84 ones.
  expect(lat - 51.5).toBeGreaterThan(-0.0012);
  expect(lat - 51.5).toBeLessThan(0);
  expect(lon + 0.1).toBeGreaterThan(0.001);
  expect(lon + 0.1).toBeLessThan(0.002);
});

test("Swiss LV95 matches swisstopo's formula example", () => {
  const [e, n] = toSwissLv95(dms(46, 2, 38.87), dms(8, 43, 49.79));
  expect(e).toBeCloseTo(2699999.76, 1);
  expect(n).toBeCloseTo(1099999.97, 1);
});

test('British National Grid at Big Ben, grid reference TQ 302 796', () => {
  const [e, n] = toBritishNationalGrid(51.50073, -0.12463);
  expect(Math.floor(e / 100)).toBe(5302);
  expect(Math.floor(n / 100)).toBe(1796);
});

test('grid converters fill whole metres', () => {
  const opera = { lat: 59.9075, lng: 10.7531 };
  expect(defaultConverters.utm33E(opera)).toBe(262565);
  expect(defaultConverters.utm33N(opera)).toBe(6648729);
  expect(defaultConverters.utmzone(opera)).toBe(32);
  const bundeshaus = { lat: 46.9466, lng: 7.4444 };
  expect(defaultConverters.swissE(bundeshaus)).toBe(2600439);
  expect(defaultConverters.swissN(bundeshaus)).toBe(1199502);
  const cathedralSquare = { lat: 54.6858, lng: 25.2877 };
  expect(defaultConverters.lks94E(cathedralSquare)).toBe(583029);
  expect(defaultConverters.lks94N(cathedralSquare)).toBe(6061802);
  expect(defaultConverters.osgbE({ lat: 51.50073, lng: -0.12463 })).toBe(530268);
});
