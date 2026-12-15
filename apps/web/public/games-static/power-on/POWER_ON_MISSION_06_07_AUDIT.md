# Power On V2.1 — Missions 06 & 07 Pre-Release Audit

## Scope and source files
Reviewed the Mission 06/07 definitions in `power_on_v2_bundle_03_missions.json`, curriculum explanations in `power_on_v2_bundle_02_concepts_curriculum.json`, the Mission 06/07 simulation and rendering code in the Part 2 HTML, and the existing assessment/QA materials. Corrections below are implemented in the source package.

## Mission 06 — Smart City

### Findings and corrections
- The pump/fan cubic affinity-law calculation was displayed as generic motor electrical draw. It is now explicitly labelled as an idealized shaft-power estimate. The explanation now states that the relationship depends on centrifugal equipment and suitable system assumptions; actual electrical input depends on motor/drive efficiency and the system curve.
- The prior lighting description implied that 25 kHz itself maintains tube ionisation and universally removes flicker/thermal loss. That unsupported explanation was removed. The retrofit is now described as an electronic-ballast plus occupancy/daylight-control package, with its 42 kW reduction identified as an illustrative scenario assumption.
- The fixed lighting, HVAC, MDC, and boiler values remain scenario assumptions. The heat-pump example is framed as an illustrative same-useful-heat comparison with approximate COP, not a universal performance guarantee.
- Added an indicative feeder-current calculation at an explicitly stated 400 V three-phase bus and the scenario power factor. The UI now explains that APFC reduces apparent power/current for the same real load; actual I²R loss savings require feeder resistance and operating conditions and are not calculated as a network loss result.
- The economizer's 22°C-to-1% fuel-saving relation remains a gameplay rule, not a thermodynamic model. The flue exit temperature is checked against the stated 120°C scenario dew point; real dew point and corrosion constraints are fuel- and equipment-specific.

### Remaining limitations
No time-series 24-hour dispatch curve, tariff calculation, 30-minute rolling demand integrator, motor starting-current waveform, soft-starter model, capacitor-bank kvar/deadband/hunting logic, real boiler heat balance, measured lighting photometry, or plant-wide energy baseline is implemented in this mission's interactive calculation. The current MDC, APFC, lighting, heat-pump and economizer effects are bounded illustrative scenario levers.

## Mission 07 — Blackout Rescue

### Findings and corrections
- The earlier simulation applied an arbitrary frequency offset to MW imbalance without declaring it as a teaching proxy. The display and source now explicitly label it an illustrative frequency-response proxy, not a validated grid-dynamics result.
- Clarified that frequency depends on inertia, governor/ inverter response, controls, network conditions and time. A simple static coefficient cannot represent these phenomena.
- The scenario units are consistently MW for generation, ESS power and loads. The assumed 80 MW ESS is a power contribution only; energy capacity, state of charge, discharge duration and ramp limits are not represented.
- The hospital/water islanding switch previously changed the display/objective but did not change the calculation. It now transfers the 180 MW critical block to an explicitly assumed local microgrid supply. This is a scenario assumption, not a modeled generator or protection sequence.
- Fault isolation text now avoids claiming that fault current magnitude or relay selectivity is calculated. The fault remains a prescribed emergency state until CB-4 is opened.
- Removed a universal-sounding UFLS threshold statement. Actual under-frequency load-shedding settings are system-specific and coordinated with grid operating requirements.
- Certification messaging now describes success as satisfying the simplified scenario balance and critical-load conditions, not proving real-grid stability.

### Remaining limitations
No short-circuit calculation, relay coordination/selectivity, breaker interrupting duty, voltage stability, transient or dynamic frequency simulation, inertia/governor model, inverter grid-forming controls, battery state-of-charge/energy duration, black-start sequence timing, feeder thermal limits, load ramping, or detailed microgrid synchronization/reconnection is implemented. The 49.7–50.3 Hz band is a game target, not a universal protection or operating limit.

## Verification performed
- Project validator: passed (5 JSON bundles, 10 domains, 30 modules, 10 missions; matched assessment tiers).
- Existing simulation regression suite: passed.
- Mission 02/03 regression suite: passed.
- Mission 04/05 regression suite: passed.
- New Mission 06/07 assertions: passed, including mission sequence, shaft-power assumption labels, current estimate, fault/deficit scenario arithmetic, frequency-proxy disclosures, islanding calculation and terminology.
- Part 2 inline JavaScript syntax: passed (2 script blocks).
- ZIP archive integrity: checked after packaging.

## Not yet verified
A full interactive browser session on desktop and mobile, keyboard/screen-reader review, offline behavior, and independent power-systems engineering review remain outstanding. Automated checks are not a substitute for these activities.

**Status: Mission 06/07 source corrections implemented; static and automated verification passed. Not production-certified.**
