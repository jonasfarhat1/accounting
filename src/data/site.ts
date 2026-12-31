export const signup = '/account-ai/#demo';
export const products = [
  ['Account AI', '/account-ai/'],
  ['Kundportal', '/kundportal/'],
  ['Onboarding av kunder', '/onboarding-av-kunder/'],
  ['White label', '/white-label/'],
];
export const agencies = [
  ['Arbetssätt', '/arbetssatt/'],
  ['Byt till Account', '/byt/'],
  ['Om Account', '/om/'],
  ['Vanliga frågor', '/#fragor'],
];
export const groups = [
  ['Produkter', [products[0], ['Integrationer', '/integrationer/'], agencies[1]]],
  ['För byråer', [agencies[0], products[3], products[1], products[2], agencies[3]]],
  ['Resurser', [['Priser och paket', '/priser/'], agencies[3], ['Produktdemo', '/#sa-fungerar-det']]],
  ['Account', [agencies[2], ['Kontakt', '/kontakt/'], ['Prova AI', signup]]],
] as const;
