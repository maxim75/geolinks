/** A point and optional view settings to build links for. */
export interface LocationData {
  lat: number;
  lng: number;
  zoom?: number;
  title?: string;
  language?: string;
}

/** A link target as getResourceList() describes it. */
export interface Resource {
  id: string;
  tags?: string[];
}

/** A link target with its URL template, e.g. `https://example.com/?lat={latdegdec}&lon={londegdec}`. */
export interface ResourceTemplate extends Resource {
  template: string;
}

/** Turns location data into the text for one template placeholder. */
export type Converter = (data: LocationData) => string | number | undefined;

/** Converters keyed by placeholder name without braces: `latdegdec` fills `{latdegdec}`. */
export interface ConverterMap {
  [placeholder: string]: Converter;
}

/** Recognises coordinates in a URL or text and extracts them. */
export interface Parser {
  name: string;
  pattern: RegExp;
  /** Receives the result of `url.match(pattern)`; returns null when there is no usable match. */
  parse: (match: RegExpMatchArray | null) => any;
}
