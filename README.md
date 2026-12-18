# mountainbikeluzern.ch

Die Website von **MOUNTAINBIKE LUZERN** – schlichtes HTML, CSS und etwas JavaScript, ohne Baukasten und ohne Build-Schritt.

## Aufbau

```
public/                 ← das ist die Website (Netlify veröffentlicht nur diesen Ordner)
  index.html            Startseite
  verein/  news/  events/  shop/  spenden/  partner/  kontakt/  mitglied/
  danke/                Bestätigungsseiten nach dem Absenden (mitgliedschaft/, bestellung/)
  impressum/  datenschutz/  404.html
  assets/css/style.css  alle gemeinsamen Stile (Farben, Schaltflächen, Navigation, Handy-Ansicht)
  assets/js/main.js     Filter (Events, News), Warenkorb im Shop, Handy-Menü
  assets/img/           Fotos, Logos, Icons, Vorstand, Shop-Artikel
  assets/fonts/         Hausschrift Barlow (lokal, ohne Google Fonts)
  _redirects            Umleitungen von alten ClubDesk-Adressen
netlify.toml            Netlify-Einstellungen
CLAUDE.md               Arbeitsanweisungen für Claude Code
```

## Lokal anschauen

```bash
cd public
python3 -m http.server 8000
```
Dann im Browser http://localhost:8000 öffnen. (Formulare funktionieren lokal nicht – nur auf Netlify.)

## Formulare (Netlify Forms)

| Formular | Seite | Name in Netlify |
|---|---|---|
| Mitgliedschaft | Startseite und /mitglied/ | `mitgliedschaft` |
| Merchandise-Bestellung | /shop/ | `bestellung` |

Einrichten in Netlify (einmalig):
1. **Project configuration → Forms → Enable form detection** einschalten, dann neu veröffentlichen.
2. **Forms → Form notifications → Add notification → Email** an info@mountainbikeluzern.ch (für beide Formulare).
3. Testen: jedes Formular einmal auf der Netlify-Testadresse absenden und prüfen, ob die E-Mail ankommt.

Formular-Einsendungen sind bei Netlify gratis. Jede Veröffentlichung auf der Live-Website (Production Deploy) braucht aber Credits vom Monatskontingent: Änderungen darum lieber sammeln und gemeinsam veröffentlichen. Vorschauen (Deploy Previews) sind gratis.

## Spenden

Die Spendenseite bindet das RaiseNow-Formular (TWINT) direkt ein: `https://donate.raisenow.io/nxrdt`.

## Vor dem Livegang noch offen

- [ ] Impressum und Datenschutzerklärung ausfüllen (Platzhalter in `public/impressum/` und `public/datenschutz/`)
- [ ] Fotos fehlen: Peter Glanzmann, Florian Weingartner (zurzeit Initialen); grösseres Foto von Urs Christen
- [ ] Icon «Zu wenig legale Angebote» (zurzeit Platzhalter-Wegweiser)
- [ ] News: die Beiträge zeigen eine Kurzfassung; die vollständigen Texte liegen noch auf ClubDesk
- [ ] Alle Formulare auf der Testadresse testen und vom Vorstand freigeben lassen
- [ ] Domain mountainbikeluzern.ch auf Netlify umstellen (erst nach Freigabe)
