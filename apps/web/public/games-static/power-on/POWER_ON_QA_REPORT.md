# Power On V2.1 – QA Report

**Build label:** 2.1.0 release candidate  
**Test date:** 14 December 2026

## Automated/static checks

The package includes `validate_power_on.py`, which checks:

- JSON parse validity for all five bundles.
- Ten curriculum domains, thirty modules, ten missions and expected energy taxonomy inventory.
- Mission-to-module references and curriculum topic links.
- Ten mission checkpoints per tier and at least three questions per checkpoint.
- Matched pre/post competency blueprints and valid domain references.
- PV STC values and total solar irradiance reference.
- Household game-cap key and removal of the old breaker-rating key.
- Three-phase transmission current, I²R loss and efficiency arithmetic.
- Multiplicative supply-chain efficiency arithmetic.
- Battery and hydrogen round-trip model values.
- Corrected IPCC AR6 WGI GWP100 values from the 7 October 2025 errata and the separately labelled WGIII Annex II accounting convention.
- Source register coverage.
- Inline JavaScript syntax using Node.js.
- Isolated JavaScript tests for World 08 baseline/index arithmetic and World 09 battery/hydrogen conversion losses and islanded load-service accounting.
- Local progress persistence hooks and encoded cross-page URLs.

Run:

```powershell
python .\validate_power_on.py
```

## Test results

- `python validate_power_on.py`: passed.
- `node test_simulation_models.mjs`: passed (World 08 baseline 532 points; World 09 hydrogen round-trip, battery round-trip and islanded load-service checks).
- Node.js syntax checks for inline scripts in the game HTML: passed.
- HTTP asset checks for `index.html`, both game pages and representative JSON bundles: HTTP 200.
- A headless Chromium browser smoke test was attempted but the execution environment blocked loopback navigation with `ERR_BLOCKED_BY_ADMINISTRATOR`; no claim of full browser interaction testing is made.

## Browser/device checks

The following must be completed in the target hosting environment before public release:

- Chrome, Edge, Firefox and Safari current versions.
- Android Chrome and iOS Safari at common phone and tablet sizes.
- Keyboard-only navigation, visible focus, screen-reader labels and reduced-motion behavior.
- Network failures while loading each JSON bundle.
- LocalStorage disabled/full/private mode and host `notebookAppApi` persistence.
- Reopening the browser and confirming progress restore.
- Returning between the unified hub and Worlds 06–10 with query parameters intact.
- Every mission checkpoint and question type, including keyboard alternatives to drag/tap interactions.
- Audio blocked by browser policy, muted state and no-audio fallback.
- Performance on lower-end mobile devices and under slow network conditions.

## Release assessment

This is a **release candidate with static validation**, not a claim of full production certification. Automated checks and a browser smoke test should pass before deployment; scientific expert review remains required as described in `POWER_ON_SCIENTIFIC_VALIDATION_REPORT.md`.

## Mission 10 audit addendum
- Mission 10 source and curriculum audit: see `POWER_ON_MISSION_10_AUDIT.md`.
- New Mission 10 assertions and reference cash-flow arithmetic test: `test_mission_10.mjs` (passed).
- The integrated free-design city builder, full simultaneous grid stress solver, UI-wired age-tier pathway, full LCOE model and ESCO contract model remain outstanding; see audit report.
