// Learn mode: short, Duolingo-style lessons built from window.DRILLS, one skill path per exam module.
//
// Each lesson (topic) is split into skills. A skill is a short "read this first" card plus a set of
// drill items in several formats. A lesson keeps going until every item has been answered correctly:
// a missed item comes back at the end. Finishing with at least 70% right first time levels the skill up
// (5 levels; from level 3, fill-in-the-blank items must be typed from memory instead of picked).
// Each item is also scheduled for review with spaced repetition (Leitner boxes), so what you learned
// comes back just before you'd forget it. A unit test of exam-style questions closes each lesson.
//
// Item formats (arrays, so the content files stay compact):
//   ["mc", question, [correct, wrong1, wrong2, wrong3], why]
//   ["tf", statement, true|false, why]
//   ["fill", "sentence with ___ in it", "answer|other accepted spelling", [wrong words], why]
//   ["num", question, answer, why, tolerance]          (tolerance optional: default 0.2% of the answer)
//   ["match", instruction, [[left, right], ...]]
//   ["order", instruction, [first, second, ...], why]
//   ["type", question, [accepted answers], why]
//
// Study methods built in:
//   - Active recall: every item makes you produce or choose the answer; misses come back until right.
//   - Spaced repetition: Leitner boxes (above); client cases also come back at growing gaps.
//   - Interleaving: "Mixed practice" spreads items from different lessons so no two in a row match,
//     skill lessons slip in two due items from other lessons, and client cases mix several chapters.
//   - Feynman Technique: "Teach it back" prompts (window.FEYNMAN[lessonId]) ask for a plain-language
//     explanation, check it against key points, and bring gaps back for a second try:
//       { p: prompt, pts: [[key point, "stem|other stem|both+stems"], ...], model: simple explanation }
//     A key point counts as spotted when the explanation contains any alternative (all words joined
//     by "+" for that alternative), matched at the start of words, ignoring case and accents.
//   - Pre-testing: 5 ungraded questions from the notes page, before reading a lesson.
// Client cases (window.CASES): { id, tr: track, ex: exam section id or "ALL", t: title, who: one line,
//   story: HTML, q: [drill items] }.
window.DRILLS = window.DRILLS || {};
window.FEYNMAN = window.FEYNMAN || {};
window.CASES = window.CASES || [];
window.LEARN = (function () {
  "use strict";
  const DAY = 86400000;
  const GAP = [0, 1, 3, 7, 16, 35];          // days until an item is due again, by Leitner box (0–5)
  const MASTERED_BOX = 4;
  const MAX_LEVEL = 5, LEVEL_UP = 0.7, TEST_PASS = 0.8, TEST_SIZE = 10, REVIEW_SIZE = 15;
  const MIX_SIZE = 15, MIX_MCQ = 3, PRETEST_SIZE = 5;
  const EXPLAIN_PASS = 0.7, MIN_WORDS = 12;
  const CASE_GAP = [1, 3, 7, 16, 35];       // days until a passed case comes back, by passes in a row
  const EASY_FIRST = { tf: 0, match: 1, mc: 2, fill: 3, order: 4, num: 5, type: 6, explain: 7 };
  const KIND = {
    mc: "Choose the right answer", tf: "True or false?", fill: "Fill in the blank", num: "Work it out",
    match: "Match the pairs", order: "Put these in order", type: "Type the answer", explain: "Explain it simply"
  };
  const FEYNMAN_INTRO = `<p>The Feynman Technique: if you can explain something simply, you understand it. If you can't, you've found exactly what to restudy.</p>
<ol class="lx-steps">
<li><b>Explain it simply.</b> Write the idea (or say it out loud) as if to a friend who knows nothing about insurance. If you use a technical word, explain it. Give an example.</li>
<li><b>Check it.</b> Compare your explanation with the key points and a simple model answer. Tick only what you really covered.</li>
<li><b>Fill the gaps.</b> If you missed key points, the prompt comes back at the end, with your text kept so you can improve it.</li>
<li><b>Come back later.</b> Explanations return for review at growing gaps, like every other item.</li>
</ol>`;
  const PRETEST_INTRO = `<p>Answer ${PRETEST_SIZE} questions from this lesson <b>before</b> you read it. Getting them wrong is fine and expected.</p>
<p>Trying first makes your brain look for the answers while you read, so you notice them and remember them better. Pre-test answers don't count against your progress.</p>`;
  const OFFSETS = [0, 46, 72, 46, 0, -46, -72, -46];  // the path's zigzag, in px

  let A = null;      // the app's API (window.APP)
  let IDX = null;    // skills built from window.DRILLS
  let cur = null;    // the lesson in progress
  const ui = { mod: null, open: null, tips: null };

  const esc = s => A.esc(s);
  const dayNum = () => { const d = new Date(); return Math.floor((d.getTime() - d.getTimezoneOffset() * 60000) / DAY); };
  const dayKey = n => new Date(n * DAY).toISOString().slice(0, 10);
  const nowMin = () => Math.floor(Date.now() / 60000);
  const fmtNum = n => Number(n).toLocaleString("en-CA", { maximumFractionDigits: 4 });

  // ---------- Saved state (S.learn) ----------
  // it: {itemId: [box, dueDay, timesSeen, timesWrong, minute]}, sk: {skillId: [level, minute]},
  // days: {"YYYY-MM-DD": xp}, ut: {topicId: best unit-test %}, free: {track: true} (all skills unlocked).
  function st() {
    const S = A.S;
    if (!S.learn || typeof S.learn !== "object") S.learn = {};
    const l = S.learn;
    for (const k of ["it", "sk", "days", "ut", "free", "cs"]) if (!l[k] || typeof l[k] !== "object") l[k] = {};
    if (!l.goal) l.goal = 30;
    return l;
  }
  const level = sid => (st().sk[sid] || [0])[0];

  // ---------- Content ----------
  function index() {
    if (IDX) return IDX;
    const byId = {}, byTopic = {}, fy = {};
    for (const t of A.TOPICS) {
      const list = window.DRILLS[t.id];
      if (list && list.length) byTopic[t.id] = list.map((sk, n) => {
        const id = t.id + "-" + A.hashId(sk.t);
        const s = { id, topic: t, n, title: sk.t, teach: sk.teach || "", items: [] };
        s.items = sk.q.map(raw => ({ id: id + "-" + A.hashId(JSON.stringify([raw[0], raw[1], raw[2]])), raw, type: raw[0], skill: s }));
        byId[id] = s;
        return s;
      });
      const f = window.FEYNMAN[t.id];
      if (f && f.length) fy[t.id] = f.map(x => ({ id: "fy-" + t.id + "-" + A.hashId(x.p), raw: ["explain", x.p, x.pts, x.model], type: "explain", topic: t }));
    }
    const cases = window.CASES.map(c => {
      const o = Object.assign({}, c);
      o.items = c.q.map(raw => ({ id: "cs-" + c.id + "-" + A.hashId(JSON.stringify([raw[0], raw[1], raw[2]])), raw, type: raw[0], cs: o }));
      return o;
    });
    return (IDX = { byId, byTopic, fy, cases });
  }
  const topicOf = it => it.skill ? it.skill.topic : it.topic || null;
  const trackCases = () => index().cases.filter(c => c.tr === A.S.track);
  function modules() {
    const tr = A.S.track, ix = index();
    return A.EX().elements.map(el => {
      const units = A.TOPICS.filter(t => t[tr] === el.id && ix.byTopic[t.id]).map(t => ({ topic: t, skills: ix.byTopic[t.id] }));
      return { el, units, skills: units.flatMap(u => u.skills) };
    }).filter(m => m.units.length);
  }
  const trackHasDrills = () => A.TOPICS.some(t => t[A.S.track] && index().byTopic[t.id]);

  function unlocked(mod, skill) {
    if (st().free[A.S.track]) return true;
    const i = mod.skills.indexOf(skill);
    return i <= 0 || level(mod.skills[i - 1].id) >= 1;
  }
  const unitReady = unit => st().free[A.S.track] || unit.skills.every(s => level(s.id) >= 1);
  function counts(skills) {
    const l = st(), t = dayNum();
    let items = 0, seen = 0, mastered = 0, due = 0;
    for (const s of skills) for (const it of s.items) {
      items++;
      const x = l.it[it.id];
      if (!x) continue;
      seen++;
      if (x[0] >= MASTERED_BOX) mastered++;
      if (x[1] <= t) due++;
    }
    return { items, seen, mastered, due, pct: items ? Math.round(100 * mastered / items) : 0 };
  }
  // The skill to do next in a module: the first unlocked skill below level 1, else the lowest level.
  function nextSkill(mod) {
    const open = mod.skills.filter(s => unlocked(mod, s));
    return open.find(s => level(s.id) === 0) || open.slice().sort((a, b) => level(a.id) - level(b.id))[0] || null;
  }

  // ---------- XP, daily goal and streak ----------
  function addXp(n) { const l = st(), k = dayKey(dayNum()); l.days[k] = (l.days[k] || 0) + n; }
  const todayXp = () => st().days[dayKey(dayNum())] || 0;
  function streak() {
    const l = st();
    let d = dayNum(), n = 0;
    if (!l.days[dayKey(d)]) d--;          // today doesn't break the streak until it's over
    while (l.days[dayKey(d)] > 0) { n++; d--; }
    return n;
  }
  // Today's study plan: which of the four steps (review, learn, mix, teach) were done today.
  function markPlan(k) {
    const l = st(), d = dayKey(dayNum());
    if (!l.plan || l.plan.d !== d) l.plan = { d, k: {} };
    l.plan.k[k] = 1;
  }
  const planDone = k => { const p = st().plan; return !!(p && p.d === dayKey(dayNum()) && p.k[k]); };

  // ---------- Spaced repetition ----------
  // Only the first answer in a lesson counts. A right answer moves the item up a box only when it was
  // due (or new), so cramming the same day doesn't fake long-term memory; a wrong one drops two boxes
  // and makes it due again today.
  function grade(it, ok) {
    const l = st(), x = l.it[it.id], t = dayNum();
    let b = x ? x[0] : 0;
    if (ok) { if (!x || x[1] <= t) b = Math.min(5, b + 1); } else b = Math.max(0, b - 2);
    const due = ok ? (x && x[1] > t ? x[1] : t + GAP[b]) : t;
    l.it[it.id] = [b, due, (x ? x[2] : 0) + 1, (x ? x[3] : 0) + (ok ? 0 : 1), nowMin()];
  }
  // New items first, then items due for review, then the least-known; a little randomness keeps
  // repeat lessons from looking identical.
  function pick(items, n) {
    const l = st(), t = dayNum();
    return items.map(it => {
      const x = l.it[it.id];
      const k = !x ? Math.random() : (x[1] <= t ? 1 : 3) + x[0] * 0.5 - Math.min(x[3], 3) * 0.2 + Math.random() * 0.8;
      return { it, k };
    }).sort((a, b) => a.k - b.k).slice(0, n).map(x => x.it);
  }

  // ---------- Starting lessons ----------
  // o.teach: HTML for a card shown before the first item (with teachLabel, teachTitle, startLabel).
  // o.replace: replace the current history entry (used by links that start a session directly).
  function begin(o) {
    cur = Object.assign({ queue: o.items.slice(), total: o.items.length, first: {}, solved: {}, prev: {}, fixed: 0, phase: o.teach ? "teach" : "ask", view: null, done: false }, o);
    if (location.hash === "#/learn/go") draw();
    else if (o.replace) location.replace("#/learn/go");
    else location.hash = "#/learn/go";
  }
  function startSkill(skill) {
    const lv = level(skill.id);
    const size = Math.min(skill.items.length, lv === 0 ? 8 : lv < 3 ? 10 : 12);
    let items = pick(skill.items, size);
    items = lv === 0 ? items.sort((a, b) => EASY_FIRST[a.type] - EASY_FIRST[b.type]) : A.shuffle(items);
    // Interleaving: slip in up to two items that are due from other lessons.
    const warm = warmups(skill.topic, 2);
    if (warm.length && items.length >= 5) {
      items.splice(2, 0, warm[0]);
      if (warm[1]) items.splice(Math.min(items.length - 1, 6), 0, warm[1]);
    }
    begin({ kind: "skill", skill, title: skill.title, items, hard: lv >= 3, teach: lv === 0 ? skill.teach : "", teachLabel: "New skill · read this first" });
  }
  // Due items from other lessons of this exam, at most one per lesson, the most at risk first.
  function warmups(topic, n) {
    const l = st(), t = dayNum(), tr = A.S.track, cands = [], used = {}, out = [];
    for (const [tid, skills] of Object.entries(index().byTopic)) {
      if (tid === topic.id || !A.TOPIC[tid][tr]) continue;
      for (const s of skills) for (const it of s.items) {
        const x = l.it[it.id];
        if (x && x[1] <= t) cands.push({ it, k: x[0] - Math.min(t - x[1], 5) * 0.1 + Math.random() * 0.8 });
      }
    }
    for (const c of cands.sort((a, b) => a.k - b.k)) {
      const tid = c.it.skill.topic.id;
      if (used[tid]) continue;
      used[tid] = 1;
      out.push(Object.assign({}, c.it, { warm: true }));
      if (out.length >= n) break;
    }
    return out;
  }
  // Reorder so that, where possible, no two items in a row share a key (the lesson).
  function spread(list, key) {
    const rest = list.slice(), out = [];
    while (rest.length) {
      const prev = out.length ? key(out[out.length - 1]) : null;
      let i = rest.findIndex(x => key(x) !== prev);
      if (i < 0) i = 0;
      out.push(rest.splice(i, 1)[0]);
    }
    return out;
  }
  // Interleaved practice: items from every started lesson in `skills`, taken in turn from each lesson
  // (due and weak items first), plus a few exam-style questions, never two from one lesson in a row.
  function startMixed(skills, title, replace) {
    const l = st(), t = dayNum(), byT = {};
    for (const s of skills) {
      if (level(s.id) < 1 && !s.items.some(it => l.it[it.id])) continue;
      for (const it of s.items) {
        const x = l.it[it.id];
        const k = !x ? 1.5 + Math.random() : (x[1] <= t ? 0 : 1) + x[0] * 0.25 - Math.min(x[3], 3) * 0.25 + Math.random() * 0.9;
        (byT[s.topic.id] = byT[s.topic.id] || []).push({ it, k });
      }
    }
    const groups = Object.values(byT).map(g => g.sort((a, b) => a.k - b.k).map(x => x.it));
    if (!groups.length) return false;
    const items = [];
    for (let r = 0; items.length < MIX_SIZE - MIX_MCQ; r++) {
      let added = false;
      for (const g of A.shuffle(groups)) if (g[r] && items.length < MIX_SIZE - MIX_MCQ) { items.push(g[r]); added = true; }
      if (!added) break;
    }
    const qs = A.shuffle(A.QUESTIONS.filter(q => byT[q.topic] && !q.set))
      .map(q => { const r = A.S.q[q.id]; return { q, k: !r ? 1 : r.last ? 2 + Math.random() : Math.random() }; })
      .sort((a, b) => a.k - b.k);
    const usedT = {};
    for (const { q } of qs) {
      if (usedT[q.topic]) continue;
      usedT[q.topic] = 1;
      items.push({ id: q.id, raw: ["mc", q.text, q.opts, q.exp], type: "mc", mcq: true, topic: A.TOPIC[q.topic] });
      if (Object.keys(usedT).length >= MIX_MCQ) break;
    }
    begin({ kind: "mixed", title, items: spread(A.shuffle(items), it => topicOf(it).id), lessons: groups.length, replace });
    return true;
  }
  function startTeach(tid, replace) {
    const list = index().fy[tid];
    if (!list) return false;
    const l = st(), t = dayNum();
    const key = it => { const x = l.it[it.id]; return !x ? 0 : x[1] <= t ? 1 : 2 + x[0]; };
    const items = list.slice().sort((a, b) => key(a) - key(b));
    begin({ kind: "feynman", topic: A.TOPIC[tid], title: "Teach it back: " + A.TOPIC[tid].name, items, teach: FEYNMAN_INTRO,
      teachLabel: "Teach it back", teachTitle: A.TOPIC[tid].name, startLabel: "Start explaining →", replace });
    return true;
  }
  function startCase(id, replace) {
    const c = trackCases().find(x => x.id === id);
    if (!c) return false;
    begin({ kind: "case", cs: c, title: c.t, items: c.items.slice(), teach: `<div class="lx-file">${c.story}</div>`,
      teachLabel: "Client case · read the file", teachTitle: c.t, startLabel: "Answer the questions →", replace });
    return true;
  }
  // Pre-test: one question from each skill (then more) before reading; nothing is graded.
  function startPretest(tid, replace) {
    const skills = index().byTopic[tid];
    if (!skills) return false;
    const ok = it => it.type === "mc" || it.type === "tf" || it.type === "num" || it.type === "fill";
    const groups = skills.map(s => A.shuffle(s.items.filter(ok)));
    const items = [];
    for (let r = 0; items.length < PRETEST_SIZE && r < 4; r++) for (const g of A.shuffle(groups)) if (g[r] && items.length < PRETEST_SIZE) items.push(g[r]);
    if (!items.length) return false;
    begin({ kind: "pretest", topic: A.TOPIC[tid], title: "Pre-test: " + A.TOPIC[tid].name, items, noRedo: true, noGrade: true,
      teach: PRETEST_INTRO, teachLabel: "Pre-test", teachTitle: "Guess first, then read", startLabel: "Start the pre-test →", replace });
    return true;
  }
  function startReview(skills, title) {
    const l = st(), t = dayNum();
    const seen = [];
    for (const s of skills) for (const it of s.items) {
      const x = l.it[it.id];
      if (x) seen.push({ it, due: x[1] <= t, k: x[0] * 10 + Math.min(x[1] - t, 9) - Math.min(x[3], 5) });
    }
    const due = seen.filter(x => x.due).sort((a, b) => a.k - b.k).map(x => x.it);
    let items = due.slice(0, REVIEW_SIZE);
    if (items.length < 8) {                // top up with the weakest items already seen
      const more = seen.filter(x => !x.due).sort((a, b) => a.k - b.k).map(x => x.it);
      items = items.concat(more.slice(0, 8 - items.length));
    }
    if (!items.length) return false;
    begin({ kind: "review", title, items: A.shuffle(items) });
    return true;
  }
  function startTest(unit, testOut) {
    const qs = A.QUESTIONS.filter(q => q.topic === unit.topic.id && !q.set);
    if (!qs.length) return;
    // Mostly questions you haven't seen or got wrong last time, in random order.
    const ranked = A.shuffle(qs).map(q => { const r = A.S.q[q.id]; return { q, k: !r ? 1 : r.last ? 2 + Math.random() : Math.random() }; })
      .sort((a, b) => a.k - b.k).slice(0, Math.min(TEST_SIZE, qs.length)).map(x => x.q);
    const items = A.shuffle(ranked).map(q => ({ id: q.id, raw: ["mc", q.text, q.opts, q.exp], type: "mc", mcq: true }));
    begin({ kind: "test", unit, testOut, title: (testOut ? "Test out: " : "Unit test: ") + unit.topic.name, items, noRedo: true });
  }

  // ---------- Answer checking ----------
  // Lenient comparison for typed answers: case, accents, punctuation, "the/a/an" and thousands
  // separators don't matter, and one typo is forgiven in longer answers.
  const norm = s => String(s).toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "")
    .replace(/(\d),(?=\d{3}\b)/g, "$1").replace(/[^a-z0-9.%]+/g, " ").replace(/\b(the|a|an)\b/g, " ")
    .replace(/\s+/g, " ").trim().replace(/\.$/, "");
  function dist(a, b) {
    const m = a.length, n = b.length, d = Array.from({ length: m + 1 }, (_, i) => [i]);
    for (let j = 1; j <= n; j++) d[0][j] = j;
    for (let i = 1; i <= m; i++) for (let j = 1; j <= n; j++)
      d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    return d[m][n];
  }
  function typedMatch(input, accepted) {
    const v = norm(input);
    if (!v) return 0;
    for (const a of accepted) {
      const w = norm(a);
      if (v === w) return 2;
      if (/[a-z]/.test(w) && w.length >= 5 && dist(v, w) <= (w.length >= 10 ? 2 : 1)) return 1; // close enough (typo)
    }
    return 0;
  }
  const parseNum = s => parseFloat(String(s).replace(/[$,\s%]/g, "").replace(/^\+/, ""));
  const alts = s => String(s).split("|");
  const wc = s => (String(s).trim().match(/\S+/g) || []).length;
  // Does an explanation mention a key point? spec = "stem|other stem|word+word" (see the top of the file).
  function covers(text, spec) {
    const t = " " + norm(text) + " ";
    return String(spec).split("|").some(alt => alt.split("+").every(w => { const n = norm(w); return !!n && t.includes(" " + n); }));
  }
  // Fill-in-the-blank must be typed in hard skill lessons, and in reviews of skills at level 3 or more.
  const isTyped = it => it.type === "fill" && (cur.hard || (cur.kind !== "skill" && cur.kind !== "pretest" && !!it.skill && level(it.skill.id) >= 3));

  // ---------- Drawing a lesson ----------
  function shell(body, foot) {
    const c = cur;
    const done = c.noRedo ? Object.keys(c.first).length : Object.keys(c.solved).length;
    return `<div class="lx">
      <div class="lx-top">
        <button class="lx-x" id="lx-quit" aria-label="Quit lesson">✕</button>
        <div class="lx-bar"><i style="width:${Math.round(100 * done / c.total)}%"></i></div>
        <span class="lx-count">${done}/${c.total}</span>
      </div>
      <div class="lx-body">${body}</div>
      <div class="lx-foot" id="lx-foot">${foot}</div>
    </div>`;
  }
  function wireShell() {
    document.getElementById("lx-quit").onclick = () => {
      if (cur.phase === "done" || confirm("Quit this lesson? Your answers so far are saved, but the lesson won't count toward the skill's level.")) {
        cur = null; A.save(); location.hash = "#/learn";
      }
    };
  }

  function draw() {
    const c = cur;
    A.setKeys(null);
    if (c.phase === "teach") return drawTeach();
    if (c.phase === "done") return drawDone();
    const it = c.queue[0], raw = it.raw;
    if (!c.view) c.view = makeView(it);
    const v = c.view;
    const again = it.id in c.first && !c.noRedo ? `<span class="lx-again">↻ Try again</span>` : "";
    const tag = it.warm ? `<span class="lx-tag">🔀 From an earlier lesson</span>` : "";
    const file = c.cs ? `<details class="lx-file-d"><summary>📋 Client file: ${esc(c.cs.who || c.cs.t)}</summary><div class="lx-file">${c.cs.story}</div></details>` : "";
    let body = `${file}<div class="lx-kind">${KIND[it.type] || ""}${again}${tag}</div>`;
    const typedFill = isTyped(it);
    let ready = false;

    if (it.type === "mc" || it.type === "tf") {
      body += `<div class="lx-q">${esc(raw[1])}</div>
        <div class="lx-opts ${it.type === "tf" ? "lx-tf" : ""}">${v.opts.map((o, i) => `<button class="lx-opt ${v.sel === i ? "sel" : ""} ${c.answered ? (o.ok ? "right" : v.sel === i ? "wrong" : "") : ""}" data-i="${i}" ${c.answered ? "disabled" : ""}><span class="k">${i + 1}</span><span>${esc(o.t)}</span></button>`).join("")}</div>`;
      ready = v.sel != null;
    } else if (it.type === "fill") {
      const parts = String(raw[1]).split("___");
      const filled = typedFill ? `<input class="lx-in lx-in-inline" id="lx-in" autocomplete="off" autocapitalize="off" spellcheck="false" value="${esc(v.typed || "")}" ${c.answered ? "disabled" : ""} aria-label="Missing word">`
        : `<span class="lx-blank ${c.answered ? (c.ok ? "ok" : "no") : ""}">${v.sel != null ? esc(v.bank[v.sel]) : "&nbsp;"}</span>`;
      body += `<div class="lx-q">${esc(parts[0])}${filled}${esc(parts.slice(1).join("___"))}</div>`;
      if (typedFill) { body += `<p class="muted lx-hint">Level ${level(it.skill.id)} skill: type it from memory.</p>`; ready = !!(v.typed || "").trim(); }
      else {
        body += `<div class="lx-bank">${v.bank.map((w, i) => `<button class="lx-chip ${v.sel === i ? "sel" : ""}" data-w="${i}" ${c.answered ? "disabled" : ""}>${esc(w)}</button>`).join("")}</div>`;
        ready = v.sel != null;
      }
    } else if (it.type === "num" || it.type === "type") {
      body += `<div class="lx-q">${esc(raw[1])}</div>
        <input class="lx-in" id="lx-in" ${it.type === "num" ? `inputmode="decimal" placeholder="Your answer (a number)"` : `placeholder="Your answer"`} autocomplete="off" autocapitalize="off" spellcheck="false" value="${esc(v.typed || "")}" ${c.answered ? "disabled" : ""}>`;
      ready = !!(v.typed || "").trim();
    } else if (it.type === "match") {
      const pairs = raw[2];
      const col = (side, order) => order.map(i => {
        const done = (side === "l" ? v.dl : v.dr).has(i), sel = side === "l" ? v.l === i : v.r === i;
        return `<button class="lx-chip lx-m ${done ? "ok" : ""} ${sel ? "sel" : ""} ${v.flash && v.flash[side] === i ? "no" : ""}" data-${side}="${i}" ${done || c.answered ? "disabled" : ""}>${esc(pairs[i][side === "l" ? 0 : 1])}</button>`;
      }).join("");
      body += `<div class="lx-q lx-q-sm">${esc(raw[1] || "Tap the matching pairs.")}</div>
        <div class="lx-match"><div class="col">${col("l", v.lo)}</div><div class="col">${col("r", v.ro)}</div></div>`;
    } else if (it.type === "order") {
      const steps = raw[2];
      body += `<div class="lx-q lx-q-sm">${esc(raw[1])}</div>
        <div class="lx-seq" aria-label="Your order">${v.seq.length ? v.seq.map((i, n) => `<button class="lx-chip ${c.answered ? (i === n ? "ok" : "no-static") : ""}" data-back="${n}" ${c.answered ? "disabled" : ""}><b>${n + 1}.</b> ${esc(steps[i])}</button>`).join("") : `<span class="muted">Tap the items below in order.</span>`}</div>
        <div class="lx-bank">${v.pool.map(i => `<button class="lx-chip" data-o="${i}" ${c.answered ? "disabled" : ""}>${esc(steps[i])}</button>`).join("")}</div>`;
      ready = v.seq.length === steps.length;
    } else if (it.type === "explain") {
      body += `<div class="lx-q">${esc(raw[1])}</div>`;
      if (v.stage === "write") {
        const n = wc(v.typed);
        body += `<p class="muted lx-hint lx-hint2">In plain words, as if to a friend who knows nothing about insurance. Explain any technical word you use, and give an example. Aim for 3 to 6 sentences.</p>
          <textarea class="lx-in lx-ta" id="lx-ta" rows="7" placeholder="Basically, …" aria-label="Your explanation">${esc(v.typed)}</textarea>
          <div class="lx-wc muted" id="lx-wc">${n} ${n === 1 ? "word" : "words"}${n < MIN_WORDS ? ` · at least ${MIN_WORDS} to check` : ""}</div>`;
        ready = n >= MIN_WORDS;
      } else {
        const pts = raw[2];
        body += `${v.typed.trim() ? `<div class="lx-yours"><small>Your explanation</small><p>${esc(v.typed)}</p></div>` : ""}
          <div class="lx-sub">${v.stuck ? "The key points to cover:" : c.answered ? "Key points:" : v.loud ? "Which key points did you cover out loud? Tick them honestly." : "Which key points did you cover? Ticks show what the app spotted: tap to correct them."}</div>
          <div class="lx-pts">${pts.map((p, i) => `<button class="lx-pt ${v.self.has(i) ? "on" : ""}" data-pt="${i}" aria-pressed="${v.self.has(i)}" ${c.answered || v.stuck ? "disabled" : ""}><span class="bx">${v.self.has(i) ? "✓" : ""}</span><span>${esc(p[0])}</span>${v.auto.has(i) ? `<small>spotted</small>` : ""}</button>`).join("")}</div>
          <div class="lx-model"><small>A simple explanation</small><p>${esc(raw[3])}</p></div>`;
      }
    }

    const foot = c.answered ? feedback(it)
      : it.type === "explain" ? (v.stage === "write"
        ? `<button class="btn primary lx-go" id="lx-check" ${ready ? "" : "disabled"}>Check my explanation</button>
           <div class="row lx-alt"><button class="btn small" id="lx-loud">🗣️ I explained it out loud</button><button class="btn small" id="lx-stuck">I'm stuck: show me</button></div>`
        : `<button class="btn primary lx-go" id="lx-confirm">${v.stuck ? "Continue" : `Confirm: ${v.self.size} of ${raw[2].length} key points covered`}</button>`)
      : it.type === "match" ? `<p class="muted" style="margin:0;text-align:center">Tap a term on the left, then its match on the right.</p>`
      : `<button class="btn primary lx-go" id="lx-check" ${ready ? "" : "disabled"}>Check</button>`;
    A.$app.innerHTML = shell(body, foot);
    wireShell();
    wireItem(it);
  }

  function makeView(it) {
    const raw = it.raw;
    if (it.type === "mc") return { opts: A.shuffle(raw[2].map((t, i) => ({ t, ok: i === 0 }))), sel: null };
    if (it.type === "tf") return { opts: [{ t: "True", ok: raw[2] === true }, { t: "False", ok: raw[2] === false }], sel: null };
    if (it.type === "fill") return { bank: A.shuffle([alts(raw[2])[0]].concat(raw[3] || [])), sel: null, typed: "" };
    if (it.type === "match") {
      const idx = raw[2].map((_, i) => i);
      // dl/dr: matched items on each side. A pair is right when the texts match, so several left items
      // can share one category on the right ("Revocable", "Included"...).
      return { lo: A.shuffle(idx), ro: A.shuffle(idx), l: null, r: null, dl: new Set(), dr: new Set(), miss: 0, flash: null };
    }
    if (it.type === "order") return { pool: shuffleNot(raw[2].map((_, i) => i)), seq: [] };
    if (it.type === "explain") return { stage: "write", typed: cur.prev[it.id] || "", auto: new Set(), self: new Set(), stuck: false, loud: false };
    return { typed: "" };
  }
  // Explanations: move from writing to checking the key points. how = "check" | "loud" | "stuck".
  function assess(it, how) {
    const v = cur.view;
    v.stage = "assess"; v.stuck = how === "stuck"; v.loud = how === "loud";
    v.auto = new Set(how === "check" ? it.raw[2].map((p, i) => covers(v.typed, p[1]) ? i : -1).filter(i => i >= 0) : []);
    v.self = new Set(v.auto);
    draw(); window.scrollTo(0, 0);
  }
  // A shuffle that never leaves the list already in order.
  function shuffleNot(a) {
    if (a.length < 2) return a;
    let s;
    do { s = A.shuffle(a); } while (s.every((x, i) => x === a[i]));
    return s;
  }

  function wireItem(it) {
    const c = cur, v = c.view;
    const redraw = () => { const y = window.scrollY; draw(); window.scrollTo(0, y); };
    const check = document.getElementById("lx-check");
    if (check) check.onclick = () => it.type === "explain" ? assess(it, "check") : submit(it);
    const cont = document.getElementById("lx-next");
    if (cont) { cont.onclick = next; cont.focus({ preventScroll: true }); }
    const loud = document.getElementById("lx-loud"), stuck = document.getElementById("lx-stuck"), conf = document.getElementById("lx-confirm");
    if (loud) loud.onclick = () => assess(it, "loud");
    if (stuck) stuck.onclick = () => assess(it, "stuck");
    if (conf) conf.onclick = () => submit(it);
    const ta = document.getElementById("lx-ta");
    if (ta && !c.answered) {
      ta.oninput = () => {
        v.typed = ta.value;
        const n = wc(ta.value), w = document.getElementById("lx-wc");
        if (w) w.textContent = `${n} ${n === 1 ? "word" : "words"}${n < MIN_WORDS ? ` · at least ${MIN_WORDS} to check` : ""}`;
        if (check) check.disabled = n < MIN_WORDS;
      };
      if (!ta.value) ta.focus({ preventScroll: true });
    }
    A.$app.querySelectorAll("[data-pt]").forEach(b => b.onclick = () => {
      const i = +b.dataset.pt;
      if (v.self.has(i)) v.self.delete(i); else v.self.add(i);
      redraw();
    });
    const input = document.getElementById("lx-in");
    if (input && !c.answered) {
      input.oninput = () => { v.typed = input.value; if (check) check.disabled = !input.value.trim(); };
      input.onkeydown = e => { if (e.key === "Enter" && input.value.trim()) { e.preventDefault(); e.stopPropagation(); submit(it); } };
      input.focus({ preventScroll: true });
      const end = input.value.length; input.setSelectionRange(end, end);
    }
    if (c.answered) {
      A.setKeys(e => { if (e.key === "Enter") { e.preventDefault(); next(); } });
      return;
    }
    A.$app.querySelectorAll("[data-i]").forEach(b => b.onclick = () => { v.sel = +b.dataset.i; redraw(); });
    A.$app.querySelectorAll("[data-w]").forEach(b => b.onclick = () => { v.sel = v.sel === +b.dataset.w ? null : +b.dataset.w; redraw(); });
    A.$app.querySelectorAll("[data-o]").forEach(b => b.onclick = () => { v.seq.push(+b.dataset.o); v.pool = v.pool.filter(i => i !== +b.dataset.o); redraw(); });
    A.$app.querySelectorAll("[data-back]").forEach(b => b.onclick = () => { const i = v.seq.splice(+b.dataset.back, 1)[0]; v.pool.push(i); redraw(); });
    const tryPair = () => {
      if (v.l == null || v.r == null) return;
      const pairs = it.raw[2];
      if (pairs[v.l][1] === pairs[v.r][1]) { v.dl.add(v.l); v.dr.add(v.r); v.flash = null; }
      else { v.miss++; v.flash = { l: v.l, r: v.r }; }
      v.l = v.r = null;
      if (v.dl.size === pairs.length) { submit(it); return; }
      redraw();
      if (v.flash) setTimeout(() => { if (cur && cur.view === v) { v.flash = null; redraw(); } }, 450);
    };
    A.$app.querySelectorAll("[data-l]").forEach(b => b.onclick = () => { v.l = v.l === +b.dataset.l ? null : +b.dataset.l; v.flash = null; tryPair(); if (v.r == null) redraw(); });
    A.$app.querySelectorAll("[data-r]").forEach(b => b.onclick = () => { v.r = v.r === +b.dataset.r ? null : +b.dataset.r; v.flash = null; tryPair(); if (v.l == null) redraw(); });
    A.setKeys(e => {
      if (e.target && (e.target.tagName === "INPUT" || e.target.tagName === "TEXTAREA")) return;
      if ((it.type === "mc" || it.type === "tf") && /^[1-4]$/.test(e.key) && +e.key <= v.opts.length) { v.sel = +e.key - 1; redraw(); }
      else if (e.key === "Enter" && conf) { e.preventDefault(); submit(it); }
      else if (e.key === "Enter" && check && !check.disabled) { e.preventDefault(); check.click(); }
    });
  }

  function submit(it) {
    const c = cur, v = c.view, raw = it.raw;
    let ok = false;
    v.note = "";
    if (it.type === "mc" || it.type === "tf") ok = !!v.opts[v.sel].ok;
    else if (it.type === "fill") {
      if (isTyped(it)) { const m = typedMatch(v.typed, alts(raw[2])); ok = m > 0; if (m === 1) v.note = "Close enough: check the spelling."; }
      else ok = v.bank[v.sel] === alts(raw[2])[0];
    } else if (it.type === "type") { const m = typedMatch(v.typed, raw[2]); ok = m > 0; if (m === 1) v.note = "Close enough: check the spelling."; }
    else if (it.type === "explain") {
      ok = !v.stuck && v.self.size >= Math.max(1, Math.round(EXPLAIN_PASS * raw[2].length));
      c.prev[it.id] = v.typed;
    }
    else if (it.type === "num") {
      const x = parseNum(v.typed), ans = +raw[2];
      const tol = raw[4] != null ? raw[4] : Math.max(Math.abs(ans) * 0.002, 0.005);
      ok = isFinite(x) && Math.abs(x - ans) <= tol;
    } else if (it.type === "match") ok = v.miss === 0;
    else if (it.type === "order") ok = v.seq.every((i, n) => i === n);

    c.answered = true; c.ok = ok;
    if (!(it.id in c.first)) {
      c.first[it.id] = ok;
      if (!c.noGrade) { if (it.mcq) A.record(it.id, ok); else grade(it, ok); }
    } else if (ok) c.fixed++;
    if (ok) c.solved[it.id] = true;
    A.save();   // saved on this device now; cloud sync (if on) follows a few seconds after the last answer
    const y = window.scrollY; draw(); window.scrollTo(0, y);
  }

  function rightAnswer(it) {
    const raw = it.raw;
    switch (it.type) {
      case "mc": return raw[2][0];
      case "tf": return raw[2] ? "True" : "False";
      case "fill": return String(raw[1]).replace("___", alts(raw[2])[0]);
      case "num": return fmtNum(raw[2]);
      case "type": return raw[2][0];
      case "order": return raw[2].map((s, i) => (i + 1) + ". " + s).join("   ");
      default: return "";
    }
  }
  function explainFeedback(it) {
    const c = cur, v = c.view, pts = it.raw[2];
    const missed = pts.filter((_, i) => !v.self.has(i)).map(p => p[0]);
    const head = c.ok ? (missed.length ? "✓ Good explanation" : "✓ Clear and complete!") : v.stuck ? "Study the explanation above" : "✗ A few gaps";
    return `<div class="lx-fb ${c.ok ? "good" : "bad"}"><b class="h">${head}</b>
      ${v.stuck ? "" : `<div>You covered <b>${v.self.size} of ${pts.length}</b> key points.</div>`}
      ${missed.length && !v.stuck ? `<div class="lx-why">Next time, add: ${missed.map(esc).join("; ")}.</div>` : ""}
      ${!c.ok && !c.noRedo ? `<div class="muted lx-later">It comes back at the end${v.typed.trim() ? ", with your text kept so you can improve it" : ""}. Explain it again in your own words.</div>` : ""}
    </div>
    <button class="btn primary lx-go" id="lx-next">Continue</button>`;
  }
  function feedback(it) {
    const c = cur, v = c.view, raw = it.raw;
    if (it.type === "explain") return explainFeedback(it);
    const t = topicOf(it);
    const from = t && (c.kind === "mixed" || c.kind === "review" || it.warm) ? `<div class="muted lx-from">From: ${esc(t.name)}</div>` : "";
    const why = it.type === "match" ? "" : it.type === "fill" ? raw[4] : raw[3];
    const head = c.ok ? (v.note ? "✓ Correct" : ["✓ Correct!", "✓ Nice!", "✓ Exactly.", "✓ Well done!"][Math.floor(Math.random() * 4)])
      : it.type === "match" ? `Done, with ${v.miss} wrong ${v.miss === 1 ? "match" : "matches"}` : "✗ Not quite";
    const show = !c.ok && it.type !== "match" ? `<div class="lx-ans">Correct answer: <b>${esc(rightAnswer(it))}</b></div>` : "";
    const later = !c.ok && !c.noRedo ? `<div class="muted lx-later">This one comes back at the end of the lesson.</div>` : "";
    return `<div class="lx-fb ${c.ok ? "good" : "bad"}"><b class="h">${head}</b>${v.note ? `<div>${esc(v.note)} The answer is <b>${esc(rightAnswer(it))}</b>.</div>` : ""}${show}${why ? `<div class="lx-why">${esc(why)}</div>` : ""}${later}${from}</div>
      <button class="btn primary lx-go" id="lx-next">Continue</button>`;
  }

  function next() {
    const c = cur;
    if (!c || !c.answered) return;
    const it = c.queue.shift();
    if (!c.ok && !c.noRedo) c.queue.push(it);   // missed items come back at the end
    c.view = null; c.answered = false; c.ok = false;
    if (!c.queue.length) finish(); else { draw(); window.scrollTo(0, 0); }
  }

  function drawTeach() {
    const c = cur;
    A.$app.innerHTML = shell(`<div class="lx-kind">${esc(c.teachLabel || "Read this first")}</div>
      <h2 class="lx-title">${esc(c.teachTitle || c.title)}</h2>
      <div class="notes lx-teach">${c.teach}</div>`,
      `<button class="btn primary lx-go" id="lx-start">${esc(c.startLabel || "Start practising →")}</button>`);
    wireShell();
    const go = () => { c.phase = "ask"; draw(); window.scrollTo(0, 0); };
    document.getElementById("lx-start").onclick = go;
    A.setKeys(e => { if (e.key === "Enter") { e.preventDefault(); go(); } });
  }

  function finish() {
    const c = cur, l = st();
    const goalBefore = todayXp() >= l.goal;
    const firstOk = Object.values(c.first).filter(Boolean).length;
    c.acc = firstOk / c.total;
    let xp = firstOk * 2 + (c.kind === "test" ? 0 : 5) + (c.acc === 1 ? 5 : 0);
    if (c.kind === "skill") {
      // Warm-up items from other lessons don't count toward this skill's level.
      const own = c.items.filter(it => !it.warm);
      const acc = own.length ? own.filter(it => c.first[it.id]).length / own.length : c.acc;
      const lv = level(c.skill.id);
      c.levelUp = acc >= LEVEL_UP && lv < MAX_LEVEL;
      c.newLevel = c.levelUp ? lv + 1 : lv;
      l.sk[c.skill.id] = [c.newLevel, nowMin()];
      markPlan("learn");
    } else if (c.kind === "test") {
      const tid = c.unit.topic.id;
      c.pass = c.acc >= TEST_PASS;
      c.best = Math.max(l.ut[tid] || 0, Math.round(c.acc * 100));
      l.ut[tid] = c.best;
      if (c.pass) { xp += 15; for (const s of c.unit.skills) if (level(s.id) < 1) l.sk[s.id] = [1, nowMin()]; }
      markPlan("learn");
    } else if (c.kind === "review") markPlan("review");
    else if (c.kind === "mixed") markPlan("mix");
    else if (c.kind === "case") {
      // Spaced redo: a passed case comes back after 1, 3, 7, 16, then 35 days; a failed one tomorrow.
      const id = c.cs.id, r = l.cs[id], pc = Math.round(c.acc * 100);
      c.pass = c.acc >= TEST_PASS;
      const n = c.pass ? Math.min((r ? r[4] || 0 : 0) + 1, CASE_GAP.length) : 0;
      c.nextIn = c.pass ? CASE_GAP[n - 1] : 1;
      l.cs[id] = [Math.max(r ? r[0] : 0, pc), dayNum() + c.nextIn, pc, nowMin(), n];
      c.best = l.cs[id][0];
      xp += 5;
      markPlan("mix");
    } else if (c.kind === "feynman") { xp += 5 * c.total; markPlan("teach"); }
    else if (c.kind === "pretest") xp = 5 + firstOk;
    addXp(xp);
    c.xp = xp; c.goalHit = !goalBefore && todayXp() >= l.goal;
    c.phase = "done";
    A.save();
    draw(); window.scrollTo(0, 0);
  }

  function drawDone() {
    const c = cur, pc = Math.round(100 * c.acc);
    let emoji = "🎉", head = "Lesson complete!", msg = "";
    if (c.kind === "skill") {
      if (c.levelUp) { emoji = c.newLevel === MAX_LEVEL ? "👑" : "⭐"; head = c.newLevel === MAX_LEVEL ? "Skill mastered!" : `Level ${c.newLevel} reached!`; msg = c.newLevel === MAX_LEVEL ? "Top level. It will still come back in your reviews so it sticks." : c.newLevel === 3 ? "From now on, fill-in-the-blank answers in this skill must be typed from memory." : "Do it again to reach the next level, or move on and come back later."; }
      else if (c.newLevel === MAX_LEVEL) { head = "Practice done!"; msg = "This skill is already at the top level."; }
      else { emoji = "💪"; head = "Lesson complete, but no level-up yet"; msg = `You need ${Math.round(LEVEL_UP * 100)}% right first time to level up. Redo it: the repetition is what makes it stick.`; }
    } else if (c.kind === "review") { emoji = "🔁"; head = "Review complete!"; msg = "Items you got right come back later, at longer gaps; the ones you missed come back tomorrow."; }
    else if (c.kind === "mixed") {
      emoji = "🔀"; head = "Mixed practice done!";
      msg = c.lessons > 1 ? `You switched between ${c.lessons} lessons. Mixing topics feels harder than drilling one at a time, and that's why it works: it trains you to recognize which rule applies, the way the exam asks.`
        : "So far this drew on one lesson. Mixed practice works best once you've started several: it switches between them so you learn to tell which rule applies, the way the exam asks.";
    }
    else if (c.kind === "feynman") { emoji = "🧠"; head = "You taught it back!"; msg = "Explaining in your own words is one of the strongest ways to learn. If something felt hard to explain, reread that part of the lesson. These prompts come back for review at growing gaps."; }
    else if (c.kind === "pretest") { emoji = "🎯"; head = "Pre-test done"; msg = "Now read the lesson and look for the answers to these questions. Your brain is primed to notice them, so they'll stick better."; }
    else if (c.kind === "case") {
      emoji = c.pass ? "🏆" : "📋"; head = c.pass ? "Case solved!" : "Case complete";
      msg = `You scored ${pc}% right first time (best ${c.best}%). ${c.pass ? `It comes back in ${c.nextIn} ${c.nextIn === 1 ? "day" : "days"} so the reasoning stays fresh.` : "Reread the explanations, then redo it tomorrow."}`;
    }
    else {
      emoji = c.pass ? "🏆" : "📚"; head = c.pass ? (c.testOut ? "Unit unlocked!" : "Unit test passed!") : "Not passed yet";
      msg = c.pass ? `You scored ${pc}% (best ${c.best}%).${c.testOut ? " The unit's skills are now unlocked." : ""}` : `You need ${Math.round(TEST_PASS * 100)}% to pass. Review the explanations, practise the unit's skills, then try again.`;
    }
    const nextSk = c.kind === "skill" ? (() => {
      const mod = modules().find(m => m.skills.includes(c.skill));
      if (!mod) return null;
      const i = mod.skills.indexOf(c.skill), n = mod.skills[i + 1];
      return n && unlocked(mod, n) ? n : null;
    })() : null;
    const missed = Object.entries(c.first).filter(([, ok]) => !ok).length;
    const body = `<div class="lx-done">
      <div class="lx-big">${emoji}</div>
      <h1>${esc(head)}</h1>
      <p class="muted">${esc(c.title)}</p>
      ${msg ? `<p>${esc(msg)}</p>` : ""}
      <div class="lx-tiles">
        <div class="lx-tile"><b>+${c.xp}</b><span>XP</span></div>
        <div class="lx-tile"><b>${pc}%</b><span>right first time</span></div>
        ${c.kind === "test" ? `<div class="lx-tile"><b>${Object.values(c.first).filter(Boolean).length}/${c.total}</b><span>score</span></div>`
          : `<div class="lx-tile"><b>${missed}</b><span>${missed === 1 ? "mistake" : "mistakes"} fixed</span></div>`}
        ${c.kind === "skill" ? `<div class="lx-tile"><b>${c.newLevel}/${MAX_LEVEL}</b><span>skill level</span></div>` : `<div class="lx-tile"><b>🔥 ${streak()}</b><span>day streak</span></div>`}
      </div>
      ${c.goalHit ? `<div class="lx-goal">🎯 Daily goal reached! Streak: ${streak()} ${streak() === 1 ? "day" : "days"}</div>` : ""}
      ${c.kind === "test" && !c.pass ? reviewList(c) : c.kind === "pretest" ? reviewList(c, true) : ""}
    </div>`;
    const back = c.skill ? "/" + c.skill.topic.id : c.unit ? "/" + c.unit.topic.id : c.topic ? "/" + c.topic.id : c.cs && c.cs.ex !== "ALL" ? "/" + c.cs.ex : "";
    const foot = `<div class="row lx-done-btns">
      ${c.kind === "pretest" ? `<a class="btn primary lx-go" href="#/notes/${c.topic.id}" id="lx-read">📖 Read the lesson now</a>` : ""}
      ${nextSk ? `<button class="btn primary lx-go" id="lx-nextskill">Next skill: ${esc(nextSk.title)} →</button>` : ""}
      ${c.kind === "skill" ? `<button class="btn ${nextSk ? "" : "primary"} lx-go" id="lx-again">${c.levelUp || c.newLevel === MAX_LEVEL ? "Practise again" : "Redo this lesson"}</button>` : ""}
      ${c.kind === "test" && !c.pass ? `<button class="btn primary lx-go" id="lx-retest">Try again</button>` : ""}
      ${c.kind === "feynman" ? `<a class="btn lx-go" href="#/notes/${c.topic.id}" id="lx-read">📖 Reread the lesson</a>` : ""}
      <a class="btn lx-go" href="#/learn${back}" id="lx-path">Back to the path</a>
    </div>`;
    A.$app.innerHTML = shell(body, foot);
    wireShell();
    const skill = c.skill, unit = c.unit;
    const ns = document.getElementById("lx-nextskill");
    if (ns) ns.onclick = () => startSkill(nextSk);
    const ag = document.getElementById("lx-again");
    if (ag) ag.onclick = () => startSkill(skill);
    const rt = document.getElementById("lx-retest");
    if (rt) rt.onclick = () => startTest(unit, c.testOut);
    document.getElementById("lx-path").onclick = () => { cur = null; };
    const rd = document.getElementById("lx-read");
    if (rd) rd.onclick = () => { cur = null; };
    A.setKeys(e => { if (e.key === "Enter") { e.preventDefault(); (rd && c.kind === "pretest" ? rd : ns || ag || rt || document.getElementById("lx-path")).click(); } });
  }
  // The questions of a finished session with their answers: the missed ones, or all of them.
  function reviewList(c, all) {
    const list = c.items.filter(it => all || c.first[it.id] === false);
    if (!list.length) return "";
    return `<div class="card lx-review"><b>${all ? "The questions and answers" : "Questions to review"}</b>${list.map(it => {
      const why = (it.type === "fill" ? it.raw[4] : it.raw[3]) || "";
      return `<div class="lx-rv"><p>${esc(it.raw[1])}</p><p>${c.first[it.id] ? "✓" : "✗"} <b>${esc(rightAnswer(it))}</b></p>${typeof why === "string" && why ? `<p class="muted">${esc(why)}</p>` : ""}</div>`;
    }).join("")}</div>`;
  }

  // ---------- The path ----------
  function drawPath(arg) {
    const mods = modules();
    if (!mods.length) {
      A.$app.innerHTML = `<h1>Learn</h1><div class="card empty">Learn mode isn't available for the ${esc(A.EX().name)} yet. Switch exams at the top, or use Practice and Flashcards.</div>`;
      return;
    }
    const l = st(), tr = A.S.track;
    let focus = null;
    if (arg && A.TOPIC[arg] && A.TOPIC[arg][tr]) { focus = arg; ui.mod = A.TOPIC[arg][tr]; }
    else if (arg && mods.some(m => m.el.id === arg)) ui.mod = arg;
    const mod = mods.find(m => m.el.id === ui.mod) || mods.find(m => m.el.id === (l.mod || {})[tr]) || mods[0];
    ui.mod = mod.el.id;
    if (!l.mod || typeof l.mod !== "object") l.mod = {};
    l.mod[tr] = mod.el.id;
    const all = counts(mods.flatMap(m => m.skills)), here = counts(mod.skills);
    const txp = todayXp(), sk = streak(), goal = l.goal;
    const nxt = nextSkill(mod);
    const started = mod.skills.filter(s => level(s.id) >= 1).length;
    let k = 0;

    A.$app.innerHTML = `
      <h1>Learn</h1>
      <p class="sub">Short lessons that make you recall, not just reread. Every skill teaches one idea, then drills it until you get every item right; missed items come back until you do. Items return for review just before you'd forget them.</p>
      <div class="lx-stats">
        <div class="card lx-stat"><b>🔥 ${sk}</b><span>day streak</span></div>
        <div class="card lx-stat"><b>⚡ ${txp}/${goal}</b><span>XP today</span><div class="bar"><i class="good" style="width:${Math.min(100, Math.round(100 * txp / goal))}%"></i></div></div>
        <div class="card lx-stat"><b>🧠 ${all.pct}%</b><span>in long-term memory</span></div>
        <div class="card lx-stat"><b>🔁 ${all.due}</b><span>due for review</span></div>
      </div>
      <p class="muted lx-saved">💾 Saved on this device after every answer. <span id="sync-status">${A.syncText ? A.syncText() : ""}</span></p>
      ${cur && cur.phase !== "done" ? `<div class="card mt row"><span>▶️ Lesson in progress: <b>${esc(cur.title)}</b></span><span class="spacer"></span><a class="btn primary small" href="#/learn/go">Resume</a></div>` : ""}
      ${planCard(planSteps(mods, mod))}
      <div class="row mt">
        ${nxt ? `<button class="btn primary" id="lx-continue">▶ ${level(nxt.id) ? "Practise" : "Continue"}: ${esc(nxt.title)}</button>` : ""}
        <button class="btn accent" id="lx-review" ${all.seen ? "" : "disabled"}>🔁 Review${all.due ? ` (${all.due} due)` : " weakest"}</button>
        <button class="btn" id="lx-mixall" ${all.seen ? "" : "disabled"} title="Interleaving: questions from every lesson you've started, mixed together">🔀 Mixed practice: all ${esc(A.EX().name)} exams</button>
      </div>
      <div class="lx-mods" role="tablist">${mods.map(m => { const cm = counts(m.skills); return `<button class="chip ${m === mod ? "on" : ""}" data-mod="${m.el.id}">${esc(m.el.name)} <span class="tag">${cm.pct}%</span></button>`; }).join("")}</div>
      <div class="card lx-modhead">
        <div><b>${esc(mod.el.name)}</b><br><span class="muted">${started}/${mod.skills.length} skills started · ${here.mastered}/${here.items} items in long-term memory${here.due ? ` · ${here.due} due` : ""}</span></div>
        <div class="row"><button class="btn small" id="lx-modreview" ${here.seen ? "" : "disabled"}>Review this exam</button><button class="btn small" id="lx-modmix" ${here.seen ? "" : "disabled"}>🔀 Mixed practice</button></div>
      </div>
      ${caseList(mod)}
      ${mod.units.map((u, ui_) => {
        const uc = counts(u.skills), crowns = u.skills.reduce((s, x) => s + level(x.id), 0);
        const hasQs = A.QUESTIONS.some(q => q.topic === u.topic.id);
        const ready = unitReady(u), best = l.ut[u.topic.id];
        const firstLocked = !unlocked(mod, u.skills[0]);
        return `<section class="lx-unit" id="u-${u.topic.id}">
          <div class="lx-unit-head">
            <div><small>Unit ${ui_ + 1}</small><b>${u.topic.icon} ${esc(u.topic.name)}</b><span>👑 ${crowns}/${u.skills.length * MAX_LEVEL} · ${uc.pct}% in long-term memory</span></div>
            <a class="btn small" href="#/notes/${u.topic.id}">📖 Read</a>
          </div>
          ${firstLocked && hasQs ? `<div class="lx-testout"><span>Already know this unit?</span> <button class="btn small" data-testout="${u.topic.id}">🔑 Test out</button></div>` : ""}
          <div class="lx-path">
            ${u.skills.map(s => {
              const lv = level(s.id), open = unlocked(mod, s), isCur = s === nxt && lv === 0;
              const due = counts([s]).due;
              const x = OFFSETS[k++ % OFFSETS.length];
              return `<div class="lx-node-wrap" style="--x:${x}px">
                <button class="lx-node ${open ? "" : "locked"} ${lv >= MAX_LEVEL ? "gold" : ""} ${isCur ? "cur" : ""} ${ui.open === s.id ? "open" : ""}" data-sk="${s.id}" style="--p:${lv * 20}%" aria-label="${esc(s.title)}, level ${lv} of ${MAX_LEVEL}${open ? "" : ", locked"}">
                  <span class="lx-ic">${open ? (lv >= MAX_LEVEL ? "👑" : u.topic.icon) : "🔒"}</span>
                  ${open ? `<span class="lx-badge">${lv}</span>` : ""}
                  ${due && open ? `<span class="lx-due" title="${due} due for review">${due}</span>` : ""}
                </button>
                <div class="lx-label">${esc(s.title)}<small>${open ? (lv ? `Level ${lv}/${MAX_LEVEL}` : isCur ? "Start here" : "New") : "Locked"}</small></div>
              </div>${ui.open === s.id ? panel(mod, u, s) : ""}`;
            }).join("")}
            ${index().fy[u.topic.id] ? (() => {
              const fy = index().fy[u.topic.id], x = OFFSETS[k++ % OFFSETS.length];
              const open = unitReady(u) || u.skills.some(s => level(s.id) >= 1);
              const t = dayNum(), due = fy.filter(it => l.it[it.id] && l.it[it.id][1] <= t).length;
              const done = fy.filter(it => l.it[it.id] && l.it[it.id][0] >= 1).length;
              return `<div class="lx-node-wrap" style="--x:${x}px">
                <button class="lx-node teach ${open ? "" : "locked"} ${done === fy.length ? "gold" : ""} ${ui.open === "f-" + u.topic.id ? "open" : ""}" data-sk="f-${u.topic.id}" aria-label="Teach it back">
                  <span class="lx-ic">${open ? "🧠" : "🔒"}</span>
                  ${due && open ? `<span class="lx-due" title="${due} due for review">${due}</span>` : ""}
                </button>
                <div class="lx-label">Teach it back<small>${open ? `${done}/${fy.length} explained` : "Start a skill first"}</small></div>
              </div>${ui.open === "f-" + u.topic.id ? teachPanel(u, fy, open) : ""}`;
            })() : ""}
            ${hasQs ? (() => {
              const x = OFFSETS[k++ % OFFSETS.length];
              return `<div class="lx-node-wrap" style="--x:${x}px">
                <button class="lx-node test ${ready ? "" : "locked"} ${best >= TEST_PASS * 100 ? "gold" : ""} ${ui.open === "t-" + u.topic.id ? "open" : ""}" data-sk="t-${u.topic.id}" aria-label="Unit test">
                  <span class="lx-ic">${ready ? "🏆" : "🔒"}</span>
                </button>
                <div class="lx-label">Unit test<small>${best != null ? `Best ${best}%` : ready ? "Ready" : "Finish the skills"}</small></div>
              </div>${ui.open === "t-" + u.topic.id ? testPanel(u, ready, best) : ""}`;
            })() : ""}
          </div>
        </section>`;
      }).join("")}
      <h2>Settings</h2>
      <div class="card">
        <div class="row"><b>Daily goal</b>${[10, 20, 30, 50, 80].map(g => `<button class="chip ${goal === g ? "on" : ""}" data-goal="${g}">${g} XP</button>`).join("")}</div>
        <p class="muted" style="margin:8px 0 14px;font-size:14px">A lesson is worth about 15–30 XP. 30 XP a day is about two lessons.</p>
        <label class="row" style="cursor:pointer"><input type="checkbox" id="lx-free" ${l.free[tr] ? "checked" : ""}> <span><b>Unlock every skill</b> <span class="muted">(skip the order, e.g. to study one chapter first)</span></span></label>
        <details class="mt"><summary><b>How Learn mode works</b></summary>
          <ul class="muted" style="font-size:14px">
            <li><b>Skills:</b> each lesson is split into skills. A new skill opens with a short card to read, then drills: multiple choice, true/false, fill-in-the-blank, matching, ordering, calculations and typed answers.</li>
            <li><b>Redo until right:</b> a missed item comes back at the end of the lesson, so you finish only when you've got everything right.</li>
            <li><b>Levels 1–5:</b> finishing a lesson with at least ${Math.round(LEVEL_UP * 100)}% right first time levels the skill up. From level 3, fill-in-the-blank answers must be typed from memory. Level 5 is a crown 👑.</li>
            <li><b>Long-term memory:</b> each item is scheduled for review 1, 3, 7, 16 and then 35 days after you get it right (a miss sends it back to the start). An item counts as in long-term memory once you've recalled it correctly at 4 growing gaps, which takes a couple of weeks. Do your reviews every day.</li>
            <li><b>Unit tests:</b> 10 exam-style questions from the lesson's question bank; ${Math.round(TEST_PASS * 100)}% passes. They count toward your Practice stats too.</li>
          </ul>
        </details>
        <details class="mt"><summary><b>The study methods behind it</b></summary>
          <ul class="muted" style="font-size:14px">
            <li><b>Active recall</b> (every drill): pulling an answer out of memory strengthens it far more than rereading. Every item makes you answer before you see it, and misses come back until you get them right.</li>
            <li><b>Spaced repetition</b> (🔁 Review): items return 1, 3, 7, 16 and 35 days after you get them right, just before you'd forget them. Client cases come back on the same kind of schedule.</li>
            <li><b>Interleaving</b> (🔀 Mixed practice, client cases, warm-ups): mixing lessons makes you work out which rule applies, as on the exam. Skill lessons also slip in two due items from other lessons.</li>
            <li><b>Feynman Technique</b> (🧠 Teach it back): explain a lesson's key ideas in plain words, check them against the key points, then fill the gaps and explain again.</li>
            <li><b>Pre-testing</b> (🎯 on each lesson page): answering a few questions before you read primes you to notice and remember the answers.</li>
          </ul>
        </details>
      </div>`;

    const redraw = () => { const y = window.scrollY; drawPath(); window.scrollTo(0, y); };
    const c1 = document.getElementById("lx-continue");
    if (c1) c1.onclick = () => startSkill(nxt);
    document.getElementById("lx-review").onclick = () => startReview(mods.flatMap(m => m.skills), "Review: " + A.EX().name);
    document.getElementById("lx-modreview").onclick = () => startReview(mod.skills, "Review: " + mod.el.name);
    document.getElementById("lx-mixall").onclick = () => startMixed(mods.flatMap(m => m.skills), "Mixed practice: all " + A.EX().name + " exams");
    document.getElementById("lx-modmix").onclick = () => startMixed(mod.skills, "Mixed practice: " + mod.el.name);
    A.$app.querySelectorAll("[data-teach]").forEach(b => b.onclick = () => startTeach(b.dataset.teach));
    A.$app.querySelectorAll("[data-case]").forEach(b => b.onclick = () => startCase(b.dataset.case));
    A.$app.querySelectorAll("[data-plan]").forEach(b => b.onclick = () => runPlan(b.dataset.plan, mods, mod));
    A.$app.querySelectorAll("[data-mod]").forEach(b => b.onclick = () => { ui.mod = b.dataset.mod; ui.open = null; ui.tips = null; drawPath(); });
    A.$app.querySelectorAll("[data-sk]").forEach(b => b.onclick = () => { ui.open = ui.open === b.dataset.sk ? null : b.dataset.sk; ui.tips = null; redraw(); });
    A.$app.querySelectorAll("[data-start]").forEach(b => b.onclick = () => startSkill(index().byId[b.dataset.start]));
    A.$app.querySelectorAll("[data-tips]").forEach(b => b.onclick = () => { ui.tips = ui.tips === b.dataset.tips ? null : b.dataset.tips; redraw(); });
    A.$app.querySelectorAll("[data-test]").forEach(b => b.onclick = () => startTest(mod.units.find(u => u.topic.id === b.dataset.test), false));
    A.$app.querySelectorAll("[data-testout]").forEach(b => b.onclick = () => startTest(mod.units.find(u => u.topic.id === b.dataset.testout), true));
    A.$app.querySelectorAll("[data-goal]").forEach(b => b.onclick = () => { l.goal = +b.dataset.goal; A.save(); redraw(); });
    document.getElementById("lx-free").onchange = e => { if (e.target.checked) l.free[tr] = true; else delete l.free[tr]; A.save(); redraw(); };
    if (focus) { const el = document.getElementById("u-" + focus); if (el) setTimeout(() => el.scrollIntoView({ block: "start" }), 0); }
    A.save(true);
  }
  function panel(mod, unit, s) {
    const lv = level(s.id), open = unlocked(mod, s), c = counts([s]);
    if (!open) return `<div class="card lx-panel"><b>${esc(s.title)}</b>
      <p class="muted" style="margin:6px 0 0">Locked. Finish the skill before it (level 1) to open this one, or tick <b>Unlock every skill</b> in Settings below.</p></div>`;
    return `<div class="card lx-panel">
      <b>${esc(s.title)}</b>
      <div class="muted" style="font-size:14px;margin:4px 0 10px">Level ${lv} of ${MAX_LEVEL} · ${s.items.length} drill items · ${c.mastered} in long-term memory${c.due ? ` · ${c.due} due for review` : ""}</div>
      <div class="lx-levels">${Array.from({ length: MAX_LEVEL }, (_, i) => `<i class="${i < lv ? "on" : ""}"></i>`).join("")}</div>
      <div class="row mt">
        <button class="btn primary" data-start="${s.id}">${lv === 0 ? "Start" : lv >= MAX_LEVEL ? "Practise" : `Level ${lv + 1} lesson`}</button>
        ${s.teach ? `<button class="btn" data-tips="${s.id}">${ui.tips === s.id ? "Hide tips" : "📖 Tips"}</button>` : ""}
      </div>
      ${ui.tips === s.id ? `<div class="notes lx-teach mt">${s.teach}</div>` : ""}
    </div>`;
  }
  function testPanel(u, ready, best) {
    return `<div class="card lx-panel"><b>Unit test: ${esc(u.topic.name)}</b>
      <p class="muted" style="margin:6px 0 10px;font-size:14px">${TEST_SIZE} exam-style questions from this lesson's question bank, mostly ones you haven't answered or got wrong. ${Math.round(TEST_PASS * 100)}% passes.${best != null ? ` Best so far: ${best}%.` : ""}</p>
      ${ready ? `<button class="btn primary" data-test="${u.topic.id}">Start the unit test</button>` : `<p style="margin:0">Get every skill in this unit to level 1 first, or tick <b>Unlock every skill</b> below.</p>`}
    </div>`;
  }
  function teachPanel(u, fy, open) {
    return `<div class="card lx-panel"><b>🧠 Teach it back: ${esc(u.topic.name)}</b>
      <p class="muted" style="margin:6px 0 10px;font-size:14px">The Feynman Technique. Explain ${fy.length} key ideas from this lesson in your own words, then check them against the key points. Gaps come back for a second try, and each explanation returns for review at growing gaps.</p>
      ${open ? `<button class="btn primary" data-teach="${u.topic.id}">Start explaining</button>` : `<p style="margin:0">Reach level 1 in one of this unit's skills first, or use the 🧠 button at the end of the <a href="#/notes/${u.topic.id}">lesson</a>.</p>`}
    </div>`;
  }

  // ---------- Client cases ----------
  function caseList(mod) {
    const l = st(), t = dayNum();
    const list = trackCases().filter(c => c.ex === mod.el.id || c.ex === "ALL");
    if (!list.length) return "";
    const card = c => {
      const r = l.cs[c.id], due = r && r[1] <= t;
      return `<button class="card lx-case ${due ? "due" : ""}" data-case="${c.id}">
        <b>${c.ex === "ALL" ? "🌐 " : "📋 "}${esc(c.t)}</b><span>${esc(c.who || "")}</span>
        <small>${c.items.length} questions · ${r ? `best ${r[0]}%${due ? " · <b>due for a redo</b>" : ` · back in ${r[1] - t} ${r[1] - t === 1 ? "day" : "days"}`}` : "new"}</small>
      </button>`;
    };
    return `<details class="card lx-cases-wrap" ${list.some(c => l.cs[c.id] && l.cs[c.id][1] <= t) ? "open" : ""}>
      <summary><b>📋 Client cases: ${esc(mod.el.name)}</b> <span class="muted">(${list.length})</span></summary>
      <p class="muted" style="font-size:14px;margin:8px 0 10px">Realistic client files that mix several chapters in one scenario, like the exam's case questions. 🌐 cases mix all four exams. Each case comes back for a redo at growing gaps once you pass it.</p>
      <div class="lx-cases">${list.map(card).join("")}</div>
    </details>`;
  }

  // ---------- Today's study plan ----------
  // Four steps, one per study method. A step is done once it was done today (or, for reviews, when
  // nothing is due).
  function planSteps(mods, mod) {
    const all = counts(mods.flatMap(m => m.skills)), nxt = nextSkill(mod), l = st(), t = dayNum();
    // Teach-back suggestion: a lesson of this exam you've started, with an explanation due or not done yet.
    const units = mod.units.filter(u => index().fy[u.topic.id]);
    const fyKey = u => index().fy[u.topic.id].reduce((m, it) => { const x = l.it[it.id]; return Math.min(m, !x ? 1 : x[1] <= t ? 0 : 2 + x[0]); }, 9);
    const startedUnits = units.filter(u => u.skills.some(s => level(s.id) >= 1));
    const teachU = (startedUnits.length ? startedUnits : units.slice(0, 1)).slice().sort((a, b) => fyKey(a) - fyKey(b))[0] || null;
    const dueCase = trackCases().find(c => (c.ex === mod.el.id || c.ex === "ALL") && l.cs[c.id] && l.cs[c.id][1] <= t);
    return [
      { k: "review", ic: "🔁", m: "Spaced repetition", t: all.due ? `Review ${all.due} due ${all.due === 1 ? "item" : "items"}` : "Review what's due",
        why: "Recall items just before you'd forget them.", done: planDone("review") || (all.seen > 0 && !all.due), btn: "Review", dis: !all.seen },
      { k: "learn", ic: "▶️", m: "Active recall", t: nxt ? (level(nxt.id) ? "Level up: " : "New skill: ") + nxt.title : "Learn one skill",
        why: "Answer from memory; misses come back until you get them right.", done: planDone("learn"), btn: "Start", dis: !nxt },
      { k: "mix", ic: "🔀", m: "Interleaving", t: dueCase ? "Redo client case: " + dueCase.t : "Mixed practice or a client case",
        why: "Switch between topics, the way the exam does.", done: planDone("mix"), btn: dueCase ? "Open case" : "Mix it up", dis: !dueCase && !all.seen, cs: dueCase },
      { k: "teach", ic: "🧠", m: "Feynman Technique", t: teachU ? "Teach back: " + teachU.topic.name : "Teach a lesson back",
        why: "Explain it simply; the gaps show what to restudy.", done: planDone("teach"), btn: "Explain", dis: !teachU, u: teachU },
    ];
  }
  function planCard(steps) {
    const n = steps.filter(s => s.done).length;
    return `<div class="card lx-plan">
      <div class="row"><b>📅 Today's study plan</b><span class="spacer"></span><span class="pill">${n}/${steps.length} done</span></div>
      <div class="lx-steps2">${steps.map(s => `<div class="lx-step ${s.done ? "done" : ""}">
        <span class="ic">${s.done ? "✅" : s.ic}</span>
        <div><b>${esc(s.t)}</b><small><i>${s.m}.</i> ${esc(s.why)}</small></div>
        ${s.done ? "" : `<button class="btn small" data-plan="${s.k}" ${s.dis ? "disabled" : ""}>${esc(s.btn)}</button>`}
      </div>`).join("")}</div>
    </div>`;
  }
  function runPlan(k, mods, mod) {
    const s = planSteps(mods, mod).find(x => x.k === k);
    if (!s) return;
    if (k === "review") { if (!startReview(mods.flatMap(m => m.skills), "Review: " + A.EX().name)) alert("Nothing to review yet: start a skill first."); }
    else if (k === "learn") { const nxt = nextSkill(mod); if (nxt) startSkill(nxt); }
    else if (k === "mix") { if (s.cs) startCase(s.cs.id); else if (!startMixed(mod.skills, "Mixed practice: " + mod.el.name)) alert("Start a skill in this exam first: mixed practice uses what you've already learned."); }
    else if (k === "teach" && s.u) startTeach(s.u.topic.id);
  }

  // ---------- Entry points used by the app ----------
  function view(api, arg) {
    A = api;
    if (arg === "go") {
      if (cur) { draw(); window.scrollTo(0, 0); return; }
      location.replace("#/learn"); return;
    }
    if (cur && cur.phase === "done") cur = null;
    // Direct links: #/learn/teach-<lesson>, #/learn/pre-<lesson>, #/learn/case-<id>, #/learn/mixed
    const m = /^(?:(teach|pre|case)-(.+)|(mixed))$/.exec(arg || "");
    if (m) {
      const ok = m[3] ? (() => { const mods = modules(); return mods.length && startMixed(mods.flatMap(x => x.skills), "Mixed practice: all " + A.EX().name + " exams", true); })()
        : m[1] === "teach" ? startTeach(m[2], true) : m[1] === "pre" ? startPretest(m[2], true) : startCase(m[2], true);
      if (!ok) location.replace("#/learn");
      return;
    }
    drawPath(arg);
  }
  // A card for the home page: streak, today's XP and the next skill.
  function homeCard(api) {
    A = api;
    if (!trackHasDrills()) return "";
    const mods = modules(), all = counts(mods.flatMap(m => m.skills)), l = st();
    const mod = mods.find(m => m.el.id === (l.mod || {})[A.S.track]) || mods[0];
    const nxt = nextSkill(mod);
    const steps = planSteps(mods, mod), done = steps.filter(s => s.done).length;
    return `<div class="card mt lx-home">
      <div class="row"><b>🦉 Learn mode</b><span class="spacer"></span><span class="pill">🔥 ${streak()} day streak</span><span class="pill">⚡ ${todayXp()}/${l.goal} XP today</span><span class="pill">📅 Plan ${done}/${steps.length}</span></div>
      <p style="margin:8px 0 10px">Bite-sized lessons that drill every key fact until you get it right, then bring it back for review before you forget. ${all.pct}% of ${all.items} items in long-term memory${all.due ? `; <b>${all.due} due for review</b>` : ""}.${done < steps.length ? ` Next on today's plan: <b>${esc(steps.find(s => !s.done).t)}</b>.` : " Today's plan is done. 🎉"}</p>
      <div class="row">${nxt ? `<a class="btn primary small" href="#/learn/${nxt.topic.id}">▶ ${level(nxt.id) ? "Practise" : "Continue"}: ${esc(nxt.title)}</a>` : ""}<a class="btn small" href="#/learn">Open today's plan</a></div>
    </div>`;
  }
  function hasDrills(api, topicId) { A = api; return topicId ? !!index().byTopic[topicId] : trackHasDrills(); }
  function hasTeach(api, topicId) { A = api; return !!index().fy[topicId]; }
  return { view, homeCard, hasDrills, hasTeach };
})();
