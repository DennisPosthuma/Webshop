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
