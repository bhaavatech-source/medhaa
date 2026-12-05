// bikeArt.js — draws the finished cycle as a side-view SVG from the cycle type and
// the parts the child actually fitted (4 Dec 2026, v2).
//
// • Every fitted part is drawn, attached where it sits on a real cycle
//   (brake calipers on the fork and seat stays, bottle on the down tube,
//   rear light on the seat post, bell on the handlebar, and so on).
// • Each part is wrapped in <g data-parts="slot ids"> so the result screen can
//   highlight it when the child taps its name.
// • Cycle types differ in wheel size, tyre width, frame shape, paint and handlebar.

const TYPES = {
  single_speed: { paint: ["#4fd1c5", "#5b8def"], r: 92, tyre: 8, spokes: 16, bar: "flat",
    R: [210, 262], F: [570, 262], BB: [400, 264], S: [335, 120], H1: [507, 112], H2: [518, 156], tube: 12 },
  geared: { paint: ["#68d391", "#2f855a"], r: 92, tyre: 8, spokes: 16, bar: "flat",
    R: [210, 262], F: [570, 262], BB: [400, 264], S: [335, 120], H1: [507, 112], H2: [518, 156], tube: 12 },
  mountain: { paint: ["#f6ad55", "#c05621"], r: 90, tyre: 15, spokes: 16, bar: "riser",
    R: [214, 264], F: [580, 264], BB: [405, 274], S: [348, 152], H1: [514, 112], H2: [526, 160], tube: 14 },
  road: { paint: ["#fc8181", "#c53030"], r: 98, tyre: 5, spokes: 18, bar: "drop",
    R: [200, 258], F: [586, 258], BB: [398, 262], S: [328, 110], H1: [524, 108], H2: [532, 142], tube: 10 },
  bmx: { paint: ["#b794f4", "#6b46c1"], r: 64, tyre: 12, spokes: 12, bar: "bmx",
    R: [248, 292], F: [535, 292], BB: [392, 292], S: [330, 214], H1: [480, 182], H2: [490, 214], tube: 15 },
  electric: { paint: ["#f6e05e", "#319795"], r: 92, tyre: 10, spokes: 16, bar: "flat",
    R: [210, 264], F: [570, 264], BB: [400, 268], S: [335, 126], H1: [507, 116], H2: [518, 160], tube: 16 },
};

// Slot variants that are drawn by the same artwork.
const ALIAS = {
  frame: ["frame", "frame_carbon_ok", "frame_bmx", "frame_reinforced"],
  fork: ["fork", "fork_rigid", "fork_suspension"],
  front_wheel: ["front_wheel", "front_wheel_700c", "front_wheel_20", "tyre_wide", "aero_wheels"],
  rear_wheel: ["rear_wheel", "rear_wheel_700c", "rear_wheel_20", "rear_wheel_motor_compatible", "tyre_wide", "aero_wheels"],
  handlebar: ["handlebar", "handlebar_drop", "handlebar_bmx"],
  grips: ["grips", "grips_tape"],
  lights: ["lights", "light_kit"],
};

const FEATURE_LABELS = {
  cassette: "gears at the back", rear_derailleur: "rear derailleur", front_derailleur: "front derailleur",
  gear_shifter: "gear shifter", fork_suspension: "suspension fork", rear_suspension: "rear shock",
  tyre_wide: "wide grippy tyres", brake_disc_front: "disc brakes", brake_disc_rear: "disc brakes",
  brake_front: "rim brakes", brake_rear: "rim brakes", brake_rim_or_disc: "road brakes", brake_rear_optional: "rear brake",
  handlebar_drop: "drop handlebar", handlebar_bmx: "BMX riser bar", front_wheel_700c: "large thin 700c wheels",
  front_wheel_20: "small 20-inch wheels", frame_bmx: "short stunt frame", frame_carbon_ok: "light carbon frame",
  frame_reinforced: "strong e-bike frame", motor: "hub motor", battery: "battery", controller: "controller",
  display: "display", torque_sensor: "torque sensor", mudguards: "mudguards", lights: "lights", light_kit: "lights",
  bell: "bell", bottle_cage: "bottle cage", kickstand: "kickstand", carrier: "carrier rack", reflectors: "reflectors",
  dynamo: "dynamo", smart_display: "smart display", solar_panel: "solar panel", pegs: "stunt pegs",
  gyro_cable: "gyro (spinning bars)", stunt_frame_guard: "frame guard", dropper_post: "dropper seat post",
  gopro_mount: "camera mount", gps_tracker: "GPS tracker", cadence_sensor: "cadence sensor", power_meter: "power meter",
  aero_wheels: "aero wheels", regen_braking: "regenerative braking",
};

