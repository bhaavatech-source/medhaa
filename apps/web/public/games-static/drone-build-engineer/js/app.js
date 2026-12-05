
import { EventBus, DataStore, GameState, DroneFactory } from "./engine.js";
import { UIManager, slotInfo } from "./ui.js";
import { DragDropController } from "./dragdrop.js";
import { CompatibilityEngine, SimulationEngine } from "./simulation.js";
import { DiagnosticsPanel } from "./diagnostics.js";
import { ScoringEngine } from "./scoring.js";
import { AnimationEngine, BackgroundGrid, SoundEngine, CelebrationEngine } from "./animation.js";
import { DeviceMatchEngine } from "./devicematch.js";
import { AnatomyExplorer } from "./anatomy.js";
import { racingSVG } from "./svg_racing.js";
import { cinematicSVG } from "./svg_cinematic.js";

// One sentence on how to choose, per part type (shown in the part chooser). 5 Dec 2026.
const PICK_TIPS = {
  Frame: "A 5-inch frame is quick and nimble. A 7-inch frame flies longer but is heavier. The propellers must fit the frame.",
  FC: "F7 is faster and smarter. F4 is fine for a first build.",
  ESC: "The ESC must handle your battery: a 6S battery needs an ESC that works up to 6S.",
  Motors: "More lift = the drone can carry more weight, like a heavy camera.",
  Propellers: "Choose props that fit your frame: 5-inch props for a 5-inch frame.",
  Battery: "More cells (S) = more power. Check that your ESC can handle it.",
};

// The one fact a child can compare at a glance, in big text.
function headlineFor(c) {
  switch (c.type) {
    case "Frame": return `Fits props up to ${c.maxProp}"`;
    case "FC": return `${c.processing} processor`;
    case "ESC": return `Works with up to ${c.maxCells}S batteries`;
    case "Motors": return `${c.thrust} g of lift`;
    case "Propellers": return `${c.size}" propellers`;
    case "Battery": return `${c.cells}S battery`;
    default: return "";
  }
}

class App {
  constructor() {
    this.bus = new EventBus();
    this.dataStore = new DataStore();
    this.state = new GameState(this.bus);
    this.ui = new UIManager(this.bus);
    this.drone = DroneFactory.create("Racing");
    this.activePaletteType = "Frame";
    this.buildLevel = 1;
    this.sound = new SoundEngine();
    this.sound.enabled = this.state.data.settings.sound !== false;
  }

