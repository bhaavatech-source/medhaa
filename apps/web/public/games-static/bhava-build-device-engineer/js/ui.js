
// Friendly names and icons for every slot / part type (4 Dec 2026).
// The game data keeps its technical keys (e.g. "ChargingIC"); children see these labels.
export const SLOT_INFO = {
  Motherboard: { icon: "🧩", label: "Motherboard", hint: "The main board every part plugs into" },
  CPU: { icon: "🧠", label: "Processor (CPU)", hint: "The brain that runs apps" },
  GPU: { icon: "🎮", label: "Graphics (GPU)", hint: "Draws games and videos" },
  RAM: { icon: "⚡", label: "Memory (RAM)", hint: "Short-term memory for open apps" },
  Storage: { icon: "💾", label: "Storage", hint: "Keeps photos, apps and files" },
  Battery: { icon: "🔋", label: "Battery", hint: "Stores energy" },
  ChargingIC: { icon: "🔌", label: "Charging chip", hint: "Safely fills the battery" },
  PowerIC: { icon: "⚙️", label: "Power chip", hint: "Shares power with every part" },
  Display: { icon: "📺", label: "Screen", hint: "Shows pictures and text" },
  Keyboard: { icon: "⌨️", label: "Keyboard", hint: "Type letters and numbers" },
  Camera: { icon: "📷", label: "Back camera", hint: "Takes photos and videos" },
  FrontCamera: { icon: "🤳", label: "Front camera", hint: "Selfies and video calls" },
  Speaker: { icon: "🔊", label: "Speaker", hint: "Plays sound" },
  Microphone: { icon: "🎤", label: "Microphone", hint: "Hears your voice" },
  Cooling: { icon: "❄️", label: "Cooling", hint: "Keeps parts from overheating" },
  WiFi: { icon: "📶", label: "Wi-Fi", hint: "Connects to the internet" },
  Bluetooth: { icon: "🎧", label: "Bluetooth", hint: "Connects earphones and watches" },
  GPS: { icon: "📍", label: "GPS", hint: "Finds where you are" },
  Sensor: { icon: "🧭", label: "Sensors", hint: "Feels tilt, light and touch" },
  Buttons: { icon: "🔘", label: "Buttons", hint: "Power and volume keys" },
  SIM: { icon: "📇", label: "SIM slot", hint: "Lets the phone make calls" },
  VibrationMotor: { icon: "📳", label: "Vibration motor", hint: "Buzzes for alerts" },
  Drivers: { icon: "🧾", label: "Drivers", hint: "Software that talks to hardware" },
  OS: { icon: "💿", label: "Operating system", hint: "Runs everything (like Android)" },
  Firmware: { icon: "🔧", label: "Firmware", hint: "Starts the device when you switch on" },
};
export const slotInfo = (key) => SLOT_INFO[key] || { icon: "🔩", label: key, hint: "" };

export class UIManager {
  constructor(bus) {
    this.bus = bus;
    this.screens = document.querySelectorAll(".screen");
    this.modalOverlay = document.getElementById("modal-overlay");
    this.modalBox = document.getElementById("modal-box");
    this.toastContainer = document.getElementById("toast-container");
    this.#bindGlobalNav();
    this.#bindModalClose();
  }
  #bindGlobalNav() {
    document.querySelectorAll("[data-nav]").forEach((el) => {
      el.addEventListener("click", () => this.navigate(el.dataset.nav));
    });
  }
  #bindModalClose() {
    this.modalOverlay.addEventListener("click", (e) => { if (e.target === this.modalOverlay) this.closeModal(); });
    document.addEventListener("keydown", (e) => { if (e.key === "Escape") this.closeModal(); });
  }
  navigate(target) {
    const map = {
      "home": "screen-home", "build-mobile": "screen-build", "build-laptop": "screen-build",
      "how-it-works": "screen-learn", "laboratory": "screen-lab", "challenges": "screen-challenges",
      "achievements": "screen-achievements", "settings": "screen-settings", "progress": "screen-progress",
      "glossary": "screen-glossary", "daily": "screen-daily", "continue": "screen-build",
      "anatomy": "screen-anatomy"
    };
    const screenId = map[target] || "screen-home";
    this.screens.forEach((s) => s.classList.remove("active"));
    document.getElementById(screenId).classList.add("active");
    window.scrollTo(0, 0);
    this.bus.emit("nav:changed", { target, screenId });
  }
  // One message at a time, so messages never pile up over the build.
  toast(message, type = "info", duration = 3200) {
    this.toastContainer.querySelectorAll(".toast").forEach((t) => t.remove());
    const el = document.createElement("div");
    el.className = `toast ${type}`;
    el.setAttribute("role", type === "error" ? "alert" : "status");
    el.textContent = message;
    this.toastContainer.appendChild(el);
    setTimeout(() => el.remove(), duration);
  }
  openModal(html) { this.modalBox.innerHTML = html; this.modalOverlay.classList.add("active"); }
  closeModal() { this.modalOverlay.classList.remove("active"); this.modalBox.innerHTML = ""; this.modalBox.classList.remove("picker-modal"); }

  renderPaletteTabs(container, types, activeType, onSelect) {
    container.innerHTML = types.map((t) => {
      const info = slotInfo(t);
      return `<button class="palette-tab ${t === activeType ? "active" : ""}" data-type="${t}" title="${info.hint}"><span aria-hidden="true">${info.icon}</span> ${info.label}</button>`;
    }).join("");
    container.querySelectorAll(".palette-tab").forEach((btn) => {
      btn.addEventListener("click", () => onSelect(btn.dataset.type));
    });
  }
  renderPaletteItem(component) {
    const el = document.createElement("div");
    el.className = "palette-item";
    el.setAttribute("role", "button");
    el.setAttribute("tabindex", "0");
    el.innerHTML = `
      <div><strong>${component.name}</strong>
      <small>⚡ ${component.power} W · 🌡️ heat ${component.heat} · ₹${component.cost}</small></div>
      <span aria-hidden="true">➕</span>`;
    el.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); el.click(); } });
    return el;
  }
  renderSlot(slotDef) {
    const info = slotInfo(slotDef.slot);
    const el = document.createElement("div");
    el.className = `slot ${slotDef.required ? "slot-required" : "slot-extra"}`;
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
  fillSlot(slotEl, component) {
    const info = slotInfo(slotEl.dataset.slot);
    slotEl.classList.add("filled");
    slotEl.classList.remove("error", "missing", "target");
    slotEl.setAttribute("aria-label", `${info.label}: ${component.name}. Tap to change.`);
    slotEl.innerHTML = `
      <span class="slot-icon" aria-hidden="true">${info.icon}</span>
      <span class="slot-text"><span class="slot-label">${info.label}</span>
      <strong>${component.name}</strong>
      <small>₹${component.cost} · ${component.power} W</small></span>
      <button class="slot-remove" type="button" title="Remove ${info.label}" aria-label="Remove ${info.label}">✕</button>`;
  }
  markSlotError(slotEl) { slotEl.classList.add("error"); }
  emptySlot(slotEl) {
    const info = slotInfo(slotEl.dataset.slot);
    slotEl.classList.remove("filled", "error");
    slotEl.setAttribute("aria-label", `${info.label}, empty. Tap to choose a part.`);
    slotEl.innerHTML = this.#emptySlotHTML(slotEl.dataset.slot);
  }
  renderStatChip(label, value, level = "ok") {
    const el = document.createElement("div");
    el.className = `stat-chip ${level !== "ok" ? level : ""}`;
    el.innerHTML = `<span class="label">${label}</span><span class="val">${value}</span>`;
    return el;
  }
}
