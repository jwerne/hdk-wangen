# Musikschule HAUS DER KÜNSTE – Website Relaunch (Astro)

Moderner, barrierefreier (WCAG 2.1 / 2.2 Level AA, BFSG-orientiert) und DSGVO-freundlicher Neuaufbau der Website **[hdk-wangen.de](https://www.hdk-wangen.de/)** als statische Astro-Website (Phase 1) mit klar getrennten Datenstrukturen für die spätere CMS-Anbindung (Phase 2).

## Highlights

- **Alle 14 aktiven Inhaltsseiten** (ohne die alten 2019er Archive) + neue Seite **`/barrierefreiheit/`** (`Erklärung zur Barrierefreiheit`)
- **Gleiche URL-Pfade** wie bisher (`/unterricht/`, `/mfe/`, `/gruppenmusizieren/`, `/instrumente/`, `/workshops/`, `/ensembles/`, `/gebuehren/`, `/termine/`, `/musikzeitkarte/`, `/veeh-harfe/`, `/kontakt/`, `/datenschutz/`, `/kontakt/impressum/`)
- **Barrierefreiheit (WCAG 2.1 / 2.2 AA):**
  - Geprüfte Farbkontraste (≥ 4,5:1), klare Fokus-Rahmen (`:focus-visible`), Skip-Link („Zum Hauptinhalt springen“)
  - Vollständige Tastaturbedienbarkeit für Menüs, Dropdowns, native `<dialog>`-Modals, Formulare und Foto-Lightbox
  - Semantische HTML5-Struktur, saubere Tabellen (`<caption>`, `<thead>`, `<th scope>`) und `prefers-reduced-motion`
- **DSGVO by Design:**
  - Lokale Schriftarten (`@fontsource-variable/fraunces` & `@fontsource-variable/plus-jakarta-sans` – keine externen Google-Fonts-Aufrufe)
  - 2-Klick-Lösung für alle 4 YouTube-Videos (`youtube-nocookie.com`)
  - Keine Tracking- oder Werbe-Cookies
- **Automatisches SEO:** vollständige `<title>`- & Meta-Beschreibungen (inkl. bisher leerem Titel auf `/veeh-harfe/`), `robots.txt` und automatische `sitemap-index.xml`.

## Lokal starten & bauen

```bash
npm install
npm run dev      # Lokaler Entwicklungsserver (http://localhost:4321)
npm run build    # Erzeugt reines statisches HTML/CSS/JS in ./dist/
npm run preview  # Vorschau des gebauten Produktions-Stands
```

## Inhalte pflegen (vorbereitet für Phase 2 / CMS)

Alle regelmäßig aktualisierten Inhalte liegen zentral und strukturiert:

- **`src/data/site.ts`** – Adresse, Telefonnummer, E-Mail, Navigation, PDF-Downloads, Partner-Logos, Footer-Videos
- **`src/data/content.ts`** – Startseiten-Highlights, 28 Fächer, Workshops 2027, Gebührentabellen, Musik-Zeitkarte-Preise & AGB, aktuelle Termine
- **`public/downloads/`** – PDF-Dateien (`schuljahresplan-2026-2027.pdf`, `flyer-musik-zeitkarte-2025.pdf`)
- **`public/images/`** – Alle lokal gesicherten Bilder

## Ausblick Phase 2 (CMS & Formularversand)

1. **Redaktions-CMS andocken:** Durch die saubere Trennung von Daten und Layout lässt sich ohne Design-Umbau ein einsteigerfreundliches CMS vorschalten – z. B. **Pages CMS** (kostenlos auf GitHub), **TinaCMS** / **Decap CMS** oder bei Wunsch nach klassischem PHP-Webspace **Kirby CMS**.
2. **Echter Formularversand:** Aktuell validieren alle 4 Formulare (Probestunde, Kontakt, Workshop, Veeh-Harfe) barrierefrei im Browser und bieten als Vorschau einen `mailto:`-Fallback. Für den Live-Betrieb wird einfach ein PHP-Mail-Endpunkt auf dem Webspace oder ein datenschutzkonformer Formular-Dienst angebunden.
3. **Hosting:** Der erzeugte Ordner `dist/` besteht aus reinem HTML/CSS/JS und lässt sich per FTP auf jeden Webspace hochladen oder kostenlos via Cloudflare Pages / Netlify / GitHub Pages ausliefern.
