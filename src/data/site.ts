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
  ['Produkter', [products[0], ['Integrationer', '/integrationer/'], agencies[1]]],
  ['För byråer', [agencies[0], products[3], products[1], products[2], agencies[3]]],
  [
    'Resurser',
    [
      ['Priser och paket', '/priser/'],
      ['Kunskapsbas', 'https://www.dooer.com/kunskapsbas'],
      ['Blogg', 'https://www.dooer.com/blogg'],
    ],
  ],
  [
    'Dooer',
    [
      ['Om oss', '/om/'],
      ['Kontakt', '/kontakt/'],
      ['Skapa konto', signup],
      ['Dooer AI, inloggning', login],
      ['hej@dooer.com', 'mailto:hej@dooer.com'],
    ],
  ],
  [
    'Juridiskt',
    [
      ['Integritetspolicy', 'https://www.dooer.com/integritet'],
      ['Villkor', 'https://www.dooer.com/villkor'],
      ['Villkor för byråer', 'https://www.dooer.com/villkor-byraer'],
      ['Cookies', 'https://www.dooer.com/cookies'],
      ['Dataskydd', 'https://www.dooer.com/dataskydd'],
      ['Integrationspolicy', 'https://www.dooer.com/integrationspolicy'],
    ],
  ],
  [
    'Dooer gratisprogram',
    [
      ['Gratis bokföringsprogram', 'https://www.dooer.com/bokforing'],
      ['Gratis faktureringstjänst', 'https://www.dooer.com/fakturering'],
      ['Lönehanteringsverktyg', 'https://www.dooer.com/lon'],
    ],
  ],
] as const;
