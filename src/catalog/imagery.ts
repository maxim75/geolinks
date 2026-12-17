// Satellite, aerial and street-level imagery.

import { ResourceTemplate } from '../types';

export const googleSatellite: ResourceTemplate = {
  id: 'google satellite',
  template:
    'https://www.google.com/maps?ll={latdegdec},{londegdec}&q={latdegdec},{londegdec}&hl={language}&t=h&z={osmzoom}',
  tags: ['satellite'],
};

export const googleStreetView: ResourceTemplate = {
  id: 'google street view',
  template: 'https://www.google.com/maps/@?api=1&map_action=pano&viewpoint={latdegdec},{londegdec}',
  tags: ['photo'],
};

export const esriWayback: ResourceTemplate = {
  id: 'esri wayback',
  template: 'https://livingatlas.arcgis.com/wayback/#mapCenter={londegdec},{latdegdec},{osmzoom}',
  tags: ['satellite'],
};

export const copernicusBrowser: ResourceTemplate = {
  id: 'copernicus browser',
  template: 'https://browser.dataspace.copernicus.eu/?zoom={osmzoom}&lat={latdegdec}&lng={londegdec}',
  tags: ['satellite'],
};
