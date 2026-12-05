'use strict';

/* ============================== Icone ============================== */
const P = {
  home: '<path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',
  chart: '<rect x="4" y="12" width="4" height="8" rx="1"/><rect x="10" y="7" width="4" height="13" rx="1"/><rect x="16" y="3" width="4" height="17" rx="1"/>',
  apple: '<path d="M12 7c-1-1.2-2.6-1.8-4.2-1.4C5.3 6.2 4 8.7 4 11.5c0 4.4 3 9 5.5 9 1.1 0 1.6-.6 2.5-.6s1.4.6 2.5.6c2.5 0 5.5-4.6 5.5-9 0-2.8-1.3-5.3-3.8-5.9C14.6 5.2 13 5.8 12 7z"/><path d="M12 7c0-2 1-3.5 3-4"/>',
  report: '<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M9 13h6M9 17h6"/>',
  dumbbell: '<path d="M14.4 14.4 9.6 9.6"/><path d="M18.657 21.485a2 2 0 1 1-2.829-2.828l-1.767 1.768a2 2 0 1 1-2.829-2.829l6.364-6.364a2 2 0 1 1 2.829 2.829l-1.768 1.767a2 2 0 1 1 2.828 2.829z"/><path d="m21.5 21.5-1.4-1.4M3.9 3.9 2.5 2.5"/><path d="M6.404 12.768a2 2 0 1 1-2.829-2.829l1.768-1.767a2 2 0 1 1-2.828-2.829l2.828-2.828a2 2 0 1 1 2.829 2.828l1.767-1.768a2 2 0 1 1 2.829 2.829z"/>',
  left: '<path d="m15 18-6-6 6-6"/>', right: '<path d="m9 18 6-6-6-6"/>',
  down: '<path d="m6 9 6 6 6-6"/>', up: '<path d="m18 15-6-6-6 6"/>',
  check: '<path d="M20 6 9 17l-5-5"/>',
  play: '<path d="M7 4.5v15a1 1 0 0 0 1.5.86l12.5-7.5a1 1 0 0 0 0-1.72L8.5 3.64A1 1 0 0 0 7 4.5z"/>',
  activity: '<path d="M22 12h-4l-3 9L9 3l-3 9H2"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  hourglass: '<path d="M6 2h12M6 22h12M7 2v4a5 5 0 0 0 10 0V2M7 22v-4a5 5 0 0 1 10 0v4"/>',
  zap: '<path d="M13 2 4 14h7l-1 8 9-12h-7z"/>',
  bars: '<path d="M6 20v-5M12 20V10M18 20V4"/>',
  pencil: '<path d="M17 3a2.8 2.8 0 0 1 4 4L7.5 20.5 2 22l1.5-5.5z"/>',
  expand: '<path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"/>',
  alert: '<path d="M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z"/><path d="M12 9v4M12 17h.01"/>',
  timer: '<circle cx="12" cy="13" r="8"/><path d="M12 9v4l2.5 2M10 2h4"/>',
  swap: '<path d="M16 3l4 4-4 4M20 7H4M8 21l-4-4 4-4M4 17h16"/>',
  upRight: '<path d="M7 17 17 7M8 7h9v9"/>',
  downRight: '<path d="M7 7l10 10M17 8v9H8"/>',
  trend: '<path d="m22 7-8.5 8.5-5-5L2 17"/><path d="M16 7h6v6"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  x: '<path d="M18 6 6 18M6 6l12 12"/>',
  link: '<path d="M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7l-1.7 1.7"/><path d="M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7l1.7-1.7"/>',
  trophy: '<path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6M18 9h1.5a2.5 2.5 0 0 0 0-5H18M4 22h16M10 14.7V17c0 .6-.5 1-1 1.2C7.8 18.8 7 20.2 7 22M14 14.7V17c0 .6.5 1 1 1.2 1.2.6 2 2 2 3.8M18 2H6v7a6 6 0 0 0 12 0z"/>',
  calendar: '<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>',
  flame: '<path d="M12 2c1 3.5 5.5 6 5.5 11.5a5.5 5.5 0 0 1-11 0c0-2.7 1.6-4.4 2.7-5.4.2 1.6 1 2.7 2.1 3.2C11.3 8 11.8 5 12 2z"/>',
  share: '<path d="M12 3v12M8 7l4-4 4 4"/><path d="M5 12v7a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-7"/>',
  pills: '<path d="m10.5 20.5 10-10a4.95 4.95 0 1 0-7-7l-10 10a4.95 4.95 0 1 0 7 7Z"/><path d="m8.5 8.5 7 7"/>',
  note: '<path d="M15 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M15 3v5h5"/>',
  stop: '<rect x="5" y="5" width="14" height="14" rx="2"/>',
  trash: '<path d="M3 6h18M8 6V4h8v2M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/>',
  sliders: '<path d="M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6"/>',
  bulb: '<path d="M9 18h6M10 22h4M12 2a7 7 0 0 0-4 12.7V17h8v-2.3A7 7 0 0 0 12 2z"/>',
  jar: '<rect x="6" y="8" width="12" height="13" rx="2.5"/><path d="M7.5 3h9v5h-9zM12 11.5v6M9 14.5h6"/>',
  ticket: '<path d="M4 7a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v2a2 2 0 0 0 0 4v2a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-2a2 2 0 0 0 0-4z"/><path d="M9 10h6M9 14h4"/>',
  drop: '<path d="M12 2.5c2.5 3.6 6 7.6 6 11.5a6 6 0 0 1-12 0c0-3.9 3.5-7.9 6-11.5z"/>',
  equal: '<path d="M5 9h14M5 15h14"/>',
  bell: '<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/>',
};
const ic = (n, cls = '') => `<svg class="i ${cls}" viewBox="0 0 24 24">${P[n] || ''}</svg>`;

/* ============================== Stato ============================== */
const LS_KEY = 'logbook.v1';
const COLORS = ['purple', 'green', 'orange', 'blue', 'pink', 'amber'];
const clone = (o) => JSON.parse(JSON.stringify(o));
const uid = () => Math.random().toString(36).slice(2, 10);

function mondayOf(d) {
  const x = new Date(d); x.setHours(0, 0, 0, 0);
  x.setDate(x.getDate() - ((x.getDay() + 6) % 7));
  return x;
}
function dateKey(d) {
  const x = new Date(d);
  return `${x.getFullYear()}-${String(x.getMonth() + 1).padStart(2, '0')}-${String(x.getDate()).padStart(2, '0')}`;
}
function seed() {
  const start = mondayOf(new Date()); start.setDate(start.getDate() - 14 * 7); // oggi = Settimana 15
  return {
    v: 1,
    program: clone(DEFAULT_PROGRAM),
    sessions: [],
    active: null,
    exNotes: {},
    exFlags: {},
    nutrition: clone(DEFAULT_NUTRITION),
    settings: { name: 'ARI', programStart: dateKey(start), target14: 8, restDefault: 120, kgStep: 2.5 },
  };
}
function load() {
  try {
    const s = JSON.parse(localStorage.getItem(LS_KEY));
    if (s && s.program) {
      const base = seed();
      return { ...base, ...s, settings: { ...base.settings, ...s.settings }, nutrition: { ...base.nutrition, ...s.nutrition } };
    }
  } catch (e) { /* ignora */ }
  return seed();
}
let S = load();
const save = () => localStorage.setItem(LS_KEY, JSON.stringify(S));

/* ============================== Utility ============================== */
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const num = (v) => { if (v === '' || v == null) return null; const n = parseFloat(String(v).replace(',', '.')); return isNaN(n) ? null : n; };
const fmt = (n) => (n == null || isNaN(n)) ? '' : String(Math.round(n * 100) / 100).replace('.', ',');
const e1rm = (kg, reps) => (kg || 0) * (1 + (reps || 0) / 30);
const pad = (n) => String(n).padStart(2, '0');
const mmss = (s) => `${pad(Math.floor(Math.max(0, s) / 60))}:${pad(Math.floor(Math.max(0, s) % 60))}`;
const DAYS = ['Dom', 'Lun', 'Mar', 'Mer', 'Gio', 'Ven', 'Sab'];
const MONTHS = ['gennaio', 'febbraio', 'marzo', 'aprile', 'maggio', 'giugno', 'luglio', 'agosto', 'settembre', 'ottobre', 'novembre', 'dicembre'];
const fmtDate = (d) => { const x = new Date(d); return `${DAYS[x.getDay()]} ${x.getDate()} ${MONTHS[x.getMonth()]}`; };
const fmtShort = (d) => { const x = new Date(d); return `${x.getDate()}/${x.getMonth() + 1}`; };

function toast(msg) {
  const t = document.getElementById('toast');
  t.textContent = msg; t.classList.add('show');
  clearTimeout(toast._t); toast._t = setTimeout(() => t.classList.remove('show'), 2200);
}

const workouts = () => S.program.workouts;
const findWorkout = (id) => workouts().find((w) => w.id === id);
function findExercise(exId) {
  for (const w of workouts()) { const e = w.exercises.find((x) => x.id === exId); if (e) return { w, e }; }
  return null;
}
const restOf = (e) => e.rest || S.settings.restDefault;
const stepOf = (e) => e.kgStep || S.settings.kgStep;
const repRange = (e) => { const m = String(e.reps).split(/[\/-]/).map(Number); return { lo: m[0] || 0, hi: m[1] || m[0] || 0 }; };
const totalSets = (w) => w.exercises.reduce((a, e) => a + (+e.sets || 0), 0);
const programWeek = () => Math.max(1, Math.floor((mondayOf(new Date()) - mondayOf(new Date(S.settings.programStart))) / (7 * 864e5)) + 1);

/* ============================== Storico / statistiche ============================== */
const doneSets = (sx) => sx.sets.filter((s) => s.done && s.reps != null && s.kg != null);
const sessionsSorted = () => [...S.sessions].sort((a, b) => b.start - a.start);

