interface Guide {
  title: string;
  lead: string;
  sections: [heading: string, text: string][];
  example: string;
  context: string;
  options: [label: string, headline: string, explanation: string][];
  more: [question: string, answer: string][];
  related: string[];
}

export const guides: Record<string, Guide> = {
  home: {
    title: 'Vad behöver du hjälp med i år?',
    lead: 'När företaget förändras brukar ekonomiarbetet också göra det. Här är tre tillfällen då det lönar sig att se över rutinerna tillsammans.',
    sections: [
      [
        'Du har fått din första kund',
        'Innan du skickar fakturan går vi igenom hur du tar betalt, vilka uppgifter kunden behöver och hur du sparar underlagen. Vi kan också göra en enkel plan för de första månaderna så att du vet vilka utgifter som kommer innan kunden har hunnit betala.',
      ],
      [
        'Du vill lämna över bokföringen',
        'Börja med att visa hur en vanlig vecka ser ut. Vilka köp gör du med kort, var hamnar leverantörsfakturorna och hur får du betalt? Utifrån det bestämmer vi vilka moment du vill fortsätta sköta och vilka vi tar över från ett bestämt datum.',
      ],
      [
        'Du planerar att anställa',
        'En ny kollega påverkar både kostnader och kassaflöde. Vi uppskattar kostnaden för lön, arbetsgivaravgifter, semester och andra villkor. Sedan jämför vi när du ska betala ut den första lönen med när du räknar med att få betalt för det nya arbetet.',
      ],
    ],
    example: 'Vad säger rapporterna?',
    context:
      'En studio har precis avslutat mars. Välj en fråga för att se var ägaren hittar svaret i sin månadsrapport.',
    options: [
      [
        'Gick vi med vinst?',
        '38 000 kr i resultat',
        'Resultatrapporten visar 92 000 kr i intäkter och 54 000 kr i kostnader. Skillnaden är vinsten före skatt. En del av försäljningen kan fortfarande ligga på obetalda fakturor.',
      ],
      [
        'Vilka ska betala?',
        '24 000 kr att få in',
        'Listan över obetalda kundfakturor visar två fakturor på 16 000 och 8 000 kr. Ägaren jämför förfallodatumen med dagens datum innan hon skickar en påminnelse.',
      ],
      [
        'Räcker pengarna?',
        '13 000 kr kvar på kontot',
        'Studion har 44 000 kr på banken och ska betala 31 000 kr innan nästa kundbetalning. Med en likviditetsprognos ser ägaren hur mycket utrymme hon har för ett inköp den här veckan.',
      ],
    ],
    more: [
      [
        'Hur får jag ett pris på redovisningen?',
        'Ange årsomsättningen i prisformuläret och markera vilka tjänster du vill ha hjälp med. Du kan granska beloppet och förbereda en förfrågan innan du bestämmer dig.',
      ],
      [
        'Kan jag börja med en enstaka uppgift?',
        'Berätta vilken del du har kört fast i. Det kan till exempel vara att stämma av banken, avsluta året eller lägga en budget inför en investering.',
      ],
    ],
    related: ['starta', 'byt', 'lon'],
  },
  bokforing: {
    title: 'Från kvitto till månadsrapport.',
    lead: 'Kontoutdraget visar hur mycket du har betalat. För att bokföra köpet behöver vi också veta vad du köpte och hur det hör ihop med företaget.',
    sections: [
      [
        'Ge varje betalning ett underlag',
        'Skicka fakturan eller kvittot där datum, säljare, belopp och eventuell moms syns. Om syftet är svårt att läsa ut, skriv en kort kommentar innan du glömmer detaljerna. Vid en kundlunch behöver vi exempelvis veta vilka som deltog och varför ni träffades.',
      ],
      [
        'Håll isär försäljning och avgifter',
        'Säljer du via en webbutik eller kortterminal får du ofta flera köp i en gemensam utbetalning. Vi använder avräkningen från betaltjänsten för att skilja försäljning, returer och avgifter åt. Sedan jämför vi nettobeloppet med insättningen på banken.',
      ],
      [
        'Följ upp det som återstår',
        'När månadens händelser är bokförda jämför vi saldon med banken och går igenom öppna fakturor. Du kan se om en kund ligger efter med betalningen, om en kostnad har ökat eller om vi behöver reda ut ett belopp innan vi avslutar perioden.',
      ],
    ],
    example: 'Varför saknas 150 kr?',
    context:
      'En butik har sålt för 10 000 kr med kort. Banken visar en insättning på 9 850 kr. Följ beloppet genom tre underlag.',
    options: [
      [
        'Dagsrapport',
        '10 000 kr i kortköp',
        'Kassan visar vad kunderna betalade inklusive moms. Vi utgår från försäljningen i kassan när vi delar upp beloppet mellan intäkt och moms.',
      ],
      [
        'Avräkning',
        '150 kr i avgift',
        'Kortföretaget har dragit sin avgift före utbetalningen. Avräkningen visar hur stor avgiften var och vilken försäljningsperiod den gäller. Vi redovisar avgiften separat.',
      ],
      [
        'Bankkonto',
        '9 850 kr insatt',
        'När vi drar av 150 kr från 10 000 kr får vi samma belopp som på kontoutdraget. Skillnaden är förklarad och butiken behöver inte leta efter en utebliven betalning.',
      ],
    ],
    more: [
      [
        'Måste jag skicka både faktura och kontoutdrag?',
        'Vi behöver kunna se både vad affären gäller och hur betalningen har gått till. Om vi redan har tillgång till kontohändelserna räcker det ofta att du skickar själva fakturan.',
      ],
      [
        'Hur gör jag om jag har betalat privat?',
        'Markera köpet som ett privat utlägg och ange vem som betalade. Vi går igenom hur det ska hanteras utifrån din företagsform och om du redan har fått ersättning.',
      ],
    ],
    related: ['skatt', 'bokslut', 'byt'],
  },
  lon: {
    title: 'Så går en lönekörning till.',
    lead: 'Vem rapporterar timmar, när behöver du godkänna och vad händer efter utbetalningen? Vi sätter en lönekalender som fungerar för din verksamhet.',
    sections: [
      [
        'Bestäm vilka datum som gäller',
        'Vi börjar med löneperiod, utbetalningsdag och sista datum för ändringar. För en timanställd behöver du ange vilka timmar som är godkända. För den som har fast månadslön behöver vi bland annat känna till frånvaro, övertid och nya förmåner.',
      ],
      [
        'Kontrollera löneförslaget',
        'Vi räknar fram lönen utifrån underlagen och de villkor som gäller. Du får möjlighet att jämföra med förra månaden. Kontrollera särskilt nyanställningar, ändrad arbetstid och större avvikelser innan du godkänner beloppen och signerar utbetalningen hos banken.',
      ],
      [
        'Stäm av efter löneutbetalningen',
        'Vi tar fram underlag för bokföringen och arbetsgivardeklarationen. Tillsammans klargör vi vem som lämnar in uppgifterna till Skatteverket. I betalningsplanen ser du också när företaget behöver ha pengar till avdragen skatt och arbetsgivaravgifter.',
      ],
    ],
    example: 'Vad ändras på lönebeskedet?',
    context:
      'Det räcker sällan med en ny totalsumma. Välj en händelse för att se vilka uppgifter som hjälper oss att räkna rätt.',
    options: [
      [
        'Ny medarbetare',
        'Första lönen',
        'Startdatum, sysselsättningsgrad och avtalad lön avgör hur vi beräknar den första perioden. Om personen börjar mitt i månaden kontrollerar vi hur en del av månaden ska räknas enligt avtalet.',
      ],
      [
        'Semester',
        'Dagar och ersättning',
        'Ange vilka dagar personen har varit ledig. Vi kontrollerar hur dagarna ska fördelas mellan betald, sparad och eventuell obetald semester samt vilket semestertillägg som gäller.',
      ],
      [
        'Utlägg',
        'Ersättning för inköp',
        'En anställd har köpt material till ett uppdrag. Med kvitto, belopp och syfte kan vi bedöma hur ersättningen ska hanteras och kontrollera att inköpet inte redan är betalt med företagskortet.',
      ],
    ],
    more: [
      [
        'Hur lämnar jag känsliga löneuppgifter?',
        'Vi kommer överens om en säker kanal för löneunderlag och vilka personer som får använda den. Lämna personnummer och uppgifter om frånvaro utanför kontaktformuläret.',
      ],
      [
        'Vad gör jag om jag upptäcker ett fel efteråt?',
        'Meddela vilken period och vilken lönepost det gäller. Vi går igenom hur felet påverkar utbetalningen, bokföringen och en eventuell rättelse av arbetsgivardeklarationen.',
      ],
    ],
    related: ['radgivning', 'bokforing', 'skatt'],
  },
  bokslut: {
    title: 'Vad hör till räkenskapsåret?',
    lead: 'Det sista kontoutdraget ger bara en del av bilden. Vi går också igenom vilka arbeten som är utförda, vad som finns kvar i lager och vilka kostnader som gäller nästa år.',
    sections: [
      [
        'Fånga upp det som passerar årsskiftet',
        'Ta fram fakturorna kring bokslutsdagen, även de som kom strax därefter. Berätta när tjänsten utfördes eller varan levererades. Då kan vi bedöma vilka intäkter och kostnader som ska höra till året enligt de regler som gäller för ditt företag.',
      ],
      [
        'Stäm av värden och skulder',
        'Vi jämför bankkonton och lån med saldobesked och går igenom kundfordringar som varit obetalda länge. Har du varulager behöver vi en daterad inventeringslista. Berätta också om maskiner eller datorer som har sålts, gått sönder eller tagits ur bruk.',
      ],
      [
        'Läs igenom resultatet tillsammans',
        'Vi visar hur årets avskrivningar och andra bokslutsposter påverkar resultatet. För ett aktiebolag går vi igenom årsredovisningen och planerar för underskrifter, årsstämma och inlämning. Driver du enskild firma går vi i stället igenom underlaget till din NE-bilaga.',
      ],
    ],
    example: 'Tre frågor vid årsskiftet.',
    context:
      'Ett företag stänger böckerna den 31 december. Välj en händelse och se varför vi behöver mer än betalningsdatumet.',
    options: [
      [
        'Försäkring',
        'Vilka månader täcks?',
        'Premien betalades i december men försäkringen gäller från januari. Med försäkringsbrevet kan vi bedöma om kostnaden ska flyttas till nästa år som en förutbetald kostnad.',
      ],
      [
        'Kunduppdrag',
        'När var arbetet klart?',
        'Fakturan skickas i januari för ett uppdrag i december. Vi läser villkoren och går igenom när leveransen var klar för att avgöra hur intäkten ska redovisas.',
      ],
      [
        'Varulager',
        'Vad låg kvar på hyllan?',
        'En leverans kom den 28 december. Vi jämför inköpsunderlag, leveransvillkor och inventeringslista så att varorna och en eventuell skuld till leverantören hamnar rätt.',
      ],
    ],
    more: [
      [
        'Är årsredovisning och inkomstdeklaration samma sak?',
        'Årsredovisningen beskriver bolagets verksamhet, resultat och ställning. I inkomstdeklarationen redovisar företaget bland annat underlaget för skatt till Skatteverket. Handlingarna har olika mottagare och tidsfrister.',
      ],
      [
        'När kan jag börja förbereda bokslutet?',
        'Redan före bokslutsdagen kan du reda ut gamla fakturor, planera inventeringen och kontrollera listan över inventarier. Saldobesked och slutliga listor tar du fram per bokslutsdagen.',
      ],
    ],
    related: ['skatt', 'bokforing', 'radgivning'],
  },
  skatt: {
    title: 'Tre delar av företagets skatt.',
    lead: 'Moms, preliminär skatt och inkomstdeklaration bygger på olika uppgifter. Vi hjälper dig hålla ordning på vad som ska rapporteras och vilka belopp du behöver planera för.',
    sections: [
      [
        'Moms under året',
        'Vi utgår från din registrerade momsperiod. Inför redovisningen går vi igenom försäljning, inköp och kreditfakturor. För affärer över landsgränser behöver vi veta var köparen och säljaren finns, vad som levererats och om kunden är ett företag eller en privatperson.',
      ],
      [
        'Preliminär skatt när vinsten ändras',
        'Har du fått ett stort uppdrag eller tappat en kund? Då kan din tidigare uppskattning av årets överskott behöva ses över. Vi gör en ny prognos och går igenom om det finns skäl att lämna en ny preliminär inkomstdeklaration.',
      ],
      [
        'Inkomstdeklaration efter bokslutet',
        'Vi utgår från bokslutet och går igenom sådant som behandlas annorlunda i deklarationen, till exempel kostnader som inte får dras av. Du får se hur vi kommit fram till det skattemässiga resultatet och vad som återstår inför inlämningen.',
      ],
    ],
    example: 'Hur mycket moms blir det?',
    context:
      'Följ ett förenklat exempel för ett momsregistrerat företag. Alla belopp före moms avser samma period, momssatsen är 25 procent och inköpen ger full avdragsrätt.',
    options: [
      [
        'Försäljning',
        '10 000 kr utgående moms',
        'Företaget säljer en tjänst för 40 000 kr före moms. På fakturan läggs 10 000 kr i moms till, så kunden betalar totalt 50 000 kr.',
      ],
      [
        'Inköp',
        '3 000 kr ingående moms',
        'Företaget köper material för 12 000 kr före moms och betalar totalt 15 000 kr. Av det beloppet är 3 000 kr moms som företaget får dra av i exemplet.',
      ],
      [
        'Deklaration',
        '7 000 kr att betala',
        'Från 10 000 kr i utgående moms drar vi av 3 000 kr i ingående moms. Företaget behöver planera för 7 000 kr i moms för perioden. Övriga poster på skattekontot kan påverka den faktiska inbetalningen.',
      ],
    ],
    more: [
      [
        'Var hittar jag min momsperiod?',
        'Kontrollera företagets registerutdrag hos Skatteverket. Där framgår om du ska redovisa moms varje månad, kvartal eller år. Vi använder uppgiften när vi lägger upp kalendern.',
      ],
      [
        'Vad behöver ni vid köp av programvara från utlandet?',
        'Ta fram leverantörens faktura med land, momsuppgifter och uppgift om köpare. Vi tittar bland annat på om ditt företag självt ska beräkna svensk moms på köpet.',
      ],
    ],
    related: ['bokslut', 'bokforing', 'starta'],
  },
  radgivning: {
    title: 'Räkna på nästa beslut.',
    lead: 'En användbar budget börjar med en konkret fråga. Hur mycket behöver du sälja för att anställa? Vad händer om en stor kund betalar en månad senare?',
    sections: [
      [
        'Sätt en gräns för beslutet',
        'Vi börjar med vad du vill kunna göra och vad som måste finnas kvar i företaget efteråt. En lägsta nivå på bankkontot eller en önskad marginal ger oss något att jämföra alternativen med.',
      ],
      [
        'Skilj kostnaden från betalningen',
        'En investering kan betalas på en gång men påverka resultatet under flera år genom avskrivningar. Vi ställer resultatbudgeten bredvid likviditetsbudgeten så att du ser både lönsamheten över tid och när pengarna behöver finnas på kontot.',
      ],
      [
        'Följ upp det som kan ändras',
        'Vi markerar vilka antaganden som har störst betydelse, exempelvis antalet debiterbara timmar eller hur snabbt du får betalt. När nya siffror finns jämför vi utfallet med planen och ser vilka åtgärder som fortfarande är rimliga.',
      ],
    ],
    example: 'Köpa utrustningen nu?',
    context:
      'Ett företag har 100 000 kr på banken. Före nästa kundbetalning ska det betala 45 000 kr i löpande utgifter. Ägaren vill alltid ha minst 25 000 kr kvar.',
    options: [
      [
        'Köp nu',
        '15 000 kr kvar',
        'Utrustningen kostar 40 000 kr att betala direkt. Efter köpet och månadens övriga betalningar saknas 10 000 kr för att nå ägarens önskade buffert.',
      ],
      [
        'Vänta',
        '55 000 kr kvar',
        'Om företaget väntar med köpet tills kundbetalningen har kommit in finns 55 000 kr kvar efter de löpande utgifterna. Ägaren får väga tryggheten mot vad en senare leverans kostar.',
      ],
      [
        'Dela upp',
        '35 000 kr kvar',
        'Om leverantören godtar halva beloppet nu finns 35 000 kr kvar. Nästa månads prognos behöver då rymma resterande 20 000 kr och eventuella avgifter.',
      ],
    ],
    more: [
      [
        'Kan ni hjälpa mig sätta ett timpris?',
        'Vi utgår från dina kostnader, önskat resultat och hur många timmar du faktiskt kan fakturera. Vi tar också hänsyn till tid för försäljning, administration och ledighet.',
      ],
      [
        'Vad behöver jag inför ett budgetmöte?',
        'Ta med din senaste resultatrapport, större avtal och en uppskattning av kommande jobb. Markera gärna vad som är beställt och vad som ännu är en möjlighet.',
      ],
    ],
    related: ['lon', 'bokslut', 'priser'],
  },
  starta: {
    title: 'Innan du tar betalt.',
    lead: 'Börja med en konkret försäljning. Vem är kunden, hur levererar du och när får du betalt? Svaren styr vilka rutiner du behöver från början.',
    sections: [
      [
        'Välj hur du vill driva företaget',
        'I en enskild firma ansvarar du personligen för företagets skulder. Ett aktiebolag är en egen juridisk person och har andra krav på bland annat kapital och årsredovisning. Vi går igenom vad skillnaderna betyder för ditt arbete och hur du tar ut pengar.',
      ],
      [
        'Förbered registrering och betalningar',
        'Kontrollera vad som gäller för F-skatt, eventuell FA-skatt och moms i just din verksamhet. Ska du betala ut lön behöver du också se över arbetsgivarregistrering. Bestäm tidigt vilket konto och vilka betalsätt du ska använda för företagets köp och försäljning.',
      ],
      [
        'Gör det enkelt för kunden att betala',
        'Fråga efter fakturaadress, eventuell beställarreferens och önskat fakturaformat. Kontrollera fakturanummer, datum, beskrivning av leveransen, belopp och momsuppgifter. Kom överens om betalningsvillkoren innan du börjar arbeta så att båda vet när betalningen ska komma.',
      ],
    ],
    example: 'Hur får du betalt?',
    context:
      'Den första försäljningen kan se ut på flera sätt. Välj det som ligger närmast din verksamhet och se vilka underlag du behöver hålla reda på.',
    options: [
      [
        'Faktura',
        'Spara fakturan och följ förfallodagen',
        'Med en egen nummerserie och tydlig referens blir det lättare att koppla inbetalningen till rätt kund. Anteckna om kunden bara betalar en del av fakturan.',
      ],
      [
        'Webbutik',
        'Hämta utbetalningsrapporten',
        'En betalning från en betaltjänst kan omfatta många ordrar. Spara försäljningsrapport, uppgift om returer och specifikation av avgifter så går det att följa varje del.',
      ],
      [
        'På plats',
        'Planera för kvitto och dagsavslut',
        'Ska kunden betala med kort eller Swish på plats? Kontrollera först om verksamheten omfattas av kassaregisterkravet. Vi går igenom hur du sparar dagsrapporter och jämför dem med betalningarna.',
      ],
    ],
    more: [
      [
        'Hur tar jag ut pengar i en enskild firma?',
        'När du för över pengar till dig själv bokförs det normalt som eget uttag. Det är verksamhetens överskott som ligger till grund för beskattningen, oavsett hur mycket du har tagit ut.',
      ],
      [
        'Kan jag börja med en enkel budget?',
        'Ja. Skriv upp vad du behöver köpa före start, vilka fasta utgifter du har och när den första kunden väntas betala. Då kan du uppskatta hur mycket pengar som behövs under startperioden.',
      ],
    ],
    related: ['bokforing', 'skatt', 'priser'],
  },
  byt: {
    title: 'Vem gör vad vid bytet?',
    lead: 'Skriv ned var den gamla byråns uppdrag slutar och vårt börjar. Några uppgifter kan behöva göras efter bytet trots att de avser en tidigare månad.',
    sections: [
      [
        'Sätt ett brytdatum',
        'Läs igenom det nuvarande avtalet och se vilka uppgifter som redan är beställda. Bestäm sista bokföringsmånad, sista lönekörning och vem som ansvarar för eventuellt pågående bokslut. Skriv också in nästa deklarationsdatum i planen.',
      ],
      [
        'Samla historik och underlag',
        'Be om bokföringsexport, balansrapport, resultatrapport och listor över obetalda fakturor per samma datum. En SIE-fil innehåller bokföringsuppgifter men normalt inte alla kvitton och fakturabilder. Kontrollera därför var originalunderlagen ska finnas kvar och hur du kommer åt dem.',
      ],
      [
        'Kontrollera första månaden',
        'Vi jämför de gamla utgående saldona med vår startpunkt. Därefter följer vi ett par betalningar över månadsskiftet för att kontrollera att de bokförs en gång och på rätt faktura. När allt fungerar kan du se över vilka tidigare behörigheter som ska avslutas.',
      ],
    ],
    example: 'Ett byte den 1 juli.',
    context:
      'En företagare vill byta byrå efter juni. Här är ett exempel på hur ansvaret kan fördelas när en faktura och en momsdeklaration passerar brytdatumet.',
    options: [
      [
        'Före bytet',
        'Faktura den 28 juni',
        'Den tidigare byrån bokför en kundfaktura enligt faktureringsmetoden och tar med den på listan över obetalda fakturor den 30 juni. Företagaren lämnar listan till Account.',
      ],
      [
        'Efter bytet',
        'Betalning den 8 juli',
        'När pengarna kommer in matchar vi insättningen mot kundfordran från juni. Då kan vi stänga fakturan utan att redovisa försäljningen en gång till.',
      ],
      [
        'Vid deklaration',
        'Moms för april–juni',
        'I det här exemplet lämnar den tidigare byrån kvartalets momsdeklaration även om inlämningen sker efter bytet. Företagaren kontrollerar att ombudsbehörigheten finns kvar tills uppgiften är klar.',
      ],
    ],
    more: [
      [
        'Hur flyttar vi lönehanteringen?',
        'Planera vem som gör sista lönekörningen och be om aktuella semestersaldon, tidigare löneuppgifter och information om pågående frånvaro. Använd en säker kanal för uppgifterna.',
      ],
      [
        'Vad händer om jag redan har sagt upp avtalet?',
        'Ta reda på när åtkomsten till nuvarande system upphör. Börja med att säkra kopior av bokföring, rapporter och underlag och gör en lista över kommande tidsfrister.',
      ],
    ],
    related: ['bokforing', 'lon', 'priser'],
  },
  priser: {
    title: 'Så läser du priset.',
    lead: 'Börja med årsomsättningen och markera vilka tjänster du vill ha hjälp med. Beloppet i formuläret bygger på omsättningen. Dina val visar oss vad offerten behöver omfatta.',
    sections: [
      [
        'Hitta rätt årsomsättning',
        'Utgå från nettoomsättningen i din senaste årsredovisning eller resultatrapport för ett helt år. Det är försäljningen efter rabatter och utan moms. Om du nyligen har startat kan du uppskatta försäljningen för tolv månader och berätta att siffran är en prognos.',
      ],
      [
        'Beskriv hur företaget fungerar',
        'Två företag med lika stor försäljning kan ha olika mycket att stämma av. En konsult kanske skickar fem fakturor per månad medan en butik får dagliga kortutbetalningar och hanterar returer. Berätta gärna om sådant när du öppnar mejlet med din förfrågan.',
      ],
      [
        'Jämför hela året',
        'När du får en offert, kontrollera vad du betalar varje månad, vad som debiteras separat och vilka arbetsuppgifter du själv behåller. Titta särskilt på löner, årsredovisning, deklaration och eventuella engångsinsatser för att komma i kapp med tidigare månader.',
      ],
    ],
    example: 'Vilket underlag passar dig?',
    context:
      'Välj den situation som liknar din. Exemplen visar hur du kan uppskatta årsomsättningen innan du fyller i formuläret.',
    options: [
      [
        'Nystartat',
        '720 000 kr på ett år',
        'En konsult räknar med 60 000 kr i försäljning per månad utan moms. Tolv månader med samma försäljning ger 720 000 kr. Justera ned prognosen om du planerar längre ledighet.',
      ],
      [
        'Säsongsföretag',
        '1 200 000 kr på ett år',
        'En butik säljer för 200 000 kr per månad under fyra sommarmånader och 50 000 kr per månad resten av året. Genom att räkna ihop båda perioderna får ägaren en rimligare bild än med en enstaka månad.',
      ],
      [
        'Växande bolag',
        '2 400 000 kr i senaste bokslutet',
        'Bolaget har precis tecknat ett större avtal. Ägaren anger den senaste kända årsomsättningen och beskriver den väntade ökningen i mejlet så att kommande behov kan tas med i offerten.',
      ],
    ],
    more: [
      [
        'Vilket pris gäller precis på en beloppsgräns?',
        'Den lägre prisnivån gäller till och med gränsen. Vid exakt 1 000 000 kr i årsomsättning visas exempelvis 1 199 kr per månad. Nästa nivå börjar vid 1 000 001 kr.',
      ],
      [
        'Är en förfrågan bindande?',
        'Nej. I sista steget ser du en sammanställning som du kan spara eller öppna i ditt mejlprogram. Granska mottagare och innehåll innan du själv skickar mejlet.',
      ],
    ],
    related: ['bokforing', 'lon', 'bokslut'],
  },
  om: {
    title: 'Det här gör vi tillsammans.',
    lead: 'Du känner kunderna, leveranserna och avtalen. Vi ser hur de påverkar bokföringen. När vi kombinerar de två perspektiven blir det lättare att förstå en oväntad siffra.',
    sections: [
      [
        'Vi börjar med en vanlig arbetsdag',
        'Berätta hur ett uppdrag går från beställning till betalning. Vem köper in material? Hur fångar du upp extra timmar? Genom att följa en verklig affär kan vi hitta var underlag brukar försvinna och föreslå en enklare rutin.',
      ],
      [
        'Du vet vem som ansvarar för vad',
        'Vi går igenom vilka uppgifter vi ska sköta och vad du själv vill behålla. Det kan till exempel vara du som skickar fakturorna medan vi följer upp inbetalningarna. Vi bestämmer också vem som får godkänna utgifter och vilka personer som ska få se rapporterna.',
      ],
      [
        'Vi följer upp det som spelar roll för dig',
        'En konsult kan vilja följa intäkten per uppdrag. För en butik kan det vara viktigare att se hur mycket pengar som ligger bundna i varulagret. Vi väljer ett fåtal mått och går igenom varför de förändras från månad till månad.',
      ],
    ],
    example: 'Vad tar vi upp på mötet?',
    context:
      'Föreställ dig en genomgång av den senaste månaden. Välj ett företag för att se hur samma rapport kan leda till olika frågor.',
    options: [
      [
        'Konsult',
        'Vilka timmar blev fakturerade?',
        'Kalendern är full men försäljningen har sjunkit. Vi jämför levererade timmar med fakturorna och letar efter avslutade uppdrag som ännu väntar på kundens godkännande.',
      ],
      [
        'Butik',
        'Hur snabbt säljer lagret?',
        'Försäljningen har ökat samtidigt som pengarna på kontot minskar. Vi jämför inköpen med vad som faktiskt sålts och går igenom vilka beställningar ägaren kan vänta med.',
      ],
      [
        'Hantverkare',
        'Vilka jobb täcker kostnaderna?',
        'Två uppdrag gav lika stora intäkter. När ägaren fördelar material, restid och extra timmar på rätt jobb blir det tydligare vad nästa offert behöver ta höjd för.',
      ],
    ],
    more: [
      [
        'Kan jag fortsätta ha kontakt med min revisor?',
        'Ja. Med ditt godkännande kan vi ta fram rapporter och underlag till företagets revisor. Vi kommer överens om vilken information som får delas.',
      ],
      [
        'Hur ändrar vi arbetsfördelningen när företaget växer?',
        'Vi går igenom vad som har ändrats, exempelvis fler anställda eller en ny försäljningskanal. Sedan uppdaterar vi uppgifter, ansvar och pris tillsammans innan förändringen börjar gälla.',
      ],
    ],
    related: ['byt', 'radgivning', 'kontakt'],
  },
  kontakt: {
    title: 'Från första fråga till uppdrag.',
    lead: 'Du kan börja med en enda fråga. Om du vill ha hjälp löpande går vi vidare med att avgränsa arbetet och bestämma när det ska börja.',
    sections: [
      [
        'Berätta vad som behöver bli klart',
        'Nämn gärna företagsform och vilken period frågan gäller. Om du har en tidsfrist, ta med datumet och vad som ska lämnas in. Då blir det lättare att skilja det som är brådskande från det som kan vänta till en senare genomgång.',
      ],
      [
        'Gå igenom nuläget',
        'Vid första samtalet går vi igenom hur långt bokföringen är klar, vilka system du använder och vilka uppgifter du vill sköta själv. Har du redan en byrå kan vi även planera hur ansvaret fördelas under ett eventuellt byte.',
      ],
      [
        'Kom överens om nästa steg',
        'Inför ett uppdrag går vi igenom omfattning, pris och startdatum. Vi bestämmer också hur du delar underlag på ett säkert sätt. Vänta med att ge åtkomst till bank och bokföringssystem tills vi har kommit överens om vilka behörigheter som behövs.',
      ],
    ],
    example: 'Hur kan jag formulera mig?',
    context:
      'Välj ett ärende och använd exemplet som utgångspunkt. Byt ut perioder och belopp mot dina egna och undvik känsliga uppgifter.',
    options: [
      [
        'Byta byrå',
        'När kan ni ta över?',
        'Jag driver ett aktiebolag med två anställda och vill byta byrå efter sommaren. Min nuvarande byrå gör klart juni. Kan vi gå igenom hur jag flyttar löner och bokföring från juli?',
      ],
      [
        'Inför bokslut',
        'Vad behöver jag komplettera?',
        'Jag har bokfört själv fram till december. Banken stämmer, men några kunder betalade först i januari. Kan ni hjälpa mig kontrollera kundfordringarna och göra klart årets bokslut?',
      ],
      [
        'Få en offert',
        'Vad kostar löpande hjälp?',
        'Jag har en enskild firma med ungefär 25 kvitton och fyra kundfakturor i månaden. Jag vill fortsätta fakturera själv. Kan jag få pris på bokföring, moms och hjälp med deklarationen?',
      ],
    ],
    more: [
      [
        'Har mitt meddelande skickats när jag klickar på Öppna mejl?',
        'Knappen öppnar ett utkast i ditt mejlprogram. Kontrollera att mottagaradressen är ifylld och skicka därifrån. Om mejlprogrammet inte öppnas kan du kopiera texten och klistra in den i ett nytt mejl.',
      ],
      [
        'Vilka uppgifter ska jag vänta med?',
        'Skicka inga lönebesked, personnummer, inloggningsuppgifter eller kontoutdrag i det första mejlet. Det räcker med en kort beskrivning av vad du behöver hjälp med.',
      ],
    ],
    related: ['priser', 'byt', 'starta'],
  },
};
