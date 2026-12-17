import { getLink, getResourceList } from '../Geolinks';

test('getLink osm', () => {
  expect(getLink('osm', { lat: -33.1, lng: 151.1 })).toBe(
    'https://www.openstreetmap.org/?mlat=-33.1&mlon=151.1&zoom=undefined&layers=M',
  );
});

test('getLink mapillary', () => {
  expect(getLink('mapillary', { lat: -33.8568, lng: 151.2153, zoom: 15 })).toBe(
    'https://www.mapillary.com/app/?lat=-33.8568&lng=151.2153&z=15',
  );
});

test('getResourceList', () => {
  const resources = getResourceList();
  expect(resources[0].id).toBe('bing');
});
