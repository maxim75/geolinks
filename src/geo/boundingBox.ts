import { LocationData } from '../types';

export interface BoundingBox {
  south: number;
  north: number;
  east: number;
  west: number;
}

const EARTH_RADIUS_KM = 6371;

const toRad = (x: number) => (x * Math.PI) / 180;
const toDegrees = (x: number) => (x * 180) / Math.PI;

/** Half-width of the box in km. Fixed for now; the zoom is not used yet. */
const zoomToRadius = (zoom?: number) => 5;

/** A box of roughly 10 x 10 km centred on the point. */
export function toBoundingBox(data: LocationData): BoundingBox {
  const radius = zoomToRadius(data.zoom);

  const lngOffset = toDegrees(radius / EARTH_RADIUS_KM / Math.cos(toRad(data.lat)));
  const latOffset = toDegrees(radius / EARTH_RADIUS_KM);

  return {
    south: data.lat - latOffset,
    north: data.lat + latOffset,
    east: data.lng + lngOffset,
    west: data.lng - lngOffset,
  };
}
