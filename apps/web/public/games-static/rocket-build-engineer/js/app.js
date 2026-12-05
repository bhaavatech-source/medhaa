
import { EventBus, DataStore, GameState, RocketFactory } from "./engine.js";
import { UIManager, slotInfo } from "./ui.js";
import { DragDropController } from "./dragdrop.js";
import { CompatibilityEngine, SimulationEngine } from "./simulation.js";
import { DiagnosticsPanel } from "./diagnostics.js";
import { ScoringEngine } from "./scoring.js";
import { AnimationEngine, BackgroundStars, SoundEngine, CelebrationEngine } from "./animation.js";
import { DeviceMatchEngine } from "./devicematch.js";
import { AnatomyExplorer } from "./anatomy.js";

// One sentence on how to choose, per part type (shown in the part chooser). 5 Dec 2026.
const PICK_TIPS = {
  Motor: "More push (thrust) = a higher flight. A strong motor on a light rocket goes highest.",
  NoseCone: "Lower air drag = the rocket slips through the air and climbs higher.",
  BodyTube: "A stronger tube survives a big motor, but it is heavier.",
  FinSet: "More stability = the rocket flies straight instead of wobbling.",
  Battery: "The flight computer needs enough volts — check the number it asks for.",
  Avionics: "The Dual-Deploy computer needs a 6 V or stronger battery.",
  Recovery: "Choose a parachute that can carry your whole rocket's weight.",
  Igniter: "A dual igniter is a backup in case one fails.",
  GuidanceSystem: "Guidance needs the Dual-Deploy flight computer to work.",
};

// The one fact a child can compare at a glance, in big text.
function headlineFor(c) {
  switch (c.type) {
    case "Motor": case "Stage1Engine": case "Stage2Engine": return `${c.thrust} N push`;
    case "NoseCone": return c.drag <= 1 ? "Very low air drag" : `Air drag ${c.drag}`;
    case "BodyTube": return `Strength ${c.strength}`;
    case "FinSet": return `Stability ${c.stability}`;
    case "Battery": return `${c.voltage} V`;
    case "Avionics": return `Needs a ${c.minVoltage} V+ battery`;
    case "Recovery": return `Carries up to ${c.maxWeight} kg`;
    case "GuidanceSystem": return "Needs the Dual-Deploy computer";
    default: return "";
  }
}

class App {
  constructor() {
    this.bus = new EventBus();
    this.dataStore = new DataStore();
    this.state = new GameState(this.bus);
    this.ui = new UIManager(this.bus);
    this.rocket = RocketFactory.create("Sounding");
    this.activePaletteType = "NoseCone";
    this.buildLevel = 1;
    this.sound = new SoundEngine();
    this.sound.enabled = this.state.data.settings.sound !== false;
  }