function lastPerformance(exId, beforeTs = Infinity) {
  for (const s of sessionsSorted()) {
    if (s.start >= beforeTs) continue;
    const ex = s.exercises.find((x) => x.exId === exId);
    if (ex && doneSets(ex).length) return { session: s, sets: ex.sets };
  }
  return null;
}
function bestBefore(exId, beforeTs = Infinity) {
  const b = { kg: 0, e1rm: 0, repsAt: [] };
  for (const s of S.sessions) {
    if (s.start >= beforeTs) continue;
    const ex = s.exercises.find((x) => x.exId === exId);
    if (!ex) continue;
    for (const st of doneSets(ex)) {
      b.kg = Math.max(b.kg, st.kg);
      b.e1rm = Math.max(b.e1rm, e1rm(st.kg, st.reps));
      b.repsAt.push([st.kg, st.reps]);
    }
  }
  b.any = b.repsAt.length > 0;
  return b;
}
function compareSet(cur, prev) {
  if (!cur || !prev || prev.reps == null || prev.kg == null || cur.reps == null || cur.kg == null) return null;
  const a = e1rm(cur.kg, cur.reps), b = e1rm(prev.kg, prev.reps);
  if (Math.abs(a - b) < 0.01) return 'eq';
  return a > b ? 'up' : 'dn';
}
// Classifica ogni serie: super (record e1RM), load (record di carico), reps (più reps a parità o più carico)
function classifyPRs(session) {
  const out = { super: 0, load: 0, reps: 0, list: [] };
  for (const ex of session.exercises) {
    const best = bestBefore(ex.exId, session.start);
    if (!best.any) continue;
    const runKg = { kg: best.kg, e: best.e1rm, repsAt: [...best.repsAt] };
    for (const st of doneSets(ex)) {
      const e = e1rm(st.kg, st.reps);
      const maxRepsAt = Math.max(0, ...runKg.repsAt.filter(([k]) => k >= st.kg).map(([, r]) => r));
      let t = null;
      if (e > runKg.e + 0.01) t = 'super';
      else if (st.kg > runKg.kg) t = 'load';
      else if (st.reps > maxRepsAt) t = 'reps';
      if (t) { out[t]++; out.list.push({ exId: ex.exId, set: st, type: t }); st.pr = t; }
      runKg.kg = Math.max(runKg.kg, st.kg); runKg.e = Math.max(runKg.e, e); runKg.repsAt.push([st.kg, st.reps]);
    }
  }
  return out;
}

const totalXP = () => S.sessions.reduce((a, s) => a + (s.xp || 0), 0);
function levelFor(xp) {
  let i = 0; while (i < LEVELS.length - 1 && xp >= LEVELS[i + 1].xp) i++;
  return { cur: LEVELS[i], next: LEVELS[i + 1] || null, idx: i };
}
function weekKey(ts) { return dateKey(mondayOf(ts)); }
function streakWeeks() {
  const weeks = new Set(S.sessions.map((s) => weekKey(s.start)));
  let w = mondayOf(new Date()), n = 0;
  if (!weeks.has(dateKey(w))) w.setDate(w.getDate() - 7);
  while (weeks.has(dateKey(w))) { n++; w.setDate(w.getDate() - 7); }
  return n;
}
function rhythm() {
  const since = Date.now() - 14 * 864e5;
  const n = S.sessions.filter((s) => s.start >= since).length;
  const t = S.settings.target14 || 8;
  const label = n >= t ? 'Solida' : n >= t * 0.75 ? 'Buona' : n >= t * 0.5 ? 'Discontinua' : 'Da riprendere';
  return { n, t, label };
}
function nextWorkout() {
  const last = sessionsSorted()[0];
  if (!last) return workouts()[0];
  const i = workouts().findIndex((w) => w.id === last.workoutId);
  return workouts()[(i + 1) % workouts().length] || workouts()[0];
}

/* ============================== Navigazione ============================== */
let view = { name: 'home', p: {} };
function go(name, p = {}) { view = { name, p }; render(); window.scrollTo(0, 0); }

const NAV = [
  ['home', 'home', 'Home'], ['tracking', 'chart', 'Tracking'], ['fab', 'dumbbell', ''],
  ['nutrition', 'apple', 'Nutrizione'], ['report', 'report', 'Report'],
];
function renderNav(show) {
  const nav = document.getElementById('nav');
  nav.classList.toggle('hidden', !show);
  if (!show) return;
  nav.innerHTML = NAV.map(([k, i, l]) => k === 'fab'
    ? `<button class="fab ${S.active ? 'live' : ''}" data-a="fab" aria-label="Allenamento">${ic(i)}</button>`
    : `<button class="${view.name === k || (k === 'home' && view.name === 'program') ? 'on' : ''}" data-a="nav" data-v="${k}">${ic(i)}<span>${l}</span></button>`).join('');
}

function topbar() {
  return `<div class="topbar">
    <div class="brand-ic">${ic('dumbbell')}</div>
    <div class="brand">Logbook</div><span class="beta">BETA</span>
    <div class="sp"></div>
    ${bellHtml()}
    <button class="avatar" data-a="settings">${esc((S.settings.name || 'A')[0].toUpperCase())}</button>
  </div>`;
}

function bellHtml() {
  const k = dateKey(new Date());
  const left = S.nutrition.supplements.filter((s) => !(S.nutrition.taken[k] || []).includes(s.id)).length;
  return `<button class="bell" data-a="n-supp" data-k="${k}" aria-label="Integratori da prendere">${ic('bell')}${left ? `<b>${left}</b>` : ''}</button>`;
}

function render() {
  const app = document.getElementById('app');
  const full = view.name === 'session' || view.name === 'summary';
  app.classList.toggle('no-nav', full);
  document.body.className = `v-${view.name}`;
  renderNav(!full);
  const fn = { home: vHome, program: vProgram, session: vSession, summary: vSummary, tracking: vTracking, nutrition: vNutrition, report: vReport }[view.name] || vHome;
  app.innerHTML = fn();
  renderRestBar();
}

/* ============================== Home ============================== */
function vHome() {
  const nw = S.active ? findWorkout(S.active.workoutId) : nextWorkout();
  const lv = levelFor(totalXP());
  const st = streakWeeks();
  const r = rhythm();
  const last = sessionsSorted()[0];
  const t = dayType(dateKey(new Date()));
  return `${topbar()}
  <div class="hello">Ciao, ${esc(S.settings.name)}</div>
  <div class="sub">${fmtDate(new Date())} · Settimana ${programWeek()}</div>

  <div class="card next-card mt">
    <div class="k">${S.active ? 'ALLENAMENTO IN CORSO' : 'PROSSIMO ALLENAMENTO'}</div>
    <div class="n">${esc(nw?.name || '-')}</div>
    <div class="sub">${nw ? `${nw.exercises.length} esercizi · ${totalSets(nw)} serie · ~${nw.minutes} min` : ''}</div>
    <button class="cta mt" data-a="${S.active ? 'resume' : 'start'}" data-w="${nw?.id}">${S.active ? 'Riprendi' : 'Inizia'} ${ic('right')}</button>
    <button class="cta ghost" data-a="program" data-w="${nw?.id}">Vedi il programma</button>
  </div>

  <div class="stat-row">
    <div class="stat">${ic('flame')}<div class="k">Streak</div><div class="v">${st} <small>sett.</small></div></div>
    <div class="stat">${ic('activity')}<div class="k">Ritmo 14g</div><div class="v">${r.n}<small>/${r.t}</small></div></div>
    <div class="stat">${ic('trophy')}<div class="k">Livello</div><div class="v">${lv.cur.n}</div></div>
  </div>

  <div class="section-label">Macro di oggi</div>
  <button class="card row-btn" data-a="nav" data-v="nutrition">
    <div class="grow"><div style="font-weight:700;font-size:20px">${t ? kcalOf(t) : 0} <span class="c-muted" style="font-weight:400;font-size:15px">kcal · ${t ? esc(t.name + ' · ' + t.tag) : ''}</span></div>
    <div class="sub" style="margin-top:6px"><span style="color:#ec9440">P ${t?.p ?? 0}g</span> · <span style="color:#36c86f">C ${t?.c ?? 0}g</span> · <span style="color:#45b3ea">G ${t?.f ?? 0}g</span></div></div>
    <span class="ex-chev">${ic('right')}</span>
  </button>

  <div class="section-label">Ultimo allenamento</div>
  ${last ? sessCard(last) : `<div class="card empty">${ic('dumbbell')}<div>Nessun allenamento registrato.<br>Premi il pulsante blu per iniziare.</div></div>`}`;
}

