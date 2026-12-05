
import { EventBus, DataStore, GameState, DeviceFactory } from "./engine.js";
import { UIManager, slotInfo } from "./ui.js";
import { DragDropController } from "./dragdrop.js";
import { CompatibilityEngine, SimulationEngine } from "./simulation.js";
import { DiagnosticsPanel } from "./diagnostics.js";
import { ScoringEngine } from "./scoring.js";
import { AnimationEngine, BackgroundMotherboard, SoundEngine, CelebrationEngine } from "./animation.js";
import { DeviceMatchEngine } from "./devicematch.js";
import { AnatomyExplorer } from "./anatomy.js";

// One sentence on how to choose, per part type (shown in the part chooser).
const PICK_TIPS = {
  CPU: "More cores and more GHz = apps open faster. Faster chips use more battery and get hotter.",
  RAM: "More GB = more apps can stay open at once. 4–6 GB is plenty for a first phone.",
  Storage: "More GB = room for more photos, videos and games.",
  Battery: "More mAh = the phone lasts longer before charging.",
  Display: "More Hz = smoother scrolling. Brighter, sharper screens use more battery.",
  Camera: "More MP = sharper photos. An AI chip helps with night photos.",
  FrontCamera: "More MP = clearer selfies and video calls.",
  ChargingIC: "More W = the battery charges faster.",
  Cooling: "A bigger cooling number keeps the device from overheating.",
  Motherboard: "The motherboard decides which other parts can fit. Start simple.",
  OS: "Check how much memory (RAM) the system needs.",
  GPU: "More graphics memory = smoother games and videos.",
};

// The one fact a child can compare at a glance, in big text.
function headlineFor(c) {
  switch (c.type) {
    case "CPU": return `${c.cores} cores · ${c.clock} GHz`;
    case "RAM": return `${c.size} GB`;
    case "Storage": return `${c.size} GB`;
    case "Battery": return `${c.capacity} mAh`;
    case "Display": return `${c.refresh} Hz · ${c.resolution}`;
    case "Camera": case "FrontCamera": return `${c.mp} MP${c.aiChip ? " · AI" : ""}`;
    case "ChargingIC": return `${c.wattage} W charging`;
    case "Cooling": return `Cools ${c.capacity}`;
    case "GPU": return c.vram ? `${c.vram} GB graphics` : "Built-in";
    case "OS": return `Needs ${c.minRam} GB RAM`;
    case "Keyboard": return c.backlit ? "Backlit keys" : "Standard keys";
    default: return "";
  }
}

class App {
  constructor() {
    this.bus = new EventBus();
    this.dataStore = new DataStore();
    this.state = new GameState(this.bus);
    this.ui = new UIManager(this.bus);
    this.device = DeviceFactory.create("Mobile");
    this.activePaletteType = "Motherboard";
    this.buildLevel = 1;
    this.sound = new SoundEngine();
    this.sound.enabled = this.state.data.settings.sound !== false;
  }

