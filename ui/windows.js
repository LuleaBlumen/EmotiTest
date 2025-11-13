// ===========================================================
// EmotiOS – Window Manager
// Deep Clean & Modular Version
// ===========================================================
//
// Dieses Modul übernimmt das komplette Fenster-Handling,
// das früher in desktop.js verteilt war:
//
//  - Öffnen / Schließen
//  - Fokus setzen (Z-Index)
//  - Vorhandene Fenster wieder aktivieren statt neu erstellen
//  - Einheitliche UI-Klassen ("window", "window-body", etc.)
//
// Draggable-Funktion kommt als optionales Modul (dragSystem.js).
//
// ===========================================================


const EmotiWindowManager = {

  windows: {},          // Map: id → DOM Element
  zCounter: 100,        // Basis für Z-Index
  activeWindow: null,   // ID des aktuell aktiven Fensters



  // ---------------------------------------------------------
  // Fenster öffnen (oder aktivieren, wenn es schon existiert)
  // ---------------------------------------------------------
  open(id) {

    // Wenn Fenster schon existiert → Fokus setzen
    if (this.windows[id]) {
      this._focus(id);
      this.windows[id].style.display = "block";
      return this.windows[id];
    }

    // Neues Fenster erstellen
    const win = this._createWindow(id);
    this.windows[id] = win;

    document.body.appendChild(win);
    this._focus(id);

    return win;
  },



  // ---------------------------------------------------------
  // Fenster schließen
  // ---------------------------------------------------------
  close(id) {
    const win = this.windows[id];
    if (!win) return;

    win.style.display = "none";

    // Fokus entfernen
    if (this.activeWindow === id) {
      this.activeWindow = null;
    }
  },



  // ---------------------------------------------------------
  // Z-Index verwalten
  // ---------------------------------------------------------
  _focus(id) {

    const win = this.windows[id];
    if (!win) return;

    this.zCounter++;
    win.style.zIndex = this.zCounter;

    this.activeWindow = id;

    // Optional: visuelle Markierung
    win.classList.add("active-window");

    // Andere Fenster deaktivieren
    for (const key in this.windows) {
      if (key !== id) {
        this.windows[key].classList.remove("active-window");
      }
    }
  },



  // ---------------------------------------------------------
  // Standard-Fenster erstellen
  // ---------------------------------------------------------
  _createWindow(id) {

    const win = document.createElement("div");
    win.className = "emoti-window";
    win.dataset.winId = id;

    win.style.zIndex = ++this.zCounter;

    win.innerHTML = `
      <div class="window-titlebar">
        <span class="window-title">${id}</span>
        <button class="window-close">X</button>
      </div>

      <div class="window-body" id="${id}-body">
        <!-- Inhalt wird später gesetzt -->
      </div>
    `;

    // Schließen-Button verdrahten
    win.querySelector(".window-close").addEventListener("click", () => {
      this.close(id);
    });

    // Aktivieren beim Klicken
    win.addEventListener("mousedown", () => {
      this._focus(id);
    });

    return win;
  }

};



// -----------------------------------------------------------
// EXPORT
// -----------------------------------------------------------
window.EmotiWindows = EmotiWindowManager;
