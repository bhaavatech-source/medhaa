// script.js
// ============================================================================
// CORE ENGINE (v2) — reads ONLY from data/*.js.
// Sections: (1) State (2) Tabs (3) Library (4) Tech modal (5) Sandbox:
// parts join to each other through joints or adapters (6) Evaluation
// (7) Bring to Life (8) Celebration (9) Wiring (10) Quiz Zone (11) Bhava AI
// ============================================================================

import { CATEGORIES, getCategoryById } from "./data/categories.js";
import { TECHNOLOGIES, getTechById, searchTechs } from "./data/technologies.js";
import { MISSIONS, getMissionById } from "./data/missions.js";
import { SIZES, STRENGTHS, getSizeById, getStrengthById } from "./data/variants.js";
import { getTechRole } from "./data/chassis.js";
import { PART_SVG, getPartSvgKey } from "./data/partVisuals.js";
import { JOINT_TYPES, getJoints, getAdapter, ADAPTERS, findAdapter, explainJoin } from "./data/joints.js";
import { generateQuiz } from "./data/quizGenerator.js";
import { matchGoalToParts } from "./data/goalMatcher.js";
import { DOMAINS, DEVICES } from "./data/devices.js";
import { checkBuild } from "./data/buildCheck.js";
import { buildDeviceDiagram, DIAGRAM_LEGEND, deviceStagePositions } from "./data/deviceDiagram.js";
import { buildAssembledDiagram, hasAssembly } from "./data/deviceAssembly.js";

// Which picture to show for a device: the assembled device, or the wiring map of all connections.
let pictureView = "assembled";
let stageView = "assembled";
function devicePicture(dev, opts = {}) {
  if (pictureView === "assembled" && hasAssembly(dev)) return buildAssembledDiagram(dev, getTechById, opts);
  return buildDeviceDiagram(dev, getTechById);
}
function viewToggle(dev, current, cls) {
  if (!hasAssembly(dev)) return "";
  return `<div class="view-toggle ${cls}" role="group" aria-label="Picture view">
    <button data-view="assembled" class="${current === "assembled" ? "on" : ""}">🛠️ Assembled device</button>
    <button data-view="wiring" class="${current === "wiring" ? "on" : ""}">🕸️ Wiring map</button>
  </div>`;
}
// Indexes of the device connections that are joined on the stage.
function joinedConnections() {
  const done = new Set();
  state.units.forEach(u => u.joints.forEach(j => { if (j.conn !== undefined && j.linkId) done.add(j.conn); }));
  return done;
}
import { DEVICE_HOW } from "./data/deviceStories.js";

// ---------------------------------------------------------------------------
// (1) STATE
// parts: the tray list (what the child picked, with qty/size/version).
// units: each physical piece on the stage (one per qty, plus adapters).
// links: joints that are currently joined between two units.
// ---------------------------------------------------------------------------
let uidCounter = 1;
let linkCounter = 1;
const nextUid = () => "u" + (uidCounter++);

const state = {
  activeTab: "library",
  activeCategory: "all",
  searchQuery: "",
  showFavoritesOnly: false,
  favorites: new Set(JSON.parse(localStorage.getItem("ba_favorites") || "[]")),
  parts: [],
  units: [],
  links: [],
  activeMission: null,
  lastEvaluation: null,
  targetDeviceId: null   // the device whose parts were last added to the sandbox
};

const JOIN_GAP_PX = 80;      // pieces join when the gap between their edges is this small (px)
const BHAVA_API_URL = window.BHAVA_API_URL || "http://localhost:3000/api/bhava";

function saveFavorites() {
  localStorage.setItem("ba_favorites", JSON.stringify([...state.favorites]));
}

// ---------------------------------------------------------------------------
// (2) TABS — every tab change hides any open quiz screen, so quiz screens
// never stay on top of other sections.
// ---------------------------------------------------------------------------
function showSection(tabName) {
  document.querySelectorAll(".tab-btn").forEach(b => b.classList.toggle("active", b.dataset.tab === tabName));
  document.querySelectorAll(".screen").forEach(s => s.classList.add("hidden"));
  document.querySelectorAll(".app-section").forEach(s => s.classList.remove("active"));
  const target = document.getElementById("section-" + tabName);
  if (target) target.classList.add("active");
  state.activeTab = tabName;
}

function initTabs() {
  document.querySelectorAll(".tab-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      if (btn.dataset.tab === "tech-quiz") {
        document.querySelectorAll(".tab-btn").forEach(b => b.classList.toggle("active", b === btn));
        document.querySelectorAll(".app-section").forEach(s => s.classList.remove("active"));
        return; // quiz listener below shows the level picker
      }
      showSection(btn.dataset.tab);
      if (btn.dataset.tab === "sandbox") renderPalette();
      if (btn.dataset.tab === "life") renderLife();
      if (btn.dataset.tab === "devices") renderDeviceView();
    });
  });
}

// ---------------------------------------------------------------------------
// (3) LIBRARY
// ---------------------------------------------------------------------------
function renderCategoryFilter() {
  const el = document.getElementById("categoryFilter");
  el.innerHTML = "";
  const allChip = document.createElement("div");
  allChip.className = "cat-chip" + (state.activeCategory === "all" ? " active" : "");
  allChip.textContent = "All Technologies";
  allChip.addEventListener("click", () => { state.activeCategory = "all"; renderLibrary(); renderCategoryFilter(); });
  el.appendChild(allChip);

  CATEGORIES.forEach(cat => {
    const chip = document.createElement("div");
    chip.className = "cat-chip" + (state.activeCategory === cat.id ? " active" : "");
    chip.textContent = cat.icon + " " + cat.name;
    chip.addEventListener("click", () => { state.activeCategory = cat.id; renderLibrary(); renderCategoryFilter(); });
    el.appendChild(chip);
  });
}

function getFilteredTechs() {
  let list = TECHNOLOGIES;
  if (state.activeCategory !== "all") list = list.filter(t => t.category === state.activeCategory);
  if (state.searchQuery) list = searchTechs(state.searchQuery).filter(t => list.includes(t));
  if (state.showFavoritesOnly) list = list.filter(t => state.favorites.has(t.id));
  return list;
}

function renderLibrary() {
  const grid = document.getElementById("libraryGrid");
  const list = getFilteredTechs();
  grid.innerHTML = "";
  if (list.length === 0) {
    grid.innerHTML = "<p style=\"color:var(--text-secondary)\">No technologies found.</p>";
    return;
  }
  list.forEach(tech => {
    const card = document.createElement("div");
    card.className = "tech-card";
    card.tabIndex = 0;
    const cat = getCategoryById(tech.category);
    card.innerHTML = `
      <button class="fav-star ${state.favorites.has(tech.id) ? "active" : ""}" data-id="${tech.id}">★</button>
      <span class="tech-icon">${tech.icon}</span>
      <span class="tech-cat-tag">${cat ? cat.name : tech.category}</span>
      <h3>${tech.name}</h3>
      <p>${tech.function}</p>
    `;
    card.addEventListener("click", (e) => {
      if (e.target.classList.contains("fav-star")) return;
      openTechModal(tech.id);
    });
    card.querySelector(".fav-star").addEventListener("click", (e) => {
      e.stopPropagation();
      toggleFavorite(tech.id);
    });
    card.addEventListener("keydown", (e) => { if (e.key === "Enter") openTechModal(tech.id); });
    grid.appendChild(card);
  });
}

function toggleFavorite(id) {
  if (state.favorites.has(id)) state.favorites.delete(id);
  else state.favorites.add(id);
  saveFavorites();
  renderLibrary();
}

// ---------------------------------------------------------------------------
// (4) TECH DETAIL MODAL
// ---------------------------------------------------------------------------
function openTechModal(id) {
  const tech = getTechById(id);
  if (!tech) return;
  const modal = document.getElementById("techModal");
  const content = document.getElementById("techModalContent");
  const cat = getCategoryById(tech.category);

  content.innerHTML = `
    <span class="tech-cat-tag">${cat ? cat.name : tech.category}</span>
    <h2>${tech.icon} ${tech.name}</h2>
    <div class="anim-box"><span class="anim-${tech.animation}">${tech.icon}</span></div>
    <div class="modal-section"><h4>Function</h4><p>${tech.function}</p></div>
    <div class="modal-section"><h4>Why It Was Invented</h4><p>${tech.whyInvented}</p></div>
    <div class="modal-section"><h4>Working Principle</h4><p>${tech.workingPrinciple}</p></div>
    <div class="modal-section"><h4>Real-World Uses</h4><ul>${tech.realWorldUses.map(u => `<li>${u}</li>`).join("")}</ul></div>
    <div class="modal-section"><h4>Advantages</h4><ul>${tech.advantages.map(a => `<li>${a}</li>`).join("")}</ul></div>
    <div class="modal-section"><h4>Limitations</h4><ul>${tech.limitations.map(l => `<li>${l}</li>`).join("")}</ul></div>
    ${tech.capacities ? `<div class="modal-section"><h4>Typical Capacities / Versions</h4><ul>${tech.capacities.map(c => `<li>${c}</li>`).join("")}</ul></div>` : ""}
    ${tech.futureReplacements ? `<div class="modal-section"><h4>Future Developments</h4><ul>${tech.futureReplacements.map(f => `<li>${f}</li>`).join("")}</ul></div>` : ""}
    <div class="modal-section"><h4>Interesting Facts</h4><ul>${tech.facts.map(f => `<li>${f}</li>`).join("")}</ul></div>
    <div class="modal-section"><h4>How It Joins</h4>
      ${getJoints(tech.id).map(j => `<span class="related-chip">${JOINT_TYPES[j].icon} ${JOINT_TYPES[j].label}</span>`).join("")}
    </div>
    <div class="modal-section"><h4>Related Technologies</h4>
      ${tech.relatedTech.map(rid => {
        const rt = getTechById(rid);
        return rt ? `<span class="related-chip" data-id="${rt.id}">${rt.icon} ${rt.name}</span>` : "";
      }).join("")}
    </div>
  `;
  content.querySelectorAll(".related-chip[data-id]").forEach(chip => {
    chip.addEventListener("click", () => openTechModal(chip.dataset.id));
  });
  modal.classList.remove("hidden");
}