  async init() {
    this.#applySettings();
    this.#initBackground();

    const [components, compatibility, lessons, scenarios, achievements, glossary, deviceProfiles, anatomy] = await Promise.all([
      this.dataStore.load("components", "data/components.json"),
      this.dataStore.load("compatibility", "data/compatibility.json"),
      this.dataStore.load("lessons", "data/lessons.json"),
      this.dataStore.load("scenarios", "data/scenarios.json"),
      this.dataStore.load("achievements", "data/achievements.json"),
      this.dataStore.load("glossary", "data/glossary.json"),
      this.dataStore.load("deviceProfiles", "data/device_profiles.json"),
      this.dataStore.load("anatomy", "data/anatomy.json")
    ]);
    this.deviceMatch = new DeviceMatchEngine(deviceProfiles.profiles);
    this.anatomyExplorer = new AnatomyExplorer(document.getElementById("anatomy-container"), anatomy);
    this.anatomyExplorer.render("Mobile");

    this.components = components.components;
    this.compat = new CompatibilityEngine(compatibility.rules, compatibility.failureEffects);
    this.simulation = new SimulationEngine(this.compat, this.bus);
    this.diagnosticsPanel = new DiagnosticsPanel(document.getElementById("diagnostics-content"));
    this.diagnosticsPanel.clear();

    this.dnd = new DragDropController({
      onDrop: (slotKey, payload) => this.#handleDrop(slotKey, payload),
      // Picking a part from the list lights up the slot it belongs in.
      onDragStart: (payload) => this.#pointToSlot(payload)
    });
    this.svgLayer = document.getElementById("wire-layer");
    this.animEngine = new AnimationEngine(this.svgLayer);
    this.celebration = new CelebrationEngine(document.getElementById("celebration-overlay"));

    this.#buildPalette();
    this.#buildSlots();
    this.#bindBuildLevels();
    this.#placeLevelChooser();
    this.#updateLevelProgress();
    this.#renderLearn(lessons.lessons);
    this.#renderLab();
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
      if (target === "build-laptop") this.#switchDeviceType("Laptop");
      if (target === "build-mobile") this.#switchDeviceType("Mobile");
      if (target === "anatomy") this.#syncAnatomyFrame();
    });

    this.ui.toast("Welcome back, Engineer!", "success");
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
    this.bg = new BackgroundMotherboard(canvas);
  }

  #switchDeviceType(typeName) {
    this.device = DeviceFactory.create(typeName);
    const icon = typeName === "Laptop" ? "💻" : "📱";
    document.getElementById("device-title").textContent = `${icon} New ${typeName} Build`;
    document.getElementById("board-area").classList.toggle("laptop-mode", typeName === "Laptop");
    this.#syncAnatomyFrame();
    this.#buildPalette();
    this.#buildSlots();
    this.#updateLevelProgress();
    this.diagnosticsPanel.clear();
    this.animEngine.clearWires();
    if (!this.state.data.seenAnatomyHint) {
      this.ui.toast("New here? Check \"Real Device Anatomy\" first to see where these parts really go!", "info", 5000);
      this.state.data.seenAnatomyHint = true;
      this.state.persist();
    }
  }

  #syncAnatomyFrame() {
    const frame = document.getElementById("new-anatomy-frame");
    if (!frame) return;
    frame.src = this.device.typeName === "Laptop" ? "laptop-master.html" : "smartphone-anatomy.html";
  }

  #bindBuildLevels() {
    const panel = document.getElementById("build-levels");
    if (!panel) return;
    panel.querySelectorAll(".build-level").forEach((button) => {
      button.addEventListener("click", () => {
        this.buildLevel = Number(button.dataset.level);
        this.sound.click();
        panel.querySelectorAll(".build-level").forEach((item) => item.classList.toggle("active", item === button));
        this.#updateLevelProgress();
        const names = { 1: "Essential Build", 2: "Feature Builder", 3: "Smart Engineer" };
        this.ui.toast(`${names[this.buildLevel]} selected.`, "info");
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
    const slots = this.device.slotSchema;
    const installed = this.device.installed;
    const required = slots.filter((slot) => slot.required);
    const installedRequired = required.filter((slot) => installed[slot.slot]);
    const installedAll = slots.filter((slot) => installed[slot.slot]);
    const missingRequired = required.filter((slot) => !installed[slot.slot]).map((slot) => slot.slot);
    const missingAll = slots.filter((slot) => !installed[slot.slot]).map((slot) => slot.slot);
    // Compatibility is deliberately evaluated only in Level 3.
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

  #showLevelCelebration(level, deviceName, scoreLabel) {
    const messages = {
      1: { title: "Basic Device Built!", text: `You built a working basic ${deviceName} from its essential core parts.`, icon: deviceName === "laptop" ? "💻" : "📱" },
      2: { title: "Feature Master!", text: `Amazing! Your ${deviceName} has every available feature installed.`, icon: "🚀" },
      3: { title: "Smart Engineer!", text: `Perfect match! Your ${deviceName} parts work together with zero compatibility issues.`, icon: "🏆" }
    };
    const m = messages[level];
    this.sound.celebrate();
    this.celebration.showCustom({ title: m.title, text: m.text, icon: m.icon, scoreLabel, level });
  }

  #checkBuildLevel() {
    const status = this.#getLevelStatus();
    const deviceName = this.device.typeName.toLowerCase();
    if (this.buildLevel === 1) {
      if (status.missingRequired.length === 0) {
        this.state.addXP(25);
        this.#showLevelCelebration(1, deviceName, `+25 XP · ${status.required.length} core parts`);
      } else {
        this.sound.error();
        this.ui.toast(`L1 needs ${status.missingRequired.length} more core part(s): ${status.missingRequired.map((m) => slotInfo(m).label).join(", ")}.`, "error", 6000);
      }
      return;
    }
    if (this.buildLevel === 2) {
      if (status.missingAll.length === 0) {
        this.state.addXP(45);
        this.#showLevelCelebration(2, deviceName, `+45 XP · ${status.slots.length} features`);
      } else {
        this.sound.click();
        this.ui.toast(`L2 progress: ${status.installedAll.length}/${status.slots.length}. Add: ${status.missingAll.map((m) => slotInfo(m).label).join(", ")}.`, "info", 6500);
      }
      return;
    }
    if (status.missingRequired.length > 0) {
      this.sound.error();
      this.ui.toast(`L3 first needs core parts: ${status.missingRequired.map((m) => slotInfo(m).label).join(", ")}.`, "error", 6000);
    } else if (status.issues.length > 0) {
      this.sound.error();
      this.ui.toast(`L3 not compatible yet: ${status.issues[0].message} ${status.issues[0].hint || ""}`, "error", 6500);
    } else {
      this.state.addXP(70);
      this.#showLevelCelebration(3, deviceName, "+70 XP · Zero compatibility issues");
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
    const needed = this.device.slotSchema.filter((s) => s.required);
    const extras = this.device.slotSchema.filter((s) => !s.required);
    tabs.innerHTML = `<p class="ci-group">Needed to switch on</p>${needed.map(row).join("")}
      ${extras.length ? `<p class="ci-group">Extra features</p>${extras.map(row).join("")}` : ""}`;
    tabs.querySelectorAll(".check-item").forEach((btn) => btn.addEventListener("click", () => this.#openPartPicker(btn.dataset.slot)));
    this.#refreshGuide();
  }

  // Keeps the checklist ticks and the "Next step" bar in sync with the build.
  #refreshGuide() {
    if (!this.device) return;
    const installed = this.device.installed;
    document.querySelectorAll("#palette-tabs .check-item").forEach((btn) => {
      const slotDef = this.device.slotSchema.find((s) => s.slot === btn.dataset.slot);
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
    const required = this.device.slotSchema.filter((s) => s.required);
    const extras = this.device.slotSchema.filter((s) => !s.required);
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
      text = `Your device can switch on! Add extras next: ${next.icon} <strong>${next.label}</strong>`;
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
      text = "Your device is ready. Switch it on and see if it boots.";
      label = "⚡ Power On";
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
    const needed = this.device.slotSchema.filter((s) => s.required);
    const extras = this.device.slotSchema.filter((s) => !s.required);
    const section = (title, note, defs) => {
      const head = document.createElement("div");
      head.className = "slot-section-title";
      head.innerHTML = `<strong>${title}</strong><span>${note}</span>`;
      container.appendChild(head);
      defs.forEach((slotDef) => {
        const slotEl = this.ui.renderSlot(slotDef);
        // Registered before the drop target, so it can still see whether a part was picked from the list.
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
    section(`Needed to switch on (${needed.length})`, "Fill all of these, then press Power On", needed);
    if (extras.length) section(`Extra features (${extras.length})`, "Optional — add them for Level 2", extras);
  }

  // Tap an empty or filled slot → choose from the parts that fit it.
  // Options are sorted cheapest → most powerful, each with one big headline fact,
  // simple 5-dot meters (price, battery use, heat) and a "Good first choice" tag.
  #openPartPicker(slotKey) {
    const info = slotInfo(slotKey);
    const options = this.components.filter((c) => c.type === slotKey).slice().sort((a, b) => (a.cost - b.cost) || (a.power - b.power));
    const current = this.device.installed[slotKey];
    const n = options.length;
    const range = (key) => { const v = options.map((o) => o[key] || 0); return [Math.min(...v), Math.max(...v)]; };
    const [cMin, cMax] = range("cost"), [pMin, pMax] = range("power"), [hMin, hMax] = range("heat");
    const [sMin, sMax] = range("chargeSpeed");
    const showPower = slotKey !== "Battery" && pMax > 0;   // a battery stores energy; "battery use" means nothing there
    const dots = (v, min, max) => (max === min ? 2 : 1 + Math.round((4 * (v - min)) / (max - min)));
    const meter = (cls, label, value, filled) => `
      <span class="pm-row ${cls}"><span class="pm-label">${label}</span>
        <span class="pm-dots" aria-hidden="true">${"<i class=on></i>".repeat(filled)}${"<i></i>".repeat(5 - filled)}</span>
        <span class="pm-val">${value}</span></span>`;
    const tier = (i) => (n < 3 ? (i === 0 ? "starter" : "pro") : i < n / 3 ? "starter" : i < (2 * n) / 3 ? "balanced" : "pro");
    const tierText = { starter: "🟢 Starter", balanced: "🟡 Balanced", pro: "🔴 Powerful" };
    const pick = n >= 3 ? Math.floor((n - 1) / 2) : 0;   // middle option is a sensible first choice
    this.ui.openModal(`
      <button class="btn modal-close-btn" id="picker-close" aria-label="Close">✕</button>
      <div class="picker-head">
        <span class="picker-icon" aria-hidden="true">${info.icon}</span>
        <div><h3 class="picker-title">Choose ${info.label}</h3>
        <p class="picker-hint">${info.hint}.</p></div>
      </div>
      <p class="picker-tip">💡 ${PICK_TIPS[slotKey] || "Powerful parts do more, but cost more, use more battery and get hotter."}</p>
      <div class="picker-list">
        ${options.map((c, i) => {
          const fitted = current && current.id === c.id;
          const t = tier(i);
          const headline = headlineFor(c);
          const heatRow = hMax === 0 && hMin === 0 ? "" : c.heat < 0
            ? `<span class="pm-row pm-cool"><span class="pm-label">Cooling</span><span class="pm-val">❄️ cools by ${-c.heat}</span></span>`
            : meter("pm-heat", "Heat", c.heat, dots(c.heat, hMin, hMax));
          return `
          <button class="picker-option tier-${t} ${fitted ? "current" : ""}" data-id="${c.id}">
            <span class="po-top">
              ${n > 1 ? `<span class="po-tier">${tierText[t]}</span>` : ""}
              ${i === pick && n > 1 && !fitted ? `<span class="po-reco">⭐ Good first choice</span>` : ""}
              ${fitted ? `<span class="po-fitted">✓ Fitted now</span>` : ""}
            </span>
            ${headline ? `<span class="po-headline">${headline}</span>` : ""}
            <span class="po-name">${c.name}</span>
            ${c.description ? `<span class="po-desc">${c.description}</span>` : ""}
            <span class="po-meters">
              ${meter("pm-price", "Price", `₹${c.cost}`, dots(c.cost, cMin, cMax))}
              ${slotKey === "Battery" ? meter("pm-power", "Charge speed", `${c.chargeSpeed} W`, dots(c.chargeSpeed, sMin, sMax)) : ""}
              ${showPower ? meter("pm-power", "Battery use", `${c.power} W`, dots(c.power, pMin, pMax)) : ""}
              ${heatRow}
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
    if (!this.device.installed[slotKey]) return;
    this.device.remove(slotKey);
    const slotEl = document.querySelector(`.slot[data-slot="${slotKey}"]`);
    if (slotEl) this.ui.emptySlot(slotEl);
    this.ui.toast(`${slotInfo(slotKey).label} removed.`, "info", 2200);
    this.sound.click();
    this.#drawAllWires();
    this.#updateLevelProgress();
  }

  // After picking a part from the list, light up (and scroll to) the slot it belongs in.
  #pointToSlot(payload) {
    document.querySelectorAll(".slot.target").forEach((el) => el.classList.remove("target"));
    const slotEl = document.querySelector(`.slot[data-slot="${payload.type}"]`);
    if (!slotEl) return;
    slotEl.classList.add("target");
    if (window.matchMedia("(max-width: 1199px)").matches) slotEl.scrollIntoView({ behavior: "smooth", block: "center" });
    this.ui.toast(`Now tap the ${slotInfo(payload.type).label} slot to fit ${payload.name}.`, "info", 2600);
  }


  #handleDrop(slotKey, component) {
    if (component.type !== slotKey) {
      this.sound.error();
      this.ui.toast(`${component.name} is a ${slotInfo(component.type).label} part — it goes in the ${slotInfo(component.type).label} slot, not ${slotInfo(slotKey).label}.`, "error", 4200);
      return;
    }
    this.device.install(slotKey, component);
    const slotEl = document.querySelector(`.slot[data-slot="${slotKey}"]`);
    this.ui.fillSlot(slotEl, component);
    document.querySelectorAll(".slot.target").forEach((el) => el.classList.remove("target"));
    const left = this.device.slotSchema.filter((s) => s.required && !this.device.installed[s.slot]).length;
    this.ui.toast(left ? `${component.name} fitted ✓ — ${left} more needed part${left === 1 ? "" : "s"} to switch on.` : `${component.name} fitted ✓ — all needed parts are in. Press Power On!`, "success", 2600);
    this.sound.place();
    this.animEngine.spawnParticles(slotEl, 12, "--accent-5");
    this.#drawAllWires();
    this.#updateLevelProgress();
  }

  #drawAllWires() {
    this.animEngine.clearWires();
    const mbSlot = document.querySelector('.slot[data-slot="Motherboard"]');
    if (!mbSlot || !mbSlot.classList.contains("filled")) return;
    document.querySelectorAll(".slot.filled").forEach((slotEl) => {
      if (slotEl !== mbSlot) this.animEngine.drawWire(mbSlot, slotEl);
    });
  }

  #bindFriendlyClickSounds() {
    // Browsers require a real user gesture before audio; unlock it at the first tap/click.
    document.addEventListener("pointerdown", () => this.sound.unlock(), { once: true });
    // A gentle confirmation sound for taps across the app; component placement and errors keep their special sounds.
    document.addEventListener("click", (event) => {
      const target = event.target.closest("button, .palette-tab, .legend-chip, .home-card");
      if (!target || target.closest("#celebration-overlay")) return;
      if (target.closest(".palette-item") || target.id === "btn-power" || target.id === "btn-check-level") return;
      this.sound.click();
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
      const cur = this.state.data.settings.theme;
      this.state.data.settings.theme = cur === "dark" ? "light" : "dark";
      this.state.persist();
      this.#applySettings();
    });
    document.getElementById("a11y-toggle").addEventListener("click", () => this.ui.navigate("settings"));
    const mentorBtn = document.getElementById("ai-mentor-toggle");
    const mentor = document.getElementById("ai-mentor");
    if (mentorBtn && mentor) {
      const messages = document.getElementById("ai-mentor-messages");
      if (messages && !messages.innerHTML) {
        messages.innerHTML = `<p>Hi! I'm your build mentor. Tap any component slot to get a quick tip, or ask me for help if your device fails to boot.</p>`;
      }
      mentorBtn.addEventListener("click", () => mentor.classList.toggle("open"));
    }
  }

  #bindSettings() {
    document.getElementById("setting-theme").addEventListener("change", (e) => {
      this.state.data.settings.theme = e.target.value;
      this.state.persist(); this.#applySettings();
    });
    document.getElementById("setting-colorblind").addEventListener("change", (e) => {
      this.state.data.settings.colorblind = e.target.checked;
      this.state.persist(); this.#applySettings();
    });
    document.getElementById("setting-largefont").addEventListener("change", (e) => {
      this.state.data.settings.largeFont = e.target.checked;
      this.state.persist(); this.#applySettings();
    });
    document.getElementById("setting-reducemotion").addEventListener("change", (e) => {
      this.state.data.settings.reduceMotion = e.target.checked;
      this.state.persist(); this.#applySettings();
    });
    document.getElementById("btn-clear-progress").addEventListener("click", () => {
      this.state.clearAll();
      this.#applySettings();
      this.#renderProgress();
      this.ui.toast("Progress cleared.", "info");
    });
  }

  #bindBuildToolbar() {
    document.getElementById("btn-back-home").addEventListener("click", () => { this.sound.click(); this.ui.navigate("home"); });
    document.getElementById("btn-check-level").addEventListener("click", () => { this.sound.click(); this.#checkBuildLevel(); });
    document.getElementById("btn-reset").addEventListener("click", () => {
      this.device.reset();
      this.#buildSlots();
      this.#updateLevelProgress();
      this.diagnosticsPanel.clear();
      this.animEngine.clearWires();
    });
    document.getElementById("btn-power").addEventListener("click", async () => {
      await this.sound.unlock();
      if (!this.device.isComplete()) {
        const missing = this.device.slotSchema.filter((s) => s.required && !this.device.installed[s.slot]).map((s) => s.slot);
        this.sound.error();
        this.ui.toast(`Can't switch on yet. Still needed: ${missing.map((m) => slotInfo(m).label).join(", ")}.`, "error", 5000);
        document.querySelectorAll(".slot.missing").forEach((el) => el.classList.remove("missing"));
        missing.forEach((m) => document.querySelector(`.slot[data-slot="${m}"]`)?.classList.add("missing"));
        document.querySelector(".slot.missing")?.scrollIntoView({ behavior: "smooth", block: "center" });
        setTimeout(() => document.querySelectorAll(".slot.missing").forEach((el) => el.classList.remove("missing")), 4000);
        return;
      }
      this.ui.toast("Booting device...", "info");
      this.sound.boot();
      document.getElementById("board-area").classList.add("booting");
      // Levels 1 and 2 celebrate building and features. Compatibility testing belongs to Level 3 only.
      const result = this.buildLevel === 3
        ? await this.simulation.runBootSequence(this.device)
        : { success: true, issues: [] };
      document.getElementById("board-area").classList.remove("booting");

      const issues = this.buildLevel === 3 ? this.compat.evaluate(this.device.installed) : [];
      this.diagnosticsPanel.render(this.device.installed, issues);

      if (result.success) {
        const scoreResult = ScoringEngine.score(this.device.installed, issues);
        const totalCost = Object.values(this.device.installed).reduce((s, c) => s + (c.cost || 0), 0);
        this.ui.toast(`Boot successful! Engineering Score: ${scoreResult.total} (${scoreResult.grade})`, "success", 4000);
        this.state.recordDeviceBuilt();
        this.state.addXP(80);
        this.state.unlockAchievement("first_boot");
        if (issues.length === 0) this.state.unlockAchievement("heat_manager");
        this.#renderProgress();
        this.sound.celebrate();
        // 1) Celebration with the finished device  2) the report  3) the "Well done" card.
        let ended = false;
        const endSession = () => {
          if (ended) return; ended = true;
          try {
            if (window.BhavaSession && typeof window.BhavaSession.end === "function") window.BhavaSession.end(scoreResult.total);
          } catch (error) { console.warn("BhavaSession.end:", error.message); }
        };
        const showReport = () => {
          const matchHTML = this.deviceMatch.buildReportHTML(this.device.installed, totalCost);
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
        const chips = this.device.slotSchema.filter((d) => this.device.installed[d.slot]).map((d) => {
          const info = slotInfo(d.slot);
          return `<span class="bp-chip" title="${this.device.installed[d.slot].name}"><span aria-hidden="true">${info.icon}</span> ${info.label}</span>`;
        }).join("");
        this.celebration.show(this.device.typeName, scoreResult.total, this.buildLevel, showReport,
          `<div class="built-parts"><p class="bp-title">Your ${this.device.typeName === "Laptop" ? "laptop" : "phone"} is built from</p><div class="bp-list">${chips}</div></div>`);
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
    this.bus.on("xp:changed", ({ xp, rank }) => {
      document.getElementById("xp-value").textContent = `${xp} XP`;
      document.getElementById("rank-value").textContent = rank;
    });
    this.bus.on("achievement:unlocked", ({ id }) => {
      this.ui.toast(`Achievement unlocked: ${id.replace(/_/g, " ")}`, "success", 4000);
      this.#renderAchievementsIfLoaded();
    });
  }

  #renderAchievementsIfLoaded() {
    this.dataStore.load("achievements", "data/achievements.json").then((d) => this.#renderAchievements(d.achievements));
  }

  #renderLearn(lessons) {
    const listEl = document.getElementById("learn-list");
    const contentEl = document.getElementById("learn-content");
    listEl.innerHTML = lessons.map((l) => `<button data-id="${l.id}">${l.title}</button>`).join("");

    const showLesson = (lesson) => {
      contentEl.innerHTML = `
        <h2>${lesson.title}</h2>
        <p>${lesson.content}</p>
        <div class="lesson-animation-slot spin-slow" aria-label="${lesson.animation}">⚙️</div>
        <p><strong>Predict:</strong> ${lesson.prediction}</p>
        <div class="quiz-block">
          ${lesson.quiz.map((q, qi) => `
            <p>${q.q}</p>
            ${q.options.map((opt, oi) => `<button class="btn quiz-opt" data-qi="${qi}" data-oi="${oi}" data-answer="${q.answer}">${opt}</button>`).join(" ")}
          `).join("")}
        </div>`;
      contentEl.querySelectorAll(".quiz-opt").forEach((btn) => {
        btn.addEventListener("click", () => {
          const correct = Number(btn.dataset.oi) === Number(btn.dataset.answer);
          this.ui.toast(correct ? "Correct!" : "Not quite — think about cause and effect.", correct ? "success" : "error");
          if (correct) this.state.completeLesson(lesson.id);
        });
      });
    };

    listEl.querySelectorAll("button").forEach((btn) => {
      btn.addEventListener("click", () => {
        listEl.querySelectorAll("button").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        showLesson(lessons.find((l) => l.id === btn.dataset.id));
      });
    });
  }

  #renderLab() {
    const listEl = document.getElementById("lab-list");
    const contentEl = document.getElementById("lab-content");
    const types = [...new Set(this.components.map((c) => c.type))];
    listEl.innerHTML = types.map((t) => `<button data-type="${t}">${slotInfo(t).icon} ${slotInfo(t).label}</button>`).join("");

    const showLab = (type) => {
      const examples = this.components.filter((c) => c.type === type);
      contentEl.innerHTML = `
        <h2>${type} Lab</h2>
        <p>Explore how different ${type} choices affect performance, heat, and cost.</p>
        <table class="lab-table">
          <thead><tr><th>Name</th><th>Power</th><th>Heat</th><th>Cost</th></tr></thead>
          <tbody>${examples.map((e) => `<tr><td>${e.name}</td><td>${e.power}W</td><td>${e.heat}</td><td>₹${e.cost}</td></tr>`).join("")}</tbody>
        </table>`;
    };

    listEl.querySelectorAll("button").forEach((btn) => {
      btn.addEventListener("click", () => {
        listEl.querySelectorAll("button").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        showLab(btn.dataset.type);
      });
    });
  }

  #renderMissions(missions) {
    const grid = document.getElementById("mission-grid");
    grid.innerHTML = missions.map((m) => `
      <div class="mission-card">
        <h3>${m.title}</h3>
        <p>${m.description}</p>
        <p><span class="badge">Budget ₹${m.budget}</span></p>
        <button class="btn btn-primary" data-mission="${m.id}">Start Mission</button>
      </div>`).join("");
    grid.querySelectorAll("button[data-mission]").forEach((btn) => {
      btn.addEventListener("click", () => {
        this.ui.navigate("build-mobile");
        this.ui.toast(`Mission started: ${btn.closest(".mission-card").querySelector("h3").textContent}`, "info");
      });
    });
  }

  #renderAchievements(list) {
    const grid = document.getElementById("achievement-grid");
    const unlocked = this.state.data.achievementsUnlocked;
    grid.innerHTML = list.map((a) => `
      <div class="achievement-card ${unlocked.includes(a.id) ? "" : "locked"}">
        <h3>${a.title}</h3><p>${a.description}</p><span class="badge">${a.xp} XP</span>
      </div>`).join("");
  }

  #renderGlossary(terms) {
    const grid = document.getElementById("glossary-grid");
    const searchInput = document.getElementById("glossary-search");
    const render = (filter = "") => {
      grid.innerHTML = terms.filter((t) => t.term.toLowerCase().includes(filter.toLowerCase()))
        .map((t) => `<div class="glossary-card"><h3>${t.term}</h3><p>${t.definition}</p></div>`).join("");
    };
    render();
    searchInput.addEventListener("input", (e) => render(e.target.value));
  }

  #renderProgress() {
    const grid = document.getElementById("progress-grid");
    const d = this.state.data;
    grid.innerHTML = `
      <div class="progress-card"><h3>Devices Built</h3><p>${d.devicesBuilt}</p></div>
      <div class="progress-card"><h3>Failures Fixed</h3><p>${d.failuresFixed}</p></div>
      <div class="progress-card"><h3>Lessons Completed</h3><p>${d.lessonsCompleted.length}</p></div>
      <div class="progress-card"><h3>Achievements</h3><p>${d.achievementsUnlocked.length}</p></div>
      <div class="progress-card"><h3>Engineer Rank</h3><p>${d.rank}</p></div>
      <div class="progress-card"><h3>Total XP</h3><p>${d.xp}</p></div>`;
  }

  #renderDaily(missions) {
    const grid = document.getElementById("daily-grid");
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