/* ============================== Programma ============================== */
function ringSvg(val, max, color) {
  const r = 30, c = 2 * Math.PI * r, f = Math.min(1, val / max);
  return `<svg viewBox="0 0 70 70"><circle cx="35" cy="35" r="${r}" fill="none" stroke="#1f2228" stroke-width="4.2"/>
    <circle cx="35" cy="35" r="${r}" fill="none" stroke="${color}" stroke-width="4.2" stroke-linecap="round" stroke-dasharray="${c * f} ${c}"/></svg>`;
}
function exCardHtml(e, i, inJs) {
  const col = COLORS[i % 6];
  return `<button class="ex-card" data-a="ex-open" data-ex="${e.id}">
    <div class="ex-idx bg-${col} c-${col}">${pad(i + 1)}</div>
    <div class="ex-body"><div class="ex-name">${esc(e.name)}</div>
      <div class="ex-meta"><span class="c-${col}">${e.sets} × ${esc(e.reps)}</span><span class="dot">·</span><span>RIR ${esc(e.rir)}</span>${inJs ? `<span class="dot">·</span><span class="tag bg-${col} c-${col}">JUMP SET</span>` : ''}</div></div>
    ${e.note ? `<span class="note-ic">${ic('note')}</span>` : ''}
    <span class="ex-chev">${ic('right')}</span>
  </button>`;
}
function groupExercises(exs) {
  const out = [];
  exs.forEach((e, i) => {
    const last = out[out.length - 1];
    if (e.js && last && last.js === e.js) last.items.push([e, i]);
    else out.push({ js: e.js || null, items: [[e, i]] });
  });
  return out;
}
function vProgram() {
  const w = findWorkout(view.p.w) || workouts()[0];
  const sets = totalSets(w);
  const list = groupExercises(w.exercises).map((g) => g.js && g.items.length > 1
    ? `<div class="js-group"><div class="lbl">JUMP SET</div>${g.items.map(([e, i]) => exCardHtml(e, i, true)).join(`<div class="js-link">${ic('link')}</div>`)}</div>`
    : g.items.map(([e, i]) => exCardHtml(e, i, !!g.js)).join('')).join('');
  return `${topbar()}
  <button class="round-btn" data-a="nav" data-v="home">${ic('left')}</button>
  <div class="tabs">${workouts().map((x) => `<button class="tab ${x.id === w.id ? 'on' : ''}" data-a="program" data-w="${x.id}">${esc(x.name)}</button>`).join('')}</div>
  <div class="week">SETTIMANA ${programWeek()}</div>
  <div class="w-title">${esc(w.name)}</div>
  <div class="rings">
    <div class="ring"><div class="rv">${ringSvg(w.exercises.length, 10, '#8b5cf6')}<span class="c-purple">${w.exercises.length}</span></div><div class="rl">ESERCIZI</div></div>
    <div class="ring"><div class="rv">${ringSvg(sets, 22, '#22a565')}<span class="c-green">${sets}</span></div><div class="rl">SERIE</div></div>
    <div class="ring"><div class="rv">${ringSvg(w.minutes, 90, '#f07a2c')}<span class="c-orange">${w.minutes}</span></div><div class="rl">MIN</div></div>
  </div>
  <div class="section-label">ESERCIZI</div>
  <div class="ex-list">${list}</div>
  <button class="cta mt" data-a="${S.active ? 'resume' : 'start'}" data-w="${w.id}">${S.active ? 'Riprendi allenamento' : `Inizia ${esc(w.name)}`}</button>
  <button class="cta ghost" data-a="ex-add" data-w="${w.id}">${ic('plus')} Aggiungi esercizio</button>
  <button class="cta ghost" data-a="w-edit" data-w="${w.id}">${ic('sliders')} Modifica scheda</button>`;
}

function sheetExercise(exId) {
  const f = findExercise(exId); if (!f) return;
  const { w, e } = f;
  const best = bestBefore(e.id);
  const hist = sessionsSorted().filter((s) => s.exercises.some((x) => x.exId === e.id && doneSets(x).length)).slice(0, 5);
  openSheet(`<h3>${esc(e.name)}</h3>
  <div class="sheet-sum">
    <div><b>${best.any ? fmt(best.kg) : '–'}</b><span>Carico max</span></div>
    <div><b>${best.any ? fmt(Math.round(best.e1rm * 10) / 10) : '–'}</b><span>1RM stimato</span></div>
    <div><b>${hist.length}</b><span>Sessioni</span></div>
  </div>
  ${hist.length ? `<div class="card" style="margin-bottom:18px">${hist.map(histRow(e.id)).join('')}</div>` : ''}
  <div class="form">
    <label>Nome<input id="f-name" value="${esc(e.name)}"></label>
    <div class="row3">
      <label>Serie<input id="f-sets" inputmode="numeric" value="${e.sets}"></label>
      <label>Reps<input id="f-reps" value="${esc(e.reps)}"></label>
      <label>RIR<input id="f-rir" value="${esc(e.rir)}"></label>
    </div>
    <div class="row3">
      <label>Recupero (s)<input id="f-rest" inputmode="numeric" value="${restOf(e)}"></label>
      <label>TUT<input id="f-tut" value="${esc(e.tut || '')}" placeholder="3-1-1-0"></label>
      <label>Incr. kg<input id="f-step" inputmode="decimal" value="${fmt(stepOf(e))}"></label>
    </div>
    <label>Jump set (stessa lettera = collegati)<input id="f-js" value="${esc(e.js || '')}" placeholder="es. A"></label>
    <label>Nota del coach<textarea id="f-note">${esc(e.note || '')}</textarea></label>
    <div class="btn-row"><button class="btn" data-a="ex-save" data-ex="${e.id}">Salva</button></div>
    <div class="btn-row">
      <button class="btn sec sm" data-a="ex-move" data-ex="${e.id}" data-d="-1">${ic('up')}</button>
      <button class="btn sec sm" data-a="ex-move" data-ex="${e.id}" data-d="1">${ic('down')}</button>
      <button class="btn sec" data-a="track-ex" data-ex="${e.id}">${ic('trend')} Progressi</button>
      <button class="btn red sm" data-a="ex-del" data-ex="${e.id}" data-w="${w.id}">${ic('trash')}</button>
    </div>
  </div>`);
}
function histRow(exId) {
  return (s) => {
    const ex = s.exercises.find((x) => x.exId === exId);
    return `<div class="hist-row"><div class="d"><span>${fmtDate(s.start)}</span><span>${esc(s.workoutName)}</span></div>
      <div class="s">${doneSets(ex).map((st) => `<span class="${st.pr ? 'pr' : ''}">${fmt(st.reps)} × ${fmt(st.kg)} kg${st.rpe ? ` @${fmt(st.rpe)}` : ''}</span>`).join('')}</div></div>`;
  };
}

/* ============================== Sessione ============================== */
function startSession(wId) {
  const w = findWorkout(wId); if (!w) return;
  S.active = {
    id: uid(), workoutId: w.id, workoutName: w.name, start: Date.now(), open: {},
    exercises: w.exercises.map((e) => ({ exId: e.id, name: e.name, sets: Array.from({ length: +e.sets || 1 }, () => ({ reps: null, kg: null, rpe: null, done: false, swap: false })) })),
  };
  save(); requestWake(); go('session');
}
function vSession() {
  const a = S.active; if (!a) { setTimeout(() => go('home')); return ''; }
  const total = a.exercises.reduce((n, x) => n + x.sets.length, 0);
  const done = a.exercises.reduce((n, x) => n + x.sets.filter((s) => s.done).length, 0);
  return `<div class="s-head">
      <button class="icon-btn" data-a="nav" data-v="home">${ic('left')}</button>
      <div class="t"><b>${esc(a.workoutName)}</b><span id="elapsed">${mmss((Date.now() - a.start) / 1000)}</span> <span>· ${done}/${total} serie</span></div>
      <button class="pill-btn" data-a="finish">Termina</button>
    </div>
    <div class="progress"><div style="width:${total ? (done / total) * 100 : 0}%"></div></div>
    ${a.exercises.map((x, i) => sxCard(x, i)).join('')}
    <button class="cta danger" data-a="discard">Annulla allenamento</button>`;
}
function sxCard(x, i) {
  const a = S.active;
  const f = findExercise(x.exId);
  const e = f ? f.e : { name: x.name, reps: '', rir: '', sets: x.sets.length };
  const prev = lastPerformance(x.exId, a.start);
  const allDone = x.sets.every((s) => s.done);
  const open = a.open[i] ?? !allDone;
  const jsTag = e.js ? `<span class="tag sx-tag bg-${COLORS[i % 6]} c-${COLORS[i % 6]}">JUMP SET ${esc(e.js)}</span>` : '';
  if (!open) {
    return `<section class="sx collapsed" id="sx-${i}">
      <div class="sx-head"><h2>${esc(e.name)}</h2><button class="icon-btn" data-a="sx-toggle" data-i="${i}">${ic('pencil')}</button></div>
      ${x.sets.map((s, j) => { const c = compareSet(s, prev?.sets[j]); return `<div class="mini-set"><span class="set-check done">${ic('check')}</span>
        <div class="v">${fmt(s.reps)} <small>×</small> ${fmt(s.kg)} <small>kg</small></div>
        ${c ? `<span class="cmp ${c}">${c === 'up' ? '↑' : c === 'dn' ? '↓' : '='}</span>` : ''}</div>`; }).join('')}
    </section>`;
  }
  return `<section class="sx" id="sx-${i}">
    <div class="sx-head"><h2>${esc(e.name)}</h2>
      <button class="sq-btn play" data-a="video" data-i="${i}" aria-label="Video">${ic('play')}</button>
      <button class="sq-btn" data-a="track-ex" data-ex="${x.exId}" aria-label="Progressi">${ic('activity')}</button></div>
    ${jsTag}
    <div class="chips">
      <span class="chip">${ic('bars', 'c-blue')}${esc(e.reps)}</span>
      <span class="chip">${ic('clock', 'c-amber')}${restOf(e)}"</span>
      ${e.tut ? `<span class="chip">${ic('hourglass', 'c-green')}${esc(e.tut)} TUT</span>` : ''}
      <span class="chip">${ic('zap', 'c-purple')}RIR ${esc(e.rir)}</span>
    </div>
    ${e.note ? `<div class="coach-note">${ic('note')}<div>${esc(e.note)}</div></div>` : ''}
    <div class="note-box">${ic('pencil')}
      <textarea rows="1" placeholder="Nota personale..." data-note="${x.exId}">${esc(S.exNotes[x.exId] || '')}</textarea>
      <button data-a="note-expand" data-ex="${x.exId}">${ic('expand')}</button>
      <button data-a="flag" data-ex="${x.exId}" class="${S.exFlags[x.exId] ? 'flag-on' : ''}">${ic('alert')}</button>
    </div>
    <div class="sets">${x.sets.map((s, j) => setHtml(i, j, s, prev?.sets[j], e, j === x.sets.findIndex((z) => !z.done))).join('')}</div>
    ${allDone ? `<button class="cta ghost" data-a="sx-toggle" data-i="${i}">Chiudi ${ic('up')}</button>` : ''}
  </section>`;
}
function setHtml(i, j, s, p, e, active) {
  const c = s.done ? compareSet(s, p) : null;
  const cmpIc = c === 'up' ? `<span class="up">${ic('upRight')}</span>` : c === 'dn' ? `<span class="dn">${ic('downRight')}</span>` : c === 'eq' ? '<span class="eq">=</span>' : '<span>—</span>';
  const rest = restTimer && restTimer.i === i && restTimer.j === j;
  const phReps = p && p.reps != null ? fmt(p.reps) : String(repRange(e).hi || '');
  const phKg = p && p.kg != null ? fmt(p.kg) : '';
  return `<div class="set ${s.done ? 'is-done' : ''}" id="set-${i}-${j}">
    <div class="set-top">
      <button class="set-check ${s.done ? 'done' : ''}" data-a="set-done" data-i="${i}" data-j="${j}">${s.done ? ic('check') : j + 1}</button>
      <div class="seg">
        <button class="${rest ? 'act' : 'tm'}" data-a="rest" data-i="${i}" data-j="${j}" aria-label="Recupero">${ic('timer')}</button>
        <button class="${s.swap ? 'act' : ''}" data-a="copy-prev" data-i="${i}" data-j="${j}" aria-label="Copia serie precedente">${ic('swap')}</button>
        ${cmpIc}
      </div>
    </div>
    <div class="fields">
      <div class="fld"><label>RIPETIZIONI</label>
        <div class="stepper ${active ? 'pending' : ''}"><input inputmode="decimal" data-i="${i}" data-j="${j}" data-f="reps" value="${fmt(s.reps)}" placeholder="${phReps}">
          <div class="arr"><button data-a="step" data-i="${i}" data-j="${j}" data-f="reps" data-d="1">${ic('up')}</button><button data-a="step" data-i="${i}" data-j="${j}" data-f="reps" data-d="-1">${ic('down')}</button></div></div></div>
      <div class="fld"><label>PESO (KG) <button class="bulb" data-a="suggest" data-i="${i}" data-j="${j}" aria-label="Suggerimento">${ic('bulb')}</button></label>
        <div class="stepper ${active ? 'pending' : ''}"><input inputmode="decimal" data-i="${i}" data-j="${j}" data-f="kg" value="${fmt(s.kg)}" placeholder="${phKg}">
          <div class="arr"><button data-a="step" data-i="${i}" data-j="${j}" data-f="kg" data-d="1">${ic('up')}</button><button data-a="step" data-i="${i}" data-j="${j}" data-f="kg" data-d="-1">${ic('down')}</button></div></div></div>
      <button class="rpe ${s.done || s.rpe ? '' : 'off'}" data-a="rpe" data-i="${i}" data-j="${j}">RPE ${s.rpe ? fmt(s.rpe) : '—'}</button>
    </div>
  </div>`;
}
function rerenderSx(i) {
  const el = document.getElementById(`sx-${i}`);
  if (el) el.outerHTML = sxCard(S.active.exercises[i], i);
  updateSessionHead();
}
function updateSessionHead() {
  const a = S.active; if (!a || view.name !== 'session') return;
  const total = a.exercises.reduce((n, x) => n + x.sets.length, 0);
  const done = a.exercises.reduce((n, x) => n + x.sets.filter((s) => s.done).length, 0);
  const bar = document.querySelector('.progress div'); if (bar) bar.style.width = `${(done / total) * 100}%`;
  const sp = document.querySelector('.s-head .t span:last-child'); if (sp) sp.textContent = `· ${done}/${total} serie`;
}
function suggestion(i, j) {
  const x = S.active.exercises[i];
  const f = findExercise(x.exId);
  const prev = lastPerformance(x.exId, S.active.start);
  const p = prev?.sets[j] || prev?.sets.filter((s) => s.done).slice(-1)[0];
  if (!p || p.kg == null) {
    const before = x.sets[j - 1];
    return before && before.kg != null ? { reps: before.reps, kg: before.kg, why: 'come la serie precedente' } : null;
  }
  const { lo, hi } = f ? repRange(f.e) : { lo: 0, hi: 0 };
  if (hi && p.reps >= hi) return { reps: lo || p.reps, kg: p.kg + (f ? stepOf(f.e) : 2.5), why: 'range completato: aumenta il carico' };
  return { reps: p.reps + 1, kg: p.kg, why: 'stesso carico, +1 rep' };
}

