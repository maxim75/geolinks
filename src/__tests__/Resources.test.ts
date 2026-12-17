import { resourcesHash } from '../Resources';

test('get osm template', () => {
  expect((resourcesHash['osm'] as any).template).toBe(
    'https://www.openstreetmap.org/?mlat={latdegdec}&mlon={londegdec}&zoom={osmzoom}&layers=M',
  );
});

test.each(['arctic.io', 'fotki.yandex.ru'])('dead service %s is not listed', (id) => {
  expect(resourcesHash[id]).toBeUndefined();
});
