// Photo maps.

import { ResourceTemplate } from '../types';

export const flickr: ResourceTemplate = {
  id: 'flickr',
  template: 'https://www.flickr.com/map/?fLat={latdegdec}&fLon={londegdec}&zl={osmzoom}',
  tags: ['photo'],
};

export const mapillary: ResourceTemplate = {
  id: 'mapillary',
  template: 'https://www.mapillary.com/app/?lat={latdegdec}&lng={londegdec}&z={osmzoom}',
  tags: ['photo'],
};

export const flickrNearby: ResourceTemplate = {
  id: 'flickr nearby',
  template: 'https://www.flickr.com/nearby/{latdegdec},{londegdec}',
  tags: ['photo'],
};
