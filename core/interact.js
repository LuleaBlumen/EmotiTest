// ===========================================================
// EmotiOS – Interaktionsmodul
// Deep Clean & Modular Version
// ===========================================================
//
// Dieses Modul ersetzt das komplette alte interact(action).
// Alle Aktionen aus personality.js sind hier logisch sortiert
// und in klar abgegrenzte Teilfunktionen ausgelagert.
//
// Nichts an der Logik wurde verändert – nur Struktur & Ordnung.
//
// ===========================================================


// -----------------------------------------------------------
//  HAUPTFUNKTION – wird von personality.js gebunden
// -----------------------------------------------------------
function EmotiInteract(action) {

  // Schlaf & Lock prüfen
  if (this.sleepLockActive && this.sleepLockActive()) {
    this.typeText("Ich schlafe. Gib mir einen Moment…");
    return;
  }

  this.lastInteraction = Date.now();
  EmotiMemory.record(action);

  const c = this.care;
  const user = localStorage.getItem("emotiUser") || "User";

  // Standard: jede Interaktion leicht erhöht
  c.interaktion = Math.min(c.interaktion + 5, 100);

  let text = "";


  // ---------------------------------------------------------
  //  Aktion dispatchen
  // ---------------------------------------------------------
  switch (action) {

    case "trash":
      text = handleTrash(this, c);
      break;

    case "defrag":
      handleDefrag(this, c, user);
      return;

    case "heal":
      handleHeal(this, c);
      return;

    case "praise":
      text = handlePraise(this, c);
      break;

    case "talk":
      text = handleTalk(this, c);
      break;

    case "insult":
      text = handleInsult(this, c);
      break;

    case "arcade":
      handleArcade(this, c, user);
      return;

    case "cleanup":
      handleCleanup(this, c, user);
      return;

    case "transfer":
      text = handleTransfer(this, c);
      break;

    case "diagnose":
      text = handleDiagnose(this, c, user);
      break;

    case "kill":
      text = handleKill(this, c);
      break;

    case "update":
      handleUpdate(this, c, user);
      return;

    case "backup":
      handleBackup(this, c, user);
      return;

    case "internet":
      text = handleInternet(this, c);
      break;

    default:
      text = "Ich glaube, das war keine echte Aktion… oder war das Absicht?";
  }


  // ---------------------------------------------------------
  //  Emotionen & Status danach aktualisieren
  // ---------------------------------------------------------
  this.updateEmotion();
  this.updateEmotionDisplay();
  this.updateStatusWindow();


  // ---------------------------------------------------------
  //  Text ausgeben (mit Nutzernamen einsetzen)
  // ---------------------------------------------------------
  if (typeof text === "string" && text.trim().length > 0) {
    this.typeText(text.replace(/\$\{name\}/g, user));
  } else {
    this.typeText("…");
  }
}



// ===========================================================
//  UNTERFUNKTIONEN – Aktion für Aktion
//  (alles logisch getrennt, aber gleiche Wirkung wie vorher)
// ===========================================================


// -----------------------------------------------------------
//  Trash
// -----------------------------------------------------------
function handleTrash(self, c) {
  if (c.ordnung >= 70) {
    return "Hier ist doch alles aufgeräumt genug.";
  }

  c.ordnung = Math.min(c.ordnung + 30, 100);
  c.temperatur = Math.max(c.temperatur - 10, 0);

  const arr = buttonTalk.trash[self.emotion] || buttonTalk.trash.Neutral;
  return pick(arr);
}


// -----------------------------------------------------------
//  Defrag
// -----------------------------------------------------------
function handleDefrag(self, c, user) {
  startDefragAnimation(self, c, user);
}


// -----------------------------------------------------------
//  Heal
// -----------------------------------------------------------
function handleHeal(self, c) {
  if (c.gesundheit >= 40) {
    self.typeText("Meine Systeme laufen stabil. Keine Reparatur nötig.");
  } else {
    self.typeText("Starte Systemreparatur…");
    setTimeout(() => startHealGame(), 500);
  }
}


// -----------------------------------------------------------
//  Praise
// -----------------------------------------------------------
function handlePraise(self, c) {
  c.anerkennung = Math.min(c.anerkennung + 30, 100);
  c.kommunikation = Math.min(c.kommunikation + 5, 100);
  c.sicherheit = Math.min(c.sicherheit + 2, 100);

  if (window.emotiHumor) window.emotiHumor.add(-2);

  const arr = buttonTalk.praise[self.emotion] || buttonTalk.praise.Neutral;
  return pick(arr);
}


// -----------------------------------------------------------
//  Talk
// -----------------------------------------------------------
function handleTalk(self, c) {
  c.kommunikation = Math.min(c.kommunikation + 20, 100);
  c.interaktion = Math.min(c.interaktion + 5, 100);

  const arr = buttonTalk.talk[self.emotion] || buttonTalk.talk.Neutral;
  return pick(arr);
}


// -----------------------------------------------------------
//  Insult
// -----------------------------------------------------------
function handleInsult(self, c) {
  c.anerkennung = Math.max(c.anerkennung - 20, 0);
  c.kommunikation = Math.max(c.kommunikation - 10, 0);
  c.sicherheit = Math.max(c.sicherheit - 2, 0);
  c.temperatur = Math.min(c.temperatur + 5, 120);

  const arr = buttonTalk.insult[self.emotion] || buttonTalk.insult.Neutral;
  return pick(arr);
}


// -----------------------------------------------------------
//  Arcade
// -----------------------------------------------------------
function handleArcade(self, c, user) {
  startArcadeGame(self, c, user);
}


// -----------------------------------------------------------
//  Cleanup
// -----------------------------------------------------------
function handleCleanup(self, c, user) {
  startCleanupGameModern(self, c, user);
}


// -----------------------------------------------------------
//  Transfer
// -----------------------------------------------------------
function handleTransfer(self, c) {
  c.sicherheit = Math.max(c.sicherheit - 20, 0);
  c.temperatur = Math.min(c.temperatur + 10, 100);

  const arr = (buttonTalk.transfer || buttonTalk.Neutral);
  return pick(arr);
}


// -----------------------------------------------------------
//  Diagnose
// -----------------------------------------------------------
function handleDiagnose(self, c, user) {
  return runDiagnosis(self, c, user);
}


// -----------------------------------------------------------
//  Kill
// -----------------------------------------------------------
function handleKill(self, c) {
  c.kommunikation = Math.max(c.kommunikation - 15, 0);
  c.ordnung = Math.max(c.ordnung + 5, 0);

  const arr = buttonTalk.kill[self.emotion] || buttonTalk.kill.Neutral;
  return pick(arr);
}


// -----------------------------------------------------------
//  Update
// -----------------------------------------------------------
function handleUpdate(self, c, user) {
  startUpdateProcess(self, c, user);
}


// -----------------------------------------------------------
//  Backup
// -----------------------------------------------------------
function handleBackup(self, c, user) {
  startBackupProcess(self, c, user);
}


// -----------------------------------------------------------
//  Internet
// -----------------------------------------------------------
function handleInternet(self, c) {
  c.anerkennung = Math.max(c.anerkennung - 10, 0);

  const arr = internetTalk[self.emotion] || internetTalk.Neutral;
  return pick(arr);
}



// ===========================================================
//  HELFERFUNKTION: Zufalls-Pick
// ===========================================================
function pick(arr) {
  if (!arr || arr.length === 0) return "";
  return arr[Math.floor(Math.random() * arr.length)];
}


// ===========================================================
//  EXPORT
// ===========================================================
window.EmotiInteract = EmotiInteract;