/* ---- timer di recupero ---- */
let restTimer = null; // { end, i, j, name, total }
let tick = null;
function startRest(i, j) {
  const x = S.active.exercises[i]; const f = findExercise(x.exId);
  const secs = f ? restOf(f.e) : S.settings.restDefault;
  restTimer = { end: Date.now() + secs * 1000, i, j, name: x.name, total: secs, beeped: false };
  renderRestBar();
}
function stopRest() { restTimer = null; renderRestBar(); }
function renderRestBar() {
  const el = document.getElementById('restbar');
  if (!restTimer || !S.active) { el.classList.add('hidden'); return; }
  const left = (restTimer.end - Date.now()) / 1000;
  el.className = `restbar ${left <= 0 ? 'over' : ''} ${view.name !== 'session' ? 'has-nav' : ''}`;
  el.innerHTML = `<div class="bar"></div><div class="tx"><b>${left <= 0 ? 'RECUPERO FINITO' : `RECUPERO ${restTimer.j + 1}ª SERIE`}</b><span>${esc(restTimer.name)}</span></div>
    <div class="tm">${mmss(Math.ceil(Math.abs(left)))}</div><button class="stop" data-a="rest-stop">${ic('stop')}</button>`;
}
function beep() {
  try {
    const ctx = beep.ctx || (beep.ctx = new (window.AudioContext || window.webkitAudioContext)());
    [0, 0.25, 0.5].forEach((t) => {
      const o = ctx.createOscillator(), g = ctx.createGain();
      o.frequency.value = 880; o.connect(g); g.connect(ctx.destination);
      g.gain.setValueAtTime(0.25, ctx.currentTime + t); g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + t + 0.2);
      o.start(ctx.currentTime + t); o.stop(ctx.currentTime + t + 0.21);
    });
  } catch (e) { /* audio non disponibile */ }
  if (navigator.vibrate) navigator.vibrate([300, 120, 300]);
}
function onTick() {
  if (S.active && view.name === 'session') {
    const el = document.getElementById('elapsed'); if (el) el.textContent = mmss((Date.now() - S.active.start) / 1000);
  }
  if (restTimer) {
    const left = (restTimer.end - Date.now()) / 1000;
    if (left <= 0 && !restTimer.beeped) { restTimer.beeped = true; beep(); }
    if (left < -60) stopRest(); else renderRestBar();
  }
}
let wakeLock = null;
async function requestWake() { try { if ('wakeLock' in navigator) wakeLock = await navigator.wakeLock.request('screen'); } catch (e) { /* ignora */ } }

/* ---- fine allenamento ---- */
function finishSession() {
  const a = S.active;
  const planned = a.exercises.reduce((n, x) => n + x.sets.length, 0);
  const sess = { ...a, end: Date.now() };
  delete sess.open;
  sess.exercises = sess.exercises.map((x) => ({ ...x, sets: x.sets.filter((s) => s.done && s.reps != null && s.kg != null) })).filter((x) => x.sets.length);
  const done = sess.exercises.reduce((n, x) => n + x.sets.length, 0);
  if (!done) { toast('Completa almeno una serie'); return; }
  const prs = classifyPRs(sess);
  // performance rispetto all'ultima volta
  let perf = 0, cnt = 0;
  for (const x of sess.exercises) {
    const prev = lastPerformance(x.exId, sess.start);
    x.sets.forEach((s, j) => { const c = compareSet(s, prev?.sets[j]); perf += c === 'up' ? 1 : c === 'eq' ? 0.75 : c === 'dn' ? 0.35 : 0.75; cnt++; });
  }
  const prN = prs.super + prs.load + prs.reps;
  sess.score = Math.min(100, Math.round(55 * (done / planned) + 35 * (cnt ? perf / cnt : 0.75) + Math.min(10, prN * 1.5)));
  sess.prs = { super: prs.super, load: prs.load, reps: prs.reps };
  sess.xp = Math.round(20 + done * 2.5 + prs.super * 5 + prs.load * 3 + prs.reps * 1.5 + (sess.score >= 80 ? 10 : 0));
  sess.planned = planned;
  const prevSame = sessionsSorted().find((s) => s.workoutId === sess.workoutId);
  const xpBefore = totalXP();
  S.sessions.push(sess);
  S.active = null;
  restTimer = null;
  save();
  if (wakeLock) { wakeLock.release().catch(() => {}); wakeLock = null; }
  go('summary', { id: sess.id, prevDur: prevSame ? prevSame.end - prevSame.start : null, xpBefore });
}