function initModal() {
  document.getElementById("techModalClose").addEventListener("click", () => {
    document.getElementById("techModal").classList.add("hidden");
  });
  document.getElementById("techModal").addEventListener("click", (e) => {
    if (e.target.id === "techModal") e.currentTarget.classList.add("hidden");
  });
}

// ---------------------------------------------------------------------------
// (5) SANDBOX
// ---------------------------------------------------------------------------
function showMessage(text, kind = "info", targetId = "joinMessage") {
  const box = document.getElementById(targetId);
  if (!box) return;
  box.textContent = text;
  box.className = "join-message " + kind;
}

function renderPalette() {
  const list = document.getElementById("paletteList");
  list.innerHTML = "";
  TECHNOLOGIES.forEach(tech => {
    const item = document.createElement("div");
    item.className = "palette-item";
    item.draggable = true;
    item.dataset.id = tech.id;
    item.innerHTML = `<span>${tech.icon}</span><span>${tech.name}</span>`;
    item.addEventListener("dragstart", (e) => {
      e.dataTransfer.setData("text/plain", tech.id);
      item.classList.add("dragging");
    });
    item.addEventListener("dragend", () => item.classList.remove("dragging"));
    list.appendChild(item);
  });

  const adapterList = document.getElementById("adapterList");
  if (!adapterList) return;
  adapterList.innerHTML = "";
  ADAPTERS.forEach(ad => {
    const item = document.createElement("div");
    item.className = "palette-item adapter-item";
    item.draggable = true;
    item.dataset.adapterId = ad.id;
    item.title = ad.note;
    item.innerHTML = `<span>${ad.icon}</span><span>${ad.name}</span>`;
    item.addEventListener("dragstart", (e) => {
      e.dataTransfer.setData("text/plain", "adapter:" + ad.id);
    });
    adapterList.appendChild(item);
  });
}

// Adds one part to the tray and places its units on the stage.
function addPart(techId, dropPos = null) {
  if (!getTechById(techId)) return;
  const part = { uid: nextUid(), techId, qty: 1, size: "medium", strength: "standard", collapsed: true };
  state.parts.push(part);
  syncUnits(dropPos);
  renderTray();
  renderStage();
}

function addAdapter(adapterId, dropPos = null) {
  if (!getAdapter(adapterId)) return;
  createUnit({ kind: "adapter", adapterId }, dropPos);
  renderStage();
  showMessage("Adapter added. Drag it next to the two parts it should join.", "info");
}

// Keeps the number of stage units equal to each part's qty.
function syncUnits(dropPos = null) {
  state.parts.forEach(part => {
    const mine = state.units.filter(u => u.partUid === part.uid);
    for (let i = mine.length; i < part.qty; i++) {
      createUnit({ kind: "part", partUid: part.uid, techId: part.techId }, i === 0 ? dropPos : null);
    }
    const extras = state.units.filter(u => u.partUid === part.uid).slice(part.qty);
    extras.forEach(u => removeUnitById(u.uid, { keepPart: true }));
    reindexUnits(part.uid);
  });
}

function reindexUnits(partUid) {
  state.units.filter(u => u.partUid === partUid).forEach((u, i) => u.index = i);
}

function createUnit(spec, dropPos = null) {
  const unit = {
    uid: nextUid(),
    kind: spec.kind,
    partUid: spec.partUid || null,
    techId: spec.techId || null,
    adapterId: spec.adapterId || null,
    index: 0,
    x: 0, y: 0,
    joints: []
  };
  unit.joints = unitJointTypes(unit).map(type => ({ type, linkId: null }));
  const pos = dropPos || freeSpot();
  unit.x = pos.x; unit.y = pos.y;
  state.units.push(unit);
  return unit;
}

// A spot on the stage that is not on top of another piece.
function freeSpot() {
  const candidates = [];
  [18, 38, 58, 78, 90].forEach(y => [14, 34, 54, 74, 88].forEach(x => candidates.push({ x, y })));
  const free = candidates.find(c => state.units.every(u => Math.hypot(u.x - c.x, u.y - c.y) > 12));
  return free || { x: 10 + Math.random() * 80, y: 10 + Math.random() * 80 };
}

function unitJointTypes(unit) {
  return unit.kind === "adapter" ? (getAdapter(unit.adapterId)?.joints || []) : getJoints(unit.techId);
}

function unitName(unit) {
  if (unit.kind === "adapter") return getAdapter(unit.adapterId)?.name || "Adapter";
  const tech = getTechById(unit.techId);
  const part = state.parts.find(p => p.uid === unit.partUid);
  const suffix = part && part.qty > 1 ? ` #${unit.index + 1}` : "";
  return (tech ? tech.name : "Part") + suffix;
}

function unitIcon(unit) {
  if (unit.kind === "adapter") return getAdapter(unit.adapterId)?.icon || "🔧";
  return getTechById(unit.techId)?.icon || "🔧";
}

function getUnit(uid) {
  return state.units.find(u => u.uid === uid) || null;
}

// Removes a unit and every joint attached to it.
function removeUnitById(uid, { keepPart = false } = {}) {
  const unit = getUnit(uid);
  if (!unit) return;
  state.links.filter(l => l.a === uid || l.b === uid).forEach(l => unlinkById(l.id, { silent: true }));
  state.units = state.units.filter(u => u.uid !== uid);
  if (unit.partUid && !keepPart) {
    const part = state.parts.find(p => p.uid === unit.partUid);
    if (part) part.qty = Math.max(0, part.qty - 1);
    if (part && part.qty === 0) state.parts = state.parts.filter(p => p.uid !== part.uid);
    reindexUnits(unit.partUid);
    renderTray();
  }
}

function removePart(partUid) {
  state.units.filter(u => u.partUid === partUid).forEach(u => removeUnitById(u.uid, { keepPart: true }));
  state.parts = state.parts.filter(p => p.uid !== partUid);
  renderTray();
  renderStage();
}

// ---- joining ---------------------------------------------------------------

// Returns the first free pair of matching joints, or null.
function findJointPair(a, b) {
  for (let i = 0; i < a.joints.length; i++) {
    if (a.joints[i].linkId) continue;
    if (a.joints[i].pair && a.joints[i].pair !== b.uid) continue;
    for (let j = 0; j < b.joints.length; j++) {
      if (b.joints[j].linkId) continue;
      if (b.joints[j].pair && b.joints[j].pair !== a.uid) continue;
      if (a.joints[i].type === b.joints[j].type) return { aIdx: i, bIdx: j, type: a.joints[i].type };
    }
  }
  return null;
}

function linkUnits(a, b, pair) {
  const id = "L" + (linkCounter++);
  a.joints[pair.aIdx].linkId = id;
  b.joints[pair.bIdx].linkId = id;
  state.links.push({ id, a: a.uid, aIdx: pair.aIdx, b: b.uid, bIdx: pair.bIdx, type: pair.type });
  return id;
}

function unlinkById(linkId, { silent = false } = {}) {
  const link = state.links.find(l => l.id === linkId);
  if (!link) return;
  const a = getUnit(link.a), b = getUnit(link.b);
  if (a && a.joints[link.aIdx]) a.joints[link.aIdx].linkId = null;
  if (b && b.joints[link.bIdx]) b.joints[link.bIdx].linkId = null;
  state.links = state.links.filter(l => l.id !== linkId);
  if (!silent) {
    showMessage(`Unjoined ${unitName(a)} and ${unitName(b)}.`, "info");
    renderStage();
  }
}

// Decides what happens when a piece is dropped near other pieces.
// Gap in pixels between two on-screen rectangles (0 when they overlap).
function rectGap(r1, r2) {
  const dx = Math.max(0, r2.left - r1.right, r1.left - r2.right);
  const dy = Math.max(0, r2.top - r1.bottom, r1.top - r2.bottom);
  return Math.hypot(dx, dy);
}

