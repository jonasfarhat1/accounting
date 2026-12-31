interface Entry {
  name: string;
  tile: number;
  heading: string;
  intro: string;
  steps: string[];
  faq: [string, string][];
}
export const pages: Record<string, Entry> = {
  bokforing: {
    name: 'Bokföring',
    tile: 0,
    heading: 'Koll på varje månad.',
    intro:
      'Du skickar kvitton och fakturor digitalt. Vi bokför, stämmer av mot banken och visar hur mycket som blev kvar efter kostnaderna.',
    steps: [
      'Skicka in kvitton och fakturor',
      'Svara på frågor om enskilda köp',
      'Gå igenom resultat och saldo med oss',
    ],
    faq: [
      [
        'Kan jag fakturera själv?',
        'Ja. Vi kommer överens om hur dina kundfakturor kommer in i bokföringen och vem som följer upp betalningar.',
      ],
      [
        'Vad händer om ett kvitto saknas?',
        'Vi pekar ut köpet med datum och belopp så att du kan be säljaren om en kopia.',
      ],
    ],
  },
  lon: {
    name: 'Lönehantering',
    tile: 1,
    heading: 'Rätt lön i tid.',
    intro:
      'Vi räknar på lön, semester och frånvaro, tar fram lönebesked och förbereder arbetsgivardeklarationen. Du godkänner utbetalningen.',
    steps: [
      'Samla in tidrapporter och frånvaro',
      'Anmäl nya förmåner och löneändringar',
      'Godkänn löneunderlaget före utbetalning',
    ],
    faq: [
      [
        'Kan ni hjälpa mig med min första anställda?',
        'Vi går igenom anställningsvillkor, löneperiod och vad du behöver registrera som arbetsgivare.',
      ],
      [
        'Vem betalar ut lönen?',
        'Vi förbereder betalningsunderlaget. Du kontrollerar beloppen och signerar hos banken.',
      ],
    ],
  },
  bokslut: {
    name: 'Bokslut',
    tile: 3,
    heading: 'Avsluta året med koll.',
    intro:
      'Vi stämmer av årets konton, går igenom tillgångar och skulder och upprättar bokslut. För aktiebolag hjälper vi även till med årsredovisningen.',
    steps: [
      'Ta fram saldobesked från banken',
      'Lista obetalda fakturor vid årets slut',
      'Kontrollera lager och inventarier',
    ],
    faq: [
      [
        'Kan jag få hjälp bara med bokslutet?',
        'Ja. Vi börjar med att gå igenom din befintliga bokföring och bedömer om något behöver kompletteras.',
      ],
      [
        'Vem skriver under årsredovisningen?',
        'I ett aktiebolag skriver alla styrelseledamöter och eventuell vd under. Vi förbereder handlingarna.',
      ],
    ],
  },
  skatt: {
    name: 'Skatt och moms',
    tile: 5,
    heading: 'Redo för deklaration.',
    intro:
      'Vi räknar fram momsen, förbereder företagets deklaration och går igenom vad du behöver betala och när.',
    steps: [
      'Kontrollera din momsperiod',
      'Samla fakturor för köp och försäljning utomlands',
      'Stäm av skattekontot med oss',
    ],
    faq: [
      [
        'Kan ni lämna deklarationen åt mig?',
        'Ja, om uppdraget omfattar inlämning och vi har rätt ombudsbehörighet hos Skatteverket.',
      ],
      [
        'Vad händer om vinsten ändras?',
        'Vi kan jämföra din nya prognos med den preliminära skatten och hjälpa dig lämna nya uppgifter.',
      ],
    ],
  },
  radgivning: {
    name: 'Rådgivning',
    tile: 6,
    heading: 'Har du råd att växa?',
    intro:
      'Inför en rekrytering eller investering räknar vi på hur beslutet påverkar vinsten och hur mycket pengar som finns på kontot månad för månad.',
    steps: [
      'Beskriv beslutet du står inför',
      'Uppskatta nya intäkter och kostnader',
      'Jämför alternativen i en likviditetsbudget',
    ],
    faq: [
      [
        'Vad är skillnaden mellan vinst och likviditet?',
        'En faktura kan öka vinsten redan i dag. Pengarna kan du använda först när kunden har betalat.',
      ],
      [
        'Kan vi följa upp budgeten?',
        'Ja. Vi kan gå igenom utfallet tillsammans varje månad och uppdatera prognosen när förutsättningarna ändras.',
      ],
    ],
  },
  starta: {
    name: 'Starta företag',
    tile: 2,
    heading: 'Din första faktura.',
    intro:
      'Vi hjälper dig att sätta upp rutiner för bokföring, moms och fakturering redan innan du skickar din första faktura.',
    steps: [
      'Välj företagsform',
      'Kontrollera registrering för F-skatt och moms',
      'Håll företagets betalningar skilda från privata köp',
    ],
    faq: [
      [
        'När behöver jag börja spara kvitton?',
        'Spara underlagen från första inköpet. Vi går igenom vilka kostnader som hör till verksamheten.',
      ],
      [
        'Behöver jag välja program först?',
        'Nej. Beskriv hur du tar betalt och vilka kostnader du har så kan vi välja ett arbetssätt tillsammans.',
      ],
    ],
  },
  byt: {
    name: 'Byt byrå',
    tile: 4,
    heading: 'Byt till Account.',
    intro:
      'Vi planerar överlämningen med dig och din tidigare redovisningsbyrå. Tillsammans bestämmer vi vem som ansvarar för varje rapport och deklaration.',
    steps: [
      'Kontrollera uppsägningstiden',
      'Välj sista månad hos nuvarande byrå',
      'Ordna bokföringsexport och behörigheter',
    ],
    faq: [
      [
        'Kan jag byta mitt i året?',
        'Ja. Vi väljer ett brytdatum och stämmer av saldon och redan inlämnade deklarationer innan vi tar över.',
      ],
      [
        'Måste jag byta program?',
        'Berätta vilket system du använder. Vi undersöker vilka behörigheter och exportmöjligheter som finns innan vi föreslår en lösning.',
      ],
    ],
  },
  priser: {
    name: 'Priser',
    tile: 7,
    heading: 'Vad kostar hjälpen?',
    intro:
      'Vi lämnar offert utifrån mängden underlag, antalet löner och hur mycket du vill göra själv. Du ser vilka uppgifter vi tar hand om innan du bestämmer dig.',
    steps: [
      'Uppskatta antalet kvitton och fakturor per månad',
      'Räkna hur många som får lön',
      'Välj om bokslut och deklaration ska ingå',
    ],
    faq: [
      [
        'Ingår bokslutet i månadspriset?',
        'I offerten anger vi om arbetet vid årets slut ingår eller prissätts separat.',
      ],
      [
        'Vad påverkar priset utöver antalet underlag?',
        'Exempelvis lager, utlandshandel och flera betalsätt kan kräva fler avstämningar. Vi går igenom det med dig innan vi räknar på priset.',
      ],
    ],
  },
  om: {
    name: 'Om Account',
    tile: 6,
    heading: 'Din redovisningsbyrå.',
    intro:
      'På Account arbetar vi med företagare som vill förstå sina siffror. Vi sköter redovisningen digitalt och pratar med dig om vad resultatet betyder för nästa beslut.',
    steps: [
      'Berätta hur du driver företaget',
      'Bestäm vad vi tar hand om',
      'Planera in återkommande avstämningar',
    ],
    faq: [
      ['Vilka företag hjälper ni?', 'Vi arbetar med småföretag, både enskilda firmor och aktiebolag.'],
      [
        'Hur fungerar ett digitalt samarbete?',
        'Du delar underlag i ett överenskommet system. Vi går igenom rapporter och frågor tillsammans på distans.',
      ],
    ],
  },
  kontakt: {
    name: 'Kontakt',
    tile: 8,
    heading: 'Prata med oss.',
    intro:
      'Vill du byta byrå, få en offert eller ta hjälp med en enskild fråga? Förbered ett mejl till oss här.',
    steps: [],
    faq: [
      [
        'Vad ska jag ta med i första mejlet?',
        'Berätta kort om din verksamhet, företagsform och vilken hjälp du söker. Vänta med att dela bokföringsfiler.',
      ],
      [
        'Behöver jag veta exakt vad jag behöver?',
        'Nej. Beskriv gärna vad som tar mest tid i dag så börjar vi där.',
      ],
    ],
  },
};
