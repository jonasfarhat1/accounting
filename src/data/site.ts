import { pages } from './pages';
export const signup = '/kontakt/#demo';
const links = (...keys: string[]) => keys.map((key) => [pages[key].name, '/' + key + '/']);
export const services = links('bokforing', 'lon', 'bokslut', 'skatt', 'radgivning');
export const business = links('starta', 'byt');
export const groups = [
  ['Tjänster', services],
  ['För företagare', [...business, ...links('priser')]],
  ['Account', [...links('om', 'kontakt'), ['Vanliga frågor', '/#fragor']]],
] as const;