// ---------- small geometry helpers ----------
const f = (n) => Math.round(n * 10) / 10;
const P = (p) => `${f(p[0])} ${f(p[1])}`;
const lerp = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
const len = (a, b) => Math.hypot(b[0] - a[0], b[1] - a[1]);
const unit = (a, b) => { const l = len(a, b) || 1; return [(b[0] - a[0]) / l, (b[1] - a[1]) / l]; };
const add = (a, v, k = 1) => [a[0] + v[0] * k, a[1] + v[1] * k];
const perp = (v) => [-v[1], v[0]];
const angleDeg = (a, b) => (Math.atan2(b[1] - a[1], b[0] - a[0]) * 180) / Math.PI;
// Point on segment a→b that is `d` away from centre c (where a tube crosses the rim).
function crossAt(a, b, c, d) {
  let lo = 0, hi = 1;
  const startOutside = len(a, c) > d;
  for (let i = 0; i < 30; i++) {
    const m = (lo + hi) / 2;
    if ((len(lerp(a, b, m), c) > d) === startOutside) lo = m; else hi = m;
  }
  return lerp(a, b, (lo + hi) / 2);
}

const metal = (w = 6, c = "#d6dde7") => `fill:none;stroke:${c};stroke-width:${w};stroke-linecap:round;stroke-linejoin:round`;
const DARK = "#1f2733";

