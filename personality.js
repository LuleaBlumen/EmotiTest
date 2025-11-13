// ===========================================================
// EmotiOS Personality System
// FINAL, Modern Modular Version
// ===========================================================
//
// Diese Datei verbindet ALLE Module:
//  - Interact (Buttons / Aktionen)
//  - Emotion Engine
//  - Care System (Werteverfall)
//  - Talk System
//  - Bluescreen
//  - Humor Meter
//  - Power System (Sleep/Restart/Shutdown)
//  - Statusfenster-Updates
//
// KEINE UI-Logik. KEINE Fenster. KEINE Spiele.
//
// ===========================================================


class Emoti {

  constructor() {

    // -------------------------------------------------------
    // Grundwerte (Care-System)
    // -------------------------------------------------------
    this.care = {
      energie:       100,
      kommunikation: 50,
      anerkennung:   50,
      interaktion:   50,
      ordnung:       100,
      sicherheit:    100,
      gesundheit:    100,
      temperatur:    10
    };

    // Emotion & Zeit
    this.emotion = "Neutral";
    this.lastInteraction = Date.now();


    // -------------------------------------------------------
    // MODULE VERBINDEN (damit this == Emoti bleibt)
    // -------------------------------------------------------
    this.interact            = EmotiInteract.bind(this);
    this.updateEmotion       = EmotiEmotionEngine.update.bind(this);
    this.updateEmotionDisplay = this._updateEmotionDisplay.bind(this);
    this.startCareSystem     = EmotiCareSystem.start.bind(this);
    this.startNeedTalk       = EmotiTalkSystem.startNeed.bind(this);
    this.startEmotionTalk    = EmotiTalkSystem.startEmotion.bind(this);
    this.triggerBluescreen   = EmotiBluescreen.trigger.bind(this);

    this.startSleep          = EmotiPowerSystem.startSleep.bind(this);
    this.restart             = EmotiPowerSystem.restart.bind(this);
    this.shutdown            = EmotiPowerSystem.shutdown.bind(this);

    // Humor (kein bind, weil Objekt)
    this.humor               = EmotiHumorMeter;


    // -------------------------------------------------------
    // INITIALISIERUNG
    // -------------------------------------------------------
    this.startCareSystem();

    setTimeout(() => this.startNeedTalk(),    30000);
    setTimeout(() => this.startEmotionTalk(), 30000);
  }



  // ==========================================================
  // UI FUNKTIONEN
  // ==========================================================

  // Textausgabe
  typeText(text) {
    const el = document.getElementById("typedText");
    if (!el) return;
    el.innerHTML = text;
  }


  // Emoti-Gesicht aktualisieren
  _updateEmotionDisplay() {
    const face = document.getElementById("emotiFace");
    if (!face) return;
    face.dataset.emotion = this.emotion;
  }


  // Statusfenster aktualisieren, falls offen
  updateStatusWindow() {
    if (window.EmotiStatusWindow) {
      EmotiStatusWindow.update();
    }
  }

}



// ===========================================================
// GLOBALER START
// ===========================================================

window.addEventListener("load", () => {

  // Emoti erzeugen
  window.emoti = new Emoti();

  // Post-Update-Hinweis (nach Auto-Update)
  if (window.EmotiUpdateSystem) {
    EmotiUpdateSystem.showPostUpdateMessage(window.emoti);
  }

});
