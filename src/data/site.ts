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
  ['Produkter', [...products, ['Integrationer', '/integrationer/']]],
  [
    'För byråer',
    [agencies[0], agencies[1], ['Priser och paket', '/priser/'], ['Produktdemo', '/#sa-fungerar-det']],
  ],
  ['Account', [agencies[2], ['Kontakt', '/kontakt/'], agencies[3]]],
] as const;
