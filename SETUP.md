# Online zetten: nog niet publiceren voordat SQL en authenticatie zijn gecontroleerd

1. Open Supabase SQL Editor en voer `setup.sql` uit. De SQL past de bestaande `renovation` tabel niet destructief aan en vult uitsluitend een nog lege dataset. Let op: alle bewerkingen gebeuren op een JSON-document; gelijktijdige updates kunnen elkaar overschrijven. Gebruik de app daarom niet tegelijk tijdens Excel-upload.
2. Controleer onder Authentication > URL Configuration: Site URL `https://peteVVT_dutchie.github.io/zolderverbouwing/` en voeg dezelfde URL toe aan Redirect URLs. De eerder verzonden uitnodigingen met localhost moeten opnieuw worden verzonden. Controleer eerst de ingestelde URL voordat je ze verstuurt.
3. Upload alleen `index.html`, `app.js`, `config.js` naar de ROOT van je GitHub-repository `zolderverbouwing`. Upload NIET het Excelbestand, `initial-data.json`, SQL of lokale SQLite database naar GitHub: het Excelbestand bevat privégegevens.
4. GitHub repository > Settings > Pages > Deploy from a branch > main / (root) > Save. Wacht op Pages-publicatie.
5. Controleer eerst met een niet-ingelogde browser dat geen data zichtbaar is. Controleer daarna met jullie twee accounts lezen, wijzigen, uitloggen en upload. Controleer een onbekend account: geen toegang.
6. Voor magic links moet de gratis Supabase e-mailservice de mails afleveren; er kunnen limieten gelden.

## Belangrijk
- Alleen de publiceerbare sleutel is opgenomen, nooit een secret key.
- `setup.sql` vult de startgegevens vanuit Excel in, zonder dat Excel zelf publiek wordt.
- Het vrije Supabase-project kan na inactiviteit gepauzeerd worden.
- Dit is een eerste online versie. Voor gegarandeerd conflictvrij samenwerken moeten updates via databasefuncties atomair gebeuren.