  async init() {
    this.#applySettings();
    this.#initBackground();

    const [components, compatibility, lessons, scenarios, achievements, glossary, rocketProfiles, anatomy] = await Promise.all([
      this.dataStore.load("components", "data/components.json"),
      this.dataStore.load("compatibility", "data/compatibility.json"),
      this.dataStore.load("lessons", "data/lessons.json"),
      this.dataStore.load("scenarios", "data/scenarios.json"),
      this.dataStore.load("achievements", "data/achievements.json"),
      this.dataStore.load("glossary", "data/glossary.json"),
      this.dataStore.load("deviceProfiles", "data/device_profiles.json"),
      this.dataStore.load("anatomy", "data/anatomy.json")
    ]);
    this.rocketMatch = new DeviceMatchEngine(rocketProfiles.profiles);
    this.anatomyExplorer = new AnatomyExplorer(document.getElementById("anatomy-container"), anatomy);
    this.anatomyExplorer.render("Sounding");

    this.components = components.components;
    this.compat = new CompatibilityEngine(compatibility.rules, compatibility.failureEffects);
    this.simulation = new SimulationEngine(this.compat, this.bus);
    this.diagnosticsPanel = new DiagnosticsPanel(document.getElementById("diagnostics-content"));
    this.diagnosticsPanel.clear();

    this.dnd = new DragDropController({ onDrop: (slotKey, payload) => this.#handleDrop(slotKey, payload) });
    this.svgLayer = document.getElementById("wire-layer");
    this.animEngine = new AnimationEngine(this.svgLayer);
    this.celebration = new CelebrationEngine(document.getElementById("celebration-overlay"));

    this.#buildPalette();
    this.#buildSlots();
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
      if (target === "build-orbital") this.#switchRocketType("Orbital");
      if (target === "build-sounding") this.#switchRocketType("Sounding");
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
    this.bg = new BackgroundStars(canvas);
  }

  #switchRocketType(typeName) {
    this.rocket = RocketFactory.create(typeName);
    const icon = typeName === "Orbital" ? "🛰️" : "🚀";
    document.getElementById("device-title").textContent = `${icon} New ${typeName} Rocket`;
    document.getElementById("board-area").classList.toggle("orbital-mode", typeName === "Orbital");
    this.#buildPalette();
    this.#buildSlots();
    this.#updateLevelProgress();
    this.diagnosticsPanel.clear();
    this.animEngine.clearWires();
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
    const slots = this.rocket.slotSchema;
    const installed = this.rocket.installed;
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

  #showLevelCelebration(level, rocketName, scoreLabel) {
    const messages = {
      1: { title: "Basic Rocket Built!", text: `You built a launch-ready ${rocketName} rocket from its essential core parts.`, icon: rocketName === "orbital" ? "🛰️" : "🚀" },
      2: { title: "Feature Master!", text: `Amazing! Your ${rocketName} rocket has every available feature installed.`, icon: "⭐" },
      3: { title: "Smart Engineer!", text: `Perfect match! Your ${rocketName} rocket parts work together with zero compatibility issues.`, icon: "🏆" }
    };
    const m = messages[level];
    this.sound.celebrate();
    this.celebration.showCustom({ title: m.title, text: m.text, icon: m.icon, scoreLabel, level });
  }

  // Small picture-list of every part the child fitted (shown in the celebration).
  #builtPartsHTML(title) {
    const chips = this.rocket.slotSchema.filter((d) => this.rocket.installed[d.slot]).map((d) => {
      const info = slotInfo(d.slot);
      return `<span class="bp-chip" title="${this.rocket.installed[d.slot].name}"><span aria-hidden="true">${info.icon}</span> ${info.label}</span>`;
    }).join("");
    return `<div class="built-parts"><p class="bp-title">${title}</p><div class="bp-list">${chips}</div></div>`;
  }

  #labels(keys) { return keys.map((k) => slotInfo(k).label).join(", "); }

