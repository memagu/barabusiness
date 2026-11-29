# Beslut

Korta beslutsprotokoll i ADR-format (Architecture Decision Record): vad vi valde, varför, och vad
det kostar. Lägg nya beslut överst med nästa nummer. Ändra inte ett gammalt beslut — skriv ett nytt
som ersätter det och markera det gamla som `Ersatt av 00X`.

---

## 021 – Geist i stället för Inter

**Status:** gäller (kompletterar 010)

**Kontext:** 010 slog fast en sans, neutrala grå och Linear-formspråket. Första valet var Inter, som
detektorn flaggar som `overused-font` — men den flaggar även Geist, eftersom regeln gäller att en
familj bär 100 % av texten.

**Beslut:** Geist (400/500/600) via Google Fonts. En familj är ett aktivt val för det här
formspråket, inte en default. Undantaget ligger i `.impeccable/config.json` med motivet i `DESIGN.md`.

**Konsekvens:** Ett webbfont-beroende. Fallback är systemets sans, så sidan fungerar offline.

---

## 020 – Repot bär sin egen utvecklingsmiljö

**Status:** gäller

**Kontext:** Innehållet kommer från Canvas och uppdateras av en student, inte av en utvecklare. Utan
en beskriven arbetsgång blir varje synk en gissning.

**Beslut:** `opencode.json` i roten anger MCP-servern `canvas-session-mcp` (körd med `pnpm dlx`),
stänger av automatisk compaction och tar med samma plugins som den globala konfigurationen.
`.agents/skills/canvas-sync/` beskriver synken: kursöversikten och kursprogrammet först, Canvas
sedan, med regler för datum, PDF-sidor och verifiering.

**Konsekvens:** En ny session kan synka kursen utan att läsa hela repot först. Skillen måste hållas
uppdaterad när `data/course.js` byter form.

---

## 019 – Alla Canvas-uppgifter är med, även seminariepassen

**Status:** gäller

**Kontext:** En genomgång av Canvas visade att S1, S2, S3 och S7 fanns som uppgifter i Canvas
(obligatorisk närvaro) men saknades som deadlines på sidan. Quizet om referenser låg ihopbakat med
S4 trots att det är en egen poängsatt uppgift.

**Beslut:** Alla 21 Canvas-uppgifter finns nu som deadlines med `canvas`-id. Seminarierna heter
`S1-förberedelse` … `S7 · affärspitch` och pekar på respektive Canvas-uppgift. Kv5:s gamla
"Seminar 7: Business pitch" (due 2025) hoppas över — den är kvar från förra årets kurs.

**Konsekvens:** Datumlistan speglar Canvas exakt. Canvas är fortfarande källan: ändras en deadline
där måste `data/course.js` uppdateras manuellt.

---

## 018 – Förberedelserader hoppar till regionen de handlar om

**Status:** gäller

**Kontext:** "Gå på F8 och F7" är en uppmaning att titta på undervisningen, men raden var död text.

**Beslut:** Förberedelseposter kan bära `jump: "undervisning" | "lasning"`. Raden får en `↓` och
scrollar till motsvarande kort, som ringas in i accentfärg i 1,6 s (`.flash`, avstängt vid
`prefers-reduced-motion`). Externa källor behåller `↗`.

**Konsekvens:** Klicket stannar på sidan och visar var informationen finns, i stället för att skicka
iväg läsaren. Regionerna måste ha stabila id:n (`k-undervisning`, `k-lasning`).

---

## 017 – Seminariets uppgifter länkar till sin sida, ikonen är en rik gubbe

**Status:** gäller

**Kontext:** Seminarieuppgifterna låg som punktlistor utan källa, och det gick inte att se vad som
var klickbart. Favikonen var en tom platta.

**Beslut:** `atSeminar` och `after` är objekt med `pdf` + `page` och renderas som rader med
nummer/pil som öppnar rätt sida i seminarie-PDF:en. Även `prep`-poster kan bära `pdf`/`href`.
Rader med länk får en `↗` till höger. Seminariekortet ordnas Förberedelse → Läsning inför →
På seminariet → Efter seminariet. Favikonen är en egen SVG (`assets/favicon.svg`): en man i
cylinderhatt med sedlar som sprutar ur fickorna, ritad i samma två färger som övriga ikoner.

**Konsekvens:** Allt i seminariekortet går att verifiera mot originalet. Sidnumren är hårdkodade och
måste följa med om seminarie-PDF:erna uppdateras.

---

## 016 – Mosaik: deadlines överst, två kolumner under

**Status:** gäller

**Kontext:** Två spalter med en kort högerspalt lämnade stora tomma ytor, särskilt på breda skärmar
där innehållet dessutom kapades vid 1120 px.

