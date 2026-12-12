# Unser neues Zuhause · بيتنا الجديد

Interaktive Präsentation der Al-Ahibba Moschee (Jahreskonferenz „Mihrab & Wirkung“, 13.12.2026) – 23 Folien, **Deutsch + Arabisch**, im Look der Original-PowerPoint.

## Seiten
| Datei | Wer | Zweck |
| --- | --- | --- |
| `deck/presenter.html` | Vortragende:r | Sprache wählen (DE/AR), Folien steuern, Notizen in beiden Sprachen, nächste Folie, Übersicht (G), QR-Code (Q), Vollbild (F), Beamer-Fenster |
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
