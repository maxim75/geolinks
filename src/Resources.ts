/*
 * Copyright (C) 2020 Maksym Kozlenko <max@kozlenko.info>
 *
 * This software may be modified and distributed under the terms
 * of the MIT license.  See the LICENSE file for details.
 */

export interface Resource {
  id: string;
  tags?: string[];
}
export interface ResourceTemplate extends Resource {
  template: string;
}

export const resources: ResourceTemplate[] = [
  {
    id: 'bing',
    template:
      'https://www.bing.com/maps/?v=2&cp={latdegdec}~{londegdec}&style=r&lvl={osmzoom}&sp=Point.{latdegdec}_{londegdec}_{titlee}___',
  },
  {
    id: 'google',
    template:
      'https://www.google.com/maps?ll={latdegdec},{londegdec}&q={latdegdec},{londegdec}&hl={language}&t=m&z={osmzoom}',
  },
  {
    id: 'google navigate',
    template: 'https://www.google.com/maps/dir/?api=1&destination={latdegdec},{londegdec}',
  },
  {
    id: 'google satellite',
    template:
      'https://www.google.com/maps?ll={latdegdec},{londegdec}&q={latdegdec},{londegdec}&hl={language}&t=h&z={osmzoom}',
    tags: ['satellite'],
  },
  {
    id: 'google street view',
    template: 'https://www.google.com/maps/@?api=1&map_action=pano&viewpoint={latdegdec},{londegdec}',
    tags: ['photo'],
  },
  {
    id: 'esri wayback',
    template: 'https://livingatlas.arcgis.com/wayback/#mapCenter={londegdec},{latdegdec},{osmzoom}',
    tags: ['satellite'],
  },
  {
    id: 'copernicus browser',
    template: 'https://browser.dataspace.copernicus.eu/?zoom={osmzoom}&lat={latdegdec}&lng={londegdec}',
    tags: ['satellite'],
  },
  {
    id: 'osm',
    template: 'https://www.openstreetmap.org/?mlat={latdegdec}&mlon={londegdec}&zoom={osmzoom}&layers=M',
  },

  {
    id: 'apple maps',
    template: 'https://maps.apple.com/?ll={latdegdec},{londegdec}&q={latdegdec},{londegdec}&z={osmzoom}',
    tags: [],
  },

  {
    id: 'here wego',
    template: 'https://wego.here.com/location/?map={latdegdec},{londegdec},{osmzoom}&msg={titlee}',
    tags: [],
  },

  {
    id: 'mapquest',
    template: 'https://www.mapquest.com/latlng/{latdegdec},{londegdec}?zoom={osmzoom}',
    tags: [],
  },

  {
    id: 'mapy.com',
    template:
      'https://mapy.com/en/zakladni?x={londegdec}&y={latdegdec}&z={osmzoom}&source=coor&id={londegdec},{latdegdec}',
    tags: [],
  },

  {
    id: 'yandex',
    template:
      'https://maps.yandex.ru/?ll={londegdec},{latdegdec}&spn={span},{span}&l=map&pt={londegdec},{latdegdec}&z={osmzoom}',
  },

  {
    id: 'visicom',
    template:
      'http://maps.visicom.ua/#lng={londegdec};lat={latdegdec};z=6;map=ukraine_en;lngm={londegdec};latm={latdegdec};',
    tags: ['country-ua'],
  },

  {
    id: 'acme mapper',
    template:
      'http://mapper.acme.com/?ll={latdegdec},{londegdec}&z={osmzoom}&t=M&marker0={latdegdec},{londegdec},{titlee}',
  },

  {
    id: 'wikidata',
    template: 'https://tools.wmflabs.org/wikidata-todo/around.html?lat={latdegdec}&lon={londegdec}&radius=15&lang=en',
  },

  {
    id: 'commons',
    template:
      'https://tools.wmflabs.org/wiwosm/osm-on-ol/commons-on-osm.php?zoom={osmzoom}&lat={latdegdec}&lon={londegdec}',
    tags: ['photo'],
  },

  {
    id: 'flickr',
    template: 'https://www.flickr.com/map/?fLat={latdegdec}&fLon={londegdec}&zl={osmzoom}',
    tags: ['photo'],
  },

  {
    id: 'flightradar24',
    template: 'http://www.flightradar24.com/{latdegdec},{londegdec}/{osmzoom}',
    tags: ['transport'],
  },

  {
    id: 'street-directory.com.au',
    template:
      'http://www.street-directory.com.au/sd_new/genmap.cgi?x={londegdec}&y={latdegdec}&sizex=800&sizey=800&level=5&star=6',
    tags: ['country-au'],
  },

  {
    id: 'mapillary',
    template: 'https://www.mapillary.com/app/?lat={latdegdec}&lng={londegdec}&z={osmzoom}',
    tags: ['photo'],
  },

  {
    id: 'commercialrealestate.com.au',
    template:
      'http://www.commercialrealestate.com.au/for-sale/?bb={bbNorth}%2C{bbSouth}%2C{bbEast}%2C{bbWest}%2C{osmzoom}',
    tags: ['real estate', 'country-au'],
  },

  {
    id: 'domain.com.au',
    template: 'https://www.domain.com.au/sale/?displaymap=1&startloc={bbNorth},{bbWest}&endloc={bbSouth},{bbEast}',
    tags: ['real estate', 'country-au'],
  },

  {
    id: 'zillow',
    template: 'http://www.zillow.com/homes/for_sale/featured_sort/{bbNorth},{bbEast},{bbSouth},{bbWest}_rect/',
    tags: ['real estate', 'country-us'],
  },

  {
    id: 'osm missing streets',
    template:
      'http://tools.geofabrik.de/osmi/?view=highways&lon={londegdec}&lat={latdegdec}&zoom={osmzoom}&overlays=name_missing_major,name_missing_minor',
    tags: ['osm'],
  },
  {
    id: 'opentopomap',
    template: 'https://opentopomap.org/#marker={osmzoom}/{latdegdec}/{londegdec}',
    tags: ['osm'],
  },
  {
    id: 'openhistoricalmap',
    template: 'https://www.openhistoricalmap.org/?mlat={latdegdec}&mlon={londegdec}&zoom={osmzoom}',
    tags: ['osm'],
  },

  {
    id: 'geohack',
    template:
      'https://tools.wmflabs.org/geohack/geohack.php?pagename=Test&params={latdegabs}_{latminint}_{latsecdec}_{latNS}_{londegabs}_{lonminint}_{lonsecdec}_{lonEW}',
    tags: [],
  },

  {
    id: 'wikimapia',
    template: 'http://wikimapia.org/#lang=en&lat={latdegdec}&lon={londegdec}&z={osmzoom}',
    tags: [],
  },

  {
    id: 'geocaching',
    template: 'https://www.geocaching.com/map/?ll={latdegdec},{londegdec}&z={osmzoom}',
    tags: [],
  },

  {
    id: 'waze',
    template: 'https://www.waze.com/livemap/?zoom={osmzoom}&lat={latdegdec}&lon={londegdec}',
    tags: ['transport'],
  },

  {
    id: 'marinetraffic',
    template: 'https://www.marinetraffic.com/en/ais/home/centerx:{londegdec}/centery:{latdegdec}/zoom:{osmzoom}',
    tags: ['transport'],
  },
  {
    id: 'windy',
    template: 'https://www.windy.com/?{latdegdec},{londegdec},{osmzoom}',
    tags: ['weather'],
  },

  {
    id: 'latlon',
    template: '{latdegdec},{londegdec}',
    tags: ['geoformat'],
  },

  {
    id: 'wkt',
    template: 'POINT({londegdec} {latdegdec})',
    tags: ['geoformat'],
  },

  {
    id: 'geojson',
    template: '{ "type": "Point", "coordinates": [ {londegdec}, {latdegdec} ] }',
    tags: ['geoformat'],
  },

  {
    id: 'wikipedia template',
    template: '{{Coord |{latdegdec}|{londegdec}display=title} }',
    tags: ['geoformat'],
  },

  {
    id: 'wikimedia commons location',
    template: '{{Location dec|{latdegdec}|{londegdec}}}',
    tags: ['geoformat'],
  },

  {
    id: 'geo uri',
    template: 'geo:{latdegdec},{londegdec}',
    tags: ['geoformat'],
  },

  {
    id: 'geonames google',
    template: 'http://www.geonames.org/maps/google_{latdegdec}_{londegdec}.html',
    tags: [],
  },
  {
    id: 'geolinks',
    template: 'http://geolinks.kozlenko.info/?q={latdegdec},{londegdec}',
    tags: [],
  },
  {
    id: 'wikishootme',
    template: 'https://tools.wmflabs.org/wikishootme/index.html#lat={latdegdec}&lng={londegdec}&zoom={osmzoom}',
  },
  {
    id: 'wikimap',
    template: 'https://wikimap.toolforge.org/?lat={latdegdec}&lon={londegdec}&zoom={osmzoom}&lang={language}',
    tags: ['photo'],
  },
  {
    id: 'wikipedia nearby',
    template: 'https://{language}.wikipedia.org/w/index.php?search=nearcoord%3A2km%2C{latdegdec}%2C{londegdec}&ns0=1',
    tags: [],
  },
  {
    id: 'geolocator',
    template: 'https://tools.freeside.sk/geolocator/geolocator.html?{latdegdec},{londegdec}',
  },
];

export const resourcesHash = resources.reduce((map: any, obj: any) => {
  map[obj.id] = obj;
  return map;
}, {});
