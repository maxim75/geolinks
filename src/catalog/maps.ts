// General-purpose web maps.

import { ResourceTemplate } from '../types';

export const bing: ResourceTemplate = {
  id: 'bing',
  template:
    'https://www.bing.com/maps/?v=2&cp={latdegdec}~{londegdec}&style=r&lvl={osmzoom}&sp=Point.{latdegdec}_{londegdec}_{titlee}___',
};

export const google: ResourceTemplate = {
  id: 'google',
  template:
    'https://www.google.com/maps?ll={latdegdec},{londegdec}&q={latdegdec},{londegdec}&hl={language}&t=m&z={osmzoom}',
};

export const googleNavigate: ResourceTemplate = {
  id: 'google navigate',
  template: 'https://www.google.com/maps/dir/?api=1&destination={latdegdec},{londegdec}',
};

export const osm: ResourceTemplate = {
  id: 'osm',
  template: 'https://www.openstreetmap.org/?mlat={latdegdec}&mlon={londegdec}&zoom={osmzoom}&layers=M',
};

export const appleMaps: ResourceTemplate = {
  id: 'apple maps',
  template: 'https://maps.apple.com/?ll={latdegdec},{londegdec}&q={latdegdec},{londegdec}&z={osmzoom}',
  tags: [],
};

export const hereWego: ResourceTemplate = {
  id: 'here wego',
  template: 'https://wego.here.com/location/?map={latdegdec},{londegdec},{osmzoom}&msg={titlee}',
  tags: [],
};

export const mapquest: ResourceTemplate = {
  id: 'mapquest',
  template: 'https://www.mapquest.com/latlng/{latdegdec},{londegdec}?zoom={osmzoom}',
  tags: [],
};

export const mapyCom: ResourceTemplate = {
  id: 'mapy.com',
  template:
    'https://mapy.com/en/zakladni?x={londegdec}&y={latdegdec}&z={osmzoom}&source=coor&id={londegdec},{latdegdec}',
  tags: [],
};

export const yandex: ResourceTemplate = {
  id: 'yandex',
  template: 'https://maps.yandex.ru/?ll={londegdec},{latdegdec}&l=map&pt={londegdec},{latdegdec}&z={osmzoom}',
};

export const visicom: ResourceTemplate = {
  id: 'visicom',
  template:
    'http://maps.visicom.ua/#lng={londegdec};lat={latdegdec};z=6;map=ukraine_en;lngm={londegdec};latm={latdegdec};',
  tags: ['country-ua'],
};

export const acmeMapper: ResourceTemplate = {
  id: 'acme mapper',
  template:
    'http://mapper.acme.com/?ll={latdegdec},{londegdec}&z={osmzoom}&t=M&marker0={latdegdec},{londegdec},{titlee}',
};

export const streetDirectoryComAu: ResourceTemplate = {
  id: 'street-directory.com.au',
  template:
    'http://www.street-directory.com.au/sd_new/genmap.cgi?x={londegdec}&y={latdegdec}&sizex=800&sizey=800&level=5&star=6',
  tags: ['country-au'],
};

export const wikimapia: ResourceTemplate = {
  id: 'wikimapia',
  template: 'http://wikimapia.org/#lang=en&lat={latdegdec}&lon={londegdec}&z={osmzoom}',
  tags: [],
};

export const geonamesGoogle: ResourceTemplate = {
  id: 'geonames google',
  template: 'http://www.geonames.org/maps/google_{latdegdec}_{londegdec}.html',
  tags: [],
};

export const googleTerrain: ResourceTemplate = {
  id: 'google terrain',
  template:
    'https://www.google.com/maps/place/{latdegdec},{londegdec}/@{latdegdec},{londegdec},{osmzoom}z/data=!5m1!1e4?hl={language}',
  tags: ['topo'],
};

export const acmeMapperTopo: ResourceTemplate = {
  id: 'acme mapper topo',
  template:
    'http://mapper.acme.com/?ll={latdegdec},{londegdec}&z={osmzoom}&t=T&marker0={latdegdec},{londegdec},{titlee}',
  tags: ['topo'],
};

// China's and Korea's main maps. Amap and Baidu convert WGS-84 to their own datums when told to.
export const amap: ResourceTemplate = {
  id: 'amap',
  template: 'https://uri.amap.com/marker?position={londegdec},{latdegdec}&name={titlee}&coordinate=wgs84&src=geolinks',
  tags: ['cn'],
};

export const baiduMaps: ResourceTemplate = {
  id: 'baidu maps',
  template:
    'https://api.map.baidu.com/marker?location={latdegdec},{londegdec}&title={titlee}&content={titlee}&output=html&coord_type=wgs84&src=geolinks',
  tags: ['cn'],
};

export const kakaoMap: ResourceTemplate = {
  id: 'kakao map',
  template: 'https://map.kakao.com/link/map/{titlee},{latdegdec},{londegdec}',
  tags: ['kr'],
};

export const tomtom: ResourceTemplate = {
  id: 'tomtom',
  template: 'https://plan.tomtom.com/en?p={latdegdec},{londegdec},{osmzoom}z',
  tags: [],
};

// Converts WGS-84 to GCJ-02 itself.
export const tencentMaps: ResourceTemplate = {
  id: 'tencent maps',
  template:
    'https://apis.map.qq.com/uri/v1/marker?marker=coord:{latdegdec},{londegdec};title:{titlee}&coord_type=1&referer=geolinks',
  tags: ['cn'],
};
