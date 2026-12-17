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