/* ============================== Riepilogo ============================== */
function vSummary() {
  const s = S.sessions.find((x) => x.id === view.p.id) || sessionsSorted()[0];
  if (!s) return vHome();
  const r = 104, c = 2 * Math.PI * r;
  const xp = totalXP(); const lv = levelFor(xp);
  const before = levelFor(view.p.xpBefore ?? xp - s.xp);
  const up = lv.idx > before.idx;
  const dur = Math.round((s.end - s.start) / 60000);
  const nth = S.sessions.filter((x) => x.workoutId === s.workoutId && x.start <= s.start).length;
  const diff = view.p.prevDur != null ? Math.round((s.end - s.start - view.p.prevDur) / 60000) : null;
  const st = streakWeeks(); const months = Math.floor(st / 4.33);
  const rh = rhythm();
  const greet = s.score >= 80 ? 'Perfetta' : s.score >= 65 ? 'Grande' : s.score >= 50 ? 'Brava' : 'Ben fatto';
  const prog = lv.next ? (xp - lv.cur.xp) / (lv.next.xp - lv.cur.xp) : 1;
  return `<div class="sum">
    <button class="sum-share" data-a="share" data-id="${s.id}">${ic('share')}</button>
    <div class="score">
      <svg class="r" viewBox="0 0 230 230"><circle cx="115" cy="115" r="${r}" fill="none" stroke="#1c2433" stroke-width="10.5"/>
      <circle cx="115" cy="115" r="${r}" fill="none" stroke="#1463ff" stroke-width="10.5" stroke-linecap="round" stroke-dasharray="${(c * s.score) / 100} ${c}"/></svg>
      <div class="in">${ic('trophy')}<b>${s.score}</b></div>
    </div>
    <div class="pr-chips">
      <span class="pr-chip ${s.prs.super ? 'super' : ''}"><b>${s.prs.super}</b> Super PR</span>
      <span class="pr-chip"><b>${s.prs.load}</b> PR Carico</span>
      <span class="pr-chip"><b>${s.prs.reps}</b> PR Reps</span>
    </div>
    <h1>${greet}, ${esc(S.settings.name)}!</h1>
    <div class="sub">Allenamento completato</div>
  </div>
  <div class="card glass mt">
    <div class="lvl"><div class="lvl-badge">${lv.cur.n}</div>
      <div><div class="k">LIVELLO</div><div class="n">${lv.cur.name}${up ? ic('upRight') : ''}</div></div>
      <div class="xp"><b>${s.xp}</b><span>XP OGGI</span></div></div>
    <div class="xpbar"><div style="width:${Math.max(3, prog * 100)}%"></div></div>
    <div class="xpl"><span>${lv.cur.name}</span><span>${lv.next ? `${xp} / ${lv.next.xp} XP verso ${lv.next.name}` : `${xp} XP · livello massimo`}</span></div>
  </div>
  <div class="stat-row">
    <div class="stat glass">${ic('clock')}<div class="k">Durata</div><div class="v">${dur} <small>min</small></div></div>
    <div class="stat glass">${ic('calendar')}<div class="k">Sessione</div><div class="v">${nth}ª <small>volta</small></div></div>
    <div class="stat glass"><span style="color:var(--green2)">${ic('trend')}</span><div class="k">Vs prec.</div><div class="v" style="color:${diff == null ? 'inherit' : diff <= 0 ? 'var(--green2)' : 'var(--amber)'}">${diff == null ? '–' : `${diff > 0 ? '+' : ''}${diff} min`}</div></div>
  </div>
  <div class="card glass mt streak">
    <div class="ic"><svg viewBox="0 0 24 24" width="34" height="34"><path d="${P.flame.match(/d="([^"]+)"/)[1]}" fill="#5cc8dc"/><path d="M12 13c.6 1.5 2.2 2.3 2.2 4.2a2.2 2.2 0 0 1-4.4 0c0-1.3.9-2 1.4-2.6.2.6.5 1 .8 1.2V13z" fill="#bff0f7"/></svg></div>
    <div><div class="k">STREAK</div><div class="v"><b>${st}</b>${st === 1 ? 'settimana consecutiva' : 'settimane consecutive'}</div></div>
    ${months >= 1 ? `<span class="badge">${months} ${months === 1 ? 'MESE' : 'MESI'}</span>` : ''}
  </div>
  <div class="card glass mt streak ritmo">
    <div class="ic">${ic('activity')}</div>
    <div><div class="k">RITMO</div><div class="v"><b>${rh.label}</b></div></div>
    <div class="r"><span>ULTIMI 14G</span><b>${rh.n}<small>/${rh.t}</small></b></div>
  </div>
  <div class="section-label">Dettaglio</div>
  <div class="card glass">${s.exercises.map((x) => `<div class="hist-row"><div class="d"><span>${esc(x.name)}</span></div>
    <div class="s">${x.sets.map((st2) => `<span class="${st2.pr ? 'pr' : ''}">${fmt(st2.reps)} × ${fmt(st2.kg)} kg${st2.pr ? ' ★' : ''}</span>`).join('')}</div></div>`).join('')}</div>
  <div class="sticky-cta"><button class="cta" data-a="nav" data-v="home">Continua ${ic('right')}</button></div>`;
}

/* ============================== Tracking ============================== */
function allExercises() {
  const out = [];
  workouts().forEach((w) => w.exercises.forEach((e) => out.push({ w, e })));
  return out;
}
function lineChart(points, series) {
  const W = 340, H = 180, pl = 34, pr = 10, pt = 12, pb = 24;
  if (points.length < 1) return '';
  const vals = points.flatMap((p) => series.map((s) => p[s.k]));
  let lo = Math.min(...vals), hi = Math.max(...vals);
  if (hi - lo < 1) { hi += 1; lo -= 1; }
  const pad2 = (hi - lo) * 0.1; lo -= pad2; hi += pad2;
  const x = (i) => pl + (points.length === 1 ? (W - pl - pr) / 2 : (i * (W - pl - pr)) / (points.length - 1));
  const y = (v) => pt + (1 - (v - lo) / (hi - lo)) * (H - pt - pb);
  const grid = [0, 0.5, 1].map((f) => { const v = lo + f * (hi - lo); return `<line x1="${pl}" x2="${W - pr}" y1="${y(v)}" y2="${y(v)}" stroke="#22262e"/><text x="${pl - 6}" y="${y(v) + 4}" text-anchor="end">${Math.round(v)}</text>`; }).join('');
  const lbl = points.map((p, i) => (points.length <= 6 || i % Math.ceil(points.length / 6) === 0 || i === points.length - 1) ? `<text x="${x(i)}" y="${H - 6}" text-anchor="middle">${fmtShort(p.t)}</text>` : '').join('');
  const lines = series.map((s) => `<polyline fill="none" stroke="${s.c}" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round" points="${points.map((p, i) => `${x(i)},${y(p[s.k])}`).join(' ')}"/>
    ${points.map((p, i) => `<circle cx="${x(i)}" cy="${y(p[s.k])}" r="3.5" fill="${s.c}"><title>${fmtShort(p.t)}: ${fmt(p[s.k])}</title></circle>`).join('')}`).join('');
  return `<svg class="chart" viewBox="0 0 ${W} ${H}" role="img">${grid}${lbl}${lines}</svg>`;
}
function vTracking() {
  const list = allExercises();
  const exId = view.p.ex || list[0]?.e.id;
  const f = findExercise(exId);
  const hist = [...S.sessions].sort((a, b) => a.start - b.start).map((s) => {
    const x = s.exercises.find((z) => z.exId === exId); if (!x) return null;
    const ds = doneSets(x); if (!ds.length) return null;
    const top = ds.reduce((m, st) => (e1rm(st.kg, st.reps) > e1rm(m.kg, m.reps) ? st : m));
    return { t: s.start, e: Math.round(e1rm(top.kg, top.reps) * 10) / 10, kg: Math.max(...ds.map((d) => d.kg)), vol: ds.reduce((v, d) => v + d.kg * d.reps, 0), s };
  }).filter(Boolean);
  const best = bestBefore(exId);
  const firstE = hist[0]?.e, lastE = hist[hist.length - 1]?.e;
  const delta = hist.length > 1 ? Math.round(((lastE - firstE) / firstE) * 1000) / 10 : null;
  // serie settimanali (ultime 8 settimane)
  const weeks = [];
  for (let k = 7; k >= 0; k--) { const m = mondayOf(new Date()); m.setDate(m.getDate() - 7 * k); weeks.push({ k: dateKey(m), t: m.getTime(), n: 0 }); }
  S.sessions.forEach((s) => { const wk = weeks.find((w) => w.k === weekKey(s.start)); if (wk) wk.n += s.exercises.reduce((a, x) => a + x.sets.length, 0); });
  const maxN = Math.max(1, ...weeks.map((w) => w.n));
  return `${topbar()}
  <div class="w-title" style="margin-top:0">Tracking</div>
  <select class="select" data-a="track-sel">${workouts().map((w) => `<optgroup label="${esc(w.name)}">${w.exercises.map((e) => `<option value="${e.id}" ${e.id === exId ? 'selected' : ''}>${esc(e.name)}</option>`).join('')}</optgroup>`).join('')}</select>
  <div class="stat-row">
    <div class="stat"><div class="k">Carico max</div><div class="v">${best.any ? fmt(best.kg) : '–'} <small>kg</small></div></div>
    <div class="stat"><div class="k">1RM stim.</div><div class="v">${best.any ? fmt(Math.round(best.e1rm * 10) / 10) : '–'}</div></div>
    <div class="stat"><div class="k">Progresso</div><div class="v" style="color:${delta == null ? 'inherit' : delta >= 0 ? 'var(--green2)' : 'var(--red)'}">${delta == null ? '–' : `${delta > 0 ? '+' : ''}${fmt(delta)}%`}</div></div>
  </div>
  <div class="card mt">
    ${hist.length ? `${lineChart(hist, [{ k: 'e', c: '#2f7bff' }, { k: 'kg', c: '#e8962b' }])}
      <div class="legend"><span><i style="background:#2f7bff"></i>1RM stimato</span><span><i style="background:#e8962b"></i>Carico max (kg)</span></div>`
    : `<div class="empty">${ic('chart')}<div>Nessun dato per ${esc(f?.e.name || 'questo esercizio')}.<br>Registra un allenamento per vedere i progressi.</div></div>`}
  </div>
  ${hist.length ? `<div class="section-label">Storico</div><div class="card">${[...hist].reverse().slice(0, 12).map((h) => histRow(exId)(h.s)).join('')}</div>` : ''}
  <div class="section-label">Serie a settimana</div>
  <div class="card"><svg class="chart" viewBox="0 0 340 140">${weeks.map((w, i) => { const bw = 30, gap = (340 - 8 * bw) / 9, xx = gap + i * (bw + gap), h = (w.n / maxN) * 88; return `<rect x="${xx}" y="${112 - h}" width="${bw}" height="${Math.max(h, 2)}" rx="6" fill="${i === 7 ? '#2f7bff' : '#2a3242'}"/>${w.n ? `<text x="${xx + bw / 2}" y="${106 - h}" text-anchor="middle">${w.n}</text>` : ''}<text x="${xx + bw / 2}" y="132" text-anchor="middle">${fmtShort(w.t)}</text>`; }).join('')}</svg></div>`;
}