function handleDrop(unit) {
  const stage = ensureWorkspaceStage();
  const rectOf = (uid) => stage.querySelector(`.unit-chip[data-uid="${uid}"]`)?.getBoundingClientRect();
  const mine = rectOf(unit.uid);
  const nearby = state.units
    .filter(u => u.uid !== unit.uid)
    .map(u => ({ u, gap: mine && rectOf(u.uid) ? rectGap(mine, rectOf(u.uid)) : Infinity }))
    .filter(o => o.gap <= JOIN_GAP_PX)
    .sort((p, q) => p.gap - q.gap);
  if (nearby.length === 0) return;

  // 1) Join with the nearest piece that has a matching free joint.
  for (const { u } of nearby) {
    if (state.links.some(l => (l.a === unit.uid && l.b === u.uid) || (l.b === unit.uid && l.a === u.uid))) {
      showMessage(`${unitName(unit)} is already joined to ${unitName(u)}.`, "info");
      return;
    }
    const pair = findJointPair(unit, u);
    if (pair) {
      linkUnits(unit, u, pair);
      showMessage(`${unitName(unit)} joined ${unitName(u)} with ${JOINT_TYPES[pair.type].label.toLowerCase()}.`, "ok");
      renderStage();
      return;
    }
  }

  // 2) Nothing could join. Explain the closest piece and suggest an adapter.
  const closest = nearby[0].u;
  const partners = unit.joints.filter(j => j.pair).map(j => getUnit(j.pair)).filter(Boolean);
  if (partners.length) {
    const free = unit.joints.filter(j => j.pair && !j.linkId).map(j => getUnit(j.pair)).filter(Boolean);
    showMessage(free.length
      ? `In a real ${deviceName()}, ${unitName(unit)} does not connect straight to ${unitName(closest)}. It connects to: ${free.map(unitName).join(", ")}.`
      : `${unitName(unit)} already has all its real connections.`, "warn");
    return;
  }
  const shared = unit.joints.some(j => closest.joints.some(k => k.type === j.type));
  if (shared) {
    showMessage(`No free joint left to connect ${unitName(unit)} and ${unitName(closest)}. Try another part.`, "warn");
    return;
  }
  const bothParts = unit.kind === "part" && closest.kind === "part";
  if (bothParts) {
    const ex = explainJoin(unit.techId, closest.techId, unitName(unit), unitName(closest));
    const ad = findAdapter(unit.techId, closest.techId);
    showMessage(ad ? `${ex.message} Try adding the ${ad.name} from the Connectors list.` : ex.message, "warn");
    highlightAdapter(ad?.id);
  } else {
    showMessage(`${unitName(unit)} and ${unitName(closest)} have no joint in common. Try an adapter.`, "warn");
  }
}

function highlightAdapter(adapterId) {
  document.querySelectorAll(".adapter-item").forEach(el => {
    el.classList.toggle("suggested", !!adapterId && el.dataset.adapterId === adapterId);
  });
}

// ---- stage rendering --------------------------------------------------------

function ensureWorkspaceStage() {
  const workspace = document.getElementById("sandboxWorkspace");
  let stage = document.getElementById("workspaceStage");
  if (!stage) {
    stage = document.createElement("div");
    stage.id = "workspaceStage";
    workspace.appendChild(stage);
  }
  return stage;
}

// Draws each joined pair as a line. Lines can be clicked to unjoin.
function drawLinks(container, editable) {
  let svg = container.querySelector(".connector-layer");
  if (!svg) {
    svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    svg.setAttribute("class", "connector-layer");
    svg.setAttribute("viewBox", "0 0 100 100");
    svg.setAttribute("preserveAspectRatio", "none");
    container.insertBefore(svg, container.firstChild);
  }
  svg.innerHTML = "";
  container.querySelectorAll(".joint-dot").forEach(d => d.remove());
  state.links.forEach(link => {
    const a = getUnit(link.a), b = getUnit(link.b);
    if (!a || !b) return;

    // A small marker at the middle of each joint, above the pieces, so it can be tapped.
    if (editable) {
      const dot = document.createElement("button");
      dot.className = `joint-dot link-${link.type}`;
      dot.type = "button";
      dot.title = `${JOINT_TYPES[link.type].label}: tap to unjoin`;
      dot.setAttribute("aria-label", dot.title);
      dot.textContent = JOINT_TYPES[link.type].icon;
      dot.style.left = `${(a.x + b.x) / 2}%`;
      dot.style.top = `${(a.y + b.y) / 2}%`;
      dot.addEventListener("pointerdown", (e) => e.stopPropagation());
      dot.addEventListener("click", (e) => { e.stopPropagation(); unlinkById(link.id); });
      container.appendChild(dot);
    }
    const coords = (el) => {
      el.setAttribute("x1", a.x); el.setAttribute("y1", a.y);
      el.setAttribute("x2", b.x); el.setAttribute("y2", b.y);
      el.setAttribute("vector-effect", "non-scaling-stroke");
    };
    const title = document.createElementNS("http://www.w3.org/2000/svg", "title");
    title.textContent = editable
      ? `${JOINT_TYPES[link.type].label}: tap the line to unjoin`
      : `${JOINT_TYPES[link.type].label}`;

    const line = document.createElementNS("http://www.w3.org/2000/svg", "line");
    coords(line);
    line.setAttribute("class", `link-line link-${link.type}`);
    line.appendChild(title);
    svg.appendChild(line);
  });
}

function jointRowHtml(unit) {
  // Kit parts: one counter instead of a long row of badges.
  if (unit.joints.some(j => j.pair)) {
    const used = unit.joints.filter(j => j.linkId).length, total = unit.joints.length;
    return `<span class="joint-count ${used === total ? "full" : ""}" title="${used} of ${total} real connections joined">🔗 ${used}/${total}</span>`;
  }
  return `<span class="joint-row">${unit.joints.map(j =>
    `<span class="joint-badge ${j.linkId ? "used" : "free"}" title="${JOINT_TYPES[j.type].label}${j.linkId ? " (in use)" : " (free)"}">${JOINT_TYPES[j.type].icon}</span>`
  ).join("")}</span>`;
}

function unitElement(unit, editable) {
  const el = document.createElement("div");
  el.dataset.uid = unit.uid;
  el.style.left = `${unit.x}%`;
  el.style.top = `${unit.y}%`;

  if (unit.kind === "adapter") {
    el.className = "unit-chip kind-adapter";
    el.innerHTML = `<span class="chip-icon">${unitIcon(unit)}</span><span class="chip-label">${unitName(unit)}</span>${jointRowHtml(unit)}`;
  } else {
    const tech = getTechById(unit.techId);
    const part = state.parts.find(p => p.uid === unit.partUid);
    const role = getTechRole(tech);
    const size = getSizeById(part ? part.size : "medium");
    const svgKey = getPartSvgKey(role, tech);
    el.className = `unit-chip role-${role}`;
    el.style.setProperty("--chip-scale", size.scale);
    // In Bring to Life the artwork gets the technology's motion; the chip itself stays put.
    const motion = editable ? "" : ` anim-${tech.animation}`;
    el.innerHTML = `<span class="part-art${motion}">${PART_SVG[svgKey]}</span><span class="chip-label">${unitName(unit)}</span>${jointRowHtml(unit)}`;
  }
  if (editable) {
    el.insertAdjacentHTML("beforeend", `<button class="unit-remove" title="Remove this piece">✕</button>`);
    el.querySelector(".unit-remove").addEventListener("pointerdown", (e) => e.stopPropagation());
    el.querySelector(".unit-remove").addEventListener("click", (e) => {
      e.stopPropagation();
      removeUnitById(unit.uid);
      renderStage();
    });
    el.title = "Drag to move. Drop next to another piece to join.";
    el.addEventListener("pointerdown", (e) => startDrag(e, unit, el));
  }
  return el;
}

function renderStage() {
  const stage = ensureWorkspaceStage();
  stage.querySelectorAll(".unit-chip").forEach(el => el.remove());
  drawLinks(stage, true);
  const hint = document.getElementById("workspaceHint");
  if (hint) hint.style.display = state.units.length === 0 ? "block" : "none";
  state.units.forEach(unit => stage.appendChild(unitElement(unit, true)));
  const ws = document.getElementById("sandboxWorkspace");
  if (ws) ws.classList.toggle("big-kit", state.units.length > 12); if (ws) ws.classList.toggle("huge-kit", state.units.length > 30);
  renderAssembledStage();
  renderAssembly();
}

// ---- dragging (one set of document listeners, installed once) -------------

let dragState = null;

function pctFromEvent(e, container) {
  const rect = container.getBoundingClientRect();
  const x = Math.max(4, Math.min(96, ((e.clientX - rect.left) / rect.width) * 100));
  const y = Math.max(4, Math.min(96, ((e.clientY - rect.top) / rect.height) * 100));
  return { x, y };
}

function startDrag(e, unit, el) {
  if (e.button !== undefined && e.button !== 0) return;
  const stage = ensureWorkspaceStage();
  const start = pctFromEvent(e, stage);
  dragState = { unit, el, stage, offX: unit.x - start.x, offY: unit.y - start.y, startX: e.clientX, startY: e.clientY, moved: false };
  el.classList.add("dragging-chip");
  e.preventDefault();
}

