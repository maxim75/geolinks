import { ResourceTemplate } from '../types';
import * as maps from './maps';
import * as imagery from './imagery';
import * as osm from './osm';
import * as wikimedia from './wikimedia';
import * as photos from './photos';
import * as transport from './transport';
import * as realEstate from './realEstate';
import * as weather from './weather';
import * as tools from './tools';
import * as geoformats from './geoformats';
import * as regional from './regional';

/**
 * The built-in resources, in the order getResourceList() returns them.
 * To add a service, define it in the matching category file in this folder and list it here.
 */
export const defaultResources: ResourceTemplate[] = [
  maps.bing,
  imagery.bingAerial,
  maps.google,
  maps.googleNavigate,
  maps.googleTerrain,
  imagery.googleSatellite,
  imagery.googleStreetView,
  imagery.esriWayback,
  imagery.copernicusBrowser,
  maps.osm,
  maps.appleMaps,
  imagery.appleMapsSatellite,
  maps.hereWego,
  maps.mapquest,
  maps.mapyCom,
  imagery.mapyComAerial,
  maps.yandex,
  maps.visicom,
  maps.acmeMapper,
  imagery.acmeMapperSatellite,
  maps.acmeMapperTopo,
  wikimedia.wikidata,
  wikimedia.commons,
  photos.flickr,
  photos.flickrNearby,
  transport.flightradar24,
  maps.streetDirectoryComAu,
  photos.mapillary,
  realEstate.commercialrealestateComAu,
  realEstate.domainComAu,
  realEstate.zillow,
  osm.osmMissingStreets,
  osm.opentopomap,
  osm.openhistoricalmap,
  wikimedia.geohack,
  maps.wikimapia,
  tools.geocaching,
  transport.waze,
  transport.marinetraffic,
  weather.windy,
  geoformats.latlon,
  geoformats.wkt,
  geoformats.geojson,
  geoformats.wikipediaTemplate,
  geoformats.wikimediaCommonsLocation,
  geoformats.geoUri,
  maps.geonamesGoogle,
  tools.geolinks,
  wikimedia.wikishootme,
  wikimedia.wikimap,
  wikimedia.wikipediaNearby,
  tools.geolocator,
  maps.amap,
  maps.baiduMaps,
  maps.kakaoMap,
  regional.amapAustria,
  regional.ikatastr,
  regional.findvej,
  regional.maanmittauslaitos,
  regional.geoportail,
  regional.osMaps,
  regional.mappls,
  regional.balad,
  regional.palestineOpenMaps,
  regional.gsiMaps,
  regional.yahooJapanMap,
  regional.zaAerial,
  regional.zaTopo,
  regional.eswatiniTopo,
  regional.malawiTopo,
  regional.namibiaTopo,
  regional.zimbabweTopo,
];
