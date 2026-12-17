// Coordinate tools and geocaching.

import { ResourceTemplate } from '../types';

export const geocaching: ResourceTemplate = {
  id: 'geocaching',
  template: 'https://www.geocaching.com/map/?ll={latdegdec},{londegdec}&z={osmzoom}',
  tags: [],
};

export const geolinks: ResourceTemplate = {
  id: 'geolinks',
  template: 'http://geolinks.kozlenko.info/?q={latdegdec},{londegdec}',
  tags: [],
};

export const geolocator: ResourceTemplate = {
  id: 'geolocator',
  template: 'https://tools.freeside.sk/geolocator/geolocator.html?{latdegdec},{londegdec}',
};

// Details and nearby places for the point.
export const geody: ResourceTemplate = {
  id: 'geody',
  template: 'https://www.geody.com/geolook.php?world=terra&lat={latdegdec}&lon={londegdec}',
  tags: [],
};

export const heavensAbove: ResourceTemplate = {
  id: 'heavens-above',
  template: 'https://www.heavens-above.com/?lat={latdegdec}&lng={londegdec}&alt=0',
  tags: ['astronomy'],
};

export const aprsTo: ResourceTemplate = {
  id: 'aprs.to',
  template: 'https://aprs.to/?center={latdegdec},{londegdec}&zoom={osmzoom}',
  tags: ['radio'],
};

export const mapit: ResourceTemplate = {
  id: 'mapit',
  template: 'https://global.mapit.mysociety.org/point/4326/{londegdec},{latdegdec}.html',
  tags: [],
};

export const peakfinder: ResourceTemplate = {
  id: 'peakfinder',
  template: 'https://www.peakfinder.com/?lat={latdegdec}&lng={londegdec}&name={titlee}',
  tags: ['outdoor'],
};

export const fmDxMaps: ResourceTemplate = {
  id: 'fm-dx maps',
  template: 'https://maps.fmdx.org/#lat={latdegdec}&lon={londegdec}&r=50',
  tags: ['radio'],
};
