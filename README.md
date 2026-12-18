# geolinks

Turns a coordinate into links to 128 map and geo services (Google Maps, OpenStreetMap, national map portals, satellite imagery, weather, photos and more), and parses coordinates back out of some URLs. No dependencies.

```bash
npm install geolinks
```

```javascript
const geolinks = require('geolinks');

// get link to Google Maps (resource id: "google")
geolinks.getLink('google', { lat: -33.865, lng: 151.209, zoom: 10 });
// https://www.google.com/maps?ll=-33.865,151.209&q=-33.865,151.209&hl=en&t=m&z=10
```

The full list is under [Services](#services).

## Adding your own resources

`createGeolinks` builds an independent instance. Each option replaces the built-in list, so spread the defaults to keep them:

```javascript
const { createGeolinks, defaultResources, defaultConverters } = require('geolinks');

const geolinks = createGeolinks({
  resources: [...defaultResources, { id: 'my map', template: 'https://example.com/?ll={latdegdec},{londegdec}&z={osmzoom}' }],
  // optional: new {placeholders}, keyed without braces
  converters: { ...defaultConverters, latlng: (data) => `${data.lat},${data.lng}` },
});

geolinks.getLink('my map', { lat: -33.865, lng: 151.209, zoom: 10 });
// https://example.com/?ll=-33.865,151.209&z=10
```

Custom URL parsers go in the `parsers` option, in the same way (see `defaultParsers`).

## Services

128 built-in resources, in 11 groups. Pass the id to `getLink`. `getResourceList()` returns every id with its tags, so you can filter, for example by `satellite` or by a country code such as `jp`.

### Maps

| Id | Description | Tags |
|---|---|---|
| `bing` | Bing Maps road map with a pin |  |
| `google` | Google Maps road map with a pin |  |
| `google navigate` | Google Maps directions to the point |  |
| `google terrain` | Google Maps with the terrain layer | `topo` |
| `osm` | OpenStreetMap with a marker |  |
| `apple maps` | Apple Maps (web) with a pin |  |
| `here wego` | HERE WeGo map with a labelled pin |  |
| `mapquest` | MapQuest map of the point |  |
| `mapy.com` | Mapy.com (Seznam) base map with a pin |  |
| `yandex` | Yandex Maps with a pin |  |
| `visicom` | Visicom map of Ukraine | `country-ua` |
| `acme mapper` | ACME Mapper road map with a marker |  |
| `acme mapper topo` | ACME Mapper with USGS topographic maps | `topo` |
| `street-directory.com.au` | Street Directory map of Australia | `country-au` |
| `wikimapia` | Wikimapia collaborative map |  |
| `geonames google` | GeoNames page of nearby places |  |
| `amap` | Amap (Gaode) map of China with a marker; converts WGS-84 itself | `cn` |
| `baidu maps` | Baidu Maps marker; converts WGS-84 itself | `cn` |
| `kakao map` | Kakao Map of South Korea with a labelled pin | `kr` |
| `tomtom` | TomTom route planner map |  |
| `tencent maps` | Tencent Maps marker in China; converts WGS-84 itself | `cn` |

### Satellite and aerial imagery

| Id | Description | Tags |
|---|---|---|
| `bing aerial` | Bing Maps aerial imagery with labels | `satellite` |
| `google satellite` | Google Maps satellite view | `satellite` |
| `google street view` | Google Street View panorama nearest the point | `photo` |
| `esri wayback` | Esri World Imagery Wayback: historical satellite imagery | `satellite` |
| `copernicus browser` | Copernicus Browser: recent Sentinel satellite scenes | `satellite` |
| `apple maps satellite` | Apple Maps satellite view | `satellite` |
| `mapy.com aerial` | Mapy.com aerial imagery | `satellite` |
| `acme mapper satellite` | ACME Mapper satellite imagery | `satellite` |
| `blue marble` | Night lights of the Earth from space | `satellite` |
| `earth engine timelapse` | Google Earth Engine Timelapse of satellite images since 1984 | `satellite` |
| `zoom earth` | Zoom Earth near-real-time satellite imagery (zoom capped at 11) | `satellite` |
| `google earth` | Google Earth on the web, looking straight down | `satellite` |

### OpenStreetMap-based maps

| Id | Description | Tags |
|---|---|---|
| `osm missing streets` | Geofabrik OSM Inspector: highway data issues | `osm` |
| `opentopomap` | OpenTopoMap topographic map from OSM data | `osm` |
| `openhistoricalmap` | OpenHistoricalMap: historical maps built like OSM | `osm` |
| `openstreetbrowser` | OpenStreetBrowser: OSM features by category | `osm` |
| `open infrastructure map` | Power lines, telecoms, oil, gas and water infrastructure from OSM | `osm` |
| `openrailwaymap` | OpenRailwayMap: railway infrastructure from OSM | `osm` `transport` |
| `waterwaymap` | WaterwayMap: rivers and streams from OSM | `osm` |
| `openseamap` | OpenSeaMap nautical chart | `osm` `transport` |

### Wikipedia and Wikimedia

| Id | Description | Tags |
|---|---|---|
| `wikidata` | Wikidata items around the point |  |
| `commons` | Wikimedia Commons photos on a map | `photo` |
| `geohack` | GeoHack page listing map services for the point |  |
| `wikishootme` | WikiShootMe: Wikidata items and Commons photos nearby |  |
| `wikimap` | WikiMap: Commons photos and Wikipedia articles on a map | `photo` |
| `wikipedia nearby` | Wikipedia articles within 2 km (search) |  |
| `osm-gadget-leaflet` | Wikipedia articles on an OSM map |  |
| `wikipedia world` | Wikipedia articles worldwide on an OSM map |  |

### Photos

| Id | Description | Tags |
|---|---|---|
| `flickr` | Flickr photo map | `photo` |
| `flickr nearby` | Flickr photos taken nearby | `photo` |
| `mapillary` | Mapillary street-level photos | `photo` |

### Transport

| Id | Description | Tags |
|---|---|---|
| `flightradar24` | Flightradar24 live air traffic | `transport` |
| `waze` | Waze live traffic map | `transport` |
| `marinetraffic` | MarineTraffic live ship positions | `transport` |
| `skyvector` | SkyVector aeronautical charts | `transport` |

### Real estate

| Id | Description | Tags |
|---|---|---|
| `commercialrealestate.com.au` | Commercial property for sale in Australia | `real estate` `country-au` |
| `domain.com.au` | Homes for sale in Australia | `real estate` `country-au` |
| `zillow` | Homes for sale in the US | `real estate` `country-us` |

### Weather and hazards

| Id | Description | Tags |
|---|---|---|
| `windy` | Windy weather forecast map | `weather` |
| `nasa firms` | NASA FIRMS active fire detections | `satellite` |
| `lightningmaps` | LightningMaps live lightning strikes | `weather` |

### Tools

| Id | Description | Tags |
|---|---|---|
| `geocaching` | Geocaching map of caches nearby |  |
| `geolinks` | The geolinks demo page for the point |  |
| `geolocator` | Geolocator: the point on several maps side by side |  |
| `geody` | Geody page for the point with nearby places |  |
| `heavens-above` | Heavens-Above satellite passes and sky charts for the location | `astronomy` |
| `aprs.to` | APRS amateur radio stations nearby | `radio` |
| `mapit` | MapIt global: administrative areas containing the point |  |
| `peakfinder` | PeakFinder panorama of the surrounding mountains | `outdoor` |
| `fm-dx maps` | FM and DAB transmitters receivable nearby | `radio` |

### National and regional maps

| Id | Description | Tags |
|---|---|---|
| `amap austria` | Austrian Map by BEV, the national topographic map | `topo` `at` |
| `noe atlas` | NÖ Atlas: cadastral map of Lower Austria | `at` |
| `sagis` | SAGIS: map of Salzburg | `at` |
| `steiermark atlas` | Digitaler Atlas Steiermark (Styria); shows a liability notice first | `at` |
| `tiris maps` | tirisMaps: map of Tyrol | `at` |
| `agri` | AGRI: Australian government aerial imagery | `satellite` `au` |
| `gomap.az` | GoMap.az map of Azerbaijan | `az` |
| `gis zh` | GIS-Browser of the canton of Zürich | `ch` |
| `search.ch` | search.ch map of Switzerland | `ch` |
| `swisstopo` | map.geo.admin.ch: Swiss federal map with a marker | `topo` `ch` |
| `ikatastr` | iKatastr: Czech cadastral map | `cz` |
| `findvej` | Findvej: Danish address and map lookup | `dk` |
| `maanmittauslaitos` | National Land Survey of Finland map (via a coordinate converter) | `topo` `fi` |
| `geoportail` | cartes.gouv.fr (Géoportail): French IGN maps | `topo` `fr` |
| `mapit uk` | MapIt UK: council, constituency and other areas containing the point | `gb` |
| `os maps` | Ordnance Survey maps of Great Britain | `topo` `gb` |
| `streetmap` | StreetMap UK, by British National Grid reference | `gb` |
| `amud anan` | Amud Anan hiking and history map of Israel | `il` `ps` |
| `govmap` | GovMap: Israel’s government map | `il` |
| `mappls` | Mappls (MapmyIndia) map of India | `in` |
| `balad` | Balad map of Iran | `ir` |
| `ja.is` | Já.is map of Iceland | `is` |
| `geomapnavi` | GeomapNavi: geological map of Japan | `geology` `jp` |
| `gsi 3d` | GSI 3D: Japanese terrain in 3D | `topo` `jp` |
| `gsi maps` | GSI Maps: Japan’s national topographic map | `topo` `jp` |
| `yahoo japan map` | Yahoo! Japan map | `jp` |
| `geoportal.lt` | Lithuanian Geoportal map | `lt` |
| `malawi topo` | Topographic map of Malawi | `topo` `mw` |
| `namibia topo` | Topographic map of Namibia | `topo` `na` |
| `1881 kart` | 1881 map of Norway | `no` |
| `finn kart` | FINN map of Norway | `no` |
| `norgeskart` | Norgeskart: Norway’s national map | `topo` `no` |
| `ut.no` | UT.no hiking map of Norway | `outdoor` `no` |
| `bazakolejowa` | Baza Kolejowa: railway map of Poland | `pl` |
| `targeo` | Targeo map of Poland | `pl` |
| `ump` | UMP: community map of Poland | `pl` |
| `palestine open maps` | Palestine Open Maps: 1940s survey maps over today | `ps` `il` |
| `navitel` | Navitel map of Russia | `ru` |
| `gothere` | GoThere.sg map of Singapore | `sg` |
| `eswatini topo` | Topographic map of Eswatini | `topo` `sz` |
| `longdo map` | Longdo Map of Thailand | `th` |
| `taiwan map service` | Taiwan Map Service by the National Land Surveying and Mapping Center | `tw` |
| `caltopo` | CalTopo backcountry topographic map | `topo` `us` |
| `historic aerials` | Historic Aerials: past aerial photos of the US | `satellite` `us` |
| `nws forecast` | US National Weather Service 7-day forecast | `weather` `us` |
| `topoquest` | TopoQuest USGS and Canadian topographic maps | `topo` `us` `ca` |
| `usgs topoview` | USGS topoView: historical topographic maps | `topo` `us` |
| `weatherusa` | WeatherUSA live weather map | `weather` `us` |
| `za aerial` | Aerial imagery of South Africa | `satellite` `za` |
| `za topo` | Topographic map of South Africa | `topo` `za` |
| `zimbabwe topo` | Topographic map of Zimbabwe | `topo` `zw` |

### Coordinate formats

| Id | Description | Tags |
|---|---|---|
| `latlon` | Plain `lat,lng` text | `geoformat` |
| `wkt` | Well-known text `POINT(lng lat)` | `geoformat` |
| `geojson` | GeoJSON Point | `geoformat` |
| `wikipedia template` | Wikipedia `{{Coord}}` template | `geoformat` |
| `wikimedia commons location` | Wikimedia Commons `{{Location dec}}` template | `geoformat` |
| `geo uri` | `geo:` URI (RFC 5870) | `geoformat` |

More details and interactive demo available at

[http://geolinks.kozlenko.info/](http://geolinks.kozlenko.info/)

[![Build Status](https://travis-ci.org/maxim75/geolinks.svg)](https://travis-ci.org/maxim75/geolinks)

