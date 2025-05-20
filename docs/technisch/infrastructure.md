---
title: Infrastructuur
---

# Infrastructuur

Leg vast welke derde partijen er nodig zijn en hoe deze toegepast zullen gaan worden in de applicatie.

## Third Party API's in de Webshop

We maken gebruik van de volgende Third Party API's in onze webshop:

### 1. **LucaStars Games API**
   - **Beschrijving**: Verwerkt een dataset van games (JSON of CSV).
   - **Gebruik**: Eén keer downloaden en verwerken in de eigen database.
   - **Afbeeldingen**: Gebruik de gegeven URL's voor productafbeeldingen.

### 2. **E-mail API**
   - **Beschrijving**: Verstuur e-mails via de HBO-ICT.Cloud.
   - **Gebruik**: Verzend e-mails voor bijvoorbeeld orderbevestigingen.

### 3. **Payment Service Provider (PSP)**
   - **Beschrijving**: Simuleert betalingen (bijv. iDeal, PayPal, etc.).
   - **Gebruik**: Verwerk bestellingen en betaalstatussen via een gesimuleerde PSP.
   - **Flow**: Betaling aanvragen, gebruiker doorsturen naar betaalpagina, status controleren.

### 4. **Zipcode API**
   - **Beschrijving**: Zet Land + Postcode + Huisnummer om in straatnaam.
   - **Gebruik**: Vereenvoudig het invullen van adressen in het bestelproces.

### 5. **Discount Code Service**
   - **Beschrijving**: Genereert en valideert kortingscodes.
   - **Gebruik**: Verwerk kortingscodes in het bestelproces.

### 6. **Product Price Service**
   - **Beschrijving**: Biedt prijsinformatie over producten.
   - **Gebruik**: Gebruik voor testdoeleinden, indien nodig pas de broncode aan.


