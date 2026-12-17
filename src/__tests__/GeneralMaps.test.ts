import { getLink } from '../Geolinks';

const data = { lat: -33.8568, lng: 151.2153, zoom: 15, title: 'Sydney Opera House', language: 'en' };

test('getLink apple maps', () => {
  expect(getLink('apple maps', data)).toBe('https://maps.apple.com/?ll=-33.8568,151.2153&q=-33.8568,151.2153&z=15');
});

test('getLink here wego', () => {
  expect(getLink('here wego', data)).toBe(
    'https://wego.here.com/location/?map=-33.8568,151.2153,15&msg=Sydney%20Opera%20House',
  );
});

test('getLink mapquest', () => {
  expect(getLink('mapquest', data)).toBe('https://www.mapquest.com/latlng/-33.8568,151.2153?zoom=15');
});

test('getLink mapy.com', () => {
  expect(getLink('mapy.com', data)).toBe(
    'https://mapy.com/en/zakladni?x=151.2153&y=-33.8568&z=15&source=coor&id=151.2153,-33.8568',
  );
});
