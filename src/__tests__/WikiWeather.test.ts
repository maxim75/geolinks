import { getLink } from '../Geolinks';

const data = { lat: -33.8568, lng: 151.2153, zoom: 15, title: 'Sydney Opera House', language: 'en' };

test('getLink wikimap', () => {
  expect(getLink('wikimap', data)).toBe('https://wikimap.toolforge.org/?lat=-33.8568&lon=151.2153&zoom=15&lang=en');
});

test('getLink wikipedia nearby', () => {
  expect(getLink('wikipedia nearby', data)).toBe(
    'https://en.wikipedia.org/w/index.php?search=nearcoord%3A2km%2C-33.8568%2C151.2153&ns0=1',
  );
});

test('getLink wikipedia nearby uses language', () => {
  expect(getLink('wikipedia nearby', { ...data, language: 'de' }).startsWith('https://de.wikipedia.org/')).toBe(true);
});

test('getLink windy', () => {
  expect(getLink('windy', data)).toBe('https://www.windy.com/?-33.8568,151.2153,15');
});
