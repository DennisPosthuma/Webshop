---
title: Endpoints
---

# API Endpoints

Hieronder vind je een overzicht van de API endpoints voor de game webshop. Elk endpoint bevat een beschrijving van wat het doet, welke entiteiten het ontvangt en teruggeeft, en welk HTTP-methodetype gebruikt wordt.

---

## Product Endpoints

### `GET /api/products`
- **Doel:** Haalt een lijst van beschikbare games op.
- **Geeft terug:** Array van `Product` objecten.
- **Ontvangt:** Optionele queryparameters: `category`, `platform`, `search`, `limit`, `offset`.
- **Type:** GET

---

### `GET /api/products/:id`
- **Doel:** Haalt details op van een specifieke game.
- **Geeft terug:** Eén `Product` object.
- **Ontvangt:** URL-parameter `id`.
- **Type:** GET

---

## User Endpoints

### `POST /api/users/register`
- **Doel:** Registreert een nieuwe gebruiker.
- **Geeft terug:** Bevestiging of nieuw `User` object.
- **Ontvangt:** JSON body met `firstName`, `lastName`, `email`, `password`.
- **Type:** POST

---

### `POST /api/users/login`
- **Doel:** Logt een gebruiker in.
- **Geeft terug:** JWT-token bij succesvolle login.
- **Ontvangt:** JSON body met `email`, `password`.
- **Type:** POST

---

## Cart Endpoints

### `GET /api/cart`
- **Doel:** Haalt de winkelwagen op van de ingelogde gebruiker.
- **Geeft terug:** Array van `CartItem` objecten.
- **Ontvangt:** Geen input, maar vereist authenticatie.
- **Type:** GET

---

### `POST /api/cart`
- **Doel:** Voegt een product toe aan de winkelwagen.
- **Geeft terug:** Bijgewerkte winkelwagen.
- **Ontvangt:** JSON body met `productId`, `quantity`.
- **Type:** POST

---

### `DELETE /api/cart/:productId`
- **Doel:** Verwijdert een product uit de winkelwagen.
- **Geeft terug:** Bijgewerkte winkelwagen.
- **Ontvangt:** URL-parameter `productId`.
- **Type:** DELETE

---

## Order Endpoints

### `POST /api/orders`
- **Doel:** Plaatst een nieuwe bestelling.
- **Geeft terug:** `Order` object met bestelgegevens.
- **Ontvangt:** JSON body met betalings- en verzendgegevens.
- **Type:** POST

---

### `GET /api/orders`
- **Doel:** Haalt de bestellingen op van de ingelogde gebruiker.
- **Geeft terug:** Array van `Order` objecten.
- **Ontvangt:** Geen input, maar vereist authenticatie.
- **Type:** GET

---
