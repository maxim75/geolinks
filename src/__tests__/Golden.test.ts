import { getLink, getResourceList, parseUrl } from '../Geolinks';

// Pins the exact output of the public API, so internal refactoring can't change behaviour unnoticed.
// If a change to a resource is intended, update the snapshot with `npm test -- -u` and review the diff.

const points = {
  sydneyFull: { lat: -33.8568, lng: 151.2153, zoom: 15, title: 'Sydney Opera House', language: 'en' },
  seattleBare: { lat: 47.6205, lng: -122.3493 },
  nearZero: { lat: -0.5, lng: -0.25, zoom: 3, title: 'A & B/C', language: 'de' },
};

test('getResourceList', () => {
  expect(getResourceList()).toMatchSnapshot();
});

for (const name of Object.keys(points) as Array<keyof typeof points>) {
  const data = points[name];
  test(`getLink for every resource: ${name}`, () => {
    const links: Record<string, string> = {};
    for (const { id } of getResourceList()) {
      links[id] = getLink(id, data);
    }
    expect(links).toMatchSnapshot();
  });
}

test('getLink rejects an unknown resource', () => {
  expect(() => getLink('no such resource', points.sydneyFull)).toThrow('Invalid resource ID: no such resource');
});

test('parseUrl', () => {
  const urls = [
    'https://tools.wmflabs.org/geohack/geohack.php?pagename=Test&params=-33.8568_N_151.2153_E',
    'https://www.google.com/maps/place/Sydney/@-33.8568,151.2153,15.5z/data=!3m1',
    'see -33.8568, 151.2153 here',
    '-33.8568;151.2153',
    'no coordinates here',
  ];
  expect(urls.map((url) => parseUrl(url))).toMatchSnapshot();
  // A second pass must give the same result (no shared state is mutated).
  expect(urls.map((url) => parseUrl(url))).toEqual(urls.map((url) => parseUrl(url)));
});
