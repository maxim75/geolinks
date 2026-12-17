// Maps and tools built on OpenStreetMap data.

import { ResourceTemplate } from '../types';

export const osmMissingStreets: ResourceTemplate = {
  id: 'osm missing streets',
  template:
    'http://tools.geofabrik.de/osmi/?view=highways&lon={londegdec}&lat={latdegdec}&zoom={osmzoom}&overlays=name_missing_major,name_missing_minor',
  tags: ['osm'],
};

export const opentopomap: ResourceTemplate = {
  id: 'opentopomap',
  template: 'https://opentopomap.org/#marker={osmzoom}/{latdegdec}/{londegdec}',
  tags: ['osm'],
};

export const openhistoricalmap: ResourceTemplate = {
  id: 'openhistoricalmap',
  template: 'https://www.openhistoricalmap.org/?mlat={latdegdec}&mlon={londegdec}&zoom={osmzoom}',
  tags: ['osm'],
};
