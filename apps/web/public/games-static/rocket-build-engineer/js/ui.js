
// Friendly names and icons for every rocket part (5 Dec 2026).
// The game data keeps its technical keys (e.g. "Stage1Oxidizer"); children see these labels.
export const SLOT_INFO = {
  NoseCone: { icon: "🔺", label: "Nose cone", hint: "The pointed tip that cuts through the air" },
  BodyTube: { icon: "🛢️", label: "Body tube", hint: "The main tube that holds everything" },
  FinSet: { icon: "✈️", label: "Fins", hint: "Keep the rocket flying straight" },
  Motor: { icon: "🔥", label: "Motor", hint: "Pushes the rocket up into the sky" },
  Propellant: { icon: "⛽", label: "Propellant", hint: "The fuel the motor burns" },
  Igniter: { icon: "⚡", label: "Igniter", hint: "Lights the motor at launch" },
  Battery: { icon: "🔋", label: "Battery", hint: "Powers the igniter and electronics" },
  Avionics: { icon: "🧠", label: "Flight computer", hint: "The rocket's brain during flight" },
  Recovery: { icon: "🪂", label: "Parachute", hint: "Brings the rocket down safely" },
  LaunchLug: { icon: "📏", label: "Launch rail guide", hint: "Holds the rocket on the launch rail" },
  SecondaryRecovery: { icon: "🎗️", label: "Backup streamer", hint: "A second way to slow the fall" },
  PayloadBay: { icon: "📦", label: "Payload bay", hint: "Room to carry an experiment" },
  Telemetry: { icon: "📡", label: "Radio telemetry", hint: "Sends flight data to the ground" },
  CameraPod: { icon: "📷", label: "Camera", hint: "Films the flight" },
  TrackingBeacon: { icon: "📍", label: "Tracking beacon", hint: "Helps you find it after landing" },
  Stage1Engine: { icon: "🔥", label: "Stage 1 engine", hint: "The big booster engine for lift-off" },
  Stage1Fuel: { icon: "⛽", label: "Stage 1 fuel tank", hint: "Fuel for the booster engine" },
  Stage1Oxidizer: { icon: "💨", label: "Stage 1 oxygen tank", hint: "Liquid oxygen so the fuel can burn" },
  Stage2Engine: { icon: "🚀", label: "Stage 2 engine", hint: "The upper engine that reaches orbit" },
  Stage2Fuel: { icon: "⛽", label: "Stage 2 fuel tank", hint: "Fuel for the upper stage" },
  Stage2Oxidizer: { icon: "💨", label: "Stage 2 oxygen tank", hint: "Oxygen for the upper stage" },
  GuidanceSystem: { icon: "🧭", label: "Guidance system", hint: "Steers the rocket towards orbit" },
  HeatShield: { icon: "🛡️", label: "Heat shield", hint: "Protects against burning heat" },
  RCS: { icon: "🎯", label: "Steering thrusters", hint: "Small jets that turn the rocket in space" },
  SolarPanel: { icon: "☀️", label: "Solar panel", hint: "Makes power from sunlight in space" },
};
export const slotInfo = (key) => SLOT_INFO[key] || { icon: "🔩", label: key, hint: "" };

export class UIManager {
  constructor(bus) {
    this.bus = bus;
    this.currentScreen = "home";
    this.modalOverlay = document.getElementById("modal-overlay");
    this.modalBox = document.getElementById("modal-content");
    if (this.modalOverlay) this.modalOverlay.addEventListener("click", (e) => { if (e.target === this.modalOverlay) this.closeModal(); });
    document.addEventListener("keydown", (e) => { if (e.key === "Escape") this.closeModal(); });
  }

