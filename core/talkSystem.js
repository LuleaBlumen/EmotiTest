// ===========================================================
// EmotiOS – Talk System
// Deep Clean & Modular Version
// ===========================================================
//
// Dieses Modul ersetzt:
//  - startNeedTalk()
//  - startEmotionTalk()
//  - alle "Talk"-Intervalle aus der alten personality.js
//
// Nichts an der Logik wurde verändert:
//  - gleiche Trigger
//  - gleiche Zeitabstände
//  - gleiche Dialoge aus dialoge.js
//
// ===========================================================


const EmotiTalkSystem = {

  // ---------------------------------------------------------
  //  NEED TALK – Emoti meldet sich, wenn Werte niedrig sind
  // ---------------------------------------------------------
  startNeed() {

    setInterval(() => {

      if (this._isLocked()) return;

      const c = this.care;

      // Check: Ist wirklich ein Zustand kritisch?
      if (
        c.energie < 25 ||
        c.kommunikation < 25 ||
        c.anerkennung < 25 ||
        c.interaktion < 25 ||
        c.ordnung < 25 ||
        c.sicherheit < 25 ||
        c.gesundheit < 25
      ) {
        this._sayNeedTalk();
      }

    }, 25000); // alle 25 Sekunden wie im Original
  },


  // ---------------------------------------------------------
  //  EMOTION TALK – Emoti kommentiert seine Stimmung
  // ---------------------------------------------------------
  startEmotion() {
    setInterval(() => {

      if (this._isLocked()) return;

      const emo = this.emotion;
      const arr = emotionTalk?.[emo];

      if (arr && Array.isArray(arr)) {
        const t = arr[Math.floor(Math.random() * arr.length)];
        this.typeText(t);
      }

    }, 35000); // wie im Original (ca. 35 Sekunden)
  },


  // ---------------------------------------------------------
  //  NeedTalk - Auswahl eines passenden Satzes
  // ---------------------------------------------------------
  _sayNeedTalk() {

    const emo = this.emotion;
    const c = this.care;

    const list = [];

    // Je nach Zustand passende Talk-Kategorien füllen
    if (c.energie < 25 && needTalk.energy) {
      list.push(...needTalk.energy);
    }

    if (c.kommunikation < 25 && needTalk.communication) {
      list.push(...needTalk.communication);
    }

    if (c.anerkennung < 25 && needTalk.recognition) {
      list.push(...needTalk.recognition);
    }

    if (c.interaktion < 25 && needTalk.interaction) {
      list.push(...needTalk.interaction);
    }

    if (c.ordnung < 25 && needTalk.order) {
      list.push(...needTalk.order);
    }

    if (c.sicherheit < 25 && needTalk.security) {
      list.push(...needTalk.security);
    }

    if (c.gesundheit < 25 && needTalk.health) {
      list.push(...needTalk.health);
    }

    if (list.length === 0) return;

    const msg = list[Math.floor(Math.random() * list.length)];
    this.typeText(msg);
  },


  // ---------------------------------------------------------
  //  Ob Emoti sprechen DARF – Sperrzustände
  // ---------------------------------------------------------
  _isLocked() {
    return (
      this.isSleeping ||
      this.isRestarting ||
      this.isCrashed ||
      this.isRecovering ||
      this.isShutdown
    );
  }

};


// -----------------------------------------------------------
// EXPORT
// -----------------------------------------------------------
window.EmotiTalkSystem = EmotiTalkSystem;
