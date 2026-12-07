# Shop-Floor Material Flow Control System: Excel MRP Template, BOM Explosion & Kanban Inventory Tracker

<img width="1920" height="790" alt="image" src="https://github.com/user-attachments/assets/a63af286-1115-4c2c-aa06-6d7e04aba1e4" />

[![License: Apache 2.0](https://img.shields.io/badge/License-Apache%202.0-blue.svg)](https://www.apache.org/licenses/LICENSE-2.0)
![Stage: Early Access ($0+ PWYW) | Future: Forever-Free Core + Optional Pro](https://img.shields.io/badge/Early%20Access-%240%2B%20PWYW%20%7C%20Future%3A%20Forever--Free%20%2B%20Pro-10B981)
![Format: Microsoft Excel (.xlsx) + Interactive Workflow Demo](https://img.shields.io/badge/Format-Excel%20(.xlsx)%20%2B%20Workflow%20Demo-217346)
![Compatibility: Excel 2021+ & Microsoft 365](https://img.shields.io/badge/Compatibility-Excel%202021%2B%20%26%20M365%20Dynamic%20Arrays-2251FF)
![Category: Lean Manufacturing MRP & WIP Tracker](https://img.shields.io/badge/Category-Lean%20Manufacturing%20MRP%20%26%20WIP--Tracker-0A66C2)

**Shop-Floor Material Flow Control System** is a lightweight, macro-free **Excel MRP template**, **BOM explosion calculator**, and **Kanban inventory & WIP control workbook** built for small and midsize (SMB) metal fabrication and welding workshops. Instead of acting as a static stock ledger that only reveals shortages after a welder stops working, it translates daily shift schedules into component-level **Bill of Materials (BOM) demand**, **Kanban supermarket replenishment priorities**, **line-side trolley kitting checklists**, and **shift scrap backflushing** inside native Microsoft Excel 2021+ / Microsoft 365.

Designed for shop owners, production planners, material controllers, and welding supervisors managing high-mix batch fabrication (around 50 assemblies and 500 individual parts), the workbook keeps all calculation logic transparent and 100% offline with zero VBA macros.

> **Try the workflow:** [Open the interactive workflow demo](https://hyvoid.github.io/shop-floor-mrp-kanban-excel-system/) — Explore a representative shift-planning and BOM shortage workflow in your browser using pre-loaded welding shop sample data. This browser trial demonstrates the problem-solving process; it does not include the full multi-sheet analysis, master-data management, or offline reporting capabilities of the Excel workbook.
>
> **Use the Excel workbook:** [Get Early Access on Theseus Workshop (`$0+` PWYW, `.xlsx`)](https://theseusworkshop.com/l/qnojv?utm_source=github&utm_medium=GitHub%20README) — Download the complete offline Excel workbook immediately, or review the edition and access options below (including the 24-hour Google Sheets link request via GitHub Discussions).

---

## Browser Demo vs. Free Core (Early Access) vs. Planned Pro Edition at a Glance

All workbook editions address the same shop-floor material flow problem and share the same core calculation logic and daily closed-loop workflow. The **Browser Demo** is a guided trial experience to help you inspect the decision process before downloading; the **Early Access / Forever-Free Core workbook** provides the complete core material-planning system in offline Excel; and the **Planned Pro Edition** (upcoming on the same storefront page) is planned to extend the same core workflow with additional day-to-day convenience, expanded capacity, and time-saving polish.

| Capability / Component | Browser Demo (GitHub Pages) | Free Core — Early Access (`.xlsx`) | Planned Pro Edition (`.xlsx`, Upcoming) |
|---|:---:|:---:|:---:|
| **Best For** | Exploring a representative planning flow before downloading | Running the complete daily MRP, BOM, Kanban, and kitting workflow in real operations | Teams wanting extra day-to-day convenience, extended capacity, and time-saving polish |
| **Role in Product System** | Interactive workflow trial (not a full workbook edition) | Full core Excel workbook (permanently free core workflow) | Optional paid upgrade built on the same core model |
| **Privacy & Offline Use** | Runs in browser with sample/trial inputs (use synthetic data only) | 100% offline local Excel file; zero VBA macros or cloud lock-in | 100% offline local Excel file; zero VBA macros or cloud lock-in |
| **Save & Reuse Your Own Data** | Representative browser session only | Full local saving, reuse, and ongoing shift history | Full local saving, reuse, and ongoing shift history |
| **Central Setup & Master Data (`01_SYS` – `04_MST_Station`)** | Pre-loaded welding shop sample scenario | Included (~500 parts, ~50 assemblies, ~15–20 stations baseline) | Included (planned extended capacity) |
| **Shift Planning & BOM Explosion (`05_PLN_Shift`, `06_ENG_Demand`)** | Representative schedule-to-demand walkthrough | Included (dynamic array BOM explosion and net availability checks) | Included |
| **Kanban Supermarket & Replenishment (`07_INV_Super`)** | Simplified shortage preview | Included (multi-stage stock netting, safety stock, SNP rounding, upstream priority) | Included |
| **Trolley Kitting & Dispatch Gate (`08_LOG_Trolley`)** | Basic workflow preview | Included (SPQ-based kitting readiness, `Ready` / `Partly` / `Blocked`, capacity checks) | Included |
| **Shift Output, Scrap Backflush & Dashboard (`09_ACT_Report`, `10_DSH_Board`)** | Illustrative view only | Included (good output + scrap backflush and one-screen operations dashboard) | Included |
| **Extended Convenience & Time-Saving Polish** | — | — | Planned additions (to be documented upon release) |

### Current Commercial Offers & Delivery Options

- **Early Access Commercial Offer (Current):** Available now at **`$0+` (Pay What You Want)** via the [**Theseus Workshop Product Page**](https://theseusworkshop.com/l/qnojv?utm_source=github&utm_medium=GitHub%20README). Enter `0` to download free or contribute what feels fair to support ongoing updates and receive automatic update notifications.
- **Future Two-Edition Structure (Same Storefront Page):** When the full release ships, the **Forever-Free Core Edition** will remain permanently free on the same product page to solve the complete core shop-floor planning decision, alongside the optional **Pro Edition (planned `$59` one-time purchase, no subscription)**.
- **Alternative Delivery Route (24-Hour Google Sheets Copy Link):** If checking out on the storefront is not convenient, post your **email address** and **this repository name (`shop-floor-mrp-kanban-excel-system`)** in [**GitHub Discussions**](https://github.com/HyVoid/business-decision-toolbox/discussions/categories/questions) to receive a free downloadable Google Sheets link within 24 hours.
- **Compatibility Note:** The workbook calculation engine relies on native **Microsoft Excel 2021+ / Microsoft 365 dynamic array functions** (`XLOOKUP`, `LET`, `FILTER`, `HSTACK`, `CHOOSEROWS`) to remain macro-free. If you use the Google Sheets delivery route, **download the file as `.xlsx` and open it in desktop Microsoft Excel**; opening it online in Google Sheets may display `#NAME?` formula warnings.

---

## What It Helps You Track

Before a shift starts, shop-floor teams need clear answers to six recurring material-control questions. The table below maps each operational problem to the workbook module that handles it and the decision it supports. *(Note: The Browser Demo illustrates a simplified subset of this sequence; full multi-sheet tracking runs in the Excel workbook.)*

| Daily Shop-Floor Problem | Workbook Module & Control Logic | Output or Decision Supported |
|---|---|---|
| **Welders stand idle because a single small bracket is missing** | **Multi-Level BOM Explosion & MRP Engine (`05_PLN_Shift`, `06_ENG_Demand`)** — Multiplies planned shift assemblies by every child component in the Bill of Materials. | Identifies component-level shortages *before* labor is assigned to a welding station. |
| **Parts show "in stock" on paper, but operators cannot find them** | **WIP Location & Kanban Bin Tracker (`02_MST_Part`, `07_INV_Super`)** — Separates total inventory across supermarket locations, active allocations, loaded trolleys, and stations. | Shows true net available stock and exact physical storage addresses instead of one lump-sum warehouse count. |
| **Laser cutters and press brakes are disrupted by mid-shift rush orders** | **Threshold-Based Replenishment Priority (`07_INV_Super`)** — Compares upcoming shift demand against net supermarket balances, safety stock, and standard package quantities (SNP). | Generates prioritized upstream restock lists (`Urgent`, `Replenish`, `Normal`) grouped by Laser, Bending, and Machining. |
| **Material handlers push incomplete kits to welding booths** | **Trolley Kitting Checklist & Dispatch Gate (`08_LOG_Trolley`)** — Evaluates kit readiness against configured thresholds and checks standard packaging box counts against trolley capacity. | Flags every load as `Ready`, `Partly`, or `Blocked` and warns on trolley overload before dispatch. |
| **Unlogged welding scrap creates phantom inventory** | **Actual Output & Scrap Backflush Log (`09_ACT_Report`)** — Records accepted assemblies and scrapped units against the matched shift plan and checks configured scrap tolerances. | Deducts both finished assemblies and scrap-driven component consumption from supermarket balances at shift end. |
| **Supervisors lack a fast pre-shift and end-of-shift status view** | **Shop-Floor Operations Dashboard (`10_DSH_Board`)** — Consolidates shift attainment, kit-readiness rates, blocked stations, shortage counts, and ranked component bottlenecks. | Supports daily shift handover and expediting decisions from a single filtered view without manual formula dragging. |

---

## Quick Start Workflow

The workbook turns daily shop-floor material control into a four-step closed loop inside Microsoft Excel:

### Step 1: Configure Workshop Rules & Thresholds (`01_SYS`)
Enter your baseline shop parameters in the central setup sheet: shifts per day, hours per shift, safety-stock buffer percentage, emergency replenishment trigger, kit-readiness thresholds, maximum packaging boxes per trolley, and scrap tolerance. Downstream MRP, replenishment, and readiness formulas read directly from these cells.

### Step 2: Populate Parts, BOM Recipes & Welding Stations (`02_MST_Part`, `03_MST_BOM`, `04_MST_Station`)
Paste your component master list (part numbers, upstream fabrication source such as Laser, Bending, or Machining, supermarket bin location, standard package quantity, and daily consumption baseline), your welding assembly BOM relationships, and your station-to-trolley assignments. Built-in validation flags unregistered part IDs, non-positive quantities, and incomplete master records.

### Step 3: Enter the Shift Schedule to Generate Shortages & Kitting Lists (`05_PLN_Shift` → `06_ENG_Demand`, `07_INV_Super`, `08_LOG_Trolley`)
Enter the production date, shift, target welding station, assembly ID, and planned quantity. The workbook automatically explodes the plan into child-part demand, nets requirements against available supermarket balances, ranks upstream replenishment needs by fabrication source, and builds trolley kitting checklists with readiness and capacity checks.

### Step 4: Log Actual Shift Output & Scrap to Refresh Tomorrow's Balances (`09_ACT_Report` → `10_DSH_Board`)
At shift end, record actual good assemblies and scrapped units per completed job. The workbook calculates plan variance, flags scrap rates exceeding tolerance, backflushes component consumption to update live balances, and refreshes the operations dashboard for the next shift.

> **Browser Demo vs. Excel Workbook Scope:** In the [**interactive browser demo**](https://hyvoid.github.io/shop-floor-mrp-kanban-excel-system/), you can step through a pre-loaded version of Step 3 (testing how shift quantities translate into BOM demand, shortages, and kitting status). Maintaining your own part master, multi-assembly BOM tables, physical inventory adjustments, shift history, and full closed-loop backflushing requires the offline Excel workbook.

---

## The Business Logic & Methodology

### The Industry Logic Behind Shop-Floor Material Flow (and 5 Costly Blind Spots)

> **Operational principle:** Discrete assembly is all-or-nothing. A welding shop rarely stops because total warehouse stock is zero—it stops because synchronized, kitted component availability was never verified against competing shift demands before work was released to the floor.

Most small and midsize workshops experience recurring bottlenecks not from a lack of customer orders, but from five structural blind spots between upstream fabrication and final welding assembly:

#### 1. The "95% Complete Kit" Trap
- **What happens in practice:** A shift is scheduled strictly from finished-goods orders. As an illustrative example, if a welded frame requires 15 distinct components and 14 are sitting at the booth, the welder still cannot finish the frame.
- **Why the common approach fails:** Tracking readiness by total part count or finished-order status treats a missing small bracket as minor, when assembly readiness is actually **0%**, not 93%.
- **The consequence:** Welders clock onto a job, set up fixtures, and then stand idle waiting for one missing bushing or gusset.
- **How the workbook addresses it:** `06_ENG_Demand` explodes every planned assembly into all required child components before shift release, exposing single-part blockers early.

#### 2. The "In Stock on Paper" Illusion (Double-Booking Across Shifts)
- **What happens in practice:** A basic stock sheet shows total physical inventory on the shelf. As an illustrative example, if 100 base plates are in stock, Morning Shift Job A requires 60, and Afternoon Shift Job B requires 60, checking each job separately makes both appear covered ($60 \le 100$).
- **Why the common approach fails:** Comparing individual jobs against gross on-hand stock ignores material already committed to other active shifts, stations, or loaded trolleys.
- **The consequence:** The afternoon shift runs dry mid-batch despite appearing "in stock" during morning planning.
- **How the workbook addresses it:** `07_INV_Super` separates physical on-hand stock from reservations and calculates **net available stock**, preventing the same shelf units from being promised twice.

#### 3. Treating Upstream Machines Like an Instant ATM
- **What happens in practice:** A supervisor discovers an empty Kanban bin mid-shift and demands an immediate rush batch of 10 brackets from the laser cutter or press brake.
- **Why the common approach fails:** Upstream sheet-metal machines require tooling changeovers, nesting, and setup time; without advance threshold alerts, upstream work is driven by verbal firefighting rather than planned pull signals.
- **The consequence:** Breaking into active setups to run tiny emergency batches erodes machine utilization and triggers cascading delays for other assemblies.
- **How the workbook addresses it:** `07_INV_Super` compares upcoming shift demand against safety-stock buffers and groups replenishment priorities (`Urgent`, `Replenish`, `Normal`) by upstream work center (`Laser`, `Bending`, `Machining`) rounded to standard packaging multiples.

#### 4. Turning Welding Booths into Cluttered Staging Aisles
- **What happens in practice:** Material handlers push partial kits to welding cells just to keep carts moving when one or two parts are still missing.
- **Why the common approach fails:** Without a formal kit-readiness gate, work-in-process piles up inside high-value welding cells rather than staying controlled in the supermarket.
- **The consequence:** Skilled welders spend productive shift time searching for missing pieces, moving half-finished frames, and re-handling materials.
- **How the workbook addresses it:** `08_LOG_Trolley` treats each trolley as a tracked task container with explicit kit-readiness states (`Ready`, `Partly`, `Blocked`) and packaging-capacity checks before dispatch.

#### 5. Phantom Inventory from Unrecorded Scrap
- **What happens in practice:** During a shift, an operator scraps 4 brackets during setup or welding and grabs 4 replacements from the nearby Kanban rack without logging the extra pull.
- **Why the common approach fails:** Standard production logs often record only good finished output, ignoring component consumption caused by weld rejects or setup scrap.
- **The consequence:** Book inventory drifts upward relative to physical bins until the spreadsheet reports stock on hand while the physical rack sits empty.
- **How the workbook addresses it:** `09_ACT_Report` explicitly captures both good assemblies and scrap quantities, monitors scrap against configured tolerances, and backflushes total theoretical consumption into live supermarket balances.

---

### Why Understanding Material Flow Is Easy — But Applying It Yourself Breaks Down

On paper, calculating material requirements sounds simple: *multiply planned assemblies by BOM quantities and subtract current stock*. In a live fabrication shop, that simple formula breaks down quickly because multiple operational variables interact simultaneously across shifts, stations, and containers:

| Interacting Factor | What Goes Wrong in a DIY Spreadsheet / Manual Process | How This Workbook Handles It |
|---|---|---|
| **Shared child parts across multiple assemblies and stations** | Simple row-level lookups fail to aggregate the same bracket across multiple active welding cells, hiding cumulative shortages. | `06_ENG_Demand` links shift plans to multi-row BOM tables and aggregates gross demand per part across the selected planning scope. |
| **Dynamic rows & broken formula ranges** | Adding new parts, BOM lines, or daily shifts requires dragging `VLOOKUP` formulas manually, leading to missed rows or `#REF!` errors. | Uses Excel Tables and native Microsoft 365 / Excel 2021+ dynamic arrays (`XLOOKUP`, `LET`, `FILTER`, `SORT`) so calculation ranges expand automatically. |
| **Standard Package Quantities (SNP) & safety buffers** | Ordering exact net shortages (e.g., 7 units) conflicts with physical tote sizes and leaves zero buffer for replenishment lead time. | `02_MST_Part` and `07_INV_Super` apply configured safety-stock buffers and round replenishment recommendations up to SNP multiples via `CEILING.MATH`. |
| **Kit-level completeness vs. single-part stock** | Marking a line item "available" does not confirm whether all components needed for a station's trolley are ready or whether the combined load fits the cart. | `08_LOG_Trolley` evaluates readiness against configured thresholds (`01_SYS!D10:D11`) and tracks packaging boxes against trolley capacity (`01_SYS!D12`). |
| **Upstream work-center handoffs** | A flat shortage list forces planners to manually sort which missing parts belong to Laser, Bending, or CNC Machining. | `07_INV_Super` and `10_DSH_Board` pull manufacturing source from the part master and summarize replenishment demand by upstream source. |
| **Output reporting, scrap & duplicate entries** | Re-entering or mismatching shift reports silently deducts inventory twice or fails to link back to the original shift plan. | `09_ACT_Report` matches reports via composite plan keys, flags scrap above tolerance, and enforces validation rules before consumption updates stock. |

---

### Everyday DIY Spreadsheets vs. Heavy ERP / MES vs. This Workbook

| Real-World Challenge | Ad-Hoc DIY Spreadsheets | Heavy Cloud ERP / MES Suites | This SMB Excel Workbook |
|---|---|---|---|
| **Setup & Formula Maintenance** | Flexible at first, but adding parts or BOM lines frequently requires manual formula dragging and debugging broken references. | Structured database, but often requires lengthy implementation, consultant configuration, and rigid multi-screen workflows. | Structured 10-sheet architecture using native dynamic arrays and centralized parameters in `01_SYS`; no VBA macros to maintain. |
| **Pre-Shift Shortage Detection** | Often checked manually per order or discovered mid-shift when a component bin runs dry. | Supports full MRP runs, though daily shift adjustments can be buried across multiple modules. | Explodes daily shift plans into child-part demand and nets against supermarket availability prior to station release. |
| **WIP & Bin Visibility** | Typically tracks one lump-sum warehouse balance without separating supermarket stock, committed allocations, and trolley loads. | High visibility when paired with barcode scanners, hardware terminals, and per-seat licenses. | Separates physical on-hand stock, commitments, Kanban locations, and trolley dispatch states within standard Excel. |
| **Upstream Fabrication Prioritization** | Relies on whiteboards, walk-overs, and verbal rush requests to laser, bending, and machining teams. | Offers detailed scheduling engines that can be over-complex for rapid daily changes in small job shops. | Groups threshold-based replenishment signals (`Normal`, `Replenish`, `Urgent`) by upstream fabrication source. |
| **Shift Scrap & Stock Synchronization** | Scrap is frequently unlogged or reconciled only during periodic physical counts. | Enforces transaction logging, though multi-step screens can slow down floor operators. | Single-sheet shift reporting (`09_ACT_Report`) records good output and scrap together to backflush theoretical usage and flag anomalies. |
| **Cost & Control Boundaries** | Free to start, but high ongoing manual effort and fragile logic as part counts grow. | Recurring license and implementation costs geared toward larger or multi-plant operations. | Offline `.xlsx` with zero subscriptions: **Early Access `$0+` PWYW** today; permanently **Forever-Free Core** + optional **planned `$59` one-time Pro**; leaves physical discipline and machine telemetry to floor management or future MES. |

---

## Who It Is Built For & Supported Scenarios

### Intended Roles
- **Small Factory Owners & Job-Shop Managers:** Replace whiteboards, sticky notes, and fragmented stock sheets with a structured daily material-control routine.
- **Production Planners, Schedulers & Dispatchers:** Balance daily targets across robotic welding cells and manual MIG/TIG stations while verifying component readiness before release.
- **Material Planners, Inventory Controllers & Buyers:** Convert assembly schedules into child-part demand and prioritized upstream replenishment signals.
- **Warehouse Supervisors, Lean Practitioners & Milk-Run Teams:** Standardize Kanban supermarket locations, standard pack quantities (SNP), and trolley kitting checklists.
- **Welding Foremen & Shift Supervisors:** Review station readiness during shift handovers and log actual output and scrap without editing formulas.
- **Operations Analysts & Industrial Engineers:** Use a transparent, macro-free Excel dynamic-array model to bridge weekly ERP exports with fast-moving daily shop-floor execution.

### Supported Manufacturing Environments
Built for **High-Mix, Low-Volume (HMLV) discrete manufacturing** and small-to-midsize batch fabrication workshops:
- Welding and metal fabrication job shops (MIG, TIG, Spot, and Robotic Welding Cells)
- Sheet-metal fabrication workshops (Laser Cutting, Turret Punching, CNC Press Brake Bending)
- Heavy equipment, agricultural, and construction machinery sub-assembly plants
- Automotive Tier-2 / Tier-3 stamping, frame, and structural bracket suppliers
- Custom industrial enclosures, racks, trailers, and structural steel fabricators

### Honest Scope Boundaries: What Excel Solves vs. What It Does Not
For workshops managing roughly **50 assemblies and 500 individual parts**, the primary bottleneck is usually daily scheduling and material translation logic rather than database scale. Keep these boundaries in mind when evaluating fit:

- **Solved cleanly by this Excel workbook:** Part master and supermarket location tracking, lightweight parent-child assembly BOMs, daily shift scheduling, BOM demand explosion, net shortage calculation, upstream replenishment priority lists, trolley kitting manifests, shift output/scrap reporting, and one-screen operations dashboards.
- **Requires shop-floor management discipline (not software):** Physical supermarket and station layout, milk-run walking routes, operator consistency in recording scrap and receipts, resolving conflicting customer order priorities, and managing physical machine uptime.
- **Requires ERP, MES, or automation instead:** Direct PLC/IoT telemetry from laser cutters or welding robots, automated AGV dispatch, high-concurrency multi-plant transactional databases, and statutory general-ledger accounting.

---

## Technical Details

<details>
<summary>Expand for workbook architecture, data flow, formula reference, validation rules, and implementation notes</summary>

> **Edition & Demo Technical Note:** The architecture below documents the 10-worksheet core workbook structure included in the current **Early Access / Forever-Free Core** Excel release. The **GitHub Pages Browser Demo** implements a simplified, pre-loaded front-end walkthrough of selected planning and shortage steps for browser evaluation and does not replicate the full 10-sheet Excel workbook or its Excel Table/dynamic-array engine. Any additional helper sheets or convenience modules introduced in the future **Pro Edition** will be documented explicitly here upon release.

<details>
<summary><strong>Workbook Architecture</strong></summary>

The proposed workbook contains four functional modules and ten worksheets. Each worksheet has a defined responsibility, separating configuration, master data, planning, calculations, logistics execution, feedback, and monitoring.

| Module | Worksheet | Responsibility |
|---|---|---|
| System & Master Data | `01_SYS` | Central operating parameters, thresholds, validation dictionaries, and shared settings |
| System & Master Data | `02_MST_Part` | Individual-part master data, manufacturing source, supermarket location, packaging, and stock parameters |
| System & Master Data | `03_MST_BOM` | Welding-assembly-to-part relationships and standard component consumption |
| System & Master Data | `04_MST_Station` | Robot/manual station definitions and trolley assignments |
| Planning & Engine | `05_PLN_Shift` | Shift-level production schedule |
| Planning & Engine | `06_ENG_Demand` | BOM explosion and component-level material demand |
| Execution & Logistics | `07_INV_Super` | Supermarket inventory, consumption, shortages, and replenishment |
| Execution & Logistics | `08_LOG_Trolley` | Trolley loading, dispatch, delivery, and kit readiness |
| Feedback & Control | `09_ACT_Report` | Actual output, scrap, and production reporting |
| Feedback & Control | `10_DSH_Board` | Production attainment, station readiness, shortage exposure, and logistics monitoring |

<details>
<summary><strong>End-to-End Data Flow</strong></summary>

```text
01_SYS: Parameters and Thresholds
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
     Upstream Supply   Welding Stations
                         |
                         v
                  09_ACT_Report
                         |
                         v
                  Inventory Recalculation
                         |
                         v
                  10_DSH_Board
```

The diagram represents the intended control flow. Actual inventory reconciliation depends on the implemented formulas, the transaction records maintained by operators, and the validation of source data.

</details>

</details>

<details>
<summary><strong>Core Design Principles</strong></summary>

<details>
<summary><strong>1. Separate inputs, calculations, and outputs</strong></summary>

Master data and operational inputs are maintained in designated worksheets. Calculation sheets derive material requirements and control states. Monitoring sheets present the resulting operational picture.

This separation makes it easier to identify whether an issue originates in source data, a calculation, or a physical execution process.

</details>

<details>
<summary><strong>2. Use Excel Tables for expanding records</strong></summary>

Operational transaction lists should use Excel Tables (`ListObject`) with stable table names such as `tbl_Part`, `tbl_BOM`, `tbl_ShiftPlan`, `tbl_Inventory`, and `tbl_ProductionReport`.

Structured references are preferred for row-level aggregation because they expand with the table. The names above are recommended implementation conventions; the specification does not establish that a finished workbook already contains these exact table names.

</details>

<details>
<summary><strong>3. Use dynamic arrays for generated lists</strong></summary>

Microsoft 365 functions such as `FILTER`, `UNIQUE`, `SORT`, and `XLOOKUP` can generate and transform lists without manually copying formulas down every row.

Dynamic-array formulas must be placed where their spill ranges remain unobstructed. Scalar aggregation functions such as `SUMIFS` and `COUNTIFS` should use structured references where appropriate.

</details>

<details>
<summary><strong>4. Centralize operational parameters</strong></summary>

Thresholds, buffers, and other business rules should be maintained in the configuration layer rather than duplicated as unexplained constants across the workbook.

The supplied design maps key parameters to `01_SYS!D4:D13`. Formulas should reference those configured values consistently, and parameter changes should be tested against the affected calculations.

</details>

<details>
<summary><strong>5. Prefer explicit exceptions over silent assumptions</strong></summary>

Missing part registrations, invalid BOM relationships, incomplete location data, and unavailable material should produce recognizable exception states.

A missing or invalid record must not be silently interpreted as confirmed availability. An operational status should distinguish an actual zero from a value that cannot be calculated reliably.

</details>

</details>

<details>
<summary><strong>Module 1 — System & Master Data</strong></summary>

<details>
<summary><strong>Sheet `01_SYS` — Parameters and Thresholds</strong></summary>

This worksheet defines the shared configuration used by downstream calculations.

| Cell | Parameter | Default in specification | Operational purpose |
|---|---|---:|---|
| `D4` | `CFG_CURR_SYM` | `¥` | Currency presentation symbol |
| `D5` | `CFG_QTY_UNIT` | `PCS` | Base material quantity unit |
| `D6` | `CFG_SHIFTS_PER_DAY` | `2` | Number of scheduled shifts per day |
| `D7` | `CFG_SHIFT_HOURS` | `8.0` | Standard hours per shift |
| `D8` | `CFG_SAFE_BUFFER_PCT` | `0.15` | General safety-stock buffer |
| `D9` | `CFG_REPL_EMERG_DAYS` | `0.50` | Emergency replenishment threshold |
| `D10` | `CFG_KIT_FULL_PCT` | `1.00` | Full kit-readiness threshold |
| `D11` | `CFG_KIT_WARN_PCT` | `0.80` | Partial-readiness warning threshold |
| `D12` | `CFG_TROLLEY_MAX_SNP` | `12` | Maximum standard packaging boxes per trolley |
| `D13` | `CFG_SCRAP_TOLERANCE` | `0.02` | Scrap-rate tolerance |

These are reference defaults from the implementation specification, not universal manufacturing standards. They must be validated against actual packaging, consumption, replenishment lead times, and workshop practices before operational use.

The validation dictionaries specified for this sheet include:

- Manufacturing sources: Laser, Bending, and Machining.
- Station types: Robot and Manual.
- Replenishment states: Normal, Replenish, and Urgent.
- Trolley states: Loading, In-Transit, and Delivered.

The specification also defines parameter display and validation outputs in columns F and G.

**Illustrative dynamic-array formula — parameter display labels**

```excel
=C4:C13 & " : " & D4:D13 & " (" & E4:E13 & ")"
```

Enter the formula at `F4` in a Microsoft 365-compatible worksheet with the intended spill area clear.

**Implementation note:** The source specification's sample validation formula uses array expressions with `AND` and `ROW`. Those expressions should be reviewed for array-compatible behavior before deployment. A formula that returns an incorrect validation state is not an adequate control merely because it is dynamic.

</details>

<details>
<summary><strong>Sheet `02_MST_Part` — Individual-Part Master Data</strong></summary>

The part master maintains the attributes needed to identify, locate, and replenish each individual component.

| Field | Purpose |
|---|---|
| Part ID | Unique part identifier |
| Part Name | Business-readable description |
| Manufacturing Source | Laser, Bending, or Machining |
| Specification / Material | Physical specification for identification |
| Unit | Standard quantity unit |
| Default Supermarket Location | Physical storage address |
| Standard Number of Package (SNP) | Standard packaging quantity |
| Average Daily Consumption | Consumption baseline |
| Safety Stock | Calculated stock buffer rounded to a packaging multiple |
| Maximum Stock | Reference inventory ceiling |
| Activation Status | Master-data completeness indicator |

The reference implementation allows approximately 500 individual parts. The proposed identifiers `P-1001` to `P-1500` are illustrative examples rather than a requirement to use that numbering scheme.

**Safety-stock calculation**

```excel
=IF(A4:A503="","",
   CEILING.MATH(
      H4:H503*(1+'01_SYS'!$D$8),
      G4:G503
   )
)
```

This formula calculates a buffered consumption baseline and rounds the result up to a multiple of the standard packaging quantity.

The specification defines maximum stock as twice the calculated safety stock:

```excel
=IF(A4:A503="","",I4:I503*2)
```

**Important implementation considerations**

- The safety-stock baseline must have a clearly defined time basis. The supplied formula uses average daily consumption but does not explicitly multiply it by replenishment lead time. The buffer therefore should not be interpreted as a complete lead-time-based inventory policy.
- `SNP` must be positive before it is used as a rounding significance.
- Missing consumption data should be distinguished from genuine zero consumption.
- An activation check should validate the part identifier, source category, location, and packaging attributes before the part is used by planning calculations.

The specification's sample activation formula is:

```excel
=IF(A4:A503="","",
   IF(
      OR(ISBLANK(F4:F503),ISBLANK(G4:G503),G4:G503<=0),
      "⚠️ Incomplete Master Data",
      "✅ ACTIVE"
   )
)
```

This illustrates the intended validation logic. Because `OR` does not independently evaluate each row of an array, the formula should be adapted to a row-wise or `MAP`-based implementation before being used as a production validation control.

</details>

<details>
<summary><strong>Sheet `03_MST_BOM` — Welding Assembly Bill of Materials</strong></summary>

The BOM establishes which individual parts are consumed by each welding assembly.

| Field | Purpose |
|---|---|
| Assembly ID | Identifier of the welding assembly |
| Assembly Name | Assembly description |
| Part ID | Component identifier |
| Part Name | Retrieved from the part master |
| Manufacturing Source | Retrieved from the part master |
| Default Storage Location | Retrieved from the part master |
| Quantity per Assembly | Standard quantity of the part consumed per assembly |
| Relationship Validation | Confirms part registration and positive consumption quantity |

The reference scope is approximately 50 welding assemblies, with potentially many BOM rows per assembly. The BOM is a relationship table, not a one-row-per-assembly summary.

**Retrieve the part name**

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

**Retrieve the manufacturing source**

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

**Validate the BOM relationship**

```excel
=IF(A4:A1500="","",
   IF(
      ISNUMBER(MATCH(C4:C1500,'02_MST_Part'!A4:A503,0)),
      IF(G4:G1500>0,"✅ Valid BOM","❌ Quantity Must Be Positive"),
      "❌ Part Not Registered"
   )
)
```

The intended controls are straightforward: each referenced part must exist, and each active BOM relationship must specify a positive consumption quantity.

For a deployed workbook, these formulas should be tested for array behavior, duplicate keys, and incomplete records. A separate unique assembly master or a distinct assembly lookup range is preferable to looking up an assembly name against repeated BOM rows when data consistency cannot otherwise be guaranteed.

</details>

<details>
<summary><strong>Sheet `04_MST_Station` — Stations and Trolley Configuration</strong></summary>

This sheet maps production stations to the internal logistics resources that serve them.

| Field | Purpose |
|---|---|
| Station ID | Unique station identifier |
| Station Name | Readable station description |
| Station Type | Robot or Manual |
| Default Trolley ID | Assigned material transport trolley |
| Trolley Capacity | Maximum standard packaging boxes per trolley |
| Station Status | Planning and readiness indicator |
| Trolley Availability | Current recorded trolley state |

The proposed station master covers approximately 15–20 stations, depending on the actual workshop.

**Retrieve the trolley's latest recorded status**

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

The reverse search argument requests the last matching record in the specified range. It is meaningful only if the lookup key and event-recording conventions are reliable.

For production use, a trolley's current state should be derived from a defined transaction history or a single authoritative status record. A simple last-match lookup is not a substitute for validating overlapping assignments, unconfirmed returns, or duplicate trolley identifiers.

</details>

</details>

<details>
<summary><strong>Module 2 — Planning & Demand Engine</strong></summary>

<details>
<summary><strong>Sheet `05_PLN_Shift` — Shift Production Plan</strong></summary>

This worksheet is the operational entry point for the production schedule.

| Field | Purpose |
|---|---|
| Production Date | Planned execution date |
| Shift ID | Shift designation |
| Station ID | Target welding station |
| Assembly ID | Planned welding assembly |
| Planned Quantity | Target assembly output |
| Plan Status | Planned, Released, or Completed |
| Assembly Name | Retrieved assembly description |
| Station Type | Retrieved station classification |
| Required Part Types | Number of distinct BOM components |
| Total Part Quantity | Total component quantity required |
| Unique Plan Key | Composite key for duplicate-plan checks |

A plan key can combine the production date, shift, station, and assembly. However, the business definition must determine whether multiple lines for the same assembly and station are prohibited or whether they should be aggregated. A composite key alone does not enforce that policy.

**Retrieve the assembly name**

The source specification provides a lookup pattern based on the assembly identifier. In a production implementation, use a unique assembly master as the lookup source rather than relying on a repeated assembly identifier in a BOM relationship table.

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

`AssemblyMaster` is a recommended table name for this implementation pattern. It must be created and populated before the formula can be used.

Planning validations should reject or flag:

- Unknown station identifiers.
- Unknown assembly identifiers.
- Non-positive planned quantities.
- Invalid shift identifiers.
- Duplicate or conflicting plans according to the chosen scheduling policy.
- Plans whose required BOM is incomplete or invalid.

</details>

<details>
<summary><strong>Sheet `06_ENG_Demand` — Material Demand Engine</strong></summary>

The demand engine translates assembly-level production plans into individual-part requirements.

Its calculation sequence is:

1. Read valid production-plan records.
2. Select the applicable BOM rows for each planned assembly.
3. Multiply planned assembly quantities by each part's standard quantity per assembly.
4. Retain the date, shift, station, assembly, and part context for each demand record.
5. Aggregate requirements where the inventory-control view needs a part-level total.
6. Compare demand with the defined available-inventory measure.
7. Flag shortages and expose the results to replenishment and logistics workflows.

For a planned assembly quantity $Q_a$, and a standard component consumption $B_{a,p}$, gross demand for part $p$ is:

$$
D_p = \sum_a Q_a B_{a,p}
$$

The summation applies to the selected production-plan scope. If the scope is one shift and one station, only plans belonging to that shift and station should contribute to the result.

**Illustrative calculation pattern**

```excel
=PlannedAssemblyQty*QtyPerAssembly
```

For a real workbook, the demand engine must use an explicit relationship between plan records and BOM rows. A direct lookup is insufficient when an assembly contains multiple component parts.

The engine should preserve enough detail to answer four separate questions:

- Which part is required?
- How many units are required?
- Which shift and station create the requirement?
- Which assembly and BOM relationship generated the demand?

This detail is essential when the same individual part is shared by several assemblies or production stations.

**Gross demand is not the same as net replenishment demand.** Gross demand represents the component quantities implied by the production plan. Net replenishment must also consider the defined stock position, material already allocated to other requirements, confirmed inbound quantities, and any approved consumption or inventory adjustments.

The exact availability equation and its safeguards are covered in the execution-layer specification in Module 3.

</details>

</details>

<details>
<summary><strong>Module 3 — Supermarket Inventory & Logistics Execution</strong></summary>

<details>
<summary><strong>Sheet `07_INV_Super` — Supermarket Inventory Monitoring</strong></summary>

This sheet consolidates the material position and translates shortages into replenishment signals.

| Column | Field | Purpose |
|---|---|---|
| A | Part ID | Individual-part identifier |
| B | Part Name | Readable part description |
| C | Manufacturing Source | Laser, Bending, or Machining |
| D | Opening Stock | Carried-forward inventory |
| E | Received Quantity | Upstream material receipts |
| F | Cumulative Consumption | Material consumption derived from production reports |
| G | Physical On-hand Stock | Current recorded physical inventory |
| H | Reserved / Inbound Stock | Inventory associated with reservations or inbound movements, as defined by the implementation |
| I | Net Available Stock | Inventory available for the relevant planning calculation |
| J | Required Quantity | Demand reference for the selected planning scope |
| K | Shortage Quantity | Calculated material deficit |
| L | Replenishment Status | Normal, Replenish, or Urgent |
| M | Suggested Replenishment Quantity | Recommended quantity aligned to packaging |
| N | Physical Count Adjustment | Approved stock correction |

The specification distinguishes physical inventory from net available inventory. That distinction is essential: material already committed to a production requirement must not be treated as freely available to satisfy another requirement.

**Physical on-hand inventory**

The intended stock equation is:

$$
\text{On-hand} = \text{Opening Stock} + \text{Receipts} + \text{Adjustments} - \text{Consumption}
$$

**Net available inventory**

The exact treatment of inbound and reserved quantities must be defined consistently. A recommended control model is:

$$
\text{Net Available} = \text{On-hand} - \text{Reservations} + \text{Eligible Confirmed Inbound}
$$

Inbound quantities should be included only when the operational policy explicitly allows them to count toward availability. Unconfirmed receipts should not be treated as physically received stock.

**Shortage calculation**

For a requirement quantity $R$ and an available quantity $A$:

$$
\text{Shortage} = \max(0, R - A)
$$

This is a planning relationship, not a complete replenishment policy. Safety-stock requirements, future demand, and material allocations must be considered separately when determining the final replenishment quantity.

**Replenishment Status**

The reference configuration uses three states:

| State | Operational meaning |
|---|---|
| `Normal` | No replenishment intervention is currently indicated by the configured rule |
| `Replenish` | Inventory has crossed the defined replenishment threshold |
| `Urgent` | A critical shortage condition requires immediate attention |

The emergency threshold is configured in `01_SYS!D9`. The exact trigger must be connected to a clearly defined time basis and consumption rate. The reference value of `0.50` should not be treated as a universal emergency rule without validating its unit and operational meaning.

**Suggested Replenishment Quantity**

The specification proposes rounding replenishment to a standard packaging multiple and considering both the required quantity and safety stock.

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

This is a reference formula pattern, not a verified drop-in formula for every stock layout. Before deployment, confirm whether column E represents receipts already included in column I. If the same inbound quantity is counted twice, the replenishment recommendation will be understated.

A production implementation should also distinguish physical receipts, eligible inbound quantities, reservations, and inventory adjustments rather than relying on ambiguous stock fields.

</details>

<details>
<summary><strong>Sheet `08_LOG_Trolley` — Trolley Loading & Delivery Tasks</strong></summary>

This worksheet converts material requirements into actionable internal-logistics tasks.

| Field | Purpose |
|---|---|
| Task ID | Unique delivery-task identifier |
| Shift ID | Target production shift |
| Station ID | Delivery destination |
| Trolley ID | Assigned transport trolley |
| Part ID | Material being delivered |
| Load Quantity | Planned quantity for the task |
| Kit Status | Ready, Partly, or Blocked |
| Task Status | Loading, In-Transit, or Delivered |
| Dispatch Confirmation | Physical loading and departure confirmation |
| Delivery Confirmation Time | Recorded arrival time |
| Delivery Personnel | Responsible operator |
| Capacity Warning | Trolley packaging-capacity check |

**Task identifier**

```excel
=IF(B4:B1000="","",
   "TSK-"&TEXT(ROW(A4:A1000)-3,"0000")
)
```

The reference pattern generates a formatted identifier based on the worksheet row. For durable traceability, use a unique task key that is not reused after sorting, deleting, or rebuilding the task list.

**Assign the default trolley**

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

A fallback trolley identifier should not be interpreted as a confirmed physical assignment. Unknown station-to-trolley mappings should produce a visible exception and require resolution before dispatch.

**Kit readiness**

The supplied specification defines full readiness at 100% and a warning threshold at 80%.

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

This formula illustrates the threshold logic for an individual material requirement. A production-level **kit-readiness calculation must evaluate all required parts for the target station and shift**. A single part's available quantity divided by its load quantity is not, by itself, proof that the entire kit is complete.

The dispatch gate should therefore use the complete requirement set, validate that each required part is available in sufficient quantity, and prevent material from being allocated to multiple tasks.

**Trolley capacity check**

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

This is a reference check based on packaging multiples. The implementation must establish whether capacity is measured per part line, per trolley, or across the entire load. A real trolley can contain multiple part types; validating each line independently does not guarantee that the combined load stays within its physical capacity.

A trolley task should progress through explicit operational states. Dispatch confirmation, delivery confirmation, and return or availability confirmation should be recorded as separate events where the workshop requires them.

</details>

</details>

<details>
<summary><strong>Module 4 — Production Feedback & Monitoring</strong></summary>

<details>
<summary><strong>Sheet `09_ACT_Report` — Actual Production Reporting</strong></summary>

This worksheet records the actual output of robot and manual welding stations.

| Field | Purpose |
|---|---|
| Report ID | Unique reporting record |
| Report Date | Actual reporting date |
| Shift ID | Production shift |
| Station ID | Reporting station |
| Assembly ID | Completed welding assembly |
| Actual Good Quantity | Accepted output |
| Scrap Quantity | Recorded rejected assemblies |
| Downtime Notes | Shortage, equipment, or other interruption notes |
| Planned Quantity | Matching production target |
| Variance Quantity | Actual good output minus plan |
| Scrap Alarm | Configured scrap-rate check |
| Validation Status | Record validity indicator |

**Retrieve the matching production plan**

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

The plan key must use the same date and text normalization on both sides. Date formatting, trailing spaces, and inconsistent station or assembly codes can cause valid records to fail matching.

If multiple reports are allowed against one production plan, the target must not be counted repeatedly as though each report were a separate plan. A production implementation should aggregate actual output by the complete planning key.

**Production variance**

```excel
=IF(A4:A2000="","",F4:F2000-I4:I2000)
```

A positive result indicates output above the matched target; a negative result indicates a shortfall.

**Scrap-rate monitoring**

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

The reference scrap rate is calculated as scrap divided by good output plus scrap. The default tolerance is 2%, but the actual threshold should be approved for the relevant manufacturing process.

**Production validation**

A report should be accepted only when the station and assembly exist in their master data and all quantities satisfy the defined constraints.

At minimum:

- Good output must be non-negative.
- Scrap quantity must be explicitly recorded, using zero when no scrap occurred.
- The station and assembly must be registered.
- The report must have a unique identifier.
- The date, shift, and station must match a valid reporting context.
- Duplicate or conflicting records must be flagged before their consumption is applied to inventory.

</details>

<details>
<summary><strong>Production Consumption and Inventory Feedback</strong></summary>

Actual production reports are the feedback source for the material model.

For an assembly with good output $Q_g$, recorded scrap $Q_s$, and a BOM quantity per assembly $B_p$, a possible gross consumption rule is:

$$
C_p = (Q_g + Q_s) \times B_p
$$

This equation assumes that both accepted assemblies and scrapped assemblies consume the full standard quantity of each component. Where actual scrap patterns differ, the workshop must define the appropriate consumption policy.

The inventory model must use one consistent policy for:

- BOM-based theoretical consumption.
- Good output and scrap.
- Actual material issues, if separately recorded.
- Reversals and corrections.
- Duplicate report prevention.

A report should not reduce inventory more than once. The source specification describes BOM-based consumption feedback, but does not establish a complete transaction ledger with immutable posting identifiers. That control must be implemented and tested before the workbook is used as an authoritative inventory record.

</details>

<details>
<summary><strong>Sheet `10_DSH_Board` — Shop-floor Operations Dashboard</strong></summary>

The dashboard consolidates operational information for production supervisors and dispatchers.

The reference filter area contains:

| Cell | Filter |
|---|---|
| `B2` | Production date |
| `D2` | Shift |
| `F2` | Target station or all stations |

The proposed KPI and monitoring areas include:

- Shift production attainment.
- Complete-kit delivery rate.
- Number of stations with blocked material readiness.
- Number of shortage-affected part types.
- Replenishment quantities by upstream manufacturing source.
- A ranked list of the most critical shortages.

**Production attainment**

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

This is a reference calculation. It should be extended to the station filter and to the selected plan-status policy. Actual output must be aggregated against the appropriate plan scope to avoid misleading percentages.

**Complete-kit rate**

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

This metric depends on task granularity. If a single trolley delivery task represents one part rather than one complete station kit, the result is a task-readiness rate, not a complete-station-kit rate. The dashboard label must reflect the implemented measurement.

**Blocked station count**

Count unique stations with a blocked status in the selected shift. Counting blocked material lines instead of unique stations will overstate the number of affected stations.

**Shortage part count**

Count unique registered parts whose calculated shortage is positive. Exclude blank rows and invalid master records.

**Upstream replenishment summary**

Aggregate the suggested replenishment quantity by manufacturing source:

- Laser cutting.
- Bending.
- Machining.

This gives upstream production teams a consolidated view of the quantity required by source. The result remains a planning signal until the upstream work has been accepted, produced, and physically received.

**Shortage ranking**

The reference design uses dynamic-array functions such as `FILTER`, `SORT`, `HSTACK`, and `CHOOSEROWS` to generate a ranked shortage list.

A valid ranking should include the part ID, description, manufacturing source or storage location, available quantity, shortage quantity, and suggested replenishment quantity. The sorting key should be explicitly defined and should not confuse the largest absolute shortage with the most urgent time-to-stockout risk.

</details>

</details>

<details>
<summary><strong>Formula Reference</strong></summary>

The following groups summarize the principal calculation patterns used throughout the proposed architecture.

<details>
<summary><strong>Configuration and master-data formulas</strong></summary>

| Purpose | Formula or function | Control objective |
|---|---|---|
| Parameter display | `TEXT`, concatenation | Make shared settings readable |
| Parameter validation | `IF`, `ISNUMBER`, range checks | Flag missing or invalid settings |
| Master-data retrieval | `XLOOKUP` | Retrieve names, source categories, and locations |
| BOM relationship validation | `MATCH`, `ISNUMBER` | Prevent unregistered part relationships |
| Safety-stock rounding | `CEILING.MATH` | Align inventory buffers to packaging quantities |
| Table-based aggregation | `SUMIFS`, `COUNTIFS` | Aggregate operational records using explicit criteria |

</details>

<details>
<summary><strong>Planning and inventory formulas</strong></summary>

| Purpose | Formula or function | Control objective |
|---|---|---|
| Plan-to-BOM expansion | $\text{Plan quantity} \times \text{BOM usage}$ | Calculate component gross demand |
| Part-level demand aggregation | `SUMIFS` | Combine demand across the defined planning scope |
| Shortage calculation | `MAX(0, required - available)` | Prevent negative shortage values |
| Replenishment quantity | `LET`, `XLOOKUP`, `CEILING.MATH` | Apply safety stock and package rounding |
| Replenishment classification | `IF` with configured thresholds | Expose Normal, Replenish, and Urgent states |
| Shortage ranking | `FILTER`, `SORT`, `CHOOSEROWS` | Prioritize visible material exceptions |

</details>

<details>
<summary><strong>Logistics, reporting, and dashboard formulas</strong></summary>

| Purpose | Formula or function | Control objective |
|---|---|---|
| Task identification | `TEXT`, `ROW` | Generate readable task references |
| Station-to-trolley mapping | `XLOOKUP` | Retrieve the configured transport resource |
| Readiness classification | `LET`, threshold comparisons | Classify delivery readiness |
| Production-plan matching | `XLOOKUP` with a composite key | Retrieve the corresponding plan quantity |
| Production variance | $\text{Actual output} - \text{Plan}$ | Quantify the output gap |
| Scrap monitoring | `LET`, ratio calculation | Compare scrap against the configured tolerance |
| KPI aggregation | `SUMIFS`, `COUNTIFS` | Summarize production and delivery outcomes |

</details>

**Formula compatibility:** The design uses Microsoft 365 dynamic-array functionality, including `FILTER`, `LET`, `HSTACK`, and `CHOOSEROWS`. Availability varies by Excel version. Validate every formula in the target environment before release.

The formulas in this README are reference implementations and design patterns, not a claim that a fully tested workbook has already been delivered. Where an expression uses a recommended table name, placeholder field, or illustrative range, that reference must be mapped to the actual workbook structure.

</details>

<details>
<summary><strong>Validation Rules</strong></summary>

| Field or control | Rule | Required error behavior |
|---|---|---|
| Part ID | Must be unique and nonblank for active records | Flag duplicates or missing identifiers |
| Manufacturing source | Must be Laser, Bending, or Machining | Reject or flag unsupported categories |
| Supermarket location | Must be present for an active part | Mark master data incomplete |
| SNP | Must be numeric and greater than zero | Block package rounding and task release |
| Average daily consumption | Must be numeric and have a defined time basis | Flag missing or inconsistent inputs |
| BOM Part ID | Must exist in the part master | Flag an invalid BOM relationship |
| BOM quantity | Must be greater than zero for active relationships | Prevent invalid demand calculations |
| Station ID | Must exist in the station master | Flag invalid station references |
| Trolley assignment | Must map to a registered resource | Block unconfirmed assignments |
| Planned quantity | Must be a positive integer for a released production plan | Flag invalid production quantities |
| Shift ID | Must match the configured shift dictionary | Reject unsupported shift values |
| Plan uniqueness | Must follow the approved duplicate-plan policy | Flag duplicate or conflicting records |
| Inventory receipt | Must reflect physically received quantities under the defined posting policy | Prevent unconfirmed receipts from being treated as stock |
| Inventory adjustment | Must be recorded with a reason and an authorized correction process | Flag unsupported corrections |
| Production report ID | Must be unique | Prevent duplicate consumption posting |
| Actual good quantity | Must be non-negative | Flag invalid production reports |
| Scrap quantity | Must be explicitly entered and non-negative | Reject incomplete or invalid scrap records |
| Production report context | Date, shift, station, and assembly must be valid | Flag unmatched or ambiguous reports |
| Kit readiness | Must evaluate the full requirement set for the intended scope | Block dispatch when required material is unavailable |
| Trolley capacity | Must evaluate the combined load against actual capacity | Flag overloaded loads |
| Dynamic-array output | Spill area must remain unobstructed | Resolve `#SPILL!` before using the output |
| Formula inputs | Must use valid numeric or text types as defined | Flag text-formatted numbers and malformed identifiers |
| Dashboard denominators | Must be valid for the selected reporting scope | Display an explicit no-plan or no-task state rather than implying normal performance |

<details>
<summary><strong>Cross-Module Integrity Checks</strong></summary>

Before operational deployment, verify that:

1. Every active production-plan assembly has a valid BOM.
2. Every BOM part maps to a registered part with a valid source and location.
3. Each production requirement can be traced back to its plan and BOM relationship.
4. Inventory availability uses one consistent treatment of physical stock, reservations, inbound quantities, and adjustments.
5. Each production report contributes to inventory consumption at most once.
6. A trolley cannot be treated as available while it has an unresolved active assignment.
7. A delivery is not marked complete solely because a task was dispatched.
8. Dashboard metrics use consistent dates, shifts, station filters, and aggregation rules.
9. Parameter changes propagate to every intended dependent calculation.
10. Missing or invalid inputs remain distinguishable from genuine zero values.

The original architecture specification provides a field-level cross-check and a parameter-reference map. Those documents establish the intended design coverage; they should not be interpreted as independent runtime-test evidence for a finished workbook.

</details>

</details>

<details>
<summary><strong>Three Traps That Catch Even Experienced Production Planners</strong></summary>

<details>
<summary><strong>Trap 1 — A positive inventory balance does not prove production readiness</strong></summary>

**Decision:** Release a welding plan because the supermarket shows sufficient total inventory.

**Hidden flaw:** The stock balance does not account for all competing requirements, reservations, or physical delivery constraints.

**Why the reasoning fails:** Inventory may exist in aggregate while the specific parts required for one station are unavailable in the required quantity or are committed elsewhere.

**Corrected approach:** Calculate demand by part and planning scope, derive net availability, and verify the complete kit before dispatch.

**Decision implication:** Release the plan only after material readiness has been evaluated against the actual component requirements.

<details>
<summary><strong>Calculation reference</strong></summary>

```text
Gross demand = Planned assembly quantity * BOM usage

Shortage = MAX(0, Required quantity - Net available quantity)

Ready = Every required part satisfies the defined availability condition
```

</details>

</details>

<details>
<summary><strong>Trap 2 — A delivery task is not the same as a complete kit</strong></summary>

**Decision:** Dispatch a trolley because one of its material lines appears ready.

**Hidden flaw:** The readiness calculation evaluates an individual part or line rather than all components needed by the station.

**Why the reasoning fails:** A single missing critical part can prevent production even when the rest of the load is available.

**Corrected approach:** Aggregate readiness across the complete required component set, check packaging and trolley capacity, and validate the dispatch state.

**Decision implication:** A trolley is dispatch-ready only when the actual kit-level rules are satisfied and the assignment is valid.

<details>
<summary><strong>Calculation reference</strong></summary>

```text
For each required part:
    Check required quantity against eligible available quantity.

For the complete kit:
    Check every required part.
    Check combined trolley capacity.
    Check trolley assignment and current status.

Dispatch:
    Permit only when the configured release conditions are satisfied.
```

</details>

</details>

<details>
<summary><strong>Trap 3 — Reported output can create false inventory confidence</strong></summary>

**Decision:** Trust the updated inventory balance immediately after entering a production report.

**Hidden flaw:** The report may be duplicated, incomplete, unmatched to a plan, or inconsistent with the consumption policy.

**Why the reasoning fails:** Repeatedly applying the same report can deduct the same theoretical consumption more than once. Incorrect scrap treatment can also distort the stock position.

**Corrected approach:** Validate the report identifier and production context, define the good-output and scrap consumption rules, and use a controlled posting process.

**Decision implication:** Inventory changes should follow validated production events, with corrections traceable to their originating records.

<details>
<summary><strong>Calculation reference</strong></summary>

```text
Theoretical component consumption
    = Reported consumed assembly quantity * BOM usage

Apply the consumption once per validated report.
Reconcile inventory corrections through an explicit adjustment process.
```

</details>

</details>

</details>

<details>
<summary><strong>Example Scenario</strong></summary>

Consider a hypothetical shift scheduled to produce 20 welding assemblies. Each assembly requires four units of Part P-1001 and two units of Part P-1002.

| Input | Part P-1001 | Part P-1002 |
|---|---:|---:|
| Planned assembly quantity | 20 | 20 |
| BOM usage per assembly | 4 | 2 |
| Gross requirement | 80 | 40 |
| Eligible net available stock | 70 | 50 |
| Initial shortage | 10 | 0 |

The plan creates a requirement for 80 units of P-1001 and 40 units of P-1002. P-1001 is short by 10 units, while P-1002 has sufficient stock for the planned requirement.

Suppose the configured standard package quantity for P-1001 is 10 units. If no additional demand or inventory commitment changes the calculation, the immediate gross shortage can be rounded to one standard package of 10 units.

That does not automatically prove the shift is ready. The planner must also consider the safety-stock policy, any other station's demand, confirmed receipts, reservations, and whether the physical material can be delivered before production starts.

The operational recommendation is therefore to flag P-1001 for replenishment, verify the source and delivery timing, and evaluate the complete station kit before dispatch. Once the upstream material has been received and the trolley delivered, production can proceed subject to the workshop's normal release controls.

If 18 good assemblies and one scrapped assembly are subsequently reported, the BOM-based consumption policy must determine whether material consumption is calculated from 19 total assemblies or from another verified issue record. Under the assumption that both good and scrapped assemblies consume the full standard quantity, P-1001 consumption would be $19 \times 4 = 76$ units and P-1002 consumption would be $19 \times 2 = 38$ units.

These are illustrative figures for explaining the control logic, not observed results or a tested workbook output.

</details>

<details>
<summary><strong>Operating Procedure — Daily Five-Step Control Cycle</strong></summary>

1. **Before the shift:** Enter the production plan, verify its master-data references, and release valid tasks.
2. **Before production starts:** Review demand, identify shortages, and communicate replenishment requirements to Laser, Bending, and Machining.
3. **Before dispatch:** Pick materials from the supermarket, verify kit completeness and trolley capacity, and record dispatch and delivery confirmations.
4. **During the shift:** Record good output, scrap, and operational exceptions. Validate reports before applying consumption.
5. **At shift end:** Review production attainment, shortage exposure, and delivery performance. Reconcile physical inventory differences through documented adjustments.

</details>

<details>
<summary><strong>Data Maintenance and Troubleshooting</strong></summary>

**Adding records:** Add new entries within the designated Excel Tables so structured references can expand. Keep dynamic-array spill ranges clear.

**Changing parameters:** Modify the approved configuration values in `01_SYS` rather than editing business constants in downstream formulas.

**Protecting formulas:** Separate operator input cells from calculated cells. Protect formula areas where appropriate and document who can modify master data.

**Resolving `#SPILL!`:** Identify the obstructed spill range and clear unintended cell contents. Do not delete a required formula to hide the error.

**Investigating unchanged results:** Check calculation mode, plan status, lookup keys, and input validation. Confirm that the relevant plan has been released if the implementation filters for released plans.

**Investigating unchanged safety stock:** Confirm that the parameter is stored as a number rather than text, that the formula references the intended cell, and that the workbook has recalculated.

**Investigating invalid report codes:** Verify the station and assembly identifiers against their master data. Use controlled lists where available and remove unintended spaces or formatting differences.

</details>

<details>
<summary><strong>Compatibility, Scale, and Collaboration</strong></summary>

The source design targets Microsoft 365 or Excel 2021 and later, subject to function availability in the installed version. Older Excel versions may not support the required dynamic-array and lookup functions.

The implementation specification gives these planning-scale references:

- Individual-part master: approximately 500 parts, with a proposed design range of 1–2,000.
- Welding assemblies: approximately 50, with a proposed design range of 1–500.
- Production-plan and report history: a recommended workbook-level guideline of no more than 50,000 accumulated rows before considering archival.

These are design targets, not independently benchmarked performance guarantees. Actual recalculation speed depends on formulas, workbook structure, hardware, and data volume.

OneDrive or SharePoint may support light shared viewing and editing. For operational records, centralized responsibility for production-plan entry and inventory receipt entry is recommended to reduce conflicting updates.

</details>

<details>
<summary><strong>Scope and Implementation Boundaries</strong></summary>

The workbook is intended to provide a lightweight shop-floor material-flow control layer. It does not implement:

- Physical factory layout and industrial-engineering route design.
- PLC-level control of AGVs or automated trolleys.
- Automatic equipment telemetry through IoT or SCADA.
- Full advanced planning and scheduling algorithms.
- A transactional database or enterprise-grade multi-user inventory ledger unless separately implemented.
- Automatic confirmation of physical movements without a defined operator or equipment feedback mechanism.

These boundaries should be considered when deciding whether the framework is suitable for a particular production environment.

</details>

</details>

---

## Questions, Feedback & Ongoing Product Updates

This product is maintained and improved through practical use and user feedback. Whether you have a question about workflow fit, want to request a 24-hour Google Sheets copy link, have an idea for future Free Core or Pro updates, or encounter a technical issue, you can participate through the links below:

- **Questions, workflow fit & free 24-hour copy requests:** [Ask a question or post your email + repo name (`shop-floor-mrp-kanban-excel-system`)](https://github.com/HyVoid/business-decision-toolbox/discussions/categories/questions)
- **Ideas & improvements:** [Suggest an improvement](https://github.com/HyVoid/business-decision-toolbox/discussions/categories/ideas)
- **Report a bug or issue:** [Open the product issue form](https://github.com/HyVoid/shop-floor-mrp-kanban-excel-system/issues) *(include the workbook/demo version, workflow area, expected vs. actual result, and reproducible steps)*
- **Product updates & changelog:** [Follow product updates](https://github.com/HyVoid/business-decision-toolbox/discussions/categories/product-updates)

_Privacy reminder: Use synthetic or adequately de-identified examples only (such as made-up part IDs and small synthetic BOMs). Other than voluntarily sharing a contact email in Discussions when requesting a 24-hour copy link, do not upload real production orders, customer part numbers, supplier terms, factory layouts, confidential manufacturing BOMs, raw workbooks, credentials, or screenshots containing sensitive business data. For browser-based tools, do not infer data storage or transmission behavior from the interface alone—review the implementation and use synthetic data when uncertain._

---

## About Theseus Workshop

**Practical industry frameworks, simplified into everyday Excel tools.**

Theseus Workshop turns established business and operational logic into practical, lightweight decision tools. Our focus is to make useful analysis accessible through familiar spreadsheets, with clear workflows and without unnecessary software complexity.

- **Get this tool:** [Theseus Workshop Product Page](https://theseusworkshop.com/l/qnojv?utm_source=github&utm_medium=GitHub%20README)
- **Browse all toolkits:** [Theseus Workshop](https://theseusworkshop.com?utm_source=github&utm_medium=GitHub%20README)

### Companion Tools

Explore related tools that support adjacent manufacturing, supply-chain, inventory, and workforce planning decisions:

- [**manufacturing-capacity-planning-template**](https://github.com/HyVoid/manufacturing-capacity-planning-template) — Translate production plans and labor data into capacity utilization, labor cost allocation, and staffing decisions.
- [**landed-cost-calculator-excel**](https://github.com/HyVoid/landed-cost-calculator-excel) — Reconcile and benchmark SKU-level landed cost allocations across freight, duties, and accounting logic.
- [**warehouse-billing-excel-template**](https://github.com/HyVoid/warehouse-billing-excel-template) — Convert storage, handling, and transport records into transparent, auditable warehouse billing statements.
- [**cin7-excel-reporting-template**](https://github.com/HyVoid/cin7-excel-reporting-template) — Translate Cin7 inventory and operations exports into clear operational performance insights.
- [**workforce-planning-payroll-excel-dashboard**](https://github.com/HyVoid/workforce-planning-payroll-excel-dashboard) — Consolidate payroll spending, contracted labor hours, overtime ratios, and department utilization in one capacity model.
- [**crew-scheduling-excel-template**](https://github.com/HyVoid/crew-scheduling-excel-template) — Forecast crew demand and staffing gaps across overlapping shift and project schedules.

---

## License

The documentation, source files, and repository assets published in this GitHub repository are licensed under the **Apache License 2.0**. Refer to the repository's [`LICENSE`](LICENSE) file for the governing terms. Downloadable Excel workbook packages distributed through the Theseus Workshop storefront are subject to the access and license terms stated on their storefront product page.

---

## Stay Connected with Theseus Workshop

This workbook is part of a wider collection of practical tools for recurring business decisions. **Theseus Workshop** turns established business and industry logic into straightforward Excel tools that everyday operators can use—without unnecessary software complexity.

If you would like to hear about new tools, practical workflow ideas, and updates from our work, you are welcome to follow along *(completely optional)*:

1. **Browse all toolkits:** [Theseus Workshop](https://theseusworkshop.com)
2. **Read the Journal:** [learn the magic here](https://blog.theseusworkshop.com/)
3. **subscribe to our latest updates:** [let's see what's cool next](https://theseusworkshop.com/subscribe)

Thank you again for being part of **Theseus Workshop**. We hope this workbook makes your shop-floor planning clearer, smoother, and more rewarding.
