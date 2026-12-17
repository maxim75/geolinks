import { getLink } from '../Geolinks';

const data = { lat: -33.8568, lng: 151.2153, zoom: 15, title: 'Sydney Opera House', language: 'en' };

test('getLink opentopomap', () => {
  expect(getLink('opentopomap', data)).toBe('https://opentopomap.org/#marker=15/-33.8568/151.2153');
});

test('getLink openhistoricalmap', () => {
  expect(getLink('openhistoricalmap', data)).toBe(
    'https://www.openhistoricalmap.org/?mlat=-33.8568&mlon=151.2153&zoom=15',
  );
});
