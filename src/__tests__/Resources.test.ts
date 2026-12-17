import { getLink } from '../Geolinks';
import { resources, resourcesHash } from '../Resources';
import * as regional from '../catalog/regional';
import { ResourceTemplate } from '../types';

test('resource ids are unique', () => {
  const ids = resources.map((r) => r.id);
  const duplicates = ids.filter((id, i) => ids.indexOf(id) !== i);
  expect(duplicates).toEqual([]);
});

test('geolocator template', () => {
  expect((resourcesHash['geolocator'] as any).template).toBe(
    'https://tools.freeside.sk/geolocator/geolocator.html?{latdegdec},{londegdec}',
  );
});

test('get osm template', () => {
  expect((resourcesHash['osm'] as any).template).toBe(
    'https://www.openstreetmap.org/?mlat={latdegdec}&mlon={londegdec}&zoom={osmzoom}&layers=M',
  );
});

test.each(['arctic.io', 'fotki.yandex.ru'])('dead service %s is not listed', (id) => {
  expect(resourcesHash[id]).toBeUndefined();
});

test.each(resources.map((r) => r.id))('%s link has no unfilled placeholder', (id) => {
  const link = getLink(id, { lat: -33.8568, lng: 151.2153, zoom: 15, title: 'Sydney Opera House', language: 'en' });
  expect(link).not.toMatch(/\{[^}\s]+\}/);
});

test('yandex link centres on the point with a marker', () => {
  expect(getLink('yandex', { lat: -33.8568, lng: 151.2153, zoom: 15 })).toBe(
    'https://maps.yandex.ru/?ll=151.2153,-33.8568&l=map&pt=151.2153,-33.8568&z=15',
  );
});

test.each([
  ['bing aerial', 'satellite'],
  ['apple maps satellite', 'satellite'],
  ['mapy.com aerial', 'satellite'],
  ['acme mapper satellite', 'satellite'],
  ['google terrain', 'topo'],
  ['acme mapper topo', 'topo'],
  ['flickr nearby', 'photo'],
])('variant %s is tagged %s', (id, tag) => {
  expect(resourcesHash[id].tags).toContain(tag);
});

test.each([
  ['amap austria', 'at'],
  ['amap', 'cn'],
  ['baidu maps', 'cn'],
  ['ikatastr', 'cz'],
  ['findvej', 'dk'],
  ['maanmittauslaitos', 'fi'],
  ['geoportail', 'fr'],
  ['os maps', 'gb'],
  ['mappls', 'in'],
  ['balad', 'ir'],
  ['palestine open maps', 'ps'],
  ['gsi maps', 'jp'],
  ['yahoo japan map', 'jp'],
  ['kakao map', 'kr'],
  ['za aerial', 'za'],
  ['za topo', 'za'],
  ['eswatini topo', 'sz'],
  ['malawi topo', 'mw'],
  ['namibia topo', 'na'],
  ['zimbabwe topo', 'zw'],
])('regional resource %s is tagged %s', (id, country) => {
  expect(resourcesHash[id].tags).toContain(country);
});

test('baidu and amap are told the point is WGS-84', () => {
  const location = { lat: 39.9163, lng: 116.3972, title: 'Forbidden City' };
  expect(getLink('baidu maps', location)).toContain('coord_type=wgs84');
  expect(getLink('amap', location)).toContain('coordinate=wgs84');
});

test.each(Object.keys(regional).map((name) => (regional as { [name: string]: ResourceTemplate })[name].id))(
  'regional resource %s has a country code tag',
  (id) => {
    expect(resourcesHash[id].tags!.some((tag) => /^[a-z]{2}$/.test(tag))).toBe(true);
  },
);
