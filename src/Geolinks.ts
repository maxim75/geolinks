/*
 * Copyright (C) 2020 Maksym Kozlenko <max@kozlenko.info>
 *
 * This software may be modified and distributed under the terms
 * of the MIT license.  See the LICENSE file for details.
 */

// The package entry point (package.json "main"). The code lives in the modules it re-exports.

import { defaultGeolinks } from './defaultGeolinks';
import { LocationData, Resource } from './types';

export function getLink(resourceId: string, data: LocationData): string {
  return defaultGeolinks.getLink(resourceId, data);
}

export function getResourceList(): Resource[] {
  return defaultGeolinks.getResourceList();
}

export const parseUrl = (url: string): any => defaultGeolinks.parseUrl(url);

export { createGeolinks, defaultLocation, Geolinks, GeolinksOptions, indexResources } from './createGeolinks';
export { defaultConverters } from './converters';
export { defaultParsers, geohackParser, googleMapsParser, latLngParser } from './parsers';
export { defaultResources } from './catalog';
export { fillTemplate } from './template';
export { Converter, ConverterMap, LocationData, Parser, Resource, ResourceTemplate } from './types';
