# barabusiness

Kursöversikt för **ETSF25 – Affärsdriven programvaruutveckling** (LTH, HT 2026).

Publicerad: **https://memagu.github.io/barabusiness/**

## Vad det är

En liten app med sidebar och fyra vyer, i stället för en lång textsida:

| Vy | Innehåll |
|---|---|
| **Vecka** (start) | Den pågående veckan: snabböverblick, deadlines överst, seminariet med förberedelse till vänster, läsning och undervisning till höger. |
| **Deadlines** | Alla kommande inlämningar per vecka, med nedräkning och länk till Canvas. Passerade hopfällda. |
| **Material** | Allt kursmaterial på ett ställe: litteratur, videor och dokument. Sök på titel, filtrera på typ. |
| **Uppgifter** | Projekt- och uppsatsbeskrivningen, kursdokumenten och det viktigaste att veta. |

Plus **Inställningar** (kugghjulet nere till vänster): var dokument öppnas, tema, om avsnitten ska vara
öppna eller ihopfällda, och nollställning av bockar.

## Detaljer

- **Dokument öppnas i ny flik som förval** – webbläsarens egen PDF-visare, på rätt sida (`#page=N`).
  Vill du hellre ha den inbyggda vyn (med sidhopp och bläddring) byter du i Inställningar.
- **Sidhänvisningar** är klickbara: `§5 Resultat · s. 12–23` öppnar PDF:en på den sidan.
- **Avsnitten i seminariekortet är öppna som standard** och går att fälla ihop var för sig, med en
  mjuk animation. Vill du ha dem ihopfällda från början byter du i Inställningar.
- **Bockar är avstängt som standard.** Vill du bocka av förberedelse, läsning och deadlines slår du
  på det i Inställningar — då syns kryssrutor och räknaren "12 av 75" i sidomenyn. Sparas i
  `localStorage`, inget konto, ingen server.
- **Tre teman** (följ systemet, ljust, mörkt) plus en **D-växel** som lägger D-sektionens rosa och
  lila ovanpå vilket tema som helst. Sätts före första målningen, så inget blinkar.
- **Parallax i bakgrunden**: sedlar driver förbi bakom korten och förskjuts långsammare än
  innehållet när du scrollar. Avstängt vid `prefers-reduced-motion`.
- Fungerar i mobil: sidomenyn blir en kompakt toppmeny.

## Påskägg

- **Skriv `pengar`** någonstans på sidan (utanför ett inmatningsfält) — det regnar sedlar och
  `assets/money.mp3` spelas.
- **Klicka på logotypen** — fyrverkeri över hela skärmen (sex krevader utöver den vid ikonen).

## Design och beslut

- **`DESIGN.md`** – designspråket: färger, typografi, layout, komponenter och vad man inte får göra.
  Följer DESIGN.md-specen (YAML-tokens + fasta avsnitt), så verktyg kan läsa tokens maskinellt.
- **`DECISIONS.md`** – beslutsprotokoll i ADR-format: varför sidan ser ut och fungerar som den gör,
  vad varje val kostar, och vilka beslut som ersatt andra.

Läs `DESIGN.md` innan du ändrar utseendet och `DECISIONS.md` innan du ändrar struktur.

## Struktur

```
index.html          skal, sidebar, modal
assets/style.css    all styling, tokens för ljust och mörkt
assets/app.js       router, vyer, progress, PDF-modal
data/course.js      ALLT innehåll – veckor, seminarier, deadlines, läsning, dokument
pdfs/               kursens PDF:er
```

Allt innehåll ligger i `data/course.js`. Lägg till en vecka eller en läsning där; `app.js`
behöver inte röras.

### Lägga till en läsning

```js
{
  id: "oss-ny",                                  // unik, används som progress-nyckel
  area: "OSS",                                   // BUS | OSS | SPM | PRE | LEG | ETH
  title: "Schöttle (2019) – Open source license compliance",
  file: "pdfs/oss-schottle-2019.pdf",            // eller null + link: "https://..."
  level: "las",                                  // las | skum | valfri
  why: "Licensuppföljning i praktiken.",
  chunks: [
    { label: "§1–2 (s. 1–3)", page: 1 },         // page = PDF-sida, inte boksida
    { label: "Slutsats (s. 5)", page: 5 },
  ],
}
```