/* ============================== Report ============================== */
function sessCard(s) {
  const r = 22, c = 2 * Math.PI * r;
  const dur = Math.round((s.end - s.start) / 60000);
  const n = s.exercises.reduce((a, x) => a + x.sets.length, 0);
  return `<button class="card sess-card" data-a="sess-open" data-id="${s.id}">
    <div class="mini-ring"><svg viewBox="0 0 52 52"><circle cx="26" cy="26" r="${r}" fill="none" stroke="#1c2433" stroke-width="3.5"/><circle cx="26" cy="26" r="${r}" fill="none" stroke="#1463ff" stroke-width="3.5" stroke-linecap="round" stroke-dasharray="${(c * s.score) / 100} ${c}"/></svg><b>${s.score}</b></div>
    <div class="grow" style="flex:1;min-width:0"><div class="t">${esc(s.workoutName)}</div><div class="m">${fmtDate(s.start)} · ${dur} min · ${n} serie</div>
      <div class="mini-chips">${s.prs.super ? `<span class="super">${s.prs.super} Super PR</span>` : ''}${s.prs.load ? `<span>${s.prs.load} PR Carico</span>` : ''}${s.prs.reps ? `<span>${s.prs.reps} PR Reps</span>` : ''}<span>+${s.xp} XP</span></div></div>
    <span class="ex-chev">${ic('right')}</span></button>`;
}
function vReport() {
  const list = sessionsSorted();
  const month = new Date(); month.setDate(1); month.setHours(0, 0, 0, 0);
  const inMonth = list.filter((s) => s.start >= month.getTime());
  const vol = inMonth.reduce((v, s) => v + s.exercises.reduce((a, x) => a + x.sets.reduce((b, st) => b + st.kg * st.reps, 0), 0), 0);
  let lastMonth = '';
  return `${topbar()}
  <div class="w-title" style="margin-top:0">Report</div>
  <div class="stat-row" style="margin-top:0">
    <div class="stat"><div class="k">Sessioni</div><div class="v">${inMonth.length}</div><div class="sub" style="font-size:12px">questo mese</div></div>
    <div class="stat"><div class="k">Volume</div><div class="v">${fmt(Math.round(vol / 100) / 10)} <small>t</small></div><div class="sub" style="font-size:12px">questo mese</div></div>
    <div class="stat"><div class="k">XP totali</div><div class="v">${totalXP()}</div><div class="sub" style="font-size:12px">${levelFor(totalXP()).cur.name}</div></div>
  </div>
  ${list.length ? list.map((s) => {
    const d = new Date(s.start); const m = `${MONTHS[d.getMonth()]} ${d.getFullYear()}`;
    const head = m !== lastMonth ? `<div class="section-label">${m}</div>` : ''; lastMonth = m;
    return head + `<div style="margin-bottom:12px">${sessCard(s)}</div>`;
  }).join('') : `<div class="card empty mt">${ic('report')}<div>Qui troverai tutti gli allenamenti completati.</div></div>`}`;
}
function sheetSession(id) {
  const s = S.sessions.find((x) => x.id === id); if (!s) return;
  openSheet(`<h3>${esc(s.workoutName)} · ${fmtDate(s.start)}</h3>
    <div class="sheet-sum"><div><b>${s.score}</b><span>Punteggio</span></div><div><b>${Math.round((s.end - s.start) / 60000)}'</b><span>Durata</span></div><div><b>${s.prs.super + s.prs.load + s.prs.reps}</b><span>PR</span></div></div>
    <div class="card">${s.exercises.map((x) => `<div class="hist-row"><div class="d"><span>${esc(x.name)}</span></div>
      <div class="s">${x.sets.map((st) => `<span class="${st.pr ? 'pr' : ''}">${fmt(st.reps)} × ${fmt(st.kg)} kg${st.rpe ? ` @${fmt(st.rpe)}` : ''}</span>`).join('')}</div></div>`).join('')}</div>
    <div class="btn-row mt"><button class="btn sec" data-a="summary-open" data-id="${s.id}">Riepilogo</button><button class="btn red" data-a="sess-del" data-id="${s.id}">${ic('trash')} Elimina</button></div>`);
}

/* ============================== Nutrizione ============================== */
const kcalOf = (t) => t.kcal || Math.round(t.p * 4 + t.c * 4 + t.f * 9);
function dayType(k) {
  const N = S.nutrition;
  return N.types.find((t) => t.id === N.days[k]) || N.types[0] || null;
}
function vNutrition() {
  const N = S.nutrition;
  const d = view.p.d ? new Date(view.p.d) : new Date();
  const k = dateKey(d);
  const isToday = k === dateKey(new Date());
  const t = dayType(k);
  const kc = { p: t ? t.p * 4 : 0, c: t ? t.c * 4 : 0, f: t ? t.f * 9 : 0 };
  const maxK = Math.max(1, kc.p, kc.c, kc.f);
  const bars = (v) => Array.from({ length: 15 }, (_, i) => `<i class="${i < Math.round((v / maxK) * 15) ? 'on' : ''}"></i>`).join('');
  const sections = [...new Set(N.extras.map((e) => e.section))];
  const taken = (N.taken[k] || []).length;
  return `${topbar()}
  <div class="n-top">
    <div class="date-pill">
      <button data-a="n-day" data-d="-1">${ic('left')}</button>
      <button class="mid" data-a="n-type" data-k="${k}"><b><span class="txt">${fmtDate(d)}</span>${isToday ? '<i></i>' : ''}${ic('down')}</b><span>${t ? esc(`${t.name} · ${t.tag}`) : 'Nessun piano'}</span></button>
      <button data-a="n-day" data-d="1">${ic('right')}</button>
    </div>
    <div class="act-pill"><button class="or" data-a="n-supp" data-k="${k}">${ic('ticket')}</button><button data-a="n-types">${ic('plus')}</button></div>
  </div>
  <div class="card kcal-card">
    <div class="kcal">${ic('flame')}<b>${t ? kcalOf(t) : 0}</b><span>kcal</span></div>
    <div class="macro m-p"><span class="l">Proteine</span><div class="bars">${bars(kc.p)}</div><span class="v">${t?.p ?? 0}<small>g</small></span></div>
    <div class="macro m-c"><span class="l">Carbo</span><div class="bars">${bars(kc.c)}</div><span class="v">${t?.c ?? 0}<small>g</small></span></div>
    <div class="macro m-f"><span class="l">Grassi</span><div class="bars">${bars(kc.f)}</div><span class="v">${t?.f ?? 0}<small>g</small></span></div>
    <button class="integr row-btn" data-a="n-supp" data-k="${k}">${ic('pills')}<span class="grow">${N.supplements.length} integratori oggi${N.supplements.length ? ` <span class="c-muted" style="font-weight:400">· ${taken} presi</span>` : ''}</span>${ic('right')}</button>
  </div>
  <div class="divider-label">EXTRA</div>
  <div class="card extra-card">
    <div class="extra-h"><div class="ic">${ic('jar')}</div>Extra integrazione</div>
    ${sections.map((sec) => `<div class="ex-sec">${esc(sec)}</div>
      ${N.extras.filter((e) => e.section === sec).map((e) => `<button class="ex-item" data-a="extra-open" data-id="${e.id}"><i style="background:var(--${e.color || 'blue'})"></i><span class="grow">${esc(e.name)}</span>${e.showMacros ? '<span class="vm">Vedi Macros</span>' : ''}</button>`).join('')}`).join('')}
    <button class="cta ghost" style="padding:8px" data-a="extra-open" data-id="">${ic('plus')} Aggiungi</button>
  </div>`;
}
function sheetDayType(k) {
  const N = S.nutrition; const cur = dayType(k);
  openSheet(`<h3>${fmtDate(new Date(k))}</h3>
    ${N.types.map((t) => `<button class="list-item row-btn" data-a="n-settype" data-k="${k}" data-id="${t.id}">
      <span class="chk ${cur && cur.id === t.id ? 'on' : ''}">${cur && cur.id === t.id ? ic('check') : ''}</span>
      <div class="grow">${esc(t.name)} · ${esc(t.tag)}<small>${kcalOf(t)} kcal · P ${t.p} · C ${t.c} · G ${t.f}</small></div></button>`).join('')}
    <div class="btn-row mt"><button class="btn sec" data-a="n-types">Gestisci tipi di giornata</button></div>`);
}
function sheetTypes() {
  const N = S.nutrition;
  openSheet(`<h3>Tipi di giornata</h3><div class="form" id="types-form">
    ${N.types.map((t) => `<div class="card" data-type="${t.id}" style="padding:14px">
      <div class="row"><label>Nome<input data-k="name" value="${esc(t.name)}"></label><label>Etichetta<input data-k="tag" value="${esc(t.tag)}" placeholder="ON / OFF"></label></div>
      <div class="row3" style="margin-top:10px"><label>Proteine (g)<input data-k="p" inputmode="decimal" value="${t.p}"></label><label>Carbo (g)<input data-k="c" inputmode="decimal" value="${t.c}"></label><label>Grassi (g)<input data-k="f" inputmode="decimal" value="${t.f}"></label></div>
      <label style="margin-top:10px">Kcal (vuoto = calcolate dai macro)<input data-k="kcal" inputmode="numeric" value="${t.kcal || ''}" placeholder="${Math.round(t.p * 4 + t.c * 4 + t.f * 9)}"></label>
      <button class="btn red sm" style="margin-top:10px" data-a="type-del" data-id="${t.id}">${ic('trash')} Elimina</button></div>`).join('')}
    <div class="btn-row"><button class="btn sec" data-a="type-add">${ic('plus')} Nuovo tipo</button><button class="btn" data-a="types-save">Salva</button></div></div>`);
}
function readTypesForm() {
  document.querySelectorAll('#types-form [data-type]').forEach((card) => {
    const t = S.nutrition.types.find((x) => x.id === card.dataset.type); if (!t) return;
    card.querySelectorAll('input').forEach((inp) => { const kk = inp.dataset.k; t[kk] = ['p', 'c', 'f'].includes(kk) ? (num(inp.value) || 0) : kk === 'kcal' ? (num(inp.value) || null) : inp.value; });
  });
}
function sheetSupp(k) {
  const N = S.nutrition; const tk = N.taken[k] || [];
  openSheet(`<h3>Integratori · ${fmtDate(new Date(k))}</h3>
    ${N.supplements.length ? N.supplements.map((s) => `<div class="list-item">
      <button class="chk ${tk.includes(s.id) ? 'on' : ''}" data-a="supp-take" data-k="${k}" data-id="${s.id}">${tk.includes(s.id) ? ic('check') : ''}</button>
      <div class="grow">${esc(s.name)}<small>${esc(s.dose || '')}</small></div>
      <button class="icon-btn" data-a="supp-del" data-k="${k}" data-id="${s.id}">${ic('trash')}</button></div>`).join('') : '<div class="empty">Nessun integratore. Aggiungili qui sotto.</div>'}
    <div class="form mt"><div class="row"><label>Nome<input id="supp-name" placeholder="es. Creatina"></label><label>Dose / quando<input id="supp-dose" placeholder="es. 5 g a colazione"></label></div>
    <button class="btn" data-a="supp-add" data-k="${k}">${ic('plus')} Aggiungi integratore</button></div>`);
}
function sheetExtra(id) {
  const e = S.nutrition.extras.find((x) => x.id === id) || { id: '', section: 'AL BISOGNO', name: '', color: 'blue', showMacros: false, dose: '', p: null, c: null, f: null };
  openSheet(`<h3>${e.id ? esc(e.name) : 'Nuovo extra'}</h3>
    ${e.showMacros && (e.p != null || e.c != null || e.f != null) ? `<div class="sheet-sum"><div><b style="color:#ec9440">${fmt(e.p) || 0}g</b><span>Proteine</span></div><div><b style="color:#36c86f">${fmt(e.c) || 0}g</b><span>Carbo</span></div><div><b style="color:#45b3ea">${fmt(e.f) || 0}g</b><span>Grassi</span></div></div>` : ''}
    <div class="form">
      <div class="row"><label>Nome<input id="x-name" value="${esc(e.name)}"></label><label>Sezione<input id="x-sec" value="${esc(e.section)}" placeholder="INTRA-WORKOUT"></label></div>
      <label>Dose / note<input id="x-dose" value="${esc(e.dose || '')}" placeholder="es. 30 g in 500 ml"></label>
      <div class="row3"><label>Proteine (g)<input id="x-p" inputmode="decimal" value="${fmt(e.p)}"></label><label>Carbo (g)<input id="x-c" inputmode="decimal" value="${fmt(e.c)}"></label><label>Grassi (g)<input id="x-f" inputmode="decimal" value="${fmt(e.f)}"></label></div>
      <div class="row"><label>Colore<select id="x-col">${['orange', 'blue', 'green', 'purple', 'pink', 'amber'].map((c) => `<option ${c === e.color ? 'selected' : ''}>${c}</option>`).join('')}</select></label>
      <label>Mostra "Vedi Macros"<select id="x-sm"><option value="1" ${e.showMacros ? 'selected' : ''}>Sì</option><option value="0" ${e.showMacros ? '' : 'selected'}>No</option></select></label></div>
      <div class="btn-row"><button class="btn" data-a="extra-save" data-id="${e.id}">Salva</button>${e.id ? `<button class="btn red sm" data-a="extra-del" data-id="${e.id}">${ic('trash')}</button>` : ''}</div>
    </div>`);
}

