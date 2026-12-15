import fs from 'node:fs';
import assert from 'node:assert/strict';

const htmlPath = new URL('./Power_On_v2_%23U2014_Part_2__Worlds_06%23U201310_(Smart_City,_Blackout_R.html', import.meta.url);
const html = fs.readFileSync(htmlPath, 'utf8');
const script = [...html.matchAll(/<script\b[^>]*>([\s\S]*?)<\/script\s*>/gi)]
  .map(match => match[1]).find(source => source.includes('function computeW8()') && source.includes('function computeW9()'));
assert.ok(script, 'Could not locate the simulation script.');

function extractFunction(name, nextMarker) {
  const start = script.indexOf(`function ${name}(`);
  assert.ok(start >= 0, `Missing ${name} function.`);
  const end = script.indexOf(nextMarker, start);
  assert.ok(end > start, `Could not find end marker for ${name}.`);
  return script.slice(start, end).trim();
}

const computeW8Source = extractFunction('computeW8', '\n    // =========================================================================\n    // WORLD 09');
const computeW8 = new Function('appState', `${computeW8Source}; return computeW8;`)({
  w8: { coal: 45, gas: 25, hydroGeo: 12, windSolar: 13, biogas: 5, labelling: false, methaneCapture: false, scrubbers: false }
});
const baseW8 = computeW8();
assert.equal(baseW8.emissionsIndex, 532, 'World 8 baseline index should equal the documented 532-point scenario baseline.');
assert.equal(baseW8.cutPct, 0, 'World 8 baseline should show 0% relative index reduction.');
assert.equal(baseW8.firmSharePct, 87, 'World 8 firm-generation share proxy should match the initial 87% mix.');

const computeW9Source = extractFunction('computeW9', '\n    function updateW9Slider');

const hydrogenState = { w9: { storageKwh: 0, h2System: true, islandMode: true, hour: 1, smartStandby: false, v2g: false, pvKw: 0 } };
const hydrogenProfile = (hour) => hour === 0 ? { pvGen: 100, load: 0 } : hour === 1 ? { pvGen: 0, load: 20 } : { pvGen: 0, load: 0 };
const computeHydrogen = new Function('appState', 'getHourlyProfile', `${computeW9Source}; return computeW9;`)(hydrogenState, hydrogenProfile);
const hydrogen = computeHydrogen();
assert.equal(hydrogen.hydrogenModel.modeledAcToAcRoundTripPct.toFixed(1), '26.4', 'Hydrogen model should apply electrolysis, fuel-cell and power-electronics losses.');
assert.ok(hydrogen.cur.h2Kwh < 89 && hydrogen.cur.h2Kwh > 47, 'Hydrogen chemical energy should decrease after supplying 20 kWh AC.');
assert.equal(hydrogen.unmetKwh, 0, 'The illustrative 20 kWh load should be fully served in the hydrogen test case.');

const batteryState = { w9: { storageKwh: 100, h2System: false, islandMode: true, hour: 1, smartStandby: false, v2g: false, pvKw: 0 } };
const computeBattery = new Function('appState', 'getHourlyProfile', `${computeW9Source}; return computeW9;`)(batteryState, hydrogenProfile);
const battery = computeBattery();
assert.equal(battery.storageModel.batteryRoundTripEfficiencyPct, 87, 'Battery model should apply the documented 87% AC round-trip efficiency.');
assert.ok(battery.cur.soc < 100 && battery.cur.soc > 75, 'Battery stored energy should fall after discharging to the load.');

console.log('Simulation model tests passed: World 8 index baseline, hydrogen conversion losses, battery round-trip losses and islanded load service.');
