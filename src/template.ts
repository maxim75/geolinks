import { ConverterMap, LocationData } from './types';

/** A `{placeholder}`: braces around a run of non-space characters. */
const placeholderPattern = /\{\S+?\}/gm;

/**
 * Replaces each `{placeholder}` in the template with its converter's output.
 * A placeholder without a converter is left in the result as-is.
 */
export function fillTemplate(template: string, data: LocationData, converters: ConverterMap): string {
  return template.replace(placeholderPattern, (placeholder) => {
    const name = placeholder.slice(1, -1);
    return Object.prototype.hasOwnProperty.call(converters, name) ? String(converters[name](data)) : placeholder;
  });
}
