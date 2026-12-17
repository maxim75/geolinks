import { defaultConverters } from './converters';
import { defaultParsers } from './parsers';
import { defaultResources } from './catalog';
import { fillTemplate } from './template';
import { ConverterMap, LocationData, Parser, Resource, ResourceTemplate } from './types';

/** Settings parseUrl fills in when a URL doesn't carry them. */
export const defaultLocation: LocationData = {
  lat: 0,
  lng: 0,
  zoom: 15,
  title: '',
  language: 'en',
};

export interface GeolinksOptions {
  /** Link targets, in the order getResourceList() returns them. Default: the built-in resources. */
  resources?: ResourceTemplate[];
  /** Placeholder converters. Default: the built-in converters. */
  converters?: ConverterMap;
  /** URL parsers, tried in order. Default: the built-in parsers. */
  parsers?: Parser[];
}

export interface Geolinks {
  getLink(resourceId: string, data: LocationData): string;
  getResourceList(): Resource[];
  parseUrl(url: string): any;
  /** The resources this instance was created with. */
  readonly resources: ResourceTemplate[];
  /** The resources keyed by id; when an id repeats, the last one wins. */
  readonly resourcesHash: { [id: string]: ResourceTemplate };
}

/** Indexes resources by id; when an id repeats, the last one wins. */
export function indexResources(resources: ResourceTemplate[]): { [id: string]: ResourceTemplate } {
  const index: { [id: string]: ResourceTemplate } = {};
  for (const resource of resources) {
    index[resource.id] = resource;
  }
  return index;
}

/**
 * Creates a link builder. Pass options to add your own resources, placeholders or URL parsers, e.g.
 * `createGeolinks({ resources: [...defaultResources, myResource] })`.
 */
export function createGeolinks(options: GeolinksOptions = {}): Geolinks {
  const resources = options.resources || defaultResources;
  const converters = options.converters || defaultConverters;
  const parsers = options.parsers || defaultParsers;
  const resourcesHash = indexResources(resources);

  return {
    resources,
    resourcesHash,

    getLink(resourceId: string, data: LocationData): string {
      if (!Object.prototype.hasOwnProperty.call(resourcesHash, resourceId)) {
        throw new Error(`Invalid resource ID: ${resourceId}`);
      }
      return fillTemplate(resourcesHash[resourceId].template, data, converters);
    },

    getResourceList(): Resource[] {
      return resources.map((resource) => ({ id: resource.id, tags: resource.tags }));
    },

    parseUrl(url: string): any {
      for (const parser of parsers) {
        const result = parser.parse(url.match(parser.pattern));
        if (result) {
          return { ...defaultLocation, ...result };
        }
      }
      return null;
    },
  };
}
