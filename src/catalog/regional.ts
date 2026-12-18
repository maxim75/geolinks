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

export const gomapAz: ResourceTemplate = {
  id: 'gomap.az',
  template: 'https://gomap.az/maps/en/@/map;lt={latdegdec};ln={londegdec};z={osmzoom}',
  tags: ['az'],
};

export const amudAnan: ResourceTemplate = {
  id: 'amud anan',
  template: 'https://amudanan.co.il/?lon={londegdec}&lat={latdegdec}',
  tags: ['il', 'ps'],
};

export const agri: ResourceTemplate = {
  id: 'agri',
  template: 'https://agri.openstreetmap.org/?zoom={osmzoom}&lat={latdegdec}&lon={londegdec}',
  tags: ['satellite', 'au'],
};

// Fixed zoom on its own scale.
export const topoquest: ResourceTemplate = {
  id: 'topoquest',
  template: 'https://www.topoquest.com/map.php?lat={latdegdec}&lon={londegdec}&datum=nad83&zoom=8&map=50k',
  tags: ['topo', 'us', 'ca'],
};

export const mapitUk: ResourceTemplate = {
  id: 'mapit uk',
  template: 'https://mapit.mysociety.org/point/4326/{londegdec},{latdegdec}.html',
  tags: ['gb'],
};

// Fixed zoom on its own scale.
export const jaIs: ResourceTemplate = {
  id: 'ja.is',
  template: 'https://en.ja.is/kort#lat={latdegdec}&lon={londegdec}&z=6&mark=1',
  tags: ['is'],
};

// Fixed zoom on its own scale.
export const govmap: ResourceTemplate = {
  id: 'govmap',
  template: 'https://www.govmap.gov.il/?c={londegdec},{latdegdec}&z=5&b=0&lang=en',
  tags: ['il'],
};

export const geomapnavi: ResourceTemplate = {
  id: 'geomapnavi',
  template: 'https://gbank.gsj.jp/geonavi/geonavi.php#{osmzoom},{latdegdec},{londegdec}',
  tags: ['geology', 'jp'],
};

export const gsi3d: ResourceTemplate = {
  id: 'gsi 3d',
  template: 'https://cyberjapandata.gsi.go.jp/3d/site/index.html?did=std&lat={latdegdec}&lon={londegdec}&z={osmzoom}',
  tags: ['topo', 'jp'],
};

export const kart1881Kart: ResourceTemplate = {
  id: '1881 kart',
  template: 'https://kart.1881.no/?lat={latdegdec}&lon={londegdec}&z={osmzoom}&v=0&r=&o=&layer=',
  tags: ['no'],
};

export const finnKart: ResourceTemplate = {
  id: 'finn kart',
  template: 'https://kart.finn.no/?lng={londegdec}&lat={latdegdec}&zoom={osmzoom}&mapType=normap',
  tags: ['no'],
};

export const utNo: ResourceTemplate = {
  id: 'ut.no',
  template: 'https://ut.no/kart#{osmzoom}/{latdegdec}/{londegdec}',
  tags: ['outdoor', 'no'],
};

export const targeo: ResourceTemplate = {
  id: 'targeo',
  template: 'https://mapa.targeo.pl/{titlee},{londegdec},{latdegdec}',
  tags: ['pl'],
};

export const bazakolejowa: ResourceTemplate = {
  id: 'bazakolejowa',
  template: 'https://www.bazakolejowa.pl/index.php?dzial=mapa#{osmzoom}/{latdegdec}/{londegdec}',
  tags: ['pl'],
};

export const ump: ResourceTemplate = {
  id: 'ump',
  template:
    'https://mapa.ump.waw.pl/ump-www/?zoom={osmzoom}&lat={latdegdec}&lon={londegdec}&mlat={latdegdec}&mlon={londegdec}',
  tags: ['pl'],
};

export const navitel: ResourceTemplate = {
  id: 'navitel',
  template: 'https://maps.navitel.su/api/map.html?zoom={osmzoom}&lat={latdegdec}&lon={londegdec}&layers=BF',
  tags: ['ru'],
};

export const gothere: ResourceTemplate = {
  id: 'gothere',
  template: 'https://gothere.sg/maps#q:@{latdegdec}%2C%20{londegdec}:',
  tags: ['sg'],
};

export const taiwanMapService: ResourceTemplate = {
  id: 'taiwan map service',
  template: 'https://maps.nlsc.gov.tw/T09E/mapshow.action?lat={latdegdec}&lon={londegdec}',
  tags: ['tw'],
};

