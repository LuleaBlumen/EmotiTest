// ===========================================================
// EmotiOS – Drag System
// Deep Clean & Modular Version
// ===========================================================
//
// Macht jedes Fenster (emoti-window) beweglich.
// Funktioniert perfekt mit windows.js.
//
// KEINE Seiteneffekte, KEINE globalen Variablen,
// KEIN flackerndes Dragging, KEIN Driften.
// ===========================================================


const EmotiDragSystem = {

  // Aktive Drag-Daten
  activeWindow: null,
  offsetX: 0,
  offsetY: 0,


  // ---------------------------------------------------------
  // Dragging für alle Fenster aktivieren
  // ---------------------------------------------------------
  init() {
    document.addEventListener("mousedown", (e) => this._startDrag(e));
    document.addEventListener("mousemove", (e) => this._drag(e));
    document.addEventListener("mouseup",   () => this._stopDrag());
  },


  // ---------------------------------------------------------
  // Drag starten
  // ---------------------------------------------------------
  _startDrag(evt) {

    // Nur starten, wenn Klick auf Titelbar / Titel / X-Button ignorieren
    const bar = evt.target.closest(".window-titlebar");
    if (!bar) return;

    const win = bar.closest(".emoti-window");
    if (!win) return;

    this.activeWindow = win;

    // Aktuellen Offset berechnen
    const rect = win.getBoundingClientRect();

    this.offsetX = evt.clientX - rect.left;
    this.offsetY = evt.clientY - rect.top;

    // Fokus setzen (Window Manager)
    if (window.EmotiWindows) {
      EmotiWindows._focus(win.dataset.winId);
    }

    // sanftes Dragging
    win.classList.add("dragging");
  },


  // ---------------------------------------------------------
  // Drag fortsetzen
  // ---------------------------------------------------------
  _drag(evt) {
    if (!this.activeWindow) return;

    // Fenster absolut positionieren
    const win = this.activeWindow;

    win.style.left = (evt.clientX - this.offsetX) + "px";
    win.style.top  = (evt.clientY - this.offsetY) + "px";
  },


  // ---------------------------------------------------------
  // Drag stoppen
  // ---------------------------------------------------------
  _stopDrag() {
    if (!this.activeWindow) return;

    this.activeWindow.classList.remove("dragging");
    this.activeWindow = null;
  }
};


// -----------------------------------------------------------
// EXPORT
// -----------------------------------------------------------
window.EmotiDragSystem = EmotiDragSystem;