function onDragMove(e) {
  if (!dragState) return;
  if (Math.hypot(e.clientX - dragState.startX, e.clientY - dragState.startY) > 4) dragState.moved = true;
  const p = pctFromEvent(e, dragState.stage);
  dragState.unit.x = Math.max(4, Math.min(96, p.x + dragState.offX));
  dragState.unit.y = Math.max(4, Math.min(96, p.y + dragState.offY));
  dragState.el.style.left = `${dragState.unit.x}%`;
  dragState.el.style.top = `${dragState.unit.y}%`;
  drawLinks(dragState.stage, true);
}

function onDragEnd() {
  if (!dragState) return;
  const { unit, moved } = dragState;
  dragState = null;
  if (moved) {
    handleDrop(unit);
  } else {
    // A tap on a piece opens its tray card.
    const part = state.parts.find(p => p.uid === unit.partUid);
    if (part) {
      part.collapsed = false;
      renderTray();
      document.querySelector(`.part-card[data-uid="${part.uid}"]`)?.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  }
  renderStage();
}

// ---- tray (quantity, size, version) ----------------------------------------

function renderTray() {
  const tray = document.getElementById("selectedTray");
  tray.innerHTML = "";
  if (state.parts.length === 0) {
    tray.innerHTML = `<p class="tray-empty-hint">Nothing here yet. Drag a technology from the left panel.</p>`;
    return;
  }
  state.parts.forEach(part => {
    const tech = getTechById(part.techId);
    if (!tech) return;
    const card = document.createElement("div");
    card.className = "part-card";
    card.dataset.uid = part.uid;
    card.classList.toggle("collapsed", part.collapsed !== false);

    const sizeOptions = SIZES.map(s => `<option value="${s.id}" ${s.id === part.size ? "selected" : ""}>${s.emoji} ${s.label}</option>`).join("");
    const strengthOptions = STRENGTHS.map(s => `<option value="${s.id}" ${s.id === part.strength ? "selected" : ""}>${s.emoji} ${s.label}</option>`).join("");

    card.innerHTML = `
      <div class="part-card-head">
        <span class="part-icon">${tech.icon}</span>
        <span class="part-name">${tech.name}</span>
        <button class="part-collapse-toggle" title="Expand or collapse">${part.collapsed !== false ? "▸" : "▾"}</button>
        <button class="part-remove" title="Remove">✕</button>
      </div>
      <div class="part-controls">
        <label>Qty
          <div class="qty-stepper">
            <button class="qty-minus">−</button>
            <span class="qty-val">${part.qty}</span>
            <button class="qty-plus">+</button>
          </div>
        </label>
        <label>Size <select class="size-select">${sizeOptions}</select></label>
        <label>Version <select class="strength-select">${strengthOptions}</select></label>
      </div>
    `;

    card.querySelector(".part-collapse-toggle").addEventListener("click", (e) => {
      e.stopPropagation();
      part.collapsed = part.collapsed === false;
      renderTray();
    });
    card.querySelector(".part-remove").addEventListener("click", () => removePart(part.uid));
    card.querySelector(".qty-plus").addEventListener("click", () => {
      part.qty = Math.min(6, part.qty + 1);
      syncUnits();
      renderTray();
      renderStage();
    });
    card.querySelector(".qty-minus").addEventListener("click", () => {
      if (part.qty <= 1) return;
      part.qty -= 1;
      const last = state.units.filter(u => u.partUid === part.uid).pop();
      if (last) removeUnitById(last.uid, { keepPart: true });
      reindexUnits(part.uid);
      renderTray();
      renderStage();
    });
    card.querySelector(".size-select").addEventListener("change", (e) => {
      part.size = e.target.value;
      renderStage();
    });
    card.querySelector(".strength-select").addEventListener("change", (e) => {
      part.strength = e.target.value;
    });
    tray.appendChild(card);
  });
}

function initSandbox() {
  const workspace = document.getElementById("sandboxWorkspace");
  workspace.addEventListener("dragover", (e) => { e.preventDefault(); workspace.classList.add("drag-over"); });
  workspace.addEventListener("dragleave", () => workspace.classList.remove("drag-over"));
  workspace.addEventListener("drop", (e) => {
    e.preventDefault();
    workspace.classList.remove("drag-over");
    const id = e.dataTransfer.getData("text/plain");
    const stage = ensureWorkspaceStage();
    const pos = pctFromEvent(e, stage);
    if (id.startsWith("adapter:")) addAdapter(id.slice("adapter:".length), pos);
    else if (id) addPart(id, pos);
  });

  document.getElementById("clearBtn").addEventListener("click", () => {
    state.parts = [];
    state.units = [];
    state.links = [];
    showMessage("Workspace cleared.", "info");
    renderTray();
    renderStage();
  });

  document.getElementById("evaluateBtn").addEventListener("click", () => {
    if (state.parts.length === 0) {
      showMessage("Drag at least one technology into the workspace first!", "warn");
      return;
    }
    showSection("evaluation");
    runEvaluation();
  });

  const missionSelect = document.getElementById("missionSelect");
  missionSelect.innerHTML = `<option value="">No mission: invent freely</option>` +
    MISSIONS.map(m => `<option value="${m.id}">${m.title}</option>`).join("");
  missionSelect.addEventListener("change", () => {
    state.activeMission = missionSelect.value || null;
    const mission = getMissionById(state.activeMission);
    document.getElementById("missionDesc").textContent = mission ? mission.description : "";
  });

  // One set of document-level listeners for dragging (no per-render leak).
  document.addEventListener("pointermove", onDragMove);
  document.addEventListener("pointerup", onDragEnd);
  document.addEventListener("pointercancel", onDragEnd);
}

// ---------------------------------------------------------------------------
// (6) EVALUATION
// ---------------------------------------------------------------------------
const METRIC_FIELDS = [
  "power","weight","speed","range","efficiency","cost","safety","reliability",
  "environmental","manufacturing","maintainability","autonomy","complexity","innovation"
];

const METRIC_LABELS = {
  power: "Power", weight: "Weight", speed: "Speed", range: "Range",
  efficiency: "Energy Efficiency", cost: "Cost", safety: "Safety",
  reliability: "Reliability", environmental: "Environmental Impact",
  manufacturing: "Ease of Manufacturing", maintainability: "Maintainability",
  autonomy: "Autonomy", complexity: "Complexity", innovation: "Innovation"
};

function computePartMetrics(part) {
  const tech = getTechById(part.techId);
  if (!tech) return null;
  const size = getSizeById(part.size);
  const strength = getStrengthById(part.strength);
  const m = { ...tech.metrics };

  m.weight = Math.min(10, m.weight * size.weightMult);
  m.cost = Math.min(10, m.cost * size.costMult * strength.costMult);
  m.power = Math.min(10, m.power * size.powerMult * strength.powerMult);
  m.range = Math.min(10, m.range * size.rangeMult);
  m.speed = Math.min(10, m.speed * size.speedMult);
  m.reliability = Math.min(10, m.reliability * strength.reliabilityMult);
  m.innovation = Math.min(10, m.innovation * strength.innovationMult);
  m.efficiency = Math.min(10, m.efficiency * strength.efficiencyMult);

  const extra = part.qty - 1;
  if (extra > 0) {
    m.power = Math.min(10, m.power + extra * 0.8);
    m.range = Math.min(10, m.range + extra * 0.5);
    m.speed = Math.min(10, m.speed + extra * 0.4);
    m.weight = Math.min(10, m.weight + extra * 0.7);
    m.cost = Math.min(10, m.cost + extra * 0.6);
    m.complexity = Math.min(10, m.complexity + extra * 0.5);
    m.maintainability = Math.max(0, m.maintainability - extra * 0.3);
  }
  return m;
}

function computeEvaluation() {
  const validParts = state.parts.filter(p => getTechById(p.techId));
  const totals = {};
  METRIC_FIELDS.forEach(f => totals[f] = 0);
  validParts.forEach(part => {
    const m = computePartMetrics(part);
    METRIC_FIELDS.forEach(f => totals[f] += (m[f] || 0));
  });
  const n = Math.max(validParts.length, 1);
  const avg = {};
  METRIC_FIELDS.forEach(f => avg[f] = Math.min(10, totals[f] / n));

  const distinctCount = new Set(validParts.map(p => p.techId)).size;
  avg.complexity = Math.min(10, avg.complexity + Math.max(0, distinctCount - 3) * 0.6);
  avg.cost = Math.min(10, avg.cost + Math.max(0, distinctCount - 3) * 0.4);
  avg.innovation = Math.min(10, avg.innovation + Math.max(0, distinctCount - 2) * 0.5);

  let missionSuitability = null;
  if (state.activeMission) {
    const mission = getMissionById(state.activeMission);
    const allTags = new Set(validParts.flatMap(p => getTechById(p.techId).tags));
    const matched = mission.idealTags.filter(tag => allTags.has(tag));
    missionSuitability = Math.round((matched.length / mission.idealTags.length) * 100);
  }

  const creativityScore = Math.round(Math.min(10, distinctCount * 1.2 + avg.innovation * 0.4) * 10);
  const engineeringScore = Math.round(((avg.reliability + avg.safety + avg.efficiency) / 3) * 10);
  const innovationScore = Math.round(avg.innovation * 10);

  return {
    parts: validParts,
    techs: validParts.map(p => getTechById(p.techId)),
    avg, missionSuitability, creativityScore, engineeringScore, innovationScore
  };
}

function runEvaluation() {
  const evalData = computeEvaluation();
  state.lastEvaluation = evalData;
  const grid = document.getElementById("evalGrid");
  grid.innerHTML = "";
  METRIC_FIELDS.forEach(f => {
    const val = evalData.avg[f];
    const metricDiv = document.createElement("div");
    metricDiv.className = "eval-metric";
    metricDiv.innerHTML = `
      <h4>${METRIC_LABELS[f]}</h4>
      <div class="bar-track"><div class="bar-fill" style="width:${val * 10}%"></div></div>
      <div class="val">${val.toFixed(1)} / 10</div>
    `;
    grid.appendChild(metricDiv);
  });

  const explain = document.getElementById("evalExplain");
  const strengths = METRIC_FIELDS.filter(f => evalData.avg[f] >= 7 && f !== "complexity" && f !== "cost" && f !== "weight");
  const weaknesses = METRIC_FIELDS.filter(f => evalData.avg[f] <= 3 && f !== "complexity" && f !== "cost" && f !== "weight");
  const highCost = evalData.avg.complexity >= 7 || evalData.avg.cost >= 7;
  const mission = state.activeMission ? getMissionById(state.activeMission) : null;

  explain.innerHTML = `
    <h4>Engineering Trade-off Analysis</h4>
    <p><strong>Strengths:</strong> ${strengths.length ? strengths.map(f => METRIC_LABELS[f]).join(", ") : "Balanced but no standout strengths yet. Try combining complementary technologies."}</p>
    <p style="margin-top:8px;"><strong>Watch out for:</strong> ${weaknesses.length ? weaknesses.map(f => METRIC_LABELS[f]).join(", ") : "No major weaknesses detected."}</p>
    ${highCost ? '<p style="margin-top:8px;color:var(--accent-4);">This invention is complex and costly to build. Real engineers often simplify designs to reduce risk and cost.</p>' : ""}
    ${evalData.missionSuitability !== null ? `<p style="margin-top:8px;"><strong>Mission Suitability:</strong> ${evalData.missionSuitability}% match for "${mission.title}"</p>` : ""}
  `;
}

// ---------------------------------------------------------------------------
// (7) BRING TO LIFE — read-only view of the same pieces and joins
// ---------------------------------------------------------------------------
function renderLifeTarget() {
  const host = document.getElementById("lifeTarget");
  if (!host) return;
  const dev = state.targetDeviceId ? DEVICES.find(d => d.id === state.targetDeviceId) : null;
  if (!dev) {
    host.innerHTML = `<p class="life-target-empty">Pick a device on the Devices tab and add its parts. Its finished picture will appear here as your target.</p>`;
    return;
  }
  // The device comes alive only when its parts are all joined and its rules pass.
  const result = checkBuild(dev.parts.map(p => ({ id: p.id, name: getTechById(p.id)?.name || p.id })), state.units, state.links, dev.rules || [], dev.connections || []);
  const alive = result.ok && state.units.length > 0;
  host.innerHTML = `
    <div class="life-target-head">
      <span class="device-icon">${dev.icon}</span>
      <div>
        <p class="life-target-label">Your target</p>
        <h3>${escapeHtml(dev.name)}</h3>
        <p class="life-target-how">${escapeHtml(DEVICE_HOW[dev.id] || dev.story)}</p>
      </div>
    </div>
    ${viewToggle(dev, pictureView, "life-toggle")}
    <div class="life-target-picture ${alive ? "alive" : ""}">${devicePicture(dev)}</div>
    <p class="life-alive-note ${alive ? "is-alive" : ""}">${alive
      ? `✨ Your ${escapeHtml(dev.name)} is alive! Power and signals are flowing.`
      : escapeHtml(result.message || `Join all the ${escapeHtml(dev.name)} parts into one machine to bring it to life.`)}</p>`;
  host.querySelectorAll(".alive .dg-node").forEach((n, i) => { n.style.animationDelay = `${(i * 0.15).toFixed(2)}s`; });
  host.querySelectorAll(".life-toggle button").forEach(b => b.addEventListener("click", () => { pictureView = b.dataset.view; renderLifeTarget(); }));
}

function renderLife() {
  renderLifeTarget();
  const stage = document.getElementById("inventionStage");
  stage.innerHTML = "";
  if (state.units.length === 0) {
    stage.innerHTML = `<p style="color:var(--text-secondary)">Build something in the sandbox first!</p>`;
    return;
  }
  // A device kit: show the prototype filling in, with buttons to join the rest here.
  const dev = DEVICES.find(d => d.id === state.targetDeviceId);
  if (dev && dev.connections && hasAssembly(dev) && state.units.some(u => u.joints.some(j => j.conn !== undefined))) {
    const joined = joinedConnections();
    const total = dev.connections.length, done = joined.size === total;
    stage.classList.add("life-prototype");
    stage.innerHTML = `
      <h3 class="life-proto-title">${done ? "✨" : "🛠️"} Your ${escapeHtml(dev.name)} prototype</h3>
      <p class="life-proto-count">${joined.size} of ${total} connections made${done ? "" : ". Faint parts are not joined yet."}</p>
      <div class="life-proto-bar"><span style="width:${Math.round((joined.size / total) * 100)}%"></span></div>
      ${done ? "" : `<div class="life-proto-buttons">
        <button id="lifeJoinNext" class="device-primary">Join the next one</button>
        <button id="lifeJoinAll" class="device-secondary">Join all for me</button>
        <button id="lifeToSandbox" class="device-secondary">Do it step by step in the sandbox</button>
      </div>`}
      <div class="assembled-picture ${done ? "alive" : ""}">${buildAssembledDiagram(dev, getTechById, { joined })}</div>`;
    const after = () => { renderStage(); renderLife(); };
    document.getElementById("lifeJoinNext")?.addEventListener("click", () => {
      const next = assemblySteps(dev).find(st => !st.done); if (next) joinStep(next, true);
      if (next) showMessage(`✓ ${connectionSentence(getTechById(next.a)?.name || next.a, getTechById(next.b)?.name || next.b, next.kind)}`, "ok", "lifeMessage");
      after();
    });
    document.getElementById("lifeJoinAll")?.addEventListener("click", () => {
      assemblySteps(dev).filter(st => !st.done).forEach(st => joinStep(st, true)); after();
    });
    document.getElementById("lifeToSandbox")?.addEventListener("click", () => { stageView = "assembled"; showSection("sandbox"); });
    if (done) showMessage(`✅ All ${total} connections are made. Your ${dev.name} is alive!`, "ok", "lifeMessage");
    else if (!document.getElementById("lifeMessage").textContent.startsWith("✓")) showMessage(`⚠️ ${total - joined.size} connections still to join. Use the buttons above, or the step list in the sandbox.`, "warn", "lifeMessage");
    return;
  }
  stage.classList.remove("life-prototype");
  drawLinks(stage, false);
  state.units.forEach(unit => {
    const el = unitElement(unit, false);
    el.classList.add("life-piece");
    stage.appendChild(el);
  });
  const status = getMachineStatus();
  showMessage(status.message, status.complete ? "ok" : "warn", "lifeMessage");
}

// Groups pieces into machines (pieces joined to each other form one machine).
function machineGroups() {
  const parent = new Map(state.units.map(u => [u.uid, u.uid]));
  const find = (x) => (parent.get(x) === x ? x : (parent.set(x, find(parent.get(x))), parent.get(x)));
  state.links.forEach(l => parent.set(find(l.a), find(l.b)));
  const groups = new Map();
  state.units.forEach(u => {
    const r = find(u.uid);
    if (!groups.has(r)) groups.set(r, []);
    groups.get(r).push(u);
  });
  return [...groups.values()];
}

function getMachineStatus() {
  if (state.units.length === 0) return { complete: false, message: "Nothing built yet." };
  const groups = machineGroups();
  if (groups.length === 1 && state.units.length >= 2) {
    return { complete: true, message: "✅ Every piece is joined into one machine. Ready to complete!" };
  }
  if (state.units.length === 1) {
    return { complete: false, message: `⚠️ ${unitName(state.units[0])} is on its own. Add another piece and join it.` };
  }
  const loose = groups.filter(g => g.length === 1).map(g => unitName(g[0]));
  return {
    complete: false,
    message: loose.length
      ? `⚠️ Still loose: ${loose.join(", ")}. Drag them next to a piece they can join.`
      : `⚠️ There are ${groups.length} separate machines. Join them into one machine first.`
  };
}

// ---------------------------------------------------------------------------
// (8) CELEBRATION
// ---------------------------------------------------------------------------
function fireConfetti() {
  const canvas = document.getElementById("confettiCanvas");
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  const ctx = canvas.getContext("2d");
  const colors = ["#7c5cff", "#00d9c0", "#ff5c8a", "#ffb020"];
  const particles = Array.from({ length: 150 }, () => ({
    x: Math.random() * canvas.width,
    y: -20 - Math.random() * canvas.height * 0.3,
    r: 3 + Math.random() * 5,
    color: colors[Math.floor(Math.random() * colors.length)],
    vy: 2 + Math.random() * 3,
    vx: -1 + Math.random() * 2,
    rot: Math.random() * 360
  }));
  let frame = 0;
  function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach(p => {
      p.y += p.vy; p.x += p.vx; p.rot += 4;
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate((p.rot * Math.PI) / 180);
      ctx.fillStyle = p.color;
      ctx.fillRect(-p.r / 2, -p.r / 2, p.r, p.r);
      ctx.restore();
    });
    frame++;
    if (frame < 150) requestAnimationFrame(draw);
    else ctx.clearRect(0, 0, canvas.width, canvas.height);
  }
  draw();
}

