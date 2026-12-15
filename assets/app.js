(() => {
  "use strict";

  /* ---------- Data and constants ---------- */

  // Questions come from data/questions.js as compact rows:
  // k key, s stem, o options, l letters, a answer letter, t type (v/g),
  // g tracks, r repeated across files, ar Arabic line, v reviewed key, n order.
  const ALL = (window.QUESTIONS || []).map((q) => {
    q.ai = q.a ? q.l.indexOf(q.a) : -1;
    q.rtl = isArabic(q.s);
    return q;
  });
  const BY_KEY = new Map(ALL.map((q) => [q.k, q]));

  // Glossary rows from data/vocab.js: e English, a Arabic, p part of speech,
  // x example, xa example translation, y synonym, t topic, s sources, c count in exam questions.
  const VOCAB = (window.VOCAB || []).map((w) => {
    w.id = w.e.toLowerCase();
    w.find = (w.e + " " + w.a + " " + (w.y || "")).toLowerCase();
    w.findAr = normAr(w.a);
    return w;
  });
  const POS_AR = { n: "اسم", v: "فعل", adj: "صفة", adv: "ظرف", pv: "فعل مركب", prep: "حرف جر", exp: "تعبير" };
  const SRC_AR = { w: "نوطة وفاء", y: "مراجعة المفردات", n: "النوط", b: "أسئلة البنك" };
  const KEYED = ALL.filter((q) => q.ai >= 0);

  const TRACKS = [
    { id: "c", name: "أسئلة الدورات" },
    { id: "o", name: "نموذج الجامعة" },
    { id: "x", name: "أيار 2022 و S26" },
    { id: "p", name: "نموذج 2021" },
    { id: "s", name: "أوراق المفردات" },
    { id: "w", name: "نوطة وفاء" },
    { id: "q", name: "تمارين قصيباتي" },
    { id: "h", name: "تمارين نعمت" },
  ].filter((t) => ALL.some((q) => q.g.includes(t.id)));
  const TRACK_ORDER = Object.fromEntries(TRACKS.map((t, i) => [t.id, i]));
  const EXAM_TRACKS = ["c", "o", "x", "p"];

  const STORE_KEY = "svu-en-bank-v1";
  const SESSION_KEY = "svu-en-session-v1";
  const INTERVALS = [1, 2, 3, 5, 8, 13];
  const MASTER_BOX = 3;
  const LETTERS = ["A", "B", "C", "D", "E", "F"];

  /* ---------- Persistent state ---------- */

  function defaults() {
    return {
      p: {},
      bm: {},
      vk: {},
      vb: {},
      days: {},
      set: {
        goal: 40,
        shuffle: true,
        exam: "2026-12-22",
        theme: "",
        daily: ["c", "o", "x", "p", "s", "w", "q"],
      },
    };
  }

  function load() {
    const base = defaults();
    try {
      const saved = JSON.parse(localStorage.getItem(STORE_KEY) || "null");
      if (saved) {
        return { ...base, ...saved, set: { ...base.set, ...(saved.set || {}) } };
      }
    } catch (e) { /* corrupt storage falls back to defaults */ }
    return base;
  }

  let S = load();
  let session = loadSession();

  function save() {
    try { localStorage.setItem(STORE_KEY, JSON.stringify(S)); } catch (e) { toast("التخزين ممتلئ"); }
  }

  function loadSession() {
    try { return JSON.parse(localStorage.getItem(SESSION_KEY) || "null"); } catch (e) { return null; }
  }

  function saveSession() {
    if (session) localStorage.setItem(SESSION_KEY, JSON.stringify(session));
    else localStorage.removeItem(SESSION_KEY);
  }

  /* ---------- Small helpers ---------- */

  // Folds Arabic letter variants and drops diacritics for search.
  function normAr(text) {
    return String(text)
      .replace(/[\u064B-\u0652\u0640]/g, "")
      .replace(/[أإآ]/g, "ا")
      .replace(/ة/g, "ه")
      .replace(/ى/g, "ي")
      .toLowerCase();
  }

  function isArabic(text) {
    const ar = (text.match(/[\u0600-\u06FF]/g) || []).length;
    const en = (text.match(/[A-Za-z]/g) || []).length;
    return ar > en;
  }

  function esc(text) {
    return String(text).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  }

  // Draws long dash runs in the stem as a clear blank.
  function stemHtml(text) {
    return esc(text).replace(/[\u2014\u2013_\-]{3,}|\.{3,}|\u2026[\u2026.]*|[\u2014\u2013]+(?=\s|$)/g, '<span class="blank">_____</span>');
  }

  function todayStr(d = new Date()) {
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, "0");
    const day = String(d.getDate()).padStart(2, "0");
    return `${y}-${m}-${day}`;
  }

  function dayNum(str) {
    const [y, m, d] = str.split("-").map(Number);
    return Math.floor(Date.UTC(y, m - 1, d) / 864e5);
  }

  const today = () => dayNum(todayStr());

  function shuffle(list) {
    const a = list.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function trackName(id) {
    const t = TRACKS.find((x) => x.id === id);
    return t ? t.name : id;
  }

  function fmtDate(str) {
    const [y, m, d] = str.split("-");
    return `${d}/${m}/${y}`;
  }

  function toast(msg) {
    const el = document.getElementById("toast");
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(toast.t);
    toast.t = setTimeout(() => el.classList.remove("show"), 1800);
  }

  /* ---------- Spaced repetition ---------- */

  // Leitner boxes: a wrong answer drops to box 0 (tomorrow),
  // a right answer moves one box up. Known on first sight starts at box 2.
  function grade(key, ok) {
    const first = !S.p[key];
    const r = S.p[key] || { b: 0, c: 0, w: 0 };
    if (ok) {
      r.b = first ? 2 : Math.min(INTERVALS.length - 1, r.b + 1);
      r.c += 1;
      r.x = 0;
    } else {
      r.b = 0;
      r.w += 1;
      r.x = 1;
    }
    r.d = today() + INTERVALS[r.b];
    S.p[key] = r;
    const day = todayStr();
    const log = S.days[day] || { n: 0, c: 0 };
    log.n += 1;
    if (ok) log.c += 1;
    S.days[day] = log;
    save();
  }

  const rec = (q) => S.p[q.k];
  const isMastered = (q) => (rec(q)?.b ?? -1) >= MASTER_BOX;
  const isMistake = (q) => rec(q)?.x === 1;
  const isDue = (q) => rec(q) && rec(q).d <= today();

  function inTracks(q, tracks) {
    return q.g.some((g) => tracks.includes(g));
  }

  // New questions: repeated across files first, then vocabulary, then by source order.
  function freshOrder(a, b) {
    return (b.r || 0) - (a.r || 0)
      || (a.t === "v" ? 0 : 1) - (b.t === "v" ? 0 : 1)
      || Math.min(...a.g.map((g) => TRACK_ORDER[g] ?? 9)) - Math.min(...b.g.map((g) => TRACK_ORDER[g] ?? 9));
  }

  function smartPick(pool, count) {
    const due = pool.filter(isDue).sort((a, b) => rec(a).b - rec(b).b || rec(a).d - rec(b).d);
    const fresh = pool.filter((q) => !rec(q)).sort(freshOrder);
    let dueTake = Math.min(due.length, Math.ceil(count * 0.6));
    const freshTake = Math.min(fresh.length, count - dueTake);
    dueTake = Math.min(due.length, count - freshTake);
    let picked = due.slice(0, dueTake).concat(fresh.slice(0, freshTake));
    if (picked.length < count) {
      // Nothing due or new left: review the weakest seen questions.
      const rest = pool.filter((q) => !picked.includes(q)).sort((a, b) => (rec(a)?.b ?? 0) - (rec(b)?.b ?? 0));
      picked = picked.concat(rest.slice(0, count - picked.length));
    }
    return shuffle(picked);
  }

  function dailyPool() {
    return KEYED.filter((q) => inTracks(q, S.set.daily));
  }

  function todayDone() {
    return S.days[todayStr()]?.n || 0;
  }

  function streak() {
    let n = 0;
    let d = new Date();
    if (!S.days[todayStr(d)]) d.setDate(d.getDate() - 1);
    while (S.days[todayStr(d)]) {
      n += 1;
      d.setDate(d.getDate() - 1);
    }
    return n;
  }

  /* ---------- Sessions ---------- */

  function startSession(kind, questions, title, extra = {}) {
    if (!questions.length) {
      toast("لا توجد أسئلة هنا");
      return;
    }
    const ord = {};
    questions.forEach((q) => {
      const idx = q.o.map((_, i) => i);
      ord[q.k] = S.set.shuffle ? shuffle(idx) : idx;
    });
    session = {
      kind,
      title,
      queue: questions.map((q) => q.k),
      ord,
      i: 0,
      picks: {},
      first: {},
      again: [],
      start: Date.now(),
      ...extra,
    };
    saveSession();
    go("#/play");
  }

  function startDaily() {
    const left = Math.max(10, S.set.goal - todayDone());
    startSession("practice", smartPick(dailyPool(), left), "حصة اليوم");
  }

  function startExam() {
    const pool = KEYED.filter((q) => inTracks(q, EXAM_TRACKS));
    const vocab = shuffle(pool.filter((q) => q.t === "v")).slice(0, 25);
    const gram = shuffle(pool.filter((q) => q.t === "g")).slice(0, 50 - vocab.length);
    startSession("exam", shuffle(vocab.concat(gram)), "امتحان تجريبي", { limit: 60 * 60 * 1000 });
  }

  function endSession() {
    if (session && session.kind === "exam" && !session.done) {
      // Exam answers are graded together at the end. Skipped questions
      // count as wrong in the score but do not touch long-term progress.
      session.queue.forEach((k) => {
        const q = BY_KEY.get(k);
        const pick = session.picks[k];
        const ok = pick === q.ai;
        session.first[k] = ok;
        if (pick !== undefined && pick !== null) grade(k, ok);
      });
    }
    session.done = true;
    saveSession();
    go("#/result");
  }

  /* ---------- Router ---------- */

  const view = document.getElementById("view");
  let timerId = null;
  let cleanup = null;

  function go(hash) {
    if (location.hash === hash) render();
    else location.hash = hash;
  }

  function render() {
    clearInterval(timerId);
    if (cleanup) { cleanup(); cleanup = null; }
    const [path, query] = (location.hash.slice(1) || "/").split("?");
    const params = new URLSearchParams(query || "");
    const routes = {
      "/": viewHome,
      "/practice": viewPractice,
      "/play": viewPlay,
      "/result": viewResult,
      "/browse": viewBrowse,
      "/vocab": viewVocab,
      "/cards": viewCards,
      "/stats": viewStats,
    };
    const fn = routes[path] || viewHome;
    document.body.classList.toggle("focus", path === "/play" || path === "/cards");
    document.querySelectorAll(".tabbar a").forEach((a) => {
      const tab = a.dataset.tab;
      a.classList.toggle("on", path === "/" + (tab === "home" ? "" : tab) || (tab === "practice" && path === "/result"));
    });
    view.innerHTML = "";
    view.classList.remove("enter");
    fn(params);
    void view.offsetWidth;
    view.classList.add("enter");
    window.scrollTo(0, 0);
  }

  /* ---------- Home ---------- */

  function ring(done, goal) {
    const r = 36;
    const c = 2 * Math.PI * r;
    const pct = Math.min(1, done / Math.max(1, goal));
    return `<svg class="ring" viewBox="0 0 84 84" aria-hidden="true">
      <circle class="track" cx="42" cy="42" r="${r}"></circle>
      <circle class="fill" cx="42" cy="42" r="${r}" stroke-dasharray="${c}" stroke-dashoffset="${c * (1 - pct)}" transform="rotate(-90 42 42)"></circle>
      <text x="42" y="49" text-anchor="middle">${Math.round(pct * 100)}%</text>
    </svg>`;
  }

  function trackStats(id) {
    const qs = KEYED.filter((q) => q.g.includes(id));
    const seen = qs.filter((q) => rec(q)).length;
    const mastered = qs.filter(isMastered).length;
    return { total: qs.length, seen, mastered, all: ALL.filter((q) => q.g.includes(id)).length };
  }

  function viewHome() {
    const days = dayNum(S.set.exam) - today();
    const done = todayDone();
    const goal = S.set.goal;
    const pool = dailyPool();
    const due = pool.filter(isDue).length;
    const fresh = pool.filter((q) => !rec(q)).length;
    const mistakes = KEYED.filter(isMistake).length;
    const repeated = KEYED.filter((q) => q.r && !isMastered(q)).length;
    const marks = Object.keys(S.bm).length;
    const resume = session && !session.done;

    let daysText = "يوم على الامتحان";
    if (days === 0) daysText = "الامتحان اليوم";
    else if (days < 0) daysText = "مضى الامتحان";

    view.innerHTML = `
      <section class="card hero">
        <div class="hero-top">
          <div>
            <div class="days">${Math.max(0, days)}</div>
            <div class="days-label">${daysText}</div>
            <div class="date en">${fmtDate(S.set.exam)}</div>
          </div>
          ${ring(done, goal)}
        </div>
        <button class="cta" id="cta" type="button">${resume ? "كمّل الجلسة" : done >= goal ? "زيادة على اليوم" : "ابدأ حصة اليوم"}</button>
        <div class="sub">
          <span>اليوم <b class="en">${done}/${goal}</b></span>
          <span>للمراجعة <b class="en">${due}</b></span>
          <span>جديد <b class="en">${fresh}</b></span>
        </div>
      </section>

      <div class="section-title">مسارات سريعة</div>
      <div class="grid2 wide">
        <button class="tile bad" type="button" id="tMist" ${mistakes ? "" : "disabled"}>
          <span class="tile-icon">✕</span><span class="tile-name">غلطاتي</span><span class="tile-count">${mistakes}</span>
        </button>
        <button class="tile star" type="button" id="tRep" ${repeated ? "" : "disabled"}>
          <span class="tile-icon">↻</span><span class="tile-name">المكررة</span><span class="tile-count">${repeated}</span>
        </button>
        <button class="tile" type="button" id="tExam">
          <span class="tile-icon">⏱</span><span class="tile-name">امتحان تجريبي</span><span class="tile-count">50 · 60′</span>
        </button>
        <button class="tile star" type="button" id="tMark" ${marks ? "" : "disabled"}>
          <span class="tile-icon">★</span><span class="tile-name">المحفوظة</span><span class="tile-count">${marks}</span>
        </button>
      </div>

      <div class="section-title">المصادر</div>
      <section class="card" style="padding: 4px 14px">
        ${TRACKS.map((t) => {
          const st = trackStats(t.id);
          const m = (st.mastered / Math.max(1, st.total)) * 100;
          const s = ((st.seen - st.mastered) / Math.max(1, st.total)) * 100;
          return `<div class="track">
            <div class="track-main">
              <div class="track-name">${t.name}</div>
              <div class="track-meta"><span class="en">${st.mastered} / ${st.total}</span></div>
              <div class="bar"><i class="m" style="width:${m}%"></i><i class="s" style="width:${s}%"></i></div>
            </div>
            <button class="track-go" type="button" data-track="${t.id}">تدرّب</button>
          </div>`;
        }).join("")}
      </section>`;

    view.querySelector("#cta").onclick = () => (resume ? go("#/play") : startDaily());
    view.querySelector("#tMist").onclick = () => startSession("practice", shuffle(KEYED.filter(isMistake)).slice(0, 40), "غلطاتي");
    view.querySelector("#tRep").onclick = () => startSession("practice", smartPick(KEYED.filter((q) => q.r), 30), "المكررة");
    view.querySelector("#tExam").onclick = startExam;
    view.querySelector("#tMark").onclick = () => startSession("practice", shuffle(KEYED.filter((q) => S.bm[q.k])), "المحفوظة");
    view.querySelectorAll("[data-track]").forEach((b) => {
      b.onclick = () => {
        const id = b.dataset.track;
        startSession("practice", smartPick(KEYED.filter((q) => q.g.includes(id)), 20), trackName(id));
      };
    });
  }

  /* ---------- Practice setup ---------- */

  const setup = { tracks: ["c"], type: "v", order: "smart", count: 20, only: "" };

  function viewPractice() {
    const pool = () => KEYED.filter((q) =>
      inTracks(q, setup.tracks)
      && (setup.type === "a" || q.t === setup.type)
      && (setup.only !== "r" || q.r)
      && (setup.only !== "x" || isMistake(q))
      && (setup.only !== "b" || S.bm[q.k])
      && (setup.only !== "n" || !rec(q)));

    const chips = (name, items, multi) => `<div class="chips">${items.map(([v, label]) => {
      const on = multi ? setup[name].includes(v) : setup[name] === v;
      return `<button type="button" class="chip ${on ? "on" : ""}" data-f="${name}" data-v="${v}">${label}</button>`;
    }).join("")}</div>`;

    function draw() {
      const n = pool().length;
      view.innerHTML = `
        <h1 class="page">تدرّب</h1>
        <section class="card">
          <div class="field"><label>المصدر</label>${chips("tracks", TRACKS.map((t) => [t.id, t.name]), true)}</div>
          <div class="field"><label>النوع</label>${chips("type", [["v", "مفردات"], ["g", "قواعد"], ["a", "الكل"]])}</div>
          <div class="field"><label>فقط</label>${chips("only", [["", "الكل"], ["n", "الجديدة"], ["r", "المكررة"], ["x", "غلطاتي"], ["b", "المحفوظة"]])}</div>
          <div class="field"><label>الترتيب</label>${chips("order", [["smart", "ذكي"], ["random", "عشوائي"], ["seq", "بالتسلسل"]])}</div>
          <div class="field" style="margin-bottom:0"><label>العدد</label>${chips("count", [[10, "10"], [20, "20"], [40, "40"], [100, "100"], [0, "الكل"]])}</div>
        </section>
        <div style="margin-top:14px">
          <button class="btn primary block lg" id="go" type="button" ${n ? "" : "disabled"}>ابدأ · <span class="en">${setup.count ? Math.min(setup.count, n) : n}</span> سؤال</button>
        </div>`;
      view.querySelectorAll("[data-f]").forEach((b) => {
        b.onclick = () => {
          const f = b.dataset.f;
          let v = b.dataset.v;
          if (f === "count") v = Number(v);
          if (f === "tracks") {
            const set = new Set(setup.tracks);
            set.has(v) ? set.delete(v) : set.add(v);
            setup.tracks = set.size ? [...set] : [v];
          } else {
            setup[f] = v;
          }
          draw();
        };
      });
      view.querySelector("#go").onclick = () => {
        const list = pool();
        const count = setup.count || list.length;
        let picked;
        if (setup.order === "smart") picked = smartPick(list, count);
        else if (setup.order === "random") picked = shuffle(list).slice(0, count);
        else picked = list.slice(0, count);
        startSession("practice", picked, "تدريب");
      };
    }
    draw();
  }

  /* ---------- Player ---------- */

  function viewPlay() {
    if (!session || session.done) { go("#/"); return; }
    const exam = session.kind === "exam";
    const key = session.queue[session.i];
    const q = BY_KEY.get(key);
    if (!q) { session.i += 1; saveSession(); return session.i >= session.queue.length ? endSession() : render(); }

    const order = session.ord[key];
    const isAgain = !exam && session.again.includes(session.i);
    const picked = exam ? session.picks[key] : (isAgain ? session.retry : session.picks[key]);
    const answered = !exam && picked !== undefined && picked !== null;
    const total = session.queue.length;
    const pct = ((session.i + (answered ? 1 : 0)) / total) * 100;

    const opts = order.map((orig, pos) => {
      let cls = "opt";
      if (exam && picked === orig) cls += " picked";
      if (answered) {
        if (orig === q.ai) cls += " good";
        else if (orig === picked) cls += " bad";
        else cls += " dim";
      }
      return `<button type="button" class="${cls}" data-o="${orig}" ${answered ? "disabled" : ""}>
        <span class="k">${LETTERS[pos]}</span><span class="t">${esc(q.o[orig])}</span></button>`;
    }).join("");

    let verdict = "";
    if (answered) {
      verdict = picked === q.ai
        ? `<div class="verdict good">✓ صح</div>`
        : `<div class="verdict bad">✕ الصح: <span class="en">${esc(q.o[q.ai])}</span></div>`;
    }

    const tags = [
      `<span class="tag">${q.t === "v" ? "مفردات" : "قواعد"}</span>`,
      q.r ? `<span class="tag rep">مكرر</span>` : "",
      isAgain ? `<span class="tag again">إعادة</span>` : "",
    ].join("");

    const last = session.i >= total - 1;
    const nextLabel = exam ? (last ? "إنهاء" : "التالي") : (last && answered ? "النتيجة" : "التالي");

    view.innerHTML = `
      <div class="player-head">
        <button class="close" id="close" type="button" aria-label="إغلاق">✕</button>
        <div class="progress"><i style="width:${pct}%"></i></div>
        ${exam ? `<span class="timer" id="timer"></span>` : `<span class="player-count">${session.i + 1}/${total}</span>`}
      </div>
      <div class="q-tags">${tags}${exam ? `<span class="tag en">${session.i + 1}/${total}</span>` : ""}</div>
      <div class="stem ${q.rtl ? "rtl" : ""}" dir="${q.rtl ? "rtl" : "ltr"}">${stemHtml(q.s)}</div>
      <div class="opts" id="opts">${opts}</div>
      ${verdict}
      ${answered && q.ar ? `<div class="ar-line">${esc(q.ar)}</div>` : ""}
      <div class="player-foot">
        ${exam ? `<button class="mini-btn" id="prev" type="button" ${session.i ? "" : "disabled"} aria-label="السابق">→</button>` : ""}
        <button class="mini-btn ${S.bm[key] ? "on" : ""}" id="mark" type="button" aria-label="حفظ">★</button>
        <button class="btn primary lg" id="next" type="button" ${!exam && !answered ? "disabled" : ""}>${nextLabel}</button>
      </div>`;

    const choose = (orig) => {
      if (exam) {
        session.picks[key] = orig;
        saveSession();
        render();
        return;
      }
      if (answered) return;
      const ok = orig === q.ai;
      if (isAgain) {
        session.retry = orig;
      } else {
        session.picks[key] = orig;
        session.first[key] = ok;
        grade(key, ok);
        if (!ok) {
          // Ask the same question again a few cards later in this session.
          const at = Math.min(session.queue.length, session.i + 4);
          session.queue.splice(at, 0, key);
          session.again = session.again.map((x) => (x >= at ? x + 1 : x));
          session.again.push(at);
        }
      }
      saveSession();
      render();
      if (!ok) document.getElementById("opts")?.classList.add("shake");
      if (navigator.vibrate && !ok) navigator.vibrate(40);
    };

    const next = () => {
      if (!exam && !answered) return;
      session.retry = null;
      if (session.i >= session.queue.length - 1) { endSession(); return; }
      session.i += 1;
      saveSession();
      render();
    };

    view.querySelectorAll(".opt").forEach((b) => { b.onclick = () => choose(Number(b.dataset.o)); });
    view.querySelector("#next").onclick = next;
    view.querySelector("#close").onclick = () => {
      if (exam && !confirm("إنهاء الامتحان الآن؟")) return;
      if (exam) endSession(); else { go("#/"); }
    };
    view.querySelector("#mark").onclick = (e) => {
      if (S.bm[key]) delete S.bm[key]; else S.bm[key] = 1;
      save();
      e.currentTarget.classList.toggle("on", !!S.bm[key]);
      toast(S.bm[key] ? "انحفظ" : "انشال من المحفوظة");
    };
    const prev = view.querySelector("#prev");
    if (prev) prev.onclick = () => { session.i -= 1; saveSession(); render(); };

    // Keyboard: 1-6 or A-F pick, Enter or Space moves on.
    const onKey = (e) => {
      if (e.target.matches("input, select, textarea")) return;
      const n = "123456".indexOf(e.key);
      const l = "abcdef".indexOf(e.key.toLowerCase());
      const pos = n >= 0 ? n : l;
      if (pos >= 0 && pos < order.length) { e.preventDefault(); choose(order[pos]); return; }
      if (e.key === "Enter" || e.key === " ") { e.preventDefault(); next(); }
      if (e.key === "Escape") view.querySelector("#close").click();
    };
    document.addEventListener("keydown", onKey);
    cleanup = () => document.removeEventListener("keydown", onKey);

    if (exam) {
      const el = view.querySelector("#timer");
      const tick = () => {
        const left = session.limit - (Date.now() - session.start);
        if (left <= 0) { clearInterval(timerId); endSession(); return; }
        const m = Math.floor(left / 60000);
        const s = Math.floor((left % 60000) / 1000);
        el.textContent = `${m}:${String(s).padStart(2, "0")}`;
        el.classList.toggle("low", left < 5 * 60000);
      };
      tick();
      timerId = setInterval(tick, 1000);
    }
  }

  /* ---------- Results ---------- */

  function viewResult() {
    if (!session || !session.done) { go("#/"); return; }
    const keys = [...new Set(session.queue)];
    const done = keys.filter((k) => k in session.first);
    const right = done.filter((k) => session.first[k]).length;
    const wrong = done.filter((k) => !session.first[k]);
    const pct = done.length ? Math.round((right / done.length) * 100) : 0;

    view.innerHTML = `
      <section class="card result-head">
        <div class="tag" style="display:inline-block;margin-bottom:12px">${esc(session.title)}</div>
        <div class="score-big">${pct}%</div>
        <div class="score-sub"><span class="en">${right} / ${session.kind === "exam" ? keys.length : done.length}</span></div>
      </section>
      <div class="btn-row" style="margin-top:12px">
        <button class="btn primary" id="again" type="button" ${wrong.length ? "" : "disabled"}>أعد الغلط · <span class="en">${wrong.length}</span></button>
        <button class="btn" id="home" type="button">الرئيسية</button>
      </div>
      ${wrong.length ? `<div class="section-title">الغلط</div>
      <section class="card">${wrong.map((k) => {
        const q = BY_KEY.get(k);
        const p = session.picks[k];
        return `<div class="review-item">
          <div class="review-stem ${q.rtl ? "rtl" : ""}">${stemHtml(q.s)}</div>
          <div class="review-ans">
            ${p !== undefined && p !== null ? `<span class="y">✕ ${esc(q.o[p])}</span>` : `<span class="y">✕ —</span>`}
            <span class="c">✓ ${esc(q.o[q.ai])}</span>
          </div>
        </div>`;
      }).join("")}</section>` : ""}`;

    view.querySelector("#home").onclick = () => { session = null; saveSession(); go("#/"); };
    view.querySelector("#again").onclick = () => startSession("practice", shuffle(wrong.map((k) => BY_KEY.get(k))), "إعادة الغلط");
  }

  /* ---------- Browse ---------- */

  const browse = { q: "", track: "", only: "", type: "a", show: false, open: new Set() };

  function viewBrowse() {
    view.innerHTML = `
      <div class="browse-bar">
        <input class="search" id="bq" type="search" placeholder="ابحث بكلمة من السؤال أو الخيارات" value="${esc(browse.q)}" dir="auto">
        <div class="chips scroll" id="bt">${[["", "كل المصادر"], ...TRACKS.map((t) => [t.id, t.name])].map(([v, n]) =>
          `<button type="button" class="chip ${browse.track === v ? "on" : ""}" data-v="${v}">${n}</button>`).join("")}</div>
        <div class="chips scroll" id="bo">${[["", "الكل"], ["v", "مفردات"], ["g", "قواعد"], ["r", "المكررة"], ["x", "غلطاتي"], ["b", "المحفوظة"], ["u", "بلا جواب"]].map(([v, n]) =>
          `<button type="button" class="chip ${browse.only === v ? "on" : ""}" data-v="${v}">${n}</button>`).join("")}</div>
      </div>
      <div class="browse-meta">
        <span id="bcount" class="en"></span>
        <label class="switch">الأجوبة <input type="checkbox" id="bshow" ${browse.show ? "checked" : ""}></label>
      </div>
      <div id="blist"></div>
      <div class="sentinel" id="bsent"></div>`;

    const list = view.querySelector("#blist");
    let items = [];
    let shown = 0;
    const PAGE = 30;

    function filtered() {
      const needle = browse.q.trim().toLowerCase();
      return ALL.filter((q) => {
        if (browse.track && !q.g.includes(browse.track)) return false;
        const o = browse.only;
        if (o === "v" && q.t !== "v") return false;
        if (o === "g" && q.t !== "g") return false;
        if (o === "r" && !q.r) return false;
        if (o === "x" && !isMistake(q)) return false;
        if (o === "b" && !S.bm[q.k]) return false;
        if (o === "u" && q.ai >= 0) return false;
        if (needle && !(q.s.toLowerCase().includes(needle) || q.o.some((x) => x.toLowerCase().includes(needle)))) return false;
        return true;
      });
    }

    function card(q, index) {
      const reveal = browse.show || browse.open.has(q.k);
      const opts = q.o.map((text, i) => {
        const cls = reveal && i === q.ai ? "opt good" : "opt";
        return `<div class="${cls}"><span class="k">${q.l[i]}</span><span class="t">${esc(text)}</span></div>`;
      }).join("");
      const tags = [
        `<span class="tag">${q.t === "v" ? "مفردات" : "قواعد"}</span>`,
        q.r ? `<span class="tag rep">مكرر</span>` : "",
        isMistake(q) ? `<span class="tag again">غلطت فيه</span>` : "",
        q.ai < 0 ? `<span class="tag">بلا جواب</span>` : "",
      ].join("");
      return `<article class="card qcard" data-k="${q.k}">
        <div class="q-tags">${tags}</div>
        <div class="stem ${q.rtl ? "rtl" : ""}" dir="${q.rtl ? "rtl" : "ltr"}">${stemHtml(q.s)}</div>
        <div class="opts">${opts}</div>
        ${reveal && q.ar ? `<div class="ar-line">${esc(q.ar)}</div>` : ""}
        <div class="qcard-foot">
          <span class="num">#${index + 1} · ${q.g.map(trackName).join(" · ")}</span>
          <span>
            ${q.ai >= 0 && !browse.show ? `<button class="link-btn" data-act="reveal" type="button">${reveal ? "خبّي" : "الجواب"}</button>` : ""}
            <button class="star-btn ${S.bm[q.k] ? "on" : ""}" data-act="mark" type="button" aria-label="حفظ">★</button>
          </span>
        </div>
      </article>`;
    }

    function more() {
      const slice = items.slice(shown, shown + PAGE);
      list.insertAdjacentHTML("beforeend", slice.map((q, i) => card(q, shown + i)).join(""));
      shown += slice.length;
    }

    function reset() {
      items = filtered();
      shown = 0;
      list.innerHTML = items.length ? "" : `<div class="empty">ما في نتائج</div>`;
      view.querySelector("#bcount").textContent = `${items.length}`;
      more();
    }

    list.onclick = (e) => {
      const btn = e.target.closest("[data-act]");
      if (!btn) return;
      const art = btn.closest("[data-k]");
      const q = BY_KEY.get(art.dataset.k);
      if (btn.dataset.act === "mark") {
        if (S.bm[q.k]) delete S.bm[q.k]; else S.bm[q.k] = 1;
        save();
        btn.classList.toggle("on", !!S.bm[q.k]);
      } else {
        browse.open.has(q.k) ? browse.open.delete(q.k) : browse.open.add(q.k);
        const idx = items.indexOf(q);
        art.outerHTML = card(q, idx);
      }
    };

    let typing;
    view.querySelector("#bq").oninput = (e) => {
      clearTimeout(typing);
      typing = setTimeout(() => { browse.q = e.target.value; reset(); }, 180);
    };
    const bindChips = (id, field) => {
      view.querySelectorAll(`#${id} .chip`).forEach((b) => {
        b.onclick = () => {
          browse[field] = b.dataset.v;
          view.querySelectorAll(`#${id} .chip`).forEach((x) => x.classList.toggle("on", x === b));
          reset();
        };
      });
    };
    bindChips("bt", "track");
    bindChips("bo", "only");
    view.querySelector("#bshow").onchange = (e) => { browse.show = e.target.checked; reset(); };

    const io = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting && shown < items.length) more();
    }, { rootMargin: "600px" });
    io.observe(view.querySelector("#bsent"));
    cleanup = () => io.disconnect();
    reset();
  }

  /* ---------- Vocabulary ---------- */

  const vstate = { q: "", f: "", pos: "", letter: "", sort: "az", hide: false, open: new Set() };

  function vocabFiltered() {
    const needle = vstate.q.trim().toLowerCase();
    const needleAr = normAr(needle);
    let list = VOCAB.filter((w) => {
      const f = vstate.f;
      if (f === "c" && !w.c) return false;
      if (f === "n" && !w.s.some((s) => s !== "b")) return false;
      if (f === "u" && S.vk[w.id]) return false;
      if (f === "k" && !S.vk[w.id]) return false;
      if (f === "b" && !S.vb[w.id]) return false;
      if (vstate.pos && w.p !== vstate.pos) return false;
      if (vstate.letter && w.id[0] !== vstate.letter) return false;
      if (needle && !(w.find.includes(needle) || w.findAr.includes(needleAr))) return false;
      return true;
    });
    if (vstate.sort === "freq") list = list.slice().sort((a, b) => (b.c || 0) - (a.c || 0));
    return list;
  }

  function vocabRow(w) {
    const open = vstate.open.has(w.id);
    const hide = vstate.hide && !open;
    const more = open ? `<div class="vmore">
        ${w.y ? `<div>مرادف: <span class="en" style="display:inline">${esc(w.y)}</span></div>` : ""}
        ${w.x ? `<span class="en">${esc(w.x)}</span>` : ""}
        ${w.xa ? `<div>${esc(w.xa)}</div>` : ""}
        <div style="color:var(--ink-3);font-size:.8rem;margin-top:4px">${w.s.map((s) => SRC_AR[s] || s).join(" · ")}${w.t ? ` · <span class="en" style="display:inline">${esc(w.t)}</span>` : ""}</div>
      </div>` : "";
    return `<div class="vrow ${hide ? "hide" : ""} ${S.vk[w.id] ? "known" : ""}" data-id="${esc(w.id)}">
      <div class="ve"><span>${esc(w.e)}</span>${w.p ? `<span class="vp">${POS_AR[w.p]}</span>` : ""}${w.c > 1 ? `<span class="vc">×${w.c}</span>` : ""}</div>
      <div class="va">${esc(w.a)}</div>
      <div class="vact">
        <button class="known-btn ${S.vk[w.id] ? "on" : ""}" data-act="known" type="button" aria-label="حفظتها">✓</button>
        <button class="star-btn ${S.vb[w.id] ? "on" : ""}" data-act="mark" type="button" aria-label="حفظ">★</button>
      </div>
      ${more}
    </div>`;
  }

  function viewVocab() {
    if (!VOCAB.length) {
      view.innerHTML = `<h1 class="page">المفردات</h1><div class="empty">قيد التجهيز</div>`;
      return;
    }
    const letters = "abcdefghijklmnopqrstuvwxyz".split("");
    const known = VOCAB.filter((w) => S.vk[w.id]).length;
    view.innerHTML = `
      <div class="browse-bar">
        <input class="search" id="vq" type="search" placeholder="ابحث بالإنكليزي أو بالعربي" value="${esc(vstate.q)}" dir="auto">
        <div class="chips scroll" id="vf">${[["", "الكل"], ["c", "من الأسئلة"], ["n", "من النوط"], ["u", "ما حفظتها"], ["k", "حفظتها"], ["b", "المحفوظة"]].map(([v, n]) =>
          `<button type="button" class="chip ${vstate.f === v ? "on" : ""}" data-v="${v}">${n}</button>`).join("")}</div>
        <div class="chips scroll" id="vp">${[["", "كل الأنواع"], ...Object.entries(POS_AR)].map(([v, n]) =>
          `<button type="button" class="chip ${vstate.pos === v ? "on" : ""}" data-v="${v}">${n}</button>`).join("")}</div>
        <div class="az" id="vaz"><button type="button" class="${vstate.letter ? "" : "on"}" data-v="">*</button>${letters.map((l) =>
          `<button type="button" class="${vstate.letter === l ? "on" : ""}" data-v="${l}">${l.toUpperCase()}</button>`).join("")}</div>
      </div>
      <div class="browse-meta">
        <span><span id="vcount" class="en"></span> · <span class="en">${known}</span> ✓</span>
        <span style="display:flex;gap:14px;align-items:center">
          <button class="link-btn" id="vsort" type="button">${vstate.sort === "az" ? "A–Z" : "الأكثر تكراراً"}</button>
          <label class="switch">إخفاء المعنى <input type="checkbox" id="vhide" ${vstate.hide ? "checked" : ""}></label>
        </span>
      </div>
      <button class="btn primary block" id="vcards" type="button" style="margin-bottom:12px">بطاقات</button>
      <section class="card" id="vlist" style="padding:0"></section>
      <div class="sentinel" id="vsent"></div>`;

    const list = view.querySelector("#vlist");
    let items = [];
    let shown = 0;
    const PAGE = 60;

    function more() {
      const slice = items.slice(shown, shown + PAGE);
      list.insertAdjacentHTML("beforeend", slice.map(vocabRow).join(""));
      shown += slice.length;
    }

    function reset() {
      items = vocabFiltered();
      shown = 0;
      list.innerHTML = items.length ? "" : `<div class="empty">ما في نتائج</div>`;
      view.querySelector("#vcount").textContent = items.length;
      more();
    }

    list.onclick = (e) => {
      const row = e.target.closest("[data-id]");
      if (!row) return;
      const id = row.dataset.id;
      const w = VOCAB.find((x) => x.id === id);
      const act = e.target.closest("[data-act]")?.dataset.act;
      if (act === "known") {
        if (S.vk[id]) delete S.vk[id]; else S.vk[id] = 1;
        save();
      } else if (act === "mark") {
        if (S.vb[id]) delete S.vb[id]; else S.vb[id] = 1;
        save();
      } else {
        vstate.open.has(id) ? vstate.open.delete(id) : vstate.open.add(id);
      }
      row.outerHTML = vocabRow(w);
    };

    let typing;
    view.querySelector("#vq").oninput = (e) => {
      clearTimeout(typing);
      typing = setTimeout(() => { vstate.q = e.target.value; reset(); }, 160);
    };
    const bind = (id, field, cls) => {
      view.querySelectorAll(`#${id} button`).forEach((b) => {
        b.onclick = () => {
          vstate[field] = b.dataset.v;
          view.querySelectorAll(`#${id} button`).forEach((x) => x.classList.toggle("on", x === b));
          reset();
        };
      });
    };
    bind("vf", "f");
    bind("vp", "pos");
    bind("vaz", "letter");
    view.querySelector("#vhide").onchange = (e) => { vstate.hide = e.target.checked; vstate.open.clear(); reset(); };
    view.querySelector("#vsort").onclick = (e) => {
      vstate.sort = vstate.sort === "az" ? "freq" : "az";
      e.currentTarget.textContent = vstate.sort === "az" ? "A–Z" : "الأكثر تكراراً";
      reset();
    };
    view.querySelector("#vcards").onclick = () => {
      // Cards from the current filter: unknown words first, most frequent first.
      const pool = vocabFiltered().filter((w) => !S.vk[w.id]);
      const src = pool.length ? pool : vocabFiltered();
      const ordered = shuffle(src).sort((a, b) => (b.c || 0) - (a.c || 0)).slice(0, 30);
      cards = { ids: shuffle(ordered).map((w) => w.id), i: 0, flip: false, right: 0, again: new Set() };
      go("#/cards");
    };

    const io = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting && shown < items.length) more();
    }, { rootMargin: "800px" });
    io.observe(view.querySelector("#vsent"));
    cleanup = () => io.disconnect();
    reset();
  }

  let cards = null;

  function viewCards() {
    if (!cards || !cards.ids.length) { go("#/vocab"); return; }
    const total = cards.ids.length;
    if (cards.i >= total) {
      view.innerHTML = `
        <section class="card result-head">
          <div class="score-big">${cards.right}/${cards.first || total}</div>
          <div class="score-sub">بطاقات</div>
        </section>
        <div class="btn-row" style="margin-top:12px">
          <button class="btn primary" id="cmore" type="button">بطاقات جديدة</button>
          <button class="btn" id="cback" type="button">المفردات</button>
        </div>`;
      view.querySelector("#cback").onclick = () => { cards = null; go("#/vocab"); };
      view.querySelector("#cmore").onclick = () => { cards = null; go("#/vocab"); setTimeout(() => document.getElementById("vcards")?.click(), 0); };
      return;
    }
    cards.first = cards.first || total;
    const w = VOCAB.find((x) => x.id === cards.ids[cards.i]);
    view.innerHTML = `
      <div class="player-head">
        <button class="close" id="cclose" type="button" aria-label="إغلاق">✕</button>
        <div class="progress"><i style="width:${(cards.i / total) * 100}%"></i></div>
        <span class="player-count">${cards.i + 1}/${total}</span>
      </div>
      <section class="card flash" id="flash">
        <div class="fe">${esc(w.e)}</div>
        ${w.p ? `<span class="tag">${POS_AR[w.p]}</span>` : ""}
        ${cards.flip ? `<div class="fa">${esc(w.a)}</div>
          ${w.x || w.xa ? `<div class="fx">${w.x ? `<span class="en">${esc(w.x)}</span>` : ""}${w.xa ? esc(w.xa) : ""}</div>` : ""}` : `<div class="hint">اضغط لتشوف المعنى</div>`}
      </section>
      <div class="player-foot">
        ${cards.flip
          ? `<button class="btn lg" id="cno" type="button" style="flex:1">ما عرفتها</button>
             <button class="btn primary lg" id="cyes" type="button" style="flex:1">عرفتها</button>`
          : `<button class="btn primary lg" id="cflip" type="button" style="flex:1">اقلب</button>`}
      </div>`;

    const flip = () => { cards.flip = true; render(); };
    const answer = (ok) => {
      if (ok) {
        S.vk[w.id] = 1;
        if (!cards.again.has(w.id)) cards.right += 1;
      } else {
        delete S.vk[w.id];
        if (!cards.again.has(w.id)) {
          // Show a missed word once more at the end of this round.
          cards.again.add(w.id);
          cards.ids.push(w.id);
        }
      }
      save();
      cards.i += 1;
      cards.flip = false;
      render();
    };
    view.querySelector("#flash").onclick = () => { if (!cards.flip) flip(); };
    view.querySelector("#cclose").onclick = () => { cards = null; go("#/vocab"); };
    if (cards.flip) {
      view.querySelector("#cyes").onclick = () => answer(true);
      view.querySelector("#cno").onclick = () => answer(false);
    } else {
      view.querySelector("#cflip").onclick = flip;
    }
    const onKey = (e) => {
      if (e.key === " " || e.key === "Enter") { e.preventDefault(); if (!cards.flip) flip(); else answer(true); }
      if (cards.flip && (e.key === "1" || e.key === "ArrowRight")) answer(false);
      if (cards.flip && (e.key === "2" || e.key === "ArrowLeft")) answer(true);
      if (e.key === "Escape") view.querySelector("#cclose").click();
    };
    document.addEventListener("keydown", onKey);
    cleanup = () => document.removeEventListener("keydown", onKey);
  }

  /* ---------- Stats and settings ---------- */

  function viewStats() {
    const seen = KEYED.filter((q) => rec(q));
    const mastered = KEYED.filter(isMastered).length;
    let c = 0;
    let w = 0;
    seen.forEach((q) => { c += rec(q).c; w += rec(q).w; });
    const acc = c + w ? Math.round((c / (c + w)) * 100) : 0;

    const week = [];
    for (let i = 6; i >= 0; i--) {
      const d = new Date();
      d.setDate(d.getDate() - i);
      const key = todayStr(d);
      week.push({ key, n: S.days[key]?.n || 0, label: `${d.getDate()}/${d.getMonth() + 1}` });
    }
    const max = Math.max(1, ...week.map((x) => x.n));

    view.innerHTML = `
      <h1 class="page">تقدّمي</h1>
      <div class="stat-grid">
        <div class="stat-box"><b>${streak()}</b><span>أيام متتالية</span></div>
        <div class="stat-box"><b>${acc}%</b><span>الدقة</span></div>
        <div class="stat-box"><b>${todayDone()}</b><span>اليوم</span></div>
        <div class="stat-box"><b>${mastered}</b><span>متقن</span></div>
        <div class="stat-box"><b>${seen.length}</b><span>مرّ عليّ</span></div>
        <div class="stat-box"><b>${KEYED.filter(isMistake).length}</b><span>غلطاتي</span></div>
      </div>

      <div class="section-title">آخر 7 أيام</div>
      <section class="card">
        <div class="week">${week.map((d) => `<div class="col">
          <span class="n">${d.n || ""}</span>
          <div class="b ${d.n ? "" : "zero"}" style="height:${(d.n / max) * 100}%"></div>
          <span class="d">${d.label}</span></div>`).join("")}</div>
      </section>

      <div class="section-title">الإعدادات</div>
      <section class="card" style="padding:4px 16px">
        <div class="settings-row"><span>هدف اليوم</span>
          <select id="sGoal">${[20, 40, 60, 80, 100, 150].map((n) => `<option value="${n}" ${S.set.goal === n ? "selected" : ""}>${n}</option>`).join("")}</select></div>
        <div class="settings-row"><span>تاريخ الامتحان</span><input type="date" id="sExam" value="${S.set.exam}"></div>
        <div class="settings-row"><span>خلط ترتيب الخيارات</span><label class="switch"><input type="checkbox" id="sShuf" ${S.set.shuffle ? "checked" : ""}></label></div>
        <div class="settings-row"><span>المظهر</span>
          <select id="sTheme">
            <option value="" ${!S.set.theme ? "selected" : ""}>تلقائي</option>
            <option value="light" ${S.set.theme === "light" ? "selected" : ""}>فاتح</option>
            <option value="dark" ${S.set.theme === "dark" ? "selected" : ""}>داكن</option>
          </select></div>
        <div style="padding:14px 0;border-bottom:1px solid var(--line)">
          <div style="margin-bottom:10px">مصادر حصة اليوم</div>
          <div class="chips">${TRACKS.map((t) => `<button type="button" class="chip ${S.set.daily.includes(t.id) ? "on" : ""}" data-daily="${t.id}">${t.name}</button>`).join("")}</div>
        </div>
        <div class="settings-row"><span>نسخة من تقدّمي</span>
          <span style="display:flex;gap:8px">
            <button class="btn" id="exp" type="button">تصدير</button>
            <button class="btn" id="imp" type="button">استيراد</button>
          </span></div>
        <div class="settings-row"><span class="danger">مسح التقدّم</span><button class="btn danger" id="reset" type="button">مسح</button></div>
      </section>
      <input type="file" id="impFile" accept="application/json" class="hidden">`;

    view.querySelector("#sGoal").onchange = (e) => { S.set.goal = Number(e.target.value); save(); };
    view.querySelector("#sExam").onchange = (e) => { if (e.target.value) { S.set.exam = e.target.value; save(); } };
    view.querySelector("#sShuf").onchange = (e) => { S.set.shuffle = e.target.checked; save(); };
    view.querySelector("#sTheme").onchange = (e) => { S.set.theme = e.target.value; save(); applyTheme(); };
    view.querySelectorAll("[data-daily]").forEach((b) => {
      b.onclick = () => {
        const id = b.dataset.daily;
        const set = new Set(S.set.daily);
        set.has(id) ? set.delete(id) : set.add(id);
        if (!set.size) return;
        S.set.daily = [...set];
        save();
        b.classList.toggle("on", set.has(id));
      };
    });
    view.querySelector("#exp").onclick = () => {
      const blob = new Blob([JSON.stringify(S)], { type: "application/json" });
      const a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = `english-progress-${todayStr()}.json`;
      a.click();
      URL.revokeObjectURL(a.href);
    };
    const file = view.querySelector("#impFile");
    view.querySelector("#imp").onclick = () => file.click();
    file.onchange = async () => {
      try {
        const data = JSON.parse(await file.files[0].text());
        if (!data || typeof data.p !== "object") throw new Error("bad file");
        S = { ...defaults(), ...data, set: { ...defaults().set, ...(data.set || {}) } };
        save();
        applyTheme();
        toast("انستورد التقدّم");
        render();
      } catch (e) {
        toast("الملف غير صالح");
      }
    };
    view.querySelector("#reset").onclick = () => {
      if (!confirm("مسح كل التقدّم والمحفوظات؟")) return;
      S = defaults();
      session = null;
      save();
      saveSession();
      applyTheme();
      render();
    };
  }

  /* ---------- Theme ---------- */

  function applyTheme() {
    const sys = window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
    const theme = S.set.theme || sys;
    document.documentElement.dataset.theme = theme;
    document.querySelector('meta[name="theme-color"]').content = theme === "dark" ? "#0f1413" : "#0f5c4d";
  }

  document.getElementById("themeBtn").onclick = () => {
    const now = document.documentElement.dataset.theme;
    S.set.theme = now === "dark" ? "light" : "dark";
    save();
    applyTheme();
  };
  window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change", applyTheme);

  /* ---------- Boot ---------- */

  applyTheme();
  window.addEventListener("hashchange", render);
  render();

  // Offline cache only works over http(s), e.g. GitHub Pages.
  if ("serviceWorker" in navigator && location.protocol.startsWith("http")) {
    navigator.serviceWorker.register("sw.js").catch(() => {});
  }
})();