**Beslut:** Deadlinekortet ligger överst över hela bredden. Under det två lika breda kolumner:
seminarium + Kursen till vänster, läsning + undervisning till höger. Innehållet får använda upp till
1560 px. Under 900 px staplas korten i läsordning med `order` och `display: contents`.

**Konsekvens:** Ytan fylls utan en halvtom spalt. Korten har olika höjd, så en viss obalans i
kolumnernas botten kvarstår — den är mindre än tomrummet en fast högerspalt gav.

---

## 015 – Kort som regionsgränser, inget viktigt hopfällt

**Status:** ersatt av 016

**Kontext:** Raderna flöt ihop när regionerna saknade ram. "På och efter seminariet" låg dessutom
hopfällt, trots att det är det man agerar på under veckan.

**Beslut:** Fyra kort i veckovyn (Seminarium, Läsning, Undervisning, Deadlines) med rubrikrad och
antal. Seminariet flyttas till huvudkolumnen och får bredden; deadlines ligger i en sticky
högerspalt; "Kursen" blir ett kort över hela bredden längst ner. På seminariet och Efter seminariet
renderas som synliga underrubriker — bara Frågor är fortfarande hopfällt.

**Konsekvens:** Sidan går att skanna i block i stället för att läsas rad för rad. Fler rubriker att
hålla konsekventa, och högerspalten blir tom under deadlines på långa veckor (den är sticky).

---

## 014 – Bockar är en inställning, inte standard

**Status:** gäller

**Kontext:** Varje rad hade en kryssruta och sidomenyn en räknare. Det gjorde sidan till en
att-göra-app, men den ska vara en samlad informationssida.

**Beslut:** `prefs.track` är `false` som standard. Då renderas inga kryssrutor, ingen överstrykning
och ingen räknare. Slås det på i Inställningar återkommer alla tre, och de sparade bockarna finns
kvar sedan tidigare.

**Konsekvens:** Sidan är lugnare som förval. Två renderingstillstånd att hålla reda på: rader med
och utan ledarkolumn (`.row.no-check`), styrt av `body.tracking`.

---

## 013 – Inlämningar länkar till Canvas, slides ligger i repot

**Status:** gäller

**Kontext:** Uppgifterna på sidan gick inte att agera på: föreläsningsraderna var döda och
deadline-raderna saknade länk till själva inlämningen.

**Beslut:** Varje deadline har ett Canvas-assignment-id och titeln länkar dit (ny flik). Föreläsningarna
har sina slide-PDF:er i `pdfs/slides-*.pdf` och länkar dit. Uppgiftsvyn länkar till Canvas
inlämningslista.

**Konsekvens:** Allt som ser klickbart ut gör något. Nackdelen är att Canvas-id:n är hårdkodade —
ändras en uppgift i Canvas måste `data/course.js` uppdateras, annars går länken till en 404.

## 012 – Två regioner i veckovyn, deadlines som egen vy

**Status:** gäller (layouten ersatt av 016; deadlines-vyn står kvar)

**Kontext:** Veckosidan var en enda vertikal lista: deadlines, seminarium, läsning, undervisning i
följd. Det gick långsamt att få överblick, särskilt på bred skärm där halva ytan stod tom.

**Beslut:** Veckan delas i två regioner — vänster: Läsning och Undervisning; höger: Deadlines och
Seminarium. Under 1000 px staplas de med högerspalten först. En snabböverblick på en rad
(antal deadlines, texter, föreläsningar, videor) ligger under rubriken. Alla kommande deadlines får
en egen vy, grupperade per vecka.

**Konsekvens:** Man ser vad som ska göras utan att scrolla. Regionerna måste hållas åtskilda i
innehåll — hamnar något i fel spalt blir sidan rörig igen.

---

## 011 – Veckan är startsidan, ingen separat översikt

**Status:** gäller

**Kontext:** Första försöket hade en "Nu"-vy med en checklista över allt som var öppet. Det blev en
att-göra-app, men sidan ska vara en samlad informationssida för kursen.

**Beslut:** `#/` renderar den pågående veckan. Sidomenyn listar alla veckor. Ingen global
checklista, ingen separat dashboard. Nästa inlämning visas som en rad överst när den ligger i en
annan vecka.

**Konsekvens:** En vy mindre att underhålla. Man navigerar till det man undrar över i stället för
att bocka av en lista. Om en riktig att-göra-vy behövs senare är den ett tillägg, inte en ersättning.

---

## 010 – Formspråk: Linear, inte papper

**Status:** gäller (ersätter 007)

**Kontext:** Den första designen var en "kursprogram på papper"-estetik: varm pappersfärg, serif
(Spectral), kursiva småetiketter och en röd gummistämpel. Den lästes som en genererad LLM-sida.