function showCelebration() {
  if (state.units.length === 0) {
    showMessage("Build something in the sandbox first!", "warn", "lifeMessage");
    return;
  }
  const status = getMachineStatus();
  if (!status.complete) {
    showMessage(status.message, "warn", "lifeMessage");
    return;
  }
  const evalData = state.lastEvaluation || computeEvaluation();
  const overlay = document.getElementById("celebrationOverlay");
  const deviceName = document.getElementById("deviceName").value || "Untitled Invention";
  const partSummary = evalData.parts.map(p => {
    const tech = getTechById(p.techId);
    const size = getSizeById(p.size);
    const strength = getStrengthById(p.strength);
    return `${tech.icon} ${tech.name} (${size.label}, ${strength.label}${p.qty > 1 ? `, ×${p.qty}` : ""})`;
  }).join(", ");
  document.getElementById("certificate").innerHTML = `
    <p><strong>Device Name:</strong> ${escapeHtml(deviceName)}</p>
    <p><strong>Technologies Used:</strong> ${partSummary}</p>
    <p><strong>Pieces joined:</strong> ${state.units.length} (${state.links.length} joints)</p>
    <p><strong>Innovation Score:</strong> ${evalData.innovationScore}/100</p>
    <p><strong>Creativity Score:</strong> ${evalData.creativityScore}/100</p>
    <p><strong>Engineering Score:</strong> ${evalData.engineeringScore}/100</p>
    ${evalData.missionSuitability !== null ? `<p><strong>Mission Suitability:</strong> ${evalData.missionSuitability}%</p>` : ""}
  `;
  overlay.classList.remove("hidden");
  fireConfetti();
  saveProgress(deviceName, evalData);
}

