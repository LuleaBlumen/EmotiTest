// ===========================================================
// EmotiOS – CareSystem Modul
// Deep Clean & Modular Version
// ===========================================================
//
// Diese Datei ersetzt das komplette alte startCareSystem().
// Sie steuert:
//  - Werteverlust
//  - Temperaturverhalten
//  - Gesundheitswarnungen
//  - automatische Glitches
//  - Bluescreen-Trigger
//  - tägliches Memory-Fading
//
// Nichts an der Logik wurde verändert – nur optimiert & strukturiert.
// ===========================================================



// -----------------------------------------------------------
//  Hauptstartfunktion (wird in personality.js gebunden)
// -----------------------------------------------------------
const EmotiCareSystem = {

  start() {

    // Einmal täglich Memory verblassen
    if (typeof EmotiMemory?.fadeDaily === "function") {
      EmotiMemory.fadeDaily();
    }

    // Alle 5 Sekunden Werte aktualisieren
    setInterval(() => this._tick(), 5000);

  },


  // ---------------------------------------------------------
  //  Ein einzelner TICK des Care-Systems (alle 5 Sekunden)
  // ---------------------------------------------------------
  _tick() {

    if (this._isLocked()) return;

    const c = this.care;
    const emo = this.emotion;

    // Humor-Modifier (wie im Original)
    const kMod = (emo === "Lustig") ? 0.9 : 1;
    const aMod = (emo === "Lustig") ? 0.9 : 1;


    // =======================================================
    //  NATÜRLICHER WERTEVERFALL
    // =======================================================
    c.energie        -= Math.random() * 1.2 * kMod;
    c.kommunikation  -= Math.random() * 1.5 * aMod;
    c.anerkennung    -= Math.random() * 1.3 * aMod;
    c.interaktion    -= Math.random() * 5.1;
    c.ordnung        -= Math.random() * 0.7;
    c.sicherheit     -= Math.random() * 0.6;
    c.gesundheit     -= Math.random() * 0.2;

    // Temperatur steigt immer leicht
    c.temperatur     += Math.random() * 0.7;


    // Werte begrenzen
    this._clampValues(c);


    // =======================================================
    //  Folgeschäden
    // =======================================================
    if (c.sicherheit <= 0) {
      c.gesundheit = Math.max(c.gesundheit - 5, 0);
    }


    // =======================================================
    //  VISUELLE WARNUNGEN / GLITCHES / FILTER
    // =======================================================
    this._applyWarnings(c);


    // =======================================================
    //  BLUESCREEN-BEDINGUNGEN
    // =======================================================
    if (c.gesundheit <= 0) {
      this._triggerAfterGlitch("infection");
      return;
    }

    if (c.energie <= 0) {
      this.triggerBluescreen("energy");
      return;
    }

    if (c.ordnung <= 0) {
      this.triggerBluescreen("order");
      return;
    }

    if (c.temperatur >= 100) {
      this.triggerBluescreen("overheat");
      return;
    }


    // Werteanzeige aktualisieren
    this.updateStatusWindow?.();
    this.updateEmotion?.();
    this.updateEmotionDisplay?.();
  },



  // ---------------------------------------------------------
  //  Prüfen ob Emoti im Lock/Crash/Sleep/Restart ist
  // ---------------------------------------------------------
  _isLocked() {
    return (
      this.isSleeping ||
      this.isRestarting ||
      this.isCrashed ||
      this.isRecovering ||
      this.isShutdown
    );
  },



  // ---------------------------------------------------------
  //  Werte begrenzen (clamping)
  // ---------------------------------------------------------
  _clampValues(c) {
    Object.keys(c).forEach(key => {
      const max = (key === "temperatur") ? 120 : 100;
      c[key] = Math.max(0, Math.min(max, c[key]));
    });
  },



  // ---------------------------------------------------------
  //  Warn-Effekte / Glitches / Filter
  // ---------------------------------------------------------
  _applyWarnings(c) {

    // 40–25%
    if (c.gesundheit < 40 && c.gesundheit >= 25) {
      document.body.style.filter = "hue-rotate(10deg) contrast(110%)";
      setTimeout(() => document.body.style.filter = "", 2500);
    }

    // 25–10%
    else if (c.gesundheit < 25 && c.gesundheit >= 10) {
      document.body.style.animation = "glitchEffect 0.15s infinite";
      setTimeout(() => document.body.style.animation = "", 2000);
    }

    // 10–1%
    else if (c.gesundheit < 10 && c.gesundheit > 0) {
      document.body.style.animation = "glitchEffect 0.08s infinite";
      document.body.style.filter = "invert(100%) contrast(200%)";
      setTimeout(() => {
        document.body.style.animation = "";
        document.body.style.filter = "";
      }, 3000);
    }
  },



  // ---------------------------------------------------------
  //  Für Gesundheits-0 Fälle: erst Glitch, dann Bluescreen
  // ---------------------------------------------------------
  _triggerAfterGlitch(type) {
    document.body.style.animation = "glitchEffect 0.05s infinite";

    setTimeout(() => {
      document.body.style.animation = "";
      this.triggerBluescreen(type);
    }, 3000);
  }

};



// -----------------------------------------------------------
//  EXPORT
// -----------------------------------------------------------
window.EmotiCareSystem = EmotiCareSystem;
