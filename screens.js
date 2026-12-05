'use strict';
/* Schermate Home, Tracking (Oggi), Allenamento e Integrazione.
   Caricato prima di app.js: usa le sue funzioni solo quando vengono chiamate. */

/* ============================== Icone aggiuntive ============================== */
function extendIcons() {
  Object.assign(P, {
    mic: '<rect x="9" y="2" width="6" height="12" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v4M8 22h8"/>',
    steps: '<path d="M8 3.5c1.7 0 2.8 1.8 2.6 4.2-.2 2-1.1 3.8-2.6 3.8S5.6 10 5.4 8c-.2-2.6.9-4.5 2.6-4.5z"/><path d="M5.8 14h4.6l-.4 2.2a2 2 0 0 1-3.8 0z"/><path d="M16 7c1.7 0 2.8 1.8 2.6 4.2-.2 2-1.1 3.8-2.6 3.8s-2.4-1.5-2.6-3.5C13.2 8.9 14.3 7 16 7z"/><path d="M13.8 17.5h4.6l-.4 2.2a2 2 0 0 1-3.8 0z"/>',
    scale: '<rect x="3" y="3" width="18" height="18" rx="4"/><path d="M8.5 9.5a5 5 0 0 1 7 0M12 9.5 13.2 8"/>',
    checkCircle: '<circle cx="12" cy="12" r="9"/><path d="m8.5 12 2.5 2.5 4.5-5"/>',
    target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5.5"/><circle cx="12" cy="12" r="2"/>',
    history: '<path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5M12 7v5l3 2"/>',
    run: '<circle cx="14" cy="4" r="2"/><path d="m6 21 3.5-5.5L13 17v5M8 9l3-2.5 3.5 2 2.5 3.5H20M11 6.5 9.5 13l4 2.5"/>',
    heart: '<path d="M19.5 13.6 12 21l-7.5-7.4A5 5 0 0 1 12 6.5a5 5 0 0 1 7.5 7.1z"/><path d="M3.5 12h4l2-3 3 5 2-2h6"/>',
    moon: '<path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z"/>',
    sparkles: '<path d="M10 3 11.6 8.4 17 10l-5.4 1.6L10 17l-1.6-5.4L3 10l5.4-1.6z"/><path d="M18 15l.8 2.2L21 18l-2.2.8L18 21l-.8-2.2L15 18l2.2-.8z"/>',
    leaf: '<path d="M5 19c0-8 5-14 15-15-1 10-7 15-15 15z"/><path d="M5 19 12 12"/>',
    brain: '<circle cx="12" cy="12" r="9"/><path d="M12 3v18M3 12h18M5.6 5.6c3 2.2 3 10.6 0 12.8M18.4 5.6c-3 2.2-3 10.6 0 12.8"/>',
    pulse: '<circle cx="12" cy="12" r="9"/><path d="M6 12h3l1.5-3 3 6 1.5-3h3"/>',
    upload: '<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M12 17v-6M9.5 13.5 12 11l2.5 2.5"/>',
    dots: '<circle cx="5" cy="12" r="1.3" fill="currentColor"/><circle cx="12" cy="12" r="1.3" fill="currentColor"/><circle cx="19" cy="12" r="1.3" fill="currentColor"/>',
    shuffle: '<path d="M17 3l4 4-4 4M21 7H8M7 21l-4-4 4-4M3 17h13"/>',
    updown: '<path d="m8 9 4-4 4 4M8 15l4 4 4-4"/>',
    pillbox: '<rect x="3" y="6" width="18" height="13" rx="3"/><path d="M3 11h18M8 6V4h8v2"/>',
  });
}

/* ============================== Migrazione dati ============================== */
const DEFAULT_SUPPS = [
  { name: 'B-dyn', dose: '1 cpr', group: 'PASTO 1' },
  { name: 'Creatina mon.', dose: '3 g', group: 'PASTO 1' },
  { name: 'Omega 3 (IFOS)*', dose: '1 softgel', group: 'PASTO 1' },
  { name: 'Curcumina', dose: '1 cpr', group: 'PASTO 1' },
  { name: 'D3+K2', dose: '4.000 IU', group: 'PASTO 2' },
  { name: 'Omega 3 (IFOS)*', dose: '1 softgel', group: 'PASTO 4' },
  { name: 'Curcumina', dose: '1 cpr', group: 'PASTO 4' },
];
function weekStartFor(week) {
  const m = new Date(); m.setHours(0, 0, 0, 0); m.setDate(m.getDate() - ((m.getDay() + 6) % 7) - (week - 1) * 7);
  return `${m.getFullYear()}-${String(m.getMonth() + 1).padStart(2, '0')}-${String(m.getDate()).padStart(2, '0')}`;
}
function migrate(s) {
  extendIcons();
  if ((s.migr || 0) < 4) {
    const st = s.settings;
    if (!st.name || st.name === 'ARI') st.name = 'Ari';
    st.programStart = weekStartFor(21);
    st.xpBase ??= 2219; st.weekTarget ??= 4; st.monthTarget ??= 18; st.stepGoal ??= 8000;
    const N = s.nutrition;
    N.onoff ??= {}; s.logs ??= {};
    if (!N.supplements || !N.supplements.length) N.supplements = DEFAULT_SUPPS.map((x, i) => ({ id: `sup${i}`, when: 'all', ...x }));
    N.supplements.forEach((x) => { x.group ??= 'PASTO 1'; x.when ??= 'all'; });
    N.types.forEach((t) => { delete t.tag; if (t.id === 'A-ON') { t.c = 198.2; } });
    N.extras.forEach((e) => { e.when ??= e.section === 'INTRA-WORKOUT' ? 'ON' : 'all'; });
    s.migr = 4;
  }
  s.logs ??= {};
  return s;
}

