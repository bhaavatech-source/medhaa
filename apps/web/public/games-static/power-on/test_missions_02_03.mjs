import fs from 'node:fs';
import assert from 'node:assert/strict';

const htmlPath = new URL('./Power_On_v2_%23U2014_Unified_Mission_Hub___Integration_Shell.html', import.meta.url);
const html = fs.readFileSync(htmlPath, 'utf8');
const script = [...html.matchAll(/<script\b[^>]*>([\s\S]*?)<\/script\s*>/gi)]
  .map(match => match[1]).find(source => source.includes('function getWorldLabEvaluation(id)'));
assert.ok(script, 'Could not locate the unified mission simulation script.');
const start = script.indexOf('function getWorldLabEvaluation(id)');
const end = script.indexOf('\n    function updateLabField(', start);
assert.ok(start >= 0 && end > start, 'Could not isolate getWorldLabEvaluation.');
const source = script.slice(start, end);
const scenario = { daytime_generation_kw: 500, evening_demand_kw: 700 };
function evaluate(id, tier, lab) {
  const appState = { tier, labs: { w2: {}, w3: {}, ...lab } };
  const POWER_ON_DATA = { sims: { city_scenarios: { storage_challenge_scenario: scenario } } };
  return new Function('appState', 'POWER_ON_DATA', `${source}; return getWorldLabEvaluation;`)(appState, POWER_ON_DATA)(id);
}

// Mission 02: wind cut-in, rated output and cut-out boundaries.
let r = evaluate(2, 'explorer', { w2: { source: 'wind', wind: 2.9 } });
assert.equal(r.powerKW, 0, 'Wind below cut-in must produce zero output.');
r = evaluate(2, 'explorer', { w2: { source: 'wind', wind: 9.533 } });
assert.equal(r.powerKW, 850, 'Wind at rated speed must reach rated output.');
r = evaluate(2, 'explorer', { w2: { source: 'wind', wind: 25 } });
assert.equal(r.powerKW, 0, 'Wind at/above cut-out must produce zero output.');
r = evaluate(2, 'explorer', { w2: { source: 'solar', sunlight: 80, cloud: 100, tilt: 30 } });
assert.equal(r.powerKW, 0, 'Full cloud attenuation must reduce this direct-beam teaching model to zero.');
r = evaluate(2, 'explorer', { w2: { source: 'hydro', flow: 50 } });
assert.equal(r.powerKW, 400, 'Hydro output should scale linearly with flow when head and efficiency are held constant.');

// Mission 03: verify power and energy are compared over a defined duration.
r = evaluate(3, 'explorer', { w3: { storageType: 'battery', chargeRate: 280, dischargeRate: 210, durationHours: 2, demandShift: 100 } });
assert.equal(r.shortfall, 100, 'Scenario power gap should be 100 kW after demand shifting.');
assert.equal(r.requiredEnergyKWh, 200, 'Two-hour 100 kW deficit requires 200 kWh.');
assert.equal(r.dispatchKW, 100, 'Dispatch power should match the 100 kW shortfall when the requested rating is higher.');
assert.equal(r.passed, true, 'Default battery case should cover the modeled two-hour event.');
r = evaluate(3, 'explorer', { w3: { storageType: 'battery', chargeRate: 100, dischargeRate: 200, durationHours: 4, demandShift: 0 } });
assert.equal(r.requiredEnergyKWh, 800, 'Four-hour 200 kW deficit requires 800 kWh.');
assert.equal(r.passed, false, 'A small battery must not pass a multi-hour 800 kWh deficit.');
assert.ok(r.unmetEnergyKWh > 0, 'Unserved energy must be reported in kWh.');
r = evaluate(3, 'explorer', { w3: { storageType: 'battery', chargeRate: 450, dischargeRate: 400, durationHours: 1, demandShift: 0 } });
assert.equal(r.dispatchKW, 200, 'Requested discharge must be limited by the system power rating.');

console.log('Mission 02/03 tests passed: PV attenuation, hydro proportionality, wind operating limits, kW/kWh separation, event duration, storage capacity and power limits.');