`page` är **PDF-sidan** (den siffra läsaren visar). Där kursen anger boksidor står båda i
`why`-texten.

### Lägga till en vecka

Kopiera ett veckoobjekt i `weeks` och ändra `n`, `start`, `end` (ISO-datum, måndag–söndag) och
`theme`. `start`/`end` styr vilken vecka som räknas som pågående.

## Skills

`.agents/skills/canvas-sync/` beskriver hur sidan synkas mot Canvas: vilka anrop som hämtar läget,
hur `data/course.js` mappas mot moduler och uppgifter, regler för datum och PDF-sidor, och hur du
verifierar innan du committar. Läs den när kursen ändras eller inför en ny termin.

## Utvecklingsmiljö (OpenCode + Canvas-MCP)

`opencode.json` i roten konfigurerar OpenCode för det här repot:

- **`canvas-session-mcp`** – MCP-server som läser kursen direkt från Canvas (read-only, inga tokens:
  den använder din vanliga inloggning).
- **`compaction.auto: false`** – automatisk komprimering av kontexten är avstängd.
- **`plugin`** – samma två plugins som i `~/.config/opencode/opencode.json`: `ponytail` och
  `superpowers`. (`plugins` är den nyare nyckeln i schemat; `plugin` används här för att matcha
  den globala konfigurationen.)

### Installera Canvas-MCP:n

Kräver **Node.js 20+**, **pnpm** och Chrome eller Edge.

```sh
# pnpm, om det inte redan finns
npm install -g pnpm
# eller: corepack enable pnpm

# ett engångsupplägg: Canvas-adress, mapp för kursfiler, inloggning
pnpm dlx https://github.com/CorCvusRamboChen/canvas-session-mcp/archive/refs/heads/main.tar.gz setup
```

`setup` frågar efter:

1. **Canvas-adress** – `https://canvas.education.lu.se`
2. **Mapp för kursfiler** – t.ex. `~/Documents/canvas`
3. **Inloggning** – ett Chrome-fönster öppnas, du loggar in som vanligt och det stänger sig själv.

Sessionen sparas i `~/.canvas-session-mcp/session.json`. Behandla filen som ett lösenord.

Sedan startar `opencode.json` servern med `pnpm dlx` när du öppnar repot i OpenCode.

### Underhåll

```sh
# är inloggningen fortfarande giltig, och var sparas filerna?
pnpm dlx https://github.com/CorCvusRamboChen/canvas-session-mcp/archive/refs/heads/main.tar.gz status

# logga in igen när sessionen gått ut
pnpm dlx https://github.com/CorCvusRamboChen/canvas-session-mcp/archive/refs/heads/main.tar.gz login --url https://canvas.education.lu.se
```

Miljövariabler: `CANVAS_URL`, `CANVAS_MCP_DOWNLOADS`, `CANVAS_MCP_HOME`, `CANVAS_MCP_RENEW=hidden`
(öppna aldrig inloggningsfönster), `CANVAS_MCP_BROWSER`.

## Om PDF:erna

Filerna i `pdfs/` är hämtade från kursens Canvas-sida och är till för kursens deltagare.
Rättigheterna tillhör LTH och respektive författare/utgivare.

Vill du inte ha dem i repot:

```sh
git rm -r --cached pdfs && rm -rf pdfs
```

GitHub Pages kräver ett publikt repo (eller Pro för privat Pages).

## Köra lokalt

```sh
python3 -m http.server 8000
# http://localhost:8000
```

Öppna inte `index.html` via `file://` – webbläsaren blockerar då PDF:erna i den inbyggda vyn.

Efter en deploy: `assets/style.css` och `assets/app.js` har en versionssträng i `index.html`
(`?v=…`). Bumpa den när du ändrar dem, annars kan webbläsaren visa en cachad version.

## Licens

Koden är fri att återanvända. Kursinnehållet och PDF:erna tillhör sina respektive ägare.

Ikonen `assets/brand.png` är en filmbild (The Great Gatsby) och ljudet `assets/money.mp3` är
användarens egna filer, inlagda och ansvarade för av användaren. Sedelikonen `assets/money.svg`
kommer från [SVG Repo](https://www.svgrepo.com/svg/485699/dollar) och är public domain.