/* ============================== Helper ============================== */
const DAYS_FULL = ['Domenica', 'Lunedì', 'Martedì', 'Mercoledì', 'Giovedì', 'Venerdì', 'Sabato'];
const cap = (x) => x.charAt(0).toUpperCase() + x.slice(1);
const fmt1 = (n) => (n == null ? '–' : Number(n).toFixed(1).replace('.', ','));
const fmtInt = (n) => Math.round(n).toLocaleString('it-IT');
const todayKey = () => dateKey(new Date());
const addDays = (k, n) => { const d = new Date(k + 'T12:00:00'); d.setDate(d.getDate() + n); return dateKey(d); };
const keyDate = (k) => new Date(k + 'T12:00:00');
function greeting() {
  const h = new Date().getHours();
  if (h >= 5 && h < 12) return { t: 'Buongiorno', s: 'Pronta per la giornata?', e: '🌤️' };
  if (h >= 12 && h < 15) return { t: 'Buon pomeriggio', s: 'Ti alleni in pausa pranzo?', e: '🌤️' };
  if (h >= 15 && h < 18) return { t: 'Buon pomeriggio', s: 'Sessione pomeridiana in arrivo?', e: '⛅' };
  if (h >= 18 && h < 23) return { t: 'Buonasera', s: 'Allenamento serale o recupero?', e: '🌙' };
  return { t: 'Buonanotte', s: 'Il recupero è parte del lavoro.', e: '🌙' };
}
const sessionsOn = (k) => S.sessions.filter((s) => dateKey(s.start) === k);

/* ---- tracking giornaliero ---- */
const LOG_FIELDS = ['weight', 'steps', 'sleepH', 'sleepQ', 'hunger', 'digestion', 'stress', 'focus', 'energy', 'libido', 'joints'];
const getLog = (k) => S.logs[k] || {};
const logEdit = (k) => S.logs[k] || (S.logs[k] = {});
const filled = (k) => LOG_FIELDS.filter((f) => getLog(k)[f] != null).length;
const compiled = (k) => filled(k) >= 2;
const compPct = (k) => Math.round((filled(k) / LOG_FIELDS.length) * 100);
function trackStreak() {
  let k = todayKey(); if (!compiled(k)) k = addDays(k, -1);
  let n = 0; while (compiled(k)) { n++; k = addDays(k, -1); }
  return n;
}
function lastCompiled() { return Object.keys(S.logs).filter(compiled).sort().pop() || null; }
function lastWeight() {
  const k = Object.keys(S.logs).filter((x) => S.logs[x].weight != null).sort().pop();
  return k ? { k, v: S.logs[k].weight } : null;
}
function avgSteps(days = 7) {
  const v = []; for (let i = 0; i < days; i++) { const l = getLog(addDays(todayKey(), -i)); if (l.steps != null) v.push(l.steps); }
  return v.length ? v.reduce((a, b) => a + b, 0) / v.length : null;
}
const QUAL = ['', 'Pessima', 'Scarsa', 'Media', 'Buona', 'Ottima'];

/* ---- nutrizione: ON/OFF e integratori del giorno ---- */
function onoff(k) {
  const N = S.nutrition;
  if (N.onoff[k]) return N.onoff[k];
  return sessionsOn(k).length || (k === todayKey() && S.active) ? 'ON' : 'OFF';
}
const fitsDay = (x, k) => !x.when || x.when === 'all' || x.when === onoff(k);
const suppsFor = (k) => S.nutrition.supplements.filter((x) => fitsDay(x, k));
const extrasFor = (k) => S.nutrition.extras.filter((x) => fitsDay(x, k));
const integrCount = (k) => new Set([...suppsFor(k), ...extrasFor(k)].map((x) => x.name.trim().toLowerCase())).size;
const takenOn = (k) => S.nutrition.taken[k] || [];

/* ---- aderenza ---- */
function adherence() {
  const st = S.settings;
  const since = Date.now() - 14 * 864e5;
  const nTr = S.sessions.filter((s) => s.start >= since).length;
  const tr = Math.min(1, nTr / (st.target14 || 8));
  let nTk = 0, nSp = 0;
  for (let i = 0; i < 7; i++) {
    const k = addDays(todayKey(), -i);
    if (compiled(k)) nTk++;
    const sp = suppsFor(k); if (!sp.length || takenOn(k).filter((id) => sp.some((x) => x.id === id)).length >= sp.length / 2) nSp++;
  }
  const tk = nTk / 7, sp = nSp / 7;
  const a = avgSteps(); const stp = a == null ? 0 : Math.min(1, a / (st.stepGoal || 8000));
  const score = Math.round(100 * (0.4 * tr + 0.3 * tk + 0.15 * sp + 0.15 * stp));
  const tips = [];
  if (tr < 0.8) tips.push(`Allenamenti: ${nTr} su ${st.target14 || 8} nelle ultime 2 settimane`);
  if (tk < 0.8) tips.push(`Compila il tracking ogni giorno (${nTk}/7 questa settimana)`);
  if (sp < 0.8) tips.push('Segna gli integratori presi nella sezione Nutrizione');
  if (stp < 0.8) tips.push(`Registra i passi: obiettivo ${fmtInt(st.stepGoal || 8000)} al giorno`);
  const msg = score >= 80 ? ['Sei in carreggiata.', '#4ccf78'] : score >= 60 ? ['Buon ritmo, continua.', '#5d9bff'] : score >= 40 ? ['Puoi fare di più.', '#e2962e'] : ['Ritrova la bussola.', '#ec5c73'];
  return { score, tips, msg };
}