function escapeHtml(text) {
  return String(text).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}

function saveProgress(deviceName, evalData) {
  const saved = JSON.parse(localStorage.getItem("ba_inventions") || "[]");
  saved.push({
    name: deviceName,
    parts: evalData.parts,
    joints: state.links.map(l => ({ a: unitName(getUnit(l.a)), b: unitName(getUnit(l.b)), type: l.type })),
    scores: {
      innovation: evalData.innovationScore,
      creativity: evalData.creativityScore,
      engineering: evalData.engineeringScore
    },
    date: new Date().toISOString()
  });
  localStorage.setItem("ba_inventions", JSON.stringify(saved));
}
// ---------------------------------------------------------------------------
// (12) DEVICES — device kits by domain. A device shows its parts and what each
// part does; its parts can be sent to the sandbox in one step.
// ---------------------------------------------------------------------------
let deviceFilter = "all";
let deviceSearch = "";
let openDeviceId = null;

function renderDeviceView() {
  const host = document.getElementById("deviceView");
  if (!host) return;
  if (openDeviceId) return renderDeviceDetail(host, openDeviceId);
  const domains = [{ id: "all", name: "All", icon: "🌐" }, ...DOMAINS];
  const chips = domains.map(d =>
    `<button class="device-chip ${deviceFilter === d.id ? "active" : ""}" data-domain="${d.id}">${d.icon} ${escapeHtml(d.name)}</button>`
  ).join("");
  host.innerHTML = `
    <h2 class="device-title">Devices</h2>
    <input id="deviceSearch" class="device-search" type="search" placeholder="Search devices or parts, e.g. laptop, battery, heart" value="${escapeHtml(deviceSearch)}" aria-label="Search devices">
    <div class="device-chips">${chips}</div>
    <div class="device-grid" id="deviceGrid"></div>`;
  host.querySelectorAll(".device-chip").forEach(b =>
    b.addEventListener("click", () => { deviceFilter = b.dataset.domain; renderDeviceView(); }));
  document.getElementById("deviceSearch").addEventListener("input", (e) => { deviceSearch = e.target.value; renderDeviceGrid(); });
  renderDeviceGrid();
}

// Search matches the device name, its story and domain, and the names and jobs of its parts.
function deviceMatches(d, q) {
  if (!q) return true;
  const domain = DOMAINS.find(x => x.id === d.domain);
  const text = [d.name, d.story, domain ? domain.name : "",
    ...d.parts.map(p => `${getTechById(p.id)?.name || p.id} ${p.role}`)].join(" ").toLowerCase();
  return q.toLowerCase().split(/\s+/).filter(Boolean).every(w => text.includes(w));
}

function renderDeviceGrid() {
  const grid = document.getElementById("deviceGrid");
  if (!grid) return;
  const list = DEVICES.filter(d => (deviceFilter === "all" || d.domain === deviceFilter) && deviceMatches(d, deviceSearch.trim()));
  grid.innerHTML = list.length ? list.map(d => `
      <button class="device-card" data-device="${d.id}">
        <span class="device-icon">${d.icon}</span>
        <strong>${escapeHtml(d.name)}</strong>
        <span class="device-story">${escapeHtml(d.story)}</span>
        <span class="device-count">${d.parts.length} parts${d.connections ? ` · ${d.connections.length} real connections` : ""}</span>
      </button>`).join("") : `<p class="device-empty">No devices match “${escapeHtml(deviceSearch)}”.</p>`;
  grid.querySelectorAll(".device-card").forEach(b =>
    b.addEventListener("click", () => { openDeviceId = b.dataset.device; renderDeviceView(); }));
}

// ---------------------------------------------------------------------------
// Device kits: load a device's parts onto a clear stage. For devices with real
// connections, each part gets one joint per connection, tied to its partner,
// so the stage can be joined exactly like the real device.
// ---------------------------------------------------------------------------
const CONNECTION_JOINT = { power: "plug", data: "clip", mount: "bolt", command: "install", motion: "axle", flow: "plug" };

function deviceName() {
  const dev = DEVICES.find(d => d.id === state.targetDeviceId);
  return dev ? dev.name : "device";
}

function loadDeviceKit(dev) {
  state.units = []; state.links = []; state.parts = [];
  const pos = deviceStagePositions(dev);
  const ring = kitLayout(dev.parts.length);
  dev.parts.forEach((p, i) => addPart(p.id, pos ? pos[p.id] : ring[i]));
  state.targetDeviceId = dev.id;
  stageView = "assembled";
  if (!dev.connections) { renderStage(); return; }
  const unitFor = id => state.units.find(u => u.techId === id);
  // Real-connection joints replace the general ones for kit parts.
  dev.parts.forEach(p => { const u = unitFor(p.id); if (u) u.joints = []; });
  dev.connections.forEach(([a, b, kind], i) => {
    const ua = unitFor(a), ub = unitFor(b);
    if (!ua || !ub) return;
    const type = CONNECTION_JOINT[kind] || "plug";
    ua.joints.push({ type, linkId: null, pair: ub.uid, conn: i });
    ub.joints.push({ type, linkId: null, pair: ua.uid, conn: i });
  });
  renderStage();
}

function connectionSentence(a, b, kind) {
  if (kind === "power") return `Power flows from ${a} to ${b}.`;
  if (kind === "mount") return `${b} is fixed to ${a}.`;
  if (kind === "command") return `${b} is installed and runs on ${a}.`;
  if (kind === "motion") return `${a} passes its turning force or push to ${b}.`;
  if (kind === "flow") return `Fuel, air, water or coolant flows between ${a} and ${b}.`;
  return `${a} and ${b} share data through a connector.`;
}

// Each step of the assembly: the two units, their joint slots, and whether it is joined.
function assemblySteps(dev) {
  return dev.connections.map(([a, b, kind], i) => {
    const ua = state.units.find(u => u.joints.some(j => j.conn === i) && u.techId === a);
    const ub = state.units.find(u => u.joints.some(j => j.conn === i) && u.techId === b);
    const ia = ua ? ua.joints.findIndex(j => j.conn === i) : -1;
    const ib = ub ? ub.joints.findIndex(j => j.conn === i) : -1;
    const done = !!(ua && ub && ua.joints[ia].linkId);
    return { i, a, b, kind, ua, ub, ia, ib, done };
  });
}

function joinStep(step, quiet = false) {
  if (step.done) return true;
  if (!step.ua || !step.ub) {
    if (!quiet) showMessage(`Add ${getTechById(step.ua ? step.b : step.a)?.name} back to the stage first.`, "warn");
    return false;
  }
  linkUnits(step.ua, step.ub, { aIdx: step.ia, bIdx: step.ib, type: step.ua.joints[step.ia].type });
  if (!quiet) showMessage(`✓ ${connectionSentence(unitName(step.ua), unitName(step.ub), step.kind)}`, "ok");
  return true;
}

