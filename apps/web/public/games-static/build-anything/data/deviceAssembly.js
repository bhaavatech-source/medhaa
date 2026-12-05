// Assembled view of a device: the parts drawn where they sit in the real machine.
// Each device layout (data/deviceLayouts.js) splits the device body into zones
// (for headphones: headband, left ear cup, right ear cup). Every part belongs to one zone,
// and the parts are packed inside it. Wires and pipes are drawn between the parts on top.

import { LAYOUTS } from "./deviceLayouts.js";
import { partRole } from "./deviceDiagram.js";

const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const KIND_CLASS = { data: "signal", power: "power", command: "command", mount: "mount", motion: "motion", flow: "flow" };
const ZONE_COLORS = ["#7c5cff", "#4ecdc4", "#ff9f5c", "#5aa9ff", "#c77cff", "#ffb020", "#8bd17c", "#ff6b9a", "#9aa4b8"];
const S = 10; // layout units are 0..100 wide; the picture is 1000 units wide

// Zone labels are uppercase at 16px: about 11 units per letter.
function fitLabel(label, w) {
  const max = Math.floor((w - 24) / 11);
  return label.length > max ? label.slice(0, max - 1) + "…" : label;
}

export function hasAssembly(dev) {
  return !!LAYOUTS[dev.id];
}

function zoneShape(z, color) {
  const { x, y, w, h } = z.box;
  const common = `class="as-zone-shape" style="--zc:${color}"`;
  switch (z.shape) {
    case "ellipse": return `<ellipse ${common} cx="${x + w / 2}" cy="${y + h / 2}" rx="${w / 2}" ry="${h / 2}"/>`;
    case "round": return `<rect ${common} x="${x}" y="${y}" width="${w}" height="${h}" rx="${Math.min(w, h) * 0.28}"/>`;
    case "tri": return `<polygon ${common} points="${x + w / 2},${y} ${x + w},${y + h} ${x},${y + h}"/>`;
    case "arc": return `<path class="as-zone-band" style="--zc:${color}" d="M${x + 20},${y + h - 10} Q${x + w / 2},${y - h * 0.55} ${x + w - 20},${y + h - 10}"/>`;
    case "wheel": return `<ellipse ${common} cx="${x + w / 2}" cy="${y + h / 2}" rx="${w / 2}" ry="${h / 2}"/><ellipse class="as-zone-hub" cx="${x + w / 2}" cy="${y + h / 2}" rx="${w / 6}" ry="${h / 6}"/>`;
    case "none": return "";
    default: return `<rect ${common} x="${x}" y="${y}" width="${w}" height="${h}" rx="8"/>`;
  }
}

// Packs n chips into a zone in a grid, using as much of the zone as possible.
function packZone(z, n) {
  const pad = 10, top = z.shape === "arc" ? 8 : 30;
  const iw = z.box.w - pad * 2, ih = z.box.h - top - pad;
  let best = null;
  for (let cols = 1; cols <= n; cols++) {
    const rows = Math.ceil(n / cols);
    const cw = iw / cols, ch = ih / rows;
    const w = Math.min(190, cw - 10), h = Math.min(58, ch - 10);
    const score = Math.min(w / 150, h / 48);
    if (!best || score > best.score) best = { cols, rows, cw, ch, w, h, score };
  }
  const spots = [];
  const usedRows = best.rows;
  const offY = (ih - usedRows * best.ch) / 2;
  for (let i = 0; i < n; i++) {
    const r = Math.floor(i / best.cols), c = i % best.cols;
    const inRow = Math.min(best.cols, n - r * best.cols);
    const offX = (iw - inRow * best.cw) / 2;
    spots.push({
      x: z.box.x + pad + offX + c * best.cw + (best.cw - best.w) / 2,
      y: z.box.y + top + offY + r * best.ch + (best.ch - best.h) / 2,
      w: best.w, h: best.h,
    });
  }
  return spots;
}

// Where each part sits in the assembled picture (used by the picture and by the checks).
export function assemblyGeometry(dev) {
  const L = LAYOUTS[dev.id];
  if (!L) return null;
  const zones = L.zones.map(([id, label, shape, x, y, w, h]) => ({ id, label, shape, box: { x: x * S, y: y * S, w: w * S, h: h * S } }));
  const byZone = new Map(zones.map((z) => [z.id, []]));
  dev.parts.forEach((p) => { const zid = L.parts[p.id]; if (byZone.has(zid)) byZone.get(zid).push(p.id); });
  const spots = {};
  zones.forEach((z) => {
    const ids = byZone.get(z.id);
    packZone(z, ids.length).forEach((s, i) => { spots[ids[i]] = { ...s, zone: z.id }; });
  });
  return { W: 100 * S, H: L.h * S, zones, spots };
}

