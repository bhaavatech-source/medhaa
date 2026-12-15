# Power On V2.1 — Mission 02 & 03 Audit

**Scope:** Mission 02 — Power Generator; Mission 03 — Energy Vault  
**Review type:** Source-code, simulation-model, curriculum and assessment desk audit  
**Status:** Core calculation corrections implemented; advanced feature gaps remain before a full production sign-off.

## Executive result

The review found one major dimensional error in Mission 03 and several simplifications or scope mismatches in both missions. The Mission 03 calculation has been corrected so power (kW), energy (kWh), and event duration (hours) are treated separately. Mission 02's wind operating curve and the simplified solar/hydro relationships have been made more transparent and internally consistent. Outdated curriculum statements and misleading assessment wording were also corrected.

This is not a claim that either mission has been fully browser-tested on every device. Automated source/model checks passed; hands-on browser and device testing remains required.

## Mission 02 — Power Generator

### Findings and corrections

| Finding | Impact | Action |
|---|---|---|
| Wind output used a 13 m/s rated threshold, while the source model specifies 9.533 m/s. | The simulation did not match its own turbine reference data. | Updated the simplified curve to use 3 m/s cut-in, 9.533 m/s rated and 25 m/s cut-out. Output reaches 850 kW at rated speed and is zero at/above cut-out. |
| Hydro output used different arbitrary exponents for Explorer and Engineer. | Same physical input could produce tier-dependent physical output, confusing students. | Made output proportional to flow when head and turbine efficiency are held constant, consistent with P = ρgQHη under those assumptions. |
| Solar output used a linear tilt penalty and cloud attenuation that never reached zero. | Controls could imply physically odd behavior at extreme settings. | Replaced with a clearly documented illustrative model: relative sunlight × direct-beam cloud factor × cosine tilt factor around a 30° scenario reference. Diffuse irradiance, tracking, temperature and detailed PV I–V behavior are not modeled. |
| Thermal output and CO₂ rate are simplified gameplay calculations. | Could be mistaken for a real plant performance or emissions estimate. | Kept as scenario estimates and added an explicit on-screen limitation note. These are not universal plant guarantees or a verified emissions inventory. |
| “Homes powered” used a fixed 2 kW/home assumption without saying so. | Could be mistaken for actual household demand data. | Renamed to “Approx. homes powered” and disclosed the 2 kW/home gameplay assumption. |
| The power-plant comparison catalog was rendered twice. | Duplicated UI content and unnecessary scrolling. | Removed the duplicate render call. |
| Mission text promised site selection, free placement, panel orientation and battery wiring, but the inspected interface is a source selector with scenario sliders. | Feature promise exceeded the implementation. | Reworded the mission data to describe the current simplified scenario builder and explicitly identify full placement/wiring as outside this release. |
| Engineer-tier data promised PV I–V/P–V analysis, Betz sizing and LCOE/emissions trade-off mechanics. These mechanics are not present in the inspected mission HTML. | Advanced-tier expectations are not met by the current implementation. | Recorded as a remaining feature gap; do not market these mechanics as available until implemented and tested. |
| Curriculum retained outdated generic PV efficiency ranges and oversimplified grid-voltage wording. | Inconsistent with the corrected technical data elsewhere in the bundle. | Replaced with a scoped commercial crystalline-silicon module snapshot (18.9–24.8% for the cited leading products; not universal) and described inverter output as grid-compatible AC according to local standards. |
| Wind checkpoint asked about doubling wind speed without stating the below-rated condition. | Students could apply the cubic relationship outside rated/cut-out limits. | Clarified that the turbine remains below rated speed and air density/rotor area are unchanged. |

### Current model assumptions

- PV: 750 kW scenario base output; sunlight is a relative control; cloud cover attenuates the direct-beam component; 30° is the scenario reference tilt.
- Hydro: 800 kW at 100% flow, with head and turbine efficiency held constant.
- Wind: 850 kW rated scenario output; 3 m/s cut-in; 9.533 m/s rated; 25 m/s cut-out.
- Thermal: 9.5 kW per fuel-slider percentage point; 0.42 kg CO₂/kWh scenario factor. Both are gameplay assumptions, not plant-specific engineering data.
- “Approx. homes powered” assumes 2 kW per home for the game only.

## Mission 03 — Energy Vault

