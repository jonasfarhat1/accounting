export const signup = 'https://login.dooer.com/signup?lang=sv';
export const login = 'https://login.dooer.com/login?lang=sv';
export const products = [
  ['Dooer AI', '/dooer-ai/'],
  ['Kundportal', '/kundportal/'],
  ['Onboarding av kunder', '/onboarding-av-kunder/'],
  ['White label', '/white-label/'],
];
export const agencies = [
  ['Arbetssätt', '/arbetssatt/'],
  ['Byt till Dooer', '/byt/'],
  ['Om Dooer', '/om/'],
  ['Vanliga frågor', '/#fragor'],
];
export const groups = [
  ['Produkter', [...products, ['Integrationer', '/integrationer/']]],
  ['För byråer', [...agencies, ['Priser', '/priser/']]],
  [
    'Resurser',
    [
      ['Kontakt', '/kontakt/'],
      ['Kunskapsbas', 'https://www.dooer.com/kunskapsbas'],
      ['Blogg', 'https://www.dooer.com/blogg'],
      ['Logga in', login],
      ['Skapa konto', signup],
    ],
  ],
  [
    'Gratisprogram',
    [
      ['Bokföring', 'https://www.dooer.com/bokforing'],
      ['Fakturering', 'https://www.dooer.com/fakturering'],
      ['Lön', 'https://www.dooer.com/lon'],
    ],
  ],
] as const;
export const terms = [
  ['Integritet', 'integritet'],
  ['Villkor', 'villkor'],
  ['Byråvillkor', 'villkor-byraer'],
  ['Cookies', 'cookies'],
  ['Dataskydd', 'dataskydd'],
  ['Integrationspolicy', 'integrationspolicy'],
];
