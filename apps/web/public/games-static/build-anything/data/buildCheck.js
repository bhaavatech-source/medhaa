// data/buildCheck.js
// Build check for a device kit.
// 1. Every device part must be on the sandbox stage.
// 2. All of them must be joined into one machine (extra pieces are allowed but reported).
// 3. Device rules must hold for that machine (for example: it needs a power source).
// Pure logic, so it can be tested without the page.

export const RULES = {
  power: {
    label: "Power",
    parts: ["battery", "solar_panels", "fuel_cells", "electric_generator"],
    message: "Needs a power source joined in: a battery, solar panel, fuel cell or generator."
  },
  control: {
    label: "Control",
    parts: ["microcontroller", "cpu", "esc", "engine_control_unit", "digital_signal_processor"],
    message: "Needs a controller joined in: a microcontroller or CPU to decide what the device does."
  },
  cooling: {
    label: "Cooling",
    hot: ["heating_plate", "cpu", "gpu", "reactor_core"],
    cool: ["cooling_systems", "heat_insulation"],
    message: "Hot parts need cooling or insulation joined in, so the device does not overheat."
  }
};

// required: [{ id, name }]   units: [{ uid, techId }]   links: [{ a, b }]   rules: ["power", ...]
// connections (optional): [[techIdA, techIdB, kind], ...] real links the device needs.
export function checkBuild(required, units, links, rules = [], connections = []) {
  const byUid = new Map(units.map(u => [u.uid, u]));
  const parent = new Map(units.map(u => [u.uid, u.uid]));
  const find = (x) => (parent.get(x) === x ? x : (parent.set(x, find(parent.get(x))), parent.get(x)));
  links.forEach(l => {
    if (parent.has(l.a) && parent.has(l.b)) parent.set(find(l.a), find(l.b));
  });

  const parts = required.map(r => {
    const mine = units.filter(u => u.techId === r.id);
    return { id: r.id, name: r.name, present: mine.length > 0, mine, joined: false };
  });

  const missing = parts.filter(p => !p.present).map(p => p.name);
  if (missing.length) {
    return { ok: false, parts, missing, unjoined: [], loose: 0, rules: [],
      message: `Missing: ${missing.join(", ")}. Add them to the sandbox from this device's parts.` };
  }

  const anchor = find(parts[0].mine[0].uid);
  parts.forEach(p => { p.joined = p.mine.some(u => find(u.uid) === anchor); });

  // Devices with real connections: every listed connection must be joined.
  if (connections.length) {
    const nameOf = id => (required.find(r => r.id === id) || { name: id }).name;
    const has = (a, b) => links.some(l => {
      const ua = byUid.get(l.a), ub = byUid.get(l.b);
      return ua && ub && ((ua.techId === a && ub.techId === b) || (ua.techId === b && ub.techId === a));
    });
    const notMade = connections.filter(([a, b]) => !has(a, b));
    parts.forEach(p => { p.joined = connections.filter(c => c[0] === p.id || c[1] === p.id).every(([a, b]) => has(a, b)); });
    if (notMade.length) {
      const list = notMade.slice(0, 4).map(([a, b]) => `${nameOf(a)} ↔ ${nameOf(b)}`).join(", ");
      return { ok: false, parts, missing: [], unjoined: notMade.map(([a, b]) => `${nameOf(a)} ↔ ${nameOf(b)}`), loose: 0, rules: [],
        connectionsMade: connections.length - notMade.length, connectionsTotal: connections.length,
        message: `${connections.length - notMade.length} of ${connections.length} real connections made. Still to join: ${list}${notMade.length > 4 ? ` and ${notMade.length - 4} more` : ""}.` };
    }
  }
  const unjoined = parts.filter(p => !p.joined).map(p => p.name);
  if (unjoined.length) {
    return { ok: false, parts, missing: [], unjoined, loose: 0, rules: [],
      message: `Not joined yet: ${unjoined.join(", ")}. Join them to the rest with a matching joint or an adapter.` };
  }

  // Rules are checked against the machine the device parts are joined into.
  const machine = units.filter(u => find(u.uid) === anchor);
  const techs = new Set(machine.map(u => u.techId));
  const ruleResults = rules.map(id => {
    const rule = RULES[id];
    if (!rule) return { id, ok: true, message: "" };
    let ok;
    if (rule.parts) ok = rule.parts.some(t => techs.has(t));
    else ok = !rule.hot.some(t => techs.has(t)) || rule.cool.some(t => techs.has(t));
    return { id, ok, message: ok ? "" : rule.message };
  });
  const failed = ruleResults.filter(r => !r.ok);
  if (failed.length) {
    return { ok: false, parts, missing: [], unjoined: [], loose: 0, rules: ruleResults,
      message: failed.map(f => f.message).join(" ") };
  }

  const loose = units.filter(u => find(u.uid) !== anchor).length;
  return { ok: true, parts, missing: [], unjoined: [], loose, rules: ruleResults,
    message: loose
      ? `✅ Built! Every part is joined into one machine. ${loose} extra piece(s) are not needed for this device.`
      : "✅ Built! Every part is present and joined into one machine." };
}
