import {
  createGeolinks,
  defaultConverters,
  defaultParsers,
  defaultResources,
  getLink,
  getResourceList,
  Parser,
} from '../Geolinks';

const data = { lat: -33.8568, lng: 151.2153, zoom: 15, title: 'Sydney Opera House', language: 'en' };

test('createGeolinks() with no options behaves like the top-level functions', () => {
  const geolinks = createGeolinks();
  expect(geolinks.getResourceList()).toEqual(getResourceList());
  expect(geolinks.getLink('osm', data)).toBe(getLink('osm', data));
});

test('a custom resource can be added next to the built-in ones', () => {
  const geolinks = createGeolinks({
    resources: [...defaultResources, { id: 'my map', template: 'https://example.com/?ll={latdegdec},{londegdec}' }],
  });
  expect(geolinks.getLink('my map', data)).toBe('https://example.com/?ll=-33.8568,151.2153');
  expect(geolinks.getLink('osm', data)).toBe(getLink('osm', data));
  expect(geolinks.getResourceList().map((r) => r.id)).toContain('my map');
});

test('custom resources do not leak into the default instance', () => {
  createGeolinks({ resources: [{ id: 'private', template: 'x' }] });
  expect(() => getLink('private', data)).toThrow('Invalid resource ID: private');
});

test('a custom placeholder can be added', () => {
  const geolinks = createGeolinks({
    resources: [{ id: 'pair', template: 'https://example.com/{pair}' }],
    converters: { ...defaultConverters, pair: (d) => `${d.lat};${d.lng}` },
  });
  expect(geolinks.getLink('pair', data)).toBe('https://example.com/-33.8568;151.2153');
});

test('a custom parser can be tried before the built-in ones', () => {
  const plusCode: Parser = {
    name: 'example',
    pattern: /example\.com\/at\/(-?\d+\.\d+)\/(-?\d+\.\d+)/,
    parse: (match) => (match ? { lat: match[1], lng: match[2], zoom: 9 } : null),
  };
  const geolinks = createGeolinks({ parsers: [plusCode, ...defaultParsers] });
  expect(geolinks.parseUrl('https://example.com/at/1.5/2.5')).toEqual({
    lat: '1.5',
    lng: '2.5',
    zoom: 9,
    title: '',
    language: 'en',
  });
});

test('ids and placeholders named like Object.prototype members are not found by accident', () => {
  expect(() => getLink('constructor', data)).toThrow('Invalid resource ID: constructor');
  const geolinks = createGeolinks({ resources: [{ id: 'proto', template: 'a{constructor}b{toString}c' }] });
  expect(geolinks.getLink('proto', data)).toBe('a{constructor}b{toString}c');
});