### Critical defect corrected

The previous model compared stored energy in kWh directly with an evening power shortfall in kW. These units are not interchangeable. It also omitted the duration of the evening deficit, so a storage system could appear to cover a shortfall without holding enough energy for the required time.

### Updated calculation

The revised model now:

1. Calculates the power gap in kW: evening demand minus base generation after demand shifting.
2. Requires the user to choose the event duration in hours.
3. Calculates required energy in kWh: power gap × duration.
4. Applies round-trip efficiency using a transparent equal charge/discharge split as a teaching assumption.
5. Applies storage energy capacity in kWh and a separate maximum discharge-power rating in kW.
6. Reserves 10% of nominal capacity as an explicitly illustrative gameplay reserve.
7. Calculates delivered energy and unserved energy in kWh, and shows ending state of charge.

### Scenario values

| Storage option | Round-trip efficiency | Energy capacity | Maximum discharge power |
|---|---:|---:|---:|
| Lithium-ion battery | 87% | 320 kWh | 200 kW |
| Pumped hydro | 80% | 500 kWh | 250 kW |
| Hybrid battery + hydro | 84% | 420 kWh | 220 kW |

The hybrid values are a gameplay scenario, not a validated hybrid plant specification. The 10% reserve is not a real BMS safety setting. Actual battery operating windows are chemistry- and product-specific.

### Other findings and corrections

| Finding | Impact | Action |
|---|---|---|
| Storage catalog was rendered twice. | Duplicate UI and extra scrolling. | Removed duplicate render call. |
| Mission text implied BMS safe limits were actively modeled. | Current code did not simulate chemistry-specific BMS protections. | Reworded mission objective to describe a scenario capacity/reserve rule and explicitly state that real BMS safety settings are not simulated. |
| Learning text said grid electricity must be used as it is made and that electricity cannot be stored directly, without enough nuance. | Oversimplifies how grid balancing and storage work. | Reframed: AC grid supply and demand must be balanced; storage converts electrical energy into another form and back. |
| Engineer checkpoint described a universal 20–80% SOC window. | No single SOC window applies to every chemistry/product. | Replaced with manufacturer-specified operating-window language and clarified that avoiding extremes can reduce degradation. |
| The storage technology comparison did not explicitly distinguish power from energy and duration in the challenge. | Students could overlook the kW/kWh distinction. | Added an event-duration control and readouts for power gap, required energy, delivered energy, discharge power and unserved energy. |
| Engineer-tier data promised hybrid ESS dispatch, frequency regulation and cycle-life/cost optimization, which are not implemented in the inspected mission HTML. | Advanced-tier feature promise exceeds the current release. | Recorded as a remaining feature gap; do not claim these mechanics are available until implemented and tested. |

## Automated tests executed

- `test_missions_02_03.mjs` — passed. Checks PV attenuation, hydro proportionality, wind cut-in/rated/cut-out boundaries, power/energy separation, duration, storage capacity, and discharge-power limits.
- `validate_power_on.py` — passed. Five JSON bundles, ten domains, 30 modules, both assessment tiers, arithmetic and inline JavaScript syntax checks.
- `test_simulation_models.mjs` — passed. Existing World 8 and World 9 model checks.

## Remaining work before publication

1. Implement or remove the unimplemented Engineer-tier feature promises for Missions 02 and 03.
2. Decide whether the full free-placement power-station builder is required for V2.1 or should be a later release feature.
3. Add a genuine storage technology comparison that includes duration, power rating, energy capacity, efficiency and use case for each technology.
4. Conduct live browser testing of all Mission 02/03 controls, keyboard operation, screen-reader labels, reduced motion, local save/restore and narrow mobile layouts.
5. Have a qualified electrical/power-systems reviewer check the scenario assumptions and learning explanations.

## Release decision

**Mission 02:** Core simulation usable as a simplified teaching model after the documented corrections; advanced Engineer mechanics and full builder experience remain incomplete.  
**Mission 03:** Major kW/kWh/duration defect corrected; core challenge now models power, energy, efficiency, capacity and power rating separately. Advanced frequency/cycle-life mechanics and real BMS behavior remain outside the current implementation.  
**Overall:** Do not describe Missions 02 and 03 as fully production-certified until remaining feature-scope, live browser/device, accessibility and expert-review items are closed.
