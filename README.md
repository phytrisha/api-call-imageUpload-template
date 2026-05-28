# AI Hub – Bildanalyse-Vorlage

Eine einfache Vorlage, um ein Bild hochzuladen und es mithilfe eines Sprachmodells über die AI Hub API analysieren zu lassen. Der Analyse-Prompt ist in `script.js` hinterlegt und wird dem Nutzer nicht angezeigt.

---

## Voraussetzungen

- **Node.js** muss installiert sein. Prüfen lässt sich das im Terminal mit:
  ```
  node --version
  ```
  Erscheint eine Versionsnummer (z. B. `v20.0.0`), ist Node.js vorhanden.
  Falls nicht: [nodejs.org](https://nodejs.org) → „LTS" herunterladen und installieren.

---

## Einrichtung

**1. Projektordner öffnen**

Den Ordner mit den Dateien im Terminal öffnen. Unter macOS geht das z. B. so:
```
cd /pfad/zum/projektordner
```

**2. Konfigurationsdatei anlegen**

Die Datei `.env.example` kopieren und in `.env` umbenennen:
```
cp .env.example .env
```

**3. API-Schlüssel eintragen**

Die Datei `.env` in einem Texteditor öffnen und den eigenen API-Schlüssel eintragen:
```
API_KEY=hier_den_eigenen_schlüssel_eintragen
BASE_URL=https://ai-hub.hfg-gmuend.de
```
Den API-Schlüssel erhält man auf der [API Keys-Seite](https://ai-hub.hfg-gmuend.de/api-keys) von AI Hub.

---

## Starten

**4. Server starten**

Im Terminal folgenden Befehl eingeben:
```
node server.js
```
Es erscheint die Meldung:
```
http://localhost:3000
```

**5. Im Browser öffnen**

[http://localhost:3000](http://localhost:3000) im Browser aufrufen.

**6. Ausprobieren**

Ein Bild auswählen und auf „Analysieren" klicken – die Antwort der KI erscheint nach kurzer Zeit darunter.

---

## Anpassen

Der Analyse-Prompt ist als `PROMPT` am Anfang von `script.js` definiert. Dort lässt er sich anpassen, um zu steuern, was das Modell zu jedem hochgeladenen Bild ausgeben soll.

---

## Beenden

Den Server im Terminal mit `Ctrl + C` stoppen.

---

## Dateien im Überblick

| Datei | Zweck |
|---|---|
| `.env` | API-Schlüssel und Server-URL (nicht ins Git eingecheckt) |
| `.env.example` | Vorlage für die `.env`-Datei |
| `index.html` | Die Benutzeroberfläche im Browser |
| `script.js` | Logik für die API-Anfrage und hinterlegter Prompt |
| `server.js` | Lokaler Server, der alles zusammenbringt |
