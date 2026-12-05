// data/deviceDiagram.js
// Draws a picture of a finished device from its parts. Each part is placed by its role:
//   body (top row: frame, housing, storage)  ->  sensors (left)  ->  controllers (centre)
//   ->  outputs that move, show or send (right)  ->  power sources (bottom).
// Lines show how things connect: signal (sensor to controller), command (controller to output),
// power (source to parts) and motion (a chain of parts when a device has no controller).
// This is a simplified guide drawn from part roles, not an engineering drawing.

const SOURCES = new Set(["battery", "solar_panels", "fuel_cells", "electric_generator", "nuclear_battery", "reactor_core", "supercapacitors"]);
const CONTROLS = new Set(["microcontroller", "cpu", "gpu", "tpu", "fpga", "quantum_processor", "edge_computing_chip", "motherboard"]);
const BODY = new Set(["power_management", "firmware_basic", "firmware_standard", "firmware_advanced"]);
const OUTPUT_CATS = new Set(["movement", "manipulation", "display", "communication", "power"]);

export const DIAGRAM_LEGEND = [
  { key: "signal", label: "Data or sound passes between parts", color: "#4ecdc4" },
  { key: "power", label: "Power flows from the source", color: "#ffb020" },
  { key: "command", label: "Software runs on a part", color: "#c77cff" },
  { key: "mount", label: "Screwed, glued or slotted together", color: "#8a8f9c" },
  { key: "motion", label: "Turning force or push passed on (gears, chains, shafts)", color: "#b08d57" },
  { key: "flow", label: "Fuel, air, water or coolant flows", color: "#5aa9ff" },
];

// Real connection kinds from devices.js ("connections") map to the same line styles.
const KIND_CLASS = { data: "signal", power: "power", command: "command", mount: "mount", motion: "motion", flow: "flow" };

export function partRole(tech) {
  if (!tech) return "body";
  if (SOURCES.has(tech.id)) return "source";
  if (BODY.has(tech.id)) return "body";
  if (CONTROLS.has(tech.id) || tech.category === "processing" || tech.category === "intelligence") return "control";
  if (tech.category === "sensors") return "sensor";
  if (OUTPUT_CATS.has(tech.category)) return "output";
  return "body";
}

const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const short = (s, n = 22) => (s.length > n ? s.slice(0, n - 1) + "…" : s);

// dev: { parts: [{id, role}] }   getTech: id -> technology (or undefined)
// Layout for devices with real connections: connected parts pull together, and boxes are pushed apart,
// so the picture reads like the real device (the hub part, such as the motherboard, ends up in the middle).
// Deterministic: the same device always gets the same picture.
function graphLayout(nodes, connections, W, H, NW, NH) {
  const idx = new Map(nodes.map((n, i) => [n.id, i]));
  const links = connections.map(([a, b]) => [idx.get(a), idx.get(b)]).filter(([a, b]) => a !== undefined && b !== undefined && a !== b);
  const n = nodes.length;
  const px = nodes.map((_, i) => W / 2 + Math.cos((2 * Math.PI * i) / n) * W * 0.34);
  const py = nodes.map((_, i) => H / 2 + Math.sin((2 * Math.PI * i) / n) * H * 0.36);
  const GX = NW + 16, GY = NH + 14;
  for (let it = 0; it < 1400; it++) {
    const pull = it < 1000 ? 1 : 0;   // last passes only push overlapping boxes apart
    const fx = new Array(n).fill(0), fy = new Array(n).fill(0);
    for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) {
      const dx = px[j] - px[i], dy = py[j] - py[i];
      const ox = GX - Math.abs(dx), oy = GY - Math.abs(dy);
      if (ox > 0 && oy > 0) {
        if (ox / GX < oy / GY) { const s = (dx >= 0 ? 1 : -1) * ox / 2; fx[i] -= s; fx[j] += s; }
        else { const s = (dy >= 0 ? 1 : -1) * oy / 2; fy[i] -= s; fy[j] += s; }
      }
      if (pull) { const d2 = dx * dx + dy * dy + 1; fx[i] -= dx * 300 / d2; fx[j] += dx * 300 / d2; fy[i] -= dy * 300 / d2; fy[j] += dy * 300 / d2; }
    }
    links.forEach(([a, b]) => {
      const dx = px[b] - px[a], dy = py[b] - py[a], d = Math.hypot(dx, dy) || 1;
      const k = (d - 190) * 0.03 * pull;
      fx[a] += (dx / d) * k; fy[a] += (dy / d) * k; fx[b] -= (dx / d) * k; fy[b] -= (dy / d) * k;
    });
    for (let i = 0; i < n; i++) {
      const step = pull ? 0.5 : 1;
      px[i] = Math.min(W - NW / 2 - 8, Math.max(NW / 2 + 8, px[i] + fx[i] * step));
      py[i] = Math.min(H - NH / 2 - 8, Math.max(NH / 2 + 8, py[i] + fy[i] * step));
    }
  }
  nodes.forEach((nd, i) => { nd.x = px[i] - NW / 2; nd.y = py[i] - NH / 2; nd.w = NW; nd.h = NH; });
}