// The sandbox can show the device kit as a workbench (loose parts you drag and join) or as the
// assembled device, which fills in part by part as the connections are made.
function renderAssembledStage() {
  const ws = document.getElementById("sandboxWorkspace");
  if (!ws) return;
  const dev = DEVICES.find(d => d.id === state.targetDeviceId);
  const kit = dev && hasAssembly(dev) && state.units.some(u => u.joints.some(j => j.conn !== undefined));
  let bar = document.getElementById("stageViewBar");
  let view = document.getElementById("assembledStage");
  if (!kit) { bar?.remove(); view?.remove(); ws.classList.remove("show-assembled"); return; }
  if (!bar) { bar = document.createElement("div"); bar.id = "stageViewBar"; ws.appendChild(bar); }
  if (!view) { view = document.createElement("div"); view.id = "assembledStage"; view.className = "assembled-stage"; ws.appendChild(view); }
  const joined = joinedConnections();
  const total = dev.connections.length;
  bar.innerHTML = `<div class="view-toggle stage-toggle" role="group" aria-label="Stage view">
      <button data-view="assembled" class="${stageView === "assembled" ? "on" : ""}">🛠️ Assembled device</button>
      <button data-view="workbench" class="${stageView === "workbench" ? "on" : ""}">🧩 Workbench (drag &amp; join)</button>
    </div>`;
  ws.classList.toggle("show-assembled", stageView === "assembled");
  view.innerHTML = `<p class="assembled-caption">${joined.size === total
      ? `✨ Your ${escapeHtml(dev.name)} is fully assembled.`
      : `Your ${escapeHtml(dev.name)} prototype: ${joined.size} of ${total} connections made. Faint parts are not joined yet. Use the steps below, or the Workbench to drag joints yourself.`}</p>
    <div class="assembled-picture ${joined.size === total ? "alive" : ""}">${buildAssembledDiagram(dev, getTechById, { joined })}</div>`;
  bar.querySelectorAll("button").forEach(b => b.addEventListener("click", () => { stageView = b.dataset.view; renderStage(); }));
}

function renderAssembly() {
  const host = document.getElementById("assemblyPanel");
  if (!host) return;
  const dev = DEVICES.find(d => d.id === state.targetDeviceId);
  if (!dev || !dev.connections || !state.units.some(u => u.joints.some(j => j.conn !== undefined))) { host.innerHTML = ""; return; }
  const steps = assemblySteps(dev);
  const made = steps.filter(s => s.done).length;
  const label = { power: "🔌 power", data: "🔗 data", mount: "🔩 fixed", command: "💿 software", motion: "⚙️ force", flow: "💧 flow" };
  const nm = id => getTechById(id)?.name || id;
  const role = id => (dev.parts.find(p => p.id === id) || {}).role || "";
  host.innerHTML = `
    <div class="assembly-head">
      <h3>🛠️ Assemble the ${escapeHtml(dev.name)}</h3>
      <span class="assembly-count">${made} of ${steps.length} connections made</span>
      <div class="assembly-bar"><span style="width:${Math.round((made / steps.length) * 100)}%"></span></div>
      <div class="assembly-buttons">
        <button id="assemblyNext" class="device-primary" ${made === steps.length ? "disabled" : ""}>Join the next one</button>
        <button id="assemblyAll" class="device-secondary" ${made === steps.length ? "disabled" : ""}>Join all for me</button>
      </div>
    </div>
    <ol class="assembly-steps">${steps.map(s => `
      <li class="${s.done ? "done" : ""}">
        <span class="step-kind kind-${s.kind}">${label[s.kind]}</span>
        <span class="step-text"><strong>${escapeHtml(nm(s.a))}</strong> ↔ <strong>${escapeHtml(nm(s.b))}</strong>
          <small>${escapeHtml(connectionSentence(nm(s.a), nm(s.b), s.kind))} ${escapeHtml(nm(s.b))}: ${escapeHtml(role(s.b))}.</small></span>
        ${s.done ? `<span class="step-done">✓</span>` : `<button class="step-join" data-step="${s.i}">Join</button>`}
      </li>`).join("")}</ol>
    ${made === steps.length ? `<p class="assembly-finished">✨ All ${steps.length} connections are made. Open Bring to Life to see your ${escapeHtml(dev.name)} working.</p>` : ""}`;
  host.querySelectorAll(".step-join").forEach(b => b.addEventListener("click", () => {
    joinStep(assemblySteps(dev)[+b.dataset.step]); renderStage();
  }));
  document.getElementById("assemblyNext")?.addEventListener("click", () => {
    const next = assemblySteps(dev).find(s => !s.done); if (next) joinStep(next); renderStage();
  });
  document.getElementById("assemblyAll")?.addEventListener("click", () => {
    const left = assemblySteps(dev).filter(s => !s.done);
    const ok = left.filter(s => joinStep(s, true)).length;
    showMessage(`Joined ${ok} connection${ok === 1 ? "" : "s"}. Read the steps to see what each one does.`, "ok");
    renderStage();
  });
}

// Fixed spots for a device kit: parts sit on a ring in the order the device lists them.
// Positions are percentages of the sandbox stage, so the arrangement is the same every time.
function kitLayout(n) {
  const spots = [];
  for (let i = 0; i < n; i++) {
    const a = -Math.PI / 2 + (2 * Math.PI * i) / n;
    spots.push({ x: 50 + 32 * Math.cos(a), y: 50 + 28 * Math.sin(a) });
  }
  return spots;
}

function renderDeviceDetail(host, deviceId) {
  const dev = DEVICES.find(d => d.id === deviceId);
  if (!dev) { openDeviceId = null; return renderDeviceView(); }
  const domain = DOMAINS.find(d => d.id === dev.domain);
  host.innerHTML = `
    <button class="device-back" id="deviceBack">← All devices</button>
    <div class="device-head">
      <span class="device-icon big">${dev.icon}</span>
      <div>
        <p class="device-domain">${domain ? escapeHtml(domain.icon + " " + domain.name) : ""}</p>
        <h2>${escapeHtml(dev.name)}</h2>
        <p>${escapeHtml(dev.story)}</p>
      </div>
    </div>
    <p class="device-how">${escapeHtml(DEVICE_HOW[dev.id] || dev.story)}</p>
    <h3 class="device-subtitle">Full picture</h3>
    ${viewToggle(dev, pictureView, "detail-toggle")}
    <div class="device-diagram">${devicePicture(dev)}</div>
    <ul class="device-legend">${DIAGRAM_LEGEND.map(l => `<li><span class="swatch" style="background:${l.color}"></span>${escapeHtml(l.label)}</li>`).join("")}</ul>
    <h3 class="device-subtitle">Parts and their jobs <span class="device-hint">(tap a part to find it in the picture)</span></h3>
    <div class="device-parts">${dev.parts.map(p => {
      const t = getTechById(p.id);
      return `<div class="device-part" data-part="${p.id}">
        <span class="device-part-icon">${t ? t.icon : "🔩"}</span>
        <div>
          <strong>${escapeHtml(t ? t.name : p.id)}</strong>
          <p>${escapeHtml(p.role)}</p>
          ${t ? `<button class="device-link" data-tech="${t.id}">What it is →</button>` : ""}
        </div>
      </div>`;
    }).join("")}</div>
    ${dev.references && dev.references.length ? `
    <h3 class="device-subtitle">Sources <span class="device-hint">(check the parts and learn more)</span></h3>
    <ul class="device-refs">${dev.references.map(r => `<li><a href="${escapeHtml(r.url)}" target="_blank" rel="noopener">${escapeHtml(r.title)}</a></li>`).join("")}</ul>` : ""}
    <div class="device-actions">
      <button id="deviceToSandbox" class="device-primary">Add all parts to my sandbox</button>
      <button id="deviceCheck" class="device-secondary">Check my build</button>
    </div>
    <p id="deviceCheckResult" class="device-check-result" role="status"></p>`;
  document.getElementById("deviceBack").addEventListener("click", () => { openDeviceId = null; renderDeviceView(); });
  host.querySelectorAll(".detail-toggle button").forEach(b => b.addEventListener("click", () => {
    pictureView = b.dataset.view;
    host.querySelector(".device-diagram").innerHTML = devicePicture(dev);
    host.querySelectorAll(".detail-toggle button").forEach(x => x.classList.toggle("on", x === b));
    host.querySelectorAll(".device-part").forEach(r => r.classList.remove("selected"));
  }));
  host.querySelectorAll(".device-part").forEach(row => row.addEventListener("click", () => {
    const id = row.dataset.part;
    host.querySelectorAll(".dg-node").forEach(n => n.classList.toggle("hl", n.dataset.part === id && !n.classList.contains("hl")));
    host.querySelectorAll(".device-part").forEach(r => r.classList.toggle("selected", r === row));
  }));
  host.querySelectorAll("[data-tech]").forEach(b => b.addEventListener("click", () => openTechModal(b.dataset.tech)));
  document.getElementById("deviceCheck").addEventListener("click", () => {
    const required = dev.parts.map(p => ({ id: p.id, name: getTechById(p.id)?.name || p.id }));
    const result = checkBuild(required, state.units, state.links, dev.rules || [], dev.connections || []);
    const out = document.getElementById("deviceCheckResult");
    out.textContent = result.message;
    out.className = "device-check-result " + (result.ok ? "build-ok" : "build-warn");
    document.querySelectorAll("#deviceView .device-part").forEach((row, i) => {
      const part = result.parts[i];
      const mark = row.querySelector(".part-mark") || row.appendChild(Object.assign(document.createElement("span"), { className: "part-mark" }));
      mark.textContent = part.joined ? "✓" : "✗";
      mark.className = "part-mark " + (part.joined ? "ok" : "bad");
    });
  });
  document.getElementById("deviceToSandbox").addEventListener("click", () => {
    loadDeviceKit(dev);
    showSection("sandbox");
    renderPalette();
    showMessage(dev.connections
      ? `${dev.name}: ${dev.parts.length} parts are on the stage. Follow the assembly steps below, or drag each part next to the part it connects to.`
      : `${dev.name}: its parts are on the stage. Join them with joints and adapters.`, "ok");
  });
}


