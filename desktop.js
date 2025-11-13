// ===========================================================
// EmotiOS – Desktop Controller
// Clean & Modular Version
// ===========================================================
//
// Steuert:
//   - Desktop Icons
//   - Fenster öffnen
//   - Emoti-Avatar Interaktionen
//   - Taskbar / Startmenü
//   - Power Buttons (Sleep / Restart / Shutdown)
//   - Update Button
//
// KEINE KI-Logik, KEIN Bluescreen, KEIN Care-System.
// Alles wird sauber an Core-Module delegiert.
//
// ===========================================================


document.addEventListener("DOMContentLoaded", () => {

  // ---------------------------------------------------------
  // Desktop-Initialisierung
  // ---------------------------------------------------------
  initDragSystem();
  initIconClicks();
  initStartMenu();
  initTaskbarButtons();
  initEmotiAvatar();
  initUpdateButton();

});



// ==========================================================
//  DRAG SYSTEM
// ==========================================================
function initDragSystem() {
  if (window.EmotiDragSystem) {
    EmotiDragSystem.init();
  }
}



// ==========================================================
//  ICON-KLICKS (Desktop Icons)
// ==========================================================
function initIconClicks() {

  // Alle Icons haben die Klasse "desktop-icon"
  document.querySelectorAll(".desktop-icon").forEach(icon => {

    const id = icon.dataset.window;
    if (!id) return;

    icon.addEventListener("dblclick", () => {
      EmotiWindows.open(id);
    });

  });
}



// ==========================================================
//  STARTMENÜ öffnen / schließen
// ==========================================================
function initStartMenu() {

  const startBtn = document.getElementById("startButton");
  const startMenu = document.getElementById("startMenu");

  if (!startBtn || !startMenu) return;

  startBtn.addEventListener("click", () => {
    startMenu.classList.toggle("visible");
  });

  // Schließen beim Klick außerhalb
  document.body.addEventListener("click", (e) => {
    if (!startMenu.contains(e.target) && e.target !== startBtn) {
      startMenu.classList.remove("visible");
    }
  });
}



// ==========================================================
//  POWER BUTTONS (Sleep, Restart, Shutdown)
// ==========================================================
function initTaskbarButtons() {

  const sleepBtn   = document.getElementById("sleepBtnMenu");
  const restartBtn = document.getElementById("restartBtnMenu");
  const shutBtn    = document.getElementById("shutdownBtnMenu");

  if (sleepBtn) {
    sleepBtn.addEventListener("click", () => {
      window.emoti?.startSleep();
    });
  }

  if (restartBtn) {
    restartBtn.addEventListener("click", () => {
      window.emoti?.restart();
    });
  }

  if (shutBtn) {
    shutBtn.addEventListener("click", () => {
      window.emoti?.shutdown();
    });
  }
}



// ==========================================================
//  EMOTI AVATAR (KLICK)
– ==========================================================
function initEmotiAvatar() {
  const avatar = document.getElementById("emotiFace");
  if (!avatar) return;

  avatar.addEventListener("click", () => {
    window.emoti?.interact("talk");
  });
}



// ==========================================================
//  UPDATE BUTTON
// ==========================================================
function initUpdateButton() {

  const updateBtn = document.getElementById("updateBtn");
  if (!updateBtn) return;

  updateBtn.addEventListener("click", () => {
    EmotiUpdateSystem.manualCheck(window.emoti);
  });
}
