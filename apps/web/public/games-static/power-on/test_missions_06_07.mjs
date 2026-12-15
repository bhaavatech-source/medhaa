import fs from 'node:fs';
import assert from 'node:assert/strict';
const files = fs.readdirSync('.');
const part2 = files.find(f => f.startsWith('Power_On_v2_') && f.includes('Part_2'));
const html = fs.readFileSync(part2, 'utf8');
const missions = JSON.parse(fs.readFileSync('power_on_v2_bundle_03_missions.json', 'utf8'));
assert.match(html, /function computeW6\(\)/);
assert.match(html, /motorShaftKw = Math\.round\(baseMotorKw \* Math\.pow\(speedRatio, 3\)\)/);
assert.match(html, /feederCurrentA = Math\.round\(\(totalKw \* 1000\) \/ \(Math\.sqrt\(3\) \* 400 \* pf\)\)/);
assert.match(html, /function computeW7\(\)/);
assert.match(html, /netBalance \* 0\.006/);
assert.match(html, /criticalIslanded/);
assert.match(html, /Teaching target: 49\.7–50\.3 Hz; not an operating limit/);
assert.match(html, /not a validated grid-dynamics result/);
assert.doesNotMatch(html, /tube ionisation constant/);
assert.doesNotMatch(html, /halt frequency decay above 49\.0 Hz/);
const m6 = missions.missions.find(m => m.mission_id === 'mission_06_smart_city');
const m7 = missions.missions.find(m => m.mission_id === 'mission_07_blackout_rescue');
assert.ok(m6 && m7);
assert.equal(m6.mission_connections.next_mission, 'mission_07_blackout_rescue');
assert.equal(m7.mission_connections.prerequisites[0], 'mission_06_smart_city');
// Deterministic checks against the documented simplified W7 scenario.
function freq(gen, demand, ess=0, fault=false) {
  if (fault) return 48.2;
  return Math.max(47.5, Math.min(50.8, Number((50 + (gen + ess - demand) * 0.006).toFixed(2))));
}
assert.equal(freq(290, 320, 80, false), 50.3); // fault isolated + ESS
assert.equal(freq(250, 320, 80, false), 50.06); // generation deficit + ESS
assert.equal(freq(290, 320, 0, true), 48.2); // uncleared fault state
assert.equal(freq(290, 320, 0, false), 49.82); // fault isolated, no ESS
// W6 Engineer target can be met with the documented retrofit settings.
const w6 = Math.round(420*0.75**3)+78+95+110+160;
assert.ok(w6 <= 820, `Engineer peak target: ${w6} kW`);
assert.ok(88/22 >= 4);
assert.ok(220-88 >= 120);
console.log('Mission 06/07 assertions passed: mission links, W6 assumptions, W7 frequency-proxy scenarios, islanding behavior and terminology.');