/* ---- componenti ---- */
function miniRing(frac, color, size = 34, w = 3.5) {
  const r = (size - w) / 2, c = 2 * Math.PI * r;
  return `<svg width="${size}" height="${size}" viewBox="0 0 ${size} ${size}" style="transform:rotate(-90deg)"><circle cx="${size / 2}" cy="${size / 2}" r="${r}" fill="none" stroke="rgba(255,255,255,.08)" stroke-width="${w}"/><circle cx="${size / 2}" cy="${size / 2}" r="${r}" fill="none" stroke="${color}" stroke-width="${w}" stroke-linecap="round" stroke-dasharray="${c * Math.max(0.02, Math.min(1, frac))} ${c}"/></svg>`;
}
function segm(k, field, values, opts = {}) {
  const cur = getLog(k)[field];
  return `<div class="segm ${opts.cls || ''}">${values.map((v) => `<button class="${cur === v ? 'on' : ''} ${opts.half && v % 1 ? 'half' : ''}" data-a="log-set" data-k="${k}" data-f="${field}" data-v="${v}">${fmt(v)}</button>`).join('')}</div>`;
}
function cycleRow(k) {
  if (S.settings.noCycle) return '';
  const on = !!getLog(k).cycle;
  return `<button class="cycle-row" data-a="log-cycle" data-k="${k}"><span>Il ciclo è iniziato oggi</span><span class="box ${on ? 'on' : ''}">${on ? ic('check') : ''}</span></button>
    <div class="never"><button data-a="no-cycle">Non tracciare mai</button></div>`;
}
function weekDots(k, long) {
  const d = keyDate(k); const sun = addDays(k, -d.getDay());
  const L = long ? ['DOM', 'LUN', 'MAR', 'MER', 'GIO', 'VEN', 'SAB'] : ['D', 'L', 'M', 'M', 'G', 'V', 'S'];
  return `<div class="wdots">${L.map((l, i) => { const kk = addDays(sun, i); return `<div class="${kk === todayKey() ? 'today' : ''}"><span>${l}</span><i class="${compiled(kk) ? 'on' : ''}"></i></div>`; }).join('')}</div>`;
}

