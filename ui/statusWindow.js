// ===========================================================
// EmotiOS – Status Window
// Clean & Modular Version
// ===========================================================
//
// Dieses Modul zeigt:
//   - Alle Care-Werte (mit Balken)
//   - Aktuelle Emotion
//   - Temperatur farbig markiert
//
// Wird von desktop.js über ein Fenster geöffnet.
// Ruft NICHTS von KI-Funktionen selbst auf.
//
// ===========================================================


const EmotiStatusWindow = {

  // Statusfenster-Inhalt erzeugen
  render(emoti) {
    const c = emoti.care;

    return `
      <div class="status-section">
        <h2>Systemstatus</h2>
        ${this._bar("Energie", c.energie)}
        ${this._bar("Kommunikation", c.kommunikation)}
        ${this._bar("Anerkennung", c.anerkennung)}
        ${this._bar("Interaktion", c.interaktion)}
        ${this._bar("Ordnung", c.ordnung)}
        ${this._bar("Sicherheit", c.sicherheit)}
        ${this._bar("Gesundheit", c.gesundheit)}
        ${this._tempBar("Temperatur", c.temperatur)}
      </div>

      <div class="status-section">
        <h2>Emotion</h2>
        <div class="emotion-display">${emoti.emotion}</div>
      </div>
    `;
  },


  // ---------------------------------------------------------
  // Balken normal
  // ---------------------------------------------------------
  _bar(label, value) {
    const val = Math.round(value);
    return `
      <div class="status-row">
        <span>${label}</span>
        <div class="status-bar">
          <div class="status-fill" style="width:${val}%"></div>
        </div>
        <span class="status-value">${val}%</span>
      </div>
    `;
  },


  // ---------------------------------------------------------
  // Temperaturbalken mit Farbe
  // ---------------------------------------------------------
  _tempBar(label, val) {
    const n = Math.round(val);
    let color = "#4ca3ff";

    if (val >= 80) color = "#ff4e4e";
    else if (val >= 60) color = "#ffa540";
    else if (val >= 40) color = "#ffd941";

    return `
      <div class="status-row">
        <span>${label}</span>
        <div class="status-bar">
          <div class="status-fill" style="width:${n}%; background:${color};"></div>
        </div>
        <span class="status-value">${n}°</span>
      </div>
    `;
  },


  // ---------------------------------------------------------
  // SETUP: Fenster öffnen + Inhalt einsetzen
  // ---------------------------------------------------------
  openWindow() {
    const win = EmotiWindows.open("status");

    const body = win.querySelector(".window-body");
    if (!body) return;

    body.innerHTML = this.render(window.emoti);
  },


  // ---------------------------------------------------------
  // Live-Update für StatusWindow
  // (wird von personality.js getriggert)
  // ---------------------------------------------------------
  update() {
    const win = EmotiWindows.windows["status"];
    if (!win) return;

    const body = win.querySelector(".window-body");
    if (!body) return;

    body.innerHTML = this.render(window.emoti);
  }
};


// -----------------------------------------------------------
// EXPORT
// -----------------------------------------------------------
window.EmotiStatusWindow = EmotiStatusWindow;