  navigate(target) {
    document.querySelectorAll(".screen").forEach((s) => s.classList.remove("active"));
    const screenTarget = target.startsWith("build-") ? "build" : target;
    const el = document.getElementById(`screen-${screenTarget}`);
    if (el) el.classList.add("active");
    this.currentScreen = target;
    document.querySelectorAll(".nav-link").forEach((l) => l.classList.toggle("active", l.dataset.target === target));
    this.bus.emit("nav:changed", { target });
    window.scrollTo(0, 0);
  }

  // One message at a time, so messages never pile up over the build.
  toast(message, type = "info", duration = 3200) {
    const container = document.getElementById("toast-container");
    if (!container) return;
    container.querySelectorAll(".toast").forEach((t) => t.remove());
    const el = document.createElement("div");
    el.className = `toast toast-${type}`;
    el.setAttribute("role", type === "error" ? "alert" : "status");
    el.textContent = message;
    container.appendChild(el);
    setTimeout(() => el.remove(), duration);
  }

  openModal(innerHTML) {
    this.modalBox.innerHTML = innerHTML;
    this.modalOverlay.classList.add("active");
  }
  closeModal() {
    if (!this.modalOverlay) return;
    this.modalOverlay.classList.remove("active");
    this.modalBox.classList.remove("picker-modal");
  }

  renderPaletteTabs(container, types, activeType, onSelect) {
    container.innerHTML = types.map((t) => {
      const info = slotInfo(t);
      return `<button class="palette-tab ${t === activeType ? "active" : ""}" data-type="${t}" title="${info.hint}"><span aria-hidden="true">${info.icon}</span> ${info.label}</button>`;
    }).join("");
    container.querySelectorAll(".palette-tab").forEach((btn) => {
      btn.addEventListener("click", () => onSelect(btn.dataset.type));
    });
  }

  renderPaletteItem(comp) {
    const el = document.createElement("div");
    el.className = "palette-item";
    el.dataset.id = comp.id;
    el.innerHTML = `<span class="palette-type">${slotInfo(comp.type).label}</span>
      <strong>${comp.name}</strong><small>₹${comp.cost} · ${comp.weight} kg</small>`;
    return el;
  }

  renderSlot(slotDef) {
    const info = slotInfo(slotDef.slot);
    const el = document.createElement("div");
    el.className = `slot ${slotDef.required ? "required slot-required" : "optional slot-extra"}`;
    el.dataset.slot = slotDef.slot;
    el.setAttribute("role", "button");
    el.setAttribute("tabindex", "0");
    el.setAttribute("aria-label", `${info.label}, empty. Tap to choose a part.`);
    el.innerHTML = this.#emptySlotHTML(slotDef.slot);
    return el;
  }

  #emptySlotHTML(key) {
    const info = slotInfo(key);
    return `<span class="slot-icon" aria-hidden="true">${info.icon}</span>
      <span class="slot-text"><span class="slot-label">${info.label}</span><span class="slot-empty-text">Tap to choose</span></span>`;
  }

  fillSlot(slotEl, comp) {
    const info = slotInfo(slotEl.dataset.slot);
    slotEl.classList.add("filled");
    slotEl.classList.remove("error", "missing", "target");
    slotEl.setAttribute("aria-label", `${info.label}: ${comp.name}. Tap to change.`);
    slotEl.innerHTML = `
      <span class="slot-icon" aria-hidden="true">${info.icon}</span>
      <span class="slot-text"><span class="slot-label">${info.label}</span>
      <strong>${comp.name}</strong>
      <small>₹${comp.cost} · ${comp.weight} kg</small></span>
      <button class="slot-remove" type="button" title="Remove ${info.label}" aria-label="Remove ${info.label}">✕</button>`;
  }

  emptySlot(slotEl) {
    const info = slotInfo(slotEl.dataset.slot);
    slotEl.classList.remove("filled", "error");
    slotEl.setAttribute("aria-label", `${info.label}, empty. Tap to choose a part.`);
    slotEl.innerHTML = this.#emptySlotHTML(slotEl.dataset.slot);
  }
}