  async init() {
    this.#applySettings();
    this.#initBackground();

    const [components, compatibility, lessons, scenarios, achievements, glossary, profiles, anatomy] = await Promise.all([
      this.dataStore.load("components", "data/components.json"),
      this.dataStore.load("compatibility", "data/compatibility.json"),
      this.dataStore.load("lessons", "data/lessons.json"),
      this.dataStore.load("scenarios", "data/scenarios.json"),
      this.dataStore.load("achievements", "data/achievements.json"),
      this.dataStore.load("glossary", "data/glossary.json"),
      this.dataStore.load("deviceProfiles", "data/device_profiles.json"),
      this.dataStore.load("anatomy", "data/anatomy.json")
    ]);
    this.deviceMatch = new DeviceMatchEngine(profiles.profiles);
    this.anatomyExplorer = new AnatomyExplorer(document.getElementById("anatomy-container"), anatomy);
    this.anatomyExplorer.render("Racing");

    this.components = components.components;
    this.compat = new CompatibilityEngine(compatibility.rules, compatibility.failureEffects);
    this.simulation = new SimulationEngine(this.compat, this.bus);
    this.diagnosticsPanel = new DiagnosticsPanel(document.getElementById("diagnostics-content"));
    this.diagnosticsPanel.clear();

    this.dnd = new DragDropController({ onDrop: (slotKey, payload) => this.#handleDrop(slotKey, payload) });
    this.svgLayer = document.getElementById("wire-layer");
    this.animEngine = new AnimationEngine(this.svgLayer);
    this.celebration = new CelebrationEngine(document.getElementById("celebration-overlay"));

    this.#switchDroneType("Racing");
    this.#bindBuildLevels();
    this.#placeLevelChooser();
    this.#updateLevelProgress();
    this.#renderLearn(lessons.lessons);
    this.#renderMissions(scenarios.missions);
    this.#renderAchievements(achievements.achievements);
    this.#renderGlossary(glossary.terms);
    this.#renderProgress();
    this.#renderDaily(scenarios.missions);

    this.#bindTopbar();
    this.#bindBuildToolbar();
    this.#bindStateEvents();
    this.#bindSettings();
    this.#bindFriendlyClickSounds();

    this.bus.on("nav:changed", ({ target }) => {
      if (target === "build-cinematic") this.#switchDroneType("Cinematic");
      if (target === "build-racing") this.#switchDroneType("Racing");
    });
  }

  #applySettings() {
    const s = this.state.data.settings;
    document.documentElement.setAttribute("data-theme", s.theme);
    document.body.classList.toggle("colorblind-mode", s.colorblind);
    document.body.classList.toggle("reduce-motion", s.reduceMotion);
    document.documentElement.style.setProperty("--font-scale", s.largeFont ? "1.2" : "1");
    document.getElementById("xp-value").textContent = `${this.state.data.xp} XP`;
    document.getElementById("rank-value").textContent = this.state.data.rank;
    const themeSel = document.getElementById("setting-theme");
    if (themeSel) themeSel.value = s.theme;
    const cb = document.getElementById("setting-colorblind"); if (cb) cb.checked = s.colorblind;
    const lf = document.getElementById("setting-largefont"); if (lf) lf.checked = s.largeFont;
    const rm = document.getElementById("setting-reducemotion"); if (rm) rm.checked = s.reduceMotion;
    const soundBtn = document.getElementById("sound-toggle");
    if (soundBtn) {
      const on = s.sound !== false;
      soundBtn.textContent = on ? "🔊" : "🔇";
      soundBtn.title = on ? "Sound: On" : "Sound: Off";
      soundBtn.setAttribute("aria-label", on ? "Turn sound off" : "Turn sound on");
      soundBtn.classList.toggle("muted", !on);
    }
  }

  #initBackground() {
    const canvas = document.getElementById("bg-canvas");
    this.bg = new BackgroundGrid(canvas);
  }

