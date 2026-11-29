# Avviksnotat: 18.11.2026

## Hva skjedde?

Loggrapporten viser 126 serverfeil (5xx) mellom kl. 14:00 og 15:00. Ved å undersøke app.log fant jeg at problemene oppstod etter utrulling av en ny versjon av API-et.

## Tidslinje

- 13:58: Ny versjon rulles ut
- 13:59: Antall databasetilkoblinger reduseres fra 20 til 5
- 14:03: Forespørsler begynner å feile
- 14:21: Driftteamet varsles
- 14:39: Tilbakerulling til tidligere versjon besluttes
- 14:46: Tidligere versjon og 20 databasetilkoblinger gjenopprettes
- 14:52: Feilraten er igjen under 5%
- 14:55: 1284 skanninger er behandlet på nytt, uten registrert tap

## Konsekvenser for brukerne

Brukerne kan ha opplevd treghet, feilmeldinger og problemer med registrering av skanninger. Antall berørte brukere er ukjent.

## Sannsynlig årsak

Jeg tror årsaken var reduksjonen i antall databasetilkoblinger. Dette førte til kø og forespørsler som ikke fikk svar innen tidsfristen.

## Forebyggende tiltak

- Teste nye versjoner med høyere belastning før utrulling
- Kontrollere endringer i konfigurasjonen
- Overvåke kapasiteten på databasetilkoblingene
- Vurdere tidligere varsling ved kapasitetproblemer

## Andre observasjoner

Mellom kl. 03:00 og 04:00 var det 185 klientfeil. App.log viser 183 mislykkede innloggingsforsøk fra samme IP-adresse på syv minutter. Dette kan være et forsøk på uautorisert tilgang og bør undersøkes nærmere.