export function drawBike(typeId, installedSlots) {
  const t = TYPES[typeId] || TYPES.single_speed;
  const fitted = (...slots) => slots.some((s) => installedSlots.has(s));
  const { R, F, BB, S, H1, H2, r } = t;
  const groundY = Math.max(R[1], F[1]) + r + t.tyre / 2 + 2;
  const paint = `url(#bikePaint-${typeId})`;
  const tubeStyle = (w = t.tube) => `fill:none;stroke:${paint};stroke-width:${w};stroke-linecap:round;stroke-linejoin:round`;
  const layers = [];
  const part = (slots, svg) => { if (svg) layers.push(`<g data-parts="${slots.join(" ")}">${svg}</g>`); };

  const hasFrame = fitted(...ALIAS.frame);
  const hasFork = fitted(...ALIAS.fork);
  const forkTop = H2;
  const forkEnd = F;

  // ---------- defs + ground ----------
  layers.push(`<defs>
    <linearGradient id="bikePaint-${typeId}" x1="0" x2="1"><stop stop-color="${t.paint[0]}"/><stop offset="1" stop-color="${t.paint[1]}"/></linearGradient>
    <radialGradient id="beam-${typeId}" cx="0" cy=".5" r="1"><stop stop-color="rgba(255,244,170,.6)"/><stop offset="1" stop-color="rgba(255,244,170,0)"/></radialGradient>
  </defs>`);
  layers.push(`<path d="M50 ${f(groundY)} H710" style="stroke:rgba(255,255,255,.22);stroke-width:3;stroke-linecap:round"/>`);

  // ---------- behind the wheels: kickstand, carrier, solar panel ----------
  if (fitted("kickstand")) {
    const top = lerp(BB, R, 0.3);
    part(["kickstand"], `<path d="M${P(top)} L${f(top[0] - 34)} ${f(groundY)}" style="${metal(6, "#a0aec0")}"/><path d="M${f(top[0] - 44)} ${f(groundY)} h18" style="${metal(5, "#a0aec0")}"/>`);
  }
  const rackY = R[1] - r - t.tyre / 2 - 18;
  if (fitted("carrier")) {
    const back = [R[0] - r * 0.95, rackY], front = [S[0] - 14, rackY];
    const stayTop = lerp(R, S, 0.62);
    part(["carrier"], `<path d="M${P(back)} H${f(front[0])} L${P(stayTop)}" style="${metal(5, "#a0aec0")}"/>
      <path d="M${f(back[0] + 18)} ${f(rackY)} L${P(R)} M${f(R[0] + 4)} ${f(rackY)} L${P(R)}" style="${metal(4, "#a0aec0")}"/>`);
  }
  if (fitted("solar_panel")) {
    let sp;
    if (fitted("carrier")) {
      sp = `<rect x="${f(R[0] - r * 0.92)}" y="${f(rackY - 12)}" width="${f(r * 1.4)}" height="10" rx="2" style="fill:#2b6cb0;stroke:#90cdf4;stroke-width:2"/>
        <path d="M${f(R[0] - r * 0.6)} ${f(rackY - 12)} v10 M${f(R[0] - r * 0.2)} ${f(rackY - 12)} v10 M${f(R[0] + r * 0.2)} ${f(rackY - 12)} v10" style="stroke:#90cdf4;stroke-width:1.5"/>`;
    } else {
      const a = lerp(S, H1, 0.3);
      sp = `<g transform="translate(${P(a)}) rotate(${f(angleDeg(S, H1))})"><rect x="0" y="-17" width="70" height="9" rx="2" style="fill:#2b6cb0;stroke:#90cdf4;stroke-width:2"/></g>`;
    }
    part(["solar_panel"], sp);
  }

  // ---------- mudguards, with stays down to the hubs ----------
  if (fitted("mudguards")) {
    const g = (c, a0, a1) => {
      const rr = r + t.tyre / 2 + 7;
      const p0 = [c[0] + rr * Math.cos(a0), c[1] + rr * Math.sin(a0)], p1 = [c[0] + rr * Math.cos(a1), c[1] + rr * Math.sin(a1)];
      return `<path d="M${P(p0)} A${rr} ${rr} 0 0 1 ${P(p1)}" style="${metal(6, "#718096")}"/><path d="M${P(c)} L${P(p0)}" style="${metal(2, "#718096")}"/>`;
    };
    part(["mudguards"], g(R, Math.PI * 1.02, Math.PI * 1.72) + g(F, Math.PI * 1.12, Math.PI * 1.95));
  }

  // ---------- wheels ----------
  const wheel = (c) => {
    const aero = fitted("aero_wheels");
    const n = aero ? 3 : t.spokes;
    const spokes = Array.from({ length: n }, (_, i) => {
      const a = (i * 2 * Math.PI) / n + (aero ? 0.3 : 0);
      return `<line x1="${c[0]}" y1="${c[1]}" x2="${f(c[0] + (r - 6) * Math.cos(a))}" y2="${f(c[1] + (r - 6) * Math.sin(a))}" style="stroke:rgba(217,239,255,.5);stroke-width:${aero ? 8 : 1.6}"/>`;
    }).join("");
    const knobs = fitted("tyre_wide") ? `<circle cx="${c[0]}" cy="${c[1]}" r="${f(r + t.tyre / 2)}" style="fill:none;stroke:#2d3748;stroke-width:5;stroke-dasharray:3 6"/>` : "";
    const rim = aero
      ? `<circle cx="${c[0]}" cy="${c[1]}" r="${r - 14}" style="fill:none;stroke:#171d26;stroke-width:22"/>`
      : `<circle cx="${c[0]}" cy="${c[1]}" r="${r - 6}" style="fill:none;stroke:#a0aec0;stroke-width:2.5"/>`;
    const refl = fitted("reflectors") ? `<rect x="${f(c[0] + r * 0.42)}" y="${c[1] - 4}" width="14" height="8" rx="3" style="fill:#f6ad55"/>` : "";
    return `<g class="wheel"><circle cx="${c[0]}" cy="${c[1]}" r="${r}" style="fill:rgba(79,209,197,.06);stroke:#e2edf7;stroke-width:${t.tyre}"/>${knobs}${rim}${spokes}${refl}<circle cx="${c[0]}" cy="${c[1]}" r="7" style="fill:#f6ad55"/></g>`;
  };
  if (fitted(...ALIAS.rear_wheel)) part(ALIAS.rear_wheel, wheel(R));
  if (fitted(...ALIAS.front_wheel)) part(ALIAS.front_wheel, wheel(F));

  // Hub add-ons
  if (fitted("motor")) part(["motor"], `<circle cx="${R[0]}" cy="${R[1]}" r="26" style="fill:#4a5568;stroke:#f6e05e;stroke-width:4"/><path d="M${R[0] + 3} ${R[1] - 12} l-9 13 h9 l-6 12" style="${metal(3, "#f6e05e")}"/>`);
  if (fitted("regen_braking")) part(["regen_braking"], `<circle cx="${R[0]}" cy="${R[1]}" r="33" style="fill:none;stroke:#68d391;stroke-width:3;stroke-dasharray:10 6"/>`);
  if (fitted("brake_disc_rear")) part(["brake_disc_rear"], `<circle cx="${R[0]}" cy="${R[1]}" r="21" style="fill:none;stroke:#cbd5e0;stroke-width:4;stroke-dasharray:5 3"/><rect x="${R[0] + 6}" y="${R[1] - 30}" width="16" height="12" rx="3" style="fill:#e53e3e"/>`);
  if (fitted("brake_disc_front")) part(["brake_disc_front"], `<circle cx="${F[0]}" cy="${F[1]}" r="21" style="fill:none;stroke:#cbd5e0;stroke-width:4;stroke-dasharray:5 3"/><rect x="${F[0] - 24}" y="${F[1] - 30}" width="16" height="12" rx="3" style="fill:#e53e3e"/>`);

  // Rear sprocket(s): a gear cluster on geared cycles, one cog otherwise
  if (fitted("cassette")) part(["cassette"], `<g style="fill:none;stroke:#f6ad55;stroke-width:3">${[10, 14, 18, 22].map((cr) => `<circle cx="${R[0]}" cy="${R[1]}" r="${cr}"/>`).join("")}</g>`);
  else if (fitted("chain")) part(["chain"], `<circle cx="${R[0]}" cy="${R[1]}" r="12" style="fill:none;stroke:#f6ad55;stroke-width:4;stroke-dasharray:3 2"/>`);

  // ---------- frame ----------
  if (hasFrame) {
    part(ALIAS.frame, `<path d="M${P(R)} L${P(S)} M${P(R)} L${P(BB)} M${P(S)} L${P(BB)} M${P(S)} L${P(H1)} M${P(H2)} L${P(BB)} M${P(H1)} L${P(H2)}" style="${tubeStyle()}"/>
      <circle cx="${R[0]}" cy="${R[1]}" r="9" style="fill:${DARK};stroke:${t.paint[1]};stroke-width:3"/>`);
  }
  if (fitted("headset")) {
    const v = unit(H1, H2);
    part(["headset"], `<path d="M${P(add(H1, v, -6))} L${P(add(H2, v, 6))}" style="${metal(t.tube + 6, "#4a5568")}"/>
      <path d="M${P(add(H1, perp(v), 9))} L${P(add(H1, perp(v), -9))} M${P(add(H2, perp(v), 9))} L${P(add(H2, perp(v), -9))}" style="${metal(4, "#cbd5e0")}"/>`);
  }
  if (fitted("rear_suspension")) {
    const a = lerp(S, BB, 0.3), b = lerp(R, S, 0.55);
    part(["rear_suspension"], `<path d="M${P(a)} L${P(b)}" style="${metal(13, "#2d3748")}"/><path d="M${P(a)} L${P(b)}" style="fill:none;stroke:#f6ad55;stroke-width:5;stroke-dasharray:3 3"/>`);
  }
  if (fitted("bottom_bracket")) part(["bottom_bracket"], `<circle cx="${BB[0]}" cy="${BB[1]}" r="15" style="fill:#4a5568;stroke:#cbd5e0;stroke-width:3"/>`);
  if (fitted("stunt_frame_guard")) part(["stunt_frame_guard"], `<path d="M${BB[0] - 26} ${BB[1] + 38} Q${BB[0]} ${BB[1] + 48} ${BB[0] + 26} ${BB[1] + 38}" style="${metal(6, "#718096")}"/>`);

  // Bottle on the down tube (or on the seat tube when the battery uses the down tube)
  if (fitted("bottle_cage")) {
    const onSeat = fitted("battery");
    const a = onSeat ? lerp(BB, S, 0.45) : lerp(H2, BB, 0.42);
    const ang = onSeat ? angleDeg(BB, S) : angleDeg(H2, BB);
    const y = onSeat ? 8 : 6;   // inside the main triangle
    part(["bottle_cage"], `<g transform="translate(${P(a)}) rotate(${f(ang)})"><rect x="-26" y="${y}" width="52" height="16" rx="7" style="fill:#63b3ed;stroke:#bee3f8;stroke-width:2"/><rect x="26" y="${y + 4}" width="6" height="8" rx="2" style="fill:#bee3f8"/><path d="M-18 ${y - 2} v20 M16 ${y - 2} v20" style="${metal(2, "#a0aec0")}"/></g>`);
  }
  // E-bike battery and controller
  if (fitted("battery")) {
    const m = lerp(H2, BB, 0.46);
    part(["battery"], `<g transform="translate(${P(m)}) rotate(${f(angleDeg(H2, BB))})"><rect x="-56" y="6" width="112" height="22" rx="7" style="fill:#2d3748;stroke:#f6e05e;stroke-width:3"/><rect x="-46" y="12" width="50" height="10" rx="2" style="fill:#68d391"/></g>`);
  }
  if (fitted("controller")) { const c = lerp(H2, BB, 0.86); part(["controller"], `<rect x="${f(c[0] - 30)}" y="${f(c[1] + 4)}" width="26" height="16" rx="3" style="fill:#4a5568;stroke:#a0aec0;stroke-width:2"/>`); }
  if (fitted("gps_tracker")) { const c = lerp(S, H1, 0.55); part(["gps_tracker"], `<rect x="${f(c[0] - 8)}" y="${f(c[1] - 20)}" width="16" height="11" rx="3" style="fill:#2d3748;stroke:#68d391;stroke-width:2"/>`); }
  if (fitted("cadence_sensor")) { const c = lerp(BB, R, 0.22); part(["cadence_sensor"], `<rect x="${f(c[0] - 6)}" y="${f(c[1] - 16)}" width="12" height="10" rx="2" style="fill:#63b3ed"/>`); }

  // ---------- fork ----------
  if (fitted("fork_suspension")) {
    const mid = lerp(forkTop, forkEnd, 0.45);
    part(["fork_suspension"], `<path d="M${P(forkTop)} L${P(mid)}" style="${metal(9, "#e2e8f0")}"/><path d="M${P(mid)} L${P(forkEnd)}" style="${metal(15, "#2d3748")}"/><path d="M${P(lerp(mid, forkEnd, 0.05))} L${P(lerp(mid, forkEnd, 0.15))}" style="${metal(17, "#f6ad55")}"/>`);
  } else if (hasFork) {
    const ctrl = [forkEnd[0] - 6, (forkTop[1] + forkEnd[1]) / 2];
    part(["fork", "fork_rigid"], `<path d="M${P(forkTop)} Q${P(ctrl)} ${P(forkEnd)}" style="${tubeStyle(Math.max(8, t.tube - 3))}"/>`);
  }
  if (fitted("dynamo")) {
    const c = crossAt(forkTop, forkEnd, F, r - 4);
    part(["dynamo"], `<rect x="${f(c[0] - 20)}" y="${f(c[1] - 4)}" width="12" height="22" rx="5" transform="rotate(-25 ${P(c)})" style="fill:#cbd5e0;stroke:#4a5568;stroke-width:2"/>`);
  }

  // ---------- rim brakes: calipers where the fork / seat stays meet the rim ----------
  const caliper = (pt, slots) => `<g data-parts="${slots}"><path d="M${f(pt[0] - 9)} ${f(pt[1] + 10)} Q${f(pt[0])} ${f(pt[1] - 12)} ${f(pt[0] + 9)} ${f(pt[1] + 10)}" style="${metal(5, "#fc8181")}"/><rect x="${f(pt[0] - 4)}" y="${f(pt[1] + 6)}" width="8" height="9" rx="2" style="fill:#1a202c"/></g>`;
  const frontPad = crossAt(forkTop, forkEnd, F, r - 3);
  const rearPad = crossAt(S, R, R, r - 3);
  if (fitted("brake_front", "brake_rim_or_disc")) layers.push(caliper(frontPad, "brake_front brake_rim_or_disc"));
  if (fitted("brake_rear", "brake_rear_optional", "brake_rim_or_disc")) layers.push(caliper(rearPad, "brake_rear brake_rear_optional brake_rim_or_disc"));

  // ---------- seat post, seat, rear light, rear reflector ----------
  const postV = unit(BB, S);
  const postLen = fitted("dropper_post") ? 64 : fitted("seatpost") ? 46 : 8;
  const seatPt = add(S, postV, postLen);
  if (fitted("seatpost", "dropper_post")) part(["seatpost"], `<path d="M${P(S)} L${P(seatPt)}" style="${metal(7)}"/>`);
  if (fitted("dropper_post")) {
    const m = lerp(S, seatPt, 0.5);
    part(["dropper_post"], `<path d="M${P(S)} L${P(seatPt)}" style="${metal(8, "#2d3748")}"/><rect x="${f(m[0] - 7)}" y="${f(m[1] - 5)}" width="14" height="10" rx="3" style="fill:#e2e8f0"/>`);
  }
  if (fitted("seat")) {
    const w = typeId === "bmx" ? 30 : typeId === "road" ? 36 : 38;
    const [x, y] = seatPt;
    part(["seat"], `<path d="M${f(x - w)} ${f(y - 6)} Q${f(x - w * 0.2)} ${f(y - 20)} ${f(x + w)} ${f(y - 8)} Q${f(x + w * 0.4)} ${f(y + 4)} ${f(x - w * 0.1)} ${f(y + 2)} Q${f(x - w * 0.8)} ${f(y + 4)} ${f(x - w)} ${f(y - 6)}Z" style="fill:#303846;stroke:#d6dde7;stroke-width:2"/>`);
  }
  if (fitted("lights", "light_kit")) {
    const c = add(S, postV, Math.max(14, postLen * 0.55));
    part(ALIAS.lights, `<rect x="${f(c[0] - 18)}" y="${f(c[1] - 5)}" width="10" height="14" rx="3" style="fill:#e53e3e;stroke:#feb2b2;stroke-width:1.5"/>`);
  }
  if (fitted("reflectors")) {
    const c = fitted("carrier") ? [R[0] - r * 0.95, rackY + 6] : lerp(S, R, 0.12);
    part(["reflectors"], `<rect x="${f(c[0] - 12)}" y="${f(c[1] - 3)}" width="9" height="12" rx="2" style="fill:#fc8181"/>`);
  }

  // ---------- cockpit: stem, handlebar, grips, levers, shifter, bell, display, front light ----------
  const steer = unit(H2, H1);                              // up the head tube
  const stemBase = add(H1, steer, fitted("headset") ? 6 : 2);
  const stemEnd = fitted("stem") ? add(add(stemBase, steer, 14), [1, 0], 22) : stemBase;
  if (fitted("stem")) part(["stem"], `<path d="M${P(stemBase)} L${P(add(stemBase, steer, 14))} L${P(stemEnd)}" style="${metal(8)}"/>`);

  let grip = null, lever = null, barCentre = stemEnd;
  if (fitted(...ALIAS.handlebar)) {
    const [x, y] = stemEnd;
    let d;
    if (t.bar === "drop") {
      d = `M${x - 4} ${y} H${x + 14} q24 0 24 22 q0 26 -24 26 h-8`;
      grip = [x + 6, y + 48]; lever = [x + 36, y + 8];
    } else if (t.bar === "bmx") {
      d = `M${x} ${y} L${x - 10} ${y - 46} L${x - 34} ${y - 50} M${x + 6} ${y} L${x - 2} ${y - 42} M${x - 8} ${y - 24} H${x + 4}`;
      grip = [x - 34, y - 50]; lever = [x - 26, y - 44]; barCentre = [x - 6, y - 40];
    } else {
      const rise = t.bar === "riser" ? 16 : 6;
      d = `M${x} ${y} Q${x - 10} ${y - rise} ${x - 30} ${y - rise - 2}`;
      grip = [x - 30, y - rise - 2]; lever = [x - 18, y - rise];
    }
    part(ALIAS.handlebar, `<path d="${d}" style="${metal(7)}"/>`);
  }
  if (grip && fitted("grips", "grips_tape")) {
    const g = t.bar === "drop"
      ? `<path d="M${f(stemEnd[0] + 34)} ${f(stemEnd[1] + 12)} q2 24 -18 34" style="${metal(9, "#1a202c")}"/>`
      : `<path d="M${P(grip)} l-16 -2" style="${metal(11, "#1a202c")}"/>`;
    part(ALIAS.grips, g);
  }
  if (lever && fitted("brake_lever_front", "brake_lever_rear")) {
    part(["brake_lever_front", "brake_lever_rear"], `<path d="M${P(lever)} l20 14" style="${metal(5, "#fc8181")}"/>`);
    // Cables run from the lever to the brakes they work
    if (fitted("brake_lever_front") && fitted("brake_front", "brake_rim_or_disc", "brake_disc_front")) {
      const to = fitted("brake_disc_front") ? [F[0] - 16, F[1] - 30] : frontPad;
      layers.push(`<path data-parts="brake_lever_front" d="M${P(lever)} Q${f(lever[0] + 40)} ${f(lever[1] + 40)} ${P(to)}" style="fill:none;stroke:#cbd5e0;stroke-width:2;stroke-opacity:.8"/>`);
    }
    if (fitted("brake_lever_rear") && hasFrame && fitted("brake_rear", "brake_rim_or_disc", "brake_disc_rear", "brake_rear_optional")) {
      const to = fitted("brake_disc_rear") ? [R[0] + 14, R[1] - 30] : rearPad;
      const along = add(lerp(H1, S, 0.5), [0, -10]);
      layers.push(`<path data-parts="brake_lever_rear" d="M${P(lever)} Q${P(lerp(H1, S, 0.08))} ${P(along)} T${P(to)}" style="fill:none;stroke:#cbd5e0;stroke-width:2;stroke-opacity:.8"/>`);
    }
  }
  if (grip && fitted("gear_shifter")) part(["gear_shifter"], `<rect x="${f(grip[0] + 4)}" y="${f(grip[1] + 2)}" width="12" height="9" rx="3" style="fill:#f6ad55"/>`);
  if (fitted(...ALIAS.handlebar) && fitted("bell")) part(["bell"], `<path d="M${f(barCentre[0] - 16)} ${f(barCentre[1] - 2)} a8 8 0 0 1 16 0 z" style="fill:#f6e05e;stroke:#b7791f;stroke-width:2"/>`);
  if (fitted("display", "smart_display")) part(["display", "smart_display"], `<rect x="${f(stemEnd[0] - 14)}" y="${f(stemEnd[1] - 22)}" width="26" height="16" rx="3" style="fill:#1a202c;stroke:#68d391;stroke-width:2"/><path d="M${f(stemEnd[0] - 9)} ${f(stemEnd[1] - 14)} h14" style="stroke:#68d391;stroke-width:2"/>`);
  if (fitted("gopro_mount")) part(["gopro_mount"], `<rect x="${f(stemEnd[0] + 4)}" y="${f(stemEnd[1] - 4)}" width="16" height="13" rx="2" style="fill:#2d3748;stroke:#e2e8f0;stroke-width:2"/><circle cx="${f(stemEnd[0] + 16)}" cy="${f(stemEnd[1] + 2)}" r="3" style="fill:#63b3ed"/>`);
  if (fitted("gyro_cable")) part(["gyro_cable"], `<ellipse cx="${f(H1[0] + 2)}" cy="${f(H1[1] + 4)}" rx="16" ry="6" style="fill:none;stroke:#e2e8f0;stroke-width:3"/>`);
  if (fitted("lights", "light_kit")) {
    const L = add(lerp(H1, H2, 0.35), [1, 0], 12);
    part(ALIAS.lights, `<path d="M${P(L)} l160 -36 v72 Z" style="fill:url(#beam-${typeId})"/><rect x="${f(L[0] - 6)}" y="${f(L[1] - 7)}" width="14" height="14" rx="4" style="fill:#fefcbf;stroke:#f6e05e;stroke-width:2"/>`);
  }

  // ---------- drivetrain ----------
  const ringR = fitted("chainring") ? 30 : 22;
  const cogR = fitted("cassette") ? 18 : 12;
  if (fitted("chain")) part(["chain"], `<path d="M${BB[0]} ${BB[1] - ringR} L${R[0]} ${R[1] - cogR} M${BB[0]} ${BB[1] + ringR} L${R[0]} ${R[1] + cogR}" style="fill:none;stroke:#f6ad55;stroke-width:4;stroke-dasharray:7 4"/>`);
  if (fitted("rear_derailleur")) part(["rear_derailleur"], `<path d="M${R[0]} ${R[1]} l8 22 l-6 24" style="${metal(5, "#a0aec0")}"/><circle cx="${R[0] + 8}" cy="${R[1] + 24}" r="5" style="fill:#4a5568;stroke:#cbd5e0;stroke-width:2"/><circle cx="${R[0] + 2}" cy="${R[1] + 46}" r="5" style="fill:#4a5568;stroke:#cbd5e0;stroke-width:2"/>`);
  if (fitted("gear_cable") && hasFrame) layers.push(`<path data-parts="gear_cable" d="M${P(lerp(H2, BB, 0.08))} L${P(lerp(H2, BB, 0.92))} L${f(R[0] + 8)} ${f(R[1] + 22)}" style="fill:none;stroke:#cbd5e0;stroke-width:2;stroke-dasharray:6 4"/>`);
  if (fitted("front_derailleur")) {
    const c = add(BB, unit(BB, S), ringR + 12);
    part(["front_derailleur"], `<rect x="${f(c[0] - 12)}" y="${f(c[1] - 6)}" width="22" height="11" rx="3" transform="rotate(${f(angleDeg(BB, S) + 90)} ${P(c)})" style="fill:#a0aec0;stroke:#4a5568;stroke-width:1.5"/>`);
  }
  if (fitted("torque_sensor")) part(["torque_sensor"], `<circle cx="${BB[0]}" cy="${BB[1]}" r="${ringR + 12}" style="fill:none;stroke:#f6e05e;stroke-width:3;stroke-dasharray:4 4"/>`);

  // Chainring, cranks and pedals turn together around the bottom bracket
  const spin = [];
  if (fitted("chainring")) spin.push(`<g data-parts="chainring"><circle cx="${BB[0]}" cy="${BB[1]}" r="${ringR}" style="fill:rgba(246,173,85,.14);stroke:#f6ad55;stroke-width:6;stroke-dasharray:4 2"/></g>`);
  else if (fitted("crankset")) spin.push(`<g data-parts="crankset"><circle cx="${BB[0]}" cy="${BB[1]}" r="${ringR}" style="fill:rgba(246,173,85,.14);stroke:#f6ad55;stroke-width:5"/></g>`);
  if (fitted("power_meter")) spin.push(`<g data-parts="power_meter"><circle cx="${BB[0]}" cy="${BB[1]}" r="12" style="fill:#68d391"/></g>`);
  if (fitted("crankset")) {
    spin.push(`<g data-parts="crankset"><path d="M${BB[0]} ${BB[1]} L${BB[0] + 36} ${BB[1] + 42} M${BB[0]} ${BB[1]} L${BB[0] - 36} ${BB[1] - 42}" style="${metal(8)}"/><circle cx="${BB[0]}" cy="${BB[1]}" r="6" style="fill:#f6ad55"/></g>`);
    if (fitted("pedals")) spin.push(`<g data-parts="pedals"><rect x="${BB[0] + 24}" y="${BB[1] + 38}" width="26" height="9" rx="3" style="fill:#4a5568;stroke:#cbd5e0;stroke-width:2"/><rect x="${BB[0] - 50}" y="${BB[1] - 47}" width="26" height="9" rx="3" style="fill:#4a5568;stroke:#cbd5e0;stroke-width:2"/></g>`);
  }
  if (spin.length) layers.push(`<g class="crank-spin" style="transform-origin:${BB[0]}px ${BB[1]}px">${spin.join("")}</g>`);

  if (fitted("pegs")) part(["pegs"], [R, F].map((c) => `<circle cx="${c[0]}" cy="${c[1]}" r="12" style="fill:#e2e8f0;stroke:#718096;stroke-width:3"/>`).join(""));

  return layers.join("\n");
}

// Short list of the special parts that are visible on this cycle, for the caption.
export function describeBike(installedSlots) {
  const seen = new Set();
  installedSlots.forEach((s) => { if (FEATURE_LABELS[s]) seen.add(FEATURE_LABELS[s]); });
  return [...seen];
}
