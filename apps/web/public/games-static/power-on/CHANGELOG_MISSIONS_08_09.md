# Changelog — Missions 08 & 09

## Mission 08 — Green Planet
- Reconfirmed and documented relative emissions and pollutant indices as gameplay scores, not measured inventories.
- Preserved explicit separation of corrected IPCC AR6 WGI GWP100 physical metrics from WGIII Annex II inventory conventions.
- Documented the firm-generation share as a proxy, not a grid reliability metric.

## Mission 09 — Future Energy
- Corrected microgrid definition wording; removed the unsupported universal `capacity > peak load` condition.
- Replaced free V2G load reduction with an energy-limited fleet model (60 kWh, 50% initial SOC, 20% reserve, 7 kW charge, 9 kW discharge, 92% charge/discharge efficiency).
- Added visible EV state-of-charge feedback and clarified the pre-storage demand chart.
- Retained explicit battery AC round-trip and hydrogen LHV-based conversion-loss assumptions.

## Validation
All project, prior-mission, and new Mission 08/09 automated checks passed. See `POWER_ON_MISSION_08_09_AUDIT.md` for scope and remaining limitations.
