# Speaker – instruksjoner for Claude

Speaker er en liten PWA for sekretariatet på bandykamper (Ellingsrud). Speakeren taster draktnummer for mål og assist og får opp navnene stort. Brukes på mobil i hallen, ofte med dårlig dekning.

Eieren oppdaterer appen fra mobilen, ofte rett før eller under kamp. Endringer går rett ut til alle brukere via GitHub Pages fra `main`.

## Filer
- `index.html` – hele appen (HTML, CSS og JS i én fil). Ingen byggesteg, ingen rammeverk.
- `sw.js` – service worker, nett-først med cache som reserve (virker uten nett).
- `manifest.json`, `icon-*.png`, `apple-touch-icon.png` – installering på hjemskjerm.
- `parse.test.js` – test av innlesing av spillerlister.

## Regler
- Brukergrensesnittet er på norsk (bokmål).
- Behold én fil for appen og null avhengigheter utover Google Fonts.
- Data lagres kun i localStorage under nøkkelen `speaker-app-v1`. Endrer du formatet, må gamle data fortsatt lastes (konverter, ikke slett).
- Ellingsrud-farger: grønn `#1f6b34` og gul `#ffd200`.
- Innlesingen (`parse`) må tåle tekst kopiert med iOS Live Text fra bandyforbundet.no (nummer og navn på hver sin linje, «(C)» for kaptein, statistikktall, «Målvakt»- og «Støtteapparat»-seksjoner) og MinBandy-formatet «ETTERNAVN, Fornavn».
- Store knapper og felt (minst 44 px), 16 px skrift i input så iPhone ikke zoomer.

## Før hver commit
1. Kjør `node parse.test.js` – alle tester må passere.
2. Sjekk at JavaScript i `index.html` er gyldig (testen gjør dette også).
3. Legg til en testcase hvis du endrer `parse`.
4. Skriv en kort commit-melding på norsk som sier hva som er endret.
5. Push til `main`. Appen er ute etter ca. ett minutt.
