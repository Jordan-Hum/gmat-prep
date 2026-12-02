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
window.DRILLS = window.DRILLS || {};
window.LEARN = (function () {
  "use strict";
  const DAY = 86400000;
  const GAP = [0, 1, 3, 7, 16, 35];          // days until an item is due again, by Leitner box (0–5)
  const MASTERED_BOX = 4;
  const MAX_LEVEL = 5, LEVEL_UP = 0.7, TEST_PASS = 0.8, TEST_SIZE = 10, REVIEW_SIZE = 15;
  const EASY_FIRST = { tf: 0, match: 1, mc: 2, fill: 3, order: 4, num: 5, type: 6 };
  const KIND = {
    mc: "Choose the right answer", tf: "True or false?", fill: "Fill in the blank", num: "Work it out",
    match: "Match the pairs", order: "Put these in order", type: "Type the answer"
  };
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
    for (const k of ["it", "sk", "days", "ut", "free"]) if (!l[k] || typeof l[k] !== "object") l[k] = {};
    if (!l.goal) l.goal = 30;
    return l;
  }
  const level = sid => (st().sk[sid] || [0])[0];

  // ---------- Content ----------
  function index() {
    if (IDX) return IDX;
    const byId = {}, byTopic = {};
    for (const t of A.TOPICS) {
      const list = window.DRILLS[t.id];
      if (!list || !list.length) continue;
      byTopic[t.id] = list.map((sk, n) => {
        const id = t.id + "-" + A.hashId(sk.t);
        const s = { id, topic: t, n, title: sk.t, teach: sk.teach || "", items: [] };
        s.items = sk.q.map(raw => ({ id: id + "-" + A.hashId(JSON.stringify([raw[0], raw[1], raw[2]])), raw, type: raw[0], skill: s }));
        byId[id] = s;
        return s;
      });
    }
    return (IDX = { byId, byTopic });
  }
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
  function begin(o) {
    cur = Object.assign({ queue: o.items.slice(), total: o.items.length, first: {}, solved: {}, fixed: 0, phase: o.teach ? "teach" : "ask", view: null, done: false }, o);
    if (location.hash !== "#/learn/go") location.hash = "#/learn/go"; else draw();
  }
  function startSkill(skill) {
    const lv = level(skill.id);
    const size = Math.min(skill.items.length, lv === 0 ? 8 : lv < 3 ? 10 : 12);
    let items = pick(skill.items, size);
    items = lv === 0 ? items.sort((a, b) => EASY_FIRST[a.type] - EASY_FIRST[b.type]) : A.shuffle(items);
    begin({ kind: "skill", skill, title: skill.title, items, hard: lv >= 3, teach: lv === 0 && !!skill.teach });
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
    let body = `<div class="lx-kind">${KIND[it.type] || ""}${again}</div>`;
    const typedFill = it.type === "fill" && c.hard;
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
    }

    const foot = c.answered ? feedback(it) : (it.type === "match" ? `<p class="muted" style="margin:0;text-align:center">Tap a term on the left, then its match on the right.</p>`
      : `<button class="btn primary lx-go" id="lx-check" ${ready ? "" : "disabled"}>Check</button>`);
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
    return { typed: "" };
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
    if (check) check.onclick = () => submit(it);
    const cont = document.getElementById("lx-next");
    if (cont) { cont.onclick = next; cont.focus({ preventScroll: true }); }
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
      if (e.target && e.target.tagName === "INPUT") return;
      if ((it.type === "mc" || it.type === "tf") && /^[1-4]$/.test(e.key) && +e.key <= v.opts.length) { v.sel = +e.key - 1; redraw(); }
      else if (e.key === "Enter" && check && !check.disabled) { e.preventDefault(); submit(it); }
    });
  }

  function submit(it) {
    const c = cur, v = c.view, raw = it.raw;
    let ok = false;
    v.note = "";
    if (it.type === "mc" || it.type === "tf") ok = !!v.opts[v.sel].ok;
    else if (it.type === "fill") {
      if (c.hard) { const m = typedMatch(v.typed, alts(raw[2])); ok = m > 0; if (m === 1) v.note = "Close enough: check the spelling."; }
      else ok = v.bank[v.sel] === alts(raw[2])[0];
    } else if (it.type === "type") { const m = typedMatch(v.typed, raw[2]); ok = m > 0; if (m === 1) v.note = "Close enough: check the spelling."; }
    else if (it.type === "num") {
      const x = parseNum(v.typed), ans = +raw[2];
      const tol = raw[4] != null ? raw[4] : Math.max(Math.abs(ans) * 0.002, 0.005);
      ok = isFinite(x) && Math.abs(x - ans) <= tol;
    } else if (it.type === "match") ok = v.miss === 0;
    else if (it.type === "order") ok = v.seq.every((i, n) => i === n);

    c.answered = true; c.ok = ok;
    if (!(it.id in c.first)) {
      c.first[it.id] = ok;
      if (it.mcq) A.record(it.id, ok); else grade(it, ok);
    } else if (ok) c.fixed++;
    if (ok) c.solved[it.id] = true;
    A.save(true);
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
  function feedback(it) {
    const c = cur, v = c.view, raw = it.raw;
    const why = it.type === "match" ? "" : it.type === "fill" ? raw[4] : raw[3];
    const head = c.ok ? (v.note ? "✓ Correct" : ["✓ Correct!", "✓ Nice!", "✓ Exactly.", "✓ Well done!"][Math.floor(Math.random() * 4)])
      : it.type === "match" ? `Done, with ${v.miss} wrong ${v.miss === 1 ? "match" : "matches"}` : "✗ Not quite";
    const show = !c.ok && it.type !== "match" ? `<div class="lx-ans">Correct answer: <b>${esc(rightAnswer(it))}</b></div>` : "";
    const later = !c.ok && !c.noRedo ? `<div class="muted lx-later">This one comes back at the end of the lesson.</div>` : "";
    return `<div class="lx-fb ${c.ok ? "good" : "bad"}"><b class="h">${head}</b>${v.note ? `<div>${esc(v.note)} The answer is <b>${esc(rightAnswer(it))}</b>.</div>` : ""}${show}${why ? `<div class="lx-why">${esc(why)}</div>` : ""}${later}</div>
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
    A.$app.innerHTML = shell(`<div class="lx-kind">New skill · read this first</div>
      <h2 class="lx-title">${esc(c.title)}</h2>
      <div class="notes lx-teach">${c.skill.teach}</div>`,
      `<button class="btn primary lx-go" id="lx-start">Start practising →</button>`);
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
      const lv = level(c.skill.id);
      c.levelUp = c.acc >= LEVEL_UP && lv < MAX_LEVEL;
      c.newLevel = c.levelUp ? lv + 1 : lv;
      l.sk[c.skill.id] = [c.newLevel, nowMin()];
    } else if (c.kind === "test") {
      const tid = c.unit.topic.id;
      c.pass = c.acc >= TEST_PASS;
      c.best = Math.max(l.ut[tid] || 0, Math.round(c.acc * 100));
      l.ut[tid] = c.best;
      if (c.pass) { xp += 15; for (const s of c.unit.skills) if (level(s.id) < 1) l.sk[s.id] = [1, nowMin()]; }
    }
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
      ${c.kind === "test" && !c.pass ? reviewList(c) : ""}
    </div>`;
    const foot = `<div class="row lx-done-btns">
      ${nextSk ? `<button class="btn primary lx-go" id="lx-nextskill">Next skill: ${esc(nextSk.title)} →</button>` : ""}
      ${c.kind === "skill" ? `<button class="btn ${nextSk ? "" : "primary"} lx-go" id="lx-again">${c.levelUp || c.newLevel === MAX_LEVEL ? "Practise again" : "Redo this lesson"}</button>` : ""}
      ${c.kind === "test" && !c.pass ? `<button class="btn primary lx-go" id="lx-retest">Try again</button>` : ""}
      <a class="btn lx-go" href="#/learn${c.skill ? "/" + c.skill.topic.id : c.unit ? "/" + c.unit.topic.id : ""}" id="lx-path">Back to the path</a>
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
    A.setKeys(e => { if (e.key === "Enter") { e.preventDefault(); (ns || ag || rt || document.getElementById("lx-path")).click(); } });
  }
  function reviewList(c) {
    const wrong = c.items.filter(it => c.first[it.id] === false);
    if (!wrong.length) return "";
    return `<div class="card lx-review"><b>Questions to review</b>${wrong.map(it => `<div class="lx-rv"><p>${esc(it.raw[1])}</p><p>✓ <b>${esc(it.raw[2][0])}</b></p><p class="muted">${esc(it.raw[3] || "")}</p></div>`).join("")}</div>`;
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
      ${cur && cur.phase !== "done" ? `<div class="card mt row"><span>▶️ Lesson in progress: <b>${esc(cur.title)}</b></span><span class="spacer"></span><a class="btn primary small" href="#/learn/go">Resume</a></div>` : ""}
      <div class="row mt">
        ${nxt ? `<button class="btn primary" id="lx-continue">▶ ${level(nxt.id) ? "Practise" : "Continue"}: ${esc(nxt.title)}</button>` : ""}
        <button class="btn accent" id="lx-review" ${all.seen ? "" : "disabled"}>🔁 Review${all.due ? ` (${all.due} due)` : " weakest"}</button>
      </div>
      <div class="lx-mods" role="tablist">${mods.map(m => { const cm = counts(m.skills); return `<button class="chip ${m === mod ? "on" : ""}" data-mod="${m.el.id}">${esc(m.el.name)} <span class="tag">${cm.pct}%</span></button>`; }).join("")}</div>
      <div class="card lx-modhead">
        <div><b>${esc(mod.el.name)}</b><br><span class="muted">${started}/${mod.skills.length} skills started · ${here.mastered}/${here.items} items in long-term memory${here.due ? ` · ${here.due} due` : ""}</span></div>
        <button class="btn small" id="lx-modreview" ${here.seen ? "" : "disabled"}>Review this module</button>
      </div>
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
      </div>`;

    const redraw = () => { const y = window.scrollY; drawPath(); window.scrollTo(0, y); };
    const c1 = document.getElementById("lx-continue");
    if (c1) c1.onclick = () => startSkill(nxt);
    document.getElementById("lx-review").onclick = () => startReview(mods.flatMap(m => m.skills), "Review: " + A.EX().name);
    document.getElementById("lx-modreview").onclick = () => startReview(mod.skills, "Review: " + mod.el.name);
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

  // ---------- Entry points used by the app ----------
  function view(api, arg) {
    A = api;
    if (arg === "go") {
      if (cur) { draw(); window.scrollTo(0, 0); return; }
      location.replace("#/learn"); return;
    }
    if (cur && cur.phase === "done") cur = null;
    drawPath(arg);
  }
  // A card for the home page: streak, today's XP and the next skill.
  function homeCard(api) {
    A = api;
    if (!trackHasDrills()) return "";
    const mods = modules(), all = counts(mods.flatMap(m => m.skills)), l = st();
    const mod = mods.find(m => m.el.id === (l.mod || {})[A.S.track]) || mods[0];
    const nxt = nextSkill(mod);
    return `<div class="card mt lx-home">
      <div class="row"><b>🦉 Learn mode</b><span class="spacer"></span><span class="pill">🔥 ${streak()} day streak</span><span class="pill">⚡ ${todayXp()}/${l.goal} XP today</span></div>
      <p style="margin:8px 0 10px">Bite-sized lessons that drill every key fact until you get it right, then bring it back for review before you forget. ${all.pct}% of ${all.items} items in long-term memory${all.due ? `; <b>${all.due} due for review</b>` : ""}.</p>
      <div class="row">${nxt ? `<a class="btn primary small" href="#/learn/${nxt.topic.id}">▶ ${level(nxt.id) ? "Practise" : "Continue"}: ${esc(nxt.title)}</a>` : ""}<a class="btn small" href="#/learn">Open the path</a></div>
    </div>`;
  }
  function hasDrills(api, topicId) { A = api; return topicId ? !!index().byTopic[topicId] : trackHasDrills(); }
  return { view, homeCard, hasDrills };
})();
