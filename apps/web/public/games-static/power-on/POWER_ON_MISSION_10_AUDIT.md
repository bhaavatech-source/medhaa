# Power On V2.1 — Mission 10 Master Engineer Audit

## Scope
Reviewed the Mission 10 definition in `power_on_v2_bundle_03_missions.json`, the World 10 implementation in the Part 2 HTML, the assessment blueprint, and the economy/report configuration. This was a source-code and curriculum desk audit plus automated checks; it was not a live student or device test.

## Confirmed strengths
- Mission 10 links all ten curriculum domains and follows Mission 09.
- The mission includes learn, experiment, build, manage and reflect stages.
- The financial panel calculates simple payback, simple annual ROI, NPV and IRR for selected upgrade projects.
- The UI presents a capital budget and a configurable discount/hurdle rate for the Engineer tier.
- Mission 10 has a dedicated assessment checkpoint and contributes to the Energy Engineer Report.

## Corrections made
1. Corrected the financial-appraisal wording: simple ROI is a screening ratio and must not be compared directly with the discount rate. NPV and IRR are the discounted-cash-flow measures; compare IRR with the risk-adjusted hurdle rate.
2. Added an explicit on-screen model note explaining that the calculator assumes constant annual net cash flow over eight years and excludes inflation, tax, financing structure, escalation, asset degradation, replacement capex, residual value and changing tariffs.
3. Corrected the Engineer-tier concept explanation that previously implied ROI itself must exceed the cost of capital.
4. Added explicit Mission 10 age-tier objectives and learning scope to the curriculum data. Ages 10–14 are framed around matching supply and demand, essential services, budget and trade-offs; NPV, IRR, LCOE and ESCO contracting are extension concepts rather than required mastery. Ages 15+ retain the advanced audit and appraisal scope.
5. Added mission-level model-boundary disclosures for the 24-hour stress test and financial model.
6. Added `mission_10_financial_model_notes` to the economy/config bundle.

## Important gaps — not represented as completed
1. **The advertised full-city energy-system builder is not present as a fully integrated, free-design tool in the inspected World 10 UI.** The current World 10 implementation is primarily a six-project capital-upgrade selector and financial appraisal panel. It does not yet let students freely size and connect generation, storage, transmission, distribution and demand assets as one coherent city design.
2. The mission definition describes a cloud-storm + evening-peak + feeder-fault 24-hour stress test. The inspected World 10 UI does not implement a complete integrated electrical-network stress solver for those simultaneous events. Do not describe it as a validated grid simulation.
3. The age-tier curriculum overrides are specification data. The current World 10 UI still presents the same core project-selection and financial-metric interface to both tiers; the simplified Explorer pathway is not yet fully implemented in the UI.
4. The project assumptions (capex, annual savings, O&M, EMIS uplift and equipment performance) are illustrative. They are not supplier quotes or validated site measurements.
5. The financial calculator uses constant annual net cash flow over eight years. It does not model taxes, financing, inflation, escalation, degradation, replacement, salvage/residual value, tariff changes or risk distributions. IRR is only a single-rate solution for this simplified conventional cash-flow shape.
6. The UI mentions LCOE and ESCO performance contracting in the learning objective, but the inspected World 10 calculator does not implement a complete LCOE or ESCO contract model.

## Validation performed
- `python validate_power_on.py` — passed (10 missions, 10 domains, 30 modules; assessment blueprints matched in both tiers; existing scientific/model checks passed).
- Existing Node test suites for simulation models and Missions 02–09 — passed.
- New `node test_mission_10.mjs` — passed. Checks Mission 10 linkage, age-tier objectives, financial wording/model disclosures, and reference NPV/IRR arithmetic for an eight-year constant-cash-flow annuity.
- HTML inline JavaScript syntax — passed through the project validator.
- ZIP archive integrity — verified after packaging.

## Release status
Mission 10's financial language and curriculum specification have been improved, but Mission 10 is **not fully complete as the capstone engineering-design experience described in its mission brief**. The integrated city builder, simultaneous 24-hour engineering stress test, genuinely age-differentiated UI and full LCOE/ESCO models remain outstanding. Live browser/device testing and independent engineering/education review also remain outstanding.
