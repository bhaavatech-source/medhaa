# Power On V2.1 — Missions 04 & 05 Audit

## Scope
Reviewed the Mission 04/05 mission definitions, assessment content, and unified mission-hub simulation/rendering code in the prior audited package.

## Mission 04 — Power Network

### Corrections
- Replaced the simulation's single-phase/DC-like `P = V × I` current calculation with a simplified balanced three-phase AC model: `P = √3 × V_LL × I_L × PF`.
- Calculated modeled three-phase conductor loss as `3 × I_L² × R_phase`; power factor is held at 0.90 to isolate the voltage/current relationship. The resistance input is interpreted per phase.
- Revised the Engineer explanation to state the assumptions behind the 12× current and 144× loss comparison.
- Expanded the grid journey assessment to include substation and local distribution, not just a transmission line and home.
- Clarified that a stated 70% reduction applies to transformer core loss only, not all system losses.

### Remaining limitations
This is still a teaching model, not a power-flow solver. It omits reactive power flow, line charging, voltage regulation, transformer impedance, corona, skin effect, conductor temperature, protection, network topology and operational constraints. A fixed PF is assumed. The game's target-loss threshold is a pedagogical challenge, not a grid planning criterion.

## Mission 05 — Watt Detective

### Corrections
- Removed wording that could imply the virtual 3,000 W scenario cap is a real breaker rating or wiring-safety limit.
- Changed the status label from “BREAKER TRIPPED / Circuit Safe” to “GAME LOAD LIMIT EXCEEDED / WITHIN GAME LOAD LIMIT”.
- Clarified the mission objective as managing a modeled load threshold, not determining household circuit safety.
- Replaced universal-sounding standby-energy claims with context-dependent language and a measurement-based explanation.
- Revised the standby checkpoint explanation to avoid implying that every television or household has the same standby draw.
- Clarified that the simple bill estimate excludes fixed charges, taxes and tariff slabs as already specified in the model.

### Remaining limitations
The household appliance wattages and standby watts are illustrative. The game does not model real circuit voltage, current, power factor, diversity, cable ampacity, breaker curves, inrush current, earthing or local electrical codes. The 3,000 W cap must never be presented as a household safety recommendation. Standby share should be calculated from device-level measurements if a real-world estimate is desired.

## Verification status
- JSON syntax: checked.
- Existing project validator: run after edits.
- Existing simulation regression suite: run after edits.
- New Mission 04/05 assertions: check for three-phase formula and non-safety load-cap wording.
- Full interactive browser/device testing and independent electrical-engineer review remain outstanding.

**Status: source corrections implemented; static and automated verification only. Not production-certified.**
