export const pages = [
  {
    slug: 'dooer-ai',
    label: 'Dooer AI',
    heading: 'Från kvitto till avstämd månad.',
    intro:
      'Börja med ett kvitto eller be Dooer AI gå igenom en hel månad. Ni väljer om AI:n ska föreslå eller bokföra.',
    rows: [
      [
        'Läser underlaget',
        'AI:n hämtar leverantör, belopp, moms och datum. Den jämför med tidigare bokföring och slår upp reglerna hos bland annat Skatteverket. Ni ser vilka källor den har använt.',
      ],
      [
        'Frågar när något saknas',
        'Är ett köp ett privat utlägg eller betalt med företagskortet? Om underlagen inte räcker får ni en fråga och ett förslag. Nästa gång kontrollerar AI:n kundens tidigare svar först.',
      ],
      [
        'Kontrollerar resultatet',
        'AI:n läser tillbaka verifikationen i bokföringen och jämför rad för rad. Vid månadsavstämningen ser ni vilka balanskonton som stämmer och vad som behöver granskas.',
      ],
    ],
    next: ['Så arbetar byrån', '/arbetssatt/'],
  },
  {
    slug: 'kundportal',
    label: 'Kundportal',
    heading: 'Allt kunden behöver svara på.',
    intro:
      'Samla frågor, kvitton och leverantörsfakturor på samma plats. Det som är mest brådskande visas först.',
    rows: [
      [
        'Bjud in när ni är redo',
        'Lägg upp företaget och välj när inbjudan går ut. Kunden ser sitt företag och kan själv godkänna kopplingen till Fortnox om ni inte redan hanterar den.',
      ],
      [
        'Få svar direkt i uppgiften',
        'Kunden kan bifoga en fil, kommentera eller nämna en medarbetare. Ni slipper leta i inkorgen efter rätt underlag.',
      ],
      [
        'Skicka vidare till bokföringen',
        'Portalen tar emot PDF, JPG, PNG och HEIC. Kvitton och fakturor går till Fortnox eller Dooer. Kunden ser när filen är skickad.',
      ],
    ],
    next: ['Lägg upp en ny kund', '/onboarding-av-kunder/'],
  },
  {
    slug: 'onboarding-av-kunder',
    label: 'Onboarding av kunder',
    heading: 'En ny kund eller hela kundlistan.',
    intro:
      'Skriv ett företagsnamn i chatten eller bifoga en CSV- eller Excel-fil. AI:n visar vilka kunder som redan finns.',
    rows: [
      [
        'Välj företag',
        'Markera de kunder ni vill lägga upp. AI:n kontrollerar organisationsnumret och visar vad nästa steg innebär innan ni godkänner.',
      ],
      [
        'Koppla kundens system',
        'AI:n guidar er genom Fortnox, Skatteverket och banken. Börja bokföra så snart Fortnox är kopplat. Ni ser alltid vem som behöver göra vad.',
      ],
      [
        'Spara kundens rutiner',
        'Berätta till exempel hur ofta bolaget redovisar moms. Ni avgör vilka svar som bara gäller för månaden och vilka AI:n ska använda framöver.',
      ],
    ],
    next: ['Utforska kundportalen', '/kundportal/'],
  },
  {
    slug: 'white-label',
    label: 'White label · Kommer snart',
    heading: 'Er byrå, hela vägen.',
    intro:
      'Snart kan ni låta kunden möta byråns egen profil från första inloggningen till månadsrapporten.',
    rows: [
      [
        'Egen webbadress',
        'Välj adressen där kunderna ska logga in innan ni skickar den första inbjudan.',
      ],
      [
        'En gemensam profil',
        'Använd byråns namn, logotyp, ikon och färg i kundportalen, rapporterna och mejlen.',
      ],
      [
        'Tydligt vid godkännande',
        'Dooers namn syns fortfarande när en kund godkänner vissa integrationer eller loggar in med Google eller Microsoft.',
      ],
    ],
    next: ['Se kundportalen i dag', '/kundportal/'],
  },
  {
    slug: 'arbetssatt',
    label: 'Arbetssätt',
    heading: 'Flera kunder samtidigt.',
    intro:
      'Låt AI:n gå igenom månadens bokföring för flera företag parallellt. Börja arbetsdagen med de frågor som kräver er kunskap om kunden.',
    rows: [
      [
        'Fördela arbetet',
        'Välj vilka kunder som ska ingå och vilken månad AI:n ska gå igenom. Den börjar med de äldsta underlagen och arbetar med flera kunder samtidigt.',
      ],
      [
        'Lös undantagen',
        'När AI:n behöver ett beslut får ni bakgrund och förslag i chatten. Ni kan följa varje kund medan arbetet fortsätter hos de andra.',
      ],
      [
        'Granska och ge råd',
        'Kontrollera avstämningen och följ upp avvikelser med kunden. Ni avgör när månaden är färdig. I Fortnox låser ni själva perioden.',
      ],
    ],
    next: ['Se vad som ingår', '/priser/'],
  },
  {
    slug: 'byt',
    label: 'Byt till Dooer',
    heading: 'Fortsätt i Fortnox eller flytta till Dooer.',
    intro: 'Dooer AI arbetar i båda programmen. Välj det som passar varje kund.',
    rows: [
      [
        'Behåll Fortnox',
        'Historiken, underlagen och bokföringen ligger kvar. Ni behöver en integrationslicens per kund från Fortnox. Nya verifikationer bokförs direkt i Fortnox.',
      ],
      [
        'Läs in en SIE-fil',
        'Aktiebolag som bokför själva kan läsa in årets verifikationer från ett annat program i Dooer. Spara underlagen från det gamla programmet separat.',
      ],
      [
        'Börja vid årsskiftet',
        'Om ni byter vid ett nytt räkenskapsår kan ni i stället fylla i ingående balanser.',
      ],
    ],
    next: ['Hitta ert system', '/integrationer/'],
  },
  {
    slug: 'om',
    label: 'Om Dooer',
    heading: 'Mer tid för kunden.',
    intro:
      'Vi bygger verktyg för ekonomer. Målet är att frigöra tid för rådgivning och göra det enklare att driva företag.',
    rows: [
      [
        'Byråns kunskap',
        'Ett kvitto visar vad kunden har köpt. Varför köpet gjordes vet ofta bara kunden och ekonomen. Därför frågar AI:n när underlaget inte räcker.',
      ],
      [
        'Vårt arbetssätt',
        'I Dooer kan en ekonom följa flera kunders bokföring samtidigt, besvara frågor och granska resultatet.',
      ],
      [
        'Dooer AB',
        'Bolaget har sitt säte i Västerås. Organisationsnummer 559435-6940. Postadress Kivra 559435-6940, 106 31 Stockholm.',
      ],
    ],
    next: ['Kontakta Dooer', '/kontakt/'],
  },
];
