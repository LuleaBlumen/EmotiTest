// ===========================================================
// EmotiOS – Global Startup Script
// Modern Modular Version
// ===========================================================
//
// Startet ALLE Systeme:
//  - Window Manager
//  - Drag System
//  - Menu System
//  - Desktop Controller
//  - Emoti KI (Personality.js)
//  - Update System
//
// KEINE KI-Logik selbst – nur Initialisierung.
// ===========================================================


window.addEventListener("DOMContentLoaded", () => {

  // --------------------------------------------
  // UI INITIALISIEREN
  // --------------------------------------------
  if (window.EmotiWindows)       EmotiWindows.windows = {}; // Safety
  if (window.EmotiDragSystem)    EmotiDragSystem.init();
  if (window.EmotiMenuSystem)    EmotiMenuSystem.init();

  // Desktop Controller starten (Icons, Avatar, Power, Update)
  if (typeof initIconClicks === "function")      initIconClicks();
  if (typeof initStartMenu === "function")       initStartMenu();
  if (typeof initTaskbarButtons === "function")  initTaskbarButtons();
  if (typeof initEmotiAvatar === "function")     initEmotiAvatar();
  if (typeof initUpdateButton === "function")    initUpdateButton();


  // --------------------------------------------
  // EMOTIOS LADEN
  // --------------------------------------------
  window.emoti = new Emoti();


  // --------------------------------------------
  // UPDATE-SYSTEM: Post-Update Hinweis anzeigen
  // --------------------------------------------
  if (window.EmotiUpdateSystem) {
    EmotiUpdateSystem.showPostUpdateMessage(window.emoti);
  }

});
