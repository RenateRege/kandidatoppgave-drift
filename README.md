# Loggrapport – Kandidatoppgave drift

## Om løsningen

Dette er et enkelt Node.js-skript som leser og analyserer en access-logg.

Rapporten viser:

- Totalt antall gyldige forespørsler.
- Antall uleselige logglinjer.
- Antall 4xx- og 5xx-feil per time.
- De 10 mest brukte endepunktene.
- Perioder med unormalt mange feil.

## Kjøring med Node.js

Loggfilen plasseres i mappen `logs`.

Kjør følgende kommando fra prosjektmappen:

    node report.js

Det er også mulig å angi filstien direkte:

    node report.js ./logs/access.log

## Kjøring med Docker

Bygg Docker-imaget:

    docker build -t loggrapport .

Kjør rapporten:

    docker run --rm -v "$(pwd)/logs:/logs" loggrapport /logs/access.log

## Valg og begrensninger

- Jeg valgte JavaScript og Node.js fordi jeg har erfaring med dette fra tidligere utdanning.
- Skriptet bruker innebygde funksjoner i Node.js og trenger derfor ingen eksterne pakker.
- Regex brukes til å hente ut relevante verdier fra logglinjene.
- Linjer som ikke inneholder de nødvendige verdiene, telles som uleselige og hoppes over.
- Numeriske ID-er i URL-er erstattes med `:id`, slik at like endepunkter grupperes sammen.
- Query-parametere fjernes fra URL-ene.
- Unormale perioder identifiseres ved 50 eller flere 4xx-feil eller 10 eller flere 5xx-feil per time. Grenseverdiene er valgt basert på den vedlagte loggen.
- Skriptet er laget for å analysere ett døgn om gangen og leser hele loggfilen inn i minnet.

## Testing

Skriptet er testet lokalt med Node.js. Docker-kjøring er foreløpig ikke verifisert på grunn av kompatibilitetsproblemer med min macOS-versjon.