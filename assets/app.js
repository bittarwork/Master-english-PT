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

  const STORE_KEY = "svu-en-bank-v1";
  const OLD_SESSION_KEY = "svu-en-session-v1";
  const LETTERS = ["A", "B", "C", "D", "E", "F"];

  /* ---------- Persistent state ---------- */

  function defaults() {
    return {
      p: {},
      bm: {},
      vk: {},
      vb: {},
      pos: {},
      runs: {},
      quiz: null,
      last: "",
      set: {
        shuffle: true,
        theme: "",
      },
    };
  }

  function load() {
    const base = defaults();
    try {
      const saved = JSON.parse(localStorage.getItem(STORE_KEY) || "null");
      if (saved) {
        return {
          ...base,
          ...saved,
          pos: { ...(saved.pos || {}) },
          runs: { ...(saved.runs || {}) },
          set: { ...base.set, ...(saved.set || {}) },
        };
      }
    } catch (e) { /* corrupt storage falls back to defaults */ }
    return base;
  }

  let S = load();

  function save() {
    try { localStorage.setItem(STORE_KEY, JSON.stringify(S)); } catch (e) { toast("التخزين ممتلئ"); }
  }

  // Old timed/daily sessions are no longer used.
  try { localStorage.removeItem(OLD_SESSION_KEY); } catch (e) {}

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

  function toast(msg) {
    const el = document.getElementById("toast");
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(toast.t);
    toast.t = setTimeout(() => el.classList.remove("show"), 1800);
  }

  /* ---------- Question progress ---------- */

  const rec = (q) => S.p[q.k];
  const isAnswered = (q) => !!rec(q);
  const isMastered = (q) => rec(q) && rec(q).x !== 1;
  const isMistake = (q) => rec(q)?.x === 1;

  // Stores the latest answer for a question and keeps running totals.
  function grade(key, ok, pick) {
    const r = S.p[key] || { c: 0, w: 0 };
    const samePick = r.pick === pick;
    if (!samePick) {
      if (ok) r.c += 1;
      else r.w += 1;
    }
    r.pick = pick;
    r.ok = ok ? 1 : 0;
    r.x = ok ? 0 : 1;
    S.p[key] = r;
    save();
  }

  function inTracks(q, tracks) {
    return q.g.some((g) => tracks.includes(g));
  }

  // New questions: repeated across files first, then vocabulary, then by source order.
  function freshOrder(a, b) {
    return (b.r || 0) - (a.r || 0)
      || (a.t === "v" ? 0 : 1) - (b.t === "v" ? 0 : 1)
      || Math.min(...a.g.map((g) => TRACK_ORDER[g] ?? 9)) - Math.min(...b.g.map((g) => TRACK_ORDER[g] ?? 9));
  }

  function smartOrder(list) {
    const fresh = list.filter((q) => !rec(q)).sort(freshOrder);
    const bad = list.filter(isMistake);
    const rest = list.filter((q) => rec(q) && !isMistake(q));
    return fresh.concat(bad, rest);
  }

  function optionOrder(q) {
    if (S.quiz && S.quiz.ord && S.quiz.ord[q.k]) return S.quiz.ord[q.k];
    const idx = q.o.map((_, i) => i);
    return S.set.shuffle ? shuffle(idx) : idx;
  }

  /* ---------- Quizzes ---------- */

  function quizQuestions(id) {
    if (id.startsWith("track:")) {
      const track = id.slice(6);
      return KEYED.filter((q) => q.g.includes(track));
    }
    if (id === "mistakes") return KEYED.filter(isMistake);
    if (id === "repeated") return KEYED.filter((q) => q.r);
    if (id === "marks") return KEYED.filter((q) => S.bm[q.k]);
    if (id.startsWith("practice:")) {
      const saved = S.runs[id];
      if (saved && saved.length) return saved.map((k) => BY_KEY.get(k)).filter((q) => q && q.ai >= 0);
      return practicePool();
    }
    return [];
  }

  function resumeIndex(id, keys) {
    if (keys.length && keys.every((k) => S.p[k])) return 0;
    const saved = S.pos[id];
    if (saved && saved.k) {
      const at = keys.indexOf(saved.k);
      if (at >= 0) return at;
    }
    const firstOpen = keys.findIndex((k) => !S.p[k]);
    return firstOpen >= 0 ? firstOpen : 0;
  }

  function openQuiz(id, questions, title) {
    if (!questions.length) {
      toast("لا توجد أسئلة هنا");
      return;
    }
    const keys = questions.map((q) => q.k);
    const i = resumeIndex(id, keys);
    const ord = {};
    keys.forEach((k) => {
      const q = BY_KEY.get(k);
      const idx = q.o.map((_, n) => n);
      const prev = S.quiz && S.quiz.id === id && S.quiz.ord && S.quiz.ord[k];
      ord[k] = prev || (S.set.shuffle ? shuffle(idx) : idx);
    });
    S.quiz = { id, title, keys, i, ord, done: false };
    S.last = id;
    S.runs[id] = keys;
    S.pos[id] = { k: keys[i] };
    save();
    go("#/play");
  }

  function rememberPos() {
    if (!S.quiz) return;
    const key = S.quiz.keys[S.quiz.i];
    if (key) S.pos[S.quiz.id] = { k: key };
    save();
  }

  function finishQuiz() {
    if (!S.quiz) { go("#/"); return; }
    S.quiz.done = true;
    rememberPos();
    go("#/result");
  }

  function leaveQuiz(toHome) {
    rememberPos();
    S.quiz = null;
    save();
    if (toHome) go("#/");
  }

  /* ---------- Router ---------- */

  const view = document.getElementById("view");
  let cleanup = null;

  function go(hash) {
    if (location.hash === hash) render();
    else location.hash = hash;
  }

  function render() {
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
      a.classList.toggle("on", path === "/" + (tab === "home" ? "" : tab) || (tab === "practice" && (path === "/result" || path === "/play")));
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
    const seen = qs.filter(isAnswered).length;
    const mastered = qs.filter(isMastered).length;
    return { total: qs.length, seen, mastered, all: ALL.filter((q) => q.g.includes(id)).length };
  }

  function trackAction(st) {
    if (!st.seen) return "حل";
    if (st.seen < st.total) return "كمّل";
    return "راجع";
  }

  function viewHome() {
    const seen = KEYED.filter(isAnswered).length;
    const total = KEYED.length;
    const mistakes = KEYED.filter(isMistake).length;
    const repeated = KEYED.filter((q) => q.r && !isMastered(q)).length;
    const marks = Object.keys(S.bm).length;
    const resumeQuiz = S.quiz && !S.quiz.done;
    const lastId = S.last || "track:c";
    const lastList = quizQuestions(lastId);
    const lastLeft = lastList.filter((q) => !rec(q)).length;
    const ctaLabel = resumeQuiz ? "كمّل الحل" : lastLeft && S.last ? "كمّل من وين وقفت" : "ابدأ أسئلة الدورات";

    view.innerHTML = `
      <section class="card hero">
        <div class="hero-top">
          <div>
            <div class="hero-num en">${seen}</div>
            <div class="days-label">سؤال محلول</div>
            <div class="date en">${seen} / ${total}</div>
          </div>
          ${ring(seen, total)}
        </div>
        <button class="cta" id="cta" type="button">${ctaLabel}</button>
        <div class="sub">
          <span>متقن <b class="en">${KEYED.filter(isMastered).length}</b></span>
          <span>غلطاتي <b class="en">${mistakes}</b></span>
          <span>باقي <b class="en">${total - seen}</b></span>
        </div>
      </section>

      <a class="card" href="grammar.html" style="display:block;margin-top:12px">
        <div class="track-name">مراجعة القواعد للامتحان</div>
        <div class="track-meta">كل قاعدة من ملف الطوارئ: شرح، فخ، وأسئلة</div>
      </a>

      <div class="section-title">مسارات سريعة</div>
      <div class="grid2">
        <button class="tile bad" type="button" id="tMist" ${mistakes ? "" : "disabled"}>
          <span class="tile-icon">✕</span><span class="tile-name">غلطاتي</span><span class="tile-count">${mistakes}</span>
        </button>
        <button class="tile star" type="button" id="tRep" ${repeated ? "" : "disabled"}>
          <span class="tile-icon">↻</span><span class="tile-name">المكررة</span><span class="tile-count">${repeated}</span>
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
              <div class="track-meta"><span class="en">${st.seen} / ${st.total}</span></div>
              <div class="bar"><i class="m" style="width:${m}%"></i><i class="s" style="width:${s}%"></i></div>
            </div>
            <button class="track-go" type="button" data-track="${t.id}">${trackAction(st)}</button>
          </div>`;
        }).join("")}
      </section>`;

    view.querySelector("#cta").onclick = () => {
      if (resumeQuiz) { go("#/play"); return; }
      if (S.last && lastList.length) {
        openQuiz(S.last, lastList, S.quiz?.title || quizTitle(S.last));
        return;
      }
      openQuiz("track:c", quizQuestions("track:c"), trackName("c"));
    };
    view.querySelector("#tMist").onclick = () => openQuiz("mistakes", quizQuestions("mistakes"), "غلطاتي");
    view.querySelector("#tRep").onclick = () => openQuiz("repeated", quizQuestions("repeated"), "المكررة");
    view.querySelector("#tMark").onclick = () => openQuiz("marks", quizQuestions("marks"), "المحفوظة");
    view.querySelectorAll("[data-track]").forEach((b) => {
      b.onclick = () => {
        const id = b.dataset.track;
        openQuiz("track:" + id, quizQuestions("track:" + id), trackName(id));
      };
    });
  }

  function quizTitle(id) {
    if (id.startsWith("track:")) return trackName(id.slice(6));
    if (id === "mistakes") return "غلطاتي";
    if (id === "repeated") return "المكررة";
    if (id === "marks") return "المحفوظة";
    if (id.startsWith("practice:")) return "تدريب";
    return "كويز";
  }

  /* ---------- Practice setup ---------- */

  const setup = { tracks: ["c"], type: "a", order: "seq", only: "" };

  function practicePool() {
    let list = KEYED.filter((q) =>
      inTracks(q, setup.tracks)
      && (setup.type === "a" || q.t === setup.type)
      && (setup.only !== "r" || q.r)
      && (setup.only !== "x" || isMistake(q))
      && (setup.only !== "b" || S.bm[q.k])
      && (setup.only !== "n" || !rec(q)));
    if (setup.order === "smart") list = smartOrder(list);
    else if (setup.order === "random") list = shuffle(list);
    return list;
  }

  function practiceId() {
    return `practice:${setup.tracks.slice().sort().join("")}:${setup.type}:${setup.only}:${setup.order}`;
  }

  function viewPractice() {
    const chips = (name, items, multi) => `<div class="chips">${items.map(([v, label]) => {
      const on = multi ? setup[name].includes(v) : setup[name] === v;
      return `<button type="button" class="chip ${on ? "on" : ""}" data-f="${name}" data-v="${v}">${label}</button>`;
    }).join("")}</div>`;

    function draw() {
      const n = practicePool().length;
      view.innerHTML = `
        <h1 class="page">تدرّب</h1>
        <section class="card">
          <div class="field"><label>المصدر</label>${chips("tracks", TRACKS.map((t) => [t.id, t.name]), true)}</div>
          <div class="field"><label>النوع</label>${chips("type", [["a", "الكل"], ["v", "مفردات"], ["g", "قواعد"]])}</div>
          <div class="field"><label>فقط</label>${chips("only", [["", "الكل"], ["n", "الجديدة"], ["r", "المكررة"], ["x", "غلطاتي"], ["b", "المحفوظة"]])}</div>
          <div class="field" style="margin-bottom:0"><label>الترتيب</label>${chips("order", [["seq", "بالتسلسل"], ["smart", "ذكي"], ["random", "عشوائي"]])}</div>
        </section>
        <div style="margin-top:14px">
          <button class="btn primary block lg" id="go" type="button" ${n ? "" : "disabled"}>ابدأ · <span class="en">${n}</span> سؤال</button>
        </div>`;
      view.querySelectorAll("[data-f]").forEach((b) => {
        b.onclick = () => {
          const f = b.dataset.f;
          const v = b.dataset.v;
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
        openQuiz(practiceId(), practicePool(), "تدريب");
      };
    }
    draw();
  }

  /* ---------- Player ---------- */

  function viewPlay() {
    if (!S.quiz || S.quiz.done) { go("#/"); return; }
    const key = S.quiz.keys[S.quiz.i];
    const q = BY_KEY.get(key);
    if (!q) {
      S.quiz.i += 1;
      save();
      return S.quiz.i >= S.quiz.keys.length ? finishQuiz() : render();
    }

    const order = optionOrder(q);
    const saved = S.p[key];
    const picked = saved && saved.pick !== undefined && saved.pick !== null ? saved.pick : null;
    const answered = !!saved;
    const total = S.quiz.keys.length;
    const doneCount = S.quiz.keys.filter((k) => S.p[k]).length;
    const pct = (doneCount / total) * 100;

    const opts = order.map((orig, pos) => {
      let cls = "opt";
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
      const ok = picked !== null ? picked === q.ai : saved.x !== 1;
      verdict = ok
        ? `<div class="verdict good">✓ صح</div>`
        : `<div class="verdict bad">✕ الصح: <span class="en">${esc(q.o[q.ai])}</span></div>`;
    }

    const tags = [
      `<span class="tag">${q.t === "v" ? "مفردات" : "قواعد"}</span>`,
      q.r ? `<span class="tag rep">مكرر</span>` : "",
      isMistake(q) ? `<span class="tag again">غلطت فيه</span>` : "",
    ].join("");

    const last = S.quiz.i >= total - 1;
    const nextLabel = last && answered ? "النتيجة" : "التالي";

    view.innerHTML = `
      <div class="player-head">
        <button class="close" id="close" type="button" aria-label="إغلاق">✕</button>
        <div class="progress"><i style="width:${pct}%"></i></div>
        <span class="player-count">${S.quiz.i + 1}/${total}</span>
      </div>
      <div class="q-tags">${tags}</div>
      <div class="stem ${q.rtl ? "rtl" : ""}" dir="${q.rtl ? "rtl" : "ltr"}">${stemHtml(q.s)}</div>
      <div class="opts" id="opts">${opts}</div>
      ${verdict}
      ${answered && q.ar ? `<div class="ar-line">${esc(q.ar)}</div>` : ""}
      <div class="player-foot">
        <button class="mini-btn" id="prev" type="button" ${S.quiz.i ? "" : "disabled"} aria-label="السابق">→</button>
        <button class="mini-btn ${S.bm[key] ? "on" : ""}" id="mark" type="button" aria-label="حفظ">★</button>
        <button class="btn primary lg" id="next" type="button" ${!answered ? "disabled" : ""}>${nextLabel}</button>
      </div>`;

    const choose = (orig) => {
      if (answered) return;
      const ok = orig === q.ai;
      grade(key, ok, orig);
      render();
      if (!ok) document.getElementById("opts")?.classList.add("shake");
      if (navigator.vibrate && !ok) navigator.vibrate(40);
    };

    const next = () => {
      if (!S.p[key]) return;
      if (S.quiz.i >= S.quiz.keys.length - 1) { finishQuiz(); return; }
      S.quiz.i += 1;
      rememberPos();
      render();
    };

    view.querySelectorAll(".opt").forEach((b) => { b.onclick = () => choose(Number(b.dataset.o)); });
    view.querySelector("#next").onclick = next;
    view.querySelector("#close").onclick = () => leaveQuiz(true);
    view.querySelector("#mark").onclick = (e) => {
      if (S.bm[key]) delete S.bm[key]; else S.bm[key] = 1;
      save();
      e.currentTarget.classList.toggle("on", !!S.bm[key]);
      toast(S.bm[key] ? "انحفظ" : "انشال من المحفوظة");
    };
    view.querySelector("#prev").onclick = () => {
      if (!S.quiz.i) return;
      S.quiz.i -= 1;
      rememberPos();
      render();
    };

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
  }

  /* ---------- Results ---------- */

  function viewResult() {
    if (!S.quiz || !S.quiz.done) { go("#/"); return; }
    const keys = S.quiz.keys.filter((k) => BY_KEY.get(k));
    const done = keys.filter((k) => S.p[k]);
    const right = done.filter((k) => S.p[k].x !== 1).length;
    const wrong = done.filter((k) => S.p[k].x === 1);
    const pct = done.length ? Math.round((right / done.length) * 100) : 0;

    view.innerHTML = `
      <section class="card result-head">
        <div class="tag" style="display:inline-block;margin-bottom:12px">${esc(S.quiz.title)}</div>
        <div class="score-big">${pct}%</div>
        <div class="score-sub"><span class="en">${right} / ${done.length}</span></div>
      </section>
      <div class="btn-row" style="margin-top:12px">
        <button class="btn primary" id="again" type="button" ${wrong.length ? "" : "disabled"}>أعد الغلط · <span class="en">${wrong.length}</span></button>
        <button class="btn" id="home" type="button">الرئيسية</button>
      </div>
      ${wrong.length ? `<div class="section-title">الغلط</div>
      <section class="card">${wrong.map((k) => {
        const q = BY_KEY.get(k);
        const p = S.p[k]?.pick;
        return `<div class="review-item">
          <div class="review-stem ${q.rtl ? "rtl" : ""}">${stemHtml(q.s)}</div>
          <div class="review-ans">
            ${p !== undefined && p !== null ? `<span class="y">✕ ${esc(q.o[p])}</span>` : `<span class="y">✕ —</span>`}
            <span class="c">✓ ${esc(q.o[q.ai])}</span>
          </div>
        </div>`;
      }).join("")}</section>` : ""}`;

    view.querySelector("#home").onclick = () => leaveQuiz(true);
    view.querySelector("#again").onclick = () => {
      const list = wrong.map((k) => BY_KEY.get(k)).filter(Boolean);
      openQuiz("mistakes", list.length ? list : quizQuestions("mistakes"), "إعادة الغلط");
    };
  }

  /* ---------- Browse ---------- */

  const browse = { q: "", track: "", only: "", type: "a", show: false, open: new Set() };

  function viewBrowse() {
    view.innerHTML = `
      <h1 class="page">كامل الأسئلة</h1>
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

    view.innerHTML = `
      <h1 class="page">تقدّمي</h1>
      <div class="stat-grid">
        <div class="stat-box"><b>${acc}%</b><span>الدقة</span></div>
        <div class="stat-box"><b>${mastered}</b><span>متقن</span></div>
        <div class="stat-box"><b>${seen.length}</b><span>مرّ عليّ</span></div>
        <div class="stat-box"><b>${KEYED.filter(isMistake).length}</b><span>غلطاتي</span></div>
        <div class="stat-box"><b>${KEYED.length - seen.length}</b><span>باقي</span></div>
        <div class="stat-box"><b>${Object.keys(S.bm).length}</b><span>محفوظة</span></div>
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
              <div class="track-meta"><span class="en">${st.seen} / ${st.total}</span></div>
              <div class="bar"><i class="m" style="width:${m}%"></i><i class="s" style="width:${s}%"></i></div>
            </div>
          </div>`;
        }).join("")}
      </section>

      <div class="section-title">الإعدادات</div>
      <section class="card" style="padding:4px 16px">
        <div class="settings-row"><span>خلط ترتيب الخيارات</span><label class="switch"><input type="checkbox" id="sShuf" ${S.set.shuffle ? "checked" : ""}></label></div>
        <div class="settings-row"><span>المظهر</span>
          <select id="sTheme">
            <option value="" ${!S.set.theme ? "selected" : ""}>تلقائي</option>
            <option value="light" ${S.set.theme === "light" ? "selected" : ""}>فاتح</option>
            <option value="dark" ${S.set.theme === "dark" ? "selected" : ""}>داكن</option>
          </select></div>
        <div class="settings-row"><span>نسخة من تقدّمي</span>
          <span style="display:flex;gap:8px">
            <button class="btn" id="exp" type="button">تصدير</button>
            <button class="btn" id="imp" type="button">استيراد</button>
          </span></div>
        <div class="settings-row"><span class="danger">مسح التقدّم</span><button class="btn danger" id="reset" type="button">مسح</button></div>
      </section>
      <input type="file" id="impFile" accept="application/json" class="hidden">`;

    view.querySelector("#sShuf").onchange = (e) => { S.set.shuffle = e.target.checked; save(); };
    view.querySelector("#sTheme").onchange = (e) => { S.set.theme = e.target.value; save(); applyTheme(); };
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
        S = { ...defaults(), ...data, pos: { ...(data.pos || {}) }, runs: { ...(data.runs || {}) }, set: { ...defaults().set, ...(data.set || {}) } };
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
      save();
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
