import { getLink, getResourceList } from '../Geolinks';

test('getLink osm', () => {
  expect(getLink('osm', { lat: -33.1, lng: 151.1 })).toBe(
    'https://www.openstreetmap.org/?mlat=-33.1&mlon=151.1&zoom=undefined&layers=M',
  );
});

test('getLink domain.com.au uses NW corner as startloc and SE corner as endloc', () => {
  const url = new URL(getLink('domain.com.au', { lat: -33.8568, lng: 151.2153 }));
  expect(url.origin + url.pathname).toBe('https://www.domain.com.au/sale/');
  expect(url.searchParams.get('displaymap')).toBe('1');

  const [startLat, startLng] = url.searchParams.get('startloc')!.split(',').map(Number);
  const [endLat, endLng] = url.searchParams.get('endloc')!.split(',').map(Number);
  expect(startLat).toBeGreaterThan(-33.8568); // north
  expect(startLng).toBeLessThan(151.2153); // west
  expect(endLat).toBeLessThan(-33.8568); // south
  expect(endLng).toBeGreaterThan(151.2153); // east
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