// opts.joined: Set of connection indexes that are joined (sandbox progress). Without it, the
// device is drawn complete. Parts with no joined connection are drawn as faint "ghosts".
export function buildAssembledDiagram(dev, getTech, opts = {}) {
  const G = assemblyGeometry(dev);
  if (!G) return "";
  const conns = dev.connections || [];
  const progress = opts.joined instanceof Set;
  const partState = {};
  dev.parts.forEach((p) => {
    if (!progress) { partState[p.id] = "all"; return; }
    const mine = conns.map((c, i) => [c, i]).filter(([c]) => c[0] === p.id || c[1] === p.id);
    const done = mine.filter(([, i]) => opts.joined.has(i)).length;
    partState[p.id] = done === 0 ? "none" : done === mine.length ? "all" : "some";
  });

  const zonesSvg = G.zones.map((z, i) => {
    const color = ZONE_COLORS[i % ZONE_COLORS.length];
    const label = z.shape === "arc" || z.shape === "none" ? "" :
      `<text class="as-zone-label" x="${z.box.x + 12}" y="${z.box.y + 21}">${esc(fitLabel(z.label, z.box.w))}</text>`;
    return `<g class="as-zone" data-zone="${esc(z.id)}"><title>${esc(z.label)}</title>${zoneShape(z, color)}${label}</g>`;
  }).join("");

  const mid = (s) => [s.x + s.w / 2, s.y + s.h / 2];
  const wires = conns.map(([a, b, kind], i) => {
    const sa = G.spots[a], sb = G.spots[b];
    if (!sa || !sb) return "";
    if (kind === "mount" && sa.zone === sb.zone) return ""; // shown by sitting in the same zone
    const [x1, y1] = mid(sa), [x2, y2] = mid(sb);
    const dx = x2 - x1, dy = y2 - y1, len = Math.hypot(dx, dy) || 1;
    const bend = Math.min(60, len * 0.18) * (i % 2 ? 1 : -1);
    const cx = (x1 + x2) / 2 - (dy / len) * bend, cy = (y1 + y2) / 2 + (dx / len) * bend;
    const state = progress ? (opts.joined.has(i) ? "made" : "todo") : "made";
    return `<path class="dg-edge as-wire ${KIND_CLASS[kind] || "mount"} ${state}" data-conn="${i}" d="M${x1.toFixed(1)},${y1.toFixed(1)} Q${cx.toFixed(1)},${cy.toFixed(1)} ${x2.toFixed(1)},${y2.toFixed(1)}"/>`;
  }).join("");

  const chips = dev.parts.map((p) => {
    const s = G.spots[p.id];
    if (!s) return "";
    const t = getTech(p.id);
    const name = t ? t.name : p.id, icon = t ? t.icon : "🔩";
    const maxChars = Math.max(6, Math.floor((s.w - 36) / 8.6));
    const shortName = name.length > maxChars ? name.slice(0, maxChars - 1) + "…" : name;
    const fs = s.h < 40 ? 13 : 15;
    return `<g class="dg-node as-part role-${partRole(t)} st-${partState[p.id]}" data-part="${esc(p.id)}">
      <title>${esc(name)}: ${esc(p.role || "")}</title>
      <rect x="${s.x.toFixed(1)}" y="${s.y.toFixed(1)}" width="${s.w.toFixed(1)}" height="${s.h.toFixed(1)}" rx="9"/>
      <text class="dg-icon" x="${(s.x + 8).toFixed(1)}" y="${(s.y + s.h / 2 + 6).toFixed(1)}">${esc(icon)}</text>
      <text class="dg-name" style="font-size:${fs}px" x="${(s.x + 32).toFixed(1)}" y="${(s.y + s.h / 2 + 5).toFixed(1)}">${esc(shortName)}</text>
    </g>`;
  }).join("");

  return `<svg class="device-svg assembled-svg" viewBox="0 0 ${G.W} ${G.H}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Assembled ${esc(dev.name)}">
    <g class="as-zones">${zonesSvg}</g>
    <g class="as-wires">${wires}</g>
    <g class="as-parts">${chips}</g>
  </svg>`;
}
