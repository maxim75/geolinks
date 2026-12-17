import { Parser } from '../types';

/** A Google Maps URL with a `@lat,lng,zoomz` view, e.g. `…/maps/place/x/@-33.85,151.21,15z`. */
export const googleMapsParser: Parser = {
  name: 'Google Maps',
  pattern: /https?:\/\/www\.google\..*@(-?\d+\.\d+),(-?\d+\.\d+),(\d+\.?\d?)+z/,
  parse: (match) =>
    match && match.length === 4 ? { lat: match[1], lng: match[2], zoom: Math.floor(parseFloat(match[3])) } : null,
};
