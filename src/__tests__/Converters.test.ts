import { defaultConverters as c } from '../Geolinks';

// Paro Taktsang, the point GeoHack's own links were generated for.
const taktsang = { lat: 27.491667, lng: 89.363333, zoom: 11 };
const seattle = { lat: 47.6205, lng: -122.3493, zoom: 15 };

test('scale and altitude follow the zoom', () => {
  expect(c.scale(seattle)).toBe(18056);
  expect(c.scale({ ...seattle, zoom: 0 })).toBe(591657528);
  expect(c.altitudem(seattle)).toBe(1074);
  expect(c.scale({ lat: 0, lng: 0 })).toBeUndefined();
  expect(c.altitudem({ lat: 0, lng: 0 })).toBeUndefined();
});

test('decimal minutes match GeoHack', () => {
  expect(c.latmindec(taktsang)).toBe('29.500');
  expect(c.lonmindec(taktsang)).toBe('21.800');
});

test('whole seconds round down to stay consistent with whole minutes', () => {
  expect(c.latsecint(taktsang)).toBe(30);
  expect(c.lonsecint(taktsang)).toBe(47);
});

test('packed DMS matches GeoHack and carries rounded seconds', () => {
  expect(c.latdmspacked(taktsang)).toBe('272930N');
  expect(c.londmspacked(taktsang)).toBe('892148E');
  expect(c.latdmspacked({ lat: -33.8568, lng: 0 })).toBe('335124S');
  expect(c.londmspacked({ lat: 0, lng: -122.99999 })).toBe('1230000W');
  expect(c.londmspacked({ lat: 0, lng: -0.05 })).toBe('00300W');
});
