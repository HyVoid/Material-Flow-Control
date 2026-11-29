[ 🌐 عربي ](README.ar.md) | [ 🇩🇪 Deutsch ](README.de.md) | [ 🇫🇷 Français ](README.fr.md) | [ 🇳🇱 Nederlands ](README.nl.md) | [ 🇪🇸 Español ](README.sp.md) | [ 🇬🇧 English ](README.md)

# Système de Contrôle des Flux Matières en Atelier : Modèle Excel MRP, Calculateur d'Éclatement de Nomenclature (BOM), Suivi Kanban & Planification de Production Soudure
<img width="1920" height="790" alt="image" src="https://github.com/user-attachments/assets/a63af286-1115-4c2c-aa06-6d7e04aba1e4" />

**Un modèle Excel simple et économique de suivi des stocks de fabrication, calculateur d'éclatement de nomenclature (BOM) multi-niveaux, gestion de réapprovisionnement en supermarché Kanban et planification quotidienne de production pour les PME de tôlerie, métallerie et soudure — actuellement en Accès Anticipé (`$0+` / Prix Libre ; prix prévu de la version complète : `$59` en paiement unique).**

[![License: Apache 2.0](https://img.shields.io/badge/License-Apache%202.0-blue.svg)](https://www.apache.org/licenses/LICENSE-2.0)
![Stage: Accès Anticipé — Gratuit / Prix Libre ($0+)](https://img.shields.io/badge/Acc%C3%A8s%20Anticip%C3%A9-Gratuit%20%2F%20PWYW%20(%240%2B)%20%7C%20Version%20compl%C3%A8te%20%3A%20%2459-10B981)
![Platform: Outil Web Gratuit + Microsoft Excel (.xlsx)](https://img.shields.io/badge/Plateforme-Outil%20Web%20Gratuit%20%2B%20Excel%20(.xlsx)-217346)
![Compatibility: Excel 2021+ & Microsoft 365](https://img.shields.io/badge/Compatibilit%C3%A9-Excel%202021%2B%20%26%20M365%20Tableaux%20Dynamiques-2251FF)
![Category: MRP Fabrication PME & Suivi WIP](https://img.shields.io/badge/Cat%C3%A9gorie-MRP%20Fabrication%20PME%20%26%20Suivi%20WIP-0A66C2)

**Shop-Floor Material Flow Control System** est un **modèle Excel MRP prêt à l'emploi**, un **tableur de contrôle des stocks en atelier** et un **calculateur gratuit de planification de production dans le navigateur**, conçu spécifiquement pour les PME industrielles, ateliers de tôlerie et opérations de soudure. Collez votre planning quotidien par équipe et laissez le classeur calculer automatiquement les **besoins exacts en composants par nomenclature (BOM)**, les **alertes de réapprovisionnement des bacs Kanban**, les **listes de préparation de kits (kitting) sur chariots en bord de ligne** ainsi que la **déduction automatique des encours (WIP) et des rebuts (scrap)**.

Conçu pour les dirigeants d'atelier, chefs d'équipe et planificateurs débutants qui souhaitent un **contrôle simple, concret et rentable sur le terrain — sans recruter de consultants, sans écrire de formules complexes et sans payer des abonnements ERP/MES surdimensionnés remplis de fonctions inutiles**.

> ### Accès Rapide : Essayez l'Accès Anticipé Gratuit (`$0+` / Prix Libre) et aidez à façonner la version complète à `$59`
>
> * **Télécharger le classeur Excel hors ligne (`.xlsx`) — Accès Anticipé Gratuit / Prix Libre (`$0+`) :** Actuellement en phase initiale de développement et mis à jour en continu vers une solution Excel complète et ultra-simple pour les PME (**prix public prévu pour la version complète : `$59` en une fois**). Collez vos propres références pièces, planifiez vos équipes hors ligne sans macros ni abonnement, et partagez vos retours pour orienter les prochaines améliorations.
>
>   👉 [**Obtenir l'Accès Anticipé au Modèle Excel MRP Atelier, Éclatement BOM & Planification (`.xlsx`) — Gratuit / Prix Libre (`$0+`)**](https://theseusworkshop.com/l/qnojv?utm_source=github&utm_medium=GitHub%20README)
>
> * **Tester le bac à sable web interactif gratuit (Démo instantanée dans le navigateur) :** Testez le flux de travail en quelques secondes en ligne avec des données d'exemple préchargées d'un atelier de soudure — sans téléchargement ni inscription.
>
>   👉 [**Lancer l'Outil Web Gratuit MRP Atelier, Éclatement BOM & Kanban**](https://hyvoid.github.io/shop-floor-mrp-kanban-excel-system/)

---

## Arrêtez de gérer les urgences dans l'atelier : Problèmes quotidiens résolus automatiquement

Si vous recherchez un **modèle Excel de suivi des stocks de production**, un **calculateur de manquants BOM** ou un **tableau de suivi des encours (WIP)** simple et abordable dès le premier jour, voici comment ce classeur transforme le chaos quotidien en décisions claires en 60 secondes :

| Casse-tête quotidien en atelier | Module de contrôle intégré dans Excel | Comment ce modèle prêt à l'emploi le résout automatiquement |
| :--- | :--- | :--- |
| **Les soudeurs s'arrêtent parce qu'une petite patte de fixation manque** | **Éclatement de nomenclature (BOM) multi-niveaux & Calculateur MRP** | Multiplie vos ensembles soudés planifiés par chaque sous-composant de votre **nomenclature (BOM)** pour repérer les pièces manquantes *avant* le début du poste. |
| **Les pièces sont « en stock » sur le papier, mais introuvables dans l'atelier** | **Suivi des emplacements WIP & des bacs Kanban** | Sépare le stock global en emplacements physiques réels : tampons amont, **bacs du supermarché Kanban**, chariots chargés et postes de soudure actifs. |
| **Les découpes laser et presses plieuses sont interrompues par des urgences** | **Alertes automatiques de manquants & priorités de réapprovisionnement** | Compare la demande du poste au stock disponible du supermarché et au stock de sécurité, en priorisant automatiquement (`Critical`, `Warning`, `Normal`) pour le laser, le pliage et l'usinage CNC. |
| **Les approvisionneurs livrent des kits incomplets aux postes** | **Checklist de kitting en bord de ligne & contrôle d'expédition des chariots** | Regroupe les pièces par poste, conditionnement standard (SPQ/SNP) et capacité du chariot — en attribuant un statut clair (`Ready`, `Partly Kitted`, `Blocked`) avant tout départ. |
| **Les rebuts non déclarés faussent silencieusement les stocks** | **Suivi Prévu vs Réalisé & déduction automatique des rebuts (Backflush)** | Déduit automatiquement en fin de poste les bons ensembles produits ainsi que les rebuts déclarés du stock du supermarché pour garder le tableur aligné avec les bacs réels. |
| **Des heures perdues à réparer des formules cassées entre onglets** | **Tableau de bord unique de pilotage de production et des goulots** | Met à jour automatiquement l'atteinte des objectifs, les principaux manquants, les risques de rupture Kanban et l'état des chariots sur un seul écran de synthèse. |

### Aperçu du classeur avant téléchargement

Vous souhaitez examiner la mise en page, les onglets et la structure avant de télécharger le fichier `.xlsx` ?

👉 [**Voir l'aperçu en direct sur Google Sheets**](https://docs.google.com/spreadsheets/d/1N-N2VQVZUTa1m0OsQ1CC3GZeBjZcTMWj/edit?usp=sharing&ouid=108770714531989318327&rtpof=true&sd=true)

> **Note de compatibilité :** Google Sheets peut afficher ponctuellement des avertissements `#NAME?` en raison de différences avec les fonctions natives de tableaux dynamiques de Microsoft 365 / Excel 2021+. Ces alertes concernent uniquement l'aperçu en ligne et ne se produisent pas dans Microsoft Excel. Téléchargez le fichier `.xlsx` et ouvrez-le dans **Microsoft Excel (version bureau)** pour profiter de l'automatisation complète.

---

## Démarrage Rapide en 1 Minute : Pilotez votre production sans diplôme d'ingénieur industriel

Vous n'avez pas besoin d'un diplôme en génie industriel ni d'un niveau avancé sur Excel pour exécuter un calcul des besoins nets (MRP) fiable. Suivez ces 4 étapes simples dans la démo web gratuite, puis collez les données de votre propre atelier dans le classeur Excel.

### Étape 1 : Définissez vos règles de base d'équipe, stock de sécurité et Kanban

Ouvrez l'onglet de paramétrage central (`01_SYS`) et saisissez les paramètres de votre atelier : durée d'un poste, nombre d'équipes par jour, marge de stock de sécurité, seuil de réapprovisionnement Kanban et tolérance de rebuts. Tous les **calculs de manquants MRP** et **alertes de priorité** s'ajustent automatiquement.

### Étape 2 : Collez votre liste d'articles, vos postes et votre nomenclature (BOM)

Collez votre catalogue de composants (références pièces, source amont telle que Laser, Pliage ou Usinage CNC, quantité standard par bac et emplacement Kanban) ainsi que vos **nomenclatures d'ensembles soudés**. Dimensionné d'origine pour environ 500 pièces individuelles et 50 ensembles parents.

### Étape 3 : Saisissez le planning du jour pour obtenir instantanément manquants et listes de picking

Sélectionnez la date de production, l'équipe, le poste de soudure, l'ensemble visé et la quantité planifiée. Le moteur intégré éclate instantanément le planning en besoins exacts par pièce, les compare au **stock disponible du supermarché Kanban**, signale les goulots d'étranglement et génère une **checklist de kitting par chariot**.

### Étape 4 : Déclarez la production réelle et les rebuts pour actualiser le stock de demain

En fin de poste, saisissez le nombre d'ensembles conformes produits et les rebuts éventuels. Le classeur déduit automatiquement les matières consommées et actualise votre stock de départ pour l'équipe suivante.

---

## Conçu pour la rentabilité des PME : Un contrôle Excel simple sans logiciels lourds

Construire de zéro un **éclatement de BOM multi-niveaux**, un **calcul de stock net disponible**, des **contrôles de capacité de chariots** et une **déduction automatique des rebuts** demande des semaines — et les progiciels ERP imposent aux petites structures des milliers d'euros d'abonnement annuel pour des modules complexes jamais utilisés.

Avec ce classeur, **vous obtenez exactement le contrôle d'atelier dont vous avez besoin dans un fichier Excel familier — sans écrire une seule formule ni payer d'abonnement récurrent** :

1. **Aucun étirement de formules — Collez et décidez :** Oubliez les `RECHERCHEV` à recopier sur des centaines de lignes au risque de tout casser. Collez vos références, votre BOM et votre planning directement dans les tableaux de saisie : tout le tableau de bord se recalcule seul.
2. **Arrivez en réunion matinale avec une clarté de direction :** Même si vous planifiez la production pour la première fois, vous identifiez les vrais goulots matières du jour en **moins de 60 secondes** — pour donner des consignes claires aux soudeurs, caristes et opérateurs amont.
3. **100 % hors ligne, sans macros et accepté par l'IT :** Construit uniquement avec les **tableaux dynamiques natifs d'Excel 2021+ / Microsoft 365** et **zéro macro VBA**. Vos nomenclatures, références clients et volumes restent strictement privés sur votre poste local, sans alerte de sécurité ni verrouillage cloud.
4. **Pourquoi cet Accès Anticipé est-il Gratuit / Prix Libre (`$0+`) ? (Version complète prévue : `$59`)**
   Ce classeur est actuellement dans sa **phase initiale de développement** chez [**Theseus Workshop**](https://theseusworkshop.com?utm_source=github&utm_medium=GitHub%20README), et nous le **mettons à jour en continu** pour en faire un outil Excel complet, simple et redoutablement efficace (prix public prévu pour la version complète : **`$59` en paiement unique** — conçu comme une alternative économique pour que les PME ne paient plus jamais pour un ERP surdimensionné).
   Nous ouvrons l'Accès Anticipé en mode **Gratuit / Prix Libre (`$0+`)** afin que de vrais chefs d'atelier et planificateurs puissent **le tester tôt sans risque, obtenir des résultats immédiats et nous indiquer ce qu'il faut améliorer en priorité**. Téléchargez-le aujourd'hui pour `$0` — ou contribuez du montant qui vous semble juste pour soutenir son développement — et partagez vos retours terrain.

👉 [**Télécharger l'Accès Anticipé du Classeur Excel MRP Atelier & Planification (`.xlsx`) — Gratuit / Prix Libre (`$0+`, version complète prévue : `$59`)**](https://theseusworkshop.com/l/qnojv?utm_source=github&utm_medium=GitHub%20README)

*(Envie de tester d'abord en ligne ? [**Ouvrir ici la démo web interactive gratuite**](https://hyvoid.github.io/shop-floor-mrp-kanban-excel-system/))*

---

## Logique Métier en Langage Clair : 5 Fuites de Marge Cachées que ce Classeur Élimine

La plupart des PME industrielles ne perdent pas de marge faute de commandes, mais à cause de **cinq angles morts opérationnels** entre la fabrication amont et l'assemblage final :

### 1. Le piège du « Kit complet à 95 % » (Pourquoi une pièce à `$2` bloque une commande à `$5 000`)

* **La réalité :** En assemblage, c'est tout ou rien. Si un châssis soudé nécessite 15 pièces et que 14 sont au poste, votre capacité réelle à le terminer est de **0 %, pas 93 %**. Planifier uniquement à partir des produits finis garantit presque de découvrir une entretoise manquante une fois le soudeur déjà affecté.
* **Comment le classeur corrige cela (Éclatement BOM) :** Saisissez la quantité d'ensembles prévue et le moteur la décompose automatiquement en chaque pièce enfant requise, signalant les manquants *avant* d'engager la main-d'œuvre.

### 2. L'illusion du « En stock sur le papier » (Doubles réservations entre équipes)

* **La réalité :** Un tableur basique n'affiche que le stock total dans le bâtiment. Si vous avez `100 platines` en rayon, que l'équipe du matin a besoin de `60` et celle de l'après-midi de `60`, une feuille classique dira que tout va bien (`60 <= 100`) — jusqu'à l'arrêt de l'après-midi.
* **Comment le classeur corrige cela (Calcul du stock net engagé) :** Le modèle soustrait du stock physique les pièces déjà réservées aux équipes précédentes ou chargées sur chariots, affichant votre **véritable stock net disponible**.

### 3. Traiter les machines amont comme un distributeur instantané (Capacité perdue en changements urgents)

* **La réalité :** Les lasers, poinçonneuses CNC et presses plieuses demandent du temps de réglage, de changement d'outils et d'imbrication de tôles. Interrompre un réglage actif pour fabriquer en urgence 10 supports détruit en moyenne **15 % à 30 % de la capacité quotidienne des machines**.
* **Comment le classeur corrige cela (Signaux tirés Kanban par seuil) :** Le tableur compare la demande à venir à vos stocks de sécurité et classe l'urgence (`Critical`, `Warning`, `Normal`) par machine amont — plusieurs heures avant qu'un bac ne soit vide.

### 4. Transformer les cabines de soudure en zones de stockage encombrées (Temps de recherche cachés)

* **La réalité :** Envoyer des kits incomplets en ligne encombre vos postes les plus rentables. Des soudeurs qualifiés finissent par perdre **30 à 45 minutes par poste** à chercher des pièces manquantes ou à déplacer des cadres inachevés.
* **Comment le classeur corrige cela (Contrôle de complétude et capacité chariot) :** Les listes de picking sont liées aux chariots et limites de bacs. Un chariot reste marqué `Blocked` ou `Partly Kitted` tant que le kit n'est pas complet.

### 5. Les rebuts non enregistrés qui créent un « stock fantôme »

* **La réalité :** Chaque atelier produit occasionnellement des pièces rebutées. Si un opérateur jette 4 pièces et en reprend 4 dans le bac Kanban sans le noter, votre stock informatique dérive. En quelques semaines, Excel affiche du stock alors que le bac est vide.
* **Comment le classeur corrige cela (Backflush automatique des rebuts) :** En enregistrant production bonne et rebuts en fin de poste, le fichier déduit la consommation théorique BOM *plus* les rebuts du stock en direct.

---

## Comparatif : Tableurs Manuels vs ERP Lourds vs Ce Système MRP Excel PME

| Dimension opérationnelle | Tableurs manuels improvisés | Abonnements ERP / MES lourds | Ce Système MRP Excel PME (Accès Anticipé) |
| :--- | :--- | :--- | :--- |
| **Mise en place & maintenance** | **Heures de dépannage `RECHERCHEV` :** Ajouter des lignes casse les formules et impose un recopiage manuel constant. | **Mois de déploiement :** Consultants coûteux, formations rigides et écrans complexes rejetés par l'atelier. | **Coller et utiliser sans maintenance :** Tableaux dynamiques natifs Microsoft 365 / Excel 2021+ qui s'étendent automatiquement. |
| **Détection des manquants** | **Arrêts en milieu de poste :** Les pièces manquantes sont découvertes au montage dans le gabarit. | **Menus surchargés :** Noyé dans plusieurs modules payants et interfaces web lentes. | **Éclatement BOM avant le poste :** Le planning se décompose en besoins pièces avant le lancement en atelier. |
| **Visibilité des encours (WIP)** | **Cécité sur une colonne :** Un total global pendant que l'équipe cherche dans les allées. | **Exige scanners & options :** Matériel et licences supplémentaires juste pour suivre des bacs. | **Suivi physique multi-étapes :** Distingue **supermarchés Kanban**, **chariots chargés** et **postes de soudure**. |
| **Priorité de fabrication amont** | **Urgences verbales :** Laser, pliage et CNC sont sans cesse interrompus par des demandes de dernière minute. | **Règles rigides :** Difficile à adapter aux changements quotidiens rapides des PME. | **Réapprovisionnement tiré automatisé :** Priorise (`Normal`, `Warning`, `Critical`) par centre de charge amont. |
| **Rebuts & fiabilité des stocks** | **Stock fantôme :** Les rebuts non déclarés faussent les soldes en quelques jours. | **Saisie administrative lourde :** Trop d'étapes découragent la déclaration terrain. | **Backflush en 60 secondes :** Les déclarations de production et rebuts actualisent le stock net en direct. |
| **Coût, valeur & confidentialité** | **Coût caché élevé :** 10+ h/semaine de bricolage et risques de retards clients. | **Abonnements coûteux et gonflés :** Des milliers d'euros/an pour des fonctions inutilisées. | **Rapport valeur-prix imbattable :** **Gratuit / Prix Libre (`$0+`) en Accès Anticipé** (version complète prévue **`$59` en une fois**) — 100 % hors ligne, zéro abonnement. |

---

## À qui s'adresse ce modèle ?

### Cas d'usage concrets par métier

* **Dirigeants de PME, chefs d'atelier et planificateurs débutants :** Remplacez tableaux blancs et post-it par un **modèle Excel simple et économique de suivi de stock et de production** qui vous indique quoi fabriquer et préparer aujourd'hui.
* **Planificateurs de production et ordonnanceurs :** Utilisez un **modèle de planification quotidienne par équipe** pour équilibrer cellules robotisées et postes MIG/TIG manuels tout en vérifiant 100 % de disponibilité pièces avant lancement.
* **Approvisionneurs, gestionnaires de stocks et acheteurs :** Exploitez un **modèle MRP léger avec éclatement BOM** pour convertir les plans d'assemblage en besoins exacts par composant en quelques secondes.
* **Responsables magasin, animateurs Lean et équipes logistique interne (petit train) :** Standardisez **emplacements Kanban**, conditionnements (SNP) et **checklists de kitting sur chariots**.
* **Chefs d'équipe soudure :** Vérifiez la disponibilité des postes en 60 secondes lors des relèves d'équipe et saisissez production réelle et rebuts sans toucher aux formules.
* **Ingénieurs méthodes et analystes opérations :** Déployez un **classeur Microsoft 365 sans macros (`zéro VBA`)**, transparent et local, qui fait le pont entre des exports ERP hebdomadaires et l'exécution quotidienne sur le terrain.

### Environnements industriels idéaux

Conçu pour la **fabrication discrète à forte diversité et faibles volumes (HMLV)** et les PME de métallerie :

* **Ateliers de soudure et métallerie** (MIG, TIG, soudure par points et cellules robotisées)
* **Ateliers de tôlerie industrielle** (découpe laser, poinçonnage, pliage sur presse CNC)
* **Fabricants de sous-ensembles pour engins agricoles, BTP et équipements lourds**
* **Sous-traitants automobiles Rang 2 / Rang 3** (emboutissage, châssis, supports structurels)
* **Fabricants de coffrets industriels, racks, remorques et charpentes métalliques**

### Limites volontaires du périmètre

Pour rester rapide, simple, économique et utilisable dès le premier jour sans lourdeur logicielle :

* **Ce qu'il est :** Un classeur tactique d'exécution atelier clé en main reliant planning d'équipe, éclatement BOM, stocks Kanban, kitting chariot et déduction des rebuts dans Microsoft Excel.
* **Ce qu'il n'est pas :** Une comptabilité générale, un ERP d'entreprise complet (SAP, NetSuite), un automate PLC/AGV ni une plateforme SCADA de capteurs temps réel.

---

## À propos de Theseus Workshop et de nos outils de décision économiques pour PME

La plupart des PME paient trop cher pour des logiciels complexes remplis de fonctions inutilisées ou perdent des heures avec des tableurs fragiles.

[**Theseus Workshop**](https://theseusworkshop.com?utm_source=github&utm_medium=GitHub%20README) conçoit des outils Excel légers et abordables selon une règle simple : **« Utilité pure. Zéro superflu. »** Chaque classeur répond à une exigence unique :

> *« Relier exactement les chiffres opérationnels essentiels afin qu'un dirigeant de PME ou un praticien puisse coller ses données et prendre une décision fiable de planification, chiffrage, tarification ou effectif en moins de 60 secondes — sans payer pour un logiciel surdimensionné. »*

### Prêt à récupérer l'Accès Anticipé ou explorer nos autres outils PME ?

* 🎁 [**Télécharger l'Accès Anticipé de ce Modèle Excel MRP Atelier & Kanban (`.xlsx`) — Gratuit / Prix Libre (`$0+`, version complète prévue : `$59`)**](https://theseusworkshop.com/l/qnojv?utm_source=github&utm_medium=GitHub%20README)
* 🖥️ [**Tester d'abord le bac à sable web interactif gratuit**](https://hyvoid.github.io/shop-floor-mrp-kanban-excel-system/)
* 💬 [**Partager vos retours de testeur et idées pour guider les prochaines mises à jour**](https://github.com/HyVoid/business-decision-toolbox/discussions/categories/ideas)
* 🧰 [**Visiter la boutique complète Theseus Workshop (theseusworkshop.com) — Modèles Excel simples et abordables pour production, chiffrage, opérations et finances**](https://theseusworkshop.com?utm_source=github&utm_medium=GitHub%20README)

---

## Détails Techniques

<details>
<summary>Pour les auditeurs techniques, praticiens Excel et partenaires industriels</summary>

<details>
<summary><strong>Architecture du classeur</strong></summary>

Le classeur est structuré en quatre modules fonctionnels et dix feuilles de calcul séparant clairement configuration, données de base, planification, moteur de calcul, exécution logistique, retour d'atelier et pilotage.

| Module | Feuille | Responsabilité |
|---|---|---|
| Système & Données de base | `01_SYS` | Paramètres centraux, seuils, listes de validation et réglages partagés |
| Système & Données de base | `02_MST_Part` | Référentiel des pièces individuelles, source de fabrication, emplacement supermarché, conditionnement et paramètres de stock |
| Système & Données de base | `03_MST_BOM` | Liens ensembles soudés / composants et quantités standard |
| Système & Données de base | `04_MST_Station` | Définition des postes robotisés/manuels et chariots affectés |
| Planification & Moteur | `05_PLN_Shift` | Planning de production par équipe |
| Planification & Moteur | `06_ENG_Demand` | Éclatement de nomenclature (BOM) et demande matière par composant |
| Exécution & Logistique | `07_INV_Super` | Stock supermarché, consommation, manquants et réapprovisionnement |
| Exécution & Logistique | `08_LOG_Trolley` | Chargement des chariots, expédition, livraison et complétude des kits |
| Retour & Contrôle | `09_ACT_Report` | Déclaration de production réelle, rebuts et suivi des écarts |
| Retour & Contrôle | `10_DSH_Board` | Taux de réalisation, disponibilité des postes, exposition aux ruptures et suivi logistique |

<details>
<summary><strong>Flux de données de bout en bout</strong></summary>

```text
01_SYS : Paramètres et Seuils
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
   Appro. Amont     Postes de Soudure
                         |
                         v
                  09_ACT_Report
                         |
                         v
                Recalcul des Stocks
                         |
                         v
                  10_DSH_Board
```

Ce schéma illustre le flux de contrôle prévu. La réconciliation réelle des stocks dépend des formules déployées, des déclarations terrain et de la qualité des données sources.

</details>

</details>

<details>
<summary><strong>Principes clés de conception</strong></summary>

1. **Séparer saisies, calculs et restitutions :** Facilite le diagnostic entre erreur de données de base, formule ou exécution physique.
2. **Utiliser des Tableaux Excel (`ListObject`) :** Des noms stables (`tbl_Part`, `tbl_BOM`, `tbl_ShiftPlan`, `tbl_Inventory`, `tbl_ProductionReport`) permettent aux références structurées de s'étendre automatiquement.
3. **Exploiter les tableaux dynamiques Microsoft 365 :** `FILTER`, `UNIQUE`, `SORT` et `XLOOKUP` génèrent les listes sans recopie manuelle ; laisser les zones de débordement dégagées.
4. **Centraliser les paramètres dans `01_SYS!D4:D13` :** Évite les constantes cachées dans les formules.
5. **Privilégier des exceptions explicites :** Toute pièce inconnue, nomenclature invalide ou rupture doit apparaître clairement et distinguer un vrai zéro d'une erreur de calcul.

</details>

<details>
<summary><strong>Module 1 — Système & Données de Base (`01_SYS` à `04_MST_Station`)</strong></summary>

<details>
<summary><strong>Feuille `01_SYS` — Paramètres et Seuils</strong></summary>

| Cellule | Paramètre | Valeur par défaut | Rôle opérationnel |
|---|---|---:|---|
| `D4` | `CFG_CURR_SYM` | `¥` | Symbole monétaire d'affichage |
| `D5` | `CFG_QTY_UNIT` | `PCS` | Unité de quantité de base |
| `D6` | `CFG_SHIFTS_PER_DAY` | `2` | Nombre d'équipes planifiées par jour |
| `D7` | `CFG_SHIFT_HOURS` | `8.0` | Heures standard par équipe |
| `D8` | `CFG_SAFE_BUFFER_PCT` | `0.15` | Marge générale de stock de sécurité |
| `D9` | `CFG_REPL_EMERG_DAYS` | `0.50` | Seuil de réapprovisionnement urgent |
| `D10` | `CFG_KIT_FULL_PCT` | `1.00` | Seuil de kit complet |
| `D11` | `CFG_KIT_WARN_PCT` | `0.80` | Seuil d'alerte partielle |
| `D12` | `CFG_TROLLEY_MAX_SNP` | `12` | Nombre maximal de bacs standard par chariot |
| `D13` | `CFG_SCRAP_TOLERANCE` | `0.02` | Tolérance de taux de rebut |

```excel
=C4:C13 & " : " & D4:D13 & " (" & E4:E13 & ")"
```

</details>

<details>
<summary><strong>Feuilles `02_MST_Part`, `03_MST_BOM` & `04_MST_Station`</strong></summary>

**Calcul du stock de sécurité et du stock maximal (`02_MST_Part`, syntaxe standard anglaise Excel) :**

```excel
=IF(A4:A503="","",
   CEILING.MATH(
      H4:H503*(1+'01_SYS'!$D$8),
      G4:G503
   )
)
```

```excel
=IF(A4:A503="","",I4:I503*2)
```

**Récupération du nom de pièce et validation de la nomenclature (`03_MST_BOM`) :**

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

```excel
=IF(A4:A1500="","",
   IF(
      ISNUMBER(MATCH(C4:C1500,'02_MST_Part'!A4:A503,0)),
      IF(G4:G1500>0,"✅ Valid BOM","❌ Quantity Must Be Positive"),
      "❌ Part Not Registered"
   )
)
```

**Dernier statut enregistré d'un chariot (`04_MST_Station`) :**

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

</details>

</details>

<details>
<summary><strong>Module 2 — Planification & Moteur de Demande (`05_PLN_Shift` & `06_ENG_Demand`)</strong></summary>

`05_PLN_Shift` saisit date, équipe, poste, ensemble, quantité planifiée et statut (`Planned`, `Released`, `Completed`). `06_ENG_Demand` éclate les besoins : pour une quantité planifiée $Q_a$ et une consommation unitaire $B_{a,p}$, le besoin brut de la pièce $p$ vaut :

$$
D_p = \sum_a Q_a B_{a,p}
$$

```excel
=PlannedAssemblyQty*QtyPerAssembly
```

Le besoin brut se distingue du réapprovisionnement net, qui intègre les stocks disponibles, réservations, entrées confirmées et ajustements.

</details>

<details>
<summary><strong>Module 3 — Stock Supermarché & Logistique (`07_INV_Super` & `08_LOG_Trolley`)</strong></summary>

**Équations clés de stock (`07_INV_Super`) :**

$$
\text{On-hand} = \text{Opening Stock} + \text{Receipts} + \text{Adjustments} - \text{Consumption}
$$

$$
\text{Net Available} = \text{On-hand} - \text{Reservations} + \text{Eligible Confirmed Inbound}
$$

Pour un besoin $R$ et un disponible $A$ :

$$
\text{Shortage} = \max(0, R - A)
$$

**Quantité de réapprovisionnement suggérée (arrondie au conditionnement SNP) :**

```excel
=LET(
   safeStock,
      XLOOKUP(A4,'02_MST_Part'!$A$4:$A$503,'02_MST_Part'!$I$4:$I$503,0),
   snp,
      XLOOKUP(A4,'02_MST_Part'!$A$4:$A$503,'02_MST_Part'!$G$4:$G$503,1),
   rawNeed,
      MAX(0,(J4+safeStock)-(I4+E4)),
   IF(rawNeed>0,CEILING.MATH(rawNeed,snp),0)
)
```

**Contrôle de complétude de kit et de capacité chariot (`08_LOG_Trolley`) :**

```excel
=LET(
   availStock,XLOOKUP(E4,'07_INV_Super'!$A$4:$A$503,'07_INV_Super'!$I$4:$I$503,0),
   kitRatio,IF(F4>0,availStock/F4,1),
   fullPct,'01_SYS'!$D$10,
   warnPct,'01_SYS'!$D$11,
   IF(kitRatio>=fullPct,"Ready",IF(kitRatio>=warnPct,"Partly","Blocked"))
)
```

```excel
=LET(
   snp,XLOOKUP(E4,'02_MST_Part'!$A$4:$A$503,'02_MST_Part'!$G$4:$G$503,1),
   boxes,CEILING.MATH(F4/snp),
   maxBoxes,'01_SYS'!$D$12,
   IF(boxes>maxBoxes,"Overload Warning","Within Capacity")
)
```

En exploitation réelle, vérifiez la disponibilité sur l'ensemble des composants du kit et la charge combinée totale du chariot.

</details>

<details>
<summary><strong>Module 4 — Déclaration de Production & Tableau de Bord (`09_ACT_Report` & `10_DSH_Board`)</strong></summary>

`09_ACT_Report` enregistre les pièces conformes ($Q_g$) et les rebuts ($Q_s$), contrôle le taux de rebut par rapport au seuil (`2%` par défaut) et calcule la consommation théorique :

$$
C_p = (Q_g + Q_s) \times B_p
$$

```excel
=IF(A4:A2000="","",
   LET(
      totalUnits,F4:F2000+G4:G2000,
      scrapRate,IF(totalUnits>0,G4:G2000/totalUnits,0),
      tolRate,'01_SYS'!$D$13,
      IF(totalUnits=0,"No Output",IF(scrapRate>tolRate,"Scrap Above Tolerance","Within Tolerance"))
   )
)
```

`10_DSH_Board` consolide le taux de réalisation du poste, le taux de kits complets, le nombre de postes bloqués, les manquants uniques, les besoins amont (Laser, Pliage, Usinage) et le classement dynamique des ruptures (`FILTER`, `SORT`, `HSTACK`, `CHOOSEROWS`).

</details>

<details>
<summary><strong>Exemple Chiffré, Cycle Quotidien, Trois Pièges & Dépannage</strong></summary>

**Exemple chiffré :** Une équipe prévoit 20 ensembles soudés, consommant chacun 4 pièces `P-1001` et 2 pièces `P-1002`.

| Donnée | Pièce P-1001 | Pièce P-1002 |
|---|---:|---:|
| Quantité d'ensembles planifiée | 20 | 20 |
| Consommation BOM par ensemble | 4 | 2 |
| Besoin brut | 80 | 40 |
| Stock net disponible éligible | 70 | 50 |
| Manquant initial | 10 | 0 |

Avec un conditionnement standard (`SNP`) de 10 unités pour `P-1001`, le déficit immédiat correspond à 1 bac standard (à ajuster selon le stock de sécurité et les autres postes). Si 18 ensembles bons et 1 rebut sont ensuite déclarés, la consommation théorique complète est de $19 \times 4 = 76$ unités pour `P-1001` et $19 \times 2 = 38$ unités pour `P-1002`.

**Trois pièges classiques à éviter :**
1. **Un solde positif global ne prouve pas la faisabilité :** Vérifiez toujours le stock *net* disponible après réservations.
2. **Une ligne prête ne fait pas un kit complet :** Une seule petite pièce manquante bloque le poste.
3. **Une déclaration en double fausse les stocks :** Utilisez des identifiants uniques de rapport avant toute déduction.

**Cycle quotidien en 5 étapes :** (1) Saisir et valider le planning avant le poste → (2) Contrôler les manquants et lancer les réapprovisionnements amont → (3) Préparer les chariots complets et vérifier la capacité → (4) Déclarer production bonne et rebuts → (5) Analyser le tableau de bord et ajuster les écarts physiques documentés.

**Compatibilité & dépannage rapide :** Conçu pour **Microsoft 365** ou **Excel 2021+** (~500 pièces / ~50 ensembles par défaut, jusqu'à 2 000 pièces / 500 ensembles). En cas de `#SPILL!`, libérez les cellules qui bloquent la zone de débordement sans supprimer la formule mère. Modifiez toujours les paramètres uniquement dans `01_SYS`.

</details>

</details>

---

## Autres Outils de Décision Excel Abordables pour PME par Theseus Workshop

Si ce classeur en Accès Anticipé vous a fait gagner du temps à l'atelier, découvrez notre collection complète de modèles Excel simples et prêts à l'emploi — ou [**visitez la boutique Theseus Workshop**](https://theseusworkshop.com?utm_source=github&utm_medium=GitHub%20README) :

### Production, Stocks & Chaîne Logistique

* [**manufacturing-capacity-planning-template**](https://github.com/HyVoid/manufacturing-capacity-planning-template) — *Votre capacité main-d'œuvre est-elle utilisée efficacement ou faut-il ajuster les effectifs et horaires ?* Transforme plans de production et données sociales en taux de charge et décisions d'effectifs.
* [**landed-cost-calculator-excel**](https://github.com/HyVoid/landed-cost-calculator-excel) — *Pourquoi le coût rendu par SKU diverge-t-il des factures de fret et où s'érode la marge ?* Réconcilie et audite la répartition du fret, des droits et coûts logistiques.
* [**warehouse-billing-excel-template**](https://github.com/HyVoid/warehouse-billing-excel-template) — *Vos refacturations d'entreposage sont-elles exactes et auditables ?* Convertit stockage, manutention et transport en relevés clients transparents.
* [**cin7-excel-reporting-template**](https://github.com/HyVoid/cin7-excel-reporting-template) — *Que révèlent réellement vos données opérationnelles Cin7 ?* Transforme les exports Cin7 en indicateurs clairs de performance.

### Chiffrage, Appels d'Offres & Trésorerie Projets

* [**commercial-hvac-plumbing-bid-estimator**](https://github.com/HyVoid/commercial-hvac-plumbing-bid-estimator) — *Quel est un prix d'offre défendable et auditable pour un projet CVC/plomberie ?* Estime et suit les coûts du métré jusqu'au devis final.
* [**Schedule-Driven-Construction-Cash-Curve-Workbook**](https://github.com/HyVoid/Schedule-Driven-Construction-Cash-Curve-Workbook) — *Comment évolueront la trésorerie et l'avancement de votre chantier ?* Convertit plannings et postes de coûts en courbes en S automatisées.
* [**project-time-tracking-excel-template**](https://github.com/HyVoid/project-time-tracking-excel-template) — *Quels projets actifs dérapent en temps, coût ou marge ?* Analyse l'allocation des heures et la rentabilité du portefeuille.

### Effectifs, Plannings & Performance d'Équipe

* [**workforce-planning-payroll-excel-dashboard**](https://github.com/HyVoid/workforce-planning-payroll-excel-dashboard) — *Quels services consomment leur capacité annuelle trop vite avant l'explosion des heures supplémentaires ?* Consolide masse salariale, heures contractuelles et utilisation.
* [**crew-scheduling-excel-template**](https://github.com/HyVoid/crew-scheduling-excel-template) — *Vos équipes actuelles peuvent-elles absorber les décalages de chantiers ?* Prévoit besoins d'équipes et écarts d'effectifs sur 12 mois.
* [**employee-performance-dashboard-excel**](https://github.com/HyVoid/employee-performance-dashboard-excel) — *Quels projets ou collaborateurs nécessitent une intervention avant les échéances ?* Relie planification annuelle, suivi d'exécution et évaluations pondérées.

### Restauration, Immobilier & Opérations Spécialisées

* [**Caf-audit-tool-for-efficient-reviews**](https://github.com/HyVoid/Caf-audit-tool-for-efficient-reviews) — *Quelle faille opérationnelle fait perdre le plus de chiffre d'affaires à votre café ?* Convertit les audits en score pondéré, estimation de pertes et plan d'action.
* [**Restaurant-Menu-Configuration-Modifier-Pricing-Toolkit**](https://github.com/HyVoid/Restaurant-Menu-Configuration-Modifier-Pricing-Toolkit) — *Des erreurs cachées sur les suppléments et formats réduisent-elles votre marge ?* Centralise cartes, règles de suppléments et données prêtes pour la caisse.
* [**rental-property-management-excel-template**](https://github.com/HyVoid/rental-property-management-excel-template) — *Quels logements locatifs perdent des revenus par vacance non détectée ?* Transforme les réservations en suivi d'occupation et alertes de rotation.
* [**hoa-budget-accounting-spreadsheet**](https://github.com/HyVoid/hoa-budget-accounting-spreadsheet) — *Les fonds de copropriété sont-ils correctement alloués et maîtrisés ?* Catégorise les opérations et génère des rapports d'écarts budgétaires.
* [**homeowner-management-excel-template**](https://github.com/HyVoid/homeowner-management-excel-template) — *Quel est le coût réel global de votre propriété ?* Regroupe prêt, charges, entretien et travaux d'amélioration.
* [**wedding-planner**](https://github.com/HyVoid/wedding-planner) — *Quelles tâches, prestataires et dépenses de mariage coordonner ?* Pilote rétroplanning, checklists et budget de bout en bout.

---

## Retours d'Accès Anticipé, Questions & Mises à Jour

Parce que ce classeur est en **phase initiale de développement** et évolue activement vers notre **version complète PME à `$59`**, votre retour terrain est précieux. Qu'il s'agisse d'un cas particulier de formule, d'une règle à adapter ou d'une fonctionnalité qui ferait gagner du temps à votre équipe, n'hésitez pas à nous écrire :

* **Questions et aide à l'utilisation :** [Ouvrir une discussion](https://github.com/HyVoid/business-decision-toolbox/discussions/categories/questions)
* **Retours Accès Anticipé & idées d'évolution :** [Partager une idée pour les futures mises à jour](https://github.com/HyVoid/business-decision-toolbox/discussions/categories/ideas)
* **Mises à jour produit et feuille de route :** [Suivre les nouveautés](https://github.com/HyVoid/business-decision-toolbox/discussions/categories/product-updates)
* **Bugs techniques :** Utilisez le formulaire **Report a bug** dans l'onglet *Issues* de ce dépôt en précisant la version, l'onglet concerné, le résultat attendu vs observé et des étapes reproductibles.

Ne soumettez jamais de vrais ordres de fabrication, références clients, tarifs fournisseurs, plans d'usine ou nomenclatures confidentielles. Utilisez uniquement des codes fictifs et un petit jeu d'essai synthétique.

## Confidentialité et Traitement des Données

Veuillez utiliser exclusivement des données fictives ou anonymisées lors de tout signalement. Ne publiez jamais de classeurs réels, données clients, fournisseurs, salariés, production, paie ou transactions, ni identifiants ou captures d'écran contenant des informations sensibles dans les issues ou discussions publiques GitHub.

Pour les outils dans le navigateur, ne déduisez pas les modalités de stockage ou de transmission à partir de la seule interface. En cas de doute, testez uniquement avec des données synthétiques.

## Licence

Ce projet est distribué sous licence **Apache License 2.0**. Consultez le fichier `LICENSE` du dépôt pour les conditions complètes.