function buildGraphDiagram(dev, getTech) {
  const W = 700, H = 700, NW = 170, NH = 42;
  const nodes = dev.parts.map((p) => {
    const t = getTech(p.id);
    return { id: p.id, role: partRole(t), name: t ? t.name : p.id, icon: t ? t.icon : "🔩", note: p.role || "" };
  });
  graphLayout(nodes, dev.connections, W, H, NW, NH);
  const byId = new Map(nodes.map((n) => [n.id, n]));
  const cx = (n) => n.x + n.w / 2, cy = (n) => n.y + n.h / 2;
  const edges = dev.connections.map(([a, b, kind]) => {
    const na = byId.get(a), nb = byId.get(b);
    if (!na || !nb) return "";
    return `<line class="dg-edge ${KIND_CLASS[kind] || "mount"}" x1="${cx(na)}" y1="${cy(na)}" x2="${cx(nb)}" y2="${cy(nb)}"/>`;
  }).join("");
  const nodeSvg = nodes.map((n) => `<g class="dg-node role-${n.role}" data-part="${esc(n.id)}">
      <title>${esc(n.name)}: ${esc(n.note)}</title>
      <rect x="${n.x}" y="${n.y}" width="${n.w}" height="${n.h}" rx="10"/>
      <text class="dg-icon" x="${n.x + 8}" y="${n.y + n.h / 2 + 6}">${esc(n.icon)}</text>
      <text class="dg-name" x="${n.x + 34}" y="${n.y + n.h / 2 + 5}">${esc(short(n.name, 18))}</text>
    </g>`).join("");
  return `<svg class="device-svg" viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${esc(dev.name)} diagram">
    ${edges}
    ${nodeSvg}
  </svg>`;
}

// Positions (percent of the sandbox stage) for a device kit, using the same layout as its picture,
// so the parts on the stage sit where they sit in the picture.
export function deviceStagePositions(dev) {
  if (!dev.connections || !dev.connections.length) return null;
  const nodes = dev.parts.map((p) => ({ id: p.id }));
  graphLayout(nodes, dev.connections, 1000, 1000, 190, 118);
  const pos = {};
  nodes.forEach((n) => {
    pos[n.id] = { x: Math.min(93, Math.max(7, (n.x + n.w / 2) / 10)), y: Math.min(93, Math.max(7, (n.y + n.h / 2) / 10)) };
  });
  return pos;
}