export const longdoMap: ResourceTemplate = {
  id: 'longdo map',
  template: 'https://map.longdo.com/?locale=en&search={latdegdec},{londegdec}',
  tags: ['th'],
};

export const caltopo: ResourceTemplate = {
  id: 'caltopo',
  template: 'https://caltopo.com/map.html#ll={latdegdec},{londegdec}&z={osmzoom}&b=t',
  tags: ['topo', 'us'],
};

export const historicAerials: ResourceTemplate = {
  id: 'historic aerials',
  template: 'https://www.historicaerials.com/?layer=map&zoom={osmzoom}&lat={latdegdec}&lon={londegdec}',
  tags: ['satellite', 'us'],
};

export const nwsForecast: ResourceTemplate = {
  id: 'nws forecast',
  template: 'https://forecast.weather.gov/MapClick.php?lat={latdegdec}&lon={londegdec}',
  tags: ['weather', 'us'],
};

export const usgsTopoview: ResourceTemplate = {
  id: 'usgs topoview',
  template: 'https://ngmdb.usgs.gov/topoview/viewer/#{osmzoom}/{latdegdec}/{londegdec}',
  tags: ['topo', 'us'],
};

export const weatherusa: ResourceTemplate = {
  id: 'weatherusa',
  template:
    'https://www.weatherusa.net/weathernet/live/?q={latdegdec},{londegdec}&zoom={osmzoom}&layers=obs-t,radar,alerts',
  tags: ['weather', 'us'],
};

// Austrian state atlases run the same WebGIS software: `center=lng,lat` in WGS-84 and a 1:N
// `scale`, which each atlas snaps to its nearest preset.

// Shows a liability notice before the map.
export const steiermarkAtlas: ResourceTemplate = {
  id: 'steiermark atlas',
  template:
    'https://gis.stmk.gv.at/wgportal/atlasmobile/map/Basiskarten/Basiskarte?center={londegdec},{latdegdec}&scale={scale}',
  tags: ['at'],
};

export const noeAtlas: ResourceTemplate = {
  id: 'noe atlas',
  template:
    'https://atlas.noe.gv.at/atlas/portal/noe-atlas/map/Planung%20und%20Kataster/Grundst%C3%BCcke?center={londegdec},{latdegdec}&scale={scale}',
  tags: ['at'],
};

export const sagis: ResourceTemplate = {
  id: 'sagis',
  template:
    'https://www.salzburg.gv.at/sagismobile/sagisonline/map/Basiskarten/Alle%20Themen?center={londegdec},{latdegdec}&scale={scale}',
  tags: ['at'],
};

export const tirisMaps: ResourceTemplate = {
  id: 'tiris maps',
  template: 'https://tirismaps.tirol.gv.at/webgis/map/tiris/tirismaps?center={londegdec},{latdegdec}&scale={scale}',
  tags: ['at'],
};

// National grids: these services take projected coordinates rather than latitude and longitude.

export const streetmap: ResourceTemplate = {
  id: 'streetmap',
  template: 'https://www.streetmap.co.uk/grid/{osgbE}_{osgbN}_106',
  tags: ['gb'],
};

// Level 10 is street scale; the viewer's levels don't follow web map zooms.
export const geoportalLt: ResourceTemplate = {
  id: 'geoportal.lt',
  template: 'https://www.geoportal.lt/map/#x={lks94E}&y={lks94N}&l=10&s=3346',
  tags: ['lt'],
};

export const norgeskart: ResourceTemplate = {
  id: 'norgeskart',
  template: 'https://norgeskart.no/?zoom={osmzoom}&lon={utm33E}&lat={utm33N}&markerLon={utm33E}&markerLat={utm33N}',
  tags: ['topo', 'no'],
};

export const gisZh: ResourceTemplate = {
  id: 'gis zh',
  template: 'https://maps.zh.ch/?topic=BASISKARTEZH&scale=10000&x={swissE}&y={swissN}&markers=ring',
  tags: ['ch'],
};

export const swisstopo: ResourceTemplate = {
  id: 'swisstopo',
  template:
    'https://map.geo.admin.ch/#/map?lang={language}&center={swissE},{swissN}&z=10&crosshair=marker,{swissE},{swissN}',
  tags: ['topo', 'ch'],
};

export const searchCh: ResourceTemplate = {
  id: 'search.ch',
  template: 'https://map.search.ch/{swissE},{swissN}',
  tags: ['ch'],
};
