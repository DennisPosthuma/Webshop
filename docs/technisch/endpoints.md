---
title: Endpoints
---

# API Endpoints

Denk na over welke endpoints er zijn en noteer deze. Beantwoord ook de volgende vragen voor iedere endpoint:

- Wat doet het endpoint? Iets opslaan? Iets berekenen?
- Wat voor entiteit(en) geeft het endpoint terug?
- Wat voor entiteiten ontvangt het endpoint? Is het een GET, POST, anders? Welke parameters zijn er?

## Cart Endpoints

### `POST /api/putincart`
- **Doel:** Voegt een product toe aan de winkelwagen van de ingelogde gebruiker.
- **Geeft terug:** Bijgewerkte winkelwagen.
- **Ontvangt:** JSON body met `gameId` en `userId`.
- **Type:** POST

### `DELETE /api/deletefromcart`
- **Doel:** Verwijderd een product uit de winkelwagen van de ingelogde gebruiker.
- **Geeft terug:** Bijgewerkte winkelwagen.
- **Ontvangt:** JSON body met `gameId` en `userId`.
- **Type:** DELETE

### `GET /api/loadcart`
- **Doel:** Haalt de winkelwagen op van de ingelogde gebruiker.
- **Geeft terug:** Array van `CartItem` objecten.
- **Ontvangt:** Geen input, maar vereist verificatie.
- **Type:** GET

### `GET /api/relatedgames`
- **Doel:** Haalt aanbevelingen op voor andere producten die de gebruiker nog kan toevoegen aan winkelwagen.
- **Geeft terug:** Array van de image en price van 2 game objecten.
- **Ontvangt:** Geen input, maar vereist verificatie.
- **Type:** GET

# API Endpoints

## 1. **POST** `/api/register`

* **Wat doet het endpoint?**
  Registreert een nieuwe gebruiker en slaat de gebruikersgegevens op in de database.

* **Wat voor entiteit(en) geeft het endpoint terug?**
  Een bevestiging van succesvolle registratie of een foutmelding.

* **Wat voor entiteiten ontvangt het endpoint?**
  Ontvangt gebruikersgegevens zoals e-mailadres, voornaam, achternaam, wachtwoord en geboortedatum.

  * Type: `POST`
  * Parameters:

    * `email` (string) — verplicht
    * `firstName` (string) — verplicht
    * `lastName` (string) — verplicht
    * `password` (string) — verplicht
    * `dob` (date) — verplicht (geboortedatum)

---

## 2. **POST** `/api/login`

* **Wat doet het endpoint?**
  Controleert de inloggegevens en logt de gebruiker in.

* **Wat voor entiteit(en) geeft het endpoint terug?**
  Een authenticatie-token of sessiegegevens, of een foutmelding bij mislukte login.

* **Wat voor entiteiten ontvangt het endpoint?**
  Ontvangt inloggegevens zoals e-mailadres en wachtwoord.

  * Type: `POST`
  * Parameters:

    * `email` (string) — verplicht
    * `password` (string) — verplicht

---

## **GET** `/api/import`

* **Wat doet het endpoint?**
  > Roept een externe API aan (`https://lucastars.hbo-ict.cloud/api/games/json`) om een lijst van games op te halen en importeert deze gegevens in de lokale database.
  > Het import-proces wordt alleen uitgevoerd wanneer de `game`-tabel nog leeg is.
  > Is de tabel niet leeg, dan retourneert het endpoint direct een foutmelding met status 400.

* **Wat voor entiteit(en) geeft het endpoint terug?**
  > Een eenvoudig JSON-object met een berichtstring.
  > • Bij succes: `{ "message": "Game imported successfully" }` (HTTP 200)
  > • Wanneer de tabel niet leeg is: `{ "message": "Game table is not empty" }` (HTTP 400)
  > • Bij onverwachte fouten: `{ "message": "Error importing game :<foutmelding>" }` (HTTP 500)

* **Wat voor entiteiten ontvangt het endpoint?**
  > Geen. Het endpoint accepteert geen request-body en gebruikt alleen de interne databaseverbinding.

* Type: `GET`
* Parameters:
    * _Geen parameters_ – aanroep is altijd `/api/import`

---

## **GET** `/api/game/:id`

