# TZ-App – Startseite

Übersichtsseite für alle TZ-Apps. Gestaltung wie [tz-app-schadenkonten](https://github.com/lukas2138/tz-app-schadenkonten).

**Aufruf:** https://lukas2138.github.io/tz-app-startseite/

## Funktionsweise

- Beim Aufruf fragt die Seite die öffentliche GitHub-API ab
  (`https://api.github.com/users/lukas2138/repos`) und zeigt jedes Repository,
  dessen Name mit **`tz-app-`** beginnt, als Kachel an.
- Neue Apps erscheinen dadurch **automatisch** – Repository `tz-app-…` anlegen, Inhalt pushen,
  GitHub Pages einschalten.
- Nicht angezeigt werden: diese Startseite selbst, `tz-app-kern` (nur zentrale Daten für andere Apps),
  leere Repositories, Forks, archivierte Repositories.
- Die in `src/apps.ts` unter `BEKANNT` eingetragenen Apps werden **immer** angezeigt – GitHub ergänzt nur
  weitere Apps und aktuelle Angaben. (GitHub meldet die Größe frisch angelegter Repositories teils noch als 0,
  daher gilt ein Repository mit GitHub Pages immer als nicht leer.)
- „App öffnen“ führt auf die GitHub-Pages-Adresse (oder auf die unter *About → Website* eingetragene Adresse).
  Ohne GitHub Pages zeigt die Kachel „noch nicht veröffentlicht“.
- Als Symbol wird `icons/icon.svg` der jeweiligen App verwendet, sonst ein Kreis mit Anfangsbuchstaben.
- Die Beschreibung kommt aus der Repository-Beschreibung (*About*) oder aus `src/apps.ts`.
- Ist GitHub nicht erreichbar (z. B. Abfragegrenze von 60/Stunde ohne Anmeldung), werden die
  in `src/apps.ts` unter `BEKANNT` eingetragenen Apps angezeigt. Die Antwort wird 10 Minuten
  im Browser (sessionStorage) zwischengespeichert.

## Externe Apps

In `src/apps.ts` unter `EXTERNE_APPS` stehen Apps, die keine TZ-Apps sind, aber mit ihnen genutzt werden. Sie erscheinen immer,
gekennzeichnet als „extern“ mit Anbieter; ihr Symbol wird nicht von der fremden Adresse geladen.

- **Erfassungsbogen** – <https://erfassungsbogen.app> (Johannes Rudolph, [wattnpapa/erfassungsbogen](https://github.com/wattnpapa/erfassungsbogen)).
  PDFs des Bogens lassen sich im Einsatztagebuch („⤓ Erfassungsbogen übernehmen“) und in der Kräfteübersicht („⤒ Erfassungsbogen einlesen“) einlesen.
- **Meldekopf** – <https://meldekopf.erfassungsbogen.app> (Johannes Rudolph, [wattnpapa/meldekopf](https://github.com/wattnpapa/meldekopf)).
  Sammelt die Bögen des Erfassungsbogens am Meldekopf bzw. im Bereitstellungsraum. Die Sammel-PDF lässt sich im Einsatztagebuch („⤓ Meldekopf übernehmen“) einlesen.

## Darstellung hell/dunkel

Umschalter oben rechts: **Automatisch** (Systemeinstellung des Browsers, Standard) → **Hell** → **Dunkel**.
Umsetzung wie in tz-app-einsatztagebuch (`src/thema.ts`); die Wahl wird im Browser unter `tz-thema` gespeichert
und gilt damit auch in den anderen TZ-Apps mit demselben Umschalter.

## Anpassen

In `src/apps.ts`:

| Einstellung | Bedeutung |
|---|---|
| `ZUSATZ` | Titel/Beschreibung/Gruppe je Repository festlegen, oder mit `anzeigen: false` ausblenden |
| `GRUPPEN` | Gruppen nach Verwendung und ihre Reihenfolge (derzeit **Einsatz**, **Gerätschaften**, **Sicherheit und Gesundheitsschutz**); innerhalb einer Gruppe alphabetisch. Apps ohne Gruppe stehen unter „Weitere Apps“ |
| `BEKANNT` | Apps, die ohne GitHub-Abfrage angezeigt werden (Rückfall) |
| `AUSGESCHLOSSEN` | Repositories, die nie angezeigt werden |

## Aufbau

TypeScript (strict) mit [Vite](https://vite.dev/). GitHub Actions baut bei jedem Push auf `main`
und veröffentlicht `dist/` auf GitHub Pages (`.github/workflows/pages.yml`).
In den Repository-Einstellungen muss unter *Settings → Pages → Source* „GitHub Actions“ gewählt sein.

| Pfad | Inhalt |
|---|---|
| `index.html`, `src/style.css` | Oberfläche |
| `src/main.ts` | Kacheln erzeugen |
| `src/thema.ts` | Umschalter hell/dunkel |
| `src/github.ts` | Repositories von GitHub laden, filtern, zwischenspeichern |
| `src/apps.ts` | Einstellungen, feste Angaben, Rückfall-Liste |
| `public/icons/tz-logo.jpg` | Logo Technischer Zug – OV Lehrte (Kopf rechts) |

### Entwickeln

```bash
npm ci
npm run dev        # Entwicklungsserver
npm run typecheck  # nur Typprüfung
npm run build      # Typprüfung + Build nach dist/
npm run preview    # gebaute Fassung lokal ansehen
```

## Lizenzen

- Roboto Slab: über Fontsource (`src/assets/fonts/LICENSE-RobotoSlab.txt`)
