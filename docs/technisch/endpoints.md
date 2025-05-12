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
