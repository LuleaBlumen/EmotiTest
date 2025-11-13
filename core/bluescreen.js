// ===========================================================
// EmotiOS – Bluescreen & Crash System
// Deep Clean & Modular Version
// ===========================================================
//
// Dieses Modul ersetzt:
//   - triggerBluescreen()
//   - alle alten Chaos-Glitch-Reset-Crash-Funktionen
//
// Logik bleibt identisch:
//   energy     → Energie 0
//   order      → Ordnung 0
//   overheat   → Temperatur >= 100
//   infection  → Gesundheit 0
//
// ===========================================================


const EmotiBluescreen = {

  // ---------------------------------------------------------
  //  Bluescreen auslösen
  // ---------------------------------------------------------
  trigger(type) {

    if (this.isCrashed || this.isRestarting || this.isRecovering) return;

    this.isCrashed = true;

    // Körper einfrieren
    document.body.style.animation = "";
    document.body.style.filter = "";

    // Bluescreen-Fenster erzeugen
    const overlay = this._createOverlay(type);
    document.body.appendChild(overlay);

    // Nach kurzer Zeit Neustart vorbereiten
    setTimeout(() => this._rebootSequence(type, overlay), 2600);
  },



  // ---------------------------------------------------------
  //  Bluescreen-Fenster erstellen
  // ---------------------------------------------------------
  _createOverlay(type) {

    const messages = this._getBluescreenText(type);

    const div = document.createElement("div");
    div.className = "emoti-bluescreen";
    div.innerHTML = `
      <div class="bluescreen-window">
        <h1>KEIN SIGNAL</h1>
        <p>${messages.title}</p>
        <p style="margin-top:12px;font-size:13px;color:#ccc;">
          ${messages.desc}
        </p>
        <div class="bs-loader"></div>
      </div>
    `;

    return div;
  },



  // ---------------------------------------------------------
  //  Texte zu einem Bluescreen-Typ holen
  // ---------------------------------------------------------
  _getBluescreenText(type) {

    const talk = bluescreenTalk || {};

    const fallback = {
      title: "Systemfehler.",
      desc: "Unbekannter Fehler. Neustart erforderlich."
    };

    if (!talk[type]) return fallback;

    const arr = talk[type];
    if (!Array.isArray(arr) || arr.length === 0) return fallback;

    const line = arr[Math.floor(Math.random() * arr.length)];

    return { title: line, desc: "System wird neu gestartet…" };
  },



  // ---------------------------------------------------------
  //  Reboot einleiten
  // ---------------------------------------------------------
  _rebootSequence(type, overlay) {

    this.isRestarting = true;

    // Text ändern
    const wnd = overlay.querySelector(".bluescreen-window");
    if (wnd) {
      wnd.innerHTML = `
        <h1>REBOOT</h1>
        <p>System wird wiederhergestellt…</p>
        <div class="bs-loader"></div>
      `;
    }

    // Werte resetten – exakt wie in deiner alten Logik
    this._repairStatsAfterCrash(type);

    // Nach kurzer Zeit Overlay entfernen
    setTimeout(() => {
      overlay.remove();
      this.isCrashed = false;
      this.isRestarting = false;
      this.isRecovering = false;

      // Emoti wiederbeleben
      this.typeText("System neu gestartet.");
      this.updateEmotion();
      this.updateEmotionDisplay();
      this.updateStatusWindow();

    }, 2300);
  },



  // ---------------------------------------------------------
  //  Werte nach Crash reparieren (identisch wie früher)
  // ---------------------------------------------------------
  _repairStatsAfterCrash(type) {

    const c = this.care;

    switch (type) {

      case "energy":
        c.energie = 60;
        c.gesundheit = Math.max(c.gesundheit - 10, 0);
        break;

      case "order":
        c.ordnung = 60;
        c.energie = Math.min(c.energie + 20, 100);
        break;

      case "overheat":
        c.temperatur = 40;
        c.gesundheit = Math.max(c.gesundheit - 20, 0);
        break;

      case "infection":
        c.gesundheit = 60;
        c.sicherheit = Math.max(c.sicherheit - 20, 0);
        break;

      default:
        // Fallback
        c.energie = Math.max(c.energie, 50);
    }
  }

};



// -----------------------------------------------------------
// EXPORT
// -----------------------------------------------------------
window.EmotiBluescreen = EmotiBluescreen;
