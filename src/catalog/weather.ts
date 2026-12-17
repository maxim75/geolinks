// Weather maps and forecasts.

import { ResourceTemplate } from '../types';

export const windy: ResourceTemplate = {
  id: 'windy',
  template: 'https://www.windy.com/?{latdegdec},{londegdec},{osmzoom}',
  tags: ['weather'],
};

export const nasaFirms: ResourceTemplate = {
  id: 'nasa firms',
  template: 'https://firms.modaps.eosdis.nasa.gov/map/#d:today;@{londegdec},{latdegdec},{osmzoom}z',
  tags: ['satellite'],
};

export const lightningmaps: ResourceTemplate = {
  id: 'lightningmaps',
  template: 'https://www.lightningmaps.org/?lang={language}#y={latdegdec};x={londegdec};z={osmzoom}',
  tags: ['weather'],
};