/* ============================== HOME ============================== */
function vHome() {
  const g = greeting();
  const k = todayKey(), L = getLog(k), last = lastWeight();
  const xp = totalXP(), lv = levelFor(xp);
  const ad = adherence();
  const nw = S.active ? findWorkout(S.active.workoutId) : nextWorkout();
  const monthStart = new Date(); monthStart.setDate(1); monthStart.setHours(0, 0, 0, 0);
  const prMonth = S.sessions.filter((s) => s.start >= monthStart.getTime()).reduce((a, s) => a + s.prs.super + s.prs.load + s.prs.reps, 0);
  const wk = S.sessions.filter((s) => s.start >= mondayOf(new Date()).getTime()).length, wt = S.settings.weekTarget || 4;
  const steps = avgSteps(); const tStreak = trackStreak();
  const t = dayType(k); const oo = onoff(k);
  const lc = lastCompiled(); const stale = lc ? Math.round((keyDate(k) - keyDate(lc)) / 864e5) : null;
  const tkc = t ? { p: t.p * 4, c: t.c * 4, f: t.f * 9 } : { p: 0, c: 0, f: 0 }; const mx = Math.max(1, tkc.p, tkc.c, tkc.f);
  const ring = (r, frac, col) => { const c = 2 * Math.PI * r; return `<circle cx="40" cy="40" r="${r}" fill="none" stroke="rgba(255,255,255,.06)" stroke-width="5"/><circle cx="40" cy="40" r="${r}" fill="none" stroke="${col}" stroke-width="5" stroke-linecap="round" stroke-dasharray="${c * frac} ${c}"/>`; };
  const gauge = (() => { const r = 50, c = 2 * Math.PI * r, arc = 0.75 * c; return `<svg viewBox="0 0 120 120" class="gauge"><circle cx="60" cy="60" r="${r}" fill="none" stroke="rgba(255,255,255,.07)" stroke-width="5" stroke-linecap="round" stroke-dasharray="${arc} ${c}" transform="rotate(135 60 60)"/><circle cx="60" cy="60" r="${r}" fill="none" stroke="${ad.msg[1]}" stroke-width="5" stroke-linecap="round" stroke-dasharray="${Math.max(2, arc * ad.score / 100)} ${c}" transform="rotate(135 60 60)"/></svg>`; })();
  return `${topbar()}
  <div class="card greet"><div><div class="gt">${g.t}, ${esc(S.settings.name)}!</div><div class="gs">${g.s}</div></div><div class="gemoji">${g.e}</div></div>

  <div class="carousel">
    <div class="kpi"><div class="kpi-top"><span class="kic blue">${ic('drop')}</span>${miniRing(lv.next ? (xp - lv.cur.xp) / (lv.next.xp - lv.cur.xp) : 1, '#2f8bff')}</div>
      <div class="kl">Livello</div><div class="kv">${lv.cur.name}</div><div class="ks">${xp} / ${lv.next ? lv.next.xp : xp} XP</div></div>
    <div class="kpi"><div class="kpi-top"><span class="kic pink">${ic('target')}</span>${miniRing(ad.score / 100, '#ec5c73')}</div>
      <div class="kl">Aderenza</div><div class="kv">${ad.score}<small>/100</small></div></div>
    <div class="kpi"><div class="kpi-top"><span class="kic orange">${ic('trophy')}</span>${miniRing(Math.min(1, prMonth / 20), '#f0a03c')}</div>
      <div class="kl">Record</div><div class="kv">${prMonth}<small> PR</small></div><div class="ks">questo mese</div></div>
  </div>

  <div class="card tcard">
    <div class="th"><span>TRACKING MATTUTINO</span><button class="link" data-a="dictate" data-k="${k}">${ic('mic')} Detta</button></div>
    <div class="fl">${ic('scale')} PESO</div>
    <div class="wfield"><input inputmode="decimal" data-log="weight" data-k="${k}" value="${fmt(L.weight)}" placeholder="${last ? fmt(last.v) : '65,5'}"><span>kg</span></div>
    <div class="fl">${ic('moon')} SONNO (ORE)<span class="fr">${L.sleepH != null ? `${fmt(L.sleepH)} h` : ''}</span></div>
    ${segm(k, 'sleepH', [7, 7.5, 8, 8.5, 9], { half: true })}
    <div class="fl">${ic('sparkles')} QUALITÀ SONNO<span class="fr">${L.sleepQ ? QUAL[L.sleepQ] : ''}</span></div>
    ${segm(k, 'sleepQ', [1, 2, 3, 4, 5])}
    ${cycleRow(k)}
    <button class="cta save-t" data-a="save-track">Salva Tracking</button>
  </div>

  <div class="section-label">PROSSIMA SESSIONE</div>
  <div class="next" style="${S.settings.sessionImg ? `background-image:linear-gradient(180deg,rgba(0,0,0,.05) 30%,rgba(5,8,12,.85)),url(${S.settings.sessionImg})` : ''}">
    ${S.settings.sessionImg ? '' : `<div class="next-art">${ic('dumbbell')}</div>`}
    <div class="next-b"><div><div class="nk">SETTIMANA ${programWeek()}</div><div class="nn">${esc((nw?.name || '').toUpperCase())}</div>
      <div class="ns">${nw ? `${nw.minutes} minuti · ${nw.exercises.length} esercizi` : ''}</div></div>
      <button class="wbtn" data-a="${S.active ? 'resume' : 'start'}" data-w="${nw?.id}">${ic('play')} ${S.active ? 'Riprendi' : 'Inizia'}</button></div>
  </div>

  <div class="section-label">IL TUO PROGRESSO</div>
  <div class="pgrid">
    <button class="card pt" data-a="nav" data-v="today"><div class="ph">MEDIA PASSI<span class="c-blue">${ic('steps')}</span></div>
      ${steps == null ? '<div class="pv dim">– <small>passi/gg</small></div><div class="ps">Dati non disponibili</div>' : `<div class="pv">${fmtInt(steps)}</div><div class="ps">passi/gg · ultimi 7 giorni</div>`}</button>
    <button class="card pt" data-a="nav" data-v="workout"><div class="ph">ALLENAMENTI<span class="c-blue">${ic('checkCircle')}</span></div>
      <div class="pv">${wk} / ${wt}</div><div class="pbar"><div style="width:${Math.min(100, (wk / wt) * 100)}%"></div></div></button>
    <button class="card pt" data-a="nav" data-v="today"><div class="ph">PESO ATTUALE<span class="c-blue">${ic('scale')}</span></div>
      ${last ? `<div class="pv">${fmt(last.v)}<small> kg</small></div><div class="ps">${keyDate(last.k).getDate()} ${MONTHS[keyDate(last.k).getMonth()]}</div>` : '<div class="pv dim">–<small> kg</small></div><div class="ps">Nessuna pesata</div>'}</button>
    <button class="card pt" data-a="nav" data-v="today"><div class="ph">TRACKING ${ic('updown')}<span class="c-orange">${ic('flame')}</span></div>
      <div class="pv">${tStreak}<small> ${tStreak === 1 ? 'giorno' : 'giorni'}</small></div><div class="ps">${tStreak ? 'di fila, continua così' : 'Ancora nessuna streak'}</div></button>
  </div>

  <div class="card adh">
    <div class="ph">SCORE ADERENZA<span class="c-blue">${ic('checkCircle')}</span></div>
    <div class="adh-b"><div class="gwrap">${gauge}<div class="gv"><b>${ad.score}</b><span>/100</span></div></div><div class="adh-m" style="color:${ad.msg[1]}">${ad.msg[0]}</div></div>
    <button class="adh-t" data-a="adh-toggle"><span>Cosa puoi migliorare <i>${ad.tips.length}</i></span>${ic('down')}</button>
    <div class="adh-l ${view.p.adh ? '' : 'hidden'}">${ad.tips.length ? ad.tips.map((x) => `<div>• ${esc(x)}</div>`).join('') : '<div>Tutto in ordine. Ottimo lavoro!</div>'}</div>
  </div>

  <button class="card mac" data-a="nav" data-v="nutrition">
    <div class="ph">MACROS DI OGGI<span class="c-green">${ic('apple')}</span></div>
    <div class="mac-b"><div class="mac-l"><div class="mt1">${t ? esc(t.name) : '–'} <i></i> ${oo}</div>
      <div class="mg"><div><span>Carbo</span><b style="color:#39c56f">${fmt1(t?.c)} g</b></div><div><span>Pro</span><b style="color:#ee9540">${fmt1(t?.p)} g</b></div>
      <div><span>Grassi</span><b style="color:#46b1e8">${fmt1(t?.f)} g</b></div><div><span>Kcal</span><b>${t ? kcalOf(t) : 0}</b></div></div></div>
      <svg viewBox="0 0 80 80" class="mrings" style="transform:rotate(-90deg)">${ring(35, tkc.c / mx * 0.92, '#39c56f')}${ring(27, tkc.p / mx * 0.92, '#ee9540')}${ring(19, tkc.f / mx * 0.92, '#46b1e8')}</svg></div>
  </button>

  <div class="card trk">
    <div class="ph">TRACKING<span class="c-blue">${ic('trend')}</span></div>
    ${compiled(k) || stale === 1 ? `<div class="tt">Tracking attivo</div><div class="tsub">${tStreak} ${tStreak === 1 ? 'giorno' : 'giorni'} di fila. Continua così!</div>`
      : stale ? `<div class="tt">Riprendi il tracking</div><div class="tsub">Dati fermi da ${stale} giorni. Serve consistenza.</div>`
      : '<div class="tt">Inizia il tracking</div><div class="tsub">Nessun dato ancora. Bastano 30 secondi al giorno.</div>'}
    ${weekDots(k)}
    <button class="cta" data-a="nav" data-v="today">${ic('trend')} ${compiled(k) ? 'Apri tracking' : stale ? 'Riprendi' : 'Inizia'}</button>
  </div>`;
}

