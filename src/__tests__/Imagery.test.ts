import { getLink } from '../Geolinks';

const data = { lat: -33.8568, lng: 151.2153, zoom: 15, title: 'Sydney Opera House', language: 'en' };

test('getLink google satellite', () => {
  expect(getLink('google satellite', data)).toBe(
    'https://www.google.com/maps?ll=-33.8568,151.2153&q=-33.8568,151.2153&hl=en&t=h&z=15',
  );
});

test('getLink google street view', () => {
  expect(getLink('google street view', data)).toBe(
    'https://www.google.com/maps/@?api=1&map_action=pano&viewpoint=-33.8568,151.2153',
  );
});

test('getLink esri wayback', () => {
  expect(getLink('esri wayback', data)).toBe('https://livingatlas.arcgis.com/wayback/#mapCenter=151.2153,-33.8568,15');
});

test('getLink copernicus browser', () => {
  expect(getLink('copernicus browser', data)).toBe(
    'https://browser.dataspace.copernicus.eu/?zoom=15&lat=-33.8568&lng=151.2153',
  );
});
