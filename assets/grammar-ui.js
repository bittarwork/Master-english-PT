(() => {
  "use strict";

  const G = window.GRAMMAR;
  const app = document.getElementById("app");
  const KEY = "svu-grammar-night-v1";

  if (!G || !G.chapters || !G.questions) {
    app.innerHTML = "<p>تعذّر تحميل القواعد.</p>";
    return;
  }

  const byId = Object.fromEntries(G.chapters.map((c) => [c.id, c]));
  const qsOf = (id) => G.questions.filter((q) => q.ch === id);

  function load() {
    try {
      const s = JSON.parse(localStorage.getItem(KEY) || "{}");
      return { ok: s.ok || {}, bad: s.bad || {}, theme: s.theme || "" };
    } catch (e) {
      return { ok: {}, bad: {}, theme: "" };
    }
  }

  let S = load();

  function save() {
    localStorage.setItem(KEY, JSON.stringify(S));
  }

  function mastered(id) {
    return !!S.ok[id] && !S.bad[id];
  }

  function chapterStat(id) {
    const list = qsOf(id);
    const done = list.filter((q) => mastered(q.id)).length;
    return { done, total: list.length };
  }

  function esc(s) {
    return String(s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");
  }

  function hasAr(s) {
    return /[\u0600-\u06FF]/.test(s);
  }

  function shuffle(list) {
    const a = list.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const t = a[i];
      a[i] = a[j];
      a[j] = t;
    }
    return a;
  }

  function renderRules(ch) {
    const ideas = (ch.ideas || []).map((x) => `<li>${esc(x)}</li>`).join("");
    const rules = (ch.rules || []).map((r) => {
      const ps = (r.ps || []).map((p) => `<p>${esc(p)}</p>`).join("");
      const table = r.rows
        ? `<table class="grid"><tbody>${r.rows.map((row) =>
            `<tr>${row.map((cell, i) => {
              const cls = /[A-Za-z]/.test(cell) && !/[\u0600-\u06FF]/.test(cell) ? "en-cell" : "";
              return `<td class="${cls}">${esc(cell)}</td>`;
            }).join("")}</tr>`
          ).join("")}</tbody></table>`
        : "";
      const ex = r.ex ? `<div class="ex">${esc(r.ex)}</div>` : "";
      const trap = r.trap ? `<div class="trap"><b>فخ: </b>${esc(r.trap)}</div>` : "";
      return `<article class="card rule"><h3>${esc(r.t)}</h3>${ps}${table}${ex}${trap}</article>`;
    }).join("");
    return `${ideas ? `<div class="idea"><b>أفكار الامتحان</b><ul>${ideas}</ul></div>` : ""}${rules}`;
  }

  let quiz = null;

  function openQuiz(title, list) {
    const items = shuffle(list);
    quiz = { title, items, i: 0, picked: null, correct: 0, missed: [] };
    if (!items.length) {
      app.innerHTML = `<p class="lead">ما في أسئلة بهالقائمة.</p><button class="btn" id="back" type="button">رجوع</button>`;
      document.getElementById("back").onclick = showHome;
      return;
    }
    paintQuestion();
  }

  function paintQuestion() {
    const q = quiz.items[quiz.i];
    const n = quiz.i + 1;
    const total = quiz.items.length;
    const opts = quiz.picked ? quiz.order : (quiz.order = shuffle(q.options));
    const stemCls = hasAr(q.stem) ? "stem" : "stem en";
    const buttons = opts.map((op, idx) => {
      let cls = "opt" + (hasAr(op) ? " ar" : "");
      if (quiz.picked) {
        if (op === q.answer) cls += " good";
        else if (op === quiz.picked) cls += " bad";
      }
      return `<button class="${cls}" type="button" data-i="${idx}" ${quiz.picked ? "disabled" : ""}>${esc(op)}</button>`;
    }).join("");
    const why = quiz.picked
      ? `<div class="card why"><b>${quiz.picked === q.answer ? "صح" : "مو هالخيار"}.</b> ${esc(q.why)}</div>
         <button class="btn primary block" id="next" type="button" style="margin-top:12px">${n === total ? "النتيجة" : "التالي"}</button>`
      : "";
    app.innerHTML = `
      <div class="player-head">
        <button class="close" id="close" type="button" aria-label="إغلاق">×</button>
        <div class="progress"><i style="width:${(n / total) * 100}%"></i></div>
        <div class="player-count">${n} / ${total}</div>
      </div>
      <div class="q-tags"><span class="tag">${esc(quiz.title)}</span></div>
      <div class="${stemCls}">${esc(q.stem)}</div>
      ${buttons}
      ${why}`;
    document.getElementById("close").onclick = () => { quiz = null; route(); };
    app.querySelectorAll(".opt").forEach((btn) => {
      btn.onclick = () => {
        if (quiz.picked) return;
        const op = opts[Number(btn.dataset.i)];
        quiz.picked = op;
        if (op === q.answer) {
          quiz.correct += 1;
          S.ok[q.id] = 1;
          delete S.bad[q.id];
        } else {
          quiz.missed.push(q);
          S.bad[q.id] = 1;
          delete S.ok[q.id];
        }
        save();
        paintQuestion();
      };
    });
    const next = document.getElementById("next");
    if (next) next.onclick = () => {
      quiz.picked = null;
      quiz.order = null;
      quiz.i += 1;
      if (quiz.i >= total) paintResult();
      else paintQuestion();
    };
  }

  function paintResult() {
    const total = quiz.items.length;
    const pct = Math.round((quiz.correct / total) * 100);
    const missed = quiz.missed;
    app.innerHTML = `
      <section class="card">
        <div class="score">${quiz.correct} / ${total}</div>
        <p class="lead">${pct}٪ على «${esc(quiz.title)}»</p>
        <p>${pct >= 80 ? "هالباب ماسك. كمّل على الباب التالي." : "ارجع على الشرح، وبعدين أعد الغلط بس."}</p>
      </section>
      <div class="actions">
        <button class="btn" id="home" type="button">الأبواب</button>
        <button class="btn primary" id="redo" type="button" ${missed.length ? "" : "disabled"}>أعد الغلط (${missed.length})</button>
      </div>
      ${missed.map((q) => `<article class="card"><div class="ex">${esc(q.stem)}</div><p><b>الجواب:</b> <span class="en">${esc(q.answer)}</span></p><p>${esc(q.why)}</p></article>`).join("")}`;
    document.getElementById("home").onclick = showHome;
    document.getElementById("redo").onclick = () => {
      if (!missed.length) return;
      openQuiz("إعادة الغلط", missed.slice());
    };
  }

  function showChapter(id) {
    const ch = byId[id];
    if (!ch) return showHome();
    const st = chapterStat(id);
    const wrongN = qsOf(id).filter((q) => S.bad[q.id]).length;
    app.innerHTML = `
      <button class="btn" id="back" type="button">كل الأبواب</button>
      <h1 class="page">${esc(ch.n)}. ${esc(ch.title)}</h1>
      <p class="lead">${esc(ch.blurb || "")}</p>
      <div class="actions">
        <button class="btn primary" id="go" type="button">أسئلة الباب (${st.total})</button>
        <button class="btn" id="bad" type="button" ${wrongN ? "" : "disabled"}>غلطاتي هنا (${wrongN})</button>
      </div>
      ${renderRules(ch)}
      <div class="actions">
        <button class="btn primary" id="go2" type="button">ابدأ أسئلة الباب</button>
      </div>`;
    const start = () => openQuiz(ch.title, qsOf(id));
    document.getElementById("back").onclick = showHome;
    document.getElementById("go").onclick = start;
    document.getElementById("go2").onclick = start;
    document.getElementById("bad").onclick = () => openQuiz(ch.title + " · الغلط", qsOf(id).filter((q) => S.bad[q.id]));
    location.hash = "#/c/" + id;
  }

  function showHome() {
    quiz = null;
    const all = G.questions.length;
    const ok = G.questions.filter((q) => mastered(q.id)).length;
    const bad = G.questions.filter((q) => S.bad[q.id]).length;
    const prios = (G.priority || []).map((p) =>
      `<button type="button" data-go="${esc(p.id)}"><b>${esc(p.t)}</b><div class="ch-meta">${esc(p.d)}</div></button>`
    ).join("");
    const cards = G.chapters.map((ch) => {
      const st = chapterStat(ch.id);
      const pct = st.total ? Math.round((st.done / st.total) * 100) : 0;
      return `<button class="ch-btn" type="button" data-ch="${esc(ch.id)}">
        <div class="ch-top"><span class="ch-title">${esc(ch.n)}. ${esc(ch.title)}</span><span class="ch-meta en">${st.done}/${st.total}</span></div>
        <div class="bar slim"><i class="m" style="width:${pct}%"></i></div>
      </button>`;
    }).join("");
    app.innerHTML = `
      <h1 class="page">مراجعة القواعد للامتحان</h1>
      <p class="lead">كل باب من ملف الطوارئ: الشرح، فخ الامتحان، وبعدين أسئلة. الأسئلة تدريبية على القاعدة، وبنك الدورات باقي بالتطبيق.</p>
      <section class="card">
        <div class="score">${ok}<span style="font-size:1rem;font-weight:600"> / ${all} متقنة</span></div>
        <p class="lead">غلط معلّق: ${bad}</p>
        <div class="actions">
          <button class="btn primary" id="mock" type="button">امتحان مختلط 30</button>
          <button class="btn" id="wrongs" type="button" ${bad ? "" : "disabled"}>كل غلطاتي</button>
        </div>
      </section>
      <div class="section-title">قبل ما تدخل الامتحان</div>
      <div class="prio">${prios}</div>
      <div class="section-title">الأبواب</div>
      <div class="prio">${cards}</div>`;
    app.querySelectorAll("[data-go]").forEach((b) => { b.onclick = () => showChapter(b.dataset.go); });
    app.querySelectorAll("[data-ch]").forEach((b) => { b.onclick = () => showChapter(b.dataset.ch); });
    document.getElementById("mock").onclick = () => openQuiz("امتحان مختلط", shuffle(G.questions).slice(0, 30));
    document.getElementById("wrongs").onclick = () => openQuiz("غلطاتي", G.questions.filter((q) => S.bad[q.id]));
    location.hash = "#/";
  }

  function route() {
    const h = location.hash || "#/";
    const ch = /^#\/c\/([\w-]+)/.exec(h);
    if (ch && byId[ch[1]] && !quiz) showChapter(ch[1]);
    else if (!quiz) showHome();
  }

  document.getElementById("themeBtn").onclick = () => {
    const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    S.theme = next;
    save();
  };

  window.addEventListener("hashchange", route);
  route();
})();