/* ============================== Impostazioni ============================== */
function sheetSettings() {
  const st = S.settings;
  openSheet(`<h3>Profilo e impostazioni</h3><div class="form">
    <label>Nome<input id="s-name" value="${esc(st.name)}"></label>
    <div class="row"><label>Inizio programma (settimana 1)<input id="s-start" type="date" value="${st.programStart}"></label><label>Obiettivo sessioni / 14 giorni<input id="s-t14" inputmode="numeric" value="${st.target14}"></label></div>
    <div class="row"><label>Recupero predefinito (s)<input id="s-rest" inputmode="numeric" value="${st.restDefault}"></label><label>Incremento kg predefinito<input id="s-step" inputmode="decimal" value="${fmt(st.kgStep)}"></label></div>
    <button class="btn" data-a="settings-save">Salva</button>
    <div class="section-label" style="margin:14px 0 4px">Backup dati</div>
    <div class="btn-row"><button class="btn sec" data-a="export">Esporta backup</button><button class="btn sec" data-a="import">Importa backup</button></div>
    <input type="file" id="import-file" accept="application/json,.json" class="hidden">
    <div class="btn-row"><button class="btn red" data-a="reset">Ripristina tutto</button></div>
    <div class="sub" style="font-size:13px">I dati sono salvati solo su questo dispositivo. Esporta un backup ogni tanto.<br>Versione app: ${APP_VERSION}</div>
  </div>`);
}
function sheetWorkoutEdit(wId) {
  const w = findWorkout(wId);
  openSheet(`<h3>Modifica scheda</h3><div class="form">
    <label>Nome scheda<input id="w-name" value="${esc(w.name)}"></label>
    <label>Durata stimata (min)<input id="w-min" inputmode="numeric" value="${w.minutes}"></label>
    <div class="btn-row"><button class="btn" data-a="w-save" data-w="${w.id}">Salva</button></div>
    <div class="btn-row"><button class="btn sec" data-a="w-new">${ic('plus')} Nuova scheda</button>${workouts().length > 1 ? `<button class="btn red sm" data-a="w-del" data-w="${w.id}">${ic('trash')}</button>` : ''}</div>
  </div>`);
}

/* ============================== Sheet ============================== */
function openSheet(html) {
  document.getElementById('sheet-root').innerHTML = `<div class="sheet-bg" data-a="sheet-close"></div><div class="sheet"><div class="grab"></div>${html}</div>`;
}
function closeSheet() { document.getElementById('sheet-root').innerHTML = ''; }
const val = (id) => document.getElementById(id)?.value ?? '';