/* ============================== TRACKING (Oggi) ============================== */
const uiOpen = { obj: true, act: true, bio: true, clin: false };
const BIO = [
  { t: 'Appetito e digestione', i: 'leaf', c: '#3db57a', rows: [['hunger', 'Fame', 'BASSA', 'ALTA'], ['digestion', 'Digestione', 'SCARSA', 'OTTIMA']] },
  { t: 'Stress e focus', i: 'brain', c: '#d99a3a', rows: [['stress', 'Stress', 'BASSO', 'ALTO'], ['focus', 'Focus', 'BASSO', 'OTTIMO']] },
  { t: 'Energia e recupero', i: 'pulse', c: '#3fb5a8', rows: [['energy', 'Energie', 'BASSE', 'ALTE'], ['libido', 'Libido', 'BASSA', 'ALTA'], ['joints', 'Sintomi articolari', 'NESSUNO', 'GRAVI']] },
];
function vToday() {
  const k = view.p.k || todayKey(); const L = getLog(k); const d = keyDate(k);
  const isToday = k === todayKey();
  const nComp = Array.from({ length: 30 }, (_, i) => compiled(addDays(todayKey(), -i))).filter(Boolean).length;
  const pct = compPct(k);
  const sec = (id, icon, col, title, body) => `<div class="card tsec"><button class="tsh" data-a="tsec" data-id="${id}"><span style="color:${col}">${ic(icon)}</span><b>${title}</b>${ic(uiOpen[id] ? 'up' : 'down')}</button>${uiOpen[id] ? `<div class="tsb">${body}</div>` : ''}</div>`;
  const scale = (f, lab, lo, hi) => `<div class="srow"><div class="sl"><span>${lab}</span><span>${L[f] != null ? fmt(L[f]) : '—'}</span></div>${segm(k, f, [1, 2, 3, 4, 5], { cls: 'bio' })}<div class="sx2"><span>${lo}</span><span>${hi}</span></div></div>`;
  const acts = L.acts || {};
  const trainedAuto = sessionsOn(k).length > 0;
  const oo = onoff(k);
  return `${topbar()}
  <div class="dnav"><button class="round-btn" data-a="tday" data-d="-1">${ic('left')}</button>
    <div><b>${isToday ? 'Oggi' : cap(DAYS_FULL[d.getDay()])}</b><span>${d.getDate()} ${cap(MONTHS[d.getMonth()])} ${d.getFullYear()}</span></div>
    <button class="round-btn" data-a="tday" data-d="1" ${isToday ? 'disabled style="opacity:.35"' : ''}>${ic('right')}</button></div>

  <div class="card howto"><div><b>Come va oggi?</b><span>${L.note ? `“${esc(L.note)}”` : 'Energia, fame, focus e stress in una frase'}</span></div>
    <button class="micbtn" data-a="dictate" data-k="${k}">${ic('mic')}</button></div>

  <div class="card comp"><div class="ch"><b>Compilazione</b><span>${pct}%</span></div>
    ${pct ? `<div class="pbar"><div style="width:${pct}%"></div></div>` : '<div class="csub">Compila i dati di oggi per vedere il progresso</div>'}</div>

  <div class="card hist"><div class="hh"><b>${ic('history')} Storico tracking</b><button data-a="t-hist">Apri storico</button></div>
    <div class="hs"><span class="c-orange">${ic('flame')}</span> ${trackStreak()} ${trackStreak() === 1 ? 'giorno' : 'giorni'} <i></i> Compilati: ${nComp}/30</div>
    ${weekDots(k, true)}</div>

  ${sec('obj', 'chart', '#3b82ff', 'Dati Oggettivi', `
    <div class="g2"><label>Peso (kg)<input class="tin" inputmode="decimal" data-log="weight" data-k="${k}" value="${fmt(L.weight)}" placeholder="${lastWeight() ? fmt(lastWeight().v) : '65,5'}"></label>
    <label>Passi<input class="tin" inputmode="numeric" data-log="steps" data-k="${k}" value="${L.steps ?? ''}" placeholder="8.500"></label></div>
    <button class="clin" data-a="tsec" data-id="clin"><span>Misurazioni cliniche</span><span class="opt">OPZIONALI ${ic(uiOpen.clin ? 'up' : 'down')}</span></button>
    ${uiOpen.clin ? `<div class="g2">${[['waist', 'Vita (cm)'], ['hips', 'Fianchi (cm)'], ['hr', 'FC a riposo (bpm)'], ['bp', 'Pressione']].map(([f, l]) => `<label>${l}<input class="tin" ${f === 'bp' ? 'placeholder="120/80"' : 'inputmode="decimal"'} data-log="${f}" data-k="${k}" value="${esc(f === 'bp' ? (L.bp || '') : fmt(L[f]))}"></label>`).join('')}</div>` : ''}`)}

  ${sec('act', 'run', '#f0782d', 'Attività', `
    <div class="asub">Seleziona le attività svolte oggi. "Allenamento" si attiva automaticamente quando salvi un allenamento.</div>
    <div class="chips2"><span class="ch2 ${trainedAuto ? 'on' : ''}">Allenamento <small>AUTO</small></span>
      <button class="ch2 ${acts.cardio ? 'on' : ''}" data-a="t-act" data-k="${k}" data-v="cardio">Cardio</button></div>
    <div class="nsub">NUTRIZIONE</div>
    <button class="decl" data-a="n-type" data-k="${k}"><span>${S.nutrition.days[k] || S.nutrition.onoff[k] ? `${esc(dayType(k).name)} · ${oo}` : 'Dichiara la giornata'}</span>${ic('plus')}</button>`)}

  ${sec('bio', 'heart', '#3fcf8e', 'Biofeedback', `
    <div class="bg"><span style="color:#7b6cf0">${ic('moon')}</span>Sonno</div>
    <div class="srow"><div class="sl"><span>Ore</span><span>${L.sleepH != null ? fmt(L.sleepH) : '—'}</span></div>${segm(k, 'sleepH', [7, 7.5, 8, 8.5, 9], { cls: 'bio', half: true })}</div>
    <div class="srow"><div class="sl"><span>Qualità</span><span>${L.sleepQ ? QUAL[L.sleepQ] : '—'}</span></div>${segm(k, 'sleepQ', [1, 2, 3, 4, 5], { cls: 'bio' })}</div>
    ${cycleRow(k)}
    ${BIO.map((g) => `<div class="bg"><span style="color:${g.c}">${ic(g.i)}</span>${g.t}</div>${g.rows.map((r) => scale(...r)).join('')}`).join('')}`)}`;
}
function sheetTrackHist() {
  const rows = Array.from({ length: 30 }, (_, i) => addDays(todayKey(), -i)).filter((k) => filled(k) || getLog(k).note);
  openSheet(`<h3>Storico tracking</h3>${rows.length ? rows.map((k) => { const L = getLog(k); const d = keyDate(k); return `<button class="list-item row-btn" data-a="t-goto" data-k="${k}">
    <div class="grow">${cap(DAYS_FULL[d.getDay()])} ${d.getDate()} ${MONTHS[d.getMonth()]}<small>${[L.weight != null && `${fmt(L.weight)} kg`, L.steps != null && `${fmtInt(L.steps)} passi`, L.sleepH != null && `${fmt(L.sleepH)} h sonno`, L.energy && `energia ${L.energy}/5`].filter(Boolean).join(' · ') || esc(L.note || '')}</small></div>
    <b style="color:var(--accent2)">${compPct(k)}%</b></button>`; }).join('') : '<div class="empty">Nessun dato negli ultimi 30 giorni.</div>'}`);
}