  #checkBuildLevel() {
    const status = this.#getLevelStatus();
    const rocketName = this.rocket.typeName.toLowerCase();
    if (this.buildLevel === 1) {
      if (status.missingRequired.length === 0) {
        this.state.addXP(25);
        this.#showLevelCelebration(1, rocketName, `+25 XP · ${status.required.length} core parts`);
      } else {
        this.sound.error();
        this.ui.toast(`L1 needs ${status.missingRequired.length} more core part(s): ${this.#labels(status.missingRequired)}.`, "error", 6000);
      }
      return;
    }
    if (this.buildLevel === 2) {
      if (status.missingAll.length === 0) {
        this.state.addXP(45);
        this.#showLevelCelebration(2, rocketName, `+45 XP · ${status.slots.length} features`);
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
      this.#showLevelCelebration(3, rocketName, "+70 XP · Zero compatibility issues");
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
    const needed = this.rocket.slotSchema.filter((s) => s.required);
    const extras = this.rocket.slotSchema.filter((s) => !s.required);
    tabs.innerHTML = `<p class="ci-group">Needed to launch</p>${needed.map(row).join("")}
      ${extras.length ? `<p class="ci-group">Extra features</p>${extras.map(row).join("")}` : ""}`;
    tabs.querySelectorAll(".check-item").forEach((btn) => btn.addEventListener("click", () => this.#openPartPicker(btn.dataset.slot)));
    this.#refreshGuide();
  }

  // Keeps the checklist ticks and the "Next step" bar in sync with the build.
  #refreshGuide() {
    if (!this.rocket) return;
    const installed = this.rocket.installed;
    document.querySelectorAll("#palette-tabs .check-item").forEach((btn) => {
      const slotDef = this.rocket.slotSchema.find((s) => s.slot === btn.dataset.slot);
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
      board.insertBefore(bar, document.getElementById("slot-container"));
    }
    if (!bar) return;
    const required = this.rocket.slotSchema.filter((s) => s.required);
    const extras = this.rocket.slotSchema.filter((s) => !s.required);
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
      text = `Your rocket can launch! Add extras next: ${next.icon} <strong>${next.label}</strong>`;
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
      text = "Your rocket is ready. Press Launch and watch it fly.";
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
    const needed = this.rocket.slotSchema.filter((s) => s.required);
    const extras = this.rocket.slotSchema.filter((s) => !s.required);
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
    section(`Needed to launch (${needed.length})`, "Fill all of these, then press Launch", needed);
    if (extras.length) section(`Extra features (${extras.length})`, "Optional — add them for Level 2", extras);
  }

  // Tap an empty or filled slot → choose from the parts that fit it.
  // Options are sorted cheapest first, each with one big headline fact,
  // simple 5-dot meters (price, weight) and a "Good first choice" tag.
  #openPartPicker(slotKey) {
    const info = slotInfo(slotKey);
    const options = this.components.filter((c) => c.type === slotKey).slice().sort((a, b) => (a.cost - b.cost) || (a.weight - b.weight));
    if (!options.length) return;
    const current = this.rocket.installed[slotKey];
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
      <p class="picker-tip">💡 ${PICK_TIPS[slotKey] || (n > 1 ? "Lighter parts help the rocket fly higher. Cheaper parts save your budget." : "There is one part for this slot — tap it to fit it.")}</p>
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
              ${meter("pm-heat", "Weight", `${c.weight} kg`, dots(c.weight, wMin, wMax))}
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
    if (!this.rocket.installed[slotKey]) return;
    delete this.rocket.installed[slotKey];
    const slotEl = document.querySelector(`.slot[data-slot="${slotKey}"]`);
    if (slotEl) this.ui.emptySlot(slotEl);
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
    this.rocket.install(slotKey, component);
    const slotEl = document.querySelector(`.slot[data-slot="${slotKey}"]`);
    this.ui.fillSlot(slotEl, component);
    document.querySelectorAll(".slot.target").forEach((el) => el.classList.remove("target"));
    const left = this.rocket.slotSchema.filter((s) => s.required && !this.rocket.installed[s.slot]).length;
    this.ui.toast(left ? `${component.name} fitted ✓ — ${left} more needed part${left === 1 ? "" : "s"} to launch.` : `${component.name} fitted ✓ — all needed parts are in. Press Launch!`, "success", 2600);
    this.sound.place();
    this.animEngine.spawnParticles(slotEl, 12, "--accent-5");
    this.#drawAllWires();
    this.#updateLevelProgress();
  }

  #drawAllWires() {
    this.animEngine.clearWires();
    const anchorType = this.rocket.typeName === "Orbital" ? "Stage1Engine" : "Motor";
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
    document.getElementById("btn-back-home").addEventListener("click", () => this.ui.navigate("home"));
    document.getElementById("btn-check-level").addEventListener("click", () => { this.sound.click(); this.#checkBuildLevel(); });
    document.getElementById("btn-reset").addEventListener("click", () => {
      this.rocket.reset();
      this.#buildSlots();
      this.#updateLevelProgress();
      this.diagnosticsPanel.clear();
      this.animEngine.clearWires();
      this.ui.toast("Build cleared. Start again from Step 1.", "info", 2200);
    });
    document.getElementById("btn-power").addEventListener("click", async () => {
      await this.sound.unlock();
      if (!this.rocket.isComplete()) {
        const missing = this.rocket.slotSchema.filter((s) => s.required && !this.rocket.installed[s.slot]).map((s) => s.slot);
        this.sound.error();
        this.ui.toast(`Can't launch yet. Still needed: ${this.#labels(missing)}.`, "error", 5000);
        document.querySelectorAll(".slot.missing").forEach((el) => el.classList.remove("missing"));
        missing.forEach((m) => document.querySelector(`.slot[data-slot="${m}"]`)?.classList.add("missing"));
        document.querySelector(".slot.missing")?.scrollIntoView({ behavior: "smooth", block: "center" });
        setTimeout(() => document.querySelectorAll(".slot.missing").forEach((el) => el.classList.remove("missing")), 4000);
        return;
      }
      this.ui.toast("Starting countdown...", "info");
      this.sound.countdown();
      document.getElementById("board-area").classList.add("booting");
      const result = this.buildLevel === 3
        ? await this.simulation.runLaunchSequence(this.rocket)
        : { success: true, issues: [] };
      document.getElementById("board-area").classList.remove("booting");

      const issues = this.buildLevel === 3 ? this.compat.evaluate(this.rocket.installed) : [];
      this.diagnosticsPanel.render(this.rocket.installed, issues);

      if (result.success) {
        const scoreResult = ScoringEngine.score(this.rocket.installed, issues);
        const totalCost = Object.values(this.rocket.installed).reduce((s, c) => s + (c.cost || 0), 0);
        this.ui.toast(`Launch successful! Engineering Score: ${scoreResult.total} (${scoreResult.grade})`, "success", 4000);
        // The shared "Well done" card waits until the child closes the launch report (they used to stack).
        let ended = false;
        const endSession = () => {
          if (ended) return; ended = true;
          try { if (window.BhavaSession && typeof BhavaSession.end === "function") BhavaSession.end(scoreResult.total); } catch (e) {}
        };
        this.state.recordDeviceBuilt();
        this.state.addXP(80);
        this.state.unlockAchievement("first_launch");
        if (issues.length === 0) this.state.unlockAchievement("stable_flyer");
        this.#renderProgress();
        this.sound.ignition();
        setTimeout(() => this.sound.liftoff(), 400);
        // 1) Celebration with the finished rocket  2) the report  3) the "Well done" card.
        const showReport = () => {
          const matchHTML = this.rocketMatch.buildReportHTML(this.rocket.installed, totalCost);
          this.ui.openModal(`
          <button class="btn modal-close-btn" id="modal-close-x">✕</button>
          <div class="score-summary">
            <span class="badge">Engineering Score: ${scoreResult.total} (${scoreResult.grade})</span>
            <span class="badge">Total Cost: ₹${totalCost}</span>
          </div>
          ${matchHTML}
          <button class="btn btn-primary report-done" id="report-done">Done ✓</button>
        `);
          document.getElementById("modal-close-x").addEventListener("click", () => { this.ui.closeModal(); endSession(); });
          document.getElementById("report-done").addEventListener("click", () => { this.ui.closeModal(); endSession(); });
          const overlay = document.getElementById("modal-overlay");
          const onOverlay = (e) => { if (e.target === overlay) { overlay.removeEventListener("click", onOverlay); endSession(); } };
          overlay.addEventListener("click", onOverlay);
        };
        this.celebration.showLaunch(this.rocket.typeName, scoreResult.total, showReport, this.#builtPartsHTML("Your rocket is built from"));
      } else {
        this.sound.error();
        this.ui.toast(`Failure detected: ${result.issue.message}`, "error", 5500);
        this.state.addXP(15);
      }
    });
    document.getElementById("btn-explode").addEventListener("click", () => {
      document.getElementById("slot-container").classList.toggle("exploded");
      this.ui.toast("Explode view toggled — inspect each component's position.", "info");
    });
    document.getElementById("btn-mission").addEventListener("click", () => this.ui.navigate("challenges"));
  }

  #bindStateEvents() {
    this.bus.on("state:changed", (data) => {
      document.getElementById("xp-value").textContent = `${data.xp} XP`;
      document.getElementById("rank-value").textContent = data.rank;
      this.#renderProgress();
    });
  }

  #bindSettings() {
    const themeSel = document.getElementById("setting-theme");
    if (themeSel) themeSel.addEventListener("change", () => {
      this.state.data.settings.theme = themeSel.value; this.state.persist(); this.#applySettings();
    });
    const cb = document.getElementById("setting-colorblind");
    if (cb) cb.addEventListener("change", () => { this.state.data.settings.colorblind = cb.checked; this.state.persist(); this.#applySettings(); });
    const lf = document.getElementById("setting-largefont");
    if (lf) lf.addEventListener("change", () => { this.state.data.settings.largeFont = lf.checked; this.state.persist(); this.#applySettings(); });
    const rm = document.getElementById("setting-reducemotion");
    if (rm) rm.addEventListener("change", () => { this.state.data.settings.reduceMotion = rm.checked; this.state.persist(); this.#applySettings(); });
  }

  #renderLearn(lessons) {
    const grid = document.getElementById("learn-grid");
    if (!grid) return;
    grid.innerHTML = lessons.map((l) => `
      <div class="lesson-card">
        <h3>${l.title}</h3>
        <p>${l.body}</p>
      </div>`).join("");
  }

  #renderMissions(missions) {
    const grid = document.getElementById("missions-grid");
    if (!grid) return;
    grid.innerHTML = missions.map((m) => `
      <div class="mission-card">
        <h3>${m.title}</h3>
        <p>${m.description}</p>
        <span class="badge">Budget: ₹${m.budget}</span>
      </div>`).join("");
  }

  #renderAchievements(list) {
    const grid = document.getElementById("achievements-grid");
    if (!grid) return;
    const unlocked = this.state.data.achievementsUnlocked;
    grid.innerHTML = list.map((a) => `
      <div class="achievement-card ${unlocked.includes(a.id) ? "unlocked" : "locked"}">
        <span class="achievement-icon">${a.icon}</span>
        <strong>${a.name}</strong>
        <p>${a.description}</p>
      </div>`).join("");
  }

  #renderGlossary(terms) {
    const grid = document.getElementById("glossary-grid");
    if (!grid) return;
    grid.innerHTML = terms.map((t) => `
      <div class="glossary-card">
        <strong>${t.term}</strong>
        <p>${t.definition}</p>
      </div>`).join("");
  }

  #renderProgress() {
    const grid = document.getElementById("progress-grid");
    if (!grid) return;
    const d = this.state.data;
    grid.innerHTML = `
      <div class="progress-card"><h3>Rockets Launched</h3><p>${d.devicesBuilt}</p></div>
      <div class="progress-card"><h3>Lessons Completed</h3><p>${d.lessonsCompleted.length}</p></div>
      <div class="progress-card"><h3>Achievements</h3><p>${d.achievementsUnlocked.length}</p></div>
      <div class="progress-card"><h3>Engineer Rank</h3><p>${d.rank}</p></div>
      <div class="progress-card"><h3>Total XP</h3><p>${d.xp}</p></div>`;
  }

  #renderDaily(missions) {
    const grid = document.getElementById("daily-grid");
    if (!grid) return;
    const today = new Date().toDateString();
    const pick = missions[new Date().getDate() % missions.length];
    grid.innerHTML = `
      <div class="daily-card">
        <h3>Today's Mission</h3>
        <p>${pick.title} — ${pick.description}</p>
        <span class="badge">${today}</span>
      </div>`;
  }
}

const app = new App();
app.init();
