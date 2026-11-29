[ 🌐 عربي ](README.ar.md) | [ 🇩🇪 Deutsch ](README.de.md) | [ 🇫🇷 Français ](README.fr.md) | [ 🇳🇱 Nederlands ](README.nl.md) | [ 🇪🇸 Español ](README.sp.md) | [ 🇬🇧 English ](README.md)

# Shop-Floor-Materialflusssteuerung: Excel-MRP-Vorlage, Stücklistenauflösung (BOM), Kanban-Bestandsplaner & Schweiß-Produktionsplanung
<img width="1920" height="790" alt="image" src="https://github.com/user-attachments/assets/a63af286-1115-4c2c-aa06-6d7e04aba1e4" />

**Eine einfache, kosteneffiziente Excel-Vorlage für Fertigungsbestände, mehrstufige Stücklistenauflösung (BOM-Explosion), Kanban-Supermarkt-Nachschubsteuerung und tägliche Schichtplanung für KMU-Metallbau-, Blechbearbeitungs- und Schweißbetriebe – aktuell im Early Access (`$0+` / Pay What You Want; geplanter regulärer Preis der Vollversion: `$59` einmalig).**

[![License: Apache 2.0](https://img.shields.io/badge/License-Apache%202.0-blue.svg)](https://www.apache.org/licenses/LICENSE-2.0)
![Stage: Early Access — Kostenlos / PWYW ($0+)](https://img.shields.io/badge/Early%20Access-Kostenlos%20%2F%20PWYW%20(%240%2B)%20%7C%20Vollversion%20geplant%3A%20%2459-10B981)
![Platform: Kostenloses Web-Tool + Microsoft Excel (.xlsx)](https://img.shields.io/badge/Plattform-Kostenloses%20Web--Tool%20%2B%20Excel%20(.xlsx)-217346)
![Compatibility: Excel 2021+ & Microsoft 365](https://img.shields.io/badge/Kompatibilit%C3%A4t-Excel%202021%2B%20%26%20M365%20Dynamische%20Arrays-2251FF)
![Category: KMU Fertigungs-MRP & WIP-Tracking](https://img.shields.io/badge/Kategorie-KMU%20Fertigungs--MRP%20%26%20WIP--Tracker-0A66C2)

Das **Shop-Floor Material Flow Control System** ist eine sofort einsatzbereite **Excel-MRP-Vorlage**, eine **Tabelle zur Fertigungsbestandssteuerung** und ein **kostenloser browserbasierter Produktionsplanungs-Rechner**, speziell entwickelt für mittelständische Lohnfertiger (KMU), Blechbearbeiter und Schweißereien. Fügen Sie Ihren täglichen Schichtplan ein – die Arbeitsmappe berechnet automatisch den exakten **Teilebedarf aus der Stückliste (BOM)**, **Kanban-Nachschubwarnungen**, **Kommissionier-Checklisten für Materialwagen (Kitting)** sowie die **Rückbuchung von Umlaufbeständen (WIP) und Ausschuss**.

Entwickelt für Inhaber, Fertigungsleiter, Meister und Einsteiger in der Arbeitsvorbereitung, die **einfache und preiswerte Kontrolle auf dem Shopfloor wünschen – ohne teure Berater, ohne komplizierte Formeln und ohne für überladene ERP-/MES-Softwarefunktionen zu zahlen, die Ihr Betrieb nie braucht**.

> ### Schnellzugriff: Early Access kostenlos testen (`$0+` / Pay What You Want) & die `$59`-Vollversion mitgestalten
>
> * **Offline-Excel-Arbeitsmappe (`.xlsx`) herunterladen – Early Access Kostenlos / Pay What You Want (`$0+`):** Das Tool befindet sich in der frühen Entwicklungsphase und wird kontinuierlich zu einer vollständigen, besonders einfach bedienbaren KMU-Excel-Lösung weiterentwickelt (**geplanter regulärer Preis: `$59` einmalig**). Fügen Sie Ihre eigenen Teilenummern ein, planen Sie Schichten reproduzierbar offline ohne Makros oder Abos und geben Sie uns Feedback für kommende Updates.
>
>   👉 [**Early Access der Excel-Vorlage für Shopfloor-MRP, Stücklistenauflösung & Produktionsplanung (`.xlsx`) sichern – Kostenlos / PWYW (`$0+`)**](https://theseusworkshop.com/l/qnojv?utm_source=github&utm_medium=GitHub%20README)
>
> * **Kostenlose interaktive Web-Sandbox testen (Sofort-Demo im Browser):** Testen Sie den gesamten Ablauf in Sekunden direkt online mit vorbereiteten Beispieldaten einer Schweißerei – ohne Download und ohne Registrierung.
>
>   👉 [**Kostenloses interaktives Web-Tool für Shopfloor-MRP, BOM-Explosion & Kanban starten**](https://hyvoid.github.io/shop-floor-mrp-kanban-excel-system/)

---

## Schluss mit Feuerlöschen in der Fertigung: Typische Praxisprobleme automatisch gelöst

Wenn Sie nach einer **Excel-Vorlage für Fertigungsbestände**, einem **BOM-Fehlteilrechner** oder einer **WIP-Bestandsliste (Work-in-Process)** suchen, die sofort einfach und kostengünstig funktioniert, verwandelt diese Arbeitsmappe das tägliche Chaos in klare Entscheidungen in 60 Sekunden:

| Typisches Problem im Werkstattalltag | Integriertes Excel-Steuerungsmodul | Wie diese sofort einsatzbereite Vorlage es automatisch löst |
| :--- | :--- | :--- |
| **Schweißer stehen still, weil ein einzelner kleiner Halter fehlt** | **Mehrstufige Stücklistenauflösung & MRP-Rechner** | Multipliziert Ihre geplanten Schweißbaugruppen mit jeder Unterkomponente der **Stückliste (BOM)**, sodass Fehlteile *vor* Schichtbeginn auffallen. |
| **Teile sind laut Liste „auf Lager“, aber niemand findet sie in der Halle** | **WIP-Standort- & Kanban-Behälter-Tracker** | Trennt den Gesamtbestand sauber nach realen physischen Orten: Vorfertigungspuffer, **Kanban-Supermarkt-Regale**, beladene Transportwagen und aktive Schweißstationen. |
| **Laserschneidanlagen & Abkantpressen werden ständig durch Eilaufträge gestört** | **Automatische Fehlteil- & Nachschub-Prioritätenliste** | Vergleicht den Schichtbedarf mit dem aktuellen Supermarktbestand und Sicherheitsbeständen und priorisiert Nachfertigungen (`Critical`, `Warning`, `Normal`) nach Vorfertigung (Laser, Biegen, Zerspanung). |
| **Logistiker fahren unvollständige Teilesätze an die Arbeitsplätze** | **Kitting-Checkliste & Freigabe-Gate für Materialwagen** | Gruppiert benötigte Teile nach Station, Standardverpackungsmenge (SPQ/SNP) und Wagenkapazität – jeder Wagen erhält vor Abfahrt den klaren Status `Ready`, `Partly Kitted` oder `Blocked`. |
| **Nicht erfasster Schweißausschuss verfälscht schleichend den Bestand** | **Soll-Ist-Rückmeldung & automatische Ausschuss-Rückbuchung** | Zieht am Schichtende sowohl Gutteile als auch gemeldeten Ausschuss automatisch vom laufenden Supermarktbestand ab – Ihre Zahlen bleiben synchron zu den echten Behältern. |
| **Stundenlange Fehlersuche in zerschossenen Excel-Tabellen** | **Ein-Bildschirm-Produktions- & Engpass-Dashboard** | Aktualisiert Zielerreichungsgrad, größte Fehlteil-Engpässe, Kanban-Risiken und Wagenbereitschaft automatisch auf einer übersichtlichen Führungsansicht. |

### Tabellenstruktur vor dem Download ansehen

Möchten Sie Layout, Tabellenblätter und Aufbau vor dem Herunterladen der `.xlsx`-Datei prüfen?

👉 [**Live-Vorschau der Arbeitsmappe in Google Sheets ansehen**](https://docs.google.com/spreadsheets/d/1N-N2VQVZUTa1m0OsQ1CC3GZeBjZcTMWj/edit?usp=sharing&ouid=108770714531989318327&rtpof=true&sd=true)

> **Kompatibilitätshinweis:** In der Google-Sheets-Vorschau können vereinzelt `#NAME?`-Meldungen erscheinen, da bestimmte native dynamische Array-Funktionen aus Microsoft 365 / Excel 2021+ in Google Sheets anders verarbeitet werden. Dies betrifft ausschließlich die Online-Vorschau. Bitte laden Sie die `.xlsx`-Datei herunter und öffnen Sie sie in **Microsoft Excel (Desktop)** für die vollständige automatische Funktion.

---

## 1-Minuten-Schnellstart: Professionelle Produktionsplanung ohne Ingenieurstudium

Sie benötigen weder ein Studium des Wirtschaftsingenieurwesens noch fortgeschrittene Excel-Kenntnisse für eine saubere Materialbedarfsplanung (MRP). Folgen Sie diesem 4-Schritte-Ablauf erst in der kostenlosen Web-Sandbox und übertragen Sie anschließend Ihre eigenen Betriebsdaten in die Excel-Datei.

### Schritt 1: Grundregeln für Schichten, Sicherheitsbestand & Kanban festlegen

Öffnen Sie das zentrale Konfigurationsblatt (`01_SYS`) und tragen Sie Ihre Basiswerte ein: Schichtstunden, Schichten pro Tag, Sicherheitsbestandspuffer, Kanban-Auslöseschwelle und Ausschusstoleranz. Alle nachgelagerten **MRP-Fehlteilberechnungen** und **Nachschubwarnungen** passen sich automatisch an.

### Schritt 2: Teileliste, Arbeitsstationen & Stückliste (BOM) einfügen

Fügen Sie Ihren Teilekatalog (Teilenummern, Vorfertigungsquelle wie Laser, Abkanten oder CNC-Bearbeitung, Standard-Packungsgröße und Kanban-Lagerort) sowie Ihre **Schweißbaugruppen-Stücklisten** ein. Die Vorlage ist standardmäßig auf ca. 500 Einzelteile und ca. 50 Baugruppen ausgelegt.

### Schritt 3: Heutigen Schichtplan eingeben für sofortige Fehlteil- & Picklisten

Wählen Sie Produktionsdatum, Schicht, Schweißstation, Baugruppe und Planmenge. Die eingebaute Rechenlogik löst den Plan sofort in Einzelteilbedarfe auf, gleicht diese mit dem verfügbaren **Kanban-Supermarktbestand** ab, markiert Engpässe und erstellt eine priorisierte **Kommissionierliste für Transportwagen**.

### Schritt 4: Ist-Fertigungsmenge & Ausschuss melden – Bestand aktualisiert sich selbst

Erfassen Sie am Schichtende die gefertigten Gut-Baugruppen und eventuellen Ausschuss. Die Arbeitsmappe bucht den Materialverbrauch automatisch zurück und aktualisiert den Anfangsbestand für die nächste Schicht.

---

## Gemacht für KMU-Preis-Leistung: Einfache Excel-Steuerung ohne teuren Software-Ballast

Eine mehrstufige **Stücklistenauflösung**, **Bestandsreservierung**, **Wagenkapazitätsprüfung** und **Ausschuss-Rückbuchung** selbst zu programmieren kostet Wochen – und klassische ERP-Software zwingt kleine und mittlere Betriebe zu tausenden Euro Jahreskosten für komplexe Module, die im Alltag niemand nutzt.

Mit dieser Arbeitsmappe **erhalten Sie genau die Shopfloor-Steuerung, die Sie wirklich brauchen, in einer vertrauten Excel-Datei – ohne eine einzige Formel selbst schreiben oder laufende Software-Abos bezahlen zu müssen**:

1. **Kein Formeln-Herunterziehen – einfach einfügen & entscheiden:** Vergessen Sie das endlose Kopieren von `SVERWEIS`-Formeln und das Bangen vor kaputten Bezügen. Fügen Sie Teilenummern, Stücklisten und Schichtpläne direkt in die Eingabetabellen ein – das gesamte Dashboard rechnet selbstständig neu.
2. **Mit voller Souveränität in die Morgenbesprechung:** Selbst wenn Sie zum ersten Mal die Produktionsplanung übernehmen, erkennen Sie in **unter 60 Sekunden** die entscheidenden Materialengpässe des Tages – und geben Schweißern, Logistikern und Vorfertigern klare Ansagen statt Schätzungen.
3. **100 % offline, makroleer & IT-freundlich:** Entwickelt ausschließlich mit nativen **Excel 2021+ / Microsoft 365 dynamischen Arrays** und **komplett ohne VBA-Makros**. Ihre vertraulichen Stücklisten, Kundenartikel und Produktionszahlen bleiben lokal auf Ihrem Rechner – ohne Sicherheitswarnungen und ohne Cloud-Zwang.
4. **Warum ist dieser Early Access kostenlos / Pay What You Want (`$0+`)? (Geplante Vollversion: `$59`)**
   Diese Arbeitsmappe befindet sich bei [**Theseus Workshop**](https://theseusworkshop.com?utm_source=github&utm_medium=GitHub%20README) in der **frühen Entwicklungsphase** und wird **laufend weiterentwickelt**, um zu einer rundum ausgereiften, einfach bedienbaren Excel-Lösung zu wachsen (geplanter regulärer Preis der Vollversion: **`$59` einmalig** – als bezahlbare, praxisnahe KMU-Alternative zu überladenen ERP-Suiten).
   Wir stellen den Early Access als **Kostenlos / Pay What You Want (`$0+`)** bereit, damit echte Betriebsleiter und Planer das Tool **risikofrei im Alltag testen, sofort profitieren und uns direkt rückmelden können, welche Verbesserungen als Nächstes am meisten helfen**. Holen Sie sich das Tool heute für `$0` – oder unterstützen Sie die Weiterentwicklung mit einem selbst gewählten Betrag – und teilen Sie Ihre Ideen mit uns.

👉 [**Early Access der Excel-Arbeitsmappe für Shopfloor-MRP & Produktionsplanung (`.xlsx`) herunterladen – Kostenlos / Pay What You Want (`$0+`, geplante Vollversion: `$59`)**](https://theseusworkshop.com/l/qnojv?utm_source=github&utm_medium=GitHub%20README)

*(Erst online ausprobieren? [**Hier die kostenlose interaktive Browser-Sandbox starten**](https://hyvoid.github.io/shop-floor-mrp-kanban-excel-system/))*

---

## Klartext-Betriebswirtschaft: 5 versteckte Gewinnkiller, die diese Vorlage stoppt

Die meisten kleinen und mittleren Fertigungsbetriebe verlieren ihre Marge nicht wegen fehlender Aufträge, sondern wegen **fünf unsichtbarer blinder Flecken** zwischen Vorfertigung und Endmontage. Hier ist die einfache betriebswirtschaftliche Logik dahinter:

### 1. Die „95 %-komplett“-Falle (Warum ein fehlender `$2`-Winkel einen `$5.000`-Auftrag blockiert)

* **Die Realität:** In der Montage gilt „alles oder nichts“. Wenn ein Schweißrahmen 15 Teile benötigt und 14 davon am Arbeitsplatz liegen, beträgt Ihre echte Fertigungsbereitschaft **0 %, nicht 93 %**. Wer Schichten nur nach Endprodukt-Aufträgen plant, entdeckt die fehlende Buchse fast immer erst, wenn der Schweißer bereits eingestempelt hat.
* **Wie die Vorlage das löst (BOM-getriebene Bedarfsauflösung):** Sobald Sie eine Planmenge für eine Baugruppe eintragen, zerlegt die Engine diese automatisch in sämtliche benötigten Einzelteile und meldet Fehlteile, *bevor* Arbeitszeit verplant wird.

### 2. Die „Auf-dem-Papier-verfügbar“-Illusion (Doppelverplanung über mehrere Schichten)

* **Die Realität:** Einfache Bestandslisten zeigen nur die Gesamtmenge im Gebäude. Wenn `100 Grundplatten` im Lager liegen, die Frühschicht `60` braucht und die Spätschicht ebenfalls `60`, meldet eine simple Tabelle für beide Aufträge „grün“ (`60 <= 100`) – bis die Spätschicht mitten im Auftrag leerläuft.
* **Wie die Vorlage das löst (Netto-Verfügbarkeitsrechnung):** Das Modell zieht bereits reservierte oder auf Wagen kommissionierte Mengen vom physischen Bestand ab und zeigt den **echten freien Nettobestand**, damit Teile niemals doppelt verplant werden.

### 3. Vorfertigungsmaschinen als „Sofort-Automat“ behandeln (Verlorene Rüstkapazität)

* **Die Realität:** Laserschneider, CNC-Stanzmaschinen und Abkantpressen benötigen Rüstzeit, Werkzeugwechsel und Blechschachtelung. Wenn ein Meister mitten in der Schicht einen leeren Behälter entdeckt und sofort 10 Eil-Winkel fordert, vernichtet das Unterbrechen laufender Rüstungen branchenweit **15 % bis 30 % der täglichen Maschinenkapazität**.
* **Wie die Vorlage das löst (Schwellenwert-basierte Kanban-Zugsignale):** Die Tabelle gleicht den kommenden Schichtbedarf mit Ihren Sicherheitsbeständen ab und stuft Nachfertigungen nach Dringlichkeit (`Critical`, `Warning`, `Normal`) und Vorfertigungsmaschine ein – Stunden bevor die Behälter leer laufen.

### 4. Schweißkabinen als vollgepackte Zwischenlager (Versteckte Suchzeiten)

* **Die Realität:** Wenn Logistiker unvollständige Teilesätze in die Halle schieben, nur um „Material zu bewegen“, verstopfen wertvolle Schweißzellen. Qualifizierte Schweißer verbringen oft **30 bis 45 Minuten pro Schicht** mit dem Suchen nach fehlenden Teilen oder dem Umräumen halber Rahmen.
* **Wie die Vorlage das löst (Vollständigkeits-Gate & Wagenkapazitätsprüfung):** Kommissionierlisten sind direkt mit Materialwagen und Behältergrenzen verknüpft. Wagen bleiben auf `Blocked` oder `Partly Kitted`, bis alle Teile in voller Packungsmenge verfügbar sind.

### 5. Ungebuchter Ausschuss erzeugt stillschweigend „Phantombestände“

* **Die Realität:** In jedem Betrieb entstehen gelegentlich Schweißfehler oder Anfahrausschuss. Wenn ein Mitarbeiter 4 Winkel verwirft und sich still 4 Ersatzteile aus dem Kanban-Regal nimmt, weicht Ihr Buchbestand um 4 Stück ab. Nach wenigen Wochen meldet der PC noch Bestand, während der Behälter längst leer ist.
* **Wie die Vorlage das löst (Automatische Schicht-Rückbuchung inkl. Ausschuss):** Durch das Eintragen von Gutmenge und Ausschuss am Schichtende zieht die Mappe den theoretischen BOM-Verbrauch *plus* Ausschuss automatisch ab – Ihre digitalen Bestände bleiben an der Realität verankert.

---

## Vergleich: Handgestrickte Tabellen vs. Überladene ERP-Systeme vs. Dieses KMU-Excel-MRP-System

| Bereich | Ad-hoc-Excel-Tabellen | Schwere Cloud-ERP- / MES-Abos | Dieses KMU-Excel-MRP-System (Early Access) |
| :--- | :--- | :--- | :--- |
| **Einrichtung & Pflege** | **Stundenlanges `SVERWEIS`-Reparieren:** Neue Zeilen zerschießen Bezüge und verlangen ständiges manuelles Nachziehen. | **Monatelange Einführung:** Teure Berater, starre Schulungen und komplexe Masken, die im Team auf Ablehnung stoßen. | **Wartungsfrei Einfügen & Loslegen:** Native Microsoft-365-/Excel-2021+-Array-Formeln wachsen automatisch mit. |
| **Fehlteilerkennung** | **Stillstand mitten in der Schicht:** Fehlende Einzelteile fallen erst beim Einspannen in der Vorrichtung auf. | **Überladene Menüs:** Tief versteckt in mehreren kostenpflichtigen Modulen und trägen Webmasken. | **BOM-Explosion vor Schichtbeginn:** Schichtpläne werden sofort in Einzelteilbedarfe zerlegt, bevor Arbeit startet. |
| **WIP-Transparenz** | **Ein-Spalten-Blindflug:** Bestand steht als Gesamtsumme da, während Mitarbeiter durch Gänge suchen. | **Scanner-/Add-on-Zwang:** Zusätzliche Hardware- und Nutzerlizenzen nur für einfache Behälterverfolgung. | **Mehrstufige Standort-Sicht:** Trennt Bestände klar nach **Kanban-Supermarkt**, **Transportwagen** und **Schweißstation**. |
| **Steuerung der Vorfertigung** | **Zurufe & Eilzettel:** Laser-, Biege- und CNC-Teams werden permanent durch hektische Sonderwünsche unterbrochen. | **Starre Planungsregeln:** Für kleine Betriebe bei kurzfristigen täglichen Schichtänderungen zu unflexibel. | **Automatische Pull-Signale:** Priorisiert Nachschublisten (`Normal`, `Warning`, `Critical`) sauber nach Fertigungsquelle. |
| **Ausschuss & Bestandsgenauigkeit** | **Phantombestände:** Ungebuchter Ausschuss lässt Buch- und Ist-Bestand in Tagen auseinanderdriften. | **Hoher Buchungsaufwand:** Umständliche Buchungsdialoge führen dazu, dass Werker keine Daten pflegen. | **60-Sekunden-Schichtrückbuchung:** Gutteile und Ausschuss aktualisieren den freien Nettobestand direkt. |
| **Kosten, Nutzen & Datenschutz** | **Hohe versteckte Arbeitskosten:** 10+ Stunden/Woche Tabellenpflege und Risiko verspäteter Lieferungen. | **Teurer Abo-Ballast:** Tausende Euro jährlich für Funktionen, die kleine Werkstätten nie benötigen. | **Starkes KMU-Preis-Leistungs-Verhältnis:** **Kostenlos / PWYW (`$0+`) im Early Access** (Vollversion geplant **`$59` einmalig**) – 100 % offline, kein Abo. |

---

## Für wen diese Vorlage gemacht ist

### Praxis-Workflows nach Rolle

* **Inhaber kleiner Betriebe, Lohnfertiger & Planungs-Einsteiger:** Ersetzen Sie Whiteboards, Zettelwirtschaft und Bauchgefühl durch eine einfache, preiswerte **Excel-Vorlage für Fertigungsbestand und Produktionssteuerung**, die Ihnen klar sagt, was heute gefertigt und kommissioniert werden muss.
* **Produktionsplaner, Arbeitsvorbereiter & Disponenten:** Nutzen Sie eine **tägliche Schichtplanungs-Vorlage**, um Roboter-Schweißzellen und manuelle WIG-/MIG-Plätze auszulasten und vor Auftragsfreigabe 100 % Teileverfügbarkeit sicherzustellen.
* **Materialplaner, Bestandsverantwortliche & Einkäufer:** Verwenden Sie einen schlanken **Excel-MRP- und Stücklistenauflösungs-Rechner**, um Baugruppenpläne in Sekunden in Einzelteilbedarfe und Nachschubprioritäten umzurechnen.
* **Lagerleiter, Lean-Verantwortliche & Routenzug-Teams:** Standardisieren Sie **Kanban-Lagerorte**, Verpackungsgrößen (SNP) und **Kommissionier-Checklisten**, damit nur vollständige Sätze an die Linie gelangen.
* **Schweißmeister & Schichtführer:** Prüfen Sie die Stationsbereitschaft bei der Schichtübergabe in 60 Sekunden und erfassen Sie Ausbringung plus Ausschuss, ohne eine einzige Formel anzufassen.
* **Betriebsanalysten & Industrial Engineers:** Nutzen Sie eine transparente, **makrofreie (`kein VBA`) Microsoft-365-Arbeitsmappe**, die die Lücke zwischen starren wöchentlichen ERP-Exporten und flexibler täglicher Hallensteuerung schließt.

### Ideale Fertigungsumgebungen

Speziell konzipiert für **High-Mix, Low-Volume (HMLV) Einzel- und Kleinserienfertigung** sowie mittelständische Metallbetriebe:

* **Schweißereien & Metallbau-Lohnfertiger** (MIG-, WIG-, Punkt- und Roboterschweißzellen)
* **Blechbearbeitungsbetriebe** (Laserschneiden, Stanzen, CNC-Abkanten)
* **Baugruppenfertiger für Maschinen-, Agrar- und Baumaschinenbau**
* **Automobil-Zulieferer (Tier-2 / Tier-3)** für Stanz-, Rahmen- und Strukturteile
* **Hersteller von Gehäusen, Gestellen, Anhängern und Stahlbau-Komponenten**

### Bewusste Systemgrenzen

Um ab dem ersten Tag schnell, einfach, kostengünstig und frei von Software-Ballast zu bleiben, ist diese Arbeitsmappe bewusst fokussiert:

* **Was sie ist:** Eine sofort einsetzbare operative Shopfloor-Arbeitsmappe in Microsoft Excel, die Schichtpläne, BOM-Bedarfsrechnung, Kanban-Bestände, Wagen-Kitting und Ausschuss-Rückbuchung verbindet.
* **Was sie nicht ist:** Keine Finanzbuchhaltung, kein volles Konzern-ERP (wie SAP oder NetSuite), keine SPS-/FTF-Robotersteuerung und keine Live-Maschinendaten-SCADA-Plattform.

---

## Über Theseus Workshop & unsere preiswerten KMU-Entscheidungstools

Die meisten kleinen und mittleren Betriebe zahlen entweder viel Geld für überkomplexe Software voller ungenutzter Funktionen – oder verlieren jede Woche Stunden mit fehleranfälligen Eigenbau-Tabellen.

[**Theseus Workshop**](https://theseusworkshop.com?utm_source=github&utm_medium=GitHub%20README) entwickelt schlanke, kosteneffiziente Excel-Entscheidungswerkzeuge nach einem klaren Prinzip: **„Reiner Nutzen. Null Ballast.“** Jede Arbeitsmappe folgt einem einzigen Maßstab:

> *„Genau die operativen Zahlen miteinander verbinden, die jetzt zählen – damit KMU-Inhaber und Praktiker ihre Daten einfügen und in unter 60 Sekunden eine sichere Planungs-, Kalkulations-, Preis- oder Personalentscheidung treffen können, ohne für Enterprise-Software-Ballast zu zahlen.“*

### Bereit für den Early Access oder weitere KMU-Entscheidungstools?

* 🎁 [**Early Access dieser Excel-Vorlage für Shopfloor-MRP & Kanban (`.xlsx`) herunterladen – Kostenlos / Pay What You Want (`$0+`, geplante Vollversion: `$59`)**](https://theseusworkshop.com/l/qnojv?utm_source=github&utm_medium=GitHub%20README)
* 🖥️ [**Zuerst die kostenlose interaktive Browser-Sandbox testen**](https://hyvoid.github.io/shop-floor-mrp-kanban-excel-system/)
* 💬 [**Early-Tester-Feedback & Funktionswünsche für kommende Updates einreichen**](https://github.com/HyVoid/business-decision-toolbox/discussions/categories/ideas)
* 🧰 [**Gesamten Theseus Workshop Store besuchen (theseusworkshop.com) – Einfache, preiswerte Excel-Toolkits für Fertigung, Kalkulation, Betrieb & Finanzen**](https://theseusworkshop.com?utm_source=github&utm_medium=GitHub%20README)

---

## Technische Details

<details>
<summary>Für technische Prüfer, Excel-Praktiker und Fertigungspartner</summary>

<details>
<summary><strong>Architektur der Arbeitsmappe</strong></summary>

Die Arbeitsmappe umfasst vier Funktionsmodule und zehn Tabellenblätter. Jedes Blatt hat eine klar abgegrenzte Aufgabe und trennt Konfiguration, Stammdaten, Planung, Rechenkern, Logistikausführung, Rückmeldung und Monitoring.

| Modul | Tabellenblatt | Verantwortung |
|---|---|---|
| System & Stammdaten | `01_SYS` | Zentrale Betriebsparameter, Schwellenwerte, Auswahllisten und globale Einstellungen |
| System & Stammdaten | `02_MST_Part` | Einzelteil-Stammdaten, Fertigungsquelle, Supermarkt-Lagerort, Verpackung und Bestandsparameter |
| System & Stammdaten | `03_MST_BOM` | Zuordnung von Schweißbaugruppen zu Einzelteilen und Standard-Verbrauchsmengen |
| System & Stammdaten | `04_MST_Station` | Definition von Roboter-/Handarbeitsplätzen und zugeordneten Materialwagen |
| Planung & Engine | `05_PLN_Shift` | Produktionsplan auf Schichtebene |
| Planung & Engine | `06_ENG_Demand` | Stücklistenauflösung (BOM-Explosion) und Materialbedarf auf Teileebene |
| Ausführung & Logistik | `07_INV_Super` | Supermarkt-Bestand, Verbrauch, Fehlmengen und Nachschubsteuerung |
| Ausführung & Logistik | `08_LOG_Trolley` | Wagenbeladung, Versand, Anlieferung und Vollständigkeitsprüfung (Kit Readiness) |
| Rückmeldung & Kontrolle | `09_ACT_Report` | Ist-Ausbringung, Ausschuss und Produktionsrückmeldung |
| Rückmeldung & Kontrolle | `10_DSH_Board` | Planerfüllung, Stationsbereitschaft, Fehlteilrisiken und Logistik-Monitoring |

<details>
<summary><strong>End-to-End-Datenfluss</strong></summary>

```text
01_SYS: Parameter und Schwellenwerte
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
     Vorfertigung   Schweißstationen
                         |
                         v
                  09_ACT_Report
                         |
                         v
                  Bestandsneuberechnung
                         |
                         v
                  10_DSH_Board
```

Das Diagramm zeigt den vorgesehenen Steuerungsfluss. Der tatsächliche Bestandsabgleich hängt von den implementierten Formeln, den gepflegten Bewegungsbuchungen der Bediener und der Validierung der Quelldaten ab.

</details>

</details>

<details>
<summary><strong>Zentrale Konstruktionsprinzipien</strong></summary>

<details>
<summary><strong>1. Eingaben, Berechnungen und Ausgaben trennen</strong></summary>

Stammdaten und operative Eingaben werden in dedizierten Blättern gepflegt. Rechenblätter leiten Materialbedarfe und Steuerungszustände ab. Monitoring-Blätter verdichten das operative Gesamtbild.

Diese Trennung erleichtert die Ursachenanalyse, ob eine Abweichung aus Quelldaten, einer Berechnung oder dem physischen Hallenprozess stammt.

</details>

<details>
<summary><strong>2. Excel-Tabellen für wachsende Datensätze nutzen</strong></summary>

Operative Bewegungslisten sollten als intelligente Excel-Tabellen (`ListObject`) mit stabilen Namen wie `tbl_Part`, `tbl_BOM`, `tbl_ShiftPlan`, `tbl_Inventory` und `tbl_ProductionReport` aufgebaut sein.

Strukturierte Verweise werden für zeilenweise Aggregationen bevorzugt, da sie automatisch mit der Tabelle mitwachsen. Die genannten Namen sind empfohlene Konventionen der Spezifikation.

</details>

<details>
<summary><strong>3. Dynamische Arrays für generierte Listen einsetzen</strong></summary>

Microsoft-365-Funktionen wie `FILTER`, `UNIQUE`, `SORT` und `XLOOKUP` erzeugen und transformieren Listen, ohne dass Formeln manuell über jede Zeile kopiert werden müssen.

Dynamische Array-Formeln müssen so platziert werden, dass ihr Überlaufbereich (Spill Range) frei bleibt. Skalare Aggregationen wie `SUMIFS` und `COUNTIFS` sollten nach Möglichkeit strukturierte Verweise verwenden.

</details>

<details>
<summary><strong>4. Betriebsparameter zentralisieren</strong></summary>

Schwellenwerte, Puffer und Geschäftsregeln gehören in die Konfigurationsschicht und nicht als undokumentierte Konstanten verstreut in einzelne Formeln.

Das Design ordnet zentrale Parameter dem Bereich `01_SYS!D4:D13` zu. Formeln sollten konsistent auf diese Zellen verweisen, und Parameteränderungen sollten gegen die betroffenen Berechnungen geprüft werden.

</details>

<details>
<summary><strong>5. Explizite Ausnahmen statt stiller Annahmen</strong></summary>

Fehlende Teilestammsätze, ungültige BOM-Beziehungen, unvollständige Lagerorte und nicht verfügbares Material müssen erkennbare Fehler- oder Warnzustände erzeugen.

Ein fehlender oder ungültiger Datensatz darf niemals stillschweigend als bestätigte Verfügbarkeit interpretiert werden. Ein operativer Status muss zwischen einer echten Null und einem nicht verlässlich berechenbaren Wert unterscheiden.

</details>

</details>

<details>
<summary><strong>Modul 1 — System & Stammdaten</strong></summary>

<details>
<summary><strong>Blatt `01_SYS` — Parameter und Schwellenwerte</strong></summary>

Dieses Blatt definiert die gemeinsame Konfiguration für alle nachgelagerten Berechnungen.

| Zelle | Parameter | Standardwert in Spezifikation | Operativer Zweck |
|---|---|---:|---|
| `D4` | `CFG_CURR_SYM` | `¥` | Währungssymbol für die Anzeige |
| `D5` | `CFG_QTY_UNIT` | `PCS` | Basis-Mengeneinheit |
| `D6` | `CFG_SHIFTS_PER_DAY` | `2` | Anzahl geplanter Schichten pro Tag |
| `D7` | `CFG_SHIFT_HOURS` | `8.0` | Standardstunden pro Schicht |
| `D8` | `CFG_SAFE_BUFFER_PCT` | `0.15` | Allgemeiner Sicherheitsbestandspuffer |
| `D9` | `CFG_REPL_EMERG_DAYS` | `0.50` | Schwelle für Notfall-Nachschub |
| `D10` | `CFG_KIT_FULL_PCT` | `1.00` | Schwellenwert für vollständige Kit-Bereitschaft |
| `D11` | `CFG_KIT_WARN_PCT` | `0.80` | Warnschwelle für Teilbereitschaft |
| `D12` | `CFG_TROLLEY_MAX_SNP` | `12` | Maximale Standard-Verpackungsbehälter pro Wagen |
| `D13` | `CFG_SCRAP_TOLERANCE` | `0.02` | Ausschussquoten-Toleranz |

Dies sind Referenz-Standardwerte aus der Spezifikation und keine universellen Fertigungsnormen. Vor dem produktiven Einsatz sollten sie an reale Verpackungsgrößen, Verbräuche, Wiederbeschaffungszeiten und Werkstattprozesse angepasst werden.

Die vorgesehenen Validierungslisten umfassen:

- Fertigungsquellen: Laser, Bending (Abkanten) und Machining (Zerspanung).
- Stationstypen: Robot und Manual.
- Nachschubstatus: Normal, Replenish und Urgent.
- Wagenstatus: Loading, In-Transit und Delivered.

**Beispielhafte dynamische Array-Formel — Parameter-Anzeigelabels (englische Excel-Funktionssyntax)**

```excel
=C4:C13 & " : " & D4:D13 & " (" & E4:E13 & ")"
```

Tragen Sie die Formel in `F4` in einem Microsoft-365-kompatiblen Blatt mit freiem Überlaufbereich ein.

**Implementierungshinweis:** Beispiel-Validierungsformeln mit Array-Ausdrücken in Kombination mit `AND` und `ROW` sollten vor dem Einsatz auf sauberes Array-Verhalten geprüft werden.

</details>

<details>
<summary><strong>Blatt `02_MST_Part` — Einzelteil-Stammdaten</strong></summary>

Der Teilestamm pflegt alle Attribute zur Identifikation, Lokalisierung und Nachbestückung jedes Einzelteils.

| Feld | Zweck |
|---|---|
| Part ID | Eindeutige Teilenummer |
| Part Name | Sprechende Teilebezeichnung |
| Manufacturing Source | Laser, Bending oder Machining |
| Specification / Material | Physische Spezifikation / Werkstoff |
| Unit | Standard-Mengeneinheit |
| Default Supermarket Location | Physischer Lagerplatz im Supermarkt |
| Standard Number of Package (SNP) | Standard-Verpackungsmenge |
| Average Daily Consumption | Durchschnittlicher Tagesverbrauch als Basis |
| Safety Stock | Berechneter Sicherheitspuffer, aufgerundet auf Verpackungsmultipel |
| Maximum Stock | Maximalbestand als Referenzgrenze |
| Activation Status | Vollständigkeitsanzeige der Stammdaten |

Die Referenzimplementierung deckt ca. 500 Einzelteile ab. Nummern wie `P-1001` bis `P-1500` dienen lediglich als Beispiele.

**Berechnung des Sicherheitsbestands**

```excel
=IF(A4:A503="","",
   CEILING.MATH(
      H4:H503*(1+'01_SYS'!$D$8),
      G4:G503
   )
)
```

Diese Formel berechnet eine gepufferte Verbrauchsbasis und rundet auf ein Vielfaches der Standardverpackungsmenge auf. Der Maximalbestand wird als das Doppelte des Sicherheitsbestands definiert:

```excel
=IF(A4:A503="","",I4:I503*2)
```

**Wichtige Hinweise zur Umsetzung**

- Die Zeitbasis des Sicherheitsbestands muss eindeutig definiert sein; die Beispielformel multipliziert den Tagesverbrauch nicht explizit mit der Wiederbeschaffungszeit.
- `SNP` muss strikt positiv sein, bevor es als Rundungsbasis dient.
- Fehlende Verbrauchsdaten sind von einem echten Nullverbrauch zu unterscheiden.
- Da `OR` Array-Zeilen nicht unabhängig voneinander auswertet, sollte die Aktivierungsprüfung für den produktiven Einsatz zeilenweise oder per `MAP` umgesetzt werden:

```excel
=IF(A4:A503="","",
   IF(
      OR(ISBLANK(F4:F503),ISBLANK(G4:G503),G4:G503<=0),
      "⚠️ Incomplete Master Data",
      "✅ ACTIVE"
   )
)
```

</details>

<details>
<summary><strong>Blatt `03_MST_BOM` — Stückliste für Schweißbaugruppen</strong></summary>

Die Stückliste definiert, welche Einzelteile in welcher Menge pro Schweißbaugruppe verbraucht werden.

| Feld | Zweck |
|---|---|
| Assembly ID | Nummer der Schweißbaugruppe |
| Assembly Name | Baugruppenbezeichnung |
| Part ID | Komponenten-Teilenummer |
| Part Name | Automatisch aus dem Teilestamm abgerufen |
| Manufacturing Source | Automatisch aus dem Teilestamm abgerufen |
| Default Storage Location | Automatisch aus dem Teilestamm abgerufen |
| Quantity per Assembly | Standardverbrauch dieses Teils pro Baugruppe |
| Relationship Validation | Prüft Teileregistrierung und positive Menge |

Der Referenzumfang liegt bei ca. 50 Schweißbaugruppen mit beliebig vielen BOM-Zeilen pro Baugruppe.

**Teilebezeichnung abrufen**

```excel
=IF(C4:C1500="","",
   XLOOKUP(
      C4:C1500,
      '02_MST_Part'!A4:A503,
      '02_MST_Part'!B4:B503,
      "❌ Unknown Part ID"
   )
)
```

**Fertigungsquelle abrufen**

```excel
=IF(C4:C1500="","",
   XLOOKUP(
      C4:C1500,
      '02_MST_Part'!A4:A503,
      '02_MST_Part'!C4:C503,
      "❌ Missing Manufacturing Source"
   )
)
```

**BOM-Beziehung validieren**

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
<summary><strong>Blatt `04_MST_Station` — Stationen & Wagenkonfiguration</strong></summary>

Dieses Blatt verknüpft Produktionsstationen mit den zugeordneten innerbetrieblichen Transportwagen.

| Feld | Zweck |
|---|---|
| Station ID | Eindeutige Stationskennung |
| Station Name | Sprechende Stationsbezeichnung |
| Station Type | Robot oder Manual |
| Default Trolley ID | Zugeordneter Materialwagen |
| Trolley Capacity | Maximale Anzahl Standardbehälter pro Wagen |
| Station Status | Planungs- und Bereitschaftsanzeige |
| Trolley Availability | Aktuell erfasster Wagenstatus |

**Letzten erfassten Wagenstatus abrufen**

```excel
=IF(D4:D20="","",
   XLOOKUP(
      D4:D20,
      '08_LOG_Trolley'!$D$4:$D$100,
      '08_LOG_Trolley'!$H$4:$H$100,
      "🟢 Available",
      0,
      -1
   )
)
```

Die Rückwärtssuche liefert den letzten passenden Eintrag im Zielbereich und setzt konsistente Ereignisbuchungen voraus.

</details>

</details>

<details>
<summary><strong>Modul 2 — Planungs- & Bedarfs-Engine</strong></summary>

<details>
<summary><strong>Blatt `05_PLN_Shift` — Schichtproduktionsplan</strong></summary>

Dieses Blatt ist der operative Einstiegspunkt für den Produktionsplan.

| Feld | Zweck |
|---|---|
| Production Date | Geplantes Ausführungsdatum |
| Shift ID | Schichtkennung |
| Station ID | Ziel-Schweißstation |
| Assembly ID | Geplante Schweißbaugruppe |
| Planned Quantity | Ziel-Ausbringungsmenge |
| Plan Status | Planned, Released oder Completed |
| Assembly Name | Abgerufene Baugruppenbezeichnung |
| Station Type | Abgerufener Stationstyp |
| Required Part Types | Anzahl unterschiedlicher BOM-Komponenten |
| Total Part Quantity | Gesamtmenge benötigter Einzelteile |
| Unique Plan Key | Zusammengesetzter Schlüssel zur Duplikatsprüfung |

**Baugruppenbezeichnung abrufen**

```excel
=IF(D4:D100="","",
   XLOOKUP(
      D4:D100,
      AssemblyMaster[Assembly ID],
      AssemblyMaster[Assembly Name],
      "❌ Unknown Assembly"
   )
)
```

Die Planungsvalidierung sollte unbekannte Stationen oder Baugruppen, nicht-positive Planmengen, ungültige Schichten, doppelte Pläne und unvollständige Stücklisten erkennen und kennzeichnen.

</details>

<details>
<summary><strong>Blatt `06_ENG_Demand` — Materialbedarfs-Engine</strong></summary>

Die Bedarfs-Engine übersetzt Baugruppen-Schichtpläne in konkrete Einzelteilbedarfe:

1. Gültige Schichtplan-Datensätze lesen.
2. Zugehörige BOM-Zeilen für jede geplante Baugruppe ermitteln.
3. Planmenge der Baugruppe mit der Standard-Stücklistenmenge pro Teil multiplizieren.
4. Kontext aus Datum, Schicht, Station, Baugruppe und Einzelteil erhalten.
5. Bedarfe auf Teileebene für die Bestandssteuerung aggregieren.
6. Bedarf mit dem definierten verfügbaren Bestand abgleichen.
7. Fehlmengen markieren und an Nachschub- und Logistikprozesse übergeben.

Für eine geplante Baugruppenmenge $Q_a$ und einen Standard-Komponentenverbrauch $B_{a,p}$ ergibt sich der Bruttobedarf für Teil $p$ als:

$$
D_p = \sum_a Q_a B_{a,p}
$$

**Beispielhaftes Rechenmuster**

```excel
=PlannedAssemblyQty*QtyPerAssembly
```

**Bruttobedarf ist nicht gleich Netto-Nachschubbedarf.** Der Bruttobedarf spiegelt die reine Stücklistenauflösung wider; der Netto-Nachschub berücksichtigt zusätzlich Bestandspositionen, Reservierungen, bestätigte Zugänge und Bestandsberichtigungen.

</details>

</details>

<details>
<summary><strong>Modul 3 — Supermarkt-Bestand & Logistikausführung</strong></summary>

<details>
<summary><strong>Blatt `07_INV_Super` — Supermarkt-Bestandsüberwachung</strong></summary>

Dieses Blatt konsolidiert die Bestandslage und übersetzt Fehlmengen in Nachschubsignale.

| Spalte | Feld | Zweck |
|---|---|---|
| A | Part ID | Teilenummer |
| B | Part Name | Teilebezeichnung |
| C | Manufacturing Source | Laser, Bending oder Machining |
| D | Opening Stock | Anfangsbestand |
| E | Received Quantity | Zugänge aus der Vorfertigung |
| F | Cumulative Consumption | Kumulierter Verbrauch aus Produktionsmeldungen |
| G | Physical On-hand Stock | Physischer Buchbestand |
| H | Reserved / Inbound Stock | Reservierungen bzw. zulässige Zugänge |
| I | Net Available Stock | Netto verfügbarer Bestand für die Planung |
| J | Required Quantity | Bedarf im gewählten Planungszeitraum |
| K | Shortage Quantity | Berechnete Fehlmenge |
| L | Replenishment Status | Normal, Replenish oder Urgent |
| M | Suggested Replenishment Quantity | Empfohlene Nachschubmenge in Verpackungseinheiten |
| N | Physical Count Adjustment | Freigegebene Inventurkorrektur |

**Physischer Bestand**

$$
\text{On-hand} = \text{Opening Stock} + \text{Receipts} + \text{Adjustments} - \text{Consumption}
$$

**Netto verfügbarer Bestand**

$$
\text{Net Available} = \text{On-hand} - \text{Reservations} + \text{Eligible Confirmed Inbound}
$$

**Fehlmengenberechnung**

Für eine Bedarfsmenge $R$ und eine verfügbare Menge $A$:

$$
\text{Shortage} = \max(0, R - A)
$$

**Nachschubstatus**

| Status | Operative Bedeutung |
|---|---|
| `Normal` | Kein Nachschubeingriff nach aktueller Regel erforderlich |
| `Replenish` | Bestand hat die definierte Nachschubschwelle unterschritten |
| `Urgent` | Kritische Fehlmenge erfordert sofortiges Handeln |

**Vorgeschlagene Nachschubmenge**

```excel
=LET(
   safeStock,
      XLOOKUP(
         A4,
         '02_MST_Part'!$A$4:$A$503,
         '02_MST_Part'!$I$4:$I$503,
         0
      ),
   snp,
      XLOOKUP(
         A4,
         '02_MST_Part'!$A$4:$A$503,
         '02_MST_Part'!$G$4:$G$503,
         1
      ),
   rawNeed,
      MAX(0,(J4+safeStock)-(I4+E4)),
   IF(rawNeed>0,CEILING.MATH(rawNeed,snp),0)
)
```

Prüfen Sie vor dem Einsatz, ob Spalte E bereits in Spalte I enthalten ist, um eine Doppelzählung von Zugängen zu vermeiden.

</details>

<details>
<summary><strong>Blatt `08_LOG_Trolley` — Wagenbeladung & Lieferaufträge</strong></summary>

Dieses Blatt überführt Materialbedarfe in konkrete innerbetriebliche Transportaufträge.

| Feld | Zweck |
|---|---|
| Task ID | Eindeutige Auftragsnummer |
| Shift ID | Zielschicht |
| Station ID | Zielstation |
| Trolley ID | Zugeordneter Transportwagen |
| Part ID | Geliefertes Teil |
| Load Quantity | Geplante Lademenge |
| Kit Status | Ready, Partly oder Blocked |
| Task Status | Loading, In-Transit oder Delivered |
| Dispatch Confirmation | Versand-/Abfahrtsbestätigung |
| Delivery Confirmation Time | Erfasste Ankunftszeit |
| Delivery Personnel | Verantwortlicher Mitarbeiter |
| Capacity Warning | Prüfung der Wagen-Behälterkapazität |

**Auftragskennung**

```excel
=IF(B4:B1000="","",
   "TSK-"&TEXT(ROW(A4:A1000)-3,"0000")
)
```

**Standardwagen zuordnen**

```excel
=IF(C4:C1000="","",
   XLOOKUP(
      C4:C1000,
      '04_MST_Station'!$A$4:$A$20,
      '04_MST_Station'!$D$4:$D$20,
      "TR-DEFAULT"
   )
)
```

**Kit-Bereitschaft prüfen**

```excel
=LET(
   availStock,
      XLOOKUP(
         E4,
         '07_INV_Super'!$A$4:$A$503,
         '07_INV_Super'!$I$4:$I$503,
         0
      ),
   kitRatio,IF(F4>0,availStock/F4,1),
   fullPct,'01_SYS'!$D$10,
   warnPct,'01_SYS'!$D$11,
   IF(
      kitRatio>=fullPct,
      "Ready",
      IF(kitRatio>=warnPct,"Partly","Blocked")
   )
)
```

**Wagenkapazität prüfen**

```excel
=LET(
   snp,
      XLOOKUP(
         E4,
         '02_MST_Part'!$A$4:$A$503,
         '02_MST_Part'!$G$4:$G$503,
         1
      ),
   boxes,CEILING.MATH(F4/snp),
   maxBoxes,'01_SYS'!$D$12,
   IF(
      boxes>maxBoxes,
      "Overload Warning",
      "Within Capacity"
   )
)
```

Hinweis für den Produktivbetrieb: Sowohl die Vollständigkeitsprüfung als auch die Kapazitätsprüfung sollten stets über das *gesamte* Teilepaket einer Station bzw. Wagenladung ausgewertet werden, nicht nur je Einzelzeile.

</details>

</details>

<details>
<summary><strong>Modul 4 — Produktionsrückmeldung & Monitoring</strong></summary>

<details>
<summary><strong>Blatt `09_ACT_Report` — Ist-Produktionsrückmeldung</strong></summary>

Dieses Blatt dokumentiert die tatsächliche Ausbringung der Roboter- und manuellen Schweißstationen.

| Feld | Zweck |
|---|---|
| Report ID | Eindeutige Rückmeldungs-ID |
| Report Date | Rückmeldungsdatum |
| Shift ID | Produktionsschicht |
| Station ID | Meldende Station |
| Assembly ID | Fertiggestellte Schweißbaugruppe |
| Actual Good Quantity | Geprüfte Gutmenge |
| Scrap Quantity | Erfasster Ausschuss |
| Downtime Notes | Stillstandsgründe (Fehlteil, Anlage, Sonstiges) |
| Planned Quantity | Zugehörige Planmenge |
| Variance Quantity | Ist-Gutmenge minus Plan |
| Scrap Alarm | Prüfung gegen Ausschusstoleranz |
| Validation Status | Gültigkeitsstatus der Meldung |

**Zugehörigen Schichtplan abrufen**

```excel
=IF(A4:A2000="","",
   XLOOKUP(
      TEXT(B4:B2000,"yyyymmdd")&"_"&
      C4:C2000&"_"&
      D4:D2000&"_"&
      E4:E2000,
      '05_PLN_Shift'!$K$4:$K$100,
      '05_PLN_Shift'!$E$4:$E$100,
      0
   )
)
```

**Produktionsabweichung**

```excel
=IF(A4:A2000="","",F4:F2000-I4:I2000)
```

**Ausschussüberwachung**

```excel
=IF(A4:A2000="","",
   LET(
      totalUnits,F4:F2000+G4:G2000,
      scrapRate,IF(totalUnits>0,G4:G2000/totalUnits,0),
      tolRate,'01_SYS'!$D$13,
      IF(
         totalUnits=0,
         "No Output",
         IF(scrapRate>tolRate,"Scrap Above Tolerance","Within Tolerance")
      )
   )
)
```

</details>

<details>
<summary><strong>Verbrauchsrückbuchung und Bestandsfeedback</strong></summary>

Für eine Baugruppe mit Gutmenge $Q_g$, erfasstem Ausschuss $Q_s$ und BOM-Menge $B_p$ pro Baugruppe lautet eine typische Brutto-Verbrauchsregel:

$$
C_p = (Q_g + Q_s) \times B_p
$$

Jede validierte Rückmeldung darf den Bestand höchstens einmal reduzieren. Duplikate und Korrekturen müssen über eindeutige Rückmeldungs-IDs und dokumentierte Korrekturbuchungen abgesichert werden.

</details>

<details>
<summary><strong>Blatt `10_DSH_Board` — Shopfloor-Operations-Dashboard</strong></summary>

Das Dashboard fasst die wichtigsten Kennzahlen für Schichtleiter und Disponenten zusammen.

| Zelle | Filter |
|---|---|
| `B2` | Produktionsdatum |
| `D2` | Schicht |
| `F2` | Zielstation oder alle Stationen |

**Planerfüllung (Production Attainment)**

```excel
=LET(
   targetDate,$B$2,
   targetShift,$D$2,
   totPlan,
      SUMIFS(
         '05_PLN_Shift'!$E$4:$E$100,
         '05_PLN_Shift'!$A$4:$A$100,targetDate,
         '05_PLN_Shift'!$B$4:$B$100,targetShift
      ),
   totAct,
      SUMIFS(
         '09_ACT_Report'!$F$4:$F$2000,
         '09_ACT_Report'!$B$4:$B$2000,targetDate,
         '09_ACT_Report'!$C$4:$C$2000,targetShift
      ),
   IF(totPlan=0,"No Production Plan",TEXT(totAct/totPlan,"0.0%"))
)
```

**Vollständigkeitsrate (Complete-Kit Rate)**

```excel
=LET(
   targetShift,$D$2,
   totTasks,COUNTIF('08_LOG_Trolley'!$B$4:$B$1000,targetShift),
   readyTasks,
      COUNTIFS(
         '08_LOG_Trolley'!$B$4:$B$1000,targetShift,
         '08_LOG_Trolley'!$G$4:$G$1000,"Ready"
      ),
   IF(totTasks=0,"No Delivery Tasks",readyTasks/totTasks)
)
```

Zusätzlich zeigt das Dashboard blockierte Stationen (eindeutig gezählt), betroffene Fehlteile, aggregierte Nachschubmengen nach Vorfertigungsquelle (Laser, Abkanten, Zerspanung) sowie ein dynamisches Fehlteil-Ranking über `FILTER`, `SORT`, `HSTACK` und `CHOOSEROWS`.

</details>

</details>

<details>
<summary><strong>Formelreferenz & Validierungsregeln</strong></summary>

Die Architektur nutzt moderne Microsoft-365-/Excel-2021+-Funktionen (`XLOOKUP`, `LET`, `FILTER`, `SORT`, `HSTACK`, `CHOOSEROWS`, `CEILING.MATH`, `SUMIFS`, `COUNTIFS`).

**Zentrale Integritätsprüfungen vor dem produktiven Einsatz:**

1. Jede aktive Plan-Baugruppe besitzt eine gültige Stückliste.
2. Jedes BOM-Teil verweist auf einen registrierten Teilestammsatz mit Quelle und Lagerort.
3. Jeder Materialbedarf ist eindeutig auf Schichtplan und Stücklistenposition rückverfolgbar.
4. Bestandsverfügbarkeit behandelt physischen Bestand, Reservierungen, Zugänge und Korrekturen konsistent.
5. Jede Produktionsrückmeldung mindert den Bestand maximal einmal.
6. Ein Wagen gilt nicht als verfügbar, solange ein offener Lieferauftrag aktiv ist.
7. Eine Lieferung gilt erst nach dokumentierter Ankunft als abgeschlossen.
8. Dashboard-Kennzahlen verwenden konsistente Datums-, Schicht- und Stationsfilter.
9. Parameteränderungen in `01_SYS` wirken sich korrekt auf alle abhängigen Berechnungen aus.
10. Fehlende oder ungültige Eingaben bleiben klar von echten Nullwerten unterscheidbar.

</details>

<details>
<summary><strong>Drei typische Fallen, selbst für erfahrene Produktionsplaner</strong></summary>

1. **Ein positiver Gesamtbestand beweist keine Fertigungsbereitschaft:** Gesamtbestände ignorieren konkurrierende Aufträge und Reservierungen. Erst die Nettoverfügbarkeit je Teil und Station entscheidet über die Freigabe.
2. **Ein fertiger Lieferauftrag ist noch kein vollständiges Kit:** Ein einziges fehlendes Kleinteil blockiert die gesamte Station. Die Freigabe muss das komplette Teilepaket und die kombinierte Wagenkapazität prüfen.
3. **Gemeldete Ausbringung kann falsche Bestandssicherheit erzeugen:** Doppelte oder ungeprüfte Rückmeldungen sowie falsche Ausschussbehandlung verzerren den Bestand. Jede Rückmeldung benötigt eindeutige IDs und konsistente Verbrauchsregeln.

</details>

<details>
<summary><strong>Rechenbeispiel, Tagesablauf & Fehlerbehebung</strong></summary>

**Rechenbeispiel:** Eine Schicht plant 20 Schweißbaugruppen. Jede Baugruppe benötigt 4 Stück von Teil `P-1001` und 2 Stück von Teil `P-1002`.

| Kennzahl | Teil P-1001 | Teil P-1002 |
|---|---:|---:|
| Geplante Baugruppenmenge | 20 | 20 |
| BOM-Menge je Baugruppe | 4 | 2 |
| Bruttobedarf | 80 | 40 |
| Netto verfügbarer Bestand | 70 | 50 |
| Anfängliche Fehlmenge | 10 | 0 |

Bei einer Standardverpackungsmenge (`SNP`) von 10 Stück für `P-1001` ergibt sich mindestens 1 Nachschubbehälter (zzgl. Berücksichtigung von Sicherheitsbestand und weiteren Stationen). Werden später 18 Gut-Baugruppen und 1 Ausschuss-Baugruppe gemeldet, beträgt der volle BOM-Verbrauch bei Anrechnung beider Mengen $19 \times 4 = 76$ Stück für `P-1001` und $19 \times 2 = 38$ Stück für `P-1002`.

**Täglicher 5-Schritte-Regelkreis:**
1. **Vor Schichtbeginn:** Schichtplan eingeben, Stammdaten prüfen und gültige Aufträge freigeben.
2. **Vor Produktionsstart:** Bedarfe prüfen, Fehlmengen erkennen und Nachschub an Laser, Abkanten und Zerspanung melden.
3. **Vor Wagentransport:** Material aus dem Supermarkt kommissionieren, Kit-Vollständigkeit und Wagenkapazität prüfen, Abfahrt/Ankunft dokumentieren.
4. **Während der Schicht:** Gutmenge, Ausschuss und Störungen erfassen; Meldungen vor der Bestandsabbuchung validieren.
5. **Am Schichtende:** Zielerreichung, Fehlteile und Liefertreue auswerten; physische Abweichungen über dokumentierte Korrekturen angleichen.

**Kompatibilität & Fehlersuche:**
- Zielumgebung: **Microsoft 365** oder **Excel 2021 und neuer** (ca. 500 Teile / 50 Baugruppen standardmäßig, Auslegungsbereich bis 2.000 Teile / 500 Baugruppen).
- **`#SPILL!`-Fehler:** Ein dynamischer Ausgabebereich wird durch Text oder Werte darunter blockiert. Blockierende Zellen leeren, niemals die Master-Formel löschen.
- **Parameter ändern:** Werte immer zentral in `01_SYS` anpassen statt in Einzelformeln.

</details>

</details>

---

## Weitere preiswerte KMU-Entscheidungstools von Theseus Workshop

Wenn Ihnen diese Early-Access-Arbeitsmappe im Werkstattalltag Zeit gespart hat, entdecken Sie unsere gesamte Bibliothek einfacher, sofort nutzbarer Excel-Tools für Fertigung, Kalkulation, Personalplanung und Betrieb – oder [**besuchen Sie direkt den Theseus Workshop Store**](https://theseusworkshop.com?utm_source=github&utm_medium=GitHub%20README):

### Fertigung, Bestand & Lieferkette

* [**manufacturing-capacity-planning-template**](https://github.com/HyVoid/manufacturing-capacity-planning-template) — *Wird Ihre Personalkapazität effizient genutzt oder braucht der Betrieb eine andere Schicht- und Personalplanung?* Wandelt Produktionspläne und Personaldaten in Auslastung, Arbeitskostenverteilung und Personalentscheidungen um.
* [**landed-cost-calculator-excel**](https://github.com/HyVoid/landed-cost-calculator-excel) — *Warum weichen SKU-Einstandskosten von Frachtrechnungen ab und wo schmilzt die Marge?* Abgleich und Benchmarking von Landed-Cost-Umlagen über Fracht, Zölle und Kalkulationslogik.
* [**warehouse-billing-excel-template**](https://github.com/HyVoid/warehouse-billing-excel-template) — *Sind Ihre Lager- und Logistikabrechnungen genau und nachvollziehbar?* Berechnet Lager-, Umschlag- und Transportkosten in prüfbare Kundenabrechnungen.
* [**cin7-excel-reporting-template**](https://github.com/HyVoid/cin7-excel-reporting-template) — *Was sagen Ihre Cin7-Betriebsdaten wirklich über die Unternehmensleistung aus?* Übersetzt Cin7-Bestands- und Betriebsdaten in klare Kennzahlen.

### Kalkulation, Angebotswesen & Projekt-Cashflow

* [**commercial-hvac-plumbing-bid-estimator**](https://github.com/HyVoid/commercial-hvac-plumbing-bid-estimator) — *Was ist ein belastbarer, nachvollziehbarer Angebotspreis für gewerbliche TGA-/HLK-Projekte?* Kalkuliert und verfolgt Projektkosten vom Aufmaß bis zur Angebotsabgabe.
* [**Schedule-Driven-Construction-Cash-Curve-Workbook**](https://github.com/HyVoid/Schedule-Driven-Construction-Cash-Curve-Workbook) — *Wie entwickeln sich Projekt-Cashflow und Baufortschritt im Zeitverlauf?* Wandelt Bauzeitenpläne und Leistungsverzeichnisse in automatische S-Kurven und Kostenprognosen um.
* [**project-time-tracking-excel-template**](https://github.com/HyVoid/project-time-tracking-excel-template) — *Welche laufenden Projekte laufen bei Zeit, Kosten oder Marge aus dem Ruder?* Analysiert Projekt-Arbeitskosten und Profitabilität im gesamten Portfolio.

### Personal, Einsatzplanung & Teamleistung

* [**workforce-planning-payroll-excel-dashboard**](https://github.com/HyVoid/workforce-planning-payroll-excel-dashboard) — *Welche Abteilungen verbrauchen ihre Jahreskapazität zu schnell, bevor Überstunden eskalieren?* Bündelt Lohnkosten, Vertragsstunden, Überstundenquoten und Auslastung.
* [**crew-scheduling-excel-template**](https://github.com/HyVoid/crew-scheduling-excel-template) — *Reicht Ihre aktuelle Mannschaft, wenn sich Projekttermine verschieben und überschneiden?* Prognostiziert Personalbedarf und Engpässe über 12 Monate.
* [**employee-performance-dashboard-excel**](https://github.com/HyVoid/employee-performance-dashboard-excel) — *Bei welchen Projekten oder Mitarbeitern besteht Lieferrisiko vor Fristablauf?* Verbindet Jahresplanung, Umsetzungstracking und gewichtete Leistungsbewertung.

### Gastronomie, Immobilien & Spezialbetriebe

* [**Caf-audit-tool-for-efficient-reviews**](https://github.com/HyVoid/Caf-audit-tool-for-efficient-reviews) — *Welcher Betriebsbereich kostet ein Café den meisten Umsatz?* Wandelt strukturierte Filial-Audits in gewichtete Scores, Verlustschätzungen und Maßnahmenpläne um.
* [**Restaurant-Menu-Configuration-Modifier-Pricing-Toolkit**](https://github.com/HyVoid/Restaurant-Menu-Configuration-Modifier-Pricing-Toolkit) — *Schaden versteckte Preisfehler bei Extras und Größen Ihrer Speisekarten-Marge?* Zentralisiert Menüstrukturen, Aufpreisregeln und kassentaugliche Daten.
* [**rental-property-management-excel-template**](https://github.com/HyVoid/rental-property-management-excel-template) — *Welche Mieteinheiten verlieren Umsatz durch unbemerkten Leerstand?* Übersetzt Buchungsdaten in Live-Auslastung, Leerstandswarnungen und Übergabe-Aufgaben.
* [**hoa-budget-accounting-spreadsheet**](https://github.com/HyVoid/hoa-budget-accounting-spreadsheet) — *Werden Hausgeld- und WEG-Mittel korrekt eingesetzt und im Budget gehalten?* Kategorisiert Buchungen und erstellt klare Budget-Abweichungsberichte.
* [**homeowner-management-excel-template**](https://github.com/HyVoid/homeowner-management-excel-template) — *Was sind die wahren Gesamtkosten Ihres Eigenheims?* Erfasst Finanzierung, Nebenkosten, Instandhaltung und Investitionen an einem Ort.
* [**wedding-planner**](https://github.com/HyVoid/wedding-planner) — *Welche Aufgaben, Dienstleister und Budgets müssen koordiniert werden?* Steuert Zeitpläne, Checklisten und Hochzeitsbudget durchgängig.

---

## Early-Access-Feedback, Fragen & Produktupdates

Da sich diese Arbeitsmappe in der **frühen Entwicklungsphase** befindet und aktiv zu unserer vollständigen **`$59`-KMU-Version** ausgebaut wird, ist Ihr Praxis-Feedback aus dem echten Werkstattalltag für uns enorm wertvoll. Ob Formelfrage, Anpassungswunsch oder Idee für neue Funktionen – wir freuen uns auf Ihre Rückmeldung:

* **Fragen & Hilfe bei der Einrichtung:** [Diskussion eröffnen](https://github.com/HyVoid/business-decision-toolbox/discussions/categories/questions)
* **Early-Tester-Feedback & Funktionsideen:** [Idee für kommende Updates teilen](https://github.com/HyVoid/business-decision-toolbox/discussions/categories/ideas)
* **Produktupdates & Roadmap-Meilensteine:** [Updates verfolgen](https://github.com/HyVoid/business-decision-toolbox/discussions/categories/product-updates)
* **Technische Fehler:** Nutzen Sie das Formular **Report a bug** im Tab *Issues* dieses Repositories. Bitte geben Sie Version, betroffenen Bereich, erwartetes vs. tatsächliches Ergebnis sowie nachvollziehbare Schritte an.

Bitte übermitteln Sie niemals echte Fertigungsaufträge, Kunden-Teilenummern, Lieferantenkonditionen, Hallenlayouts oder vertrauliche Stücklisten. Verwenden Sie ausschließlich fiktive Teilenummern und kleine Beispieldaten.

## Hinweis zu Datenschutz & Datenumgang

Verwenden Sie bei Fehlermeldungen oder Fragen bitte ausschließlich synthetische oder vollständig anonymisierte Beispieldaten. Veröffentlichen Sie keine produktiven Arbeitsmappen, Kunden-, Lieferanten-, Mitarbeiter-, Produktions-, Lohn- oder Transaktionsdaten, keine Zugangsdaten und keine Screenshots mit sensiblen Geschäftsinformationen in öffentlichen GitHub-Issues oder Discussions.

Schließen Sie bei browserbasierten Tools nicht allein aus der Benutzeroberfläche auf Speicher- oder Übertragungsverhalten. Prüfen Sie im Zweifel die aktuelle Implementierung und testen Sie ausschließlich mit Beispieldaten.

## Lizenz

Dieses Projekt steht unter der **Apache License 2.0**. Die verbindlichen Bedingungen finden Sie in der Datei `LICENSE` dieses Repositories.
