# Unser neues Zuhause · بيتنا الجديد

Interaktive Präsentation der Al-Ahibba Moschee (Jahreskonferenz „Mihrab & Wirkung“, 13.12.2026) – 28 Folien (u. a. Hummel-Einstieg, Zahlen, interaktive Karte, Grundrisse, Rundgang-Video), **Deutsch + Arabisch**, im Look der Original-PowerPoint.

## Seiten
| Datei | Wer | Zweck |
| --- | --- | --- |
| `deck/presenter.html` | Vortragende:r | Sprache wählen (DE/AR), Folien steuern (Leiste oben erscheint bei Mausannäherung), Übersicht (G), QR-Code (Q), Vollbild (F), Beamer-Fenster |
| `deck/index.html` | Publikum (QR-Code) | Fragt die Sprache ab, zeigt dann jede Folie live in der gewählten Sprache; mit „Zurück zum Vortrag“-Knopf |
| `deck/index.html?screen=1` | Beamer | Nur die Folie, folgt dem Vortrag in der Sprache des Vortragenden |

Wechselt der/die Vortragende die Folie, springt jedes Handy automatisch mit – in der Sprache, die die Person gewählt hat.

## Technik
Reines HTML/CSS/JS, kein Build. Synchronisation über [ntfy.sh](https://ntfy.sh) (Server-Sent Events, kostenlos, ohne Konto) plus BroadcastChannel für das Beamer-Fenster. Kanalname und Spendenkonto in `deck/js/config.js`.

## Lokal testen
```bash
node dev-server.js     # http://localhost:8790
```

## Veröffentlichen
Das Publikum braucht eine öffentlich erreichbare Adresse für `deck/`. GitHub Pages aus privaten Repos benötigt einen kostenpflichtigen Plan; alternativ Netlify / Cloudflare Pages / Vercel (Ordner `deck/`).

## Akademie-Präsentation (`koran/`)

Zweite Präsentation für die Alahibba Koranakademie (Zahlen, Programme, Wettbewerb, Ehrung) – gleiche Technik, eigener Sync-Kanal, Violett + Gold wie die Akademie-Webseite. Erreichbar unter `/koran/` (Publikum: `koran/`, Vortragende:r: `koran/presenter.html`). Das Original-Video (`koran/*.mp4`) bleibt lokal; im Repo liegt nur die komprimierte Fassung in `koran/assets/video/`.

## Startseite für den Beamer (`start.html`)

Eine Vollbild-Seite, die per Zifferntaste (oder per Maus am oberen Rand) zwischen den Ansichten wechselt: **1** Hintergrundbild · **2** QR-Code zum Übersetzungs-Meeting (Google Meet) · **3** Jubiläumsquiz (externe Seite `tajweed.pythonanywhere.com`, eingebettet; öffnet in einem eigenen Tab, falls der Server die Einbettung nicht erlaubt) · **4** Moschee-Präsentation (Präsentator) · **5** Akademie-Präsentation (Präsentator). `F` schaltet Vollbild um. Direkt per `start.html#4` öffnen.

### Rundgang-Video (volle Qualität)

`deck/assets/video/rundgang-hq.part00…06.bin` sind die Teile (je 8 MB) des Original-Videos (1080p, 55 MB). Die Folie setzt sie beim Antippen im Browser wieder zusammen (Fortschritt in %). Im Präsentator öffnet **„Video (lokal)“** die Datei vom eigenen Computer: beim ersten Mal wählen, danach merkt sich der Browser sie und lädt sie per Knopfdruck automatisch.
