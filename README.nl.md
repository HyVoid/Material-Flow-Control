[ 🌐 عربي ](README.ar.md) | [ 🇩🇪 Deutsch ](README.de.md) | [ 🇫🇷 Français ](README.fr.md) | [ 🇳🇱 Nederlands ](README.nl.md) | [ 🇪🇸 Español ](README.sp.md) | [ 🇬🇧 English ](README.md)

# Shop-Floor Materiaalstroombeheersysteem: Excel MRP-Sjabloon, Stuklijstexplosie (BOM), Kanban-Voorraadtracker & Lasproductieplanning
<img width="1920" height="790" alt="image" src="https://github.com/user-attachments/assets/a63af286-1115-4c2c-aa06-6d7e04aba1e4" />

**Een eenvoudig, kostenbewust Excel-sjabloon voor productievoorraad, stuklijstexplosie (multi-level BOM), Kanban-supermarktaanvulling en dagelijkse productieplanning voor mkb/kmo metaalbewerkings-, plaatwerk- en laswerkplaatsen — momenteel in Early Access (`$0+` / Pay What You Want; geplande volledige versie: `$59` eenmalig).**

[![License: Apache 2.0](https://img.shields.io/badge/License-Apache%202.0-blue.svg)](https://www.apache.org/licenses/LICENSE-2.0)
![Stage: Early Access — Gratis / PWYW ($0+)](https://img.shields.io/badge/Early%20Access-Gratis%20%2F%20PWYW%20(%240%2B)%20%7C%20Volledige%20versie%3A%20%2459-10B981)
![Platform: Gratis Webtool + Microsoft Excel (.xlsx)](https://img.shields.io/badge/Platform-Gratis%20Webtool%20%2B%20Excel%20(.xlsx)-217346)
![Compatibility: Excel 2021+ & Microsoft 365](https://img.shields.io/badge/Compatibiliteit-Excel%202021%2B%20%26%20M365%20Dynamische%20Arrays-2251FF)
![Category: MKB Productie-MRP & WIP-Tracker](https://img.shields.io/badge/Categorie-MKB%20Productie--MRP%20%26%20WIP--Tracker-0A66C2)

**Shop-Floor Material Flow Control System** is een kant-en-klaar **Excel MRP-sjabloon**, een **voorraadbeheer-spreadsheet voor de werkvloer** en een **gratis browsergebaseerde productieplanningscalculator**, speciaal gebouwd voor kleinere en middelgrote (mkb/kmo) metaalbedrijven, plaatwerkerijen en laswerkplaatsen. Plak je dagelijkse ploegplanning en laat de werkmap automatisch exacte **stuklijstbehoeften (BOM)**, **Kanban-aanvulsignalen**, **kitting-checklists voor transportkarren aan de lijn** en **automatische afboeking van onderhanden werk (WIP/OHW) en uitval (scrap)** berekenen.

Ontwikkeld voor drukke werkplaatseigenaren, teamleiders en beginnende planners die **eenvoudige, betaalbare grip op de werkvloer willen — zonder consultants in te huren, zonder ingewikkelde formules te bouwen en zonder te betalen voor logge ERP-/MES-abonnementen vol functies die je nooit gebruikt**.

> ### Snelle Toegang: Probeer Early Access Gratis (`$0+` / Pay What You Want) & help de volledige `$59`-versie vorm te geven
>
> * **Download de offline Excel-werkmap (`.xlsx`) — Early Access Gratis / Pay What You Want (`$0+`):** Momenteel in de vroege ontwikkelingsfase en continu in doorontwikkeling naar een complete, supervriendelijke Excel-tool voor het mkb (**geplande winkelprijs volledige versie: `$59` eenmalig**). Plak je eigen artikelnummers, draai herhaalbare ploegplanningen offline zonder macro's of abonnementen, en deel je feedback voor toekomstige updates.
>
>   👉 [**Claim Early Access voor het Excel MRP-, BOM-Explosie- & Productieplannings-sjabloon (`.xlsx`) — Gratis / PWYW (`$0+`)**](https://theseusworkshop.com/l/qnojv?utm_source=github&utm_medium=GitHub%20README)
>
> * **Probeer de gratis interactieve web-sandbox (Directe browserdemo):** Test de volledige workflow binnen enkele seconden online met vooraf ingevulde voorbeelddata van een laswerkplaats — zonder download of account.
>
>   👉 [**Start de Gratis Interactieve Webtool voor Shop-Floor MRP, BOM-Explosie & Kanban**](https://hyvoid.github.io/shop-floor-mrp-kanban-excel-system/)

---

## Stop met brandjes blussen op de werkvloer: Dagelijkse knelpunten automatisch opgelost

Zoek je een **Excel-sjabloon voor productievoorraad**, een **BOM-tekortencalculator** of een **WIP-tracking spreadsheet** die direct eenvoudig en betaalbaar werkt? Zo verandert deze werkmap dagelijkse chaos in heldere beslissingen in 60 seconden:

| Dagelijkse ergernis op de werkvloer | Ingebouwde Excel-controlemodule | Hoe dit kant-en-klare sjabloon het automatisch oplost |
| :--- | :--- | :--- |
| **Lassers vallen stil omdat één klein beugeltje ontbreekt** | **Multi-level BOM-explosie & MRP-calculator** | Vermenigvuldigt je geplande lasconstructies met elk onderdeel in je **stuklijst (BOM)**, zodat je ontbrekende onderdelen *vóór* ploegstart ontdekt. |
| **Onderdelen staan op papier "Op voorraad", maar niemand vindt ze** | **WIP-locatie- & Kanban-bakken voorraadtracker** | Splitst totale magazijnvoorraad uit naar echte fysieke locaties: voorbewerkingsbuffers, **Kanban-supermarktbakken**, geladen karren en actieve lasstations. |
| **Lasersnijders en kantbanken worden verstoord door spoedklussen** | **Automatische tekorten- & nabestelprioriteitenlijst** | Vergelijkt ploegbehoefte met actuele supermarktvoorraad en veiligheidsvoorraad en prioriteert automatisch (`Critical`, `Warning`, `Normal`) voor laser, kanten en CNC. |
| **Logistiek medewerkers rijden incomplete sets naar werkplekken** | **Line-side kitting-checklist & karvrijgave-poort** | Groepeert benodigde onderdelen per station, standaard verpakkingshoeveelheid (SPQ/SNP) en karcapaciteit — met een duidelijke status (`Ready`, `Partly Kitted`, `Blocked`) vóór vertrek. |
| **Niet-geregistreerde uitval (scrap) vervuilt stiekem de voorraad** | **Gepland vs. Werkelijk & automatische uitval-backflush** | Boekt aan het einde van de dienst zowel goedgekeurde samenstellingen als gemelde uitval direct af van de supermarktvoorraad, zodat Excel blijft kloppen met de fysieke bakken. |
| **Uren kwijt aan kapotte formules over losse tabbladen** | **Één-scherm productie- & knelpunten-dashboard** | Werkt ploegrealisatie, grootste onderdelentekorten, Kanban-risico's en kargereedheid automatisch bij zonder handmatig vernieuwen. |

### Bekijk de spreadsheet-structuur vóór het downloaden

Wil je eerst de indeling, tabbladen en opbouw bekijken voordat je het `.xlsx`-bestand downloadt?

👉 [**Bekijk de live voorbeeldweergave in Google Sheets**](https://docs.google.com/spreadsheets/d/1N-N2VQVZUTa1m0OsQ1CC3GZeBjZcTMWj/edit?usp=sharing&ouid=108770714531989318327&rtpof=true&sd=true)

> **Compatibiliteitsmelding:** Google Sheets kan soms `#NAME?`-meldingen tonen omdat bepaalde native dynamische array-functies van Microsoft 365 / Excel 2021+ anders werken in Google Sheets. Dit geldt uitsluitend voor de online preview. Download het `.xlsx`-bestand en open het in **Microsoft Excel (desktop)** voor volledige automatisering.

---

## Snelstart in 1 Minuut: Professionele productieplanning zonder technische opleiding

Je hebt geen opleiding technische bedrijfskunde of gevorderde Excel-kennis nodig om strakke Material Requirements Planning (MRP) te draaien. Volg deze 4 stappen eerst in de gratis web-sandbox en plak daarna je eigen werkplaatsgegevens in het Excel-bestand.

### Stap 1: Stel je basisregels voor diensten, veiligheidsvoorraad & Kanban in

Open het centrale instellingenblad (`01_SYS`) en vul je basisgegevens in: uren per dienst, diensten per dag, veiligheidsvoorraadbuffer, Kanban-drempel en uitvaltolerantie. Alle onderliggende **MRP-tekortenberekeningen** en **aanvulsignalen** passen zich automatisch aan.

### Stap 2: Plak je artikellijst, werkstations & stuklijst (BOM)

Plak je onderdelenlijst (artikelnummers, voorbewerkingsbron zoals Laser, Kanten of CNC-verspanen, standaard verpakkingsgrootte en Kanban-locatie) samen met je **las-samenstellingen (BOM)**. Standaard ingericht voor circa 500 losse onderdelen en 50 hoofdsamenstellingen.

### Stap 3: Vul de ploegplanning van vandaag in voor directe tekorten- & picklijsten

Kies productiedatum, dienst, lasstation, gewenste samenstelling en gepland aantal. De rekenmotor explodeert het plan direct naar exacte behoefte per onderdeel, verrekent dit met beschikbare **Kanban-supermarktvoorraad**, markeert knelpunten en maakt een geprioriteerde **kitting-checklist per kar**.

### Stap 4: Registreer werkelijke productie & uitval voor automatische bijwerking van morgen

Vul aan het eind van de dienst de geproduceerde goede stuks en eventuele uitval in. De werkmap boekt het materiaalverbruik automatisch af en zet de actuele beginvoorraad klaar voor de volgende dienst.

---

## Gebouwd voor MKB-waarde: Simpele Excel-controle zonder te betalen voor software-ballast

Het zelf bouwen van **multi-level BOM-explosies**, **netto-voorraadverrekening**, **karcapaciteitscontroles** en **uitval-backflushing** kost weken — en een zwaar ERP-pakket dwingt kleinere bedrijven om duizenden euro's per jaar te betalen voor ingewikkelde modules die niemand gebruikt.

Met deze werkmap **krijg je precies de werkvloercontrole die je nodig hebt in een vertrouwd Excel-bestand — zonder één formule te schrijven en zonder doorlopende abonnementen**:

1. **Geen formules doortrekken — Gewoon plakken & beslissen:** Vergeet het eindeloos doortrekken van `VERT.ZOEKEN`-formules waarbij één nieuwe rij alles breekt. Plak je artikelnummers, stuklijst en planning rechtstreeks in de invoertabellen en het hele dashboard rekent zichzelf door.
2. **Met overtuigende helderheid het ochtendoverleg in:** Zelfs als je voor het eerst productie plant, zie je in **minder dan 60 seconden** de exacte materiaalknelpunten van vandaag — zodat lassers, magazijn en voorbewerking duidelijke opdrachten krijgen in plaats van giswerk.
3. **100 % offline, macrovrij & IT-vriendelijk:** Volledig gebouwd met native **Excel 2021+ / Microsoft 365 dynamische arrays** en **nul VBA-macro's**. Je vertrouwelijke stuklijsten, klantnummers en volumes blijven lokaal op je eigen pc, zonder beveiligingsmeldingen of cloudverplichting.
4. **Waarom is deze Early Access Gratis / Pay What You Want (`$0+`)? (Geplande volledige versie: `$59`)**
   Deze werkmap bevindt zich momenteel in de **vroege ontwikkelingsfase** bij [**Theseus Workshop**](https://theseusworkshop.com?utm_source=github&utm_medium=GitHub%20README) en wordt **continu bijgewerkt** tot een compleet, uiterst gebruiksvriendelijk Excel-product (geplande reguliere prijs van de volledige versie: **`$59` eenmalig** — bewust geprijsd als betaalbaar mkb-alternatief zodat je nooit te veel betaalt voor logge ERP-software).
   We bieden Early Access aan op basis van **Gratis / Pay What You Want (`$0+`)** zodat echte werkplaatsmanagers en planners het **risicovrij kunnen testen, direct tijd besparen en ons kunnen vertellen wat we als volgende moeten verbeteren**. Download hem vandaag voor `$0` — of draag vrijwillig bij wat het je waard is om verdere ontwikkeling te steunen — en deel je suggesties.

👉 [**Download Early Access van de Shop-Floor MRP & Productieplanning Excel-Werkmap (`.xlsx`) — Gratis / Pay What You Want (`$0+`, geplande volledige versie: `$59`)**](https://theseusworkshop.com/l/qnojv?utm_source=github&utm_medium=GitHub%20README)

*(Liever eerst klikken in de browser? [**Probeer hier de gratis interactieve web-sandbox**](https://hyvoid.github.io/shop-floor-mrp-kanban-excel-system/))*

---

## Bedrijfslogica in Gewone Taal: 5 Verborgen Winstlekken die deze Werkmap Dichten

De meeste mkb-werkplaatsen verliezen geen marge door te weinig orders, maar door **vijf stille blinde vlekken** tussen voorbewerking en eindmontage:

### 1. De "95 % complete set"-valkuil (Waarom één ontbrekende beugel van `$2` een order van `$5.000` stillegt)

* **De realiteit:** Assemblage is alles-of-niets. Als een lasframe 15 onderdelen nodig heeft en er liggen 14 bij de cabine, is je echte gereedheid **0 %, geen 93 %**. Plannen op eindproductniveau zorgt er bijna altijd voor dat je een ontbrekende bus pas ontdekt als de lasser al is ingeklokt.
* **Hoe de werkmap het oplost (BOM-gedreven behoefte-explosie):** Vul het geplande aantal samenstellingen in en de engine rekent dit direct om naar elk vereist onderdeel, zodat tekorten zichtbaar zijn *vóór* je uren inplant.

### 2. De illusie van "Op voorraad op papier" (Dezelfde onderdelen dubbel beloven over diensten)

* **De realiteit:** Een standaard voorraadlijst toont alleen het totaal in het pand. Heb je `100 grondplaten`, heeft de ochtenddienst `60` nodig en de middagdienst `60`, dan zegt een simpel sheet voor beide diensten "genoeg" (`60 <= 100`) — tot de middagdienst halverwege vastloopt.
* **Hoe de werkmap het oplost (Netto beschikbare voorraad):** Het model trekt al gereserveerde voorraad voor eerdere diensten en geladen karren af van het fysieke saldo, zodat je altijd je **echte netto beschikbare voorraad** ziet.

### 3. Voorbewerkingsmachines gebruiken als pinautomaat (Verloren omstelcapaciteit)

* **De realiteit:** Lasersnijders, CNC-ponsmachines en kantbanken vereisen omsteltijd, gereedschapswissels en plaatnesting. Een lopende opstelling afbreken voor een spoedbatch van 10 beugels kost gemiddeld **15 % tot 30 % van de dagelijkse machinecapaciteit**.
* **Hoe de werkmap het oplost (Kanban-pullsignalen op drempelwaarde):** Het sjabloon vergelijkt komende vraag met je veiligheidsvoorraad en rangschikt urgentie (`Critical`, `Warning`, `Normal`) per machinegroep — uren voordat bakken leegraken.

### 4. Lascabines veranderen in volle opslagpaden (Verborgen zoektijd)

* **De realiteit:** Halfcomplete kits de vloer op rijden om "spullen in beweging te houden" verstopt je duurste werkplekken. Vaklassers verliezen al snel **30 tot 45 minuten per dienst** aan zoeken naar missende delen of verplaatsen van halve frames.
* **Hoe de werkmap het oplost (Kit-gereedheid & karcapaciteit):** Picklijsten zijn gekoppeld aan fysieke karren en dooslimieten. Karren blijven `Blocked` of `Partly Kitted` totdat alle onderdelen in volle verpakkingen klaarstaan.

### 5. Niet-geregistreerde uitval creëert stilletjes "spookvoorraad"

* **De realiteit:** Elke werkplaats heeft af en toe lasfouten of opstartuitval. Als een lasser 4 beugels weggooit en ongemerkt 4 nieuwe uit het Kanban-rek pakt, klopt je boekvoorraad niet meer. Binnen weken meldt Excel voorraad terwijl de bak leeg is.
* **Hoe de werkmap het oplost (Automatische uitval-backflush per dienst):** Door aan het einde van de dienst goede stuks én uitval in te vullen, trekt de werkmap het theoretische BOM-verbruik *plus* uitval automatisch af.

---

## Vergelijking: Handmatige Spreadsheets vs. Logge ERP vs. Dit MKB Excel MRP-Systeem

| Operationeel gebied | Handmatige spreadsheets | Zware Cloud ERP- / MES-abonnementen | Dit MKB Excel MRP-Systeem (Early Access) |
| :--- | :--- | :--- | :--- |
| **Opzet & onderhoud** | **Uren `VERT.ZOEKEN` repareren:** Nieuwe rijen breken koppelingen en vragen continu handmatig slepen. | **Maanden implementatie:** Dure consultants, starre training en complexe schermen waar het team tegenaan hikt. | **Onderhoudsvrij Plakken & Starten:** Native Microsoft 365 / Excel 2021+ dynamische arrays groeien automatisch mee. |
| **Tekortendetectie** | **Stilstand midden in de dienst:** Missende delen worden pas ontdekt tijdens het opspannen. | **Overvolle menu's:** Verstopt achter meerdere betaalde modules en trage webschermen. | **BOM-explosie vóór ploegstart:** Planningen exploderen direct naar onderdeelniveau voordat werk de vloer op gaat. |
| **Zicht op WIP (OHW)** | **Één-kolom blindheid:** Eén totaalgetal terwijl medewerkers door stellingen zoeken. | **Vereist scanners & add-ons:** Extra hardware en gebruikerslicenties puur voor baklocaties. | **Fysieke locatiezichtbaarheid:** Scheidt duidelijk **Kanban-supermarkt**, **geladen karren** en **lasstations**. |
| **Prioriteit voorbewerking** | **Roepen & spoedbriefjes:** Laser, kanten en CNC worden continu onderbroken door ad-hoc verzoeken. | **Starre planningsregels:** Lastig voor kleine werkplaatsen met snelle dagelijkse wisselingen. | **Automatische Pull-aanvulling:** Prioriteert lijsten (`Normal`, `Warning`, `Critical`) per voorbewerkingsbron. |
| **Uitval & voorraadnauwkeurigheid** | **Spookvoorraad:** Ongeregistreerde uitval veroorzaakt binnen dagen voorraadverschillen. | **Zware administratieve last:** Trage invoerschermen ontmoedigen meldingen vanaf de werkvloer. | **Backflush in 60 seconden:** Goede stuks en uitval werken het netto supermarktsaldo direct bij. |
| **Kosten, waarde & privacy** | **Hoge verborgen arbeidskosten:** 10+ uur/week prutsen en risico op late leveringen. | **Dure terugkerende ballast:** Duizenden euro's per jaar voor functies die mkb-werkplaatsen nooit gebruiken. | **Onverslaanbare MKB-waarde:** **Gratis / PWYW (`$0+`) in Early Access** (gepland **`$59` eenmalig** volledig) — 100 % offline, geen abonnement. |

---

## Voor wie dit sjabloon is gemaakt

### Praktische workflows per rol

* **Eigenaren van kleine fabrieken, werkplaatsmanagers & beginnende planners:** Vervang whiteboards en geheugenwerk door een simpel, betaalbaar **Excel-sjabloon voor voorraad en productieplanning** dat exact aangeeft wat vandaag gemaakt en gekit moet worden.
* **Productieplanners & werkvoorbereiders:** Gebruik een **dagelijkse ploegplanning in Excel** om lasrobots en handmatige MIG/TIG-cabines te balanceren met 100 % zekerheid op onderdelenvoorraad.
* **Materiaalplanners, voorraadbeheerders & inkopers:** Draai een lichtgewicht **Excel MRP- en BOM-explosiecalculator** om samenstellingsplannen in seconden om te zetten naar exacte onderdeelbehoefte.
* **Magazijnchefs, Lean-specialisten & interne logistiek (Milk-Run):** Standaardiseer **Kanban-baklocaties**, standaardverpakkingen (SNP) en **kitting-checklists per kar**.
* **Lasvoormannen & ploegleiders:** Controleer in 60 seconden de gereedheid per station bij ploegoverdracht en boek werkelijke productie plus uitval zonder formules aan te raken.
* **Operations-analisten & industrial engineers:** Zet een transparante, **macrovrije (`geen VBA`) Microsoft 365-werkmap** in als brug tussen starre wekelijkse ERP-exports en dagelijkse vloeruitvoering.

### Ideale productieomgevingen

Speciaal gebouwd voor **High-Mix, Low-Volume (HMLV) discrete productie** en mkb-metaalbedrijven:

* **Las- & metaalbewerkingsbedrijven** (MIG, TIG, puntlassen en robotlascellen)
* **Plaatwerkbedrijven** (lasersnijden, ponsen, CNC-kanten)
* **Subassemblage voor landbouw-, bouw- en zware machines**
* **Automotive Tier-2 / Tier-3 toeleveranciers** van stans-, frame- en constructiedelen
* **Fabrikanten van industriële behuizingen, rekken, aanhangers en staalconstructies**

### Bewuste reikwijdte

Om vanaf dag één snel, simpel, betaalbaar en vrij van software-ballast te blijven:

* **Wat het wel is:** Een kant-en-klare tactische werkvloer-werkmap in Microsoft Excel die ploegplanningen, BOM-berekening, Kanban-saldi, karkitting en uitval-backflush verbindt.
* **Wat het niet is:** Geen financiële boekhouding, geen volledig enterprise ERP-pakket (zoals SAP of NetSuite), geen PLC/AGV-robotbesturing en geen realtime SCADA-sensorplatform.

---

## Over Theseus Workshop & onze betaalbare MKB-beslistools

De meeste mkb-bedrijven betalen óf veel te veel voor ingewikkelde software vol ongebruikte functies, óf verliezen elke week uren aan kwetsbare spreadsheets.

[**Theseus Workshop**](https://theseusworkshop.com?utm_source=github&utm_medium=GitHub%20README) bouwt lichte, betaalbare Excel-beslistools volgens één heldere regel: **"Pure bruikbaarheid. Nul ballast."** Elke werkmap draait om dezelfde standaard:

> *"Koppel precies de operationele cijfers die ertoe doen, zodat elke ondernemer of planner zijn data kan plakken en binnen 60 seconden een zekere beslissing neemt over planning, kostprijs, offertes of bezetting — zonder te betalen voor logge enterprise-software."*

### Klaar voor Early Access of meer betaalbare MKB-tools?

* 🎁 [**Download Early Access van dit Shop-Floor MRP & Kanban Excel-Sjabloon (`.xlsx`) — Gratis / Pay What You Want (`$0+`, geplande volledige versie: `$59`)**](https://theseusworkshop.com/l/qnojv?utm_source=github&utm_medium=GitHub%20README)
* 🖥️ [**Test eerst de gratis interactieve browser-sandbox**](https://hyvoid.github.io/shop-floor-mrp-kanban-excel-system/)
* 💬 [**Deel Early-Tester feedback & functie-ideeën om updates vorm te geven**](https://github.com/HyVoid/business-decision-toolbox/discussions/categories/ideas)
* 🧰 [**Bekijk de volledige Theseus Workshop Store (theseusworkshop.com) — Eenvoudige, betaalbare Excel-toolkits voor productie, kostprijs, operatie & financiën**](https://theseusworkshop.com?utm_source=github&utm_medium=GitHub%20README)

---

## Technische Details

<details>
<summary>Voor technische beoordelaars, Excel-specialisten en productiepartners</summary>

<details>
<summary><strong>Architectuur van de werkmap</strong></summary>

De werkmap bestaat uit vier functionele modules en tien werkbladen met duidelijke scheiding tussen instellingen, stamdata, planning, rekenmotor, logistiek, terugkoppeling en monitoring.

| Module | Werkblad | Verantwoordelijkheid |
|---|---|---|
| Systeem & Stamdata | `01_SYS` | Centrale parameters, drempelwaarden, validatielijsten en gedeelde instellingen |
| Systeem & Stamdata | `02_MST_Part` | Onderdelen-stamdata, productiebron, supermarktlocatie, verpakking en voorraadparameters |
| Systeem & Stamdata | `03_MST_BOM` | Relaties tussen lassamenstellingen en onderdelen plus standaardverbruik |
| Systeem & Stamdata | `04_MST_Station` | Definitie van robot-/handstations en toegewezen karren |
| Planning & Engine | `05_PLN_Shift` | Ploegproductieplanning |
| Planning & Engine | `06_ENG_Demand` | BOM-explosie en materiaalbehoefte op onderdeelniveau |
| Uitvoering & Logistiek | `07_INV_Super` | Supermarktvoorraad, verbruik, tekorten en aanvulling |
| Uitvoering & Logistiek | `08_LOG_Trolley` | Karbelading, verzending, levering en kit-gereedheid |
| Terugkoppeling & Controle | `09_ACT_Report` | Werkelijke productie, uitval en rapportage |
| Terugkoppeling & Controle | `10_DSH_Board` | Realisatiegraad, stationgereedheid, tekortenrisico en logistieke monitoring |

<details>
<summary><strong>End-to-End Gegevensstroom</strong></summary>

```text
01_SYS: Parameters en Drempels
                  |
                  v
02_MST_Part ---- 03_MST_BOM ---- 04_MST_Station
                  |
                  v
           05_PLN_Shift
                  |
                  v
           06_ENG_Demand
             /          \
            v            v
     07_INV_Super   08_LOG_Trolley
            |            |
            v            v
   Voorbewerking    Lasstations
                         |
                         v
                  09_ACT_Report
                         |
                         v
               Voorraadherberekening
                         |
                         v
                  10_DSH_Board
```

</details>

</details>

<details>
<summary><strong>Kernprincipes van het ontwerp</strong></summary>

1. **Scheid invoer, berekening en uitvoer** zodat oorzaken van afwijkingen direct herleidbaar zijn.
2. **Gebruik Excel-tabellen (`ListObject`)** zoals `tbl_Part`, `tbl_BOM`, `tbl_ShiftPlan`, `tbl_Inventory` en `tbl_ProductionReport` voor automatisch meegroeiende verwijzingen.
3. **Gebruik Microsoft 365 dynamische arrays** (`FILTER`, `UNIQUE`, `SORT`, `XLOOKUP`) zonder handmatig kopiëren; houd overloopgebieden (`spill ranges`) vrij.
4. **Centraliseer parameters in `01_SYS!D4:D13`** in plaats van vaste getallen in losse formules.
5. **Toon expliciete uitzonderingen** bij onbekende onderdelen, ongeldige stuklijsten of tekorten — onderscheid een echte nul altijd van een onbetrouwbare waarde.

</details>

<details>
<summary><strong>Module 1 — Systeem & Stamdata (`01_SYS` t/m `04_MST_Station`)</strong></summary>

| Cel (`01_SYS`) | Parameter | Standaardwaarde | Doel |
|---|---|---:|---|
| `D4` | `CFG_CURR_SYM` | `¥` | Valutasymbool |
| `D5` | `CFG_QTY_UNIT` | `PCS` | Basiseenheid |
| `D6` | `CFG_SHIFTS_PER_DAY` | `2` | Aantal diensten per dag |
| `D7` | `CFG_SHIFT_HOURS` | `8.0` | Uren per dienst |
| `D8` | `CFG_SAFE_BUFFER_PCT` | `0.15` | Veiligheidsvoorraadbuffer |
| `D9` | `CFG_REPL_EMERG_DAYS` | `0.50` | Drempel spoedaanvulling |
| `D10` | `CFG_KIT_FULL_PCT` | `1.00` | Drempel volledige kit |
| `D11` | `CFG_KIT_WARN_PCT` | `0.80` | Waarschuwingsdrempel gedeeltelijke kit |
| `D12` | `CFG_TROLLEY_MAX_SNP` | `12` | Max. standaard dozen per kar |
| `D13` | `CFG_SCRAP_TOLERANCE` | `0.02` | Uitvaltolerantie |

**Veiligheidsvoorraad & BOM-validatie (standaard Engelse Excel-syntaxis):**

```excel
=IF(A4:A503="","",
   CEILING.MATH(H4:H503*(1+'01_SYS'!$D$8),G4:G503)
)
```

```excel
=IF(A4:A1500="","",
   IF(
      ISNUMBER(MATCH(C4:C1500,'02_MST_Part'!A4:A503,0)),
      IF(G4:G1500>0,"✅ Valid BOM","❌ Quantity Must Be Positive"),
      "❌ Part Not Registered"
   )
)
```

</details>

<details>
<summary><strong>Module 2 & 3 — Behoefte, Supermarkt & Karlogistiek (`05_PLN_Shift` t/m `08_LOG_Trolley`)</strong></summary>

Voor een geplande samenstellingshoeveelheid $Q_a$ en stuklijstverbruik $B_{a,p}$ is de brutobehoefte voor onderdeel $p$:

$$
D_p = \sum_a Q_a B_{a,p}
$$

**Voorraad- en tekortvergelijkingen (`07_INV_Super`):**

$$
\text{On-hand} = \text{Opening Stock} + \text{Receipts} + \text{Adjustments} - \text{Consumption}
$$

$$
\text{Net Available} = \text{On-hand} - \text{Reservations} + \text{Eligible Confirmed Inbound}
$$

Voor vereiste hoeveelheid $R$ en beschikbare voorraad $A$:

$$
\text{Shortage} = \max(0, R - A)
$$

**Aanbevolen aanvulling & kit-gereedheid:**

```excel
=LET(
   safeStock,XLOOKUP(A4,'02_MST_Part'!$A$4:$A$503,'02_MST_Part'!$I$4:$I$503,0),
   snp,XLOOKUP(A4,'02_MST_Part'!$A$4:$A$503,'02_MST_Part'!$G$4:$G$503,1),
   rawNeed,MAX(0,(J4+safeStock)-(I4+E4)),
   IF(rawNeed>0,CEILING.MATH(rawNeed,snp),0)
)
```

```excel
=LET(
   availStock,XLOOKUP(E4,'07_INV_Super'!$A$4:$A$503,'07_INV_Super'!$I$4:$I$503,0),
   kitRatio,IF(F4>0,availStock/F4,1),
   fullPct,'01_SYS'!$D$10,
   warnPct,'01_SYS'!$D$11,
   IF(kitRatio>=fullPct,"Ready",IF(kitRatio>=warnPct,"Partly","Blocked"))
)
```

Beoordeel in de praktijk altijd de volledige onderdelenlijst van het station en het totale aantal dozen op de kar voordat een kar wordt vrijgegeven.

</details>

<details>
<summary><strong>Module 4 — Rapportage, Dashboard, Voorbeeld & Probleemoplossing (`09_ACT_Report` & `10_DSH_Board`)</strong></summary>

Bij goedgekeurde productie $Q_g$ en geregistreerde uitval $Q_s$ is het theoretische verbruik van onderdeel $p$:

$$
C_p = (Q_g + Q_s) \times B_p
$$

**Rekenvoorbeeld:** Een dienst plant 20 lassamenstellingen met elk 4 stuks van `P-1001` en 2 stuks van `P-1002`.

| Gegeven | Onderdeel P-1001 | Onderdeel P-1002 |
|---|---:|---:|
| Geplande samenstellingen | 20 | 20 |
| BOM-verbruik per stuk | 4 | 2 |
| Brutobehoefte | 80 | 40 |
| Netto beschikbare voorraad | 70 | 50 |
| Initieel tekort | 10 | 0 |

Bij een `SNP` van 10 voor `P-1001` betekent dit minimaal 1 aanvulverpakking (plus veiligheidsvoorraad en andere stations). Worden daarna 18 goede stuks en 1 uitval gemeld, dan bedraagt het volledige verbruik $19 \times 4 = 76$ stuks van `P-1001` en $19 \times 2 = 38$ stuks van `P-1002`.

**Dagelijkse 5-stappencyclus:** (1) Ploegplan invoeren en valideren → (2) Tekorten signaleren naar Laser/Kanten/CNC → (3) Complete kits picken en karcapaciteit checken → (4) Goede stuks en uitval boeken → (5) Dashboard beoordelen en fysieke verschillen gedocumenteerd corrigeren.

**Compatibiliteit & tips:** Ontworpen voor **Microsoft 365** of **Excel 2021+** (~500 onderdelen / ~50 samenstellingen standaard, schaalbaar tot 2.000 onderdelen / 500 samenstellingen). Zie je `#SPILL!`? Maak de blokkerende cellen onder de formule leeg en verwijder nooit de hoofdformule. Pas parameters alleen aan in `01_SYS`.

</details>

</details>

---

## Meer Betaalbare MKB-Beslistools van Theseus Workshop

Heeft deze Early Access-werkmap je tijd bespaard op de werkvloer? Ontdek onze bredere bibliotheek van eenvoudige, kant-en-klare Excel-beslistools — of [**bezoek de volledige Theseus Workshop Store**](https://theseusworkshop.com?utm_source=github&utm_medium=GitHub%20README):

### Productie, Voorraad & Supply Chain

* [**manufacturing-capacity-planning-template**](https://github.com/HyVoid/manufacturing-capacity-planning-template) — *Wordt arbeidscapaciteit efficiënt benut of heb je een andere bezetting en planning nodig?* Vertaalt productieplannen en arbeidsdata naar bezettingsgraad en personeelsbeslissingen.
* [**landed-cost-calculator-excel**](https://github.com/HyVoid/landed-cost-calculator-excel) — *Waarom wijkt de landed cost per SKU af van vrachtfacturen en waar lekt marge weg?* Vergelijkt en auditeert vracht-, invoer- en kostprijsallocaties.
* [**warehouse-billing-excel-template**](https://github.com/HyVoid/warehouse-billing-excel-template) — *Kloppen je magazijnfacturen en zijn ze herleidbaar?* Zet opslag-, handling- en transportdata om in transparante klantfacturen.
* [**cin7-excel-reporting-template**](https://github.com/HyVoid/cin7-excel-reporting-template) — *Wat zeggen je Cin7-cijfers écht over je bedrijfsprestaties?* Vertaalt Cin7-exports naar direct bruikbare stuurinformatie.

### Calculatie, Offertes & Projectcashflow

* [**commercial-hvac-plumbing-bid-estimator**](https://github.com/HyVoid/commercial-hvac-plumbing-bid-estimator) — *Wat is een onderbouwde, verdedigbare offerteprijs voor een commercieel installatieproject?* Begroot en bewaakt projectkosten van opname tot definitieve offerte.
* [**Schedule-Driven-Construction-Cash-Curve-Workbook**](https://github.com/HyVoid/Schedule-Driven-Construction-Cash-Curve-Workbook) — *Hoe ontwikkelen cashflow en geplande voortgang van je bouwproject zich over de tijd?* Zet planningen en begrotingsposten om in automatische S-curves.
* [**project-time-tracking-excel-template**](https://github.com/HyVoid/project-time-tracking-excel-template) — *Welke lopende projecten lopen uit in tijd, kosten of marge?* Analyseert urenallocatie en winstgevendheid over het hele portfolio.

### Personeel, Roosters & Teamprestaties

* [**workforce-planning-payroll-excel-dashboard**](https://github.com/HyVoid/workforce-planning-payroll-excel-dashboard) — *Welke afdelingen verbruiken hun jaarcapaciteit te snel voordat overwerk ontspoort?* Bundelt loonkosten, contracturen, overwerkratio's en bezetting.
* [**crew-scheduling-excel-template**](https://github.com/HyVoid/crew-scheduling-excel-template) — *Kan je huidige ploeg schuivende en overlappende projecten aan?* Voorspelt ploegbehoefte en bezettingsgaten over 12 maanden.
* [**employee-performance-dashboard-excel**](https://github.com/HyVoid/employee-performance-dashboard-excel) — *Welke projecten of medewerkers hebben tijdig bijsturing nodig?* Verbindt jaarplanning, voortgang en gewogen beoordelingen in één workflow.

### Horeca, Vastgoed & Gespecialiseerde Operaties

* [**Caf-audit-tool-for-efficient-reviews**](https://github.com/HyVoid/Caf-audit-tool-for-efficient-reviews) — *Welk operationeel knelpunt kost een café de meeste omzet?* Zet audits om in gewogen scores, verliesschatting en prioritaire acties.
* [**Restaurant-Menu-Configuration-Modifier-Pricing-Toolkit**](https://github.com/HyVoid/Restaurant-Menu-Configuration-Modifier-Pricing-Toolkit) — *Eten verborgen prijsfouten bij extra's en portiegroottes je menumarge op?* Centraliseert menukaarten, toeslagregels en kassa-klare data.
* [**rental-property-management-excel-template**](https://github.com/HyVoid/rental-property-management-excel-template) — *Welke verhuureenheden verliezen omzet door onopgemerkte leegstand?* Vertaalt boekingen naar live bezetting en wisseltaken.
* [**hoa-budget-accounting-spreadsheet**](https://github.com/HyVoid/hoa-budget-accounting-spreadsheet) — *Worden VvE-middelen correct besteed en binnen budget gehouden?* Categoriseert transacties en maakt heldere begrotingsrapportages.
* [**homeowner-management-excel-template**](https://github.com/HyVoid/homeowner-management-excel-template) — *Wat zijn je werkelijke totale woonlasten inclusief verborgen kosten?* Integreert hypotheek, energie, onderhoud en investeringen.
* [**wedding-planner**](https://github.com/HyVoid/wedding-planner) — *Welke trouwtaken, leveranciers en budgetposten moeten worden gecoördineerd?* Beheert planning, checklists en budget van begin tot eind.

---

## Early Access Feedback, Vragen & Productupdates

Omdat deze werkmap zich in de **vroege ontwikkelingsfase** bevindt en actief wordt uitgebreid richting onze volledige **`$59` mkb-versie**, is jouw praktijkervaring op de werkvloer goud waard. Of je nu een formulevraag hebt, een regel wilt aanpassen of een functie wilt aanvragen die jouw team tijd bespaart — we horen graag van je:

* **Vragen & hulp bij gebruik:** [Open een discussie](https://github.com/HyVoid/business-decision-toolbox/discussions/categories/questions)
* **Early-tester feedback & ideeën:** [Deel een idee voor toekomstige updates](https://github.com/HyVoid/business-decision-toolbox/discussions/categories/ideas)
* **Productupdates & roadmap:** [Volg productupdates](https://github.com/HyVoid/business-decision-toolbox/discussions/categories/product-updates)
* **Technische bugs:** Gebruik het formulier **Report a bug** onder *Issues* in deze repository en vermeld versie, werkblad, verwacht vs. werkelijk resultaat en reproduceerbare stappen.

Deel nooit echte productieorders, klant-artikelnummers, leveranciersvoorwaarden, fabrieksindelingen of vertrouwelijke stuklijsten. Gebruik uitsluitend fictieve artikelcodes en een klein synthetisch voorbeeld.

## Privacy & Gegevensverwerking

Gebruik uitsluitend synthetische of volledig geanonimiseerde voorbeelden bij het melden van problemen. Publiceer nooit echte werkmappen, klant-, leveranciers-, personeels-, productie-, loon- of transactiegegevens, inloggegevens of screenshots met gevoelige bedrijfsinformatie in openbare GitHub-issues of discussies.

Leid voor browsertools geen opslag- of verzendgedrag af uit alleen de gebruikersinterface. Test bij twijfel uitsluitend met fictieve voorbeelddata.

## Licentie

Dit project valt onder de **Apache License 2.0**. Raadpleeg het bestand `LICENSE` in deze repository voor de volledige voorwaarden.
