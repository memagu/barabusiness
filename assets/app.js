/* ETSF25 dashboard – rendering + lokal progress. Inga beroenden. */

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

  /* ------------------------------------------------------------- state */

  let state = {};
  try {
    state = JSON.parse(localStorage.getItem(STORE) || "{}");
  } catch {
    state = {};
  }

  const save = () => {
    localStorage.setItem(STORE, JSON.stringify(state));
    updateProgress();
  };

  const isDone = (key) => !!state[key];
  const setDone = (key, val) => {
    if (val) state[key] = 1;
    else delete state[key];
    save();
  };

  /* ------------------------------------------------------------- dates */

  const parse = (s) => new Date(s);
  const today = () => {
    const d = new Date();
    d.setHours(0, 0, 0, 0);
    return d;
  };

  const fmtDay = (d) =>
    d.toLocaleDateString("sv-SE", { weekday: "short", day: "numeric", month: "short" });

  const fmtShort = (d) =>
    d.toLocaleDateString("sv-SE", { day: "numeric", month: "short" });

  const DAY = 864e5;

  function countdown(due) {
    const t0 = today();
    const d0 = new Date(due);
    d0.setHours(0, 0, 0, 0);
    const days = Math.round((d0 - t0) / DAY);
    if (days < 0) {
      return { text: days === -1 ? "igår" : `för ${-days} d sedan`, bad: true, past: true };
    }
    if (days === 0) return { text: "idag", bad: true };
    if (days === 1) return { text: "imorgon", bad: true };
    return { text: `om ${days} d`, bad: days <= 3 };
  }

  function weekState(w) {
    const t = today();
    const s = parse(w.start + "T00:00");
    const e = parse(w.end + "T23:59");
    if (t > e) return "past";
    if (t >= s) return "current";
    return "future";
  }

  const allDeadlines = () =>
    C.weeks
      .flatMap((w) =>
        (w.deadlines || []).map((d) => ({ ...d, week: w.n, weekLabel: w.label, due: parse(d.date) }))
      )
      .sort((a, b) => a.due - b.due);

  /* ------------------------------------------------------------ header */

  $("#canvasLink").href = C.canvas;
  $("#resp").textContent = `${C.responsible.name} (${C.responsible.email})`;
  $("#teachers").textContent = C.teachers;
  $("#sC").textContent = C.seminarTimes.C;
  $("#sD").textContent = C.seminarTimes.D;
  $("#sE").textContent = C.seminarTimes.E;
  $("#exam").textContent = C.exam;

  /* --------------------------------------------------------- now panel */

  function renderNow() {
    const body = $("#nowBody");
    body.innerHTML = "";
    const grid = el("div", "now-grid");

    const current = C.weeks.find((w) => weekState(w) === "current");
    const next = C.weeks.find((w) => weekState(w) === "future");

    const left = el("div", "hero-weeks");
    if (current) left.append(heroCard(current, "now"));
    if (next) left.append(heroCard(next, "next"));
    if (!current && !next) left.append(el("p", "now-sub", "Kursen är avslutad."));

    const right = el("div", "now-next");
    right.append(el("h3", null, "Närmast inlämning"));
    const pending = allDeadlines().filter((d) => !isDone("dl:" + d.date));
    const t0 = today();
    const overdue = pending.filter((d) => d.due < t0);
    const upcoming = pending.filter((d) => d.due >= t0);
    const pick = [...overdue.slice(-2), ...upcoming.slice(0, 3)];
    if (!pick.length) {
      right.append(el("p", "now-sub", "Inget kvar att lämna in. 🎉"));
    }
    pick.forEach((d) => {
      const cd = countdown(d.due);
      const row = el("div", "now-dl" + (cd.bad && !cd.past ? " bad" : ""));
      const t = el("time", null, fmtDay(d.due));
      const s = el("span", null, d.what);
      const c = el("span", "count", cd.past ? "passerad" : cd.text);
      row.append(t, s, c);
      right.append(row);
    });

    grid.append(left, right);
    body.append(grid);
  }

  /* Klickbart kort för aktuell/nästa vecka — hoppar till veckan och fäller upp den. */
  function heroCard(w, kind) {
    const a = el("a", "hero-card " + kind);
    a.href = "#kv" + w.n;
    a.dataset.gotoWeek = w.n;

    const kicker = el("span", "hero-kicker");
    kicker.append(el("span", null, (kind === "now" ? "Pågår · " : "Nästa · ") + w.label));
    a.append(kicker);

    a.append(el("span", "hero-theme", w.theme));
    a.append(
      el(
        "span",
        "hero-dates",
        `${fmtShort(parse(w.start + "T00:00"))} – ${fmtShort(parse(w.end + "T00:00"))}`
      )
    );

    const tags = el("span", "hero-tags");
    if (w.seminar) {
      tags.append(el("span", "hero-tag", `${w.seminar.id} · ${w.seminar.day}`));
    }
    const dl = (w.deadlines || [])
      .map((d) => ({ ...d, due: parse(d.date) }))
      .filter((d) => d.due >= today())
      .sort((x, y) => x.due - y.due)[0];
    if (dl) {
      const cd = countdown(dl.due);
      tags.append(el("span", "hero-tag due", `${dl.what} · ${cd.text}`));
    }
    if (tags.children.length) a.append(tags);
    return a;
  }

  /* -------------------------------------------------------------- weeks */

  function trackTag(track) {
    const t = (track || "").toLowerCase();
    const cls = t.includes("uppsats") && !t.includes("projekt")
      ? "uppsats"
      : t.includes("seminari")
      ? "seminarium"
      : "projekt";
    return el("span", "tag " + cls, track);
  }

  const LEVEL = { las: "Läs", skum: "Skumma", valfri: "Valfri" };

  function renderLecture(l) {
    const row = el("div", "lec");
    const when = el("div", "lec-when");
    when.innerHTML = `<b>${l.day}</b>${l.time !== "—" ? l.time : ""}`;
    const txt = el("div", "lec-txt");
    const titleEl = el("strong", null, l.title);
    if (l.url) {
      const a = el("a", "lec-link");
      a.href = l.url;
      a.target = "_blank";
      a.rel = "noopener";
      a.append(titleEl);
      txt.append(a);
    } else {
      txt.append(titleEl);
    }
    const meta = [l.room, l.who].filter(Boolean).join(" · ");
    if (meta) txt.append(el("p", null, meta));
    if (l.note) txt.append(el("p", null, l.note));
    row.append(when, txt);
    return row;
  }

  function prepKey(w, i) {
    return `prep:${w.n}:${i}`;
  }

  function deadlineRow(d) {
    const due = parse(d.date);
    const key = "dl:" + d.date;
    const done = isDone(key);
    const cd = countdown(due);

    const row = el("div", "dl" + (done ? " done" : ""));
    const cb = el("input");
    cb.type = "checkbox";
    cb.checked = done;
    cb.dataset.task = key;
    cb.id = "w-" + key;

    const main = el("div", "dl-main");
    main.append(el("div", "dl-what", d.what));

    const meta = el("div", "dl-meta-line");
    meta.append(
      el(
        "span",
        null,
        `${fmtDay(due)} ${due.toLocaleTimeString("sv-SE", { hour: "2-digit", minute: "2-digit" })}`
      )
    );
    const cdEl = el("span", null, cd.past ? "passerad" : cd.text);
    if (!cd.past && cd.bad && !done) cdEl.className = "hot";
    meta.append(el("span", "sep", "·"), cdEl);

    main.append(meta);
    if (d.detail) main.append(el("p", "dl-note", d.detail));

    row.append(cb, main);
    return row;
  }

  function renderSeminar(w) {
    const s = w.seminar;
    const band = el("section", "band");

    const head = el("div", "sem-head");
    head.append(el("h3", null, `${s.id} · ${s.title}`));
    head.append(trackTag(s.track));
    band.append(head);

    band.append(
      el(
        "div",
        "sem-when",
        `${s.day} · C ${C.seminarTimes.C} · D ${C.seminarTimes.D} · E ${C.seminarTimes.E}`
      )
    );
    band.append(el("p", "sem-purpose", s.purpose));

    const links = el("div", "sem-links");
    if (s.file) {
      const a = el("a", "doclink", "Seminarieuppgiften");
      a.href = s.file;
      a.dataset.pdf = s.file;
      a.dataset.page = "1";
      a.dataset.title = `${s.id} – ${s.title}`;
      links.append(a);
    }
    (s.links || []).forEach((l) => {
      const a = el("a", "doclink", l.label);
      a.href = l.file;
      a.dataset.pdf = l.file;
      a.dataset.page = String(l.page || 1);
      a.dataset.title = l.label;
      links.append(a);
    });
    if (links.children.length) band.append(links);

    if (s.prep?.length) {
      band.append(el("h4", null, "Förberedelse"));
      const ul = el("ul", "check cols");
      s.prep.forEach((p, i) => {
        const key = prepKey(w, i);
        const li = el("li", isDone(key) ? "done" : "");
        const cb = el("input");
        cb.type = "checkbox";
        cb.checked = isDone(key);
        cb.dataset.task = key;
        cb.id = key;
        const lab = el("label", null, p);
        lab.htmlFor = cb.id;
        li.append(cb, lab);
        ul.append(li);
      });
      band.append(ul);
    }

    if (s.questions?.length) {
      const det = el("details", "qs-block");
      det.append(el("summary", null, `Frågor att kunna svara på (${s.questions.length})`));
      const ol = el("ol", "qs");
      s.questions.forEach((q) => {
        const li = el("li");
        li.append(document.createTextNode(q.q));
        if (q.a) {
          const d2 = el("details");
          d2.append(el("summary", null, "svar / var det står"));
          d2.append(el("p", null, q.a));
          li.append(d2);
        }
        ol.append(li);
      });
      det.append(ol);
      band.append(det);
    }

    if (s.atSeminar?.length || s.after?.length) {
      const det = el("details", "qs-block");
      det.append(el("summary", null, "På och efter seminariet"));
      if (s.atSeminar?.length) {
        det.append(el("h5", null, "På seminariet"));
        const ul = el("ul", "plain");
        s.atSeminar.forEach((x) => ul.append(el("li", null, x)));
        det.append(ul);
      }
      if (s.after?.length) {
        det.append(el("h5", null, "Efter seminariet"));
        const ul = el("ul", "plain");
        s.after.forEach((x) => ul.append(el("li", null, x)));
        det.append(ul);
      }
      band.append(det);
    }

    return band;
  }

  function renderReadings(w) {
    const band = el("section", "band");
    band.append(el("h4", null, "Läsning"));
    const table = el("div", "rtable");

    (w.readings || []).forEach((r) => {
      const key = `read:${w.n}:${r.id}`;
      const done = isDone(key);
      const row = el("div", "rrow" + (done ? " done" : ""));

      const cb = el("input");
      cb.type = "checkbox";
      cb.checked = done;
      cb.dataset.task = key;
      cb.id = key;

      const main = el("div", "r-main");
      main.append(el("div", "r-title", r.title));
      const sub = el("div", "r-sub");
      sub.append(el("b", "lv-" + r.level, LEVEL[r.level]));
      sub.append(document.createTextNode(" · " + (r.why || "")));
      main.append(sub);

      const pages = el("div", "r-pages");
      const list = r.chunks?.length ? r.chunks : r.file ? [{ label: "öppna", page: 1 }] : [];
      list.forEach((c) => {
        const a = el("a", "pg", c.label);
        if (r.file) {
          a.href = r.file + "#page=" + c.page;
          a.dataset.pdf = r.file;
          a.dataset.page = String(c.page);
          a.dataset.title = r.title;
        } else if (r.link) {
          a.href = r.link;
          a.target = "_blank";
          a.rel = "noopener";
        }
        pages.append(a);
      });

      row.append(cb, main, pages);
      table.append(row);
    });

    band.append(table);
    return band;
  }

  function renderWeek(w) {
    const st = weekState(w);
    const sec = document.createElement("details");
    sec.className = "week is-" + st;
    sec.id = "kv" + w.n;
    if (st === "current") sec.open = true;

    const head = el("summary", "week-head");
    head.append(el("span", "week-n", w.label));

    const txt = el("span", "week-head-txt");
    txt.append(el("span", "week-theme", w.theme));
    txt.append(
      el(
        "span",
        "meta",
        `${fmtShort(parse(w.start + "T00:00"))} – ${fmtShort(parse(w.end + "T00:00"))}`
      )
    );
    txt.append(el("span", "week-sum", w.summary));
    head.append(txt);

    if (st === "current") head.append(el("span", "week-flag", "pågår"));

    const peek = el("span", "week-peek");
    if (w.seminar) peek.append(el("span", null, `${w.seminar.id} ${w.seminar.day}`));
    const nd = (w.deadlines || [])
      .map((d) => ({ ...d, due: parse(d.date) }))
      .filter((d) => d.due >= today())
      .sort((a, b) => a.due - b.due)[0];
    if (nd) {
      const cd = countdown(nd.due);
      const t = el("span", "peek-dl", `${nd.what} · ${cd.text}`);
      if (cd.past || !cd.bad) t.classList.add("calm");
      peek.append(t);
    }
    head.append(peek);

    head.append(el("span", "week-chev"));
    sec.append(head);

    const body = el("div", "week-body");

    /* band 1: schema + deadlines */
    const band1 = el("div", "band band-2");

    const c1 = el("div", "bcol");
    c1.append(el("h4", null, "Schema"));
    if (w.lectures?.length) {
      w.lectures.forEach((l) => c1.append(renderLecture(l)));
    } else {
      c1.append(el("p", "empty", "Inga föreläsningar."));
    }
    (w.extra || []).forEach((l) => c1.append(renderLecture(l)));

    if (w.videos?.length) {
      c1.append(el("h5", null, "Video"));
      const vl = el("div", "vid-list");
      w.videos.forEach((v) => {
        const row = el("div", "vid");
        row.append(el("span", "play", "▶"));
        const a = el("a", null, v.label);
        a.href = v.url;
        a.target = "_blank";
        a.rel = "noopener";
        row.append(a);
        if (v.len) row.append(el("span", "len", v.len));
        vl.append(row);
      });
      c1.append(vl);
    }

    const c2 = el("div", "bcol");
    c2.append(el("h4", null, "Deadlines"));
    if (!w.deadlines?.length) {
      c2.append(el("p", "empty", "Inget att lämna in."));
    } else {
      w.deadlines
        .slice()
        .sort((a, b) => parse(a.date) - parse(b.date))
        .forEach((d) => c2.append(deadlineRow(d)));
    }

    band1.append(c1, c2);
    body.append(band1);

    if (w.seminar) body.append(renderSeminar(w));
    if (w.readings?.length) body.append(renderReadings(w));

    sec.append(body);
    return sec;
  }

  function renderWeeks() {
    const host = $("#veckor");
    host.innerHTML = "";
    C.weeks.forEach((w) => host.append(renderWeek(w)));
  }

  /* ---------------------------------------------------------- deadlines */

  function renderDeadlineTable() {
    const host = $("#deadlineTable");
    host.innerHTML = "";
    const table = el("table", "dl-table");
    const thead = el("thead");
    const hr = el("tr");
    ["", "När", "Vad", "Kursmoment", "Kvar"].forEach((h) => hr.append(el("th", null, h)));
    thead.append(hr);
    const tbody = el("tbody");

    allDeadlines().forEach((d) => {
      const key = "dl:" + d.date;
      const cd = countdown(d.due);
      const tr = el("tr");
      if (isDone(key)) tr.classList.add("done");
      else if (cd.past) tr.classList.add("past");

      const td0 = el("td");
      const cb = el("input");
      cb.type = "checkbox";
      cb.checked = isDone(key);
      cb.dataset.task = key;
      cb.id = "tbl-" + key;
      td0.append(cb);

      const td1 = el("td", "d-when", `${fmtDay(d.due)} ${d.due.toLocaleTimeString("sv-SE", { hour: "2-digit", minute: "2-digit" })}`);
      const td2 = el("td", "d-what", d.what);
      const td3 = el("td");
      td3.append(trackTag(d.track));
      const td4 = el("td", "d-days" + (!cd.past && cd.bad ? " now" : ""), cd.past ? "passerad" : cd.text);

      tr.append(td0, td1, td2, td3, td4);
      tbody.append(tr);
    });

    table.append(thead, tbody);
    host.append(table);
  }

  /* -------------------------------------------------------- litteratur */

  const AREA_NAMES = {
    BUS: "Kv 1 · Business & innovation",
    OSS: "Kv 2 · Open source & ekosystem",
    SPM: "Kv 3 · Projektledning",
    PRE: "Kv 4 · Skrivande & presentation",
    LEG: "Kv 5 · Juridik",
    ETH: "Kv 6 · Etik",
  };

  function renderLitIndex() {
    const host = $("#litIndex");
    host.innerHTML = "";
    const seen = new Set();

    Object.keys(AREA_NAMES).forEach((area) => {
      const rows = [];
      C.weeks.forEach((w) => {
        (w.readings || []).forEach((r) => {
          if (r.area !== area || seen.has(r.id)) return;
          seen.add(r.id);
          rows.push({ r, w });
        });
      });
      if (!rows.length) return;

      const g = el("div", "lit-group");
      g.append(el("h3", null, AREA_NAMES[area]));
      rows.forEach(({ r, w }) => {
        const row = el("div", "lit-row");
        const left = el("div");
        if (r.file) {
          const b = el("button", "linklike", r.title);
          b.type = "button";
          b.dataset.pdf = r.file;
          b.dataset.page = String(r.chunks?.[0]?.page || 1);
          b.dataset.title = r.title;
          left.append(b);
        } else if (r.link) {
          const a = el("a", null, r.title);
          a.href = r.link;
          a.target = "_blank";
          a.rel = "noopener";
          left.append(a);
        } else {
          left.append(document.createTextNode(r.title));
        }
        const right = el(
          "span",
          "lr-when",
          `${w.label} · ${r.level === "las" ? "läs" : r.level === "skum" ? "skumma" : "valfri"}`
        );
        row.append(left, right);
        g.append(row);
      });
      host.append(g);
    });
  }

  /* ------------------------------------------------------------ tracks */

  function renderTracks() {
    const host = $("#tracks");
    ["projekt", "uppsats"].forEach((key) => {
      const box = el("div", "track");
      box.append(el("h4", null, key === "projekt" ? "Projektet" : "Uppsatsen"));
      const ol = el("ol");
      C.tracks[key].forEach(([, desc]) => ol.append(el("li", null, desc)));
      box.append(ol);
      host.append(box);
    });
  }

  /* ------------------------------------------------------------ modal */

  const dlg = $("#pdfModal");
  const frameWrap = $("#pdfFrameWrap");
  let cur = { file: null, page: 1, title: "" };

  function openPdf(file, page, title) {
    if (!file) return;
    cur = { file, page: Number(page) || 1, title: title || "PDF" };

    $("#pdfTitle").textContent = cur.title;
    $("#pdfPageInfo").textContent = "s. " + cur.page;
    const open = $("#pdfOpen");
    open.href = file + "#page=" + cur.page;

    frameWrap.innerHTML = "";
    const f = document.createElement("iframe");
    // Nytt element + unik query => webbläsaren laddar om och hoppar till sidan.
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
      openPdf(trigger.dataset.pdf, trigger.dataset.page || 1, trigger.dataset.title || trigger.textContent.trim());
      return;
    }
    const jump = e.target.closest("[data-goto-week]");
    if (jump) {
      document.getElementById("kv" + jump.dataset.gotoWeek)?.setAttribute("open", "");
      return;
    }
    if (e.target.closest("#pdfPrev")) return stepPage(-1);
    if (e.target.closest("#pdfNext")) return stepPage(1);
    if (e.target.closest("#pdfClose")) return dlg.close();
  });

  $("#pdfOpen").addEventListener("click", () => {
    /* default: öppna filen i ny flik på samma sida */
  });

  dlg.addEventListener("click", (e) => {
    if (e.target === dlg) dlg.close();
  });

  /* ---------------------------------------------------------- checkbox */

  document.addEventListener("change", (e) => {
    const cb = e.target.closest("input[data-task]");
    if (!cb) return;
    const key = cb.dataset.task;
    setDone(key, cb.checked);

    // spegla i alla andra checkboxar med samma nyckel (vecka + tabell)
    document.querySelectorAll(`input[data-task="${CSS.escape(key)}"]`).forEach((o) => {
      o.checked = cb.checked;
      const host = o.closest(".dl, .rrow, .check li, tr");
      if (host) host.classList.toggle("done", cb.checked);
    });
    renderNow();
  });

  /* ---------------------------------------------------------- progress */

  function updateProgress() {
    const inputs = document.querySelectorAll("input[data-task]");
    const total = new Set([...inputs].map((i) => i.dataset.task)).size;
    const done = Object.keys(state).length;
    const pct = total ? Math.round((done / total) * 100) : 0;
    $("#progressText").textContent = pct + " %";
    const ring = $("#ringFg");
    const C_LEN = 97.4;
    ring.style.strokeDashoffset = String(C_LEN - (C_LEN * pct) / 100);
    $("#progress").title = `${done} av ${total} punkter avklarade`;
  }

  /* ----------------------------------------------------------- filters */

  const btnDone = $("#btnDone");
  const btnFocus = $("#btnFocus");

  const applyFilters = () => {
    document.body.classList.toggle("hide-done", btnDone.getAttribute("aria-pressed") === "true");
    document.body.classList.toggle("focus", btnFocus.getAttribute("aria-pressed") === "true");
  };

  btnDone.addEventListener("click", () => {
    btnDone.setAttribute("aria-pressed", btnDone.getAttribute("aria-pressed") === "true" ? "false" : "true");
    btnDone.textContent = btnDone.getAttribute("aria-pressed") === "true" ? "Dölj avklarat" : "Visa avklarat";
    applyFilters();
  });

  btnFocus.addEventListener("click", () => {
    btnFocus.setAttribute("aria-pressed", btnFocus.getAttribute("aria-pressed") === "true" ? "false" : "true");
    applyFilters();
  });

  $("#btnReset").addEventListener("click", () => {
    if (!confirm("Nollställa alla bockar?")) return;
    state = {};
    save();
    renderWeeks();
    renderDeadlineTable();
    renderNow();
  });

  const btnExpand = $("#btnExpand");
  btnExpand.addEventListener("click", () => {
    const all = [...document.querySelectorAll("details.week")];
    const anyClosed = all.some((d) => !d.open);
    all.forEach((d) => (d.open = anyClosed));
    btnExpand.textContent = anyClosed ? "Fäll ihop alla" : "Expandera alla";
    btnExpand.setAttribute("aria-pressed", anyClosed ? "true" : "false");
  });

  /* djup länk till vecka: öppna den om sidan laddas med #kv5 */
  function openFromHash() {    if (!location.hash) return;
    let t = null;
    try {
      t = document.querySelector(location.hash);
    } catch {
      return;
    }
    if (t && t.tagName === "DETAILS") t.open = true;
  }
  window.addEventListener("hashchange", openFromHash);

  /* Skriv ut allt: fäll upp alla veckor tillfälligt. */
  window.addEventListener("beforeprint", () => {
    document.querySelectorAll("details").forEach((d) => {
      d.dataset.wasOpen = d.open ? "1" : "0";
      d.open = true;
    });
  });
  window.addEventListener("afterprint", () => {
    document.querySelectorAll("details").forEach((d) => {
      if (d.dataset.wasOpen === "0") d.open = false;
      delete d.dataset.wasOpen;
    });
  });

  /* -------------------------------------------------------------- init */

  renderNow();
  renderWeeks();
  renderDeadlineTable();
  renderLitIndex();
  renderTracks();
  updateProgress();
  applyFilters();
  openFromHash();

  /* markera "nästa" vecka för fokusläget */
  const nextW = C.weeks.find((w) => weekState(w) === "future");
  if (nextW) document.getElementById("kv" + nextW.n)?.classList.add("is-next");
})();
