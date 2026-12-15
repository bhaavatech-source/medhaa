# Power On V2.1 – Scientific Validation & Correction Report

**Status:** Revised release candidate; not a substitute for final subject-matter-expert sign-off or formal product certification.  
**Review date:** 14 December 2026  
**Source baseline:** `power_on_v2_bundle_03_missions.zip` supplied in this conversation.

## 1. Corrections implemented

### Solar irradiance and PV ratings

- Corrected the total solar irradiance reference from 1,368 to approximately **1,361 W/m²** at 1 AU. The value varies slightly; it is not ground-level panel irradiance.
- Kept PV Standard Test Conditions distinct: **1,000 W/m²**, **25 °C cell temperature**, **AM1.5**.
- Updated the commercial crystalline-silicon module reference to **18.9–24.8%** with a **22.7% shipment-weighted average** for the Fraunhofer ISE Q4-2024 dataset. This is a dated market snapshot, not a universal current product specification.
- Removed obsolete generic efficiency ranges for polycrystalline and mixed thin-film entries. Their performance is now marked as technology/subtype and datasheet dependent.
- Clarified that a laboratory record is not a typical installed module efficiency.

### Greenhouse-gas Global Warming Potential

- Removed the legacy methane GWP value of 21 and nitrous oxide value of 270.
- Updated the **physical GWP100 values** to the corrected IPCC AR6 WGI table in the official **7 October 2025 errata**:
  - CO₂: 1
  - Fossil CH₄: 28.1
  - Non-fossil CH₄: 25.3
  - N₂O: 267
- Added a critical distinction: the separately published AR6 WGIII Annex II inventory convention lists methane source-category factors of 27 (biogenic/fossil combustion) and 29.8 (fossil fugitive/process). This convention is not the same as the corrected WGI physical GWP table. The game and any formal emissions inventory must state which framework/version is being used; do not mix the two sets.
- Removed the misleading “times more heat per molecule” wording. GWP compares the time-integrated climate impact of equal emitted masses over a stated time horizon.
- Removed old IPCC 2007 emissions shares and outdated 2001-era future projections from the main climate concept summary.

### Transmission and distribution

- Added a balanced three-phase AC model and explicit assumptions to the 5 MW, 1,480 km, 120 kV vs 765 kV teaching benchmark.
- The scenario states power factor 0.57735 and equivalent per-phase resistance 202 Ω. It uses:
  - `P = √3 × V_LL × I_L × PF`
  - `P_loss = 3 × I_L² × R_phase`
- Recomputed the benchmark values:
  - 120 kV: approximately 41.67 A, 1.05 MW three-phase resistive loss, 78.96% efficiency.
  - 765 kV: approximately 6.54 A, 25.89 kW three-phase resistive loss, 99.48% efficiency.
- Explicitly states that the scenario omits reactive power flow, line charging, corona, voltage regulation, temperature and network constraints. It is not a transmission-line design example.
- Replaced the mixed 120/230/240 V residential reference list with an India-oriented illustrative reference: 230 V single-phase line-to-neutral and 400 V three-phase line-to-line. Actual supply conditions depend on current State/utility rules.

### Battery and hydrogen storage

- Added a PV-coupled battery scenario with **87% AC round-trip efficiency**. Charge and discharge losses are now represented in the Worlds 06–10 hourly model.
- Hydrogen is explicitly represented as stored **chemical energy (kWh-LHV)**, not electricity.
- Added illustrative electrolysis, fuel-cell and power-electronics efficiencies (55%, 50%, and 98% in each direction). The resulting simplified AC-to-AC return is approximately **26.4%**.
- The simulation now applies conversion losses during hydrogen charging and discharge; it no longer returns stored hydrogen energy as if it were electricity at 100% efficiency.
- The efficiency figures are model assumptions, not universal equipment ratings. Actual performance depends on technology, operating point, compression, storage, auxiliaries and system boundary.

### Variable-speed drives, boiler heat recovery and household consumption

- Corrected the fan/pump affinity-law explanation: at 50% speed, the ideal cubic-law shaft-power ratio is **12.5%**, not a universal 25% electrical-energy result. Real savings depend on the system curve, static head, motor/drive efficiency, minimum speed and controls.
- Removed generic motor-life, motor starting-current and VFD efficiency claims that were presented as universal rules; replaced them with manufacturer/system-dependent explanations.
- Corrected the economiser corrosion check: the game now compares a modeled flue-gas exit temperature (220 °C baseline minus temperature drop) with a 120 °C scenario dew-point threshold. The previous version incorrectly compared the temperature drop itself with a dew-point temperature. The 22 °C-to-1% fuel-saving relationship remains explicitly a gameplay assumption, not a universal boiler rule.
- Renamed the 3,000 W house threshold as a **virtual-house simulation load cap**. It is not a real circuit-breaker rating, wiring limit or electrical safety rule.
- Clarified that appliance wattages are illustrative and that real Indian appliance data should come from the nameplate or current BEE product label.
- Clarified that ₹/kWh in the calculator is user-entered and illustrative; actual tariffs vary by State, distribution company, consumer category, slabs, fixed charges, taxes and subsidies.
- Localized the financial appraisal displays to INR and marked all portfolio costs, savings and budgets as illustrative game assumptions, not supplier quotations.

