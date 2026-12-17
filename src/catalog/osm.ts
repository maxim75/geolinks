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

export const openstreetbrowser: ResourceTemplate = {
  id: 'openstreetbrowser',
  template: 'https://openstreetbrowser.org/#map={osmzoom}/{latdegdec}/{londegdec}',
  tags: ['osm'],
};

export const openInfrastructureMap: ResourceTemplate = {
  id: 'open infrastructure map',
  template: 'https://openinframap.org/#{osmzoom}/{latdegdec}/{londegdec}',
  tags: ['osm'],
};

export const openrailwaymap: ResourceTemplate = {
  id: 'openrailwaymap',
  template:
    'https://www.openrailwaymap.org/?lang={language}&lat={latdegdec}&lon={londegdec}&zoom={osmzoom}&style=standard',
  tags: ['osm', 'transport'],
};

export const waterwaymap: ResourceTemplate = {
  id: 'waterwaymap',
  template: 'https://waterwaymap.org/#map={osmzoom}/{latdegdec}/{londegdec}',
  tags: ['osm'],
};

export const openseamap: ResourceTemplate = {
  id: 'openseamap',
  template: 'https://map.openseamap.org/?zoom={osmzoom}&lat={latdegdec}&lon={londegdec}',
  tags: ['osm', 'transport'],
};
