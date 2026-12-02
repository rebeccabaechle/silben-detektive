# 🔍 Silben-Detektive

Ein Lernspiel für Kinder: Lies den Satz und finde die Vorsilbe, die in die Lücke passt.

**Spielen:** https://rebeccabaechle.github.io/silben-detektive/

## So funktioniert das Spiel

- 4 Stufen mit je 14 Sätzen; pro Runde kommen 10 Sätze in zufälliger Reihenfolge.
  - 🌱 **Stufe 1:** Vorsilbe direkt am Verb (*verkaufen*), 3 Silben zur Auswahl
  - 🌿 **Stufe 2:** Vorsilbe am Satzende (*Ich mache das Fenster auf.*), 4 Silben
  - 🌳 **Stufe 3:** gemischt, 4 Silben
  - 🏆 **Stufe 4:** Profi, 6 Silben
- Richtig beim 1. Versuch: 2 Punkte, beim 2. Versuch: 1 Punkt. Danach wird die Lösung gezeigt.
- Ab 2 Sternen (60 %) ist die nächste Stufe freigeschaltet.
- Am Schluss zeigt die App die Sätze, die noch geübt werden sollten.
- Sätze können vorgelesen werden (Sprachausgabe des Geräts). Töne lassen sich ausschalten.
- Funktioniert auf Tablet, Handy und Computer, ohne Anmeldung und ohne Daten zu speichern.

## Projektaufbau

| Datei | Inhalt |
| --- | --- |
| `index.html` | Seitenaufbau |
| `css/style.css` | Gestaltung (hell und dunkel) |
| `js/data.js` | **Stufen und Sätze**: hier neue Sätze ergänzen |
| `js/game.js` | Spielregeln (Punkte, Sterne, Versuche) |
| `js/app.js` | Bildschirm, Vorlesen, Töne |
| `tests/` | automatische Tests |

## Neue Sätze ergänzen

In `js/data.js` eine Zeile in der passenden Stufe hinzufügen:

```js
S('verschenken', '🎁', 'Ich {}schenke mein Spielzeug.', ['ver','zer','be']),
```

`{}` ist die Lücke. Die **erste** Silbe in der Liste ist die Lösung. Alle Sätze einer Stufe brauchen gleich viele Silben.

## Lokal starten und testen

Weil die App JavaScript-Module nutzt, braucht sie einen kleinen Webserver (direktes Öffnen der Datei geht nicht):

```bash
npm start
```

Dann http://localhost:8000 öffnen.

```bash
npm test
```

## Veröffentlichung

Jeder Push auf `main` führt die Tests aus und veröffentlicht die Seite über GitHub Actions auf GitHub Pages
(`.github/workflows/pages.yml`).
