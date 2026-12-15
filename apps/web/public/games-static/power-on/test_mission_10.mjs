import fs from 'node:fs';
import assert from 'node:assert/strict';
const dir = new URL('.', import.meta.url);
const htmlName = fs.readdirSync(new URL('.', import.meta.url)).find(n => n.startsWith('Power_On_v2_') && n.includes('Part_2')) || '';
assert.ok(htmlName, 'Part 2 mission HTML exists');
const html = fs.readFileSync(new URL(encodeURIComponent(htmlName).replaceAll('%2F','/'), dir), 'utf8');
const missions = JSON.parse(fs.readFileSync(new URL('power_on_v2_bundle_03_missions.json', dir), 'utf8'));
const config = JSON.parse(fs.readFileSync(new URL('power_on_v2_bundle_05_config_economy_ui.json', dir), 'utf8'));
const m10 = missions.missions.find(x => x.mission_id === 'mission_10_master_engineer');
assert.ok(m10, 'Mission 10 exists');
assert.equal(m10.mission_number, 10);
assert.ok(m10.linked_domains.length >= 9, 'Mission 10 integrates the curriculum domains');
assert.ok(m10.age_tier_overrides.ages_10_14.objective, 'Explorer age-tier objective is explicit');
assert.ok(m10.age_tier_overrides.ages_15_plus.financial_model_boundaries.length >= 3, 'Engineer model limitations are disclosed');
assert.match(html, /Return on Investment \(ROI\)/);
assert.match(html, /Screening ratio; not directly comparable to discount rate/);
assert.match(html, /Compare with the project's risk-adjusted hurdle rate/);
assert.match(html, /constant for 8 years/);
assert.match(html, /must not be compared directly with the cost of capital/);
assert.ok(config.mission_10_financial_model_notes.roi_interpretation.includes('must not be compared directly'));
// Check reference annuity arithmetic for the calculator's stated constant-cash-flow approach.
const capex=100000, annualNet=20000, rate=.10, years=8;
const npv = Array.from({length:years},(_,i)=>annualNet/Math.pow(1+rate,i+1)).reduce((a,b)=>a+b,0)-capex;
assert.ok(Math.abs(npv - 6698.524) < 1, 'NPV reference case');
const irr = annualNet/capex; // for this case, 8-year annuity IRR is not 20%; solve independently below
let lo=-.5, hi=2;
for(let i=0;i<100;i++){const mid=(lo+hi)/2;let v=-capex;for(let y=1;y<=years;y++)v+=annualNet/Math.pow(1+mid,y);if(v>0)lo=mid;else hi=mid;}
assert.ok( Math.abs((lo+hi)/2 - .118) < .005, 'IRR reference case');
console.log('Mission 10 assertions passed: mission integration, age-tier objectives, financial metric interpretation, model-boundary disclosures and reference NPV/IRR arithmetic.');
