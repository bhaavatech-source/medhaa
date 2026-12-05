
// Friendly names and icons for every drone part (5 Dec 2026).
// The game data keeps its technical keys (e.g. "ESC"); children see these labels.
export const SLOT_INFO = {
  Frame: { icon: "🔳", label: "Frame", hint: "The body that holds every part" },
  FC: { icon: "🧠", label: "Flight controller", hint: "The brain that keeps the drone balanced" },
  ESC: { icon: "🎛️", label: "Speed controller (ESC)", hint: "Tells each motor how fast to spin" },
  Motors: { icon: "⚙️", label: "Motors", hint: "Spin the propellers" },
  Propellers: { icon: "🌀", label: "Propellers", hint: "Push air down to lift the drone" },
  Battery: { icon: "🔋", label: "Battery", hint: "Stores energy for the flight" },
  Receiver: { icon: "📻", label: "Radio receiver", hint: "Gets commands from your remote control" },
  VTX: { icon: "📡", label: "Video transmitter", hint: "Sends live video to your goggles" },
  VideoDownlink: { icon: "📡", label: "HD video link", hint: "Sends HD video to the ground" },
  ActionCam: { icon: "📷", label: "Action camera", hint: "Records your flight in 4K" },
  GimbalCamera: { icon: "🎥", label: "Gimbal camera", hint: "A steady camera for smooth films" },
  LEDStrip: { icon: "💡", label: "LED lights", hint: "Bright lights so you can see it" },
  GPS: { icon: "📍", label: "GPS", hint: "Knows where the drone is" },
  ObstacleAvoidance: { icon: "🛑", label: "Obstacle sensor", hint: "Stops before hitting things" },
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
      <strong>${comp.name}</strong><small>₹${comp.cost} · ${comp.weight} g</small>`;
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
      <small>₹${comp.cost} · ${comp.weight} g</small></span>
      <button class="slot-remove" type="button" title="Remove ${info.label}" aria-label="Remove ${info.label}">✕</button>`;
  }

  emptySlot(slotEl) {
    const info = slotInfo(slotEl.dataset.slot);
    slotEl.classList.remove("filled", "error");
    slotEl.setAttribute("aria-label", `${info.label}, empty. Tap to choose a part.`);
    slotEl.innerHTML = this.#emptySlotHTML(slotEl.dataset.slot);
  }
}
