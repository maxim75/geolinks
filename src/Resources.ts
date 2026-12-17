/*
 * Copyright (C) 2020 Maksym Kozlenko <max@kozlenko.info>
 *
 * This software may be modified and distributed under the terms
 * of the MIT license.  See the LICENSE file for details.
 */

// Kept for code that imports `geolinks/lib/Resources`. Resources are defined in ./catalog/.

import { defaultGeolinks } from './defaultGeolinks';

export { Resource, ResourceTemplate } from './types';

export const resources = defaultGeolinks.resources;
export const resourcesHash = defaultGeolinks.resourcesHash;
