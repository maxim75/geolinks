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

export const bingAerial: ResourceTemplate = {
  id: 'bing aerial',
  template:
    'https://www.bing.com/maps/?v=2&cp={latdegdec}~{londegdec}&style=h&lvl={osmzoom}&sp=Point.{latdegdec}_{londegdec}_{titlee}___',
  tags: ['satellite'],
};

export const appleMapsSatellite: ResourceTemplate = {
  id: 'apple maps satellite',
  template: 'https://maps.apple.com/?ll={latdegdec},{londegdec}&q={latdegdec},{londegdec}&z={osmzoom}&t=k',
  tags: ['satellite'],
};

export const mapyComAerial: ResourceTemplate = {
  id: 'mapy.com aerial',
  template:
    'https://mapy.com/en/letecka?x={londegdec}&y={latdegdec}&z={osmzoom}&source=coor&id={londegdec},{latdegdec}',
  tags: ['satellite'],
};

export const acmeMapperSatellite: ResourceTemplate = {
  id: 'acme mapper satellite',
  template:
    'http://mapper.acme.com/?ll={latdegdec},{londegdec}&z={osmzoom}&t=SL&marker0={latdegdec},{londegdec},{titlee}',
  tags: ['satellite'],
};

export const blueMarble: ResourceTemplate = {
  id: 'blue marble',
  template: 'https://blue-marble.de/nightlights?ll={latdegdec},{londegdec}',
  tags: ['satellite'],
};

export const earthEngineTimelapse: ResourceTemplate = {
  id: 'earth engine timelapse',
  template: 'https://earthengine.google.com/timelapse/#v={latdegdec},{londegdec},{osmzoom},latLng&t=3.04',
  tags: ['satellite'],
};

// Caps the zoom at 11.
export const zoomEarth: ResourceTemplate = {
  id: 'zoom earth',
  template: 'https://zoom.earth/maps/satellite/#view={latdegdec},{londegdec},{osmzoom}z',
  tags: ['satellite'],
};

// Camera looking straight down from {altitudem} metres, about as much ground as a map at that zoom.
export const googleEarth: ResourceTemplate = {
  id: 'google earth',
  template: 'https://earth.google.com/web/@{latdegdec},{londegdec},0a,{altitudem}d,35y,0h,0t,0r',
  tags: ['satellite'],
};
