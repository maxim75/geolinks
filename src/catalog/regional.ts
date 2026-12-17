// National and regional maps. Each is tagged with the ISO 3166 code of the country it covers.

import { ResourceTemplate } from '../types';

export const amapAustria: ResourceTemplate = {
  id: 'amap austria',
  template: 'https://maps.bev.gv.at/#/center/{londegdec},{latdegdec}/zoom/{osmzoom}',
  tags: ['topo', 'at'],
};

export const ikatastr: ResourceTemplate = {
  id: 'ikatastr',
  template: 'https://ikatastr.cz/#&kde={latdegdec},{londegdec},{osmzoom}',
  tags: ['cz'],
};

export const findvej: ResourceTemplate = {
  id: 'findvej',
  template: 'https://findvej.dk/?longitude={londegdec}&latitude={latdegdec}',
  tags: ['dk'],
};

export const maanmittauslaitos: ResourceTemplate = {
  id: 'maanmittauslaitos',
  template:
    'https://kuvaton.toolforge.org/wgs84-to-epsg3067?lat={latdegdec}&lon={londegdec}&url=https://asiointi.maanmittauslaitos.fi/karttapaikka/%3Flang=en%26share=customMarker%26zoom=5%26n=__N__%26e=__E__%26title={titlee}',
  tags: ['topo', 'fi'],
};

export const geoportail: ResourceTemplate = {
  id: 'geoportail',
  template: 'https://cartes.gouv.fr/explorer-les-cartes/?c={londegdec},{latdegdec}&z={osmzoom}&permalink=yes',
  tags: ['topo', 'fr'],
};

export const osMaps: ResourceTemplate = {
  id: 'os maps',
  template:
    'https://explore.osmaps.com/pin?lat={latdegdec}&lon={londegdec}&zoom={osmzoom}&overlays=&style=Standard&type=2d',
  tags: ['topo', 'gb'],
};

// Opens on a "View location on map" page; one click shows the point.
export const mappls: ResourceTemplate = {
  id: 'mappls',
  template: 'https://mappls.com/@{latdegdec},{londegdec}',
  tags: ['in'],
};

export const balad: ResourceTemplate = {
  id: 'balad',
  template: 'https://balad.ir/location?latitude={latdegdec}&longitude={londegdec}&zoom={osmzoom}',
  tags: ['ir'],
};

export const palestineOpenMaps: ResourceTemplate = {
  id: 'palestine open maps',
  template:
    'https://palopenmaps.org/en/maps?basemap=14&overlay=pal1940&color=status&toggles=year#{osmzoom},{londegdec},{latdegdec}',
  tags: ['ps', 'il'],
};

export const gsiMaps: ResourceTemplate = {
  id: 'gsi maps',
  template: 'https://maps.gsi.go.jp/#{osmzoom}/{latdegdec}/{londegdec}/',
  tags: ['topo', 'jp'],
};

export const yahooJapanMap: ResourceTemplate = {
  id: 'yahoo japan map',
  template: 'https://map.yahoo.co.jp/place?lat={latdegdec}&lon={londegdec}&zoom={osmzoom}',
  tags: ['jp'],
};

// South African NGI imagery and topographic maps, and scanned topographic maps of neighbouring countries,
// all served by openstreetmap.org.za.
export const zaAerial: ResourceTemplate = {
  id: 'za aerial',
  template: 'https://aerial.openstreetmap.org.za/?lon={londegdec}&lat={latdegdec}&zoom={osmzoom}',
  tags: ['satellite', 'za'],
};

export const zaTopo: ResourceTemplate = {
  id: 'za topo',
  template: 'https://topo.openstreetmap.org.za/?lon={londegdec}&lat={latdegdec}&zoom={osmzoom}',
  tags: ['topo', 'za'],
};

export const eswatiniTopo: ResourceTemplate = {
  id: 'eswatini topo',
  template: 'https://eswatini-topo.openstreetmap.org.za/#zoom={osmzoom}&lat={latdegdec}&lon={londegdec}',
  tags: ['topo', 'sz'],
};

export const malawiTopo: ResourceTemplate = {
  id: 'malawi topo',
  template: 'https://malawi-topo.openstreetmap.org.za/#zoom={osmzoom}&lat={latdegdec}&lon={londegdec}',
  tags: ['topo', 'mw'],
};

export const namibiaTopo: ResourceTemplate = {
  id: 'namibia topo',
  template: 'https://namibia-topo.openstreetmap.org.za/#zoom={osmzoom}&lat={latdegdec}&lon={londegdec}',
  tags: ['topo', 'na'],
};

export const zimbabweTopo: ResourceTemplate = {
  id: 'zimbabwe topo',
  template: 'https://zimbabwe-topo.openstreetmap.org.za/#zoom={osmzoom}&lat={latdegdec}&lon={londegdec}',
  tags: ['topo', 'zw'],
};
