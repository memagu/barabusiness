---
name: ETSF25 kursöversikt
description: Kursöversikt för ETSF25 – veckans uppgifter, deadlines och allt kursmaterial.
colors:
  bg: "#fbfbfa"
  panel: "#ffffff"
  side: "#f5f5f3"
  ink: "#17171a"
  ink-2: "#44444c"
  muted: "#6b6b74"
  line: "#e5e5e2"
  line-soft: "#eeedea"
  hover: "#f0efec"
  accent: "#5e6ad2"
  accent-ink: "#4f58bd"
  accent-soft: "#eef0fc"
  signal: "#c2452f"
typography:
  page-title:
    fontFamily: "Geist, system-ui, sans-serif"
    fontSize: "22px"
    fontWeight: 600
    lineHeight: 1.25
    letterSpacing: "-0.015em"
  section-title:
    fontFamily: "Geist, system-ui, sans-serif"
    fontSize: "13px"
    fontWeight: 600
    lineHeight: 1.4
    letterSpacing: "0em"
  body:
    fontFamily: "Geist, system-ui, sans-serif"
    fontSize: "13.5px"
    fontWeight: 400
    lineHeight: 1.55
    letterSpacing: "0em"
  row-title:
    fontFamily: "Geist, system-ui, sans-serif"
    fontSize: "13.5px"
    fontWeight: 500
    lineHeight: 1.45
    letterSpacing: "0em"
  meta:
    fontFamily: "Geist, system-ui, sans-serif"
    fontSize: "12px"
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: "0em"
rounded:
  row: "6px"
  control: "6px"
  card: "8px"
  dialog: "10px"
  pill: "999px"
spacing:
  xxs: "2px"
  xs: "4px"
  sm: "8px"
  md: "12px"
  lg: "18px"
  xl: "26px"
components:
  row:
    textColor: "{colors.ink}"
    backgroundColor: "transparent"
    rounded: "{rounded.row}"
    padding: "9px 8px"
  row-hover:
    backgroundColor: "{colors.hover}"
  page-link:
    textColor: "{colors.accent}"
    rounded: "{rounded.row}"
    padding: "0"
  pill-now:
    backgroundColor: "{colors.accent-soft}"
    textColor: "{colors.accent}"
    rounded: "{rounded.pill}"
    padding: "2px 7px"
  pill-hot:
    backgroundColor: "{colors.accent-soft}"
    textColor: "{colors.signal}"
    rounded: "{rounded.pill}"
    padding: "2px 7px"
  sidebar-item:
    textColor: "{colors.ink-2}"
    rounded: "{rounded.row}"
    padding: "6px 8px"
  sidebar-item-active:
    backgroundColor: "{colors.panel}"
    textColor: "{colors.ink}"
  search-field:
    backgroundColor: "{colors.panel}"
    textColor: "{colors.ink}"
    rounded: "{rounded.control}"
    padding: "7px 10px"
---

# ETSF25 kursöversikt

## Overview

En statisk kursöversikt för en student på ETSF25 (LTH, HT 2026). Sidan ska svara på tre saker i
den ordningen: **vad gäller den här veckan**, **vad ska göras**, **var finns materialet**. Det är
ett uppslagsverk man öppnar ofta, inte en kampanjsida.

Formspråket är medvetet vardagligt och verktygsmässigt: en sans, neutrala grå, tunna linjer och en
accentfärg. Inga kort med skuggor, inga dekorativa rubriker, ingen serif. Målet är att det ska
kännas som ett redskap (Linear, Notion) och inte som en genererad textsida.

## Colors

Neutrala grå bär all struktur. Färg används bara där den betyder något: `accent` för det aktiva,
`signal` för tidsnöd. Ämnesområdena (business, OSS, projektledning, skrivande, juridik, etik) hade
egna färger i ett tidigare formspråk; de togs bort när sidan blev monokrom i Linear-riktningen.

| Token | Roll |
|---|---|
| `bg`, `side`, `panel` | Tre ytor: sidan, sidomenyn, innehållskort. |
| `ink`, `ink-2`, `muted` | Tre textnivåer. `muted` för metadata, aldrig för brödtext. |
| `line`, `line-soft` | 1 px avgränsare. `line` för sektioner, `line-soft` mellan rader. |
| `hover` | Rad- och menymarkering. Enda "ytan" som inte är en panel. |
| `accent` | Länkar, aktiva menyposter, checkboxar, sidhänvisningar. |
| `accent-ink` | Accentfärgad text på `accent-soft` — mörkare för kontrast. |
| `accent-2`, `accent-2-ink`, `accent-2-soft` | Sekundär accent för piller och seminariekoder. I ljust och mörkt läge samma som `accent*`; bara `D` har en egen. |
| `signal` | Bara deadlines som är idag/imorgon eller passerade. Aldrig dekoration. |

