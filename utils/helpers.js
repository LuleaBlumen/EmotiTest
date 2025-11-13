// ===========================================================
// EmotiOS – Helper Functions
// Deep Clean & Modular Version
// ===========================================================
//
// Kleine, generische Hilfsfunktionen für das ganze Projekt.
// Keine Logik, keine Emotionen, keine Abhängigkeiten.
// ===========================================================


// -----------------------------------------------------------
// Wert in Bereich begrenzen
// -----------------------------------------------------------
function clamp(value, min, max) {
  return Math.max(min, Math.min(max, value));
}


// -----------------------------------------------------------
// Zufalls-Element aus einer Liste
// -----------------------------------------------------------
function pickRandom(list) {
  if (!Array.isArray(list) || list.length === 0) return null;
  return list[Math.floor(Math.random() * list.length)];
}


// -----------------------------------------------------------
// Zufallszahl im Bereich
// -----------------------------------------------------------
function rand(min, max) {
  return Math.random() * (max - min) + min;
}


// -----------------------------------------------------------
// Warten (async)
// -----------------------------------------------------------
function wait(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}


// -----------------------------------------------------------
// Sicher Text ersetzen (${name})
// -----------------------------------------------------------
function replaceUserName(str, name) {
  if (typeof str !== "string") return "";
  return str.replace(/\$\{name\}/g, name || "User");
}


// -----------------------------------------------------------
// EXPORT
// -----------------------------------------------------------
window.EmotiHelpers = {
  clamp,
  pickRandom,
  rand,
  wait,
  replaceUserName
};
