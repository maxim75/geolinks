// Property listings around a point.

import { ResourceTemplate } from '../types';

export const commercialrealestateComAu: ResourceTemplate = {
  id: 'commercialrealestate.com.au',
  template:
    'http://www.commercialrealestate.com.au/for-sale/?bb={bbNorth}%2C{bbSouth}%2C{bbEast}%2C{bbWest}%2C{osmzoom}',
  tags: ['real estate', 'country-au'],
};

export const domainComAu: ResourceTemplate = {
  id: 'domain.com.au',
  template: 'https://www.domain.com.au/sale/?displaymap=1&startloc={bbNorth},{bbWest}&endloc={bbSouth},{bbEast}',
  tags: ['real estate', 'country-au'],
};

export const zillow: ResourceTemplate = {
  id: 'zillow',
  template: 'http://www.zillow.com/homes/for_sale/featured_sort/{bbNorth},{bbEast},{bbSouth},{bbWest}_rect/',
  tags: ['real estate', 'country-us'],
};
