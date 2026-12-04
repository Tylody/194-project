# California data center operating cost: plan

Status as of 2026-11-25. Nothing in the tariff-based calculation has been built yet. The first-pass script exists (see [Current state](#current-state)).

## Goal and framing

Estimate annual utility cost (electricity and water) for each of the 316 California data centers in `data/facilities.json`, as accurately as the available data allows.

**Caveat to carry into every output:** costs answer "if an ordinary customer used this much electricity and water, what would it cost at current California rates?" They are not the facilities' actual bills. Quantities (`facilityMwh`, `waterConsumptionMgy`) are mostly modeled or proxy estimates, so they cap the accuracy regardless of how good the prices are.

## Decisions

- **Scope:** California only (316 facilities).
- **Announced sites:** 39 California sites have `itPowerConfidence == "announced"`. These are planned capacity taken from press descriptions, not operating load. Flag them (`announced_unbuilt`), keep them in the output, and report totals with and without them.
- **Output location:** generated files go in `data/derived/`, never next to primary sources.
- **Load profile:**
  - `facilityMwh` equals `itPowerMw x pue x 8760`, so the source data already assumes a flat 100% load.
  - Energy (kWh) uses **60% average utilization**: `kWh = 0.60 x facilityMwh x 1000`.
  - Demand charges are billed on **85% of capacity**: `kW = 0.85 x itPowerMw x pue x 1000`.
  - Energy rates are the time-weighted average over the tariff's weekday and weekend TOU schedules (8,760 hours).

## Data sources

| Need | File | Verdict |
|---|---|---|
| Facilities, quantities | `data/facilities.json` | Base. No price fields. |
| Electric utility territories | `data/electricity/arcgis.json` | Use. Maps each site to its utility (see below). |
| Electric tariffs | `data/electricity/openei-utility-rate-database/part-*.csv` (split for GitHub; each part has the header) | Use. Main rate source. |
| State electricity price | `data/electricity/elec_data.csv` | Fallback and cross-check only. |
| Water rates by utility | `data/water/whatwatercosts/*.csv, *.json` | Use. Best water source. |
| Water agency polygons | `data/water/i03_WaterDistricts.geojson` | Use for facility-to-agency mapping. |
| Water, county level | `data/water/california-water-cost-by-county.csv` | Fallback. Household bill, not industrial. |
| Redundant copies | `data/unused/` | Not needed. |

### Electricity

**State price (`elec_data.csv`).** EIA monthly prices by state and sector. California 2023 sales-weighted average is 18.85 c/kWh industrial and 23.91 c/kWh commercial (computed as sum of revenue divided by sum of sales over 12 months; 2024 has only January). One flat number for the whole state, so it hides large differences between utilities. After the tariff build it serves as the fallback for sites without a usable tariff, and as a cross-check on the tariff-based totals.

**Utility territories (`arcgis.json`).** CEC/HIFLD load-serving-entity boundaries: 54 polygons, valid GeoJSON, lon/lat.
- Polygons overlap: the IOU (PG&E, SCE, SDG&E) polygons sit underneath municipal utilities.
- Not retail providers, so exclude: Power and Water Resource Pooling Authority, Metropolitan Water District, Hetch Hetchy, Port of Oakland, Port of Stockton, Eastside Power Authority.
- Rule: exclude those, then take the smallest-area polygon containing the facility point. Tested: all 316 sites resolve, none unmatched.
- Result: PG&E 100, Silicon Valley Power 73, LADWP 47, SCE 34, SMUD 16, SDG&E 15, Imperial Irrigation District 12, Anaheim 5, Burbank 3, Modesto ID 3, Vernon 2, Riverside 2, Pasadena, Roseville, Palo Alto and Liberty 1 each.
- Many sites labeled `market = San Jose` fall inside Silicon Valley Power territory by their coordinates. Use the polygon, not the market or county name.
- Only the IOUs carry an EIA id (`HIFLD_ID`). Join municipal utilities to OpenEI `eiaid` by name.
- `shapely` is not installed. Pure-python ray casting with a bounding-box prefilter works in seconds.

**Tariffs (OpenEI URDB).** 58,920 tariffs, 195 MB, multiline fields (use `csv.field_size_limit`). Keyed by `eiaid`.
- Relevant columns: `energyratestructure/periodN/tierM{rate,adj}`, `energyweekdayschedule` and `energyweekendschedule` (12x24 grids of period indexes, `[month][hour]`), `demandratestructure/...` with `demandweekdayschedule`, `flatdemandstructure/period0/tier0rate` (monthly peak $/kW), `fixedchargefirstmeter` with `fixedchargeunits` ($/month or $/day).
- EIA ids: PG&E 14328, SCE 17609, SDG&E 16609, City of Santa Clara (SVP) 16655, LADWP 11208, IID 9216, Palo Alto 14401, SMUD 16534.
- Candidate large-load tariffs that are current:
  - PG&E E-20 (secondary, primary, transmission; effective 2026-03-27; 1,000 kW minimum)
  - SCE TOU-8 options (500 kW minimum; variants by voltage and option B, D, E, R)
  - SVP Large Industrial (TOU) (4,000 kW minimum)
  - LADWP A-3 subtransmission (effective 2026-04-01)
  - IID Schedule GL (2015, no TOU)
  - Palo Alto Large Commercial TOU
  - SDG&E AL-TOU
  - SMUD has only small agricultural and residential tariffs, so its 16 sites need the state-average fallback.
- Caveats:
  - Combine `tier0rate` with `adj`.
  - Some tariffs are base-only and omit riders and generation charges (SDG&E base 0.0187 plus a large `adj`; LADWP 0.022 plus `adj` 0.163).
  - SVP and Palo Alto rows date from 2009-2014.
  - There are duplicate rows per option and voltage, and fixed-charge units vary.
- Need a voltage rule per facility (for example, very large loads to primary or transmission, others to secondary) and record it.

### Water

- `whatwatercosts` (whatwatercosts.org, CC BY 4.0): 808 California utilities in the CSV, 689 with full rate structures in the JSON, keyed by PWSID. AI-extracted, mostly not double-checked (120 of 808 "Checked twice"). Rate structures include per-class volumetric tiers (`price_unit` in hcf, kgal or gallons) and `service_charge.by_meter`. About 100 California utilities have Commercial or Industrial classes. `bill_at_6k_gal` is a residential, water-only bill.
- Missing from whatwatercosts: Irvine Ranch Water District, Fremont, Imperial Irrigation District.
- `i03_WaterDistricts.geojson`: 4,019 polygons, complete. Carries a numeric `AGENCYUNIQUEID`, not a PWSID, so joining to whatwatercosts is by name only. Wholesalers overlap retailers (Santa Clara Valley Water District, MWD), so exclude wholesalers before choosing. Fuzzy name matching was unreliable (City of Santa Clara matched Santa Maria and Santa Clarita), so build the crosswalk by hand for the main agencies.
- Crosswalk targets: San Jose Water CA4310011, Great Oaks CA4310022, City of Santa Clara CA4310012, Palo Alto CA4310009, Sunnyvale CA4310014, SFPUC CA3810011, City of San Diego CA3710020, City of Sacramento CA3410020, Hayward CA0110006, Alameda County Water District CA0110001, El Centro CA1310004, Coachella CA3310007.
- `california-water-cost-by-county.csv`: county median household bill divided by about 17,000 L per month. Santa Clara is 0.532 c/L (about $20/kgal), which is high for bulk use. Fallback only.
- `waterConsumptionMgy` is consumption, not intake. Bills are on intake plus sewer discharge, so real bills would be higher. State the assumption.
- Water is about 3% of total cost, so electricity accuracy matters far more.

## Current state

- `scripts/compute_ca_costs.py` writes `data/derived/california_operating_costs.csv` using the flat state electricity price and the county water rate.
- First-pass totals: about $12.0B/yr for all 316 sites, about $5.9B excluding announced sites, about 97% electricity.
- **These totals are likely too high.** A check against the CEC county usage file (not currently in the repo) showed modeled built-site load at 119% of Santa Clara County's 2019 non-residential use and 153% of Imperial's. Statewide, built sites total about 30.4 TWh, which is 16% of all non-residential use. The modeled MWh looks overstated in the biggest markets.
- Planned handling: add a flag column for counties where facility load exceeds a share of county non-residential use. Do not silently change the quantities.

## Build plan (when approved)

1. Build a hand-checked large-load tariff table in `data/derived/` for the main utilities, with the voltage rule and effective dates recorded.
2. Map facilities to electric utilities with the `arcgis.json` rule above.
3. Per facility, compute: energy `0.60 x flat kWh x TOU-weighted rate`, plus demand `0.85 x capacity kW x $/kW x 12` (flat and time-window charges), plus fixed charges x 12. Use the state-average price for sites without a tariff and label them.
4. Build the water crosswalk, compute water from the utility rate (county fallback), and flag which method each site used.
5. Report tariff-based totals next to the flat 18.85 c/kWh estimate, with and without announced sites.

## Verification

- Every site maps to exactly one electric utility and one water source, with fallbacks listed.
- Sanity range: California data-center power should come out around 8-20 c/kWh depending on utility. Santa Clara (SVP) sites should be at the low end and IOU sites at the high end.
- Spot-check three facilities by hand. Compare the tariff-based total against the state-average total to show the size of the correction.
- Check county totals against the county usage figures where available.

## Open questions

- Voltage rule for choosing secondary, primary or transmission service.
- Whether to add non-utility operating costs (staffing, maintenance), or keep "operating cost" as utilities only.
- Whether to cap or flag counties where modeled load looks too high.
- Whether to wire the results into the app (`app/components/CostBreakdown.tsx` and related files).
