import { Parser } from '../types';

/** Two decimal numbers separated by one `;`, `,` or space, anywhere in the text. */
export const latLngParser: Parser = {
  name: 'lat,lng',
  pattern: /(-?\d+\.\d+)[;, ](-?\d+\.\d+)/,
  parse: (match) => (match && match.length === 3 ? { lat: match[1], lng: match[2] } : null),
};
