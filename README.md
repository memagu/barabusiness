# barabusiness

Dashboard för **ETSF25 – Affärsdriven programvaruutveckling** (The Business of Software, LTH, HT 2026).

Kursens information ligger utspridd över Canvas-moduler, TimeEdit, sju seminarie-PDF:er och en
läslista med sidhänvisningar i löpande text. Den här sidan samlar allt per **kursvecka** och gör
läsningen klickbar: varje hänvisning öppnar rätt PDF på rätt sida.

Publicerad på **https://memagu.github.io/barabusiness/**

## Vad sidan gör

- **Per kursvecka (kv 1–7 + januari):** föreläsningar med tid/rum/lärare, seminarium med
  förberedelsechecklista, entry-frågor (med "svar / var det står"), uppgifter på och efter
  seminariet, samt veckans deadlines.
- **Läget nu** visar pågående *och* nästa vecka som två klickbara kort — klick fäller upp veckan
  och scrollar dit.
- **Kollapsbara veckor.** Bara aktuell vecka är öppen när sidan laddas; ihopfällda kort visar
  seminariedatum och närmaste deadline. `Expandera alla` fäller upp allt.
- **Video** per vecka: föreläsningar (VF5, VF6, VF5a–e) och skrivcoach-videorna, med längd.
  Länkarna går till Canvas respektive YouTube eftersom filerna inte får ligga här.
- **Läsning med sidnummer.** Varje källa har chunkar som `§5 Resultat · s. 12–23`. Klick öppnar
  PDF:en i en modal, hoppar till sidan och du kan bläddra med ‹ ›.
- **Alla deadlines** i en tabell, med nedräkning ("idag", "om 3 d", "passerad").
- **Progress:** bocka av förberedelse, läsning och deadlines. Sparas i `localStorage` — inget konto,
  ingen server. Ringdiagrammet uppe till höger visar andelen avklarade punkter.
- **Filter:** *Dölj avklarat* och *Endast aktuella veckor*.
- **Kursmaterial** i ett enda veck i botten: litteratur per område (BUS/OSS/SPM/PRE/LEG/ETH) med
  `Läs` / `Skumma` / `Valfri`, alla videor med längd, seminarieuppgifterna S1–S7 samt
  projekt-/uppsatsbeskrivning, slides och veckans To Do.
- **Snabblänkar** direkt under "Läget nu": projektuppgiften, uppsatsuppgiften, kursöversikt och
  kursprogram — ett klick, ingen panel att fälla upp.
- **Färg per ämnesområde** (business, OSS, projektledning, skrivande, juridik, etik) i veckonumren,
  i terminometern och i materiallistan. Pågående vecka har en stämpel och en svag ton.
- **Ljust och mörkt tema.** Knappen i huvudet växlar och valet sparas i `localStorage`; utan val
  följer sidan operativsystemets inställning. Temat sätts före första målningen så inget blinkar.
- Fungerar offline (förutom att PDF:erna ändå ligger i repot) och i mobil.

## Design

Sidan är satt som ett kursprogram på papper, inte som en dashboard: en marginalkolumn för
veckonummer, hårlinjer i stället för kort, och läslistan som en bibliografi. Två typsnitt
(Spectral för rubriker, IBM Plex Sans för gränssnitt) via Google Fonts; ingen CSS-ramverk,
inga ikoner, inga skuggor. Den enda starka markeringen är den svarta fliken vid pågående vecka,
och rött används bara för att signalera en deadline som är nära.

## Struktur

```
index.html          markup, inga ramverk
assets/style.css    all styling, ljust + mörkt läge via prefers-color-scheme
assets/app.js       rendering, progress, PDF-modal, filter
data/course.js      ALLT innehåll — veckor, seminarier, deadlines, läsning
pdfs/               kursens PDF:er (litteratur, seminarieuppgifter, kursöversikt)
```

Allt innehåll ligger i `data/course.js`. Lägg till en vecka eller en läsning där — `app.js`
behöver inte röras.

### Lägga till en läsning

```js
{
  id: "oss-ny",                                  // unik, används som progress-nyckel
  area: "OSS",                                   // BUS | OSS | SPM | PRE | LEG | ETH
  title: "Schöttle (2019) — Open source license compliance",
  file: "pdfs/oss-schottle-2019.pdf",            // eller null + link: "https://..."
  level: "las",                                  // las | skum | valfri
  why: "5 sidor om licensuppföljning i praktiken.",
  chunks: [
    { label: "§1–2 (s. 1–3)", page: 1 },         // page = PDF-sida, inte boksida
    { label: "Slutsats (s. 5)", page: 5 },
  ],
}
```

`page` är **PDF-sidan** (den siffra läsaren visar), inte boksidans. Där kursen anger boksidor
(t.ex. "s. xvii–xxii" i Olsen) står båda i `why`-texten.

### Lägga till en vecka

Kopiera ett veckoobjekt i `weeks` och ändra `n`, `start`, `end` (ISO-datum, måndag–söndag).
`start`/`end` styr vilken vecka som markeras som *pågår* och vad fokusläget visar.

### Lägga till en video

```js
videos: [
  { label: "VF5d — Riskhantering", len: "9:04", url: "https://canvas.education.lu.se/..." },
]
```

Sätt `url` på en föreläsning i `lectures` för att göra rubriken klickbar.

## Om PDF:erna

Filerna i `pdfs/` är hämtade från kursens Canvas-sida och är till för kursens deltagare.
Rättigheterna tillhör LTH och respektive författare/utgivare — WIPO-materialet är CC BY 3.0 IGO,
Datainspektionens broschyrer är offentliga, övriga är vetenskapliga artiklar och bokutdrag.

Vill du inte ha dem i repot:

```sh
git rm -r --cached pdfs && rm -rf pdfs   # och sätt "file: null" + "link:" på läsningarna
```

GitHub Pages kräver ett publikt repo (eller Pro för privat Pages), så materialet blir i praktiken
offentligt läsbart om du publicerar sidan.

## Uppdatera innehållet

Kursens sanning finns i Canvas. Jämför mot:

- `pdfs/kursoversikt.pdf` – hela schemat med deadlines
- `pdfs/kursprogram.pdf` – innehåll och betygssättning
- Canvas → Moduler → *Seminarium* för seminarieuppgifterna
- Canvas → Uppgifter för exakta inlämningstider

Deadlines i `data/course.js` anges som lokal tid utan tidszon, t.ex. `"2026-11-13T23:59"`.

## Köra lokalt

```sh
python3 -m http.server 8000
# http://localhost:8000
```

Öppna inte `index.html` via `file://` — webbläsaren blockerar då iframe-PDF:erna.

## Licens

Koden (HTML/CSS/JS) är fri att återanvända. Kursinnehållet och PDF:erna tillhör sina respektive
ägare.