**Beslut:** En sans (Inter), neutrala grå, 1 px linjer, 6–8 px radier, en accentfärg. Ingen serif,
inga skuggor, inga versala etiketter, ingen stämpel. Se `DESIGN.md` för tokens.

**Konsekvens:** Sidan ser ut som ett verktyg. Den personliga tonen är borta — det är avsiktligt.

---

## 009 – Dokument öppnas i ny flik som förval

**Status:** gäller

**Kontext:** PDF:er öppnades i en inbäddad `iframe` med sidhopp. Fungerar, men många föredrar
webbläsarens egen PDF-visare (zoom, sök, utskrift, tangentbord).

**Beslut:** Alla dokumentlänkar är vanliga `<a target="_blank">` mot `fil.pdf#page=N`. Den inbäddade
vyn finns kvar som tillval i Inställningar (`prefs.pdf = "embed"`, sparas i `localStorage`).

**Konsekvens:** Enklare kod i normalfallet. Den inbäddade vyn måste underhållas parallellt; den
kräver också att sidan serveras över http (inte `file://`).

---

## 008 – Allt innehåll i `data/course.js`

**Status:** gäller

**Kontext:** Kursinnehållet ändras varje termin och av en student, inte av en utvecklare.

**Beslut:** Veckor, seminarier, deadlines, läsning och dokument ligger i en enda JS-fil som ett
objekt. `app.js` renderar det och innehåller inga kursfakta.

**Konsekvens:** Man kan uppdatera kursen utan att röra logiken. Filen saknar validering — ett
stavfel i en nyckel ger tomma fält, inte ett fel.

---

## 007 – Startpunkt: ett dokument, inte en app

**Status:** ersatt av 010 och 011

**Beslut:** Sidan byggdes som ett kursprogram på papper med en lång textkolumn.

**Konsekvens:** Lätt att skriva, svårt att navigera. Ersatt.

---

## 006 – Tema sätts före första målningen

**Status:** gäller

**Kontext:** Ett tema som appliceras efter att JS kört ger en vit blinkning i mörkt läge.

**Beslut:** En liten inline-skript i `<head>` läser `localStorage` (eller `prefers-color-scheme` när
valet är `auto`) och sätter `data-theme` på `<html>` innan CSS:en målar. `theme-color` uppdateras
samtidigt.

**Konsekvens:** Ingen blinkning. Priset är en inline-skript som måste hållas i takt med `applyTheme`.

---

## 005 – Framsteg i `localStorage`, nycklar per innehåll

**Status:** gäller

**Kontext:** Ingen backend, inget konto. Men en student vill inte tappa sina bockar.

**Beslut:** Nycklar som `dl:<datum>`, `read:<vecka>:<id>`, `prep:<vecka>:<index>`. Totalt antal
räknas från datan, inte från DOM:en, så siffran är stabil mellan vyer.

**Konsekvens:** Bockar följer innehållet, inte layouten. Byter man id på en läsning nollställs den.
Ingen synk mellan enheter.

---

## 004 – Hash-routing i stället för flera sidor

**Status:** gäller

**Kontext:** GitHub Pages serverar statiska filer; vi vill inte ha en build-step eller
serverregler för rena URL:er.

**Beslut:** `#/vecka/4`, `#/material`, `#/uppgifter`, `#/installningar`. En router på ~30 rader.

**Konsekvens:** Fungerar överallt, även via `file://`. Delbara länkar, men fulare URL:er och ingen
riktig 404-sida.

---

## 003 – PDF:erna ligger i repot

**Status:** gäller (med förbehåll)

**Kontext:** Sidan ska vara användbar utan Canvas-inloggning, och sidhänvisningarna kräver att
filerna finns på samma origin.

**Beslut:** Kursens PDF:er (ca 78 MB) committas i `pdfs/`.

**Konsekvens:** Repot blir tungt och innehållet blir publikt läsbart när Pages är publik. Det är
kursmaterial med oklar rättighetsstatus — `README.md` beskriver hur man tar bort det.

---

## 002 – Ingen build, inga beroenden

**Status:** gäller

**Beslut:** Ren HTML, CSS och JS. Inga npm-paket, ingen bundler, inga ramverk. Typsnitt från Google
Fonts, ikoner som inline-SVG i `index.html`.

**Konsekvens:** `git push` är deploy. Inget att uppgradera eller patcha, men ingen JSX, ingen
komponentmodell och ingen typskontroll.

---

## 001 – Statisk sida på GitHub Pages

**Status:** gäller

**Kontext:** En student behöver en översikt som fungerar på mobilen, utan inloggning och utan drift.

**Beslut:** Statisk sida i `memagu/barabusiness`, publicerad via GitHub Pages från `main`.

**Konsekvens:** Noll driftkostnad. Allt som kräver en backend (inloggning, synk, notiser) är uteslutet.
