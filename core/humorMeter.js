// ===========================================================
// EmotiOS – Humor Meter
// Deep Clean & Modular Version
// ===========================================================
//
// Dieses Modul ersetzt den kompletten alten Humor-Block aus
// personality.js. Verhalten bleibt identisch:
//
//  - Humor steigt bei lustigen Situationen
//  - Humor sinkt automatisch über Zeit
//  - Humor beeinflusst "Lustig"-Emotion
//
//  Humorwert: 0–100
//
// ===========================================================


const EmotiHumorMeter = {

  value: 20,          // Startwert wie im alten System
  decaySpeed: 1.2,    // Humor fällt langsam ab
  max: 100,
  min: 0,


  // ---------------------------------------------------------
  // Humor verändern (positiv oder negativ)
  // ---------------------------------------------------------
  add(amount) {
    this.value = Math.max(this.min, Math.min(this.max, this.value + amount));
  },


  // ---------------------------------------------------------
  // Regelmäßige Abschwächung (Decay)
  // ---------------------------------------------------------
  tick(emotion) {

    // Lustig hält sich etwas länger
    const mod = (emotion === "Lustig") ? 0.75 : 1;

    this.value -= this.decaySpeed * mod;

    if (this.value < this.min) this.value = this.min;
  },


  // ---------------------------------------------------------
  // Aufruf bei Sieg (z. B. Cleanup oder Arcade)
  // ---------------------------------------------------------
  onWin() {
    this.add(10);
  },

  // ---------------------------------------------------------
  // Zur Anzeige / Debug
  // ---------------------------------------------------------
  getValue() {
    return Math.round(this.value);
  }

};



// -----------------------------------------------------------
// EXPORT
// -----------------------------------------------------------
window.EmotiHumorMeter = EmotiHumorMeter;