Mörkt läge är en egen uppsättning värden på `[data-theme="dark"]`, inte en invertering. Accent och
signal ljusas upp för att behålla kontrast.

**D-läget är en växel, inte ett tema.** `data-d="on"` ligger ovanpå ljus eller mörk bas och byter
bara färgtokens: D-sektionens `#f280a1` (rosa) och `#9966cc` (lila). `--accent` och `--accent-2` är **exakt** `#f280a1` och `#9966cc` i båda baserna.
Textvarianten (`--accent-ink`, `--accent-2-ink`) blandas fram ur dem: `color-mix(accent 60%, ink)`,
alltså 60 % av färgen och 40 % av temats bläck — mörkare i ljust läge, ljusare i mörkt. Det ger
5,4:1 (rosa) och 7,6:1 (lila) på vitt, 9,5:1 respektive 7,4:1 i mörkt. Samma princip för
`--accent-soft` (16–18 % färg i panelen).

## Typography

Ett typsnitt: **Geist** (400/500/600), med systemets sans som fallback. Ett enda typsnitt är ett
aktivt val — Linear-formspråket vilar på en familj, inte på kontrast mellan två. Detektorn flaggar
det som `overused-font`; det är undantaget i `.impeccable/config.json` med motivet dokumenterat här.

- 22 px / 600 — sidtitel. Sänks till 19 px under 860 px.
- 14 px / 600 — seminariets rubrik.
- 13,5 px / 400 — brödtext; 13,5 px / 500 för radtitlar.
- 13 px / 600 — sektionsrubriker, alltid med en ikon före.
- 12 px — metadata (datum, vecka, nivå), alltid `muted`.
- 11–11,5 px — etiketter, piller, sidhänvisningar. Aldrig mindre.

Versala etiketter används inte. Kursiv används inte. `tabular-nums` på hela sidan så datum och
siffror linjerar.

## Layout

Två kolumner: en fast sidomeny på 268 px och innehållet till höger, max 1320 px, centrerat. Innehållet ska
använda bredden — inte centreras i en smal spalt.

Sidomenyn, uppifrån: varumärke, Material, Uppgifter, avdelare, veckolista (nummer, titel, punkt för
pågående vecka), och längst ner framsteg + ikonknappar. Vald vecka är vit panel med 1 px kant;
pågående vecka har en accentpunkt.

Veckovyn är fem **kort**: Deadlines över hela bredden, sedan Seminarium och Kursen till vänster och
Läsning och Undervisning till höger. Korten är regionerna — de ger ögat en ram att stanna på och en
rubrik att skanna efter.

```
┌────────────────────────────────────────────────────────────┐
│ Deadlines (full bredd, raderna i två kolumner)              │
├──────────────────────────────────┬─────────────────────────┤
│ Seminarium                       │ Läsning                 │
│ Kursen                           │ Undervisning            │
└──────────────────────────────────┴─────────────────────────┘
```

Deadlines ligger överst över hela bredden — det är det man först vill se — med raderna i två
kolumner (`auto-fit, minmax(340px, 1fr)`). Under dem två lika breda kolumner: seminariet och Kursen
till vänster, läsning och undervisning till höger. Innehållet fyller bredden upp till 1320 px och centreras däröver.

Under 900 px blir det en kolumn i läsordning: deadlines, seminarium, läsning, undervisning, Kursen
(styrt med `order` och `display: contents`).

Sidan läses uppifrån och ner:

1. **Rubrik** — vecka, datum, tema, en mening om veckan, och en **snabböverblick** på en rad:
   `2 deadlines · 5 texter · 2 föreläsningar · 4 videor · S4 fre 27/11` med ikoner.
2. **Nästa inlämning** — en rad, bara om nästa deadline ligger i en annan vecka.
3. **Deadlines** — överst över hela bredden. Det är det man först vill se.
4. **Seminarium** (vänster) — i den ordning man gör sakerna: **Förberedelse**, **Läsning inför**
   (kort lista med länkar), **På seminariet** (numrerade rader), **Efter seminariet** och Frågor.
   Bara Frågor är hopfällt.
