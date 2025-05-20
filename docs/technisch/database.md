---
title: Database
---

# Database

In dit bestand laten wij de ERD en EERD zien, naast hoe we dit implementeren en hoe we dit hebben genormaliseerd.

---

## ERD

![ERD](assets/ERD_versie_1.png)

Mondelinge feedback op deze versie van onze ERD van Folkert:


* atributen van User, wat maakt het uniek?
* ERD kon eenvoudiger, met name "gameincart" kan weg, maar voor nu geen probleem en totaal een eigen optie.
* Bij een ERD nadenken of iets optioneel is of niet.
* Wat maakt de rating uniek? (komt allemaal bij de EERD)
* Als gebruiker uit het systeem gaat, wat gebeurt er met de reviews etc. NIET PER SE ERD maar wel iets om over na te denken.

![ERD Versie 2](./assets/ERD_versie_2.png)

ERD feedback Ronald:
* De naam van de tabel heet nu Game, maar kan ook Product heten, in case de po ook merchandise wilt verkopen.
* Order naar User, User heeft een 1 op veel, dus user en verplicht om een order te hebben, verbeter dat.
* Zelfde geldt voor reviews plaatsen, verbeter dat ook.
* Zelfde geldt voor reviews plaatsen, verbeter dat ook.
* Game moet een andere koppel type hebben.
* Kijken naar de cardinaliteiten van de ERD.
* User kan meerdere adressen hebben, maar welk adres komt op het factuur te staan?
* Koppel tabellen voor de volgende keer weglaten, is nu verwarrend. Maar voor nu geen problem.
* postcode moet in de tabel Address ook een identifier zijn, dus een tabel met een dubbele identifier.
* Review moet ook een dubbele identifier hebben, dus author en createdAt moeten alle twee identifiers zijn.

![ERD Versie 3](./assets/ERD_versie_3.png)

In de ERD zien we de basisstructuur van onze database:

* Elke **User** kan meerdere **Addresses** hebben.
* Een **User** kan meerdere **Reviews** schrijven en meerdere **Orders** plaatsen.
* **Games** kunnen meerdere **Reviews** en **Images** ontvangen.
* Een **Cart** koppelt een **User** aan één of meerdere **Games**.
* De tabel **OrderGame** verbindt **Orders** aan meerdere **Games**.

## EERD

![EERD](assets/EERD.png)

EERD Feedback Ronald:
* Alles is niet identifiable, waarom is dat? (stippen lijn)
* Ook hier kijken naar de address.
* Address tabel kan boven Order tabel, dus ze kunnen aan elkaar connected, vanwege address. 
* Waarom zijn sommige aanduidingen open? (open diamonds). Als het automatisch gebeurt, denk erover na waarom dat gebeurt.

![EERD Versie 2](./assets/EERD_versie_2.png)

De EERD toont de relaties tussen de entiteiten op een meer gedetailleerde manier:

* De kardinaliteit is duidelijk zichtbaar, bijvoorbeeld dat een **User** meerdere **Orders** kan plaatsen, maar een **Order** altijd bij één **User** hoort.
* Relaties zijn benoemd, zoals *"writes"*, *"receives"* en *"places"*.
* Het model laat zien dat **Games** meerdere **Images** en **Reviews** kunnen hebben.

## Implementeren van Database en Normalisatie

De database is geïmplementeerd met SQL waarbij gebruik is gemaakt van `PRIMARY KEY` en `FOREIGN KEY` constraints. Dit zorgt ervoor dat de relaties tussen de tabellen correct worden afgedwongen.

Voorbeeld van een tabeldefinitie:

```sql
CREATE TABLE User (
  id INT PRIMARY KEY,
  emailAddress VARCHAR(255),
  isVerified TINYINT,
  firstName VARCHAR(45),
  lastName VARCHAR(45),
  password VARCHAR(255),
  isAdmin TINYINT,
  dateOfBirth DATE
);
```

De relatie tussen **Address** en **User** is bijvoorbeeld als volgt geïmplementeerd:

```sql
CREATE TABLE Address (
  id INT PRIMARY KEY,
  houseNumber INT,
  country VARCHAR(45),
  city VARCHAR(45),
  userId INT,
  zipCode VARCHAR(10),
  FOREIGN KEY (userId) REFERENCES User(id)
);
```

### Normalisatie

De database is genormaliseerd tot de Derde Normale Vorm (3NF):

* **1NF (Eerste Normale Vorm)**:
  Alle kolommen bevatten enkelvoudige (atomaire) waarden, zoals `firstName` en `lastName`.

* **2NF (Tweede Normale Vorm)**:
  Alle attributen zijn volledig afhankelijk van de hele primaire sleutel. In de tabel **OrderGame** is bijvoorbeeld zowel `orderId` als `gameId` nodig voor de relatie.

* **3NF (Derde Normale Vorm)**:
  Er zijn geen transitieve afhankelijkheden. Adresgegevens zijn bijvoorbeeld in een aparte tabel opgeslagen, los van de gebruiker zelf. Hierdoor is de database schaalbaar en onderhoudbaar.

Door deze normalisatie is de database efficiënt, worden dubbele gegevens voorkomen en blijft het model overzichtelijk, ook als de applicatie groeit.



