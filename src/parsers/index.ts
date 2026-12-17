import { Parser } from '../types';
import { geohackParser } from './geohack';
import { googleMapsParser } from './googleMaps';
import { latLngParser } from './latLng';

export { geohackParser, googleMapsParser, latLngParser };

/** The built-in parsers, tried in this order; the first match wins, so the catch-all goes last. */
export const defaultParsers: Parser[] = [geohackParser, googleMapsParser, latLngParser];