5. **Kursen** (vänster, under seminariet) — översikt, projektuppgift, uppsatsuppgift, Canvas.
6. **Läsning** och **Undervisning** (höger).
7. **Bläddra** till föregående eller nästa vecka.

Deadlines-vyn grupperar alla kommande inlämningar per vecka, med veckans namn som rubrik och
passerade/avklarade hopfällda längst ner.

## Elevation & Depth

Bakom innehållet ligger ett lager sedlar (`.bg-notes`, `position: fixed`, `z-index: 0`): 20
konturritade banknoter i `ink` på 7 % opacitet, utspridda i ett 5×4-raster med slump så de aldrig
klumpar sig. Varje sedel vandrar i en sluten slinga (`note-float`, 52–104 s, `--dx`/`--dy`
±40–110 px) och lagret förskjuts dessutom med `scrollY × 0.015–0.05` — en svag parallax på scroll
ovanpå driften. Lagret är `aria-hidden` och `pointer-events: none`,
korten ligger ovanpå (`#view` `z-index: 1`) och sidomenyn över allt (`z-index: 2`). Högst 10 %
förskjutning håller dem kvar på skärmen även längst ner på sidan. Avstängt vid
`prefers-reduced-motion`.

Inga skuggor i normalläget. Djup uttrycks med ytor och linjer:

- Sidomenyn ligger på `side`, korten på `panel`, sidan på `bg`.
- Aktiv menypost: vit panel + `0 0 0 1px var(--line)`.
- Enda riktiga elevation: dialogen (PDF-vyn) med backdrop.

## Shapes

Favikonen och varumärket är **samma fil**: `assets/brand.png`, en kvadratisk beskärning på 256 px
som används både av fliken (`<link rel="icon">`) och i sidomenyn (`.brand-mark`, 22 px med
`object-fit: cover`). En källa, inte två — byts bilden ut ändras båda ställena. Bilden är en
filmstill som användaren själv ansvarar för; den är det enda fotografiet i gränssnittet, allt annat
är SVG.

Rundade hörn är små och konsekventa: 6 px för rader, knappar och fält, 8 px för kort och paneler,
10 px för dialogen, 999 px för piller och etiketter. Inga stora radier, inga cirklar som dekoration.

## Components

**Rad (`.row`)** — basen för allt som listas: deadline, förberedelse, läsning, föreläsning, video,
material. Grid med tre kolumner: 16 px ledare (ikon eller checkbox), innehåll, högermetadata.
Rader som leder någonstans har hover-bakgrund och en pil längst ut. Rader med checkbox är inte
klickbara i sig — titeln är länken.

**Canvas-uppgift (`.row.task`)** — en rad vars länk går till en inlämning eller quiz i Canvas
(`/assignments/` eller `/quizzes/`) får en 2 px accentlist i vänsterkanten, 600-vikt på titeln och
en etikett `uppgift` med accentfärgad kontur. Ingen fylld bakgrund: markeringen ska synas direkt
men raden ska fortfarande vara en rad, inte en callout. Regeln bor i `isCanvasTask()`, så den slår
igenom varje ställe som renderar `prepRow` eller `linkRow`.

**Kort (`.card`)** — panel, 1 px kant, 8 px radie. Rubrikrad (`.card-head`) med ikon, titel och
antal, och en tunn avgränsare mot innehållet. Raderna blöder ut till kortets kanter så hover och
avgränsare går hela vägen.

**Hopfällbart avsnitt (`.fold-sec`)** — 12 px / 600 i `ink-2`, med valfritt antal och en liten
chevron. Används inuti seminariekortet för Förberedelse, Läsning inför, Frågor, På seminariet och
Efter seminariet. De startar **öppna** — hopfällningen är för att kunna rensa bort det man redan
läst, inte för att gömma något. Inställningar → Avsnitt kan göra dem ihopfällda från början.
Riktig `<details>` + `<summary>`, så den går att tabba till.

Öppning och stängning animeras i `app.js` med Web Animations: höjd 190 ms ut, 160 ms in, opacity
följer med, `cubic-bezier(.2, 0, .2, 1)`. Stängningen animeras medan innehållet fortfarande är
öppet och `open` sätts först när animationen är klar — annars hinner innehållet försvinna.
`prefers-reduced-motion` hoppar över animationen.

**Sektionsrubrik (`.sec-head`)** — används bara i Deadlines-vyn, där grupperna inte är kort.

**Tagg (`.tag`)** — `projekt`, `uppsats` och `seminarium` i neutral grå. De skiljs på texten, inte på
färg; den monokroma paletten har ingen plats för fler nyanser.

