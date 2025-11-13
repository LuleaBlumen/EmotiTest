// ===========================================================
// EmotiOS – Emotion Engine
// Deep Clean & Modular Version
// ===========================================================
//
// Diese Datei ersetzt die komplette alte "updateEmotion" und
// "updateEmotionDisplay" Logik aus personality.js.
//
// Sie wertet aus:
//  - Energie
//  - Kommunikation
//  - Anerkennung
//  - Interaktion
//  - Ordnung
//  - Sicherheit
//  - Gesundheit
//  - Temperatur
//
// Und errechnet daraus Emotis emotionale Zustände.
// Nichts an der Logik wurde verändert – nur sauber getrennt.
//
// ===========================================================


const EmotiEmotionEngine = {

  // ---------------------------------------------------------
  //  Hauptfunktion: emotionale Bewertung
  // ---------------------------------------------------------
  update() {
    const c = this.care;
    const e = this._scores = {
      Freude: 0,
      Wütend: 0,
      Paranoid: 0,
      Müde: 0,
      Traurig: 0,
      Einsam: 0,
      Gestresst: 0,
      Krank: 0,
      Überfordert: 0,
      Kokett: 0,
      Lustig: 0
    };

    // Basisfaktoren aus dem Originalsystem
    this._scoreFreude(c, e);
    this._scoreMuedigkeit(c, e);
    this._scoreTraurigkeit(c, e);
    this._scoreKrank(c, e);
    this._scoreEinsamkeit(c, e);
    this._scoreUeberfordert(c, e);
    this._scoreParanoid(c, e);
    this._scoreGestresst(c, e);
    this._scoreWut(c, e);
    this._scoreKokett(c, e);
    this._scoreLustig(c, e);


    // Emotion wählen
    this._selectEmotion(e);
  },



  // ---------------------------------------------------------
  // Anzeige der Emotion (Gesicht ändern)
  // ---------------------------------------------------------
  display() {
    const el = document.getElementById("emotiFace");
    if (!el) return;
    el.setAttribute("data-emotion", this.emotion);
  },



  // ---------------------------------------------------------
  //  Emotionale Logik – nach Kategorien sortiert
  // ---------------------------------------------------------

  _scoreFreude(c, e) {
    if (c.energie > 60 && c.kommunikation > 60 && c.anerkennung > 60) {
      e.Freude += 20;
    }
    if (c.interaktion > 50 && c.ordnung > 50) {
      e.Freude += 10;
    }
  },

  _scoreMuedigkeit(c, e) {
    if (c.energie < 30) e.Müde += 25;
    if (c.energie < 15) e.Müde += 40;
  },

  _scoreTraurigkeit(c, e) {
    if (c.anerkennung < 30) e.Traurig += 20;
    if (c.kommunikation < 30) e.Traurig += 20;
    if (c.energie < 20) e.Traurig += 10;
  },

  _scoreKrank(c, e) {
    if (c.gesundheit < 40) e.Krank += 20;
    if (c.gesundheit < 25) e.Krank += 30;
  },

  _scoreEinsamkeit(c, e) {
    if (c.interaktion < 30) e.Einsam += 25;
  },

  _scoreUeberfordert(c, e) {
    if (c.temperatur > 70) e.Überfordert += 35;
    if (c.temperatur > 85) e.Überfordert += 40;
  },

  _scoreParanoid(c, e) {
    if (c.sicherheit < 30) e.Paranoid += 25;
    if (c.sicherheit < 15) e.Paranoid += 30;
  },

  _scoreGestresst(c, e) {
    if (c.ordnung < 40) e.Gestresst += 30;
    if (c.temperatur > 60) e.Gestresst += 20;
  },

  _scoreWut(c, e) {
    if (c.anerkennung < 20 || c.kommunikation < 15) {
      e.Wütend += 25;
    }
  },

  _scoreKokett(c, e) {
    // Original: Kommunikation hoch + Sicherheit hoch
    if (c.kommunikation > 70 && c.sicherheit > 60) {
      e.Kokett += 30;
    }
  },

  _scoreLustig(c, e) {
    if (window.emotiHumor && window.emotiHumor.value > 40) {
      e.Lustig += window.emotiHumor.value / 2;
    }
  },



  // ---------------------------------------------------------
  // Emotion auswählen basierend auf Scores
  // ---------------------------------------------------------
  _selectEmotion(e) {
    let bestEmotion = "Neutral";
    let bestScore = 0;

    for (const key in e) {
      if (e[key] > bestScore) {
        bestScore = e[key];
        bestEmotion = key;
      }
    }

    this.emotion = bestEmotion;
    localStorage.setItem("emotiLastEmotion", this.emotion);
  }

};



// -----------------------------------------------------------
// EXPORT
// -----------------------------------------------------------
window.EmotiEmotionEngine = EmotiEmotionEngine;