/* ---- dettatura vocale ---- */
function parseSpeech(text, k) {
  const t = text.toLowerCase().replace(/(\d),(\d)/g, '$1.$2');
  const L = logEdit(k); const got = [];
  let m = t.match(/(?:peso|pesavo|peso di)\D{0,12}(\d{2,3}(?:\.\d)?)/) || t.match(/(\d{2,3}(?:\.\d)?)\s*(?:kg|chili|kili)/);
  if (m) { L.weight = +m[1]; got.push(`peso ${fmt(L.weight)}`); }
  m = t.match(/(\d{1,2}(?:\.5)?)\s*or[ea]/) || t.match(/dormito\D{0,12}(\d{1,2}(?:\.5)?)/);
  if (m) { L.sleepH = +m[1]; got.push(`sonno ${fmt(L.sleepH)} h`); }
  m = t.match(/(\d[\d.]{2,})\s*passi/);
  if (m) { L.steps = parseInt(m[1].replace(/\./g, ''), 10); got.push(`${fmtInt(L.steps)} passi`); }
  const words = { 'pessim': 1, 'bassissim': 1, 'scars': 2, 'bass': 2, 'poc': 2, 'medi': 3, 'normal': 3, 'discret': 3, 'buon': 4, 'alt': 4, 'tant': 4, 'ottim': 5, 'altissim': 5 };
  const keys = { energy: 'energi', hunger: 'fame', stress: 'stress', focus: '(?:focus|concentrazione)', digestion: 'digestion', libido: 'libido', sleepQ: '(?:qualit[aà]|sonno)', joints: '(?:articol|dolor)' };
  for (const [f, rx] of Object.entries(keys)) {
    const mm = t.match(new RegExp(`${rx}\\w*\\W+(?:\\w+\\W+){0,2}?(\\d|[a-zà]+)`));
    if (!mm) continue;
    let v = /^\d$/.test(mm[1]) ? +mm[1] : null;
    if (v == null) for (const [w, n] of Object.entries(words)) if (mm[1].startsWith(w)) { v = n; break; }
    if (v >= 1 && v <= 5) { L[f] = v; got.push(`${f === 'sleepQ' ? 'qualità sonno' : f} ${v}`); }
  }
  L.note = text;
  save(); render();
  toast(got.length ? `Registrato: ${got.join(', ')}` : 'Nota salvata');
}
function dictate(k) {
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SR) {
    openSheet(`<h3>Come va oggi?</h3><div class="form"><textarea id="say" placeholder="Es. peso 65,5, dormito 7 ore, energia alta, fame media, stress basso">${esc(getLog(k).note || '')}</textarea>
      <button class="btn" data-a="say-save" data-k="${k}">Salva</button></div>`);
    return;
  }
  const r = new SR(); r.lang = 'it-IT'; r.interimResults = false; r.maxAlternatives = 1;
  toast('🎙 Parla ora… (es. "peso 65,5, dormito 7 ore, energia alta")');
  r.onresult = (e) => parseSpeech(e.results[0][0].transcript, k);
  r.onerror = () => toast('Non ho capito, riprova');
  r.start();
}