### Assessments and age scope

- Rebuilt the five-item pre/post assessments for each active tier around matched competencies: energy/power, generation, storage, transmission/distribution and consumption/standby.
- Kept questions comparable but not identical. The report explicitly says these short tests are formative and are not validated psychometric instruments.
- The release candidate explicitly supports ages **10–14** and **15+**. A separate 5–9 curriculum is not included and must not be implied by legacy UI strings.

### Technical changes

- Added browser `localStorage` progress fallback for the unified hub and extended Worlds 06–10 page when `notebookAppApi` is not available.
- Fixed cross-page and redirect URLs that previously used an em dash filename while the actual archive filenames contain literal `#U2014`/`#U201310` text. The `#` characters are URL-encoded as `%23`.
- Added an `index.html` entry point and Windows PowerShell local-server launcher.
- Renamed the World 08 emissions display to a relative scenario index and removed false “Mt CO₂e” precision. The underlying weights are game scoring parameters, not a verified emissions inventory.
- Renamed the World 08 reliability display to a firm-generation-share proxy; it is not a formal utility reliability metric.
- Clarified that World 08 emissions and air-pollutant values are relative game indices, not tonnes of CO₂-equivalent or a national forecast; mission objectives now match those implemented indices and explain the limits of real GWP accounting.
- Corrected World 09 self-sufficiency accounting: grid-connected mode reports local self-sufficiency from grid imports; island mode reports the share of total demand served and separately accumulates unserved energy in kWh. The V2G control is explicitly described as load shifting, not a full EV battery-state-of-charge model.

## 2. Model assumptions that remain illustrative

These values are explicitly game scenarios and must not be reused as universal facts:

- 3,000 W virtual-house load cap.
- 5 MW, 1,480 km transmission comparison with PF 0.57735 and 202 Ω/phase.
- Coal-to-hot-water stage efficiencies and the resulting 19.1% / 24.3% example.
- Hydrogen electrolysis/fuel-cell model efficiencies.
- 87% PV-coupled battery AC round-trip efficiency.
- World 08 emissions, pollutant and reliability indices.
- Appliance wattages, standby assumptions, tariff inputs and city load profiles.

## 3. Remaining expert-review requirements before public launch

1. Have a qualified electrical-power engineer review the transmission, grid-stability, protection, microgrid, motor and transformer models.
2. Have a renewable-energy specialist review solar, wind, hydro, biomass, geothermal, OTEC and solar-thermal performance assumptions.
3. Have a battery/hydrogen specialist review the energy-storage model, storage duration, pressure/compression assumptions, safety and degradation treatment.
4. Have a climate/emissions specialist review all emissions inventory boundaries, emission factors and GWP-based calculations.
5. Verify any real Indian tariffs, appliance labels, State supply-code values and current standards immediately before release.
6. Have a teacher/learning designer review reading level, misconceptions, accessibility and assessment validity for both age tiers.

## 4. Key sources

- NASA Goddard Space Flight Center, Solar Irradiance Science: https://earth.gsfc.nasa.gov/climate/projects/solar-irradiance/science
- IPCC AR6 WGI Chapter 7: https://www.ipcc.ch/report/ar6/wg1/chapter/chapter-7/
- IPCC AR6 WGI official errata (version 7 October 2025): https://www.ipcc.ch/report/ar6/wg1/downloads/report/IPCC_AR6_WGI_Errata.pdf
- IPCC AR6 WGIII Annex II: https://www.ipcc.ch/report/ar6/wg3/downloads/report/IPCC_AR6_WGIII_Annex-II.pdf
- NREL, Hydrogen round-trip energy storage example: https://www.nrel.gov/docs/fy21osti/79747.pdf
- NREL Annual Technology Baseline 2024, PV-plus-battery: https://atb.nlr.gov/electricity/2024/2023/utility-scale_pv-plus-battery
- Fraunhofer ISE, Photovoltaics Report: https://www.ise.fraunhofer.de/content/dam/ise/de/documents/publications/studies/Photovoltaics-Report.pdf
- BEE Standards & Labelling: https://beeindia.gov.in/show_content.php?level=1&lid=322&ls_id=372
- India low-voltage supply-code example (PSPCL): https://pspcl.in/pdfs/twenty-seventeen/07/SupplyCode20242507.pdf
- Bharat Skills, Electrician (Power Distribution), three-phase power formulas: https://bharatskills.gov.in/pdf/E_Books/CTS/64/English/TT/Electrician%20%28PD%29%20-%201st%20Year%20-%20TT%20%282022%29.pdf
