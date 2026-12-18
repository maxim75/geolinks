/**
 * Map scale denominator at a web map zoom level (1:N), using the scale that
 * Google Maps, OSM and ArcGIS tiles have at the equator on a 96 dpi screen.
 */
export function zoomToScale(zoom: number): number {
  return Math.round(591657528 / Math.pow(2, zoom));
}

/**
 * Camera distance in metres that shows about as much ground as a web map at
 * this zoom level, as used by Google Earth's `{distance}d` URL part.
 */
export function zoomToAltitude(zoom: number): number {
  return Math.round(35200000 / Math.pow(2, zoom));
}
