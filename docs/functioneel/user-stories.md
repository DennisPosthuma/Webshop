---
title: User Stories
---

# User Stories

Hoe stellen wij onze User Stories op? In dit bestand beschrijven we de verschillende onderdelen die nodig zijn om een goede User Story te formuleren. Daarnaast houden we bij elke User Story rekening met de techniekstack en zorgen we ervoor dat het werk in verticale slices wordt opgedeeld.

## Vertical Slices
Bij het opstellen van User Stories zorgen we dat elke story een volledige verticale slice beschrijft. Dit betekent dat alle lagen van de applicatie aan bod komen:

- Frontend (HTML/CSS + Web Components)
- Logica (TypeScript + OOP)
- API-laag (Express endpoints of externe API’s via Fetch)
- Database (MySQL)

Zo zorgen we ervoor dat iedere story leidt tot een zichtbaar en werkend eindresultaat voor de gebruiker.

## Taken
Elke User Story wordt opgesplitst in concrete taken. Per taak wordt benoemd welke techniek(en) van toepassing zijn. Voorbeeldtaken kunnen zijn:

- Ontwerpen van een Web Component in HTML/CSS
- Implementeren van logica met TypeScript
- Maken van een API-endpoint in Express
- Toevoegen of aanpassen van database-tabellen
- Schrijven van tests met Vitest

Taken worden zo klein mogelijk gemaakt, zonder de samenhang van de slice te verliezen.

## Acceptatiecriteria
Acceptatiecriteria zijn de voorwaarden waaraan een User Story moet voldoen om als "geslaagd" te worden beschouwd. Dit zijn concrete en testbare punten, zoals:

- De gebruiker kan een product toevoegen aan het winkelwagentje
- De prijs wordt correct weergegeven op alle pagina’s
- Alleen ingelogde gebruikers kunnen een review achterlaten

Deze criteria vormen de basis voor het testen van de functionaliteit.

## Definition of Done
Om consistentie te waarborgen, hanteren we een vaste Definition of Done voor elke User Story:

- De functionaliteit werkt end-to-end (van frontend tot database)
- Code is geschreven in TypeScript en voldoet aan SOLID-principes
- Web Components zijn herbruikbaar en gestyled met CSS
- De feature is getest (handmatig en/of met Vitest)
- De code is gereviewd door een teamlid
- De story is gedocumenteerd waar nodig (bv. in de technische documentatie)
- De story is geïntegreerd en zichtbaar in de demoomgeving
