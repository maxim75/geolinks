// Coordinates as text in common formats, not links.

import { ResourceTemplate } from '../types';

export const latlon: ResourceTemplate = {
  id: 'latlon',
  template: '{latdegdec},{londegdec}',
  tags: ['geoformat'],
};

export const wkt: ResourceTemplate = {
  id: 'wkt',
  template: 'POINT({londegdec} {latdegdec})',
  tags: ['geoformat'],
};

export const geojson: ResourceTemplate = {
  id: 'geojson',
  template: '{ "type": "Point", "coordinates": [ {londegdec}, {latdegdec} ] }',
  tags: ['geoformat'],
};

export const wikipediaTemplate: ResourceTemplate = {
  id: 'wikipedia template',
  template: '{{Coord |{latdegdec}|{londegdec}display=title} }',
  tags: ['geoformat'],
};

export const wikimediaCommonsLocation: ResourceTemplate = {
  id: 'wikimedia commons location',
  template: '{{Location dec|{latdegdec}|{londegdec}}}',
  tags: ['geoformat'],
};

export const geoUri: ResourceTemplate = {
  id: 'geo uri',
  template: 'geo:{latdegdec},{londegdec}',
  tags: ['geoformat'],
};
