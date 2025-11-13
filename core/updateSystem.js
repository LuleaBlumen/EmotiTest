// ===========================================================
// EmotiOS – Update System
// Deep Clean & Modular Version
// ===========================================================
//
// Dieses Modul ersetzt:
//  - autoUpdateOnStart()
//  - den updateBtn-Code
//  - alle alten Fetch-Checks in script.js / personality.js
//
// Verhalten bleibt identisch:
//   - Emoti prüft beim Start Updates
//   - Emoti kann per Button nach Updates suchen
//   - Version wird über window.emotiVersion abgeglichen
//
// ===========================================================


const EmotiUpdateSystem = {

  // ---------------------------------------------------------
  //  AUTOMATISCHER CHECK BEIM START
  // ---------------------------------------------------------
  autoCheck() {

    const current = window.emotiVersion || "0";

    fetch("https://www.emotios.de/script.js?v=" + Date.now())
      .then(res => res.ok ? res.text() : Promise.reject(res.status))
      .then(text => {
        const match = text.match(/window\.emotiVersion\s*=\s*["']([\d.]+)["']/);
        const latest = match ? match[1] : null;

        if (!latest) return; // Kein Update gefunden

        if (latest !== current) {
          // Speichern & Reload vorbereiten
          localStorage.setItem("emotiLastVersion", latest);
          localStorage.setItem("emotiJustUpdated", "1");

          // Harte Umleitung
          const url = location.href.split("?")[0] + "?v=" + Date.now();
          location.replace(url);
        }
      })
      .catch(() => {
        // Offline? Egal, einfach normal starten
      });
  },


  // ---------------------------------------------------------
  //  UPDATE-HINWEIS NACH DEM NEUSTART
  // ---------------------------------------------------------
  showPostUpdateMessage(emoti) {

    try {
      if (localStorage.getItem("emotiJustUpdated") === "1") {
        localStorage.removeItem("emotiJustUpdated");

        const name = localStorage.getItem("emotiUser") || "User";

        setTimeout(() => {
          if (emoti && window.emotiVersion) {
            emoti.typeText(
              `Update auf Version v${window.emotiVersion} abgeschlossen, ${name}.`
            );
          }
        }, 2000);
      }
    } catch (e) {
      console.warn("Kann Post-Update-Message nicht anzeigen:", e);
    }
  },


  // ---------------------------------------------------------
  //  MANUELLE UPDATEPRÜFUNG PER BUTTON
  // ---------------------------------------------------------
  manualCheck(emoti) {

    const overlay = this._createOverlay("Suche nach Updates…");
    document.body.appendChild(overlay);

    const header = overlay.querySelector("#updHeader");
    const bar    = overlay.querySelector("#updBar");

    // Fake-Balken
    let step = 0;
    const msgs = [
      "Suche neue Version…",
      "Vergleiche Systemdateien…",
      "Analysiere Repositorium…",
      "Validiere Versionsnummer…"
    ];

    const interval = setInterval(() => {
      if (step < msgs.length) {
        header.textContent = msgs[step];
        bar.style.width = `${((step + 1) / msgs.length) * 100}%`;
        step++;
      } else {
        clearInterval(interval);

        // Jetzt echte Prüfung
        this._fetchLatestVersion(emoti, overlay);
      }

    }, 700);
  },



  // ---------------------------------------------------------
  //  Fetch-Logik für Button-Update
  // ---------------------------------------------------------
  _fetchLatestVersion(emoti, overlay) {

    const current = window.emotiVersion || "0";
    const user = localStorage.getItem("emotiUser") || "User";

    fetch("https://www.emotios.de/script.js?v=" + Date.now())
      .then(res => res.ok ? res.text() : Promise.reject(res.status))
      .then(text => {

        overlay.remove();

        const match = text.match(/window\.emotiVersion\s*=\s*["']([\d.]+)["']/);
        const latest = match ? match[1] : null;

        if (!latest) {
          emoti.typeText("Updateprüfung fehlgeschlagen. Versionsnummer nicht lesbar.");
          return;
        }

        // Update vorhanden?
        if (latest !== current) {
          localStorage.setItem("emotiLastVersion", latest);
          localStorage.setItem("emotiJustUpdated", "1");

          emoti.typeText(`Update gefunden (v${latest}). System wird neu gestartet…`);

          setTimeout(() => {
            const url = location.href.split("?")[0] + "?v=" + Date.now();
            window.location.replace(url);
          }, 2000);

        } else {
          emoti.typeText(`Keine Updates verfügbar. Ich bin schon auf v${current}, ${user}.`);
        }
      })
      .catch(() => {
        overlay.remove();
        emoti.typeText("Updateprüfung fehlgeschlagen. Keine Verbindung.");
      });
  },



  // ---------------------------------------------------------
  //  UI-Overlay erstellen
  // ---------------------------------------------------------
  _createOverlay(text) {
    const el = document.createElement("div");
    el.className = "emoti-update-overlay";
    el.innerHTML = `
      <div class="emoti-update-box">
        <p id="updHeader">${text}</p>
        <div class="progress-bar">
          <div id="updBar" class="progress-fill"></div>
        </div>
      </div>
    `;
    return el;
  }

};



// -----------------------------------------------------------
// EXPORT
// -----------------------------------------------------------
window.EmotiUpdateSystem = EmotiUpdateSystem;
