import { resources, resourcesHash } from '../Resources';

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
