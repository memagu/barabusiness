/* ETSF25 – kursöversikt.
   Fyra vyer (Nu, Vecka, Material, Uppgifter) bakom en sidebar.
   Ingen server: allt renderas ur data/course.js. */

(() => {
  "use strict";

  const C = window.COURSE;
  const STORE = "etsf25-progress-v1";

  const $ = (sel, root = document) => root.querySelector(sel);
  const el = (tag, cls, txt) => {
    const n = document.createElement(tag);
    if (cls) n.className = cls;
    if (txt != null) n.textContent = txt;
    return n;
  };

  const icon = (name, size = 14) => {
    const NS = "http://www.w3.org/2000/svg";
    const svg = document.createElementNS(NS, "svg");
    svg.setAttribute("class", "ico");
    svg.setAttribute("width", size);
    svg.setAttribute("height", size);
    svg.setAttribute("aria-hidden", "true");
    svg.setAttribute("focusable", "false");
    const use = document.createElementNS(NS, "use");
    use.setAttribute("href", "#i-" + name);
    svg.append(use);
    return svg;
  };

  /* ------------------------------------------------------------- state */

  let state = {};
  try {
    state = JSON.parse(localStorage.getItem(STORE) || "{}");
  } catch {
    state = {};
  }

  const isDone = (k) => !!state[k];

  function setDone(key, val) {
    if (val) state[key] = 1;
    else delete state[key];
    try {
      localStorage.setItem(STORE, JSON.stringify(state));
    } catch {}
    updateProgress();
  }

  /* ------------------------------------------------------------- datum */

  const DAY = 864e5;
  const parse = (s) => new Date(s);
  const today = () => {
    const d = new Date();
    d.setHours(0, 0, 0, 0);
    return d;
  };
  const fmtShort = (d) => d.toLocaleDateString("sv-SE", { day: "numeric", month: "short" });
  const fmtDay = (d) => d.toLocaleDateString("sv-SE", { weekday: "short", day: "numeric", month: "short" });
  const fmtTime = (d) => d.toLocaleTimeString("sv-SE", { hour: "2-digit", minute: "2-digit" });

  function countdown(due) {
    const d0 = new Date(due);
    d0.setHours(0, 0, 0, 0);
    const days = Math.round((d0 - today()) / DAY);
    if (days < 0) return { text: days === -1 ? "igår" : `${-days} d sedan`, bad: true, past: true };
    if (days === 0) return { text: "idag", bad: true, today: true };
    if (days === 1) return { text: "imorgon", bad: true };
    return { text: `om ${days} d`, bad: days <= 3 };
  }

  function weekState(w) {
    const t = today();
    if (t > parse(w.end + "T23:59")) return "past";
    if (t >= parse(w.start + "T00:00")) return "current";
    return "future";
  }

  const allDeadlines = () =>
    C.weeks
      .flatMap((w) =>
        (w.deadlines || []).map((d) => ({ ...d, week: w.n, weekLabel: w.label, due: parse(d.date) }))
      )
      .sort((a, b) => a.due - b.due);

  const PREF_KEY = "etsf25-prefs";
  let prefs = { pdf: "tab" };
  try {
    prefs = { pdf: "tab", ...JSON.parse(localStorage.getItem(PREF_KEY) || "{}") };
  } catch {}

  function savePrefs() {
    try {
      localStorage.setItem(PREF_KEY, JSON.stringify(prefs));
    } catch {}
  }

  /* Dokument öppnas i ny flik som förval; inbäddad vy är ett tillval. */
  function docLink(a, file, page, title) {
    const p = Number(page) || 1;
    a.href = `${file}#page=${p}`;
    if (prefs.pdf === "embed") {
      a.dataset.pdf = file;
      a.dataset.page = String(p);
      a.dataset.title = title || a.textContent.trim();
    } else {
      a.target = "_blank";
      a.rel = "noopener";
    }
    return a;
  }

  const LEVEL = { las: "Läs", skum: "Skumma", valfri: "Valfri" };
  const AREA_NAMES = {
    BUS: "Business & innovation",
    OSS: "Open source & ekosystem",
    SPM: "Projektledning",
    PRE: "Skrivande & presentation",
    LEG: "Juridik",
    ETH: "Etik",
  };

  /* -------------------------------------------------------------- tema */

  const themeBtn = $("#themeBtn");
  const themeMeta = $("#themeColor");

  function resolveTheme(pref) {
    if (pref === "auto") return matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
    return pref === "dark" ? "dark" : "light";
  }

  function applyTheme(pref, persist) {
    const mode = resolveTheme(pref);
    document.documentElement.dataset.theme = mode;
    document.documentElement.dataset.pref = pref;
    if (themeMeta) themeMeta.content = mode === "dark" ? "#141513" : "#f4f3ef";
    if (themeBtn) {
      themeBtn.innerHTML = `<svg class="ico" width="15" height="15" aria-hidden="true" focusable="false"><use href="#i-${
        mode === "dark" ? "sun" : "moon"
      }"></use></svg>`;
      themeBtn.setAttribute("aria-label", mode === "dark" ? "Byt till ljust tema" : "Byt till mörkt tema");
    }
    if (persist) {
      try {
        localStorage.setItem("etsf25-theme", pref);
      } catch {}
    }
  }

  /* ---------------------------------------------------------- progress */

  function allTaskKeys() {
    const keys = [];
    C.weeks.forEach((w) => {
      (w.deadlines || []).forEach((d) => keys.push("dl:" + d.date));
      (w.readings || []).forEach((r) => keys.push(`read:${w.n}:${r.id}`));
      (w.seminar?.prep || []).forEach((_, i) => keys.push(`prep:${w.n}:${i}`));
    });
    return keys;
  }

  function updateProgress() {
    const keys = allTaskKeys();
    const done = keys.filter((k) => isDone(k)).length;
    $("#progressText").textContent = `${done} av ${keys.length}`;
    $("#progressText").title = `${done} av ${keys.length} punkter avklarade`;
  }

  /* --------------------------------------------------------- smådelar */

  const trackTag = (t) => el("span", "tag " + (t || "").toLowerCase().split(" ")[0], t);

  function checkbox(key, label) {
    const cb = el("input");
    cb.type = "checkbox";
    cb.checked = isDone(key);
    cb.dataset.task = key;
    cb.id = "chk-" + key.replace(/[^\w-]/g, "");
    if (label) cb.setAttribute("aria-label", label);
    return cb;
  }

  function deadlineRow(d, opts = {}) {
    const due = d.due || parse(d.date);
    const key = "dl:" + d.date;
    const done = isDone(key);
    const cd = countdown(due);

    const row = el("li", "deadline" + (done ? " done" : "") + (cd.past && !done ? " overdue" : ""));

    row.append(checkbox(key, `Klar: ${d.what}`));

    const main = el("div", "dl-main");
    const title = el("div", "dl-title");
    if (opts.linkWeek !== false && d.week) {
      const a = el("a", null, d.what);
      a.href = "#/vecka/" + d.week;
      title.append(a);
    } else {
      title.append(document.createTextNode(d.what));
    }
    main.append(title);

    const meta = el("div", "dl-meta");
    meta.append(el("span", null, `${fmtDay(due)} ${fmtTime(due)}`));
    if (d.track) meta.append(trackTag(d.track));
    main.append(meta);
    if (d.detail && opts.detail !== false) main.append(el("p", "dl-note", d.detail));

    row.append(main, el("span", "dl-count" + (cd.bad && !cd.past ? " hot" : ""), cd.past ? "passerad" : cd.text));
    return row;
  }

  function lectureRow(l) {
    const row = el("div", "row-lec");
    const when = el("div", "when");
    when.append(el("b", null, l.day), document.createTextNode(l.time !== "–" ? l.time : ""));
    const txt = el("div", "grow");
    const strong = el("strong", null, l.title);
    if (l.url) {
      const a = el("a", null);
      a.href = l.url;
      a.target = "_blank";
      a.rel = "noopener";
      a.append(strong);
      txt.append(a);
    } else txt.append(strong);
    const meta = [l.room, l.who].filter(Boolean).join(", ");
    if (meta) txt.append(el("p", "muted", meta));
    if (l.note) txt.append(el("p", "muted", l.note));
    row.append(when, txt);
    return row;
  }

  function videoRow(v) {
    const row = el("div", "row-lec vid");
    row.append(icon("play", 13));
    const a = el("a", null, v.label);
    a.href = v.url;
    a.target = "_blank";
    a.rel = "noopener";
    row.append(a, el("span", "len", v.len || ""));
    return row;
  }

  function blockTitle(txt, ic) {
    const h = el("h2", "block-h");
    if (ic) h.append(icon(ic, 14), document.createTextNode(txt));
    else h.append(document.createTextNode(txt));
    return h;
  }

  /* ------------------------------------------------------- seminarie */

  function seminarBlock(w) {
    const s = w.seminar;
    const box = el("section", "card");

    const head = el("div", "sem-head");
    head.append(el("span", "sem-id", s.id));
    head.append(el("h2", null, s.title));
    head.append(trackTag(s.track));
    box.append(head);
    box.append(el("p", "muted", `${s.day} · C ${C.seminarTimes.C} · D ${C.seminarTimes.D} · E ${C.seminarTimes.E}`));

    const links = el("div", "links");
    if (s.file) links.append(pdfLink("Seminarieuppgiften", s.file, `${s.id} – ${s.title}`));
    (s.links || []).forEach((l) => links.append(pdfLink(l.label, l.file, l.label, l.page)));
    if (links.children.length) box.append(links);

    if (s.prep?.length) {
      box.append(el("h3", "sub-h", "Förberedelse"));
      const ul = el("ul", "check");
      s.prep.forEach((p, i) => {
        const key = `prep:${w.n}:${i}`;
        const li = el("li", isDone(key) ? "done" : "");
        const cb = checkbox(key);
        const lab = el("label", null, p);
        lab.htmlFor = cb.id;
        li.append(cb, lab);
        ul.append(li);
      });
      box.append(ul);
    }

    if (s.questions?.length) {
      const det = el("details", "fold");
      det.append(el("summary", null, `Frågor att kunna svara på (${s.questions.length})`));
      const ol = el("ol", "qs");
      s.questions.forEach((q) => {
        const li = el("li", null, q.q);
        if (q.a) {
          const d2 = el("details");
          d2.append(el("summary", null, "svar"));
          d2.append(el("p", null, q.a));
          li.append(d2);
        }
        ol.append(li);
      });
      det.append(ol);
      box.append(det);
    }

    if (s.atSeminar?.length || s.after?.length) {
      const det = el("details", "fold");
      det.append(el("summary", null, "På och efter seminariet"));
      if (s.atSeminar?.length) {
        det.append(el("h3", "sub-h", "På seminariet"));
        const ul = el("ul", "plain");
        s.atSeminar.forEach((x) => ul.append(el("li", null, x)));
        det.append(ul);
      }
      if (s.after?.length) {
        det.append(el("h3", "sub-h", "Efter seminariet"));
        const ul = el("ul", "plain");
        s.after.forEach((x) => ul.append(el("li", null, x)));
        det.append(ul);
      }
      box.append(det);
    }

    return box;
  }

  /* -------------------------------------------------------- läsning */

  function readingRow(w, r) {
    const key = `read:${w.n}:${r.id}`;
    const done = isDone(key);
    const row = el("li", "reading" + (done ? " done" : ""));

    row.append(checkbox(key, `Läst: ${r.title}`));

    const main = el("div", "grow");
    const title = el("div", "r-title", r.title);
    main.append(title);
    const sub = el("div", "r-sub");
    sub.append(el("b", "lv-" + r.level, LEVEL[r.level]));
    sub.append(document.createTextNode(" · " + (r.why || "")));
    main.append(sub);

    const pages = el("div", "r-pages");
    const list = r.chunks?.length ? r.chunks : r.file ? [{ label: "Öppna", page: 1 }] : [];
    list.forEach((c) => {
      if (r.file) {
        pages.append(docLink(el("a", "pg", c.label), r.file, c.page, r.title));
      } else if (r.link) {
        const a = el("a", "pg", c.label);
        a.href = r.link;
        a.target = "_blank";
        a.rel = "noopener";
        pages.append(a);
      }
    });

    row.append(main, pages);
    return row;
  }

  function pdfLink(label, file, title, page = 1, iconName = "doc") {
    const a = el("a", "link");
    a.append(icon(iconName, 13), document.createTextNode(label));
    return docLink(a, file, page, title || label);
  }

  /* ------------------------------------------------------------ vyer */

  function viewHead(title, sub) {
    const h = el("header", "view-head");
    h.append(el("h1", null, title));
    if (sub) h.append(el("p", "view-sub", sub));
    return h;
  }

  function renderNu(host) {
    const current = C.weeks.find((w) => weekState(w) === "current");
    const next = C.weeks.find((w) => weekState(w) === "future");

    host.append(viewHead("Nu", "Det som gäller just nu."));

    if (current) {
      const card = el("article", "card card-now");
      const kicker = el("div", "kicker");
      kicker.append(el("span", null, "Pågår · " + current.label));
      kicker.append(el("span", "kicker-date", `${fmtShort(parse(current.start + "T00:00"))} – ${fmtShort(parse(current.end + "T00:00"))}`));
      card.append(kicker);
      card.append(el("h2", "now-title", current.theme));

      const facts = el("div", "now-facts");
      if (current.seminar) {
        const f = el("a", "fact");
        f.href = "#/vecka/" + current.n;
        f.append(icon("people", 14), document.createTextNode(`${current.seminar.id} · ${current.seminar.day}`));
        facts.append(f);
      }
      (current.deadlines || [])
        .map((d) => ({ ...d, due: parse(d.date) }))
        .filter((d) => d.due >= today())
        .forEach((d) => {
          const cd = countdown(d.due);
          const f = el("span", "fact" + (cd.bad ? " hot" : ""));
          f.append(icon("flag", 14), document.createTextNode(`${d.what} · ${cd.text}`));
          facts.append(f);
        });
      if (!facts.children.length) facts.append(el("span", "muted", "Inget inlämnat den här veckan."));
      card.append(facts);

      card.append(actionLink("Öppna vecka " + current.n, "#/vecka/" + current.n));
      host.append(card);
    } else if (next) {
      host.append(el("p", "muted", `Kursen startar ${fmtShort(parse(next.start + "T00:00"))}.`));
    }

    /* kvar att göra – den här veckan ligger redan i kortet ovan */
    const pending = allDeadlines().filter((d) => !isDone("dl:" + d.date) && d.due >= today());
    const later = current ? pending.filter((d) => d.week !== current.n) : pending;

    if (later.length) {
      const box = el("section", "block");
      box.append(blockTitle("Senare i kursen", "flag"));
      const ul = el("ul", "deadline-list");
      later.slice(0, 6).forEach((d) => ul.append(deadlineRow(d, { detail: false })));
      box.append(ul);

      if (later.length > 6) {
        const det = el("details", "fold");
        det.append(el("summary", null, `Visa resterande ${later.length - 6}`));
        const ul2 = el("ul", "deadline-list");
        later.slice(6).forEach((d) => ul2.append(deadlineRow(d, { detail: false })));
        det.append(ul2);
        box.append(det);
      }
      host.append(box);
    } else if (!pending.length) {
      host.append(el("p", "empty-note", "Inget kvar att lämna in."));
    }

    /* nästa vecka */
    if (next && current) {
      const box = el("section", "block");
      box.append(blockTitle("Nästa vecka"));
      const a = el("a", "row-link");
      a.href = "#/vecka/" + next.n;
      const txt = el("div", "grow");
      txt.append(el("strong", null, `${next.label} · ${next.theme}`));
      txt.append(el("p", "muted", `${fmtShort(parse(next.start + "T00:00"))} – ${fmtShort(parse(next.end + "T00:00"))}`));
      a.append(txt, icon("arrow", 15));
      box.append(a);
      host.append(box);
    }

    /* uppgifter */
    const up = el("section", "block");
    up.append(blockTitle("Uppgifter"));
    const links = el("div", "links");
    QUICK.forEach(([label, file, note]) => {
      links.append(pdfLink(label, file, label));
    });
    up.append(links);
    up.append(actionLink("Allt kursmaterial", "#/material"));
    host.append(up);
  }

  const QUICK = [
    ["Projektuppgiften", "pdfs/project-assignment.pdf"],
    ["Uppsatsuppgiften", "pdfs/essay-assignment.pdf"],
    ["Kursöversikt", "pdfs/kursoversikt.pdf"],
    ["Kursprogram", "pdfs/kursprogram.pdf"],
  ];

  function actionLink(label, href) {
    const a = el("a", "action");
    a.href = href;
    a.append(document.createTextNode(label), icon("arrow", 14));
    return a;
  }

  function renderVeckor(host) {
    host.append(viewHead("Veckor", "Hela terminen. Välj en vecka."));
    const list = el("div", "week-list");
    C.weeks.forEach((w) => {
      const st = weekState(w);
      const a = el("a", "week-row " + st);
      if (w.area) a.classList.add("area-" + w.area);
      a.href = "#/vecka/" + w.n;

      const num = el("span", "week-num", w.n <= 7 ? String(w.n) : "jan");
      const txt = el("span", "grow");
      txt.append(el("strong", null, w.theme));
      txt.append(
        el("span", "muted", `${fmtShort(parse(w.start + "T00:00"))} – ${fmtShort(parse(w.end + "T00:00"))}`)
      );
      a.append(num, txt);
      if (st === "current") a.append(el("span", "badge", "pågår"));
      list.append(a);
    });
    host.append(list);
  }

  function renderVecka(host, n) {
    const w = C.weeks.find((x) => x.n === n) || C.weeks[0];
    if (w.area) host.classList.add("area-" + w.area);
    else host.classList.remove(...[...host.classList].filter((c) => c.startsWith("area-")));

    const st = weekState(w);
    const head = el("header", "view-head");
    const crumb = el("div", "crumbs");
    crumb.append(el("span", null, "Vecka " + w.label.replace("Kv ", "")));
    if (st === "current") crumb.append(el("span", "badge", "pågår"));
    head.append(crumb);
    head.append(el("h1", null, w.theme));
    head.append(
      el("p", "view-sub", `${fmtShort(parse(w.start + "T00:00"))} – ${fmtShort(parse(w.end + "T00:00"))}`)
    );
    if (w.summary) head.append(el("p", "lede", w.summary));
    host.append(head);

    /* schema + deadlines */
    const grid = el("div", "week-grid");
    let cards = 0;

    if (w.lectures?.length || w.extra?.length || w.videos?.length) {
      const sched = el("section", "card");
      sched.append(blockTitle("Schema", "lecture"));
      (w.lectures || []).forEach((l) => sched.append(lectureRow(l)));
      (w.extra || []).forEach((l) => sched.append(lectureRow(l)));
      if (w.videos?.length) {
        sched.append(el("h3", "sub-h", "Video"));
        w.videos.forEach((v) => sched.append(videoRow(v)));
      }
      grid.append(sched);
      cards++;
    }

    if (w.deadlines?.length) {
      const dl = el("section", "card");
      dl.append(blockTitle("Deadlines", "flag"));
      const ul = el("ul", "deadline-list");
      w.deadlines
        .slice()
        .sort((a, b) => parse(a.date) - parse(b.date))
        .forEach((d) => ul.append(deadlineRow({ ...d, week: w.n }, { linkWeek: false })));
      dl.append(ul);
      grid.append(dl);
      cards++;
    }

    if (cards === 1) grid.classList.add("single");
    if (cards) host.append(grid);

    if (w.seminar) host.append(seminarBlock(w));

    if (w.readings?.length) {
      const box = el("section", "card");
      box.append(blockTitle("Läsning", "book"));
      const ul = el("ul", "reading-list");
      w.readings.forEach((r) => ul.append(readingRow(w, r)));
      box.append(ul);
      host.append(box);
    }

    /* bläddra */
    const idx = C.weeks.findIndex((x) => x.n === w.n);
    const prev = C.weeks[idx - 1];
    const next = C.weeks[idx + 1];
    const pager = el("nav", "pager");
    if (prev) {
      const a = el("a", "pager-link prev");
      a.href = "#/vecka/" + prev.n;
      a.append(el("span", "muted", "Föregående"), el("strong", null, prev.label + " · " + prev.theme));
      pager.append(a);
    }
    if (next) {
      const a = el("a", "pager-link next");
      a.href = "#/vecka/" + next.n;
      a.append(el("span", "muted", "Nästa"), el("strong", null, next.label + " · " + next.theme));
      pager.append(a);
    }
    host.append(pager);
  }

  /* -------------------------------------------------------- material */

  let matFilter = "alla";
  let matQuery = "";

  function materialItems() {
    const items = [];
    const seen = new Set();
    C.weeks.forEach((w) => {
      (w.readings || []).forEach((r) => {
        if (seen.has(r.id)) return;
        seen.add(r.id);
        items.push({
          type: "litteratur",
          area: r.area,
          title: r.title,
          meta: `${w.label}, ${LEVEL[r.level].toLowerCase()}`,
          note: r.why,
          file: r.file || undefined,
          page: r.chunks?.[0]?.page || 1,
          link: r.file ? undefined : r.link,
        });
      });
    });
    C.weeks.forEach((w) =>
      (w.videos || []).forEach((v) =>
        items.push({
          type: "videor",
          area: w.area,
          title: v.label,
          meta: `${w.label}, ${v.len}`,
          link: v.url,
        })
      )
    );
    C.weeks.forEach((w) => {
      if (!w.seminar?.file) return;
      items.push({
        type: "dokument",
        area: w.area,
        title: `${w.seminar.id} · ${w.seminar.title}`,
        meta: w.label,
        file: w.seminar.file,
        page: 1,
      });
    });
    (C.materials || []).forEach((m) =>
      items.push({
        type: "dokument",
        title: m.label,
        meta: m.note || "Dokument",
        file: m.file,
        page: 1,
      })
    );
    return items;
  }

  function renderMaterial(host) {
    host.append(viewHead("Material", "Litteratur, videor och dokument."));

    const bar = el("div", "mat-bar");
    const search = el("input");
    search.type = "search";
    search.className = "search";
    search.placeholder = "Sök titel…";
    search.value = matQuery;
    search.setAttribute("aria-label", "Sök i materialet");
    search.addEventListener("input", () => {
      matQuery = search.value;
      drawList();
    });

    const chips = el("div", "chips");
    [
      ["alla", "Allt"],
      ["litteratur", "Litteratur"],
      ["videor", "Videor"],
      ["dokument", "Dokument"],
    ].forEach(([key, label]) => {
      const b = el("button", "chip" + (matFilter === key ? " on" : ""), label);
      b.type = "button";
      b.addEventListener("click", () => {
        matFilter = key;
        [...chips.children].forEach((c) => c.classList.toggle("on", c === b));
        drawList();
      });
      chips.append(b);
    });

    bar.append(search, chips);
    host.append(bar);

    const list = el("div", "mat-list");
    host.append(list);

    function drawList() {
      list.innerHTML = "";
      const q = matQuery.trim().toLowerCase();
      const rows = materialItems().filter(
        (i) =>
          (matFilter === "alla" || i.type === matFilter) &&
          (!q || i.title.toLowerCase().includes(q) || (i.note || "").toLowerCase().includes(q))
      );

      if (!rows.length) {
        list.append(el("p", "empty-note", "Inget matchar sökningen."));
        return;
      }

      rows.forEach((i) => {
        const row = el("div", "mat-row");
        if (i.area) row.classList.add("area-" + i.area);

        const main = el("div", "grow");
        let node;
        if (i.file) {
          node = docLink(el("a", "mat-title"), i.file, i.page || 1, i.title);
        } else {
          node = el("a", "mat-title");
          node.href = i.link;
          node.target = "_blank";
          node.rel = "noopener";
        }
        node.append(
          icon(i.type === "videor" ? "play" : i.type === "litteratur" ? "book" : "doc", 13),
          document.createTextNode(i.title)
        );
        main.append(node);
        if (i.note) main.append(el("p", "muted", i.note));

        const meta = el("span", "mat-meta", i.meta || "");
        row.append(main, meta);
        list.append(row);
      });
    }

    drawList();
  }

  /* ------------------------------------------------------- uppgifter */

  function renderUppgifter(host) {
    host.append(viewHead("Uppgifter", "De två stora inlämningarna och kursens dokument."));

    const grid = el("div", "task-grid");

    const projekt = el("section", "card");
    projekt.append(el("div", "kicker", "Projekt · 4 hp"));
    projekt.append(el("h2", "now-title", "Projektrapporten"));
    projekt.append(
      el(
        "p",
        "muted",
        "Affärsplan för en egen mjukvaruprodukt: affärsmodell, marknad, implementationsplan, riskanalys och pitch. 13 deluppgifter, tre inlämningar och en kamratgranskning."
      )
    );
    projekt.append(pdfLink("Öppna projektuppgiften", "pdfs/project-assignment.pdf", "Projektuppgiften"));
    grid.append(projekt);

    const uppsats = el("section", "card");
    uppsats.append(el("div", "kicker", "Uppsats · 3,5 hp"));
    uppsats.append(el("h2", "now-title", "Uppsatsen"));
    uppsats.append(
      el(
        "p",
        "muted",
        "Analys av en befintlig produkt eller tjänst ur affärs-, ekosystem-, juridik- och etikperspektiv. Max fyra sidor i IEEE-mall, två utkast och två kamratgranskningar."
      )
    );
    uppsats.append(pdfLink("Öppna uppsatsuppgiften", "pdfs/essay-assignment.pdf", "Uppsatsuppgiften"));
    grid.append(uppsats);

    host.append(grid);

    const docs = el("section", "block");
    docs.append(blockTitle("Kursdokument", "doc"));
    const links = el("div", "links");
    (C.materials || []).forEach((m) => links.append(pdfLink(m.label, m.file, m.label, 1)));
    docs.append(links);
    host.append(docs);

    const rules = el("section", "block");
    rules.append(blockTitle("Bra att veta"));
    const ul = el("ul", "plain");
    [
      `Kursansvarig: ${C.responsible.name} (${C.responsible.email})`,
      "Seminarierna är obligatoriska. Missar du ett behöver du lämna en skriftlig reflektion på 400–1000 ord inom två veckor.",
      "Betyget sätts på uppsatsen, förutsatt godkänt projekt och alla inlämningar i tid.",
    ].forEach((t) => ul.append(el("li", null, t)));
    rules.append(ul);
    host.append(rules);
  }

  /* ----------------------------------------------------- inställningar */

  function segmented(options, current, onChange) {
    const wrap = el("div", "seg");
    options.forEach(([value, label]) => {
      const b = el("button", "seg-btn" + (value === current ? " on" : ""), label);
      b.type = "button";
      b.setAttribute("aria-pressed", value === current ? "true" : "false");
      b.addEventListener("click", () => {
        [...wrap.children].forEach((c) => {
          c.classList.remove("on");
          c.setAttribute("aria-pressed", "false");
        });
        b.classList.add("on");
        b.setAttribute("aria-pressed", "true");
        onChange(value);
      });
      wrap.append(b);
    });
    return wrap;
  }

  function renderInstallningar(host) {
    host.append(viewHead("Inställningar", "Gäller bara dig och sparas i webbläsaren."));

    const doc = el("section", "card");
    doc.append(el("h2", "block-h", "Dokument"));
    doc.append(el("p", "muted", "Var PDF:er och andra dokument öppnas när du klickar på dem."));
    doc.append(
      segmented(
        [
          ["tab", "Ny flik"],
          ["embed", "Inbäddad här"],
        ],
        prefs.pdf,
        (v) => {
          prefs.pdf = v;
          savePrefs();
        }
      )
    );
    doc.append(
      el(
        "p",
        "note",
        "Inbäddad öppnar dokumentet i en ruta ovanpå sidan, med sidhopp och bläddring. Ny flik öppnar filen i webbläsarens egen PDF-visare."
      )
    );
    host.append(doc);

    const theme = el("section", "card");
    theme.append(el("h2", "block-h", "Tema"));
    const pref = document.documentElement.dataset.pref || "auto";
    theme.append(
      segmented(
        [
          ["auto", "Följ systemet"],
          ["light", "Ljust"],
          ["dark", "Mörkt"],
        ],
        pref,
        (v) => applyTheme(v, true)
      )
    );
    host.append(theme);

    const keys = allTaskKeys();
    const done = keys.filter((k) => isDone(k)).length;
    const prog = el("section", "card");
    prog.append(el("h2", "block-h", "Framsteg"));
    prog.append(el("p", "muted", `${done} av ${keys.length} punkter avklarade. Bockarna sparas i den här webbläsaren.`));
    const reset = el("button", "btn-quiet", "Nollställ alla bockar");
    reset.type = "button";
    reset.addEventListener("click", () => {
      if (!confirm("Nollställa alla bockar?")) return;
      state = {};
      try {
        localStorage.removeItem(STORE);
      } catch {}
      updateProgress();
      route();
    });
    prog.append(reset);
    host.append(prog);
  }

  /* ------------------------------------------------------------ router */

  function setActiveNav(active, weekArg) {
    document.querySelectorAll("[data-nav]").forEach((a) => {
      const on = a.dataset.nav === active;
      a.classList.toggle("on", on);
      if (on) a.setAttribute("aria-current", "page");
      else a.removeAttribute("aria-current");
    });
    document.querySelectorAll(".wk").forEach((a) => {
      a.classList.toggle("on", active === "veckor" && a.dataset.week === String(weekArg));
    });
  }

  function route() {
    const raw = (location.hash || "").replace(/^#\/?/, "");
    const parts = raw.split("/");
    const view = parts[0] || "nu";
    const arg = parts[1];
    const host = $("#view");
    host.innerHTML = "";
    [...host.classList].filter((c) => c.startsWith("area-")).forEach((c) => host.classList.remove(c));

    switch (view) {
      case "vecka":
        renderVecka(host, Number(arg) || 1);
        break;
      case "veckor":
        renderVeckor(host);
        break;
      case "material":
        renderMaterial(host);
        break;
      case "uppgifter":
        renderUppgifter(host);
        break;
      case "installningar":
        renderInstallningar(host);
        break;
      default:
        renderNu(host);
    }

    setActiveNav(view === "vecka" ? "veckor" : view, arg);
    window.scrollTo(0, 0);

    const names = { nu: "Nu", veckor: "Veckor", material: "Material", uppgifter: "Uppgifter", installningar: "Inställningar" };
    const w = view === "vecka" ? C.weeks.find((x) => x.n === Number(arg)) : null;
    document.title = w ? `${w.label} · ${w.theme} · ETSF25` : `ETSF25 · ${names[view] || "Nu"}`;
  }

  /* ------------------------------------------------------------- pdf */

  const dlg = $("#pdfModal");
  const frameWrap = $("#pdfFrameWrap");
  let cur = { file: null, page: 1, title: "" };

  function openPdf(file, page, title) {
    if (!file) return;
    cur = { file, page: Number(page) || 1, title: title || "PDF" };
    $("#pdfTitle").textContent = cur.title;
    $("#pdfPageInfo").textContent = "s. " + cur.page;
    $("#pdfOpen").href = file + "#page=" + cur.page;
    frameWrap.innerHTML = "";
    const f = document.createElement("iframe");
    f.src = `${file}?p=${cur.page}#page=${cur.page}&toolbar=0&navpanes=0&view=FitH`;
    f.title = cur.title;
    frameWrap.append(f);
    if (!dlg.open) dlg.showModal();
  }

  function stepPage(delta) {
    if (!cur.file) return;
    cur.page = Math.max(1, cur.page + delta);
    openPdf(cur.file, cur.page, cur.title);
  }

  /* ------------------------------------------------------------- init */

  function buildSide() {
    const nav = $("#weekNav");
    C.weeks.forEach((w) => {
      const a = el("a", "wk");
      if (w.area) a.classList.add("area-" + w.area);
      a.href = "#/vecka/" + w.n;
      a.dataset.week = String(w.n);
      a.title = w.theme;
      a.append(el("span", "wk-n", w.n <= 7 ? String(w.n) : "jan"));
      nav.append(a);
    });
  }

  document.addEventListener("click", (e) => {
    const trigger = e.target.closest("[data-pdf]");
    if (trigger) {
      e.preventDefault();
      openPdf(trigger.dataset.pdf, trigger.dataset.page || 1, trigger.dataset.title || trigger.textContent.trim());
      return;
    }
    if (e.target.closest("#pdfPrev")) return stepPage(-1);
    if (e.target.closest("#pdfNext")) return stepPage(1);
    if (e.target.closest("#pdfClose")) return dlg.close();
  });

  dlg.addEventListener("click", (e) => {
    if (e.target === dlg) dlg.close();
  });

  document.addEventListener("change", (e) => {
    const cb = e.target.closest("input[data-task]");
    if (!cb) return;
    setDone(cb.dataset.task, cb.checked);
    document.querySelectorAll(`input[data-task="${CSS.escape(cb.dataset.task)}"]`).forEach((o) => {
      o.checked = cb.checked;
      const host = o.closest(".deadline, .reading, .check li");
      if (host) host.classList.toggle("done", cb.checked);
    });
  });

  themeBtn.addEventListener("click", () => {
    const cur = document.documentElement.dataset.pref || "auto";
    const next = resolveTheme(cur) === "dark" ? "light" : "dark";
    applyTheme(next, true);
  });

  matchMedia("(prefers-color-scheme: dark)").addEventListener?.("change", () => {
    if ((document.documentElement.dataset.pref || "auto") === "auto") applyTheme("auto");
  });

  buildSide();
  applyTheme(document.documentElement.dataset.pref || "auto");
  updateProgress();
  route();
  window.addEventListener("hashchange", route);
})();
