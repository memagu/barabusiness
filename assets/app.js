/* ETSF25 – kursöversikt.
   Veckan är startsidan. Sidomenyn har alla veckor, material och uppgifter. */

(() => {
  "use strict";

  const C = window.COURSE;
  const STORE = "etsf25-progress-v1";
  const PREF_KEY = "etsf25-prefs";

  const $ = (sel, root = document) => root.querySelector(sel);
  const el = (tag, cls, txt) => {
    const n = document.createElement(tag);
    if (cls) n.className = cls;
    if (txt != null) n.textContent = txt;
    return n;
  };

  const icon = (name, size = 15) => {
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

  let prefs = { pdf: "tab", track: false, d: false, folds: "open" };
  try {
    prefs = { pdf: "tab", track: false, d: false, folds: "open", ...JSON.parse(localStorage.getItem(PREF_KEY) || "{}") };
  } catch {}

  const isDone = (k) => !!state[k];

  function setDone(key, val) {
    if (val) state[key] = 1;
    else delete state[key];
    try {
      localStorage.setItem(STORE, JSON.stringify(state));
    } catch {}
    updateProgress();
  }

  function savePrefs() {
    try {
      localStorage.setItem(PREF_KEY, JSON.stringify(prefs));
    } catch {}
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
    if (days === 0) return { text: "idag", bad: true };
    if (days === 1) return { text: "imorgon", bad: true };
    return { text: `om ${days} d`, bad: days <= 3 };
  }

  function weekState(w) {
    const t = today();
    if (t > parse(w.end + "T23:59")) return "past";
    if (t >= parse(w.start + "T00:00")) return "current";
    return "future";
  }

  const weekRange = (w) =>
    `${fmtShort(parse(w.start + "T00:00"))} – ${fmtShort(parse(w.end + "T00:00"))}`;

  const allDeadlines = () =>
    C.weeks
      .flatMap((w) =>
        (w.deadlines || []).map((d) => ({ ...d, week: w.n, weekLabel: w.label, due: parse(d.date) }))
      )
      .sort((a, b) => a.due - b.due);

  const LEVEL = { las: "Läs", skum: "Skumma", valfri: "Valfri" };

  const tag = (t) => el("span", "tag " + (t || "").toLowerCase().split(" ")[0], t);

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
    if (themeMeta) themeMeta.content = mode === "dark" ? "#0e0e10" : "#fbfbfa";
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

  function applyD(on) {
    document.documentElement.dataset.d = on ? "on" : "off";
    if (themeMeta) {
      const dark = document.documentElement.dataset.theme === "dark";
      themeMeta.content = on ? (dark ? "#15101c" : "#fdf4f7") : dark ? "#141513" : "#f4f3ef";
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

  function applyTracking() {
    document.body.classList.toggle("tracking", !!prefs.track);
    updateProgress();
  }

  function updateProgress() {
    const t = $("#progressText");
    if (!prefs.track) {
      t.textContent = "";
      t.hidden = true;
      return;
    }
    t.hidden = false;
    const keys = allTaskKeys();
    const done = keys.filter((k) => isDone(k)).length;
    t.textContent = `${done} av ${keys.length}`;
    t.title = `${done} av ${keys.length} punkter avklarade`;
  }

  /* ------------------------------------------------------------ bygg */

  function checkbox(key, label) {
    const cb = el("input");
    cb.type = "checkbox";
    cb.checked = isDone(key);
    cb.dataset.task = key;
    cb.id = "c-" + key.replace(/[^\w-]/g, "");
    if (label) cb.setAttribute("aria-label", label);
    return cb;
  }

  function applyDoc(node, file, page, title) {
    const p = Number(page) || 1;
    node.href = `${file}#page=${p}`;
    if (prefs.pdf === "embed") {
      node.dataset.pdf = file;
      node.dataset.page = String(p);
      node.dataset.title = title || node.textContent.trim();
    } else {
      node.target = "_blank";
      node.rel = "noopener";
    }
    return node;
  }

  function secHead(title, iconName, count) {
    const h = el("div", "sec-head");
    h.append(icon(iconName, 14), el("h2", null, title));
    if (count != null) h.append(el("span", "count", String(count)));
    return h;
  }

  function cardEl(title, iconName, count) {
    const card = el("section", "card");
    const head = el("header", "card-head");
    if (iconName) head.append(icon(iconName, 14));
    head.append(el("h2", null, title));
    if (count != null) head.append(el("span", "count", String(count)));
    const body = el("div", "card-body");
    card.append(head, body);
    return { card, head, body };
  }

  /* avsnitt som går att fälla ihop, men som startar öppna */
  function secFold(title, count) {
    const det = el("details", "fold-sec");
    det.open = prefs.folds !== "closed";
    const sum = el("summary");
    sum.append(document.createTextNode(title));
    if (count != null) sum.append(el("span", "count", String(count)));
    det.append(sum);
    const body = el("div");
    det.append(body);
    return { det, body };
  }

  function section(title, iconName, count) {
    const s = el("section", "sec");
    s.append(secHead(title, iconName, count));
    return s;
  }

  /* ------------------------------------------------------------- rader */

  function deadlineRow(d) {
    const due = d.due || parse(d.date);
    const key = "dl:" + d.date;
    const done = isDone(key);
    const cd = countdown(due);

    const row = el("div", "row" + (prefs.track ? "" : " no-check") + (done && prefs.track ? " done" : ""));
    if (prefs.track) row.append(checkbox(key, `Klar: ${d.what}`));

    const main = el("div", "grow");
    if (d.canvas) {
      const a = el("a", "row-title", d.what);
      a.href = `${C.canvas}/assignments/${d.canvas}`;
      a.target = "_blank";
      a.rel = "noopener";
      a.append(el("span", "row-ext", "↗"));
      main.append(a);
    } else {
      main.append(el("div", "row-title", d.what));
    }
    const meta = el("div", "row-meta");
    meta.append(el("span", "meta-strong", `${fmtDay(due)} ${fmtTime(due)}`));
    if (d.track) meta.append(tag(d.track));
    main.append(meta);
    if (d.detail) main.append(el("div", "row-note", d.detail));
    row.append(main);

    const right = el("div", "row-right");
    right.append(el("span", "muted" + (cd.bad && !cd.past && !done ? " hot" : ""), cd.past ? "passerad" : cd.text));
    row.append(right);
    return row;
  }

  function lectureRow(l) {
    const row = el("div", "row");
    row.append(icon("lecture", 15));

    const main = el("div", "grow");
    const first = l.slides?.[0];
    if (first) {
      const a = el("a", "row-title", l.title);
      main.append(applyDoc(a, first.file, 1, `${l.title} – ${first.label}`));
    } else if (l.url) {
      const a = el("a", "row-title", l.title);
      a.href = l.url;
      a.target = "_blank";
      a.rel = "noopener";
      main.append(a);
    } else {
      main.append(el("div", "row-title", l.title));
    }

    const meta = el("div", "row-meta");
    meta.append(el("span", "meta-strong", `${l.day}${l.time !== "—" ? " " + l.time : ""}`));
    if (l.room) meta.append(el("span", "meta-strong", l.room));
    if (l.who) meta.append(el("span", null, (l.room ? "· " : "") + l.who));
    main.append(meta);
    if (l.note) main.append(el("div", "row-note", l.note));

    const links = [];
    (l.slides || []).forEach((d) => {
      const a = el("a", "pg", d.label);
      links.push(applyDoc(a, d.file, 1, `${l.title} – ${d.label}`));
    });
    if (l.url) {
      const a = el("a", "pg", "Öppna videon");
      a.href = l.url;
      a.target = "_blank";
      a.rel = "noopener";
      links.push(a);
    }
    if (links.length > 1 || (links.length === 1 && l.slides?.length === 1)) {
      const wrap = el("div", "row-links");
      links.forEach((x) => wrap.append(x));
      main.append(wrap);
    }
    row.append(main);
    return row;
  }

  function videoRow(v) {
    const row = el("a", "row");
    row.href = v.url;
    row.target = "_blank";
    row.rel = "noopener";
    row.append(icon("play", 15));
    const main = el("div", "grow");
    main.append(el("div", "row-title", v.label));
    row.append(main);
    row.append(el("div", "row-right muted", v.len || ""));
    return row;
  }

  /* rader som leder till en inlämning eller quiz i Canvas: de måste göras */
  const isCanvasTask = (href) => /\/assignments\/|\/quizzes\//.test(href || "");

  function taskTag() {
    return el("span", "tag uppgift", "uppgift");
  }

  function prepRow(w, item, i) {
    const text = typeof item === "string" ? item : item.text;
    const key = `prep:${w.n}:${i}`;
    const done = isDone(key);
    const target = item.pdf ? `${item.pdf}#page=${item.page || 1}` : item.href;
    const jump = item.jump;
    const isTask = isCanvasTask(target);
    const row = el(
      "div",
      "row" + (prefs.track ? "" : " no-check") + (done && prefs.track ? " done" : "") + (isTask ? " task" : "")
    );

    let cb = null;
    if (prefs.track) {
      cb = checkbox(key, text);
      row.append(cb);
    }

    const main = el("div", "grow");
    if (target) {
      const a = el("a", "row-title", text);
      a.href = target;
      a.target = "_blank";
      a.rel = "noopener";
      main.append(a);
    } else if (jump) {
      const a = el("a", "row-title", text);
      a.href = "#k-" + jump;
      a.dataset.jump = jump;
      main.append(a);
    } else {
      const lab = el("label", "row-title", text);
      if (cb) lab.htmlFor = cb.id;
      main.append(lab);
    }

    row.append(main);
    if (target) {
      const right = el("div", "row-right");
      if (isTask) right.append(taskTag());
      right.append(document.createTextNode("↗"));
      row.append(right);
    } else if (jump) row.append(el("div", "row-right muted", "↓"));
    return row;
  }

  function linkRow(item, num) {
    const href = item.pdf ? `${item.pdf}#page=${item.page || 1}` : item.href;
    const isTask = isCanvasTask(href);
    const a = document.createElement(href ? "a" : "div");
    a.className = "row" + (isTask ? " task" : "");
    if (href) {
      a.href = href;
      a.target = "_blank";
      a.rel = "noopener";
    }
    if (num != null) a.append(el("span", "row-num", String(num)));
    else a.append(icon("arrow", 14));

    const main = el("div", "grow");
    main.append(el("div", "row-title", item.text));
    a.append(main);
    if (href) {
      const right = el("div", "row-right");
      if (isTask) right.append(taskTag());
      right.append(document.createTextNode("↗"));
      a.append(right);
    }
    return a;
  }

  function readingRow(w, r) {
    const key = `read:${w.n}:${r.id}`;
    const done = isDone(key);
    const row = el("div", "row" + (prefs.track ? "" : " no-check") + (done && prefs.track ? " done" : ""));
    if (prefs.track) row.append(checkbox(key, `Läst: ${r.title}`));

    const main = el("div", "grow");
    const title = el("a", "row-title", r.title);
    if (r.file) applyDoc(title, r.file, r.chunks?.[0]?.page || 1, r.title);
    else if (r.link) {
      title.href = r.link;
      title.target = "_blank";
      title.rel = "noopener";
    } else {
      main.append(el("div", "row-title", r.title));
    }
    if (title.href) main.append(title);

    const meta = el("div", "row-meta");
    meta.append(el("b", null, LEVEL[r.level]), el("span", null, r.why || ""));
    main.append(meta);

    const chunks = r.chunks || [];
    if (chunks.length > 1 || (chunks.length === 1 && !r.file)) {
      const links = el("div", "row-links");
      chunks.forEach((c) => {
        const a = el("a", "pg", c.label);
        if (r.file) applyDoc(a, r.file, c.page, r.title);
        else if (r.link) {
          a.href = r.link;
          a.target = "_blank";
          a.rel = "noopener";
        }
        links.append(a);
      });
      main.append(links);
    }

    row.append(main);
    return row;
  }

  /* -------------------------------------------------------------- vyer */

  function defaultWeek() {
    const cur = C.weeks.find((w) => weekState(w) === "current");
    if (cur) return cur.n;
    const next = C.weeks.find((w) => weekState(w) === "future");
    return (next || C.weeks[C.weeks.length - 1]).n;
  }

  function glance(w) {
    const box = el("div", "glance");
    const add = (ic, n, label) => {
      if (!n) return;
      const s = el("span", "glance-item");
      s.append(icon(ic, 13), el("span", null, `${n} ${label}`));
      box.append(s);
    };
    add("flag", w.deadlines?.length, w.deadlines?.length === 1 ? "deadline" : "deadlines");
    add("book", w.readings?.length, "texter");
    add("lecture", w.lectures?.length, "föreläsningar");
    add("play", w.videos?.length, "videor");
    if (w.seminar) {
      const s = el("span", "glance-item");
      s.append(icon("people", 13), el("span", null, `${w.seminar.id} ${w.seminar.day}`));
      box.append(s);
    }
    return box;
  }

  function glance(w) {
    const box = el("div", "glance");
    const add = (ic, n, label) => {
      if (!n) return;
      const s = el("span", "glance-item");
      s.append(icon(ic, 13), el("span", null, `${n} ${label}`));
      box.append(s);
    };
    add("flag", w.deadlines?.length, w.deadlines?.length === 1 ? "deadline" : "deadlines");
    add("book", w.readings?.length, "texter");
    add("lecture", w.lectures?.length, "föreläsningar");
    add("play", w.videos?.length, "videor");
    if (w.seminar) {
      const s = el("span", "glance-item");
      s.append(icon("people", 13), el("span", null, `${w.seminar.id} ${w.seminar.day}`));
      box.append(s);
    }
    return box;
  }

  function glance(w) {
    const box = el("div", "glance");
    const add = (ic, n, label) => {
      if (!n) return;
      const s = el("span", "glance-item");
      s.append(icon(ic, 13), el("span", null, `${n} ${label}`));
      box.append(s);
    };
    add("flag", w.deadlines?.length, w.deadlines?.length === 1 ? "deadline" : "deadlines");
    add("book", w.readings?.length, "texter");
    add("lecture", w.lectures?.length, "föreläsningar");
    add("play", w.videos?.length, "videor");
    if (w.seminar) {
      const s = el("span", "glance-item");
      s.append(icon("people", 13), el("span", null, `${w.seminar.id} ${w.seminar.day}`));
      box.append(s);
    }
    return box;
  }

  function seminarBlock(w) {
    const s = w.seminar;
    const card = el("section", "card");
    const head = el("header", "card-head sem-card-head");
    head.append(el("span", "sem-id", s.id), el("h2", null, `Seminarie · ${s.title}`), tag(s.track));
    card.append(head);

    const body = el("div", "card-body");
    body.append(
      el("p", "sem-meta", `${s.day} · C ${C.seminarTimes.C} · D ${C.seminarTimes.D} · E ${C.seminarTimes.E}`)
    );

    if (s.file || s.links?.length) {
      const links = el("div", "links");
      if (s.file) {
        const a = el("a", "link");
        a.append(icon("doc", 13), document.createTextNode("Seminarieuppgiften"));
        links.append(applyDoc(a, s.file, 1, `${s.id} – ${s.title}`));
      }
      (s.links || []).forEach((l) => {
        const a = el("a", "link");
        a.append(icon("doc", 13), document.createTextNode(l.label));
        links.append(applyDoc(a, l.file, l.page || 1, l.label));
      });
      body.append(links);
    }

    /* 1. förberedelse – det man gör först */
    if (s.prep?.length) {
      const prep = secFold("Förberedelse", s.prep.length);
      const rows = el("div", "rows");
      s.prep.forEach((p, i) => rows.append(prepRow(w, p, i)));
      prep.body.append(rows);
      body.append(prep.det);
    }

    /* 2. vad som ska läsas */
    if (w.readings?.length) {
      const read = secFold("Läsning inför", w.readings.length);
      const rows = el("div", "rows");
      w.readings.forEach((r) => {
        const a = el("a", "row");
        if (r.file) a.href = `${r.file}#page=${r.chunks?.[0]?.page || 1}`;
        else if (r.link) a.href = r.link;
        else return;
        a.target = "_blank";
        a.rel = "noopener";
        a.append(icon("book", 14));
        const main = el("div", "grow");
        main.append(el("div", "row-title", r.title));
        a.append(main, el("div", "row-right", "↗"));
        rows.append(a);
      });
      read.body.append(rows);
      body.append(read.det);
    }

    /* 3. frågor att förbereda */
    if (s.questions?.length) {
      const qs = secFold("Frågor att förbereda", s.questions.length);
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
      qs.body.append(ol);
      body.append(qs.det);
    }

    /* 4. på seminariet */
    if (s.atSeminar?.length) {
      const at = secFold("På seminariet", s.atSeminar.length);
      const rows = el("div", "rows");
      s.atSeminar.forEach((item, i) => rows.append(linkRow(item, i + 1)));
      at.body.append(rows);
      body.append(at.det);
    }

    /* 5. efter seminariet */
    if (s.after?.length) {
      const after = secFold("Efter seminariet", s.after.length);
      const rows = el("div", "rows");
      s.after.forEach((item) => rows.append(linkRow(item)));
      after.body.append(rows);
      body.append(after.det);
    }

    card.append(body);
    return card;
  }

  function renderVecka(host, n) {
    const w = C.weeks.find((x) => x.n === n) || C.weeks.find((x) => x.n === defaultWeek());
    const st = weekState(w);

    /* rubrik + snabböverblick */
    const head = el("header", "page-head");
    const eyebrow = el("div", "eyebrow");
    eyebrow.append(el("span", null, w.label), el("span", null, "·"), el("span", null, weekRange(w)));
    if (st === "current") eyebrow.append(el("span", "pill now", "pågår"));
    head.append(eyebrow, el("h1", null, w.theme));
    if (w.summary) head.append(el("p", "lede", w.summary));
    head.append(glance(w));
    host.append(head);

    /* nästa inlämning, om den ligger utanför veckan */
    const next = allDeadlines().find((d) => d.due >= today() && !isDone("dl:" + d.date));
    if (next && next.week !== w.n) {
      const cd = countdown(next.due);
      const a = el("a", "strip");
      a.href = "#/vecka/" + next.week;
      a.append(icon("flag", 14), el("span", "strip-label", "Nästa inlämning"), el("strong", null, next.what));
      const right = el("span", "right");
      right.append(el("span", "muted", `${fmtDay(next.due)} ${fmtTime(next.due)}`));
      right.append(el("span", "pill" + (cd.bad ? " hot" : ""), cd.text));
      a.append(right);
      host.append(a);
    }

    /* mosaik: deadlines överst, sedan seminariet till vänster och materialet till höger */
    const grid = el("div", "week-grid");
    const top = el("div", "wk-top");
    const left = el("div", "wk-left");
    const right = el("div", "wk-right");

    if (w.deadlines?.length) {
      const d = cardEl("Deadlines", "flag", w.deadlines.length);
      const rows = el("div", "rows");
      w.deadlines
        .slice()
        .sort((a, b) => parse(a.date) - parse(b.date))
        .forEach((x) => rows.append(deadlineRow({ ...x, due: parse(x.date) })));
      d.body.append(rows);
      d.card.id = "k-deadlines";
      d.card.classList.add("k-dl");
      top.append(d.card);
    }

    if (w.seminar) {
      const sem = seminarBlock(w);
      sem.id = "k-seminarie";
      sem.classList.add("k-sem");
      left.append(sem);
    }

    /* snabblänkar */
    const k = cardEl("Kursen", "doc");
    const krows = el("div", "rows");
    [
      ["Kursöversikt", "pdfs/kursoversikt.pdf", "Schema och alla deadlines"],
      ["Projektuppgiften", "pdfs/project-assignment.pdf", "Task 1–13"],
      ["Uppsatsuppgiften", "pdfs/essay-assignment.pdf", "Krav och betygsmatris"],
    ].forEach(([label, file, note]) => {
      const a = el("a", "row");
      a.append(icon("doc", 15));
      const main = el("div", "grow");
      main.append(el("div", "row-title", label), el("div", "row-note", note));
      a.append(main, el("div", "row-right muted", "PDF"));
      krows.append(applyDoc(a, file, 1, label));
    });
    const c = el("a", "row");
    c.href = C.canvas;
    c.target = "_blank";
    c.rel = "noopener";
    c.append(icon("school", 15));
    const cm = el("div", "grow");
    cm.append(el("div", "row-title", "Kursen i Canvas"), el("div", "row-note", "Inlämningar och diskussioner"));
    c.append(cm, el("div", "row-right muted", "↗"));
    krows.append(c);
    k.body.append(krows);
    k.card.classList.add("k-foot");
    left.append(k.card);

    if (w.readings?.length) {
      const r = cardEl("Läsning", "book", w.readings.length);
      const rows = el("div", "rows");
      w.readings.forEach((x) => rows.append(readingRow(w, x)));
      r.body.append(rows);
      r.card.id = "k-lasning";
      r.card.classList.add("k-las");
      right.append(r.card);
    }

    if (w.lectures?.length || w.videos?.length || w.extra?.length) {
      const u = cardEl("Undervisning", "lecture");
      const rows = el("div", "rows");
      (w.lectures || []).forEach((l) => rows.append(lectureRow(l)));
      (w.extra || []).forEach((l) => rows.append(lectureRow(l)));
      (w.videos || []).forEach((v) => rows.append(videoRow(v)));
      u.body.append(rows);
      u.card.id = "k-undervisning";
      u.card.classList.add("k-und");
      right.append(u.card);
    }

    if (top.children.length) grid.append(top);
    if (left.children.length) grid.append(left);
    if (right.children.length) grid.append(right);
    host.append(grid);

    /* bläddra */
    const idx = C.weeks.findIndex((x) => x.n === w.n);
    const prev = C.weeks[idx - 1];
    const nextW = C.weeks[idx + 1];
    if (prev || nextW) {
      const pager = el("nav", "pager");
      if (prev) {
        const a = el("a");
        a.href = "#/vecka/" + prev.n;
        const g = el("span", "grow");
        g.append(el("span", null, "Föregående"), el("strong", null, prev.theme));
        a.append(el("span", "muted", "‹"), g);
        pager.append(a);
      }
      if (nextW) {
        const a = el("a", "next");
        a.href = "#/vecka/" + nextW.n;
        const g = el("span", "grow");
        g.append(el("span", null, "Nästa"), el("strong", null, nextW.theme));
        a.append(g, el("span", "muted", "›"));
        pager.append(a);
      }
      host.append(pager);
    }
  }

  /* -------------------------------------------------------- deadlines */

  function renderDeadlines(host) {
    const all = allDeadlines();
    const pending = all.filter((d) => !isDone("dl:" + d.date) && d.due >= today());
    const rest = all.filter((d) => isDone("dl:" + d.date) || d.due < today()).reverse();

    const head = el("header", "page-head");
    head.append(el("h1", null, "Deadlines"));
    const cd = pending[0] ? countdown(pending[0].due) : null;
    head.append(
      el(
        "p",
        "lede",
        pending.length
          ? `${pending.length} kvar att lämna in. Närmast: ${pending[0].what}, ${cd.text}.`
          : "Inget kvar att lämna in."
      )
    );
    host.append(head);

    const byWeek = new Map();
    pending.forEach((d) => {
      if (!byWeek.has(d.week)) byWeek.set(d.week, []);
      byWeek.get(d.week).push(d);
    });

    byWeek.forEach((list, wn) => {
      const w = C.weeks.find((x) => x.n === wn);
      const g = el("section", "sec group");
      const gh = el("div", "group-h");
      const a = el("a", null, `${w.label} · ${w.theme}`);
      a.href = "#/vecka/" + w.n;
      gh.append(a, el("span", "muted", weekRange(w)));
      g.append(gh);
      const rows = el("div", "rows");
      list.forEach((d) => rows.append(deadlineRow(d)));
      g.append(rows);
      host.append(g);
    });

    if (rest.length) {
      const det = el("details", "fold");
      det.append(el("summary", null, `Passerade och avklarade (${rest.length})`));
      const rows = el("div", "rows");
      rest.forEach((d) => rows.append(deadlineRow(d)));
      det.append(rows);
      host.append(det);
    }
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
          kind: "litteratur",
          title: r.title,
          note: r.why,
          meta: `${w.label} · ${LEVEL[r.level].toLowerCase()}`,
          file: r.file || undefined,
          page: r.chunks?.[0]?.page || 1,
          link: r.file ? undefined : r.link,
        });
      });
    });
    C.weeks.forEach((w) =>
      (w.videos || []).forEach((v) =>
        items.push({ kind: "videor", title: v.label, meta: `${w.label} · ${v.len}`, link: v.url })
      )
    );
    C.weeks.forEach((w) => {
      if (!w.seminar?.file) return;
      items.push({
        kind: "dokument",
        title: `${w.seminar.id} · ${w.seminar.title}`,
        meta: w.label,
        file: w.seminar.file,
      });
    });
    (C.materials || []).forEach((m) =>
      items.push({
        kind: "dokument",
        title: m.label,
        meta: m.note || "Dokument",
        file: m.file,
        link: m.link,
      })
    );
    return items;
  }

  function renderMaterial(host) {
    const head = el("header", "page-head");
    head.append(el("h1", null, "Material"), el("p", "lede", "Litteratur, videor och dokument för hela kursen."));
    host.append(head);

    const bar = el("div", "toolbar");
    const search = el("input");
    search.type = "search";
    search.className = "search";
    search.placeholder = "Sök titel…";
    search.value = matQuery;
    search.setAttribute("aria-label", "Sök i materialet");
    search.addEventListener("input", () => {
      matQuery = search.value;
      draw();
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
        draw();
      });
      chips.append(b);
    });

    bar.append(search, chips);
    host.append(bar);

    const list = el("div", "rows");
    host.append(list);

    function draw() {
      list.innerHTML = "";
      const q = matQuery.trim().toLowerCase();
      const rows = materialItems().filter(
        (i) =>
          (matFilter === "alla" || i.kind === matFilter) &&
          (!q || i.title.toLowerCase().includes(q) || (i.note || "").toLowerCase().includes(q))
      );
      if (!rows.length) {
        list.append(el("p", "muted", "Inget matchar sökningen."));
        return;
      }
      rows.forEach((i) => {
        const row = el("a", "row");
        if (i.file) applyDoc(row, i.file, 1, i.title);
        else {
          row.href = i.link;
          row.target = "_blank";
          row.rel = "noopener";
        }
        row.append(icon(i.kind === "videor" ? "play" : i.kind === "litteratur" ? "book" : "doc", 15));
        const main = el("div", "grow");
        main.append(el("div", "row-title", i.title));
        if (i.note) main.append(el("div", "row-note", i.note));
        row.append(main, el("div", "row-right muted", i.meta || ""));
        list.append(row);
      });
    }

    draw();
  }

  /* ------------------------------------------------------- uppgifter */

  function renderUppgifter(host) {
    const head = el("header", "page-head");
    head.append(el("h1", null, "Uppgifter"), el("p", "lede", "De två inlämningarna och kursens dokument."));
    host.append(head);

    const grid = el("div", "card");
    grid.style.display = "grid";
    grid.style.gap = "18px";
    grid.style.gridTemplateColumns = "repeat(auto-fit, minmax(280px, 1fr))";

    const mk = (kicker, title, text, file) => {
      const box = el("div");
      box.append(el("div", "row-meta", kicker));
      box.append(el("div", "row-title", title));
      box.style.marginTop = "2px";
      const p = el("p", "muted", text);
      p.style.margin = "6px 0 10px";
      box.append(p);
      const links = el("div", "links");
      const a = el("a", "link");
      a.append(icon("doc", 13), document.createTextNode("Öppna " + title.toLowerCase()));
      links.append(applyDoc(a, file, 1, title));

      const c = el("a", "link");
      c.href = C.canvasAssignments;
      c.target = "_blank";
      c.rel = "noopener";
      c.append(icon("flag", 13), document.createTextNode("Inlämningar i Canvas"));
      links.append(c);

      box.append(links);
      return box;
    };

    grid.append(
      mk(
        "Projekt · 4 hp",
        "Projektrapporten",
        "Affärsplan för en egen mjukvaruprodukt: affärsmodell, marknad, implementationsplan, riskanalys och pitch. 13 deluppgifter, tre inlämningar och en kamratgranskning. Grupper om 4–6, bedöms G/IG på pitch, slutrapport, kamratgranskning och aktivt seminariedeltagande.",
        "pdfs/project-assignment.pdf"
      ),
      mk(
        "Uppsats · 3,5 hp",
        "Uppsatsen",
        "Analys av en befintlig produkt eller tjänst ur affärs-, ekosystem-, juridik- och etikperspektiv. Max fyra sidor i IEEE-mall, två utkast och två kamratgranskningar. Skrivs på engelska i par inom projektgruppen; betyg IG–5 sätts på slutrapporten.",
        "pdfs/essay-assignment.pdf"
      )
    );
    host.append(grid);

    const docs = section("Kursdokument", "doc", (C.materials || []).length);
    const rows = el("div", "rows");
    (C.materials || []).forEach((m) => {
      const a = el("a", "row");
      a.append(icon("doc", 15));
      const main = el("div", "grow");
      main.append(el("div", "row-title", m.label));
      if (m.note) main.append(el("div", "row-note", m.note));
      a.append(main, el("div", "row-right muted", "PDF"));
      rows.append(applyDoc(a, m.file, 1, m.label));
    });
    docs.append(rows);
    host.append(docs);

    const rules = section("Bra att veta", "list");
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
    const head = el("header", "page-head");
    head.append(el("h1", null, "Inställningar"), el("p", "lede", "Gäller bara dig och sparas i webbläsaren."));
    host.append(head);

    const doc = el("section", "card");
    doc.append(el("h2", null, "Dokument"));
    doc.append(el("p", "muted", "Var PDF:er öppnas när du klickar på dem."));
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
      el("p", "muted", "Inbäddad öppnar dokumentet i en ruta ovanpå sidan, med sidhopp och bläddring.")
    );
    host.append(doc);

    const theme = el("section", "card");
    theme.append(el("h2", null, "Tema"));
    const row = el("div", "theme-row");
    row.append(
      segmented(
        [
          ["auto", "Följ systemet"],
          ["light", "Ljust"],
          ["dark", "Mörkt"],
        ],
        document.documentElement.dataset.pref || "auto",
        (v) => applyTheme(v, true)
      )
    );

    /* D-läget som egen spak ovanpå ljus/mörk */
    const sw = el("label", "switch");
    const cb = el("input");
    cb.type = "checkbox";
    cb.id = "dToggle";
    cb.checked = !!prefs.d;
    cb.setAttribute("aria-label", "D-läge");
    const swTrack = el("span", "track");
    swTrack.append(el("span", "knob"));
    sw.append(cb, swTrack, el("span", "switch-label", "D"));
    cb.addEventListener("change", () => {
      prefs.d = cb.checked;
      savePrefs();
      applyD(prefs.d);
    });
    row.append(sw);
    theme.append(row);
    host.append(theme);

    const track = el("section", "card");
    track.append(el("h2", null, "Bockar"));
    track.append(
      el("p", "muted", "Kryssrutor för förberedelse, läsning och deadlines, med räknare i sidomenyn.")
    );
    track.append(
      segmented(
        [
          ["off", "Av"],
          ["on", "På"],
        ],
        prefs.track ? "on" : "off",
        (v) => {
          prefs.track = v === "on";
          savePrefs();
          applyTracking();
          route();
        }
      )
    );

    const folds = el("section", "card");
    folds.append(el("h2", null, "Avsnitt"));
    folds.append(
      el("p", "muted", "Om seminariekortets avsnitt ska vara öppna eller ihopfällda när du öppnar en vecka.")
    );
    folds.append(
      segmented(
        [
          ["open", "Öppna"],
          ["closed", "Ihopfällda"],
        ],
        prefs.folds === "closed" ? "closed" : "open",
        (v) => {
          prefs.folds = v;
          savePrefs();
          route();
        }
      )
    );

    if (prefs.track) {
      const keys = allTaskKeys();
      const done = keys.filter((k) => isDone(k)).length;
      track.append(el("p", "muted", `${done} av ${keys.length} punkter avklarade.`));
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
      track.append(reset);
    }

    host.append(track);
    host.append(folds);

    const about = el("section", "card");
    about.append(el("h2", null, "Om sidan"));
    about.append(
      el(
        "p",
        "muted",
        "Kursens Canvas är rörig: schemat ligger i en PDF, uppgifterna i moduler och litteraturen på en egen sida. Det här är ett försök att samla allt på ett ställe där det går att hitta — veckorna, deadlines, seminarieförberedelserna och alla filer."
      )
    );
    const aboutLinks = el("div", "links");
    const gh = el("a", "link");
    gh.href = "https://github.com/memagu/barabusiness";
    gh.target = "_blank";
    gh.rel = "noopener";
    gh.append(icon("github", 14), document.createTextNode("memagu/barabusiness"));
    const cv = el("a", "link");
    cv.href = C.canvas;
    cv.target = "_blank";
    cv.rel = "noopener";
    cv.append(icon("school", 14), document.createTextNode("Kursen i Canvas"));
    aboutLinks.append(gh, cv);
    about.append(aboutLinks);
    about.append(
      el(
        "p",
        "muted",
        "Inofficiell sida, inte kopplad till LTH. Kursmaterialet tillhör LTH och respektive författare. Koden är fri att återanvända."
      )
    );
    host.append(about);

    /* diskret vink om påskägget */
    host.append(el("p", "egg-hint", 'psst … skriv ”pengar” var som helst ;)'));
  }

  /* ------------------------------------------------------------ router */

  function setActiveNav(view, weekArg) {
    document.querySelectorAll("[data-nav]").forEach((a) => {
      const on = a.dataset.nav === view;
      a.classList.toggle("on", on);
      if (on) a.setAttribute("aria-current", "page");
      else a.removeAttribute("aria-current");
    });
    document.querySelectorAll(".wk").forEach((a) => {
      a.classList.toggle("on", view === "vecka" && a.dataset.week === String(weekArg));
    });
  }

  function route() {
    const raw = (location.hash || "").replace(/^#\/?/, "");
    const parts = raw.split("/");
    const view = parts[0] || "vecka";
    const arg = parts[1] || String(defaultWeek());

    const host = $("#view");
    host.innerHTML = "";

    if (view === "material") {
      renderMaterial(host);
      setActiveNav("material");
      document.title = "Material · ETSF25";
    } else if (view === "deadlines") {
      renderDeadlines(host);
      setActiveNav("deadlines");
      document.title = "Deadlines · ETSF25";
    } else if (view === "uppgifter") {
      renderUppgifter(host);
      setActiveNav("uppgifter");
      document.title = "Uppgifter · ETSF25";
    } else if (view === "installningar") {
      renderInstallningar(host);
      setActiveNav("installningar");
      document.title = "Inställningar · ETSF25";
    } else {
      renderVecka(host, Number(arg) || defaultWeek());
      setActiveNav("vecka", arg);
      const w = C.weeks.find((x) => x.n === Number(arg));
      document.title = w ? `${w.label} · ${w.theme} · ETSF25` : "ETSF25";
    }

    window.scrollTo(0, 0);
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

  document.addEventListener("click", (e) => {
    const trigger = e.target.closest("[data-pdf]");
    if (trigger) {
      e.preventDefault();
      openPdf(trigger.dataset.pdf, trigger.dataset.page || 1, trigger.dataset.title || "");
      return;
    }
    if (e.target.closest("#pdfPrev")) return stepPage(-1);
    if (e.target.closest("#pdfNext")) return stepPage(1);
    if (e.target.closest("#pdfClose")) return dlg.close();
  });

  dlg.addEventListener("click", (e) => {
    if (e.target === dlg) dlg.close();
  });

  document.addEventListener("click", (e) => {
    const j = e.target.closest("[data-jump]");
    if (!j) return;
    e.preventDefault();
    const card = document.getElementById("k-" + j.dataset.jump);
    if (!card) return;
    card.scrollIntoView({ behavior: "smooth", block: "start" });
    card.classList.remove("flash");
    void card.offsetWidth;
    card.classList.add("flash");
  });

  document.addEventListener("change", (e) => {
    const cb = e.target.closest("input[data-task]");
    if (!cb) return;
    setDone(cb.dataset.task, cb.checked);
    const row = cb.closest(".row");
    if (row) row.classList.toggle("done", cb.checked);
  });

  /* mjuk öppning och stängning av de hopfällbara avsnitten */
  const FOLD = "details.fold, details.fold-sec, ol.qs details";

  document.addEventListener("click", (e) => {
    const sum = e.target.closest("summary");
    const det = sum && sum.parentElement;
    if (!det || !det.matches(FOLD)) return;
    e.preventDefault();

    const body = det.lastElementChild;
    if (!body) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      det.open = !det.open;
      return;
    }

    const opening = !det.open;
    const from = body.getBoundingClientRect().height;
    body.getAnimations().forEach((a) => a.cancel());

    /* stängningen animeras medan innehållet fortfarande är öppet */
    det.open = true;
    const to = opening ? body.scrollHeight : 0;

    const token = (det.foldToken = (det.foldToken || 0) + 1);
    const settle = () => {
      if (det.foldToken !== token) return;
      body.style.height = "";
      body.style.overflow = "";
      det.open = opening;
    };

    body.style.overflow = "hidden";
    const anim = body.animate(
      [
        { height: from + "px", opacity: opening ? 0 : 1 },
        { height: to + "px", opacity: opening ? 1 : 0 },
      ],
      { duration: opening ? 190 : 160, easing: "cubic-bezier(.2, 0, .2, 1)" }
    );
    anim.onfinish = settle;
    /* reserv om animationen aldrig får en frame (fliken i bakgrunden) */
    setTimeout(settle, (opening ? 190 : 160) + 80);
  });

  /* ---------------------------------------------------------- påskägg */

  /* pengar: skriv "pengar" */
  let typed = "";
  const EGG = "pengar";

  const moneyAudio = new Audio("assets/money.mp3");
  moneyAudio.preload = "metadata";

  function moneySound() {
    try {
      moneyAudio.currentTime = 0;
      moneyAudio.play().catch(() => {});
    } catch {}
  }

  function spawnMoney(count) {
    for (let i = 0; i < count; i++) {
      const b = document.createElement("span");
      b.className = "money";
      b.style.left = Math.random() * 100 + "vw";
      b.style.animationDelay = Math.random() * 0.5 + "s";
      b.style.animationDuration = 1.7 + Math.random() * 1.4 + "s";
      b.style.setProperty("--spin", Math.round(Math.random() * 720 - 360) + "deg");
      b.style.setProperty("--s", (0.7 + Math.random() * 0.8).toFixed(2));
      document.body.append(b);
      b.addEventListener("animationend", () => b.remove());
    }
  }

  /* regnet varar lika länge som ljudklippet */
  function moneyRain() {
    moneySound();
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    spawnMoney(6);
    const ms =
      Number.isFinite(moneyAudio.duration) && moneyAudio.duration > 0
        ? Math.min(moneyAudio.duration * 1000, 25000)
        : 6000;
    const timer = setInterval(() => spawnMoney(2), 260);
    setTimeout(() => clearInterval(timer), ms);
  }

  document.addEventListener("keydown", (e) => {
    if (e.metaKey || e.ctrlKey || e.altKey || e.key.length !== 1) return;
    const t = e.target;
    if (t && (t.tagName === "INPUT" || t.tagName === "TEXTAREA" || t.isContentEditable)) return;
    typed = (typed + e.key.toLowerCase()).slice(-EGG.length);
    if (typed === EGG) {
      typed = "";
      moneyRain();
    }
  });

  /* fyrverkeri: klick på logotypen */
  const SPARK_COLORS = ["#f280a1", "#c2452f", "#3f7a52", "#9966cc"];

  function burst(x, y, n = 22) {
    for (let i = 0; i < n; i++) {
      const p = document.createElement("span");
      p.className = "spark";
      const angle = (Math.PI * 2 * i) / n + Math.random() * 0.3;
      const dist = 60 + Math.random() * 110;
      p.style.left = x + "px";
      p.style.top = y + "px";
      p.style.setProperty("--tx", Math.cos(angle) * dist + "px");
      p.style.setProperty("--ty", Math.sin(angle) * dist + "px");
      p.style.background = SPARK_COLORS[i % SPARK_COLORS.length];
      p.style.animationDelay = Math.random() * 120 + "ms";
      p.style.animationDuration = 950 + Math.random() * 450 + "ms";
      document.body.append(p);
      p.addEventListener("animationend", () => p.remove());
    }
  }

  function fireworks(x, y) {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const W = window.innerWidth;
    const H = window.innerHeight;
    const r = (a, b) => a + Math.random() * (b - a);

    burst(x, y, 20);
    const spots = [
      [W * 0.22, H * 0.28],
      [W * 0.62, H * 0.2],
      [W * 0.82, H * 0.42],
      [W * 0.38, H * 0.52],
      [W * 0.15, H * 0.55],
      [W * 0.7, H * 0.6],
    ];
    spots.forEach(([bx, by], i) => {
      setTimeout(() => burst(bx + r(-50, 50), by + r(-40, 40), 22), 150 * (i + 1));
    });
  }

  document.addEventListener("click", (e) => {
    const mark = e.target.closest(".brand-mark");
    if (!mark) return;
    const r = mark.getBoundingClientRect();
    fireworks(r.left + r.width / 2, r.top + r.height / 2);
  });

  /* --------------------------------------------------- bakgrundssedlar */

  function buildBgNotes() {
    const layer = $("#bgNotes");
    if (!layer || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    for (let i = 0; i < 20; i++) {
      const wrap = document.createElement("span");
      wrap.className = "bg-note";
      /* jämnt utspridda i 5×4 rutor med slump, så de inte klumpar sig */
      const cx = ((i % 5) + 0.5) / 5;
      const cy = (Math.floor(i / 5) + 0.5) / 4;
      wrap.style.left = (cx * 100 + (Math.random() * 14 - 7)).toFixed(1) + "vw";
      wrap.style.top = (cy * 100 + (Math.random() * 14 - 7)).toFixed(1) + "vh";
      wrap.dataset.depth = (0.015 + Math.random() * 0.035).toFixed(3);
      const note = document.createElement("i");
      note.style.setProperty("--s", (0.6 + Math.random() * 0.8).toFixed(1));
      note.style.setProperty("--dur", Math.round(52 + Math.random() * 52) + "s");
      note.style.setProperty("--dx", Math.round((Math.random() * 70 + 40) * (Math.random() < 0.5 ? -1 : 1)) + "px");
      note.style.setProperty("--dy", Math.round((Math.random() * 70 + 40) * (Math.random() < 0.5 ? -1 : 1)) + "px");
      note.style.setProperty("--rot", Math.round(Math.random() * 16 - 8) + "deg");
      wrap.append(note);
      layer.append(wrap);
    }
  }

  let parallaxQueued = false;

  function parallax() {
    parallaxQueued = false;
    const y = window.scrollY;
    document.querySelectorAll(".bg-note").forEach((n) => {
      n.style.transform = `translate3d(0, ${(-y * Number(n.dataset.depth)).toFixed(1)}px, 0)`;
    });
  }

  window.addEventListener(
    "scroll",
    () => {
      if (parallaxQueued) return;
      parallaxQueued = true;
      requestAnimationFrame(parallax);
    },
    { passive: true }
  );

  /* ------------------------------------------------------------- init */

  function buildSide() {
    const nav = $("#weekNav");
    C.weeks.forEach((w) => {
      const st = weekState(w);
      const a = el("a", "wk");
      a.href = "#/vecka/" + w.n;
      a.dataset.week = String(w.n);
      if (w.area) a.style.setProperty("--area", `var(--a-${w.area})`);
      a.append(
        el("span", "wk-n", w.n <= 7 ? String(w.n) : "jan"),
        el("span", "wk-t", w.theme),
        el("span", "wk-dot" + (st === "current" ? "" : " empty"))
      );
      nav.append(a);
    });
  }

  themeBtn.addEventListener("click", () => {
    const cur = document.documentElement.dataset.pref || "auto";
    applyTheme(resolveTheme(cur) === "dark" ? "light" : "dark", true);
  });

  matchMedia("(prefers-color-scheme: dark)").addEventListener?.("change", () => {
    if ((document.documentElement.dataset.pref || "auto") === "auto") applyTheme("auto");
  });

  buildSide();
  buildBgNotes();
  applyTheme(document.documentElement.dataset.pref || "auto");
  applyD(prefs.d);
  applyTracking();
  route();
  window.addEventListener("hashchange", route);
  console.log("%cETSF25", "font-weight:600;font-size:12px", "\nPS: skriv pengar.");
})();