/* ============================== Eventi ============================== */
document.addEventListener('click', (ev) => {
  const b = ev.target.closest('[data-a]'); if (!b) return;
  const d = b.dataset; const a = d.a;
  const i = d.i != null ? +d.i : null, j = d.j != null ? +d.j : null;
  const A = S.active;
  switch (a) {
    case 'nav': if (d.v === 'nutrition') view.p = {}; go(d.v); break;
    case 'fab': if (S.active) go('session'); else go('program', { w: nextWorkout()?.id }); break;
    case 'program': go('program', { w: d.w }); break;
    case 'start': startSession(d.w); break;
    case 'resume': go('session'); break;
    case 'settings': sheetSettings(); break;
    case 'sheet-close': closeSheet(); break;

    case 'ex-open': sheetExercise(d.ex); break;
    case 'ex-save': {
      const { e } = findExercise(d.ex);
      e.name = val('f-name').trim() || e.name; e.sets = Math.max(1, parseInt(val('f-sets'), 10) || 1);
      e.reps = val('f-reps').trim(); e.rir = val('f-rir').trim();
      e.rest = parseInt(val('f-rest'), 10) || S.settings.restDefault; e.tut = val('f-tut').trim();
      e.kgStep = num(val('f-step')) || S.settings.kgStep; e.js = val('f-js').trim().toUpperCase() || undefined;
      e.note = val('f-note').trim();
      save(); closeSheet(); render(); toast('Esercizio salvato'); break;
    }
    case 'ex-move': {
      const { w } = findExercise(d.ex); const idx = w.exercises.findIndex((x) => x.id === d.ex); const to = idx + +d.d;
      if (to < 0 || to >= w.exercises.length) break;
      const [it] = w.exercises.splice(idx, 1); w.exercises.splice(to, 0, it); save(); render(); break;
    }
    case 'ex-del': {
      if (!confirm('Eliminare questo esercizio dalla scheda? Lo storico resta salvato.')) break;
      const w = findWorkout(d.w); w.exercises = w.exercises.filter((x) => x.id !== d.ex); save(); closeSheet(); render(); break;
    }
    case 'ex-add': {
      const w = findWorkout(d.w); const e = { id: `${w.id}-${uid()}`, name: 'Nuovo esercizio', sets: 2, reps: '8/10', rir: '1-0' };
      w.exercises.push(e); save(); render(); sheetExercise(e.id); break;
    }
    case 'w-edit': sheetWorkoutEdit(d.w); break;
    case 'w-save': { const w = findWorkout(d.w); w.name = val('w-name').trim() || w.name; w.minutes = parseInt(val('w-min'), 10) || w.minutes; save(); closeSheet(); render(); break; }
    case 'w-new': { const w = { id: uid(), name: 'Nuova scheda', minutes: 60, exercises: [] }; workouts().push(w); save(); closeSheet(); go('program', { w: w.id }); break; }
    case 'w-del': { if (!confirm('Eliminare questa scheda?')) break; S.program.workouts = workouts().filter((x) => x.id !== d.w); save(); closeSheet(); go('program'); break; }
    case 'track-ex': closeSheet(); if (view.name === 'session') { sheetExercise(d.ex); } else go('tracking', { ex: d.ex }); break;

    // sessione
    case 'set-done': {
      const s = A.exercises[i].sets[j];
      if (!s.done) {
        const inpR = document.querySelector(`input[data-i="${i}"][data-j="${j}"][data-f="reps"]`);
        const inpK = document.querySelector(`input[data-i="${i}"][data-j="${j}"][data-f="kg"]`);
        if (s.reps == null) s.reps = num(inpR?.placeholder);
        if (s.kg == null) s.kg = num(inpK?.placeholder);
        if (s.reps == null || s.kg == null) { toast('Inserisci ripetizioni e peso'); break; }
        s.done = true;
        const ex = A.exercises[i];
        if (j < ex.sets.length - 1 || i < A.exercises.length - 1) startRest(i, j);
        if (ex.sets.every((x) => x.done)) delete A.open[i];
      } else { s.done = false; }
      save(); rerenderSx(i); break;
    }
    case 'step': {
      const s = A.exercises[i].sets[j]; const f = findExercise(A.exercises[i].exId);
      const inp = document.querySelector(`input[data-i="${i}"][data-j="${j}"][data-f="${d.f}"]`);
      const base = s[d.f] ?? num(inp?.placeholder) ?? 0;
      const st = d.f === 'kg' ? (f ? stepOf(f.e) : 2.5) : 1;
      s[d.f] = Math.max(0, Math.round((base + st * +d.d) * 100) / 100);
      save(); if (inp) inp.value = fmt(s[d.f]); break;
    }
    case 'suggest': {
      const sg = suggestion(i, j); if (!sg) { toast('Nessuno storico: inserisci i valori'); break; }
      const s = A.exercises[i].sets[j]; s.reps = sg.reps; s.kg = sg.kg; save(); rerenderSx(i);
      toast(`💡 ${fmt(sg.reps)} × ${fmt(sg.kg)} kg · ${sg.why}`); break;
    }
    case 'copy-prev': {
      const src = A.exercises[i].sets[j - 1]; if (!src) { toast('È la prima serie'); break; }
      const s = A.exercises[i].sets[j]; s.reps = src.reps; s.kg = src.kg; save(); rerenderSx(i); break;
    }
    case 'rest': if (restTimer && restTimer.i === i && restTimer.j === j) stopRest(); else startRest(i, j); rerenderSx(i); break;
    case 'rest-stop': { const ri = restTimer?.i; stopRest(); if (ri != null && view.name === 'session') rerenderSx(ri); break; }
    case 'rpe': {
      const s = A.exercises[i].sets[j];
      openSheet(`<h3>RPE serie ${j + 1}</h3><div class="rpe-grid">${[6, 6.5, 7, 7.5, 8, 8.5, 9, 9.5, 10].map((v) => `<button class="${s.rpe === v ? 'on' : ''}" data-a="rpe-set" data-i="${i}" data-j="${j}" data-v="${v}">${fmt(v)}</button>`).join('')}</div>
        <div class="btn-row mt"><button class="btn sec" data-a="rpe-set" data-i="${i}" data-j="${j}" data-v="">Nessuno</button></div>`);
      break;
    }
    case 'rpe-set': A.exercises[i].sets[j].rpe = num(d.v); save(); closeSheet(); rerenderSx(i); break;
    case 'sx-toggle': { const x = A.exercises[i]; const open = A.open[i] ?? !x.sets.every((s) => s.done); A.open[i] = !open; save(); rerenderSx(i); break; }
    case 'video': window.open(`https://www.youtube.com/results?search_query=${encodeURIComponent(A.exercises[i].name)}`, '_blank'); break;
    case 'flag': S.exFlags[d.ex] = !S.exFlags[d.ex]; save(); b.classList.toggle('flag-on', S.exFlags[d.ex]); toast(S.exFlags[d.ex] ? 'Segnalato fastidio/dolore' : 'Segnalazione rimossa'); break;
    case 'note-expand': openSheet(`<h3>Nota personale</h3><div class="form"><textarea id="note-big" style="min-height:200px">${esc(S.exNotes[d.ex] || '')}</textarea><button class="btn" data-a="note-save" data-ex="${d.ex}">Salva</button></div>`); break;
    case 'note-save': S.exNotes[d.ex] = val('note-big'); save(); closeSheet(); render(); break;
    case 'finish': {
      const left = A.exercises.reduce((n, x) => n + x.sets.filter((s) => !s.done).length, 0);
      if (left && !confirm(`Mancano ${left} serie. Terminare comunque?`)) break;
      finishSession(); break;
    }
    case 'discard': if (confirm('Annullare l\'allenamento? Le serie inserite andranno perse.')) { S.active = null; restTimer = null; save(); go('home'); } break;
    case 'share': {
      const s = S.sessions.find((x) => x.id === d.id);
      const txt = `${s.workoutName} – ${fmtDate(s.start)}\nPunteggio ${s.score} · ${Math.round((s.end - s.start) / 60000)} min\n${s.prs.super} Super PR · ${s.prs.load} PR Carico · ${s.prs.reps} PR Reps\n\n` +
        s.exercises.map((x) => `${x.name}: ${x.sets.map((st) => `${fmt(st.reps)}×${fmt(st.kg)}`).join(', ')}`).join('\n');
      if (navigator.share) navigator.share({ text: txt }).catch(() => {}); else { navigator.clipboard?.writeText(txt); toast('Copiato negli appunti'); }
      break;
    }

    // report
    case 'sess-open': sheetSession(d.id); break;
    case 'summary-open': closeSheet(); go('summary', { id: d.id }); break;
    case 'sess-del': if (confirm('Eliminare questo allenamento dallo storico?')) { S.sessions = S.sessions.filter((x) => x.id !== d.id); save(); closeSheet(); render(); } break;

    // nutrizione
    case 'n-day': { const dd = view.p.d ? new Date(view.p.d) : new Date(); dd.setDate(dd.getDate() + +d.d); view.p.d = dd.getTime(); render(); break; }
    case 'n-type': sheetDayType(d.k); break;
    case 'n-settype': S.nutrition.days[d.k] = d.id; save(); closeSheet(); render(); break;
    case 'n-types': sheetTypes(); break;
    case 'type-add': readTypesForm(); S.nutrition.types.push({ id: uid(), name: 'Giorno B', tag: 'OFF', p: 120, c: 150, f: 55 }); save(); sheetTypes(); break;
    case 'type-del': if (S.nutrition.types.length > 1 && confirm('Eliminare questo tipo di giornata?')) { readTypesForm(); S.nutrition.types = S.nutrition.types.filter((t) => t.id !== d.id); save(); sheetTypes(); render(); } break;
    case 'types-save': readTypesForm(); save(); closeSheet(); render(); toast('Macro salvati'); break;
    case 'n-supp': sheetSupp(d.k); break;
    case 'supp-add': { const n = val('supp-name').trim(); if (!n) break; S.nutrition.supplements.push({ id: uid(), name: n, dose: val('supp-dose').trim() }); save(); sheetSupp(d.k); render(); break; }
    case 'supp-del': S.nutrition.supplements = S.nutrition.supplements.filter((s) => s.id !== d.id); save(); sheetSupp(d.k); render(); break;
    case 'supp-take': { const tk = S.nutrition.taken[d.k] || (S.nutrition.taken[d.k] = []); const ix = tk.indexOf(d.id); if (ix >= 0) tk.splice(ix, 1); else tk.push(d.id); save(); sheetSupp(d.k); render(); break; }
    case 'extra-open': sheetExtra(d.id); break;
    case 'extra-save': {
      const N = S.nutrition; let e = N.extras.find((x) => x.id === d.id);
      if (!e) { e = { id: uid() }; N.extras.push(e); }
      Object.assign(e, { name: val('x-name').trim() || 'Extra', section: (val('x-sec').trim() || 'AL BISOGNO').toUpperCase(), dose: val('x-dose').trim(), p: num(val('x-p')), c: num(val('x-c')), f: num(val('x-f')), color: val('x-col'), showMacros: val('x-sm') === '1' });
      save(); closeSheet(); render(); break;
    }
    case 'extra-del': S.nutrition.extras = S.nutrition.extras.filter((x) => x.id !== d.id); save(); closeSheet(); render(); break;

    // impostazioni
    case 'settings-save': Object.assign(S.settings, { name: val('s-name').trim() || 'ARI', programStart: val('s-start') || S.settings.programStart, target14: parseInt(val('s-t14'), 10) || 8, restDefault: parseInt(val('s-rest'), 10) || 120, kgStep: num(val('s-step')) || 2.5 }); save(); closeSheet(); render(); break;
    case 'export': {
      const blob = new Blob([JSON.stringify(S, null, 2)], { type: 'application/json' });
      const u = URL.createObjectURL(blob); const l = document.createElement('a'); l.href = u; l.download = `logbook-backup-${dateKey(new Date())}.json`; l.click(); URL.revokeObjectURL(u); break;
    }
    case 'import': document.getElementById('import-file').click(); break;
    case 'reset': if (confirm('Cancellare TUTTI i dati e ripartire dal programma iniziale?')) { localStorage.removeItem(LS_KEY); S = seed(); closeSheet(); go('home'); } break;
    default: break;
  }
});

document.addEventListener('input', (ev) => {
  const t = ev.target;
  if (t.dataset.f && S.active) {
    const s = S.active.exercises[+t.dataset.i].sets[+t.dataset.j];
    s[t.dataset.f] = num(t.value); save();
  } else if (t.dataset.note) { S.exNotes[t.dataset.note] = t.value; save(); }
});
document.addEventListener('change', (ev) => {
  const t = ev.target;
  if (t.dataset.a === 'track-sel') go('tracking', { ex: t.value });
  if (t.id === 'import-file' && t.files[0]) {
    const r = new FileReader();
    r.onload = () => {
      try { const data = JSON.parse(r.result); if (!data.program) throw new Error(); localStorage.setItem(LS_KEY, JSON.stringify(data)); S = load(); closeSheet(); go('home'); toast('Backup importato'); }
      catch (e) { toast('File non valido'); }
    };
    r.readAsText(t.files[0]);
  }
});
document.addEventListener('visibilitychange', () => { if (!document.hidden && S.active) { requestWake(); onTick(); } });

/* ============================== Avvio ============================== */
if (S.active) view = { name: 'session', p: {} };
render();
tick = setInterval(onTick, 500);
const APP_VERSION = '3';
if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
  navigator.serviceWorker.register('sw.js', { updateViaCache: 'none' }).then((r) => r.update()).catch(() => {});
  // quando arriva una nuova versione, ricarica una volta da solo
  let reloaded = false;
  navigator.serviceWorker.addEventListener('controllerchange', () => { if (!reloaded && !S.active) { reloaded = true; location.reload(); } });
}
