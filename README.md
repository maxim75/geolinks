# geolinks

Links to resources with geographical coordinates

- [Google Map](https://www.google.com/maps)
- Open Street Map
- Yandex Map
- [Mapillary](https://www.mapillary.com/)

```javascript
// get link to Google Map (resource ID: "google") 
var googleMapLink = geolink.getLink("google", {lat: -33.865, lng: 151.209, zoom: 10} );
// returns
// https://maps.google.com/maps?ll=-33.865,151.209&q=-33.865,151.209&hl=en&t=m&z=10
```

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

More details and interactive demo available at

[http://geolinks.kozlenko.info/](http://geolinks.kozlenko.info/)

[![Build Status](https://travis-ci.org/maxim75/geolinks.svg)](https://travis-ci.org/maxim75/geolinks)

