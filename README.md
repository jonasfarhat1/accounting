# Account

Svensk marknadswebb i Astro och TypeScript. Kör med Node 22.12 eller senare.

- Installera med `npm ci`.
- Starta utvecklingsservern med `npm run dev`.
- Kontrollera typer och Astro-mallar med `npm run check`.
- Bygg med `npm run build` och granska resultatet med `npm run preview`.

Statisk publicering från `dist/`. Startsidan ligger i `src/pages/index.astro`. Övriga produktsidor använder `src/data/pages.ts`. Menyer, länkar och den gemensamma sidfoten finns i `src/data/site.ts` och `src/layouts/Page.astro`.

Kontaktvyn skapar lokala utkast. Registrering, inloggning och mejlleverans är inte anslutna. Kontrollera priser, produktuppgifter och rättigheter till typsnitt och logotyper före publicering.