  #switchDroneType(typeName) {
    this.drone = DroneFactory.create(typeName);
    const icon = typeName === "Cinematic" ? "🎥" : "⚡";
    document.getElementById("device-title").textContent = `${icon} New ${typeName} Drone`;
    const vis = document.getElementById("visual-drone-container");
    if (vis) {
      vis.innerHTML = typeName === "Racing" ? racingSVG : cinematicSVG;
      document.getElementById("vis-Frame")?.classList.add("active");
    }
    this.#buildPalette();
    this.#buildSlots();
    this.#updateLevelProgress();
    this.diagnosticsPanel.clear();
    this.animEngine.clearWires();
  }

  // Shows (or hides) a part on the drone picture.
  #showOnPicture(slotKey, on) {
    const layer = document.getElementById(`vis-${slotKey}`);
    if (!layer || slotKey === "Frame" && !on) return;
    if (on) { layer.classList.remove("animate-in"); void layer.offsetWidth; layer.classList.add("active", "animate-in"); }
    else layer.classList.remove("active", "animate-in");
  }

  #bindFriendlyClickSounds() {
    document.addEventListener("pointerdown", () => this.sound.unlock(), { once: true });
    document.addEventListener("click", (event) => {
      const target = event.target.closest("button, .palette-tab, .legend-chip, .home-card, .slot");
      if (!target || target.closest("#celebration-overlay")) return;
      if (target.closest(".palette-item") || target.id === "btn-power" || target.id === "btn-check-level") return;
      this.sound.click();
    });
  }

  #bindBuildLevels() {
    const panel = document.getElementById("build-levels");
    if (!panel) return;
    panel.querySelectorAll(".build-level").forEach((button) => {
      button.addEventListener("click", () => {
        this.buildLevel = Number(button.dataset.level);
        panel.querySelectorAll(".build-level").forEach((item) => item.classList.toggle("active", item === button));
        this.#updateLevelProgress();
        const names = { 1: "Essential Build", 2: "Feature Builder", 3: "Smart Engineer" };
        this.ui.toast(`${names[this.buildLevel]} selected.`, "info", 2200);
      });
    });
  }

  // On phones and tablets the level chooser sits at the top of the build area;
  // on wide screens it stays in the parts panel.
  #placeLevelChooser() {
    const levels = document.getElementById("build-levels");
    const palette = document.getElementById("palette-panel");
    const workspace = document.querySelector("#screen-build .workspace-panel");
    if (!levels || !palette || !workspace) return;
    const narrow = window.matchMedia("(max-width: 1199px), (max-height: 559px)");
    const place = () => {
      if (narrow.matches) workspace.insertBefore(levels, workspace.firstChild);
      else palette.insertBefore(levels, document.getElementById("palette-tabs"));
      levels.classList.toggle("glass", narrow.matches);
    };
    place();
    narrow.addEventListener("change", place);
  }

  #getLevelStatus() {
    const slots = this.drone.slotSchema;
    const installed = this.drone.installed;
    const required = slots.filter((slot) => slot.required);
    const installedRequired = required.filter((slot) => installed[slot.slot]);
    const installedAll = slots.filter((slot) => installed[slot.slot]);
    const missingRequired = required.filter((slot) => !installed[slot.slot]).map((slot) => slot.slot);
    const missingAll = slots.filter((slot) => !installed[slot.slot]).map((slot) => slot.slot);
    const issues = this.buildLevel === 3 && this.compat ? this.compat.evaluate(installed) : [];
    return { slots, required, installedRequired, installedAll, missingRequired, missingAll, issues };
  }

  #updateLevelProgress() {
    this.#refreshGuide();
    const progress = document.getElementById("level-progress");
    if (!progress) return;
    const status = this.#getLevelStatus();
    if (this.buildLevel === 1) {
      progress.textContent = `L1 progress: ${status.installedRequired.length} / ${status.required.length} core parts`;
    } else if (this.buildLevel === 2) {
      progress.textContent = `L2 progress: ${status.installedAll.length} / ${status.slots.length} available parts`;
    } else {
      const coreText = `${status.installedRequired.length} / ${status.required.length} core`;
      progress.textContent = `L3 status: ${coreText} · ${status.issues.length} compatibility issue${status.issues.length === 1 ? "" : "s"}`;
    }
  }

  #showLevelCelebration(level, droneName, scoreLabel) {
    const messages = {
      1: { title: "Basic Drone Built!", text: `You built a flight-ready ${droneName} drone from its essential core parts.`, icon: droneName === "cinematic" ? "🎥" : "⚡" },
      2: { title: "Feature Master!", text: `Amazing! Your ${droneName} drone has every available feature installed.`, icon: "⭐" },
      3: { title: "Smart Engineer!", text: `Perfect match! Your ${droneName} drone parts work together with zero compatibility issues.`, icon: "🏆" }
    };
    const m = messages[level];
    this.sound.celebrate();
    this.celebration.showCustom({ title: m.title, text: m.text, icon: m.icon, scoreLabel, level });
  }

  #labels(keys) { return keys.map((k) => slotInfo(k).label).join(", "); }

  #checkBuildLevel() {
    const status = this.#getLevelStatus();
    const droneName = this.drone.typeName.toLowerCase();
    if (this.buildLevel === 1) {
      if (status.missingRequired.length === 0) {
        this.state.addXP(25);
        this.#showLevelCelebration(1, droneName, `+25 XP · ${status.required.length} core parts`);
      } else {
        this.sound.error();
        this.ui.toast(`L1 needs ${status.missingRequired.length} more core part(s): ${this.#labels(status.missingRequired)}.`, "error", 6000);
      }
      return;
    }
    if (this.buildLevel === 2) {
      if (status.missingAll.length === 0) {
        this.state.addXP(45);
        this.#showLevelCelebration(2, droneName, `+45 XP · ${status.slots.length} features`);
      } else {
        this.ui.toast(`L2 progress: ${status.installedAll.length}/${status.slots.length}. Add: ${this.#labels(status.missingAll)}.`, "info", 6500);
      }
      return;
    }
    if (status.missingRequired.length > 0) {
      this.sound.error();
      this.ui.toast(`L3 first needs core parts: ${this.#labels(status.missingRequired)}.`, "error", 6000);
    } else if (status.issues.length > 0) {
      this.sound.error();
      this.ui.toast(`L3 not compatible yet: ${status.issues[0].message} ${status.issues[0].hint || ""}`, "error", 6500);
    } else {
      this.state.addXP(70);
      this.#showLevelCelebration(3, droneName, "+70 XP · Zero compatibility issues");
    }
  }

  // Left panel = a parts checklist. Every item opens the same part chooser as the slots,
  // so there is only one way to build (no separate versions list to scroll to).
  #buildPalette() {
    const tabs = document.getElementById("palette-tabs");
    const list = document.getElementById("palette-list");
    const heading = document.querySelector("#palette-panel > h2");
    if (heading) heading.textContent = "Parts checklist";
    if (list) { list.innerHTML = ""; list.hidden = true; }
    tabs.className = "palette-tabs parts-checklist";
    const row = (slotDef) => {
      const info = slotInfo(slotDef.slot);
      return `<button type="button" class="check-item" data-slot="${slotDef.slot}">
        <span class="ci-icon" aria-hidden="true">${info.icon}</span>
        <span class="ci-label">${info.label}</span>
        <span class="ci-state"></span></button>`;
    };
    const needed = this.drone.slotSchema.filter((s) => s.required);
    const extras = this.drone.slotSchema.filter((s) => !s.required);
    tabs.innerHTML = `<p class="ci-group">Needed to fly</p>${needed.map(row).join("")}
      ${extras.length ? `<p class="ci-group">Extra features</p>${extras.map(row).join("")}` : ""}`;
    tabs.querySelectorAll(".check-item").forEach((btn) => btn.addEventListener("click", () => this.#openPartPicker(btn.dataset.slot)));
    this.#refreshGuide();
  }

  // Keeps the checklist ticks and the "Next step" bar in sync with the build.
  #refreshGuide() {
    if (!this.drone) return;
    const installed = this.drone.installed;
    document.querySelectorAll("#palette-tabs .check-item").forEach((btn) => {
      const slotDef = this.drone.slotSchema.find((s) => s.slot === btn.dataset.slot);
      const done = !!installed[btn.dataset.slot];
      btn.classList.toggle("done", done);
      btn.querySelector(".ci-state").textContent = done ? "✓" : (slotDef && slotDef.required ? "needed" : "");
    });

    let bar = document.getElementById("next-step");
    const board = document.getElementById("board-area");
    if (!bar && board) {
      bar = document.createElement("div");
      bar.id = "next-step";
      bar.setAttribute("aria-live", "polite");
      board.insertBefore(bar, board.firstChild);
    }
    if (!bar) return;
    const required = this.drone.slotSchema.filter((s) => s.required);
    const extras = this.drone.slotSchema.filter((s) => !s.required);
    const missingReq = required.filter((s) => !installed[s.slot]);
    const missingExtra = extras.filter((s) => !installed[s.slot]);
    const doneReq = required.length - missingReq.length;
    let step, text, action, label, cls = "";
    if (missingReq.length) {
      const next = slotInfo(missingReq[0].slot);
      step = `Step ${doneReq + 1} of ${required.length}`;
      text = `Next: ${next.icon} <strong>${next.label}</strong> <span class="ns-hint">— ${next.hint.toLowerCase()}</span>`;
      label = `Choose ${next.label} →`;
      action = () => this.#openPartPicker(missingReq[0].slot);
    } else if (this.buildLevel === 2 && missingExtra.length) {
      const next = slotInfo(missingExtra[0].slot);
      step = `Level 2 · ${extras.length - missingExtra.length} of ${extras.length} extras`;
      text = `Your drone can fly! Add extras next: ${next.icon} <strong>${next.label}</strong>`;
      label = `Choose ${next.label} →`;
      action = () => this.#openPartPicker(missingExtra[0].slot);
    } else if (this.buildLevel === 3) {
      step = "All needed parts fitted";
      text = "Now test if every part works together.";
      label = "✓ Check Level";
      action = () => document.getElementById("btn-check-level").click();
      cls = "ready";
    } else {
      step = this.buildLevel === 2 ? "Every feature fitted!" : "All needed parts fitted!";
      text = "Your drone is ready. Press Launch and watch it fly.";
      label = "🚀 Launch";
      action = () => document.getElementById("btn-power").click();
      cls = "ready";
    }
    const pct = Math.round((doneReq / Math.max(1, required.length)) * 100);
    bar.className = cls;
    bar.innerHTML = `<div class="ns-text"><span class="ns-step">${step}</span><span class="ns-main">${text}</span>
      <span class="ns-bar" aria-hidden="true"><span style="width:${pct}%"></span></span></div>
      <button type="button" class="btn ns-go">${label}</button>`;
    bar.querySelector(".ns-go").addEventListener("click", action);
  }

  #buildSlots() {
    const container = document.getElementById("slot-container");
    container.innerHTML = "";
    const needed = this.drone.slotSchema.filter((s) => s.required);
    const extras = this.drone.slotSchema.filter((s) => !s.required);
    const section = (title, note, defs) => {
      const head = document.createElement("div");
      head.className = "slot-section-title";
      head.innerHTML = `<strong>${title}</strong><span>${note}</span>`;
      container.appendChild(head);
      defs.forEach((slotDef) => {
        const slotEl = this.ui.renderSlot(slotDef);
        slotEl.addEventListener("click", (event) => {
          if (event.target.closest(".slot-remove")) {
            event.stopImmediatePropagation();
            this.#removePart(slotDef.slot);
            return;
          }
          if (!this.dnd.draggedPayload) this.#openPartPicker(slotDef.slot);
        });
        slotEl.addEventListener("keydown", (event) => {
          if ((event.key === "Enter" || event.key === " ") && event.target === slotEl) { event.preventDefault(); slotEl.click(); }
        });
        this.dnd.makeDropTarget(slotEl, slotDef.slot);
        container.appendChild(slotEl);
      });
    };
    section(`Needed to fly (${needed.length})`, "Fill all of these, then press Launch", needed);
    if (extras.length) section(`Extra features (${extras.length})`, "Optional — add them for Level 2", extras);
  }

  // Tap an empty or filled slot → choose from the parts that fit it.
  // Options are sorted cheapest first, each with one big headline fact,
  // simple 5-dot meters (price, weight) and a "Good first choice" tag.
  #openPartPicker(slotKey) {
    const info = slotInfo(slotKey);
    const options = this.components.filter((c) => c.type === slotKey).slice().sort((a, b) => (a.cost - b.cost) || (a.weight - b.weight));
    if (!options.length) return;
    const current = this.drone.installed[slotKey];
    const n = options.length;
    const range = (key) => { const v = options.map((o) => o[key] || 0); return [Math.min(...v), Math.max(...v)]; };
    const [cMin, cMax] = range("cost"), [wMin, wMax] = range("weight");
    const dots = (v, min, max) => (max === min ? 2 : 1 + Math.round((4 * (v - min)) / (max - min)));
    const meter = (cls, label, value, filled) => `
      <span class="pm-row ${cls}"><span class="pm-label">${label}</span>
        <span class="pm-dots" aria-hidden="true">${"<i class=on></i>".repeat(filled)}${"<i></i>".repeat(5 - filled)}</span>
        <span class="pm-val">${value}</span></span>`;
    const tier = (i) => (n < 3 ? (i === 0 ? "starter" : "pro") : i < n / 3 ? "starter" : i < (2 * n) / 3 ? "balanced" : "pro");
    const tierText = { starter: "🟢 Starter", balanced: "🟡 Balanced", pro: "🔴 Powerful" };
    const pick = n >= 3 ? Math.floor((n - 1) / 2) : 0;
    this.ui.openModal(`
      <button class="btn modal-close-btn" id="picker-close" aria-label="Close">✕</button>
      <div class="picker-head">
        <span class="picker-icon" aria-hidden="true">${info.icon}</span>
        <div><h3 class="picker-title">${n > 1 ? "Choose" : "Fit"} ${info.label}</h3>
        <p class="picker-hint">${info.hint}.</p></div>
      </div>
      <p class="picker-tip">💡 ${PICK_TIPS[slotKey] || (n > 1 ? "Lighter parts let the drone fly longer. Cheaper parts save your budget." : "There is one part for this slot — tap it to fit it.")}</p>
      <div class="picker-list">
        ${options.map((c, i) => {
          const fitted = current && current.id === c.id;
          const t = tier(i);
          const headline = headlineFor(c);
          return `
          <button class="picker-option tier-${t} ${fitted ? "current" : ""}" data-id="${c.id}">
            <span class="po-top">
              ${n > 1 ? `<span class="po-tier">${tierText[t]}</span>` : ""}
              ${i === pick && n > 1 && !fitted ? `<span class="po-reco">⭐ Good first choice</span>` : ""}
              ${fitted ? `<span class="po-fitted">✓ Fitted now</span>` : ""}
            </span>
            ${headline ? `<span class="po-headline">${headline}</span>` : ""}
            <span class="po-name">${c.name}</span>
            ${c.desc ? `<span class="po-desc">${c.desc}</span>` : ""}
            <span class="po-meters">
              ${meter("pm-price", "Price", `₹${c.cost}`, dots(c.cost, cMin, cMax))}
              ${meter("pm-heat", "Weight", `${c.weight} g`, dots(c.weight, wMin, wMax))}
            </span>
          </button>`;
        }).join("")}
      </div>`);
    this.ui.modalBox.classList.add("picker-modal");
    this.ui.modalBox.scrollTop = 0;
    document.getElementById("picker-close").addEventListener("click", () => this.ui.closeModal());
    this.ui.modalBox.querySelectorAll(".picker-option").forEach((btn) => {
      btn.addEventListener("click", () => {
        const comp = options.find((c) => c.id === btn.dataset.id);
        this.ui.closeModal();
        if (comp) this.#handleDrop(slotKey, comp);
      });
    });
  }

  #removePart(slotKey) {
    if (!this.drone.installed[slotKey]) return;
    delete this.drone.installed[slotKey];
    const slotEl = document.querySelector(`.slot[data-slot="${slotKey}"]`);
    if (slotEl) this.ui.emptySlot(slotEl);
    this.#showOnPicture(slotKey, false);
    this.ui.toast(`${slotInfo(slotKey).label} removed.`, "info", 2200);
    this.#drawAllWires();
    this.#updateLevelProgress();
  }

  #handleDrop(slotKey, component) {
    if (component.type !== slotKey) {
      this.sound.error();
      this.ui.toast(`${component.name} is a ${slotInfo(component.type).label} part — it goes in the ${slotInfo(component.type).label} slot.`, "error", 4200);
      return;
    }
    this.drone.install(slotKey, component);
    const slotEl = document.querySelector(`.slot[data-slot="${slotKey}"]`);
    this.ui.fillSlot(slotEl, component);
    document.querySelectorAll(".slot.target").forEach((el) => el.classList.remove("target"));
    const left = this.drone.slotSchema.filter((s) => s.required && !this.drone.installed[s.slot]).length;
    this.ui.toast(left ? `${component.name} fitted ✓ — ${left} more needed part${left === 1 ? "" : "s"} to fly.` : `${component.name} fitted ✓ — all needed parts are in. Press Launch!`, "success", 2600);
    this.sound.place();
    this.#showOnPicture(slotKey, true);
    this.animEngine.spawnParticles(slotEl, 12, "--accent-5");
    this.#drawAllWires();
    this.#updateLevelProgress();
  }

  #drawAllWires() {
    this.animEngine.clearWires();
    const anchorType = "FC";
    const anchorSlot = document.querySelector(`.slot[data-slot="${anchorType}"]`);
    if (!anchorSlot || !anchorSlot.classList.contains("filled")) return;
    document.querySelectorAll(".slot.filled").forEach((slotEl) => {
      if (slotEl !== anchorSlot) this.animEngine.drawWire(anchorSlot, slotEl);
    });
  }

  #bindTopbar() {
    document.getElementById("sound-toggle").addEventListener("click", async () => {
      const next = this.state.data.settings.sound === false;
      this.state.data.settings.sound = next;
      this.sound.enabled = next;
      this.state.persist();
      this.#applySettings();
      if (next) { await this.sound.unlock(); this.sound.celebrate(); this.ui.toast("Sound is on!", "success"); }
      else this.ui.toast("Sound is off.", "info");
    });
    document.getElementById("theme-toggle").addEventListener("click", () => {
      const s = this.state.data.settings;
      s.theme = s.theme === "dark" ? "light" : "dark";
      this.state.persist();
      this.#applySettings();
    });
    document.getElementById("a11y-toggle").addEventListener("click", () => this.ui.navigate("settings"));
    document.querySelectorAll(".nav-link, [data-nav]").forEach((el) => {
      el.addEventListener("click", () => this.ui.navigate(el.dataset.target || el.dataset.nav));
    });
    document.querySelectorAll(".home-card").forEach((el) => {
      el.addEventListener("click", () => this.ui.navigate(el.dataset.target));
    });
  }

  #bindBuildToolbar() {
    document.getElementById("btn-check-level").addEventListener("click", () => { this.sound.click(); this.#checkBuildLevel(); });
    document.getElementById("btn-reset").addEventListener("click", () => {
      this.#switchDroneType(this.drone.typeName);
      this.ui.toast("Build cleared. Start again from Step 1.", "info", 2200);
    });
    document.getElementById("btn-power").addEventListener("click", async () => {
      await this.sound.unlock();
      if (!this.drone.isComplete()) {
        const missing = this.drone.slotSchema.filter((s) => s.required && !this.drone.installed[s.slot]).map((s) => s.slot);
        this.sound.error();
        this.ui.toast(`Can't fly yet. Still needed: ${this.#labels(missing)}.`, "error", 5000);
        document.querySelectorAll(".slot.missing").forEach((el) => el.classList.remove("missing"));
        missing.forEach((m) => document.querySelector(`.slot[data-slot="${m}"]`)?.classList.add("missing"));
        document.querySelector(".slot.missing")?.scrollIntoView({ behavior: "smooth", block: "center" });
        setTimeout(() => document.querySelectorAll(".slot.missing").forEach((el) => el.classList.remove("missing")), 4000);
        return;
      }
      this.ui.toast("Launching drone...", "info");
      this.sound.arming();
      document.getElementById("board-area").classList.add("booting");
      const result = this.buildLevel === 3 ? await this.simulation.runLaunchSequence(this.drone) : { success: true, issues: [] };
      document.getElementById("board-area").classList.remove("booting");

      const issues = this.buildLevel === 3 ? this.compat.evaluate(this.drone.installed) : [];
      this.diagnosticsPanel.render(this.drone.installed, issues);

      if (result.success) {
        const scoreResult = ScoringEngine.score(this.drone.installed, issues);
        const totalCost = Object.values(this.drone.installed).reduce((s, c) => s + (c.cost || 0), 0);
        this.ui.toast(`Flight successful! Score: ${scoreResult.total}`, "success", 4000);
        // The shared "Well done" card waits until the child closes the flight report (they used to stack).
        let ended = false;
        const endSession = () => {
          if (ended) return; ended = true;
          try { if (window.BhavaSession && typeof BhavaSession.end === "function") BhavaSession.end(scoreResult.total); } catch (e) {}
        };
        this.state.recordDeviceBuilt(); this.state.addXP(80);
        this.state.unlockAchievement("first_launch");
        if (issues.length === 0) this.state.unlockAchievement("stable_flyer");
        this.#renderProgress();
        this.sound.takeoff();
        this.celebration.showLaunch(this.drone.typeName, scoreResult.total, () => {
          const matchHTML = this.deviceMatch.buildReportHTML(this.drone.installed, totalCost);
          this.ui.openModal(`
          <button class="btn modal-close-btn" id="modal-close-x">✕</button>
          <div class="score-summary">
            <span class="badge">Score: ${scoreResult.total} (${scoreResult.grade})</span>
            <span class="badge">Cost: ₹${totalCost}</span>
          </div>
          ${matchHTML}
          <button class="btn btn-primary report-done" id="report-done">Done ✓</button>
        `);
          document.getElementById("modal-close-x").addEventListener("click", () => { this.ui.closeModal(); endSession(); });
          document.getElementById("report-done").addEventListener("click", () => { this.ui.closeModal(); endSession(); });
          const overlay = document.getElementById("modal-overlay");
          const onOverlay = (e) => { if (e.target === overlay) { overlay.removeEventListener("click", onOverlay); endSession(); } };
          overlay.addEventListener("click", onOverlay);
        });
      } else {
        this.sound.error();
        this.ui.toast(`Failure: ${result.issue.message}`, "error", 5500);
        this.state.addXP(15);
      }
    });
    document.getElementById("btn-explode").addEventListener("click", () => {
      document.getElementById("slot-container").classList.toggle("exploded");
    });
  }

  #bindStateEvents() {
    this.bus.on("state:changed", (data) => {
      document.getElementById("xp-value").textContent = `${data.xp} XP`;
      document.getElementById("rank-value").textContent = data.rank;
      this.#renderProgress();
    });
  }

  #bindSettings() {
    ["theme","colorblind","largefont","reducemotion"].forEach(k => {
      const el = document.getElementById(`setting-${k}`);
      if (el) el.addEventListener("change", () => {
        this.state.data.settings[k==="largefont"?"largeFont":k==="reducemotion"?"reduceMotion":k] = el.type === "checkbox" ? el.checked : el.value;
        this.state.persist(); this.#applySettings();
      });
    });
  }

  #renderLearn(lessons) { document.getElementById("learn-grid").innerHTML = lessons.map(l => `<div class="lesson-card"><h3>${l.title}</h3><p>${l.body}</p></div>`).join(""); }
  #renderMissions(missions) { document.getElementById("missions-grid").innerHTML = missions.map(m => `<div class="mission-card"><h3>${m.title}</h3><p>${m.description}</p><span class="badge">Budget: ₹${m.budget}</span></div>`).join(""); }
  #renderAchievements(list) {
    const unlocked = this.state.data.achievementsUnlocked;
    document.getElementById("achievements-grid").innerHTML = list.map(a => `<div class="achievement-card ${unlocked.includes(a.id) ? "unlocked" : "locked"}"><span class="achievement-icon">${a.icon}</span><strong>${a.name}</strong><p>${a.description}</p></div>`).join("");
  }
  #renderGlossary(terms) { document.getElementById("glossary-grid").innerHTML = terms.map(t => `<div class="glossary-card"><strong>${t.term}</strong><p>${t.definition}</p></div>`).join(""); }
  #renderProgress() {
    const d = this.state.data;
    document.getElementById("progress-grid").innerHTML = `<div class="progress-card"><h3>Flights</h3><p>${d.devicesBuilt}</p></div><div class="progress-card"><h3>Achievements</h3><p>${d.achievementsUnlocked.length}</p></div><div class="progress-card"><h3>Rank</h3><p>${d.rank}</p></div>`;
  }
  #renderDaily(missions) {
    const pick = missions[new Date().getDate() % missions.length];
    document.getElementById("daily-grid").innerHTML = `<div class="daily-card"><h3>Today's Mission</h3><p>${pick.title} — ${pick.description}</p><span class="badge">${new Date().toDateString()}</span></div>`;
  }
}
const app = new App();
app.init();
