// ===========================================================
// EmotiOS – Menu System
// Startmenü + Kontextmenü
// Clean, Modular, No Spaghetti
// ===========================================================
//
// Steuert:
//   - Startmenü (Taskbar)
//   - Kontextmenü (Rechtsklick auf Desktop)
//   - Menü-Aktionen (Fenster öffnen, Power-Buttons)
// ===========================================================


const EmotiMenuSystem = {

  startMenu: null,
  contextMenu: null,
  startButton: null,


  // ---------------------------------------------------------
  // Initialisieren
  // ---------------------------------------------------------
  init() {

    this.startMenu   = document.getElementById("startMenu");
    this.contextMenu = document.getElementById("contextMenu");
    this.startButton = document.getElementById("startButton");

    this._initStartMenu();
    this._initContextMenu();
    this._initGlobalClose();
    this._initMenuActions();
  },



  // ---------------------------------------------------------
  // STARTMENÜ
  // ---------------------------------------------------------
  _initStartMenu() {

    if (!this.startButton || !this.startMenu) return;

    // Startbutton klick → Menü toggeln
    this.startButton.addEventListener("click", (e) => {
      e.stopPropagation(); 
      this.startMenu.classList.toggle("visible");
    });
  },



  // ---------------------------------------------------------
  // KONTEXTMENÜ (Rechtsklick auf Desktop)
  // ---------------------------------------------------------
  _initContextMenu() {

    if (!this.contextMenu) return;

    document.addEventListener("contextmenu", (e) => {

      // Nur wenn man NICHT auf ein Fenster klickt
      if (e.target.closest(".emoti-window")) return;

      e.preventDefault();

      const x = e.clientX;
      const y = e.clientY;

      this.contextMenu.style.left = x + "px";
      this.contextMenu.style.top  = y + "px";
      this.contextMenu.classList.add("visible");
    });
  },



  // ---------------------------------------------------------
  // Menü schließen bei Klick außerhalb
  // ---------------------------------------------------------
  _initGlobalClose() {

    document.addEventListener("click", (e) => {

      // Nicht schließen, wenn man Startmenü klickt
      if (e.target.closest("#startMenu") || e.target.closest("#startButton")) return;

      if (this.startMenu) this.startMenu.classList.remove("visible");
      if (this.contextMenu) this.contextMenu.classList.remove("visible");
    });

  },



  // ---------------------------------------------------------
  // Aktionen in beiden Menüs
  // ---------------------------------------------------------
  _initMenuActions() {
    document.body.addEventListener("click", (e) => {

      const item = e.target.closest("[data-open]");
      if (item) {
        const winId = item.dataset.open;
        EmotiWindows.open(winId);
      }

      const power = e.target.closest("[data-power]");
      if (power) {
        const type = power.dataset.power;

        if (type === "sleep")   window.emoti?.startSleep();
        if (type === "restart") window.emoti?.restart();
        if (type === "shutdown") window.emoti?.shutdown();
      }

    });
  }

};



// -----------------------------------------------------------
// EXPORT
// -----------------------------------------------------------
window.EmotiMenuSystem = EmotiMenuSystem;
