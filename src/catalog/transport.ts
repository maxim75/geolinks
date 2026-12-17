// Live traffic, flight and ship trackers.

import { ResourceTemplate } from '../types';

export const flightradar24: ResourceTemplate = {
  id: 'flightradar24',
  template: 'http://www.flightradar24.com/{latdegdec},{londegdec}/{osmzoom}',
  tags: ['transport'],
};

export const waze: ResourceTemplate = {
  id: 'waze',
  template: 'https://www.waze.com/livemap/?zoom={osmzoom}&lat={latdegdec}&lon={londegdec}',
  tags: ['transport'],
};

export const marinetraffic: ResourceTemplate = {
  id: 'marinetraffic',
  template: 'https://www.marinetraffic.com/en/ais/home/centerx:{londegdec}/centery:{latdegdec}/zoom:{osmzoom}',
  tags: ['transport'],
};

// Fixed zoom on its own scale.
export const skyvector: ResourceTemplate = {
  id: 'skyvector',
  template: 'https://skyvector.com/?ll={latdegdec},{londegdec}&zoom=2',
  tags: ['transport'],
};