* **Wat doet het endpoint?**
  > Haalt één game op aan de hand van het ID in de URL-parameter.
  > 1. Valideert of `:id` een getal is.
  > 2. Vraagt de game-gegevens op uit de database (`_gameService.getGame`).
  > 3. Vraagt de actuele prijs op via een externe/prijzendienst (`_productPriceService.getProductPrice`).
  > 4. Voegt de prijs toe aan het game-object en stuurt dit terug.
  > 5. Geeft duidelijke foutmeldingen bij een ongeldig ID, niet-gevonden game of interne fout.

* **Wat voor entiteit(en) geeft het endpoint terug?**
  > JSON-object met altijd een `success`-veld.
  > • Succes (HTTP 200):
  >   ```json
  >   {
  >     "success": true,
  >     "data": { /* Game-object met o.a. id, title, description, …, price */ }
  >   }
  >   ```
  > • Ongeldig ID (HTTP 400): `{ "success": false, "message": "Invalid game ID" }`
  > • Niet gevonden (HTTP 404): `{ "success": false, "message": "No game found" }`
  > • Interne fout (HTTP 500): `{ "success": false, "message": "Internal server error" }`

* **Wat voor entiteiten ontvangt het endpoint?**
  > Geen request-body; alleen een path-parameter.

* Type: `GET`
* Parameters:
    * `id` (number / integer, path-parameter) — verplicht

---

## **GET** `/api/games`

* **Wat doet het endpoint?**
  > 1. Haalt alle games op uit de database via `_gameService.getGames()`.
  > 2. Haalt de bijbehorende prijzen op via `_productPriceService.getProductPrices()`.
  > 3. Maakt een map (`priceMap`) van `productId → price` en vult voor elke game het prijsveld aan.
  > 4. Retourneert de complete lijst met verrijkte game-objecten.
  > 5. Geeft duidelijke foutmeldingen wanneer er geen games zijn of er iets misgaat op de server.

* **Wat voor entiteit(en) geeft het endpoint terug?**
  > JSON-object met altijd een `success`-veld.
  > • Succes (HTTP 200):
  >   ```json
  >   {
  >     "success": true,
  >     "data": [
  >       {
  >         "id": 1,
  >         "title": "Example Game",
  >         "description": "...",
  >         "price": 19.99,
  >         "...": "overige velden"
  >       },
  >       …
  >     ]
  >   }
  >   ```
  > • Geen games gevonden (HTTP 404): `{ "success": false, "message": "No games found" }`
  > • Interne fout (HTTP 500): `{ "success": false, "message": "Internal server error" }`

* **Wat voor entiteiten ontvangt het endpoint?**
  > Geen request-body of URL-parameters; de aanroep is puur een list-fetch.

* Type: `GET`
* Parameters:
    * _Geen parameters_ – aanroep is altijd `/api/games`

## **GET** `/api/detail/:id`

* **Wat doet het endpoint?**
  > Haalt één game op aan de hand van het ID in de URL-parameter.
  > 1. Valideert of `:id` een getal is.
  > 2. Vraagt de game-gegevens op uit de database (`_gameService.getGame`).
  > 3. vraagt de reviews op uit de database (`_gameService.getReview`).
  > 4. vraagt de images op uit de database (`_gameService.getImages`)
  > 5. Vraagt de actuele prijs op via een externe/prijzendienst (`_productPriceService.getProductPrice`).
  > 6. Voegt de prijs toe aan het game-object en stuurt dit terug.
  > 7. Geeft duidelijke foutmeldingen bij een ongeldig ID, niet-gevonden game of interne fout.

* **Wat voor entiteit(en) geeft het endpoint terug?**
  > JSON-object met altijd een `success`-veld.
  > • Succes (HTTP 200):
  >   ```json
  > {
  >
  >  "success": true,
  >"game": {
  > "id": 1,
  >  "title": "....",
  >  "description": "....",
  >  "url": "https://",
  > "creator": "....",
  >  "cover": "https://",
  > "price": 29.99
  >},
  >"images": [
  > {
  >    "url": "https:"
  > },
  >  {
  >   "url": "https:"
  >  },
  >],
  >"reviews": null
  >  }

  >   ```
  > • Interne fout (HTTP 500): `{ "success": false, "message": "Internal server error" }`

* **Wat voor entiteiten ontvangt het endpoint?**
  > Geen request-body of URL-parameters; de aanroep is puur een list-fetch.

* Type: `GET`
* Parameters:
   * `id` (number / integer, path-parameter) — verplicht