export function buildDeviceDiagram(dev, getTech) {
  if (dev.connections && dev.connections.length) return buildGraphDiagram(dev, getTech);
  const W = 660, NW = 170, NH = 42, BW = 155, BH = 36, PER_ROW = 4, ROWH = 56, COLX = { sensor: 14, control: 245, output: 476 };
  const nodes = dev.parts.map((p) => {
    const t = getTech(p.id);
    return { id: p.id, role: partRole(t), name: t ? t.name : p.id, icon: t ? t.icon : "🔩", note: p.role || "" };
  });
  const of = (r) => nodes.filter((n) => n.role === r);
  const sources = of("source"), sensors = of("sensor"), controls = of("control"), outputs = of("output"), body = of("body");

  // top row: body parts, five per row
  const bodyRows = Math.ceil(body.length / PER_ROW);
  body.forEach((n, i) => { n.x = 14 + (i % PER_ROW) * (BW + 8); n.y = 12 + Math.floor(i / PER_ROW) * (BH + 8); n.w = BW; n.h = BH; });
  const mainTop = 12 + bodyRows * (BH + 8) + (bodyRows ? 14 : 0);

  // main columns, each centred vertically
  const rows = Math.max(sensors.length, controls.length, outputs.length, 1);
  const place = (list, x) => list.forEach((n, j) => {
    const offset = ((rows - list.length) * ROWH) / 2;
    n.x = x; n.y = mainTop + offset + j * ROWH; n.w = NW; n.h = NH;
  });
  place(sensors, COLX.sensor); place(controls, COLX.control); place(outputs, COLX.output);
  const mainBottom = mainTop + rows * ROWH;

  // bottom row: power sources
  const srcTop = mainBottom + 16;
  sources.forEach((n, i) => { n.x = 14 + (i % PER_ROW) * (BW + 8); n.y = srcTop + Math.floor(i / PER_ROW) * (BH + 8); n.w = BW; n.h = BH; });
  const srcRows = Math.ceil(sources.length / PER_ROW);
  const H = (sources.length ? srcTop + srcRows * (BH + 8) : mainBottom) + 10;

  const cx = (n) => n.x + n.w / 2, cy = (n) => n.y + n.h / 2;
  const edges = [];
  const right = (n) => ({ x: n.x + n.w, y: cy(n) }), left = (n) => ({ x: n.x, y: cy(n) });

  if (dev.connections && dev.connections.length) {
    // Real connections listed for this device are drawn exactly as listed.
    const byId = new Map(nodes.map((n) => [n.id, n]));
    dev.connections.forEach(([a, b, kind]) => {
      const na = byId.get(a), nb = byId.get(b);
      if (!na || !nb) return;
      edges.push(`<line class="dg-edge ${KIND_CLASS[kind] || "mount"}" x1="${cx(na)}" y1="${cy(na)}" x2="${cx(nb)}" y2="${cy(nb)}"/>`);
    });
  } else if (controls.length) {
    sensors.forEach((s) => controls.forEach((c) => edges.push(`<line class="dg-edge signal" x1="${right(s).x}" y1="${right(s).y}" x2="${left(c).x}" y2="${left(c).y}"/>`)));
    controls.forEach((c) => outputs.forEach((o) => edges.push(`<line class="dg-edge command" x1="${right(c).x}" y1="${right(c).y}" x2="${left(o).x}" y2="${left(o).y}"/>`)));
  } else {
    // No controller: sensors act on the parts they sense, and moving parts pass force along in order.
    sensors.forEach((s) => outputs.forEach((o) =>
      edges.push(`<line class="dg-edge signal" x1="${right(s).x}" y1="${right(s).y}" x2="${left(o).x}" y2="${left(o).y}"/>`)));
    for (let i = 0; i + 1 < outputs.length; i++) {
      const a = outputs[i], b = outputs[i + 1];
      edges.push(`<line class="dg-edge motion" x1="${right(a).x}" y1="${right(a).y}" x2="${left(b).x}" y2="${left(b).y}"/>`);
    }
  }
  if (!(dev.connections && dev.connections.length)) {
    const powered = [...controls, ...outputs, ...sensors];
    sources.forEach((s) => powered.forEach((n) =>
      edges.push(`<line class="dg-edge power" x1="${cx(s)}" y1="${s.y}" x2="${cx(n)}" y2="${n.y + n.h}"/>`)));
  }

  const nodeSvg = nodes.map((n) => {
    const w = n.w, h = n.h;
    return `<g class="dg-node role-${n.role}" data-part="${esc(n.id)}">
      <title>${esc(n.name)}: ${esc(n.note)}</title>
      <rect x="${n.x}" y="${n.y}" width="${w}" height="${h}" rx="10"/>
      <text class="dg-icon" x="${n.x + 8}" y="${n.y + h / 2 + 6}">${esc(n.icon)}</text>
      <text class="dg-name" x="${n.x + 34}" y="${n.y + h / 2 + 5}">${esc(short(n.name, w > 160 ? 18 : 16))}</text>
    </g>`;
  }).join("");

  return `<svg class="device-svg" viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${esc(dev.name)} diagram">
    ${edges.join("")}
    ${nodeSvg}
  </svg>`;
}
