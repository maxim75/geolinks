// Weather maps and forecasts.

import { ResourceTemplate } from '../types';

export const windy: ResourceTemplate = {
  id: 'windy',
  template: 'https://www.windy.com/?{latdegdec},{londegdec},{osmzoom}',
  tags: ['weather'],
};
