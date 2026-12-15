# Power On – Source Traceability

## Current source register

The five JSON bundles carry a `scientific_reference_register` with source IDs, organizations, titles, URLs, what each source supports and the access date. Corrected values and model assumptions include source references where relevant.

## Important distinction

A source appearing in a curriculum `sources` array does not prove that the exact cited statement was checked against that source. The original ZIP did not contain the full source documents named in several of those arrays. Those documents therefore remain pending direct page-level verification.

## Missing original source files

The original curriculum lists documents such as `Chapter2.pdf`, `what_is_energy.pdf`, `Unit-1.pdf`, `Fundamentals of Renewable Energy.docx`, `SM_6th-Sem_Elect_RENEWABLE-ENERGY-SYSTEM.pdf`, `renewable_energy.pdf`, `Types-of-energy-sources.pdf`, `Module12_0.pdf`, `3Ch10.pdf`, `02_swift_fact_sheet_appliances.pdf` and `clasp_mohanty.pdf`. They were not included in the uploaded ZIP, so page-level verification against them could not be completed.

## Data that must be refreshed at deployment

- BEE appliance label schedules and validity periods.
- State/distribution-company tariff schedules and billing rules.
- State/utility supply codes and applicable CEA/BIS standards.
- Current manufacturer datasheets for solar modules, inverters, batteries, appliances and drives.
- Current emissions factors and lifecycle inventory boundaries for any real-world emissions comparison.

## Source links

For corrected physical GWP100 values, use the IPCC AR6 WGI errata dated 7 October 2025. The separate WGIII Annex II inventory convention is retained only as a clearly distinguished reporting-method note. See the `scientific_reference_register` embedded in each JSON bundle and the source list in `POWER_ON_SCIENTIFIC_VALIDATION_REPORT.md`.