// ---------------------------------------------------------------------------
// (9) WIRING
// ---------------------------------------------------------------------------
function initHeader() {
  document.getElementById("globalSearch").addEventListener("input", (e) => {
    state.searchQuery = e.target.value;
    renderLibrary();
  });
  document.getElementById("favToggle").addEventListener("click", (e) => {
    state.showFavoritesOnly = !state.showFavoritesOnly;
    e.target.classList.toggle("active-fav", state.showFavoritesOnly);
    renderLibrary();
  });
}

function initLifeButtons() {
  document.getElementById("goLifeBtn").addEventListener("click", () => {
    showSection("life");
    renderLife();
  });
  document.getElementById("celebrateBtn").addEventListener("click", showCelebration);
  document.getElementById("closeCelebration").addEventListener("click", () => {
    document.getElementById("celebrationOverlay").classList.add("hidden");
  });
}

// ---------------------------------------------------------------------------
// (10) QUIZ ZONE
// ---------------------------------------------------------------------------
const POINTS = {
  easy:   { full: 3, partial: 1.5 },
  medium: { full: 5, partial: 2.5 },
  hard:   { full: 8, partial: 4 },
};

let quizState = { level: null, questions: [], index: 0, score: 0, attempt: 1, locked: false };

function showScreen(id) {
  document.querySelectorAll(".screen").forEach(s => s.classList.add("hidden"));
  document.getElementById(id).classList.remove("hidden");
}

function renderLevelSelect() {
  const container = document.getElementById("quiz-level-select");
  container.innerHTML = `
    <h2>🏆 Test Your Technological Knowledge</h2>
    <div class="quiz-levels">
      <div class="quiz-level-card" data-level="easy">🚀 EXPLORER<br>Easy · 30 Qs</div>
      <div class="quiz-level-card" data-level="medium">⚙️ ENGINEER<br>Medium · 25 Qs</div>
      <div class="quiz-level-card" data-level="hard">🧠 INVENTOR<br>Hard · 20 Qs</div>
    </div>`;
  container.querySelectorAll(".quiz-level-card").forEach(card => {
    card.addEventListener("click", () => startQuiz(card.dataset.level));
  });
  showScreen("quiz-level-select");
}

function startQuiz(levelKey) {
  quizState = { level: levelKey, questions: generateQuiz(levelKey), index: 0, score: 0, attempt: 1, locked: false };
  renderQuestion();
}

function renderQuestion() {
  const q = quizState.questions[quizState.index];
  const container = document.getElementById("quiz-question-screen");
  container.innerHTML = `
    <p>Question ${quizState.index + 1} of ${quizState.questions.length} · Score: ${quizState.score}</p>
    <h3>${escapeHtml(q.question)}</h3>
    <div class="quiz-options">
      ${q.options.map(opt => `<button class="quiz-option">${escapeHtml(opt)}</button>`).join("")}
    </div>
    <div class="quiz-hint hidden"></div>`;

  container.querySelectorAll(".quiz-option").forEach(btn => {
    btn.addEventListener("click", () => handleAnswer(btn, q));
  });
  showScreen("quiz-question-screen");
}

// Answers are locked while feedback shows, so a second click cannot skip a question.
function handleAnswer(btn, q) {
  if (quizState.locked) return;
  const points = POINTS[quizState.level];
  const hintBox = document.querySelector("#quiz-question-screen .quiz-hint");

  if (btn.textContent === q.correctAnswer) {
    quizState.locked = true;
    quizState.score += quizState.attempt === 1 ? points.full : points.partial;
    nextQuestion();
  } else if (quizState.attempt === 1) {
    quizState.attempt = 2;
    btn.disabled = true;
    hintBox.textContent = "🔍 Hint: think about this technology's core purpose. Try again!";
    hintBox.classList.remove("hidden");
  } else {
    quizState.locked = true;
    document.querySelectorAll("#quiz-question-screen .quiz-option").forEach(b => b.disabled = true);
    hintBox.textContent = `✅ Correct answer: ${q.correctAnswer}`;
    hintBox.classList.remove("hidden");
    setTimeout(nextQuestion, 1800);
  }
}

function nextQuestion() {
  quizState.attempt = 1;
  quizState.locked = false;
  quizState.index++;
  if (quizState.index < quizState.questions.length) {
    renderQuestion();
  } else {
    renderSummary();
  }
}

function renderSummary() {
  const container = document.getElementById("quiz-summary-screen");
  container.innerHTML = `
    <h2>Quiz Complete! 🎉</h2>
    <p>Score: ${quizState.score}</p>
    <button id="quiz-retry">Try Again</button>
    <button id="quiz-back">Back to Levels</button>`;
  document.getElementById("quiz-retry").addEventListener("click", () => startQuiz(quizState.level));
  document.getElementById("quiz-back").addEventListener("click", renderLevelSelect);
  showScreen("quiz-summary-screen");
}

// ---------------------------------------------------------------------------
// (11) BHAVA AI GOAL HELPER
// ---------------------------------------------------------------------------
async function askBhavaAI(goalText) {
  const response = await fetch(BHAVA_API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ goal: goalText })
  });
  if (!response.ok) {
    const err = new Error("Bhava server error");
    err.status = response.status;
    throw err;
  }
  return response.json();
}

function renderGoalCards(techList, message, notice = "") {
  const resultsDiv = document.getElementById("goalResults");
  if (techList.length === 0) {
    resultsDiv.innerHTML = `<p>🤔 Hmm, I couldn't find matching parts yet. Try mentioning things like "fly", "move", "sense", or "power".</p>`;
    return;
  }
  resultsDiv.innerHTML = `
    ${notice ? `<p class="goal-notice">${notice}</p>` : ""}
    <p>${message}</p>
    <div class="quiz-levels">
      ${techList.map(tech => `
        <button class="goal-suggestion-card" type="button" data-tech-id="${tech.id}">
          <span class="goal-card-name">${tech.icon} ${tech.name}</span>
          <span class="goal-card-action">Add to my invention</span>
        </button>
      `).join("")}
    </div>
  `;
  resultsDiv.querySelectorAll(".goal-suggestion-card").forEach(btn => {
    btn.addEventListener("click", () => addPart(btn.dataset.techId));
  });
}

function initGoalHelper() {
  document.getElementById("goalSubmitBtn").addEventListener("click", async () => {
    const goalText = document.getElementById("goalInput").value.trim();
    const resultsDiv = document.getElementById("goalResults");
    if (!goalText) {
      resultsDiv.innerHTML = `<p>Type an idea first, then tap Suggest Parts.</p>`;
      return;
    }
    resultsDiv.innerHTML = `<p>Bhava is thinking…</p>`;

    try {
      const data = await askBhavaAI(goalText);
      const validTechs = data.techIds.map(id => getTechById(id)).filter(Boolean);
      renderGoalCards(validTechs, data.message);
    } catch (err) {
      const busy = err.status === 429;
      const notice = busy
        ? "Bhava is busy right now. Please wait a minute. Here are basic suggestions instead."
        : "Bhava AI is offline, so these are basic suggestions.";
      console.warn("Bhava AI unavailable, using offline matcher:", err.message);
      const result = matchGoalToParts(goalText);
      if (!result.matched) {
        resultsDiv.innerHTML = `<p>${notice}</p><p>🤔 Hmm, I couldn't find matching parts yet. Try mentioning things like "fly", "move", "sense", or "power".</p>`;
        return;
      }
      renderGoalCards(result.parts, `Here's what I found for: <strong>${result.categories.join(", ")}</strong>`, notice);
    }
  });
}

// ---------------------------------------------------------------------------
// BOOT
// ---------------------------------------------------------------------------
function init() {
  document.getElementById("section-library").classList.add("active");
  initTabs();
  initModal();
  initHeader();
  initSandbox();
  initLifeButtons();
  initGoalHelper();
  document.querySelector('[data-tab="tech-quiz"]').addEventListener("click", renderLevelSelect);
  renderCategoryFilter();
  renderLibrary();
  renderPalette();
  renderTray();
  renderStage();
  renderDeviceView();
}

document.addEventListener("DOMContentLoaded", init);
