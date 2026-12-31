export const questions: Record<string, string[][]> = {
  'dooer-ai': [
    [
      'Kan vi se förslaget innan något bokförs?',
      'Ja. Välj att bara få ett förslag i chatten. Ni kan granska konto, moms och belopp innan ni bestämmer om AI:n ska bokföra.',
    ],
    [
      'Hur vet AI:n vilken regel som gäller?',
      'Den kontrollerar bland annat kundens momsregistrering på underlagets datum och hämtar regler från myndigheter och Dooers regelsamling. Ni kan se källan.',
    ],
    [
      'Vad händer om ett underlag saknas?',
      'AI:n markerar det som återstår och frågar er. Ett konto som inte går att kontrollera markeras inte som klart.',
    ],
    [
      'Vem lämnar in deklarationen?',
      'Ni upprättar och lämnar själva in deklarationen. AI:n kan sedan jämföra den med det som bokförts.',
    ],
  ],
  kundportal: [
    [
      'Ser kunden hela bokföringen?',
      'Kunden ser sina underlag, vad som har skickats vidare och vilka uppgifter som väntar. Själva bokföringen hanterar ni på byrån.',
    ],
    [
      'Vilka filer fungerar?',
      'Kvitton och leverantörsfakturor i PDF, JPG, PNG eller HEIC, upp till 8 MB per fil.',
    ],
    [
      'Går det att byta företag?',
      'Ja. Kunder med flera företag loggar in en gång och väljer sedan företag i menyn.',
    ],
    [
      'Finns kundportalen på engelska?',
      'Ja. Kunden väljer svenska eller engelska för startsidan, dokument, kopplingar och företagsuppgifter. Uppgiftsvyerna är på engelska.',
    ],
  ],
  'onboarding-av-kunder': [
    ['Vem får lägga till en kund?', 'Byråns administratörer och chefer kan lägga upp kunder.'],
    [
      'Hur lång tid tar det?',
      'Ett kundkonto tar normalt 10–15 minuter enligt Dooers beskrivning. Importerar ni en lista läggs ett företag upp i taget.',
    ],
    [
      'Måste vi koppla allt direkt?',
      'Ni kan börja bokföra när Fortnox är kopplat. Utan en koppling till Skatteverket får ni svara på några frågor om företaget.',
    ],
    [
      'När får kunden en inbjudan?',
      'Ni väljer när den skickas. Ni kan lägga upp företaget och kontrollera uppgifterna först.',
    ],
  ],
  'white-label': [
    [
      'När kan vi börja?',
      'White label är en kommande funktion. Förhandsvisningen här visar hur er profil skulle kunna se ut. Kontakta oss om ni vill veta mer om lanseringen.',
    ],
    [
      'Vad kostar white label?',
      'Det är ett separat tillval med pris enligt överenskommelse. Berätta hur ni vill använda det så går vi igenom priset tillsammans.',
    ],
    [
      'Vad kan ändras efter start?',
      'Namn, färg, ikon och logotyp kan ändras. Välj webbadressen innan ni bjuder in kunder. Inloggningsnycklarna knyts till adressen och ett byte kräver nya inbjudningar.',
    ],
    [
      'Vems namn visas i BankID?',
      'Det namn som står i BankID-certifikatet. Använder ni ert eget certifikat syns byråns namn.',
    ],
  ],
  arbetssatt: [
    [
      'Kan jag börja med en enda kund?',
      'Ja. Välj ett företag och en månad ni redan känner väl. Jämför verifikationer och avstämningar innan ni utökar arbetet.',
    ],
    [
      'Vem tar hand om frågorna?',
      'Den på byrån som arbetar med AI:n svarar i chatten. Ni kan be kunden om ett saknat underlag i kundportalen.',
    ],
    [
      'Kan vi schemalägga arbetet?',
      'I dag startar ni själva ett uppdrag i chatten. Schemalagda körningar är en planerad funktion.',
    ],
    [
      'Hur mycket tid sparar vi?',
      'Det varierar med underlagen och kundernas rutiner. Mät en vanlig månad, inklusive tid för frågor och granskning, och jämför med ert tidigare arbetssätt.',
    ],
  ],
  byt: [
    [
      'Kan vi byta mitt i året?',
      'Ja. Läs in en SIE-fil för det aktuella räkenskapsåret. Vid ett nytt räkenskapsår går det också att börja med ingående balanser.',
    ],
    [
      'Följer kvittona med i SIE-filen?',
      'SIE-filen innehåller verifikationerna. Spara kvitton och andra underlag separat från det tidigare programmet.',
    ],
    [
      'Kan vi ångra en import?',
      'Importerade verifikationer kan tas bort så länge räkenskapsåret inte är stängt.',
    ],
    [
      'Behöver vi flytta historiken från Fortnox?',
      'Nej. Fortsätter ni i Fortnox ligger historiken kvar där. AI:n läser också det ni själva ändrar i Fortnox.',
    ],
  ],
  om: [
    [
      'Vilka bygger ni för?',
      'Dooer AI är utvecklat för redovisningsbyråer som vill arbeta med flera företags bokföring samtidigt. Företag som sköter sin ekonomi själva kan använda våra gratisprogram.',
    ],
    [
      'Var har Dooer sitt säte?',
      'Dooer AB har sitt säte i Västerås. Vårt organisationsnummer är 559435-6940.',
    ],
    [
      'Hur hanterar ni kunduppgifter?',
      'Byrån styr vilka medarbetare som har tillgång till respektive kund. I sidfoten hittar ni integritetspolicyn och personuppgiftsbiträdesavtalet under Dataskydd.',
    ],
    [
      'Hur kommer vi i kontakt med er?',
      'Mejla hej@dooer.com eller öppna kontaktformuläret. Berätta gärna vilka program ni använder.',
    ],
  ],
  priser: [
    [
      'Behöver vi ett betalkort för att börja?',
      'Nej. Vi kontrollerar att ni är en byrå. Ni kan därefter prova ett företag och tio underlag utan kort.',
    ],
    [
      'Vad händer efter de första tio underlagen?',
      'AI:n pausar tills ni fyller på. Byråkontot, företaget och det som redan bokförts finns kvar. De tio fria underlagen ges bara en gång.',
    ],
    [
      'Vem betalar abonnemanget?',
      'Byrån betalar samlat för de kunder ni har valt. Hur ni tar betalt av era kunder bestämmer ni själva.',
    ],
    [
      'Kan vi betala med faktura?',
      'Ja, kontakta oss för faktura med 20 dagars betaltid. Det går också att betala med kort.',
    ],
  ],
  integrationer: [
    [
      'Behöver vi en integrationslicens?',
      'Ja, för varje kund som bokför i Fortnox. Licensen köps av Fortnox och gäller alla integrationer hos kunden.',
    ],
    [
      'Kan vi använda en bankfil?',
      'Ja. Ni kan använda bankfiler även om banken saknas i listan för Open Payments.',
    ],
    [
      'Vad ser AI:n av våra lösenord?',
      'AI:n ser inte kundens lösenord till Fortnox. I ett webbläsarflöde loggar ni själva in innan ni lämnar över till agenten.',
    ],
    [
      'Vad gör vi om ett system saknas?',
      'Berätta vilket system det gäller och vilka uppgifter ni vill föra över. Vi går igenom om det finns en filväg eller om agenten kan använda webbläsaren.',
    ],
  ],
  kontakt: [
    [
      'Vad behöver ni för att kunna ge oss ett pris?',
      'Ange ungefär hur många kunder ni vill börja med, vilka program ni använder och om ni vill ha egen drift. Inga kundnamn eller bokföringsfiler behövs.',
    ],
    [
      'Kan ni ringa upp oss?',
      'Ja. Lämna telefonnummer i kontaktformuläret och skriv att ni gärna vill bli uppringda.',
    ],
    [
      'Kan vi börja utan att boka ett möte?',
      'Ja. Skapa ett kostnadsfritt byråkonto för ett företag. De första tio underlagen ingår en gång.',
    ],
    [
      'Var får vi hjälp med ett befintligt konto?',
      'Börja i kunskapsbasen. Om ni behöver mer hjälp kan ni skriva till hej@dooer.com. Beskriv vad som hände utan att skicka lösenord eller känsliga kunduppgifter.',
    ],
  ],
};