/* ============================== ALLENAMENTO ============================== */
function vWorkout() {
  const now = new Date(); const g = greeting();
  const w = S.active ? findWorkout(S.active.workoutId) : nextWorkout();
  const mon = mondayOf(now);
  const strip = ['L', 'M', 'M', 'G', 'V', 'S', 'D'].map((l, i) => {
    const d = new Date(mon); d.setDate(d.getDate() + i); const k = dateKey(d);
    const done = sessionsOn(k).length > 0, today = k === todayKey();
    return `<div class="wd"><span>${l}</span><div class="wc ${done ? 'done' : ''} ${today && !done ? 'today' : ''}">${done ? ic('check') : d.getDate()}</div>${today ? `<em>${ic('dumbbell')}</em>` : '<em></em>'}</div>`;
  }).join('');
  const last = sessionsSorted()[0];
  const rel = (ts) => { const dd = Math.round((mondayOf(now) - mondayOf(ts)) / 864e5); const diff = Math.floor((new Date(dateKey(now) + 'T12:00') - new Date(dateKey(ts) + 'T12:00')) / 864e5); return diff === 0 ? 'oggi' : diff === 1 ? 'ieri' : diff < 7 && dd === 0 ? DAYS_FULL[new Date(ts).getDay()].toLowerCase() : `il ${new Date(ts).getDate()} ${MONTHS[new Date(ts).getMonth()]}`; };
  const rpes = last ? last.exercises.flatMap((x) => x.sets.map((s) => s.rpe)).filter((v) => v != null) : [];
  const rpe = rpes.length ? Math.round((rpes.reduce((a, b) => a + b, 0) / rpes.length) * 10) / 10 : null;
  const ms = new Date(now.getFullYear(), now.getMonth(), 1).getTime();
  const inMonth = S.sessions.filter((s) => s.start >= ms).length; const mt = S.settings.monthTarget || 18;
  // calendario
  const off = view.p.m || 0; const cm = new Date(now.getFullYear(), now.getMonth() + off, 1);
  const first = (cm.getDay() + 6) % 7; const dim = new Date(cm.getFullYear(), cm.getMonth() + 1, 0).getDate();
  const cells = []; for (let i = 0; i < first; i++) cells.push('<div></div>');
  for (let day = 1; day <= dim; day++) {
    const k = dateKey(new Date(cm.getFullYear(), cm.getMonth(), day)); const ss = sessionsOn(k);
    const pr = ss.reduce((a, s) => a + s.prs.super + s.prs.load + s.prs.reps, 0);
    const wi = ss.length ? workouts().findIndex((x) => x.id === ss[0].workoutId) : -1;
    cells.push(`<button class="cd ${ss.length ? 'has' : ''} ${k === todayKey() ? 'today' : ''}" ${ss.length ? `data-a="sess-open" data-id="${ss[0].id}"` : ''}>${pr ? `<sup>${pr}</sup>` : ''}<b>${day}</b>${ss.length ? `<i style="background:var(--${COLORS[(wi < 0 ? 0 : wi) % 6]})"></i>` : ''}</button>`);
  }
  return `${topbar()}
  <div class="wh"><div><div class="wdate">${DAYS_FULL[now.getDay()]}, ${now.getDate()} ${cap(MONTHS[now.getMonth()])}</div><div class="wg">${g.t}.</div></div>
    <button class="round-btn" data-a="w-swap">${ic('shuffle')}</button></div>
  <div class="wstrip">${strip}</div>

  <div class="card wmain">
    <div class="wtop"><span class="wchip"><span class="c-orange">${ic('flame')}</span>SETTIMANA ${programWeek()}</span><button class="wdots3" data-a="program" data-w="${w?.id}">${ic('dots')}</button></div>
    <div class="wname">${esc(w?.name || '')}</div>
    <div class="wmeta"><span>${ic('clock')} ~${w?.minutes} minuti</span><i></i><span>${ic('dumbbell')} ${w?.exercises.length} esercizi</span></div>
    <button class="white-btn" data-a="${S.active ? 'resume' : 'start'}" data-w="${w?.id}">${ic('play')} ${S.active ? 'Riprendi allenamento' : `Avvia ${esc(w?.name || '')}`}</button>
  </div>

  <div class="w2">
    <button class="card wsm" ${last ? `data-a="sess-open" data-id="${last.id}"` : ''}><div class="ph">ULTIMA SESSIONE<span class="c-green">${ic('check')}</span></div>
      ${last ? `<div class="wsn">${esc(last.workoutName)}</div><div class="wss">Completata ${rel(last.start)}</div><div class="wsr"><b>${rpe != null ? fmt(rpe) : last.score}</b><span>${rpe != null ? 'RPE' : 'SCORE'}</span></div>` : '<div class="wsn">–</div><div class="wss">Nessuna sessione</div>'}</button>
    <div class="card wsm"><div class="ph">${MONTHS[now.getMonth()].toUpperCase()}<span class="c-blue">${ic('trend')}</span></div>
      <div class="wsn big"><b>${inMonth}</b><span>/${mt}</span></div><div class="wss">Sessioni completate</div>
      <div class="pbar w"><div style="width:${Math.min(100, (inMonth / mt) * 100)}%"></div></div><div class="wpct">${Math.round((inMonth / mt) * 100)}% OBIETTIVO</div></div>
  </div>

  <div class="card cal">
    <div class="ph">LOGBOOK<span class="c-blue">${ic('calendar')}</span></div>
    <div class="calh"><b>${cap(MONTHS[cm.getMonth()])} ${cm.getFullYear()}</b><div><button data-a="cal" data-d="-1">${ic('left')}</button><button data-a="cal" data-d="1" ${off >= 0 ? 'disabled' : ''}>${ic('right')}</button></div></div>
    <div class="calg">${['LU', 'MA', 'ME', 'GI', 'VE', 'SA', 'DO'].map((x) => `<span>${x}</span>`).join('')}${cells.join('')}</div>
  </div>

  <button class="card coach" data-a="coach-video">${ic('upload')} Invia video al coach</button>
  <input type="file" id="coach-file" accept="video/*" class="hidden">`;
}
function sheetSwap() {
  const cur = (S.active ? findWorkout(S.active.workoutId) : nextWorkout())?.id;
  openSheet(`<h3>Cambia allenamento di oggi</h3>${workouts().map((w) => `<button class="list-item row-btn" data-a="w-pick" data-w="${w.id}">
    <span class="chk ${w.id === cur ? 'on' : ''}">${w.id === cur ? ic('check') : ''}</span><div class="grow">${esc(w.name)}<small>${w.exercises.length} esercizi · ~${w.minutes} min</small></div></button>`).join('')}`);
}