**Piller (`.pill`)** — status: `now` (pågår, accent) och `hot` (idag/imorgon, signal). Används sparsamt.

**Sidhänvisning (`.pg`)** — accentfärgad textlänk med understrykning, t.ex. `§5 Resultat (s. 12–23)`.
Ligger under radtiteln när en källa har flera läspunkter.

**Länkknapp (`.link`)** — dokumentlänk med ikon, 1 px kant, vit panel. Används för seminarieuppgifter
och bilagor.

**Sökfält + chips** i Material: sök till vänster, typfilter som chips till höger.

**Snabböverblick (`.glance`)** — en rad med ikon + antal under veckorubriken: deadlines, texter,
föreläsningar, videor, seminarium. Ger översikt utan att man scrollar.

**Veckogrupp (`.group-h`)** — i Deadlines-vyn: veckans namn som länk, plus datumintervall i `muted`.

**Intern markör (`↓`)** — en förberedelserad som pekar på en region på samma sida (t.ex. "Gå på F8
och F7" → Undervisning) scrollar dit och ringar in kortet med `.flash` i accentfärg i 1,6 s.

**Extern markör (`↗` / `.row-ext`)** — varje rad som leder till en källa (PDF-sida, Canvas,
video) har en diskret pil längst ut. Ingenting som ser klickbart ut får vara dött, och ingenting
som är klickbart ska se ut som text: rader med länk har pil, rader utan har ingen.

**Inställningar**: `seg` (två eller tre val) för dokumentbeteende, tema och bockar.

**Växel (`.switch`)** — en liten spak bredvid temavalen. Används för D-läget: av = grå, på = gradient
från rosa till lila. Riktig `<input type="checkbox">` inuti labeln, så den går att tabba till.

**Fyrverkeri (`.spark`)** — klick på logotypen skickar ut sju krevader: en vid ikonen och sex
utspridda över skärmen, 20–22 prickar vardera, i accent, signal, en grön och en gul. Samma undantag som sedlarna: färg som inte bär information,
därför lokal i CSS:en. Avstängt vid `prefers-reduced-motion`.

**Påskägg (`.money`)** — skriv `pengar` var som helst på sidan och arton sedlar regnar över
skärmen i knappt två sekunder, med `assets/money.mp3` som ljud. Det är den enda platsen där färg inte bär information: sedlarna är gröna och
färgen ligger därför lokalt i CSS:en, utanför paletten. Sedlarna stängs av vid
`prefers-reduced-motion`; ljudet spelas ändå, eftersom det kräver en tangettryckning.

**Bockar är avstängt som standard.** Sidan är en informationssida, inte en att-göra-app. Kryssrutor,
överstrykningar och räknaren i sidomenyn renderas bara när `prefs.track` är påslaget i
Inställningar; raderna får då en ledarkolumn för kryssrutan, annars inte (`body.tracking`).

**Radtitel som länk** — en deadline-titel länkar till sin Canvas-inlämning; en läsningstitel till
PDF:en på första sidan. Raden i sig är bara en länk när den inte innehåller andra länkar.

## Do's and Don'ts

Do:
- Länka alltid till originalet: en seminarieuppgift till sin sida i PDF:en, en deadline till sin
  Canvas-inlämning, en läsning till första rätt sida. Sidan aggregerar källor, den ersätter dem inte.
- Använd en ikon per radtyp: föreläsning, video, text, deadline, seminarie, dokument.
- Länka till Canvas för inlämningar och till PDF:er för slides — en rad som ser klickbar ut ska
  leda någonstans.
- Låt allt som leder någonstans vara en `<a>` med hover och en pil (`↗` externt, `↓` internt).
- Håll `muted` till metadata. Brödtext är `ink`.
- Använd `signal` bara för tidsnöd.
- Låt innehållet fylla bredden; en smal centrerad spalt är fel.
- Håll progressfunktioner bakom inställningen — de ska inte synas för den som bara vill läsa.

Don't:
- Inga skuggor, gradienter, glasmorphism eller dekorativa bakgrunder.
- Ingen serif, ingen kursiv, inga versala etiketter — det var det förra formspråket och togs bort.
- Inga kort runt varje *rad*. Korten är regioner (Seminarium, Läsning, Undervisning, Deadlines,
  Kursen) — en rad ska aldrig bli ett eget kort.
- Ingen färg som inte bär information. Enda undantaget är påskäggets sedlar.
- Inga emoji eller unicode-glyfer som ikoner; alla ikoner är SVG i `index.html`.
