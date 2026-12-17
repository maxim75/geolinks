// Wikipedia, Wikidata and Wikimedia Commons tools.

import { ResourceTemplate } from '../types';

export const wikidata: ResourceTemplate = {
  id: 'wikidata',
  template: 'https://tools.wmflabs.org/wikidata-todo/around.html?lat={latdegdec}&lon={londegdec}&radius=15&lang=en',
};

export const commons: ResourceTemplate = {
  id: 'commons',
  template:
    'https://tools.wmflabs.org/wiwosm/osm-on-ol/commons-on-osm.php?zoom={osmzoom}&lat={latdegdec}&lon={londegdec}',
  tags: ['photo'],
};

export const geohack: ResourceTemplate = {
  id: 'geohack',
  template:
    'https://tools.wmflabs.org/geohack/geohack.php?pagename=Test&params={latdegabs}_{latminint}_{latsecdec}_{latNS}_{londegabs}_{lonminint}_{lonsecdec}_{lonEW}',
  tags: [],
};

export const wikishootme: ResourceTemplate = {
  id: 'wikishootme',
  template: 'https://tools.wmflabs.org/wikishootme/index.html#lat={latdegdec}&lng={londegdec}&zoom={osmzoom}',
};

export const wikimap: ResourceTemplate = {
  id: 'wikimap',
  template: 'https://wikimap.toolforge.org/?lat={latdegdec}&lon={londegdec}&zoom={osmzoom}&lang={language}',
  tags: ['photo'],
};

export const wikipediaNearby: ResourceTemplate = {
  id: 'wikipedia nearby',
  template: 'https://{language}.wikipedia.org/w/index.php?search=nearcoord%3A2km%2C{latdegdec}%2C{londegdec}&ns0=1',
  tags: [],
};

export const osmGadgetLeaflet: ResourceTemplate = {
  id: 'osm-gadget-leaflet',
  template:
    'https://osm-gadget-leaflet.toolforge.org/#/?lat={latdegdec}&lon={londegdec}&zoom={osmzoom}&lang={language}',
  tags: [],
};

export const wikipediaWorld: ResourceTemplate = {
  id: 'wikipedia world',
  template:
    'https://wiwosm.toolforge.org/osm-on-ol/kml-on-ol.php?la={language}&uselang={language}&lon={londegdec}&lat={latdegdec}&rang=50&map=1',
  tags: [],
};
