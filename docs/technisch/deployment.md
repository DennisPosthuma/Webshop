
# CI/CD-pipeline en Deployen op HBO-ICT.Cloud

## CI/CD via GitLab – HBO-ICT.Cloud

Ons project maakt gebruik van een CI/CD-pipeline (Continuous Integration/Continuous Delivery), die **alleen op de `main` branch** wordt uitgevoerd.

Wanneer een merge request wordt goedgekeurd en samengevoegd met `main`, zal GitLab automatisch een CI/CD-pipeline uitvoeren om de code te deployen naar de `live`-omgeving.

### Deel 1: Bouwen

- Het stappenplan is gedefinieerd in `.gitlab-ci.build.yml`.
- Dependencies worden geïnstalleerd met:

  ```bash
  npm install
  ```

- Eventuele TSDoc-documentatie wordt gegenereerd met:

  ```bash
  npx typedoc
  ```

- Backend (`src/api`) wordt gecompileerd en omgezet in een artifact in de `dist`-directory.
- Frontend (`src/web`) wordt gecompileerd en omgezet in een artifact in de `dist`-directory.
- Als er fouten optreden, stopt het proces met een error. Je kunt de log bekijken via GitLab (Build → Jobs).

### Deel 2: Deployen

- Het deploy-stappenplan is gedefinieerd in `.gitlab-ci.deploy-hic.yml`.
- Er wordt verbinding gemaakt met de **SFTP-server van HBO-ICT Cloud** via het `lftp`-protocol.
- Authenticatie vindt plaats via opgeslagen CI/CD-variabelen voor gebruikersnaam en wachtwoord.
- Artifacts worden overgezet naar de `live`-omgeving.
- De server wordt herstart via een HTTP-request naar:

  ```
  {URL naar Docker API}/{environment}/Restart
  ```

- De request wordt geautoriseerd met een **HBO-ICT Cloud API Key** in de header.

---

## Docker-deployment via Oege

**Oege** is een Linux-server van de HvA voor het hosten van Docker-applicaties.

---

### Stap 1: Account aanmaken

- Ga naar de Oege-pagina en maak een account aan.
- Gebruik je HvA-ID, het wachtwoord wordt via e-mail verzonden.

---

### Stap 2: SSH-verbinding opzetten

- Gebruik **PuTTY (Windows)** of **Terminal/OpenSSL (macOS/Linux)**.
- Verbind met:

  ```
  host: oege.ie.hva.nl
  port: 22
  ```

- Accepteer de sleutel en log in met je HvA-ID en het speciale wachtwoord (niet je standaard HvA-wachtwoord).

---

### Stap 3: Docker installeren

- Na inloggen verschijnt een welkomstbericht met instructies.
- Kopieer en plak deze commando's om Docker te installeren.

---

### Stap 4: Docker image deployen

1. Pull een image vanaf Docker Hub:

   ```bash
   docker pull <docker-hub-gebruiker>/<docker-image>
   ```

   Bijvoorbeeld:

   ```bash
   docker pull bbolierhva/discount-code
   docker pull bbolierhva/product-price
   ```

2. Start een container:

   ```bash
   docker run -d --name <container-naam> -p <Oege-poort>:<Docker-poort> <docker-hub-gebruiker>/<docker-image>
   ```

   Bijvoorbeeld:

   ```bash
   docker run -d --name myDiscountApp -p 8321:8080 bbolierhva/discount-code
   ```

3. Zorg dat je container blijft draaien nadat je uitlogt:

   ```bash
   loginctl enable-linger $(whoami)
   ```

---

### Stap 5: Test je applicatie

- Ga naar:

  ```
  http://oege.ie.hva.nl:<jouw-poort>/
  ```

  Bijvoorbeeld:

  ```
  http://oege.ie.hva.nl:8321/
  ```

- Gebruik **http** (zonder ‘s’) als HTTPS niet werkt. Krijg je een certificaatfout? Verwijder dan de 's' in `https`.

---

### Opmerking

- Oege wordt wekelijks herstart. Je moet je container daarna **handmatig opnieuw starten**.
- Voor productiegebruik is het aan te raden HTTPS te implementeren.
