---
name: canvas-sync
description: Synkar kursöversikten mot Canvas-kursen ETSF25 (43923) — deadlines, läsning, videor, dokument och seminarieuppgifter. Använd när kursen ändrats, en deadline flyttats, ny litteratur eller nya filer publicerats, eller inför en ny termin.
---

# Canvas-sync

Sidan är en spegling av Canvas-kursen **ETSF25, course_id 43923**. Canvas är källan, `data/course.js`
är kopian. Allt som visas ska gå att spåra till en Canvas-sida, en PDF-sida eller en Canvas-uppgift.

## Vad som speglas

| Canvas | `data/course.js` |
|---|---|
| Uppgifter (assignments) | `weeks[].deadlines[]` med `canvas: <assignment-id>` |
| Seminarie-PDF:erna S1–S7 | `seminar.prep[]`, `seminar.atSeminar[]`, `seminar.after[]` med `pdf` + `page` |
| Läslistan per kv | `weeks[].readings[]` med `file` + `chunks[].page` |
| Videor och föreläsningsslides | `weeks[].videos[]` / `lectures[].slides[]` |
| Övriga filer (To Do, slides, uppgiftsbeskrivningar) | `COURSE.materials[]` |
| Schema, rum, lärare, betyg | `weeks[].lectures[]`, `COURSE.*` |

**Speglas inte:** personliga betyg, Inbox, diskussionsforumet, `Hjälp`/`Backup Zoom`-sidorna.
Löpande nyheter (announcements) läses för att upptäcka ändringar, men kopieras inte in som text.

## 1. Hämta läget

```
canvas_list_assignments({ course_id: 43923 })          // alla uppgifter + due + id
canvas_list_modules({ course_id: 43923 })              // struktur: filer, sidor, quiz
canvas_get_page({ course_id: 43923, page_url: "kurslitteratur-med-lashanvisningar" })
canvas_get_page({ course_id: 43923, page_url: "om-kursen-inklusive-schema" })
canvas_list_announcements({ course_ids: [43923], days: 90 })
```

Läs en fil med `canvas_read_file({ file_id, course_id: 43923 })` — den sparar filen i
`~/Documents/canvas/ETSF25/` och returnerar texten. Kopiera den sedan till `pdfs/`.

## 2. Jämför

Kör den här kontrollen innan du ändrar något:

```sh
node -e '
global.window={};eval(require("fs").readFileSync("data/course.js","utf8"));
const C=window.COURSE;
C.weeks.forEach(w=>(w.deadlines||[]).forEach(d=>console.log(w.n,d.date,d.what,d.canvas||"SAKNAR ID")));'
```

Jämför mot Canvas-listan och leta särskilt efter:

- **Uppgifter som saknas** — seminariepassen (S1–S7) och quizet är egna uppgifter i Canvas.
- **Datum som flyttats** — jämför `due_at` (UTC) mot vårt lokala datum.
- **Nya filer** — titta i modulerna, inte bara på läslistesidan.
- **Inställda eller gamla uppgifter** — t.ex. `Seminar 7: Business pitch` med due 2025 hör till
  förra årets kurs och ska inte med.

## 3. Uppdatera `data/course.js`

Regler:

- **Datum** skrivs som lokal tid utan tidszon: `"2026-11-26T23:59"`. Canvas `due_at` är UTC —
  sommartid +2 h, vintertid +1 h.
- **Varje deadline har `canvas: <id>`** så titeln länkar till inlämningen.
- **`page` är PDF-sidan**, aldrig boksidan. Hitta rätt sida:
  `pdftotext -f 2 -l 2 pdfs/s5-legal.pdf - | grep -i "task 2"`.
- **Nya filer** döps `pdfs/<kategori>-<namn>.pdf` (`slides-`, `leg-`, `eth-`, `bus-`, `oss-`, `spm-`,
  `pre-`, `review-`). Textfiler får ligga kvar som `.txt`.
- **Länka alltid till originalet** — Canvas-uppgift, PDF-sida eller video. En rad utan källa ska
  inte se klickbar ut.
- **Seminarieuppgifterna** ligger ofta på olika sidor i samma PDF. Kontrollera per uppgift.

## 4. Verifiera

```sh
node --check data/course.js && node --check assets/app.js

python3 -m http.server 8899 &
# kontrollera att alla pdf-länkar finns
chromium --headless=new --dump-dom "http://localhost:8899/#/vecka/4" 2>/dev/null \
  | grep -o 'href="pdfs/[^"#]*' | sort -u | sed 's/href="//' | while read f; do [ -f "$f" ] || echo "SAKNAS: $f"; done

./.agents/skills/impeccable/scripts/impeccable detect --json "http://localhost:8899/#/"
```

Sista kommandot ska ge `[]`. Rendera också veckovyn på 1400 px och 390 px innan du säger att det
är klart.

## 5. Committa

Ett beslut som ändrar struktur eller innehållsmodell skrivs som en ny post i `DECISIONS.md` — ändra
aldrig en gammal post. Nya visuella regler hamnar i `DESIGN.md`.

## Fallgropar

- `canvas_api_get` returnerar en **JSON-sträng** som kan bli **trunkerad** för stora listor. Använd
  `canvas_list_assignments` i stället för `courses/43923/assignments`.
- `quizzes`, `pages` och `files` kan svara **404/403** trots att innehållet finns — läs då modulerna.
- **Tankstreck:** svensk text använder `–`, inte `—`. Detektorn flaggar em-dash-overuse.
- **Seminarietider:** C tors 10–12, D fre 10–12, E fre 13–15. Deadline i Canvas = torsdag 23:59,
  seminariet dagen efter.
- **Filer som ligger i uppgiftsbeskrivningar** (t.ex. granskningskriterierna) syns inte i modulerna.
  Titta i `canvas_get_assignment(...).file_ids`.
