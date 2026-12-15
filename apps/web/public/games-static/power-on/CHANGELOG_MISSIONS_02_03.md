# Mission 02 & 03 audit changes

- Corrected Mission 02 wind model operating boundaries to 3 m/s cut-in, 9.533 m/s rated and 25 m/s cut-out.
- Changed Mission 02 hydro model to linear flow scaling under fixed-head/fixed-efficiency assumptions.
- Reworked Mission 02 PV teaching model and disclosed its simplifications.
- Disclosed thermal output, CO₂ and homes-powered gameplay assumptions.
- Removed duplicate power-plant and storage catalog rendering.
- Corrected Mission 03 dimensional mismatch: kW, kWh and duration are now separate.
- Added event duration, separate storage energy capacity and discharge power limits, round-trip loss handling, a scenario reserve and ending state of charge.
- Updated Mission 02/03 mission text to match the implemented experience and clarify feature boundaries.
- Corrected outdated PV curriculum wording, AC grid/storage wording and two assessment-question ambiguities.
- Added `test_missions_02_03.mjs` for the revised simulation calculations.
