# Dooer

Svensk marknadswebb i Astro och TypeScript. Kör med Node 22.12 eller senare.

- Installera med `npm ci`.
- Starta utvecklingsservern med `npm run dev`.
- Bygg med `npm run build` och granska resultatet med `npm run preview`.

Statisk publicering från `dist/`. Startsidan ligger i `src/pages/index.astro`. Övriga produktsidor använder `src/data/pages.ts`. Menyer, länkar och den gemensamma sidfoten finns i `src/data/site.ts` och `src/layouts/Page.astro`.

## Inför publicering

Text, priser, logotyp, typsnitt, favicon och produktfilm bygger på material från www.dooer.com. Systemlogotyperna kommer från respektive leverantör. Säkerställ rättigheter och aktualitet innan offentlig lansering. Handmotivet är AI-genererat. Chattvyn visar fiktiva exempel.

Registrering och inloggning använder login.dooer.com. Kontaktformuläret, juridik, blogg, gratisprogram, kunskapsbas och språkbyte länkar till befintliga tjänster. Om denna webb ersätter www.dooer.com behöver ni bevara de befintliga externa rutterna och ansluta kontaktformuläret till en egen adress eller server innan domänen växlas. Ingen kunddata behandlas lokalt.
