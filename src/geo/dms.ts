/**
 * Splits decimal degrees into [degrees, minutes, seconds].
 * Degrees keep the sign of the input; minutes and seconds are always positive.
 */
export function toDms(deg: number): [number, number, number] {
  const d = parseInt(String(deg), 10);
  const md = Math.abs(deg - d) * 60;
  const m = parseInt(String(md), 10);
  const sd = (md - m) * 60;
  return [d, m, sd];
}
