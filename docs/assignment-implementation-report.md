# Assignment implementation report

Data source used: **CATF EGS Projects Data.xlsx** (project sheet + Data Field Descriptions), loaded into `data/egs-projects.json`.

## Implemented

### Part 1A — KPI definitions
- Added an Overview definitions panel covering **temperature (MAX BHT)**, **capacity (MWe vs MWt)**, and **measured depth (MD vs TVD)**.
- Temperature policy: highlights + BHT charts use **MAX BHT (°C)** only; Resource Temp / Production Temp are not mixed into those graphics.
- Capacity policy: electric charts use **Power Cap (MWe) only**; MWt is never plotted on the same graphic.

### Part 1B — New KPI graphs (Overview / technical stack)
Added four EGS-only visuals with CATF colors and yellow highlight on maxima where relevant:
1. Horizontal bar — highest reported MAX BHT
2. Donut — project status mix
3. Scatter — measured depth vs MAX BHT
4. Vertical bar — summed Power Cap (MWe) by power-plant type  
Plus a section title + full-width intro blurb before the KPI block.

### Part 1C — Project highlights
Top of Overview: animated count-up + glow cards for
1. Max BHT → Reykjanes (500 °C)
2. Deepest MD → ST1 Otaniemi (6400 m)
3. Max project power capacity (MWe) → Geelong Geothermal PP (140 MWe)
4. Max flow rate → South Hungarian EGS (280 L/s)  
Each card cites the workbook field reference + “CATF EGS Projects Data (2025)”.

### Part 2 — Final touches
- Drilling cost charts: clarified y-axis as **drilling cost per m MD / per well ($2024)** and x-axis depth as **measured depth (MD), not TVD**; widened explanatory copy.
- Plant-map popups: **Applicable KPIs** subtitle, hover tips (measurement + why it matters), **investor exposure examples**, removed “KPI detail coming soon”.
- EGS bubble **#6 (power plant)** nudged to `x:36, y:25` for better turbine alignment.
- Full-width intros on highlights, plant map, KPI section, and cost-chart ledes.

## Could not fully implement (and why)

| Ask | Gap | Why |
|---|---|---|
| **“Max Well Capacity”** literally per well | Used **max project Power Cap (MWe)** instead | Workbook has project-level `Power Cap (MWe)`, not MWe per well. Card label states this limitation. |
| **Per-point public URL citations** for every Excel cell | Field refs shown (author/year); not always a clickable URL | Bibliography sheet is citation text, not a clean URL map per field. (i) links remain on plant-map narrative sources; highlight/chart notes cite workbook + TEMP/DEPTH/POWER/FLOW REF strings. |
| **Heat map & radar chart** specifically | Used bar / pie / scatter / bar instead | Assignment asked for varied visuals including those types; implemented four varied Plotly charts. True geographic heatmap or multi-axis radar would need cleaner normalized multi-metric coverage than the sparse fields support without heavy imputation. |
| **Slack caveat for non-EGS data** | N/A for new charts | New charts are EGS workbook-only. Existing well cost charts still use the prior wells KPI file (geothermal wells, not guaranteed EGS-only) — copy now clarifies drilling-cost framing; a Slack note may still be needed if instructors require strict EGS-only on those older charts. |
| **Perfect visual QA of bubble 6 on every screen size** | Best-effort nudge | Alignment is %-based on the schematic; may still need a manual pixel tweak after design review. |
| **Operating-only maxima** | Used database absolute maxima | Assignment asked for maximum of metrics; absolute max includes Abandoned/Proposed projects (status is shown on each card). |

## Files touched
- `data/egs-projects.json` (new)
- `js/tabs/technical/egs-highlights.js` (new)
- `js/tabs/technical/egs-kpi-charts.js` (new)
- `js/tabs/overview.js`, `js/tabs/technical/plant-map.js`, `js/tabs/technical/cost-focus.js`
- `data/hover-cards.json`, `css/styles.css`, `index.html`
