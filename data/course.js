/* ETSF25 – kursdata.
   Allt som renderas på sidan kommer härifrån. Redigera fritt.
   page = PDF-sida (den sida som visas i läsaren), inte boksida. */

window.COURSE = {
  code: "ETSF25",
  title: "Affärsdriven programvaruutveckling",
  subtitle: "The Business of Software · HT 2026 (HT2)",
  canvas: "https://canvas.education.lu.se/courses/43923",
  timeedit:
    "https://cloud.timeedit.net/lu/web/lth1/ri11566560500YQQ26Z5507007y8Y5973gQ0g5X6Y65ZQ276.html",
  overview: "pdfs/kursoversikt.pdf",
  coursePlan: "pdfs/kursprogram.pdf",
  responsible: { name: "Elizabeth Bjarnason", email: "elizabeth@cs.lth.se" },
  teachers:
    "EB = Elizabeth Bjarnason · JL = Johan Linåker · MW = Matthias Wagner · RG = Rushali Gupta + amanuenser",
  seminarTimes: { C: "to 10–12", D: "fr 10–12", E: "fr 13–15" },
  exam:
    "Betyg = betyg på uppsatsen, förutsatt godkänt projekt, alla inlämningar och kamratgranskningar i tid samt närvaro på seminarierna.",

  weeks: [
    /* ------------------------------------------------------------------ KV1 */
    {
      n: 1,
      label: "Kv 1",
      start: "2026-11-02",
      end: "2026-11-08",
      theme: "Business & innovation",
      summary:
        "Kick-off: affärsmodeller och prototyping. Projektgrupperna bildas och S1 drar igång projektet.",
      lectures: [
        {
          day: "tis 3/11",
          time: "15–17",
          room: "M:A",
          title: "F1 — Intro & upprop + affärsprototyping",
          who: "EB",
          note: "Obligatorisk närvaro på uppropet.",
        },
        {
          day: "ons 4/11",
          time: "13.15–15",
          room: "E:B",
          title: "F2 — Affärsmodeller + startup IRL",
          who: "JL + Henrik Hallgren (Parkster)",
        },
      ],
      seminar: {
        id: "S1",
        day: "fre 6/11",
        title: "Projekt kick-off & affärsmodellering",
        leader: "RG",
        track: "Projekt",
        file: "pdfs/s1-business.pdf",
        links: [
          { label: "Projektuppgiften", file: "pdfs/project-assignment.pdf", page: 1 },
        ],
        purpose:
          "Förstå hur man startar ett bolag kring en idé, bygga en första affärsmodell och förbereda MOM-test.",
        prep: [
          "Gå på F1 och F2 (affärsmodeller, MOM-test, prototyping)",
          "Läs projektspecen (Project.pdf) — särskilt task 1–4",
          "Läs/skumma: Mullins 2010, Osterwalder (sammanfattning), Khalimonchuk (Lean Canvas)",
          "Läs The Mom Test (boken s. 7–22 och 114–118, eller videorna)",
          "Läs Bjarnason 2023 (§5 + §6.3)",
          "Läs Olsen 2015 s. xvii–xxii + kap 1–2",
        ],
        questions: [
          {
            q: "Vilka är de tre huvudfördelarna med Mullins ”customer-driven feasibility study”?",
            a: "Mullins s. 2: (1) du kan hoppa av tidigt innan du lagt veckor på en dålig affärsidé, (2) den kickstartar affärsplanen och ger en kundfokuserad bild av varför venturet är värt att satsa på, (3) den tvingar dig granska alla delar och minskar risken att gå in i ett dödsdömt projekt.",
          },
          {
            q: "Hur kan en startup ha nytta av MOM-test respektive prototyping?",
            a: "MOM-test: prata med riktiga användare om deras problem, inte om din idé — du får reda på om problemet ens finns. Prototyping: Bjarnason 2023 §5 listar användningsområden (kommunikation/sälj, kravalignment, inkrementell utveckling, utforskande).",
          },
          {
            q: "Fundera på problem och mjukvarubaserade lösningar som du kan bygga en affärsmodell kring.",
            a: "Ta med 2–3 idéer till seminariet; gruppen väljer en i task 1.",
          },
        ],
        atSeminar: [
          "Task 1: välj en idé för en mjukvarubaserad produkt/tjänst (projekt task 1)",
          "Task 2a: första versionen av affärsmodellen i Lean Canvas",
          "Task 2b: förbered MOM-testet (genomförs efter seminariet)",
          "Task 3a: pitch för idén till rapportens Section 1",
          "Task 3b: marknadsanalys till Section 4",
        ],
        after: [
          "Prata med 3–5 potentiella användare/kunder enligt MOM-test",
          "Lämna in projektrapportens utkast 1 (fre)",
          "Kamratgranska en annan grupps rapport",
        ],
      },
      deadlines: [
        {
          date: "2026-11-02T23:59",
          what: "Anmälan till projektgrupp",
          track: "projekt",
          detail: "Anmälan låser också din seminarieklass (C–E).",
        },
      ],
      videos: [
        {
          label: "Projekt: att komma igång",
          len: "8:32",
          url: "https://canvas.education.lu.se/courses/43923/pages/video-projekt-att-komma-igang-8-32",
        },
        {
          label: "Kamratgranskning: varför?",
          len: "6:00",
          url: "https://canvas.education.lu.se/courses/43923/pages/video-kamratgranskning-varfor-6-00",
        },
        {
          label: "The Mom Test — kort intro",
          len: "3:31",
          url: "https://www.youtube.com/watch?v=Hla1jzhan78",
        },
      ],
      readings: [
        {
          id: "bus-mullins",
          area: "BUS",
          title: "Mullins (2010) — What to do before you write a business plan",
          file: "pdfs/bus-mullins-2010.pdf",
          level: "las",
          why: "2 sidor. Grunden för S1-frågan om customer-driven feasibility study.",
          chunks: [
            { label: "Hela (s. 1–2)", page: 1 },
          ],
        },
        {
          id: "bus-osterwalder",
          area: "BUS",
          title: "Osterwalder (2010) — Business Model Environment + SWOT",
          file: "pdfs/bus-osterwalder-swot.pdf",
          level: "las",
          why: "Utdrag ur Business Model Generation, boks. 200–203 och 216–224 = alla 12 sidor i filen.",
          chunks: [
            { label: "Affärsmiljö & trender (s. 1–3)", page: 1 },
            { label: "SWOT-bedömning (s. 4–7)", page: 4 },
            { label: "Threats & opportunities (s. 8–12)", page: 8 },
          ],
        },
        {
          id: "bus-khalimonchuk",
          area: "BUS",
          title: "Khalimonchuk (2021) — How to fill in the Lean Canvas",
          file: "pdfs/bus-khalimonchuk-lean-canvas.pdf",
          level: "las",
          why: "Steg-för-steg-guide du använder direkt i S1 task 2a.",
          chunks: [
            { label: "Guiden, 9 block på 20 min (s. 3–7)", page: 3 },
            { label: "Varför Lean Canvas (s. 2)", page: 2 },
          ],
        },
        {
          id: "bus-bjarnason-2021",
          area: "BUS",
          title: "Bjarnason (2021) — Prototyping practices in software startups",
          file: "pdfs/bus-bjarnason-2021.pdf",
          level: "las",
          why: "Kort konferenspapper (6 s.). Fokus på avsnitt I, II.C–D, V och VI.",
          chunks: [
            { label: "Intro + metod (s. 1–2)", page: 1 },
            { label: "Resultat (s. 3–5)", page: 3 },
            { label: "Diskussion & slutsats (s. 6)", page: 6 },
          ],
        },
        {
          id: "bus-bjarnason-2023",
          area: "BUS",
          title: "Bjarnason m.fl. (2023) — An empirically based model of software prototyping",
          file: "pdfs/bus-bjarnason-2023.pdf",
          level: "las",
          why: "Kursens huvudreferens för prototyping. Läs abstraktet + §5 (modellen) + §6.3 (validering). Hoppa över metodavsnitten.",
          chunks: [
            { label: "Abstrakt (s. 1)", page: 1 },
            { label: "§5 Resultat: PAM-modellen (s. 12–23)", page: 12 },
            { label: "§6.3 Flerfallstudie (s. 24–33)", page: 24 },
          ],
        },
        {
          id: "bus-olsen",
          area: "BUS",
          title: "Olsen (2015) — The Lean Product Playbook",
          file: "pdfs/bus-olsen-lean-product-playbook.pdf",
          level: "las",
          why: "Kursen säger s. xvii–xxii + kap 1–2. I PDF:en = introduktionen och de två första kapitlen.",
          chunks: [
            { label: "Introduktion (s. xvii–xxii → PDF 18–23)", page: 18 },
            { label: "Kap 1: product–market fit (PDF 26–35)", page: 26 },
            { label: "Kap 2: problem- vs lösningsrymd (PDF 36–45)", page: 36 },
          ],
        },
        {
          id: "bus-momtest",
          area: "BUS",
          title: "Fitzpatrick (2013) — The Mom Test",
          file: null,
          link: "https://theforge.mcmaster.ca/wp-content/uploads/2024/02/The-Mom-Test.pdf",
          level: "las",
          why: "Läs s. 7–22 och cheat sheet s. 114–118. Finns även som två korta videor på Canvas.",
          chunks: [],
        },
        {
          id: "bus-tonnquist",
          area: "BUS",
          title: "Tonnquist — Projektledning, avsnitt 2.5 ”Nulägesanalys” (SWOT)",
          file: null,
          link: "https://canvas.education.lu.se/courses/43923/pages/kurslitteratur-med-lashanvisningar",
          level: "valfri",
          why: "Boken finns inte som PDF i Canvas. s. 98–101 (uppl. 7) / 110–113 (uppl. 8) / 108–113 (uppl. 9).",
          chunks: [],
        },
      ],
    },

    /* ------------------------------------------------------------------ KV2 */
    {
      n: 2,
      label: "Kv 2",
      start: "2026-11-09",
      end: "2026-11-15",
      theme: "Öppen källkod & ekosystem",
      summary:
        "OSS-licenser, affärsekosystem och värdet av användardata. Första riktiga inlämningen: projektutkast 1.",
      lectures: [
        {
          day: "tis 10/11",
          time: "15–17",
          room: "E:1406",
          title: "F3 — Affärsekosystem & användardata + SPM I",
          who: "JL",
        },
        {
          day: "ons 11/11",
          time: "13–15",
          room: "E:B",
          title: "F4 — Open source: utveckling & licensiering",
          who: "JL + Mateo Davis (Volvo Cars)",
        },
      ],
      seminar: {
        id: "S2",
        day: "fre 13/11",
        title: "OSS & affärsekosystem",
        leader: "RG",
        track: "Projekt + uppsats",
        file: "pdfs/s2-oss-seco.pdf",
        links: [
          { label: "Veckans To Do (kv 2)", file: "pdfs/kv2-todo.pdf", page: 1 },
        ],
        purpose:
          "Applicera Business Model Canvas på ett företag som bygger på OSS, och analysera ekosystemet kring det.",
        prep: [
          "Gå på F3 (ekosystem, användardata, SPM I) och F4 (OSS-utveckling + licensiering)",
          "Läs Riehle 2009 (§1 och §3) — community vs commercial OSS",
          "Läs Lindman m.fl. 2011 — permissiva vs restriktiva licenser",
          "Skumma Jansen & Cusumano 2012 (§1, 3.2, 3.4, 5, 5.1) — software vs business ecosystem",
          "Gör entry tasks: välj ett företag som använder ett OSS-projekt, och förbered task 1",
          "Läs igenom task 3 så du vet vad som ska göras på plats",
        ],
        questions: [
          {
            q: "Vad är skillnaden mellan ett software ecosystem och ett business ecosystem enligt Jansen & Cusumano? Ge exempel.",
            a: "Jansen & Cusumano §3.2 vs §3.4 (s. 5–7): business ecosystem = nätverk av organisationer kring en plattform/produkt; software ecosystem = samma sak där kärnan är en mjukvaruplattform och deltagarna bygger tillägg på den. Ex: iOS/App Store, Eclipse, Kubernetes.",
          },
          {
            q: "Task 1 — mappa ett företags affärsmodell på BMC utifrån ett OSS-projekt.",
            a: "Välj företag (tips: TODO Group, OSS Capital). Täck alla nio block: value proposition, kunder, kanaler, kundrelationer, intäktsströmmar, nyckelresurser, nyckelaktiviteter, partners, kostnader — och peka ut var OSS-projektet/communityt sitter.",
          },
          {
            q: "Task 2 — permissiv eller restriktiv licens, och vad får det för konsekvenser?",
            a: "Lindman: MIT/BSD/Apache = permissiva (får stängas in i proprietär produkt); GPL/AGPL = restriktiva/copyleft (smittar derivat). Konsekvens: hur mycket av koden du måste öppna, och hur ekosystemets maktfördelning ser ut.",
          },
          {
            q: "Task 3 — vilken roll har företaget i ekosystemet (platform leader, niche player, bridge)?",
            a: "Jansen & Cusumano §5 + Riehle §3: platform leader äger plattformen och governance, niche player bygger komplement, bridge player kopplar ihop ekosystem. Koppla rollen till affärsmodellen.",
          },
        ],
        atSeminar: [
          "Task 1: BMC-mappning av valt företag, presenteras muntligt",
          "Task 2: identifiera och klassificera OSS-licenserna, diskutera implikationer",
          "Task 3: ekosystemanalys — roller, governance, commercial vs community",
        ],
        after: [
          "Planera prototyp av lösningen (projekt task 5) — lo-fi, för att testa product–market fit",
          "Uppdatera affärsmodellen inför utkast 1",
        ],
      },
      deadlines: [
        {
          date: "2026-11-13T23:59",
          what: "P · Utkast 1",
          track: "projekt",
          detail: "Första kompletta versionen av projektrapporten.",
        },
      ],
      readings: [
        {
          id: "oss-riehle",
          area: "OSS",
          title: "Riehle (2009) — The commercial open source business model",
          file: "pdfs/oss-riehle-2009.pdf",
          level: "las",
          why: "Kursen pekar ut §1 och §3. §3 ger definitionerna community vs commercial OSS som du använder i S2.",
          chunks: [
            { label: "§1 Introduktion (s. 1–2)", page: 1 },
            { label: "§3 Community vs commercial OSS (s. 3–5)", page: 3 },
            { label: "§4 Affärsmodellen (s. 5–10, valfri)", page: 5 },
          ],
        },
        {
          id: "oss-lindman",
          area: "OSS",
          title: "Lindman m.fl. (2011) — Matching OSS licenses with business models",
          file: "pdfs/oss-lindman-2011.pdf",
          level: "las",
          why: "Kort IEEE Software-artikel (5 s.) om permissiva vs restriktiva licenser — direkt underlag för S2 task 2.",
          chunks: [{ label: "Hela (s. 1–5)", page: 1 }],
        },
        {
          id: "oss-jansen",
          area: "OSS",
          title: "Jansen & Cusumano (2012) — Defining software ecosystems",
          file: "pdfs/oss-jansen-2012.pdf",
          level: "skum",
          why: "Läs §1, §3.2, §3.4, §5 (intro) och §5.1. Resten är klassificeringsmodell och statistik — skumma.",
          chunks: [
            { label: "§1 + §2 (s. 1–4)", page: 1 },
            { label: "§3.2 Business ecosystems (s. 5)", page: 5 },
            { label: "§3.4 Software ecosystems (s. 6–7)", page: 6 },
            { label: "§5 + §5.1 Governance (s. 11–14)", page: 11 },
          ],
        },
        {
          id: "oss-schottle",
          area: "OSS",
          title: "Schöttle (2019) — Open source license compliance: why and how?",
          file: "pdfs/oss-schottle-2019.pdf",
          level: "las",
          why: "5 sidor om licensuppföljning i praktiken — bra bakgrund både för S2 och för uppsatsens OSS-del.",
          chunks: [{ label: "Hela (s. 1–5)", page: 1 }],
        },
        {
          id: "oss-heidrich",
          area: "OSS",
          title: "Heidrich m.fl. (2016) — Exploiting big data's benefits",
          file: "pdfs/oss-heidrich-2016.pdf",
          level: "skum",
          why: "Kopplar användardata till affärsnytta (F3). 6 sidor — läs inledning och slutsats, skumma mitten.",
          chunks: [{ label: "Hela (s. 1–6)", page: 1 }],
        },
      ],
    },

    /* ------------------------------------------------------------------ KV3 */
    {
      n: 3,
      label: "Kv 3",
      start: "2026-11-16",
      end: "2026-11-22",
      theme: "Projektledning & planering",
      summary:
        "Inga live-föreläsningar — två videoföreläsningar. S3 handlar om att planera implementationen: aktiviteter, effort, resurser.",
      lectures: [
        {
          day: "video",
          time: "—",
          room: "Canvas",
          title: "VF5 — SPM II: planeringstekniker",
          who: "inspelad",
          url: "https://canvas.education.lu.se/courses/43923/pages/video-vf5-spm-ii-lecture-1-01-54",
          note: "Systemanatomi, nätverksplanering, kostnadsuppskattning, risk, resursallokering. 1:01:54.",
        },
        {
          day: "video",
          time: "—",
          room: "Canvas",
          title: "VF6 — Skrivande: skrivprocess & struktur",
          who: "inspelad",
          url: "https://canvas.education.lu.se/courses/43923/pages/video-vf6-presentation-and-writing-1-09",
          note: "Förbereder S4 nästa vecka.",
        },
      ],
      videos: [
        {
          label: "VF5a — Systemanatomi & planering",
          len: "11:16",
          url: "https://canvas.education.lu.se/courses/43923/pages/video-vf5a-system-anatomiplanering-11-16",
        },
        {
          label: "VF5b — Nätverksplanering",
          len: "7:05",
          url: "https://canvas.education.lu.se/courses/43923/pages/video-vf5b-natverksplanering-7-05",
        },
        {
          label: "VF5c — Metoder för kostnadsuppskattningar",
          len: "12:50",
          url: "https://canvas.education.lu.se/courses/43923/pages/video-vf5c-metoder-for-kostnadsuppskattningar-12-50",
        },
        {
          label: "VF5d — Riskhantering",
          len: "9:04",
          url: "https://canvas.education.lu.se/courses/43923/pages/video-vf5d-riskhantering-9-04",
        },
        {
          label: "VF5e — Resursallokering",
          len: "6:59",
          url: "https://canvas.education.lu.se/courses/43923/pages/video-vf5e-resursallokering-6-59",
        },
      ],
      seminar: {
        id: "S3",
        day: "fre 20/11",
        title: "Projektplanering (SPM)",
        leader: "MW",
        track: "Projekt",
        file: "pdfs/s3-project-planning.pdf",
        purpose:
          "Ta fram ledtid, resurser och kostnad för att bygga produkten — dvs. en första implementationsplan.",
        prep: [
          "Titta på VF5 (SPM II) och VF6 (skrivande)",
          "Läs McBride 2016 (s. xiii–xiv, 1–2)",
          "Läs Pasha m.fl. 2018, avsnitt I–III",
          "Läs Ghazi m.fl. 2014 (tabell 1 och 2)",
          "Läs Taxén 2011 (utdrag, särskilt kap 2)",
          "Entry task 1a–d i projektgruppen; fråga 2–3 individuellt",
        ],
        questions: [
          {
            q: "1a–d. Vilka krav har er produkt? Användningsfall, lo-fi-prototyp, kvalitetsaspekter, begränsningar.",
            a: "Krav är input till planeringen. Gör en enkel prototyp och visa för potentiella användare (projekt task 5 + Bjarnason 2023).",
          },
          {
            q: "Ghazi m.fl. menar att teknik spelar mindre roll än ledning för projektframgång. Betyder det att teknik är oviktigt?",
            a: "Nej — tabell 1–2 visar att managementfaktorer oftare förklarar misslyckanden, men teknik är en nödvändig förutsättning. Diskutera urvalsbias: projekten som studeras har redan teknik.",
          },
          {
            q: "Vad är skillnaden mellan en systemanatomi och en projektanatomi?",
            a: "Taxén kap 2: systemanatomi = produktens delar och deras beroenden (vad som ska byggas); projektanatomi = arbetet/aktiviteterna och deras beroenden (hur det byggs). Anatomidagen i S3 gör systemanatomin först.",
          },
        ],
        atSeminar: [
          "Task 1: anatomidag — gör en systemanatomi (projekt 6a)",
          "Task 2: identifiera aktiviteter till implementationsplanen (6b)",
          "Task 3: uppskatta effort och resurstyp per aktivitet (6c–d)",
          "Task 4: första versionen av implementationsplanen (6e)",
        ],
        after: [
          "Riskhantering: identifiera, analysera och prioritera risker (projekt task 7)",
          "Prototypa för att validera product–market fit (task 5)",
          "Marknadsanalys med SWOT (task 8)",
          "Uppdatera rapporten och lämna utkast 2 (söndag)",
        ],
      },
      deadlines: [
        {
          date: "2026-11-18T23:59",
          what: "Kamratgranskning av P · Utkast 1",
          track: "projekt",
          detail: "Görs individuellt, på en annan grupps rapport.",
        },
        {
          date: "2026-11-20T23:59",
          what: "Anmälan av uppsatsgrupp",
          track: "uppsats",
          detail: "Grupperna fryses efter detta. Kontrollera i Canvas → People → Uppsatsgrupp.",
        },
      ],
      readings: [
        {
          id: "spm-mcbride",
          area: "SPM",
          title: "McBride (2016) — Project management basics",
          file: "pdfs/spm-mcbride-2016.pdf",
          level: "las",
          why: "Kursen säger s. xiii–xiv och 1–2 — hela utdraget är 4 sidor.",
          chunks: [{ label: "Hela (s. 1–4)", page: 1 }],
        },
        {
          id: "spm-ghazi",
          area: "SPM",
          title: "Ghazi m.fl. (2014) — Looking for the Holy Grail of software development",
          file: "pdfs/spm-ghazi-2014.pdf",
          level: "las",
          why: "4 sidor. Tabell 1 och 2 är underlaget för S3-fråga 2 (teknik vs management).",
          chunks: [
            { label: "Hela (s. 1–4), tabell 1–2 på s. 3", page: 1 },
          ],
        },
        {
          id: "spm-taxen",
          area: "SPM",
          title: "Taxén (2011) — System anatomy (utdrag)",
          file: "pdfs/spm-taxen-2011.pdf",
          level: "las",
          why: "Läs kap 2 (s. 1–4) — det är anatomibegreppet du använder i S3. Kap 4–5 skummas.",
          chunks: [
            { label: "Kap 2: systemanatomi (s. 1–4)", page: 1 },
            { label: "Utdrag kap 4–5 (s. 5–14, skumma)", page: 5 },
          ],
        },
        {
          id: "spm-pasha",
          area: "SPM",
          title: "Pasha m.fl. (2018) — Critical analysis of software risk management techniques",
          file: "pdfs/spm-pasha-2018.pdf",
          level: "skum",
          why: "Kursen säger avsnitt I–III. Det är s. 1–8; IV och framåt är jämförelsemodell.",
          chunks: [
            { label: "§I–III (s. 1–8)", page: 1 },
            { label: "§IV–V jämförelse (s. 8–12, valfri)", page: 8 },
          ],
        },
        {
          id: "spm-hughes-risk",
          area: "SPM",
          title: "Hughes & Cotterell — Metoder för riskanalys (kap 2)",
          file: "pdfs/spm-hughes-ch2-risk.pdf",
          level: "las",
          why: "2 sidor. Direkt användbart för riskavsnittet i projektrapporten.",
          chunks: [{ label: "Hela (s. 1–2)", page: 1 }],
        },
        {
          id: "spm-hughes-resurs",
          area: "SPM",
          title: "Hughes & Cotterell — Resursallokering (kap 8)",
          file: "pdfs/spm-hughes-ch8-resource.pdf",
          level: "las",
          why: "2 sidor om resursallokering.",
          chunks: [{ label: "Hela (s. 1–2)", page: 1 }],
        },
        {
          id: "spm-hughes-kostnad",
          area: "SPM",
          title: "Hughes & Cotterell — Metoder för kostnadsuppskattning (kap 5)",
          file: "pdfs/spm-hughes-ch5-cost.pdf",
          level: "valfri",
          why: "15 sidor. Skumma om ni redan har en uppskattningsmetod i gruppen.",
          chunks: [{ label: "Hela (s. 1–15)", page: 1 }],
        },
        {
          id: "spm-tonnquist",
          area: "SPM",
          title: "Tonnquist — Projektledning kap 4–5, 7–8, 10",
          file: null,
          link: "https://canvas.education.lu.se/courses/43923/pages/kurslitteratur-med-lashanvisningar",
          level: "valfri",
          why: "Boken finns inte som PDF. Riskkapitlet (kap 10, s. 229–238) är det mest användbara.",
          chunks: [],
        },
      ],
    },

    /* ------------------------------------------------------------------ KV4 */
    {
      n: 4,
      label: "Kv 4",
      start: "2026-11-23",
      end: "2026-11-29",
      theme: "Skrivande & juridik (intro)",
      summary:
        "F8 flyttades hit — juridikföreläsningen går före S5. S4 handlar om att skriva och presentera. Projektutkast 2 lämnas in.",
      lectures: [
        {
          day: "tis 24/11",
          time: "15–17",
          room: "E:1406",
          title: "F8 (flyttad) — Patent, copyright & GDPR",
          who: "Fredrik Edman (LU Innovation)",
          note: "De juridiska aspekterna ska beskrivas i uppsatsen — ta anteckningar du kan återanvända.",
        },
        {
          day: "ons 25/11",
          time: "13–15",
          room: "E:B",
          title: "F7 — SPM IRL + efterläsning: projektplanering & skrivande",
          who: "Marie Grönlund & Martin Billgren (Axis) + EB",
          note: "Del 2: konkreta tips på projektplanen och betygskriterierna för uppsatsen.",
        },
      ],
      seminar: {
        id: "S4",
        day: "fre 27/11",
        title: "Uppsats kick-off & skrivande",
        leader: "MW",
        track: "Projekt + uppsats",
        file: "pdfs/s4-presentation-writing.pdf",
        links: [
          { label: "Uppsatsuppgiften", file: "pdfs/essay-assignment.pdf", page: 1 },
          { label: "Veckans To Do (kv 4)", file: "pdfs/kv4-todo.pdf", page: 1 },
          { label: "F7-slides: planering & skrivande", file: "pdfs/f7b-planering-skrivande.pdf", page: 1 },
        ],
        purpose:
          "Kom igång med uppsatsen: ämne, ekosystemfigur, introduktion enligt top-down-moves och referenslista.",
        prep: [
          "Titta på VF6 och gå på F7",
          "Läs Tonnquist kap 6 (presentationsteknik), Höst 2006 s. 60–70, Höst 2022 s. 9–16",
          "Läs Bjarnason 2019 (Structuring Text) och checklistan ”Att skriva på engelska”",
          "Läs uppsatsbeskrivningen (Essay.pdf)",
          "Gör quizet om referenser i Canvas",
          "Kontrollera att din uppsatsgrupp är registrerad",
        ],
        questions: [
          {
            q: "Vad innebär det att en källa är peer reviewed, och hur avgör du det?",
            a: "Artikeln är granskad av ämnesexperter före publicering. Kolla tidskriftens/conferensens review-process, eller filtrera på ”Peer Reviewed” i LUB:s Finn. Alla peer review-referenser måste vara åtkomliga via finn.lub.lu.se.",
          },
          {
            q: "Hur bygger du en Territory–Niche-introduktion enligt Bjarnason 2019?",
            a: "Territory = det breda området (t.ex. mobila betaltjänster), Niche = din specifika produkt/tjänst och varför den är intressant. Moves & steps-strukturen finns i Bjarnason 2019 (2 sidor).",
          },
          {
            q: "Vilken retorisk disposition använder du för att argumentera?",
            a: "Tonnquist: inledning → tes/argument → motargument → slutsats. Öva på 5–10 min inför seminariet.",
          },
        ],
        atSeminar: [
          "Task 1: argumentera enligt retorisk disposition",
          "Task 2: hitta territory/niche och förbättra Executive summary med top-down writing",
          "Task 3: välj uppsatsämne och system/tjänst",
          "Task 4: skissa ekosystemfigur + skeleton för Introduction",
          "Task 5: första referenslista med peer-reviewed källor från Finn",
        ],
        after: [
          "Läraråterkoppling på projektutkast 2 kommer i kv 5 — arbeta in den",
          "Påbörja uppsatsutkast 1 (deadline onsdag kv 5)",
        ],
      },
      deadlines: [
        {
          date: "2026-11-26T23:59",
          what: "S4-förberedelse + quiz om referenser",
          track: "seminarium",
          detail: "Quizet är poängsatt (4 p) och ska göras före seminariet.",
        },
        {
          date: "2026-11-29T23:59",
          what: "P · Utkast 2 (med läraråterkoppling)",
          track: "projekt",
          detail: "Andra versionen — den läraren ger återkoppling på.",
        },
      ],
      videos: [
        {
          label: "Skrivprocessen: skapa och använda outlines",
          len: "7:24",
          url: "https://www.youtube.com/watch?v=_ZWe3mmLcoA",
        },
        {
          label: "Strukturera texten för överskådlighet",
          len: "8:15",
          url: "https://www.youtube.com/watch?v=yuxPa2zgpnM",
        },
        {
          label: "Skapa flyt med styckeindelning & kärnmeningar",
          len: "1:34",
          url: "https://www.youtube.com/watch?v=-NCDpG-pfEs",
        },
        {
          label: "Integrera källor: positionering och stance",
          len: "6:43",
          url: "https://www.youtube.com/watch?v=yMRGXVI_hqo",
        },
      ],
      readings: [
        {
          id: "pre-bjarnason",
          area: "PRE",
          title: "Bjarnason (2019) — Structuring text: top-down writing & section moves",
          file: "pdfs/pre-bjarnason-structuring-text-2019.pdf",
          level: "las",
          why: "2 sidor som styr hela uppsatsens introduktion. Läs före S4.",
          chunks: [
            { label: "Moves & steps (s. 1)", page: 1 },
            { label: "Exempel på en introduktion (s. 2)", page: 2 },
          ],
        },
        {
          id: "pre-host-2006",
          area: "PRE",
          title: "Höst m.fl. (2006) — Att genomföra examensarbete (utdrag)",
          file: "pdfs/pre-host-exjobb-2006.pdf",
          level: "las",
          why: "Kursen säger s. 60–70 (och 127–130). Hela utdraget är 8 sidor.",
          chunks: [{ label: "Hela (s. 1–8)", page: 1 }],
        },
        {
          id: "pre-host-2022",
          area: "PRE",
          title: "Höst (2022) — EDAA35, kapitel 3 och 7",
          file: "pdfs/pre-host-edaa35-2022.pdf",
          level: "skum",
          why: "Kursen säger kap 3 s. 9–16 och kap 7 s. 51–60. I PDF:en: kap 3 = s. 15–22, kap 7 = s. 57–66.",
          chunks: [
            { label: "Kap 3: vetenskapliga artiklar & sökning (s. 15–22)", page: 15 },
            { label: "Kap 7: referenshantering (s. 57–66)", page: 57 },
          ],
        },
        {
          id: "pre-tonnquist",
          area: "PRE",
          title: "Tonnquist — Presentationsteknik & retorik (kap 6)",
          file: null,
          link: "https://canvas.education.lu.se/courses/43923/pages/kurslitteratur-med-lashanvisningar",
          level: "valfri",
          why: "s. 136–140 (uppl. 8) / 148–152 (uppl. 9). Boken finns inte som PDF.",
          chunks: [],
        },
        {
          id: "pre-lth-canvas",
          area: "PRE",
          title: "LTH:s Canvas-yta för skrivande & presentation",
          file: null,
          link: "https://canvas.education.lu.se/courses/12628",
          level: "valfri",
          why: "Samlar videor och checklistor. Använd som uppslagsverk, inte som sammanhängande läsning.",
          chunks: [],
        },
      ],
    },

    /* ------------------------------------------------------------------ KV5 */
    {
      n: 5,
      label: "Kv 5",
      start: "2026-11-30",
      end: "2026-12-06",
      theme: "Juridik",
      summary:
        "Ingen föreläsning — hela veckan kretsar kring S5 och uppsatsutkast 1. Läraråterkopplingen på projektutkast 2 kommer nu.",
      lectures: [],
      seminar: {
        id: "S5",
        day: "fre 4/12",
        title: "Juridik: patent, copyright, varumärke, GDPR",
        leader: "MW",
        track: "Uppsats",
        file: "pdfs/s5-legal.pdf",
        links: [
          { label: "F8-slides: patent, copyright & GDPR", file: "pdfs/f8-legal-patent-gdpr.pdf", page: 1 },
        ],
        purpose:
          "Förstå hur IPR och dataskydd träffar mjukvara, och hur du beskriver det i uppsatsens Section 3.",
        prep: [
          "Läs D1 WIPO (s. 3–7, 10–11, 14–15, 22–24)",
          "Läs D3 IPR i mjukvaruutveckling (s. 1–4, 5–7, 12)",
          "Läs D4 GDPR – Enkla grunder (alla 4 sidor)",
          "Läs D5 GDPR – Bättre regler för små företag (s. 1, 3–4)",
          "Läs Gatto 2019 (s. 1–4)",
          "Läs ”Patents and software in the EU”, avsnitt 3.3",
          "Svara på de fem entry-frågorna individuellt",
        ],
        questions: [
          {
            q: "Varför ska vi främja IPR?",
            a: "D1 s. 4: rättigheterna ger skapare möjlighet att få avkastning på tid och pengar, vilket driver innovation och kulturell produktion — och patentsystemet tvingar fram offentliggörande som gynnar alla.",
          },
          {
            q: "Vad har den vanliga konsumenten för nytta av IPR?",
            a: "D1 s. 5 (”Striking a balance”): fungerande branscher (film, musik, mjukvara) växer tack vare copyright; varumärken motverkar piratkopior; patentsystemet sprider kunskap.",
          },
          {
            q: "Varför är det viktigt att dokumentera och granska (audita) källkoden innan release?",
            a: "Gatto s. 2 (tainting) + D3 s. 12 (§4.4–4.5): du måste veta vilka komponenter och licenser som ingår, annars kan du tvingas öppna proprietär kod eller bryta mot licensvillkor. Audit = kontrollera copyright-notiser, licenser och att villkoren uppfylls.",
          },
          {
            q: "Vilka personuppgifter räknas som känsliga enligt GDPR?",
            a: "D4 s. 2: etniskt ursprung, politiska åsikter, religiös/filosofisk övertygelse, hälsa, sexualliv — samt genetiska och biometriska uppgifter.",
          },
          {
            q: "Får ett företag registrera uppgifter om kunders fritidsintressen? Varför/varför inte, och när?",
            a: "D4 s. 3: ja, men normalt bara med samtycke (eller annan rättslig grund), och uppgifterna måste vara relevanta för kundrelationen. Ändamålsbegränsning gäller — de får inte återanvändas för något annat syfte.",
          },
        ],
        atSeminar: [
          "Task 1: matris — vilka IPR skyddar mjukvarufunktioner, design, UI respektive kod?",
          "Task 1b: vad är idén med patentsystemet, och fungerar det för mjukvarupatent?",
          "Task 2: koppla IPR till ditt uppsats-case + skissa Section 3",
          "Task 3: OSS — vilken IPR skyddar OSS-policy, vilka licenser ”taintar”, varför dual licensing?",
        ],
        after: [
          "Skriv klart uppsatsutkast 1 (deadline onsdag, men lämna i tid)",
          "Arbeta in läraråterkopplingen på projektutkast 2",
        ],
      },
      deadlines: [
        {
          date: "2026-12-02T23:59",
          what: "U · Utkast 1",
          track: "uppsats",
          detail: "Första kompletta uppsatsversionen — grunden för kamratgranskningen i kv 6.",
        },
        {
          date: "2026-12-03T23:59",
          what: "S5-förberedelse",
          track: "seminarium",
          detail: "Seminariet är fredag 4/12.",
        },
      ],
      readings: [
        {
          id: "leg-d1",
          area: "LEG",
          title: "D1 WIPO — What is intellectual property?",
          file: "pdfs/leg-d1-wipo-what-is-ip.pdf",
          level: "las",
          why: "Läs 3–7, 10–11, 14–15 och 22–24. Hoppa över patentens territoriella förfarande (8–9), geografiska indikationer (18–21) och om WIPO som organisation (27–28).",
          chunks: [
            { label: "Vad är IP + varför det spelar roll (s. 3–4)", page: 3 },
            { label: "Kategorier + patent (s. 5–7)", page: 5 },
            { label: "Industrial design (s. 10–11)", page: 10 },
            { label: "Varumärken (s. 14–15)", page: 14 },
            { label: "Copyright & related rights (s. 22–24)", page: 22 },
          ],
        },
        {
          id: "leg-d3",
          area: "LEG",
          title: "D3 European IPR Helpdesk — IPR management in software development",
          file: "pdfs/leg-d3-ipr-in-software.pdf",
          level: "las",
          why: "Viktigast av allt: tabellen på s. 3 som mappar IPR-typ mot mjukvarukomponent (Task 1). Läs även licenskategorierna s. 5–7 och compliance s. 12.",
          chunks: [
            { label: "§1 IPR-typer + tabellen (s. 2–4)", page: 2 },
            { label: "§2.1 FOSS-licenser: permissiv/reciprok/kontextuell (s. 5–7)", page: 5 },
            { label: "§4.3–4.5 dokumentera, spåra, audita (s. 12)", page: 12 },
          ],
        },
        {
          id: "leg-d4",
          area: "LEG",
          title: "D4 Datainspektionen — Enkla grunder i dataskydd",
          file: "pdfs/leg-d4-gdpr-grunder.pdf",
          level: "las",
          why: "4 sidor infografik. Svarar ordagrant på två av entry-frågorna (känsliga uppgifter s. 2, fritidsintressen s. 3).",
          chunks: [
            { label: "Vad är en personuppgift? (s. 1)", page: 1 },
            { label: "Rättsliga grunder + känsliga uppgifter (s. 2)", page: 2 },
            { label: "Får man spara kunders intressen? (s. 3–4)", page: 3 },
          ],
        },
        {
          id: "leg-d5",
          area: "LEG",
          title: "D5 Dataskydd — Bättre regler för små företag",
          file: "pdfs/leg-d5-gdpr-sma-foretag.pdf",
          level: "skum",
          why: "Broschyr. Läs vad som räknas som personuppgift (s. 1) och vad företag måste göra (s. 3–4).",
          chunks: [
            { label: "Vad är personuppgifter (s. 1)", page: 1 },
            { label: "Vad ditt företag måste göra (s. 3–4)", page: 3 },
          ],
        },
        {
          id: "leg-gatto",
          area: "LEG",
          title: "Gatto (2019) — Open source software policies",
          file: "pdfs/leg-gatto-2019.pdf",
          level: "las",
          why: "Kärnan för Task 3: tainting (s. 2), patent (s. 3) och dual licensing (s. 4). Policychecklistan s. 4–6 skummas.",
          chunks: [
            { label: "Varför OSS-policy + tainting (s. 1–2)", page: 1 },
            { label: "Patent i OSS-licenser (s. 3)", page: 3 },
            { label: "Dual licensing + bidra tillbaka (s. 4)", page: 4 },
          ],
        },
        {
          id: "leg-openlearn",
          area: "LEG",
          title: "Patents and software in the EU (OpenLearn, avsnitt 3.3)",
          file: null,
          link: "https://www.open.edu/openlearn/science-maths-technology/software-and-the-law/content-section-3.3",
          level: "las",
          why: "Kort intervju med EPO om varför mjukvara ”som sådan” inte är patenterbart i Europa och vad som krävs i stället (teknisk bidrag). Läs bara 3.3.",
          chunks: [],
        },
        {
          id: "leg-d2",
          area: "LEG",
          title: "D2 WIPO — Technology trends 2019: Artificial Intelligence (extraläsning)",
          file: "pdfs/leg-d2-wipo-ai.pdf",
          level: "valfri",
          why: "Bara om din uppsats har AI-koppling. 158 sidor — läs sammanfattningen.",
          chunks: [{ label: "Sammanfattning (s. 1–20)", page: 1 }],
        },
      ],
    },

    /* ------------------------------------------------------------------ KV6 */
    {
      n: 6,
      label: "Kv 6",
      start: "2026-12-07",
      end: "2026-12-13",
      theme: "Etik",
      summary:
        "Sista föreläsningen och sista temat. Projektet ska vara klart (slutversion) och uppsatsutkast 1 kamratgranskas.",
      lectures: [
        {
          day: "ons 9/12",
          time: "13–15",
          room: "E:B",
          title: "F9 — Etik för ingenjörer",
          who: "Per Runeson (LTH CS)",
        },
      ],
      extra: [
        {
          day: "tis 8/12",
          time: "9–14",
          room: "E:2113c",
          title: "Resurstid — frågor på projekt och uppsats",
          note: "Anmälan via Canvas.",
        },
      ],
      seminar: {
        id: "S6",
        day: "fre 11/12",
        title: "Etik i mjukvaruutveckling",
        leader: "MW",
        track: "Uppsats",
        file: "pdfs/s6-ethics.pdf",
        purpose:
          "Träna på att identifiera etiska dilemman och göra en etisk bedömning av din uppsats produkt/tjänst.",
        prep: [
          "Gå på F9 (etik för ingenjörer)",
          "Läs Berenbach & Broy 2009",
          "Läs Hatton & van Genuchten 2016",
          "Läs Olsen 2008 — The $100,000 keying error",
          "Läs Rashid m.fl. 2009",
          "Läs Spinellis 2016",
          "Svara på de tre entry-frågorna individuellt",
        ],
        questions: [
          {
            q: "Vilka etiska dilemman tar Berenbach upp, och hur kan de hanteras?",
            a: "Berenbach listar bl.a. mission impossible, mea culpa, rush job, not my problem, nondiligence, fictionware/vaporware, cancelled vacation, sweep it under the rug. Använd tabellen i S6 för att ge ett exempel per dilemma ur ditt projekt.",
          },
          {
            q: "Vad menas med ”dual use”? Ge tre exempel med ett dilemma.",
            a: "Rashid m.fl.: teknik som kan användas både civilt och militärt/skadligt. Egna exempel: bildanalys (medicinsk vs målstyrning), kryptering (integritet vs brott), drönare, ansiktsigenkänning, öppen källkod i missilsystem.",
          },
          {
            q: "Vad krävs för att undvika det tekniska felet i ”The $100,000 Keying Error”?",
            a: "Olsen 2008: felet var en inmatning som accepterades utan validering. Krävs rimlig indata-validering, dubbelkontroll vid stora belopp och ett gränssnitt som inte tillåter uppenbart orimliga värden.",
          },
        ],
        atSeminar: [
          "Task 1: debatt om ingenjörens ansvar (case 1–3, pro/contra)",
          "Task 2: para ihop Berenbachs dilemman med exempel från ditt projekt",
          "Task 3a–b: etisk bedömning av uppsatsens produkt + bedrägeririsk",
          "Task 3c: skissa Section 4 (etik) i uppsatsen",
          "Task 3d: revidera abstraktet",
        ],
        after: [
          "Slutversion av projektrapporten (söndag)",
          "Uppsatsutkast 2 till måndag kv 7",
        ],
      },
      deadlines: [
        {
          date: "2026-12-07T23:59",
          what: "Kamratgranskning av U · Utkast 1",
          track: "uppsats",
          detail: "Individuell granskning av en annan grupps uppsats.",
        },
        {
          date: "2026-12-10T23:59",
          what: "S6-förberedelse",
          track: "seminarium",
          detail: "Seminariet är fredag 11/12.",
        },
        {
          date: "2026-12-13T23:59",
          what: "P · Slutversion",
          track: "projekt",
          detail: "Projektrapporten ska vara klar. Detta är projektets sista inlämning (pitch återstår).",
        },
      ],
      readings: [
        {
          id: "eth-berenbach",
          area: "ETH",
          title: "Berenbach & Broy (2009) — Professional and ethical dilemmas in SE",
          file: "pdfs/eth-berenbach-2009.pdf",
          level: "las",
          why: "7 sidor. Huvudkällan för S6 task 2 — dilemmatabellen.",
          chunks: [{ label: "Hela (s. 1–7)", page: 1 }],
        },
        {
          id: "eth-rashid",
          area: "ETH",
          title: "Rashid m.fl. (2009) — Software engineering ethics in a digital world",
          file: "pdfs/eth-rashid-2009.pdf",
          level: "las",
          why: "8 sidor. Dual use-diskussionen som entry-fråga 2 bygger på.",
          chunks: [{ label: "Hela (s. 1–8)", page: 1 }],
        },
        {
          id: "eth-olsen",
          area: "ETH",
          title: "Olsen (2008) — The $100,000 keying error",
          file: "pdfs/eth-olsen-2008.pdf",
          level: "las",
          why: "3 sidor. Fallet som entry-fråga 3 och debatt-case 2 utgår från.",
          chunks: [{ label: "Hela (s. 1–3)", page: 1 }],
        },
        {
          id: "eth-hatton",
          area: "ETH",
          title: "Hatton & van Genuchten (2016) — When software crosses a line",
          file: "pdfs/eth-hatton-2016.pdf",
          level: "las",
          why: "3 sidor om när mjukvara blir farlig.",
          chunks: [{ label: "Hela (s. 1–3)", page: 1 }],
        },
        {
          id: "eth-spinellis",
          area: "ETH",
          title: "Spinellis (2016) — Developer, debug thyself",
          file: "pdfs/eth-spinellis-2016.pdf",
          level: "las",
          why: "3 sidor, kort och läsvärd.",
          chunks: [{ label: "Hela (s. 1–3)", page: 1 }],
        },
      ],
    },

    /* ------------------------------------------------------------------ KV7 */
    {
      n: 7,
      label: "Kv 7",
      start: "2026-12-14",
      end: "2026-12-20",
      theme: "Projektredovisning",
      summary:
        "Sista veckan: pitch för projekten och du är diskutant på ett annat projekt. Inga föreläsningar, ingen ny läsning.",
      lectures: [],
      seminar: {
        id: "S7",
        day: "fre 18/12",
        title: "Affärspitch + diskutantroll",
        leader: "MW",
        track: "Projekt",
        file: "pdfs/project-assignment.pdf",
        purpose:
          "Pitcha ert projekt och agera diskutant på ett annat projekts pitch.",
        prep: [
          "Skicka rapporten till diskussionsgruppen senast 2 dagar före S7",
          "Ladda upp presentationsmaterial senast dagen före S7",
          "Läs det projekt du ska vara diskutant på (task 13)",
          "Förbered frågor till det projektet",
        ],
        questions: [
          {
            q: "Vad ska pitchen innehålla?",
            a: "Projekt task 12: problem, lösning, affärsmodell, ekosystem, plan och det viktigaste du lärt dig. Se betygskriterierna i Project.pdf.",
          },
          {
            q: "Vad innebär diskutantrollen?",
            a: "Projekt task 13: läs rapporten i förväg, ställ genomtänkta frågor på pitchen och ge konstruktiv återkoppling.",
          },
        ],
        atSeminar: [
          "Pitcha ert projekt",
          "Var diskutant på ett annat projekt",
        ],
        after: ["Inget — bara uppsatsens slutversion kvar (7 januari)"],
      },
      deadlines: [
        {
          date: "2026-12-14T23:59",
          what: "U · Utkast 2",
          track: "uppsats",
          detail: "Andra uppsatsversionen, med kamratgranskning.",
        },
        {
          date: "2026-12-15T10:00",
          what: "P · Rapport till diskutanterna",
          track: "projekt",
          detail: "2 dagar före S7 — mejla/skicka rapporten.",
        },
        {
          date: "2026-12-16T10:00",
          what: "P · Presentationsmaterial",
          track: "projekt",
          detail: "1 dag före S7.",
        },
        {
          date: "2026-12-18T23:59",
          what: "Kamratgranskning av U · Utkast 2",
          track: "uppsats",
          detail: "Görs individuellt.",
        },
      ],
      readings: [],
    },

    /* ------------------------------------------------------------------ JAN */
    {
      n: 8,
      label: "Jan",
      start: "2027-01-04",
      end: "2027-01-10",
      theme: "Uppsatsens slutversion",
      summary: "Enda kvarvarande momentet efter juluppehållet.",
      lectures: [],
      seminar: null,
      deadlines: [
        {
          date: "2027-01-07T23:59",
          what: "U · Slutversion",
          track: "uppsats",
          detail: "Sista inlämningen i kursen.",
        },
      ],
      readings: [],
    },
  ],

  /* Projektets och uppsatsens uppgiftstrappa, för referens. */
  tracks: {
    projekt: [
      ["Task 1", "Bilda projektgrupp och välj idé"],
      ["Task 2", "Skissa affärsmodell, planera och gör MOM-test"],
      ["Task 3", "Utkast 1 av rapporten"],
      ["Task 4", "Kamratgranska en annan grupps rapport"],
      ["Task 5", "Validera product–market fit med prototyp"],
      ["Task 6", "Implementationsplanering (anatomi, aktiviteter, effort)"],
      ["Task 7", "Riskhantering"],
      ["Task 8", "Marknadsanalys med SWOT"],
      ["Task 9", "Utkast 2"],
      ["Task 10", "Slutversion av rapporten"],
      ["Task 11", "Skicka rapporten till diskutanterna"],
      ["Task 12", "Pitcha"],
      ["Task 13", "Var diskutant på ett annat projekt"],
    ],
    uppsats: [
      ["Task 1", "Välj ämne och grupp"],
      ["Task 2", "Skeleton: introduktion, ekosystemfigur, referenser"],
      ["Task 3", "Utkast 1"],
      ["Task 4", "Kamratgranskning + juridik- och etikavsnitt (4c), abstrakt (4e)"],
      ["Task 5", "Utkast 2"],
      ["Task 6", "Slutversion (max 4 sidor exkl. referenser, IEEE-mall)"],
    ],
  },
};
