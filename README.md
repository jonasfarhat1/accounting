# Dooer

Svensk marknadswebb i Astro och TypeScript. Kör med Node 22.12 eller senare.

- Installera med `npm ci`.
- Starta utvecklingsservern med `npm run dev`.
- Kontrollera typer och Astro-mallar med `npm run check`.
- Bygg med `npm run build` och granska resultatet med `npm run preview`.

Statisk publicering från `dist/`. Startsidan ligger i `src/pages/index.astro`. Övriga produktsidor använder `src/data/pages.ts`. Menyer, länkar och den gemensamma sidfoten finns i `src/data/site.ts` och `src/layouts/Page.astro`.

## Inför publicering

Text, priser, logotyp, typsnitt, favicon och produktfilm bygger på material från www.dooer.com. Systemlogotyperna kommer från respektive leverantör. Säkerställ rättigheter och aktualitet innan offentlig lansering. Handmotivet och objekten i punktgrafiken är AI-genererade. Chattvyn och kundregistren använder fiktiva exempel.

Registrering och inloggning använder login.dooer.com. Kontaktformuläret, juridik, blogg, gratisprogram, kunskapsbas och språkbyte länkar till befintliga tjänster. Om denna webb ersätter www.dooer.com behöver ni bevara de befintliga externa rutterna och ansluta kontaktformuläret till en egen adress eller server innan domänen växlas. Meddelanden och profilval finns bara i sidans tillfälliga tillstånd. Besökaren kan kopiera sin text eller öppna ett utkast i sin egen mejlapp.

## Interaktiva exempel

Komponenterna i `src/components/demos/` använder lokala exempel. Ingen bokföring, filöverföring, inbjudan eller kontokoppling utförs. `Lab.astro` står för layouten och `src/data/questions.ts` innehåller sidornas frågor och svar. Produktfilmens kapitel visas med `Film.astro` och öppnas i den gemensamma spelaren.

Kontrollera både pristexten och kalkylen om priset per underlag eller antalet fria underlag ändras. Arbetstidskalkylen bygger på besökarens inmatning och är ett räkneexempel.
