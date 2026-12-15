# Power On V2.1 — Missions 08 & 09 Pre-Release Audit

## Scope
Reviewed the Mission 08/09 definitions in `power_on_v2_bundle_03_missions.json`, their learning content in the curriculum bundle, and the interactive calculations/rendering in the Part 2 HTML. This is a source-code and static-model review; it is not a live student playtest or independent engineering certification.

## Mission 08 — Green Planet

### Findings and verified design boundaries
- The emissions result is a **relative gameplay index**, not tonnes of CO2e, a lifecycle assessment, or a national emissions forecast. Its technology weights and methane-capture points are scenario scoring assumptions, not measured emission factors or calculated methane mass.
- The air-pollutant result is likewise an index. The scrubber reduction is an illustrative game lever, not a universal SO2/NOx removal guarantee.
- The firm-generation share is a dispatchability proxy, not a utility reliability or adequacy metric. It does not calculate capacity credit, forced outages, reserves, transmission constraints, or chronological resource availability.
- The learning text preserves the distinction between physical GWP100 values in the corrected IPCC AR6 WGI errata (CO2=1; fossil CH4=28.1; non-fossil CH4=25.3; N2O=267) and the separate WGIII Annex II inventory convention. The two frameworks must not be mixed.
- The game does not calculate a full lifecycle emissions inventory. Real inventories require activity data, applicable emission factors, a time horizon, and explicit system boundaries.

### Remaining limitations
No fuel-specific stack emissions, lifecycle boundaries, dispatch chronology, marginal emissions, carbon capture mass balance, land-use effects, or pollutant dispersion/health model is implemented. The mission should be presented as comparative environmental reasoning using clearly labelled scenario indices.

## Mission 09 — Future Energy

### Findings and corrections
- Removed the unsupported implication that DOE's microgrid definition universally requires generation capacity to exceed peak load. The curriculum now describes the core definition around defined electrical boundaries, interconnected loads and DERs, and operation as a single controllable entity in grid-connected and islanded modes. Applicable interconnection requirements remain jurisdiction- and project-specific.
- Replaced the prior free V2G load adjustment with an explicit, bounded illustrative EV-fleet energy model. It tracks EV state of charge across the 24 hourly steps, charges only from available PV surplus in the designated midday window, applies a 7 kW charge limit and 9 kW discharge limit, uses 92% charge/discharge efficiency, and preserves a 20% mobility reserve from a 60 kWh fleet battery with 50% initial state of charge.
- Added an EV fleet SOC metric to the interface so students can see that V2G draws from stored energy rather than providing free power. The demand chart is labelled as pre-storage demand; storage flows are accounted for separately.
- Kept the existing battery and hydrogen conversion accounting explicit: battery round-trip efficiency is an illustrative AC-coupled assumption; hydrogen inventory is chemical energy on an LHV basis, not electrical output. The modeled hydrogen AC-to-AC pathway includes electrolysis, fuel-cell conversion, and power-electronics losses in both directions (approximately 26.4% for the stated assumptions).
- Islanded operation calculates unserved energy and load-served share; grid-connected operation calculates grid imports and local self-sufficiency. These are scenario metrics, not certification of microgrid stability or autonomy in a real installation.

### Remaining limitations
The EV model is a single aggregated fleet with fixed illustrative ratings; it does not model individual vehicles, charger availability, driving schedules, degradation, temperature, or network constraints. The PV profile, neighborhood demand, battery ratings, hydrogen tank size, electrolyser/fuel-cell ratings, and efficiencies remain simplified scenario assumptions. No AC power-flow, voltage/frequency dynamics, protection, synchronization, or formal interconnection compliance study is performed.

## Verification performed
- `python validate_power_on.py`: passed (5 JSON bundles, 10 domains, 30 modules, 10 missions; assessment tiers matched).
- `node test_simulation_models.mjs`: passed.
- `node test_missions_02_03.mjs`: passed.
- `node test_missions_04_05.mjs`: passed.
- `node test_missions_06_07.mjs`: passed.
- `node test_missions_08_09.mjs`: passed; asserts mission sequence, emissions/GWP disclosures, microgrid definition wording, bounded EV energy parameters, and hydrogen conversion chain.
- ZIP integrity checked after packaging.

## Not yet verified
A complete interactive browser session, real mobile/tablet testing, keyboard/screen-reader review, offline behavior, student playtesting, and independent climate/energy-systems expert review remain outstanding.

**Status: Mission 08/09 source and curriculum corrections implemented; static and automated checks passed. Not production-certified.**
