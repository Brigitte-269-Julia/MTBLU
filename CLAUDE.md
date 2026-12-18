# Arbeitsanweisungen für Claude Code – mountainbikeluzern.ch

## Sprache
- Alle Texte auf der Website und alle Antworten auf **Deutsch (Schweiz)**: immer «ss», nie «ß». Anführungszeichen « ».
- Den Vereinsnamen immer in Grossbuchstaben schreiben: **MOUNTAINBIKE LUZERN**.
- Slogan: «No Community No Trails.» – «No» in Sand (#B7A991), der Punkt in Blaugrau (#7F9FAA).

## Technik
- Reines HTML/CSS/JavaScript, kein Framework, kein Build-Schritt. Netlify veröffentlicht den Ordner `public/`.
- Jede Seite ist `public/<seite>/index.html`. Kopf (Navigation) und Fuss stehen in **jeder** Seite: Änderungen daran immer in allen HTML-Dateien gleich machen (`grep -l` hilft).
- Die meisten Gestaltungsangaben stehen direkt im `style`-Attribut. Gemeinsame Klassen (Schaltflächen `.btn …`, Navigation `.nav-link`, Handy-Ansicht `.rgrid`, `.rform`, `.rpad`, `.mnav`) stehen in `public/assets/css/style.css`.
- Bilder in `public/assets/img/` ablegen, vor dem Einbauen verkleinern (max. ca. 2000 px breit, JPG für Fotos).
- Interaktionen in `public/assets/js/main.js`: Event-Filter (`data-filter` / `data-cat`), News-Filter, Shop-Warenkorb.

## Farben (aus dem Logo)
| Name | Wert | Verwendung |
|---|---|---|
| Schwarz | #1D1D1B | Kopf, Fuss, dunkle Bereiche |
| Sand | #B7A991 | Hervorhebungen, Hauptschaltflächen |
| Taupe | #6E6A5C | Bereichs-Hintergrund |
| Blaugrau | #7F9FAA | Akzent, Icon-Kreise |
| Dunkles Blaugrau | #4D5F66 | Akzent in Titeln |
| Hellblau | #C9DCE2 | Akzent auf dunklem Grund |
| Grund | #EFEBE3 | Seitenhintergrund |

Schrift: Barlow (lokal in `assets/fonts/`).

## Häufige Aufgaben
- **News-Beitrag hinzufügen:** in `public/news/index.html` einen neuen `<article data-cat="…">` zuoberst im richtigen Jahrgang (`.news-year`) einfügen; Kategorie ist `Trails & Politik`, `Events` oder `Newsletter`. Die Zahlen in den Filter-Schaltflächen und «Alle … Beiträge» auf der Startseite nachführen; auf der Startseite die zwei neusten Beiträge im News-Teaser anpassen.
- **Ganzer News-Text (Artikelseite):** eigene Seite `public/news/<kurzer-titel-jahr>/index.html` nach dem Muster von `public/news/pilatus-nordhang-2026/` (`<article class="article">`, Zwischentitel als `<h2>`). Im Newsblog beim Beitrag den Link «Mehr erfahren →» und auf der Startseite «Weiterlesen →» auf diese Seite setzen. Text so übernehmen, wie er geliefert wird.
- **Event hinzufügen:** in `public/index.html` **und** `public/events/index.html` eine Karte `<article data-cat="Verein|Ausfahrten|Partner-Events">` einfügen. Vergangene Events entfernen.
- **Shop-Artikel ändern:** Karte `.product` in `public/shop/index.html` (Preis in `data-price` **und** im Text) und die Shop-Vorschau auf der Startseite.
- **Partner ändern:** Logos stehen auf der Startseite und auf `/partner/` – beide anpassen.

## Formulare
- Netlify Forms: `data-netlify="true"`, verstecktes Feld `form-name`, Honeypot `bot-field`. Neue Felder brauchen ein `name`-Attribut, sonst kommen sie nicht an.
- Nach dem Absenden landet man auf einer eigenen Bestätigungsseite: Mitgliedschaft → `/danke/mitgliedschaft/`, Bestellung → `/danke/bestellung/` (festgelegt im `action`-Attribut des Formulars). `/danke/` ist die allgemeine Reserve.

## Nicht erfinden
Keine Rechtstexte (Impressum, Datenschutz), Preise, Versandkosten, Partnerleistungen oder Personenangaben erfinden – nachfragen.

## Ablauf
- Änderungen auf einem eigenen Branch machen und einen Pull Request öffnen: Netlify erstellt dafür automatisch eine Vorschau-Adresse.
- Erst nach Kontrolle der Vorschau in `main` übernehmen – `main` ist die Live-Website.