/* ============================== INTEGRAZIONE ============================== */
function sheetIntegr(k) {
  const t = dayType(k); const tk = takenOn(k);
  const items = [...suppsFor(k), ...extrasFor(k).map((e) => ({ ...e, group: e.section }))];
  const groups = [...new Set(items.map((x) => x.group))];
  openSheet(`<h3 class="ih">Integrazione</h3><div class="isub">${t ? esc(t.name) : ''} · ${onoff(k) === 'ON' ? 'Allenamento' : 'Riposo'}</div>
    ${groups.map((gname) => `<div class="ex-sec isec">${esc(gname)}</div>${items.filter((x) => x.group === gname).map((x) => `<button class="irow ${tk.includes(x.id) ? 'taken' : ''}" data-a="supp-take" data-k="${k}" data-id="${x.id}">
      <i>${tk.includes(x.id) ? ic('check') : ''}</i><span class="grow">${esc(x.name)}</span><span class="dose">${esc(x.dose || '')}</span></button>`).join('')}`).join('')}
    <div class="ihint">Tocca un integratore per segnarlo come preso.</div>
    <button class="cta ghost" data-a="supp-edit" data-k="${k}">${ic('pencil')} Modifica integratori</button>`);
}
function sheetSuppEdit(k) {
  const N = S.nutrition;
  openSheet(`<h3>Modifica integratori</h3>
    ${N.supplements.map((s) => `<div class="list-item"><div class="grow">${esc(s.name)} <span class="c-muted">· ${esc(s.dose || '')}</span><small>${esc(s.group)} · ${s.when === 'ON' ? 'solo allenamento' : s.when === 'OFF' ? 'solo riposo' : 'tutti i giorni'}</small></div>
      <button class="icon-btn" data-a="supp-del" data-k="${k}" data-id="${s.id}">${ic('trash')}</button></div>`).join('')}
    <div class="form mt"><div class="row"><label>Nome<input id="supp-name" placeholder="es. Magnesio"></label><label>Dose<input id="supp-dose" placeholder="es. 1 cpr"></label></div>
      <div class="row"><label>Momento<input id="supp-group" placeholder="PASTO 1" list="grp-list"><datalist id="grp-list">${[...new Set(N.supplements.map((s) => s.group))].map((g2) => `<option value="${esc(g2)}">`).join('')}</datalist></label>
      <label>Quando<select id="supp-when"><option value="all">Tutti i giorni</option><option value="ON">Solo allenamento</option><option value="OFF">Solo riposo</option></select></label></div>
      <button class="btn" data-a="supp-add" data-k="${k}">${ic('plus')} Aggiungi</button>
      <button class="btn sec" data-a="n-supp" data-k="${k}">Fatto</button></div>`);
}

/* ============================== Azioni ============================== */
function handleExtra(a, d) {
  switch (a) {
    case 'log-set': { const L = logEdit(d.k); const v = num(d.v); L[d.f] = L[d.f] === v ? null : v; save(); render(); return true; }
    case 'log-cycle': { const L = logEdit(d.k); L.cycle = !L.cycle; save(); render(); return true; }
    case 'no-cycle': if (confirm('Nascondere per sempre il tracciamento del ciclo?')) { S.settings.noCycle = true; save(); render(); } return true;
    case 'save-track': save(); toast(filled(todayKey()) ? 'Tracking salvato ✓' : 'Inserisci almeno un dato'); render(); return true;
    case 'dictate': dictate(d.k); return true;
    case 'say-save': closeSheet(); parseSpeech(val('say'), d.k); return true;
    case 'adh-toggle': view.p.adh = !view.p.adh; render(); return true;
    case 'tday': { const k = addDays(view.p.k || todayKey(), +d.d); if (k > todayKey()) return true; view.p.k = k; render(); return true; }
    case 'tsec': uiOpen[d.id] = !uiOpen[d.id]; render(); return true;
    case 't-act': { const L = logEdit(d.k); L.acts = L.acts || {}; L.acts[d.v] = !L.acts[d.v]; save(); render(); return true; }
    case 't-hist': sheetTrackHist(); return true;
    case 't-goto': closeSheet(); go('today', { k: d.k }); return true;
    case 'w-swap': sheetSwap(); return true;
    case 'w-pick': S.nextOverride = d.w; save(); closeSheet(); render(); return true;
    case 'cal': view.p.m = Math.min(0, (view.p.m || 0) + +d.d); render(); return true;
    case 'coach-video': document.getElementById('coach-file').click(); return true;
    case 'supp-edit': sheetSuppEdit(d.k); return true;
    case 'n-onoff': S.nutrition.onoff[d.k] = d.v; save(); closeSheet(); render(); return true;
    case 'session-img': document.getElementById('img-file').click(); return true;
    case 'session-img-del': delete S.settings.sessionImg; save(); closeSheet(); render(); return true;
    default: return false;
  }
}
function handleExtraInput(t) {
  if (!t.dataset.log) return false;
  const L = logEdit(t.dataset.k); const f = t.dataset.log;
  L[f] = f === 'bp' ? (t.value || null) : f === 'steps' ? (t.value ? parseInt(t.value.replace(/\D/g, ''), 10) : null) : num(t.value);
  save(); return true;
}
async function handleExtraChange(t) {
  if (t.id === 'coach-file' && t.files[0]) {
    const f = t.files[0];
    if (navigator.canShare && navigator.canShare({ files: [f] })) {
      try { await navigator.share({ files: [f], title: 'Video per il coach', text: `Video allenamento – ${fmtDate(new Date())}` }); } catch (e) { /* annullato */ }
    } else toast('Condivisione non supportata da questo browser');
    t.value = ''; return true;
  }
  if (t.id === 'img-file' && t.files[0]) {
    const img = new Image(); const r = new FileReader();
    r.onload = () => { img.onload = () => { const c = document.createElement('canvas'); const sc = Math.min(1, 900 / img.width); c.width = img.width * sc; c.height = img.height * sc; c.getContext('2d').drawImage(img, 0, 0, c.width, c.height); S.settings.sessionImg = c.toDataURL('image/jpeg', 0.75); save(); closeSheet(); render(); toast('Immagine salvata'); }; img.src = r.result; };
    r.readAsDataURL(t.files[0]); return true;
  }
  return false;
}
