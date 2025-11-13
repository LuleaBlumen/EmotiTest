// ===========================================================
// EmotiOS – Power System
// Sleep Mode / Restart / Shutdown
// Deep Clean & Modular Version
// ===========================================================
//
// Dieses Modul ersetzt:
//  - startSleepMode()
//  - exitSleepMode()
//  - restartSystem()
//  - shutdownSystem()
//  - alle Locks und Sperr-Zustände
//
// Verhalten bleibt identisch wie im alten Code.
// ===========================================================


const EmotiPowerSystem = {

  // ---------------------------------------------------------
  //  SLEEP MODE
  // ---------------------------------------------------------
  startSleep() {
    if (this.isSleeping || this.isRestarting || this.isShutdown) return;

    this.isSleeping = true;
    this.typeText("Schlafmodus aktiviert…");

    // UI abdunkeln
    document.body.classList.add("emoti-sleep");

    // Werte stabilisieren
    this.care.energie = Math.min(this.care.energie + 30, 100);
    this.care.gesundheit = Math.min(this.care.gesundheit + 20, 100);

    // Nach 4 Sekunden aufwachen
    setTimeout(() => this.exitSleep(), 4000);
  },


  exitSleep() {
    this.isSleeping = false;
    document.body.classList.remove("emoti-sleep");
    this.typeText("Aufgewacht.");

    this.updateEmotion();
    this.updateEmotionDisplay();
    this.updateStatusWindow();
  },


  // ---------------------------------------------------------
  //  RESTART
  // ---------------------------------------------------------
  restart() {
    if (this.isRestarting || this.isShutdown) return;

    this.isRestarting = true;

    this.typeText("System wird neu gestartet…");

    document.body.classList.add("emoti-restart");

    // Werte "frisch" wie beim alten Code
    this.care.energie = Math.max(this.care.energie, 40);
    this.care.ordnung = Math.max(this.care.ordnung, 50);

    setTimeout(() => {
      document.body.classList.remove("emoti-restart");

      this.isRestarting = false;
      this.typeText("Neustart abgeschlossen.");

      this.updateEmotion();
      this.updateEmotionDisplay();
      this.updateStatusWindow();

    }, 3000);
  },


  // ---------------------------------------------------------
  //  SHUTDOWN
  // ---------------------------------------------------------
  shutdown() {
    if (this.isShutdown) return;

    this.isShutdown = true;

    this.typeText("Fahre herunter…");

    document.body.classList.add("emoti-shutdown");

    setTimeout(() => {
      this.typeText("Offline.");
    }, 2000);
  },


  // ---------------------------------------------------------
  //  Sperren prüfen (für andere Module)
  // ---------------------------------------------------------
  isLocked() {
    return (
      this.isSleeping ||
      this.isRestarting ||
      this.isShutdown ||
      this.isCrashed ||
      this.isRecovering
    );
  }

};


// -----------------------------------------------------------
// EXPORT
// -----------------------------------------------------------
window.EmotiPowerSystem = EmotiPowerSystem;
