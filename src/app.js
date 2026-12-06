/* ===================== APLIKASI ===================== */
const $ = (s, r = document) => r.querySelector(s);
const store = {
  get(k, d) { try { const v = localStorage.getItem('omsi4_' + k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } },
  set(k, v) { try { localStorage.setItem('omsi4_' + k, JSON.stringify(v)); } catch (e) { } }
};
const S = {
  lang: store.get('lang', 'id'),
  level: store.get('level', 2)
};
const tx = o => o == null ? '' : typeof o === 'string' ? o : (o[S.lang] ?? o.id);
const t = (id, en) => S.lang === 'id' ? id : en;
const nf = x => fmt(x, S.lang);
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1));[a[i], a[j]] = [a[j], a[i]]; } return a; };
const LET = ['A', 'B', 'C', 'D'];
const TOPIC = {
  tumbuhan: ['Tumbuhan', 'Plants'], hewan: ['Hewan & adaptasi', 'Animals & adaptation'], ekosistem: ['Ekosistem', 'Ecosystems'], tubuh: ['Tubuh manusia', 'Human body'], zat: ['Wujud & sifat zat', 'Matter'], gaya: ['Gaya & magnet', 'Forces & magnets'], energi: ['Energi, cahaya, bunyi, listrik', 'Energy, light, sound, electricity'], bumi: ['Bumi & antariksa', 'Earth & space'], percobaan: ['Percobaan & data', 'Experiments & data'],
  bilangan: ['Bilangan', 'Numbers'], pecahan: ['Pecahan', 'Fractions'], geometri: ['Geometri & pengukuran', 'Geometry & measurement'], pola: ['Pola & aljabar', 'Patterns & algebra'], cerita: ['Soal cerita', 'Word problems'], logika: ['Logika & membilang', 'Logic & counting']
};
const TOPICS = { ipa: ['tumbuhan', 'hewan', 'ekosistem', 'tubuh', 'zat', 'gaya', 'energi', 'bumi', 'percobaan'], mtk: ['bilangan', 'pecahan', 'geometri', 'pola', 'cerita', 'logika'] };
const SUBJ = { ipa: ['IPA', 'Science'], mtk: ['Matematika', 'Maths'] };
const LV = { 1: ['Mudah', 'Easy', 'Pemanasan & konsep dasar', 'Warm-up & basics'], 2: ['Sedang', 'Medium', 'Setara contoh soal OMSI', 'Like the OMSI sample'], 3: ['Sulit', 'Hard', 'Bernalar beberapa langkah', 'Multi-step reasoning'] };
const lvName = l => t(LV[l][0], LV[l][1]);
const dots = l => `<span class="dots" aria-hidden="true">${[1, 2, 3].map(i => `<i class="${i <= l ? 'f' : ''}"></i>`).join('')}</span>`;
const hsh = s => { let h = 0; for (const c of s) h = (h * 31 + c.charCodeAt(0)) | 0; return (h >>> 0).toString(36); };

/* ---------- Bank & pengambilan soal ---------- */
const FIXED = [...IPA, ...MTK].map(x => ({ ...x, key: `f-${x.subj}-${x.l}-${hsh(x.q.id)}` }));
function makeQ(raw) {
  const idx = shuffle([0, 1, 2, 3]);
  return { key: raw.key, vkey: raw.vkey, th: raw.th, subj: raw.subj, l: raw.l, t: raw.t, q: raw.q, fig: raw.fig || raw.figL || '', opts: idx.map(i => raw.o[i]), ans: idx.indexOf(raw.ans ?? 0), e: raw.e };
}
function genOne(g, l) {
  for (let k = 0; k < 8; k++) { const r = g.f(l); if (r && r.o && r.o.length === 4) return { ...r, subj: g.subj, t: g.t, l }; }
  return null;
}
function draw(subj, l, n, topic) {
  const seen = store.get('seen', {}), out = [], used = new Set();
  const add = x => { if (!x || used.has(x.key)) return false; used.add(x.key); out.push(x); return true; };
  const fixed = FIXED.filter(x => x.subj === subj && x.l === l && (!topic || x.t === topic));
  const gens = GEN.filter(g => g.subj === subj && g.lv.includes(l) && (!topic || g.t === topic));
  let nf0 = gens.length ? Math.min(fixed.length, Math.round(n * (subj === 'ipa' ? .75 : .2))) : n;
  const ord = arr => shuffle(arr).sort((a, b) => (seen[a.key] || 0) - (seen[b.key] || 0));
  let fx = ord(fixed);
  const unseen = fx.filter(x => !seen[x.key]);
  if (unseen.length < nf0) {
    const adj = shuffle(FIXED.filter(x => x.subj === subj && Math.abs(x.l - l) === 1 && !seen[x.key] && (!topic || x.t === topic))).slice(0, nf0 - unseen.length);
    fx = [...unseen, ...adj, ...fx.filter(x => seen[x.key])];
  }
  for (const x of fx) { if (out.length >= nf0) break; add(x); }
  const gl = shuffle(gens); let k = 0, guard = 0;
  while (out.length < n && gl.length && guard < n * 25) {
    const g = gl[k % gl.length]; k++; guard++;
    for (let a = 0; a < 6; a++) { const r = genOne(g, l); if (!r) break; if ((!seen[r.key] || a === 5) && add(r)) break; }
  }
  for (const x of fx) { if (out.length >= n) break; add(x); }
  return shuffle(out).map(makeQ);
}
function markSeen(list) { const s = store.get('seen', {}); list.forEach(q => s[q.key] = (s[q.key] || 0) + 1); store.set('seen', s); }
function logDay() { const d = new Date(), k = `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`, days = store.get('days', []); if (!days.includes(k)) { days.push(k); store.set('days', days.slice(-60)); } }
function countOk(q, ok) { if (!ok) return; const c = store.get('cntOk', { ipa: 0, mtk: 0 }); c[q.subj]++; store.set('cntOk', c); }

/* ---------- Komponen ---------- */
function qHTML(q, o = {}) {
  const { num, total, picked = null, reveal = false, disabled = false, tagExtra = '', compactOpts = false } = o;
  const meta = `<div class="qmeta"><span class="qnum">${num ? t('Soal', 'Question') + ' ' + num + (total ? ' / ' + total : '') : ''}</span><span class="row" style="gap:6px"><span class="chip">${t(SUBJ[q.subj][0], SUBJ[q.subj][1])} · ${t(TOPIC[q.t][0], TOPIC[q.t][1])}</span><span class="chip">${dots(q.l)}${lvName(q.l)}</span>${tagExtra}</span></div>`;
  const opts = q.opts.map((op, i) => {
    let cls = 'opt', mk = '';
    if (reveal) { if (i === q.ans) { cls += ' right'; mk = t('Benar', 'Correct'); } else if (i === picked) { cls += ' wrong'; mk = t('Jawabanmu', 'Your answer'); } }
    else if (i === picked) cls += ' sel';
    return `<button class="${cls}" data-opt="${i}" ${disabled || reveal ? 'disabled' : ''} aria-pressed="${i === picked}"><span class="bub">${LET[i]}</span><span>${tx(op)}</span>${mk ? `<span class="mk">${mk}</span>` : ''}</button>`;
  }).join('');
  return `${meta}<div class="qtext">${tx(q.q)}</div>${q.fig ? `<div class="figwrap">${q.fig}</div>` : ''}<div class="opts ${compactOpts ? 'ch-opts' : ''}" role="group">${opts}</div>`;
}
function expHTML(q, picked, mode = 'full') {
  const st = picked == null ? 'blank' : picked === q.ans ? 'ok' : 'no';
  const h = st === 'ok' ? t('Tepat sekali!', 'Spot on!') : st === 'no' ? t('Belum tepat.', 'Not quite.') : t('Tidak dijawab.', 'Not answered.');
  const L = LL(), li = S.lang === 'id' ? 0 : 1, T = TH[thFor(q)], viz = vizFor(q, L), steps = stepsOf(q, L);
  const thHTML = T ? `<details class="th" ${mode === 'full' ? 'open' : ''}><summary><span class="tag2">${t('Teori dasar', 'Key idea')}</span><span>${T.t[li]}</span></summary><div class="thb">${T.b[li]}</div>${T.v ? `<div class="viz">${T.v(L)}</div>` : ''}</details>` : '';
  const stHTML = `<div class="stp"><div class="sh"><span class="tag2">${t('Pembahasan', 'Solution')}</span>${t('Langkah demi langkah', 'Step by step')}</div><ol>${steps.map(s => `<li>${s}</li>`).join('')}<li class="fin">${t('Jadi, jawabannya', 'So the answer is')} <b>${LET[q.ans]}. ${tx(q.opts[q.ans])}</b></li></ol></div>`;
  const vzHTML = viz ? `<div class="viz"><div class="cap">${t('Gambaran soal ini', 'Picture of this problem')}</div>${viz}</div>` : '';
  return `<div class="exp ${st}"><div class="h">${h} ${t('Jawaban', 'Answer')}: ${LET[q.ans]}</div>${thHTML}${stHTML}${vzHTML}</div>`;
}
function lvlPicker() {
  return `<div class="lvl" role="group" aria-label="${t('Tingkat kesulitan', 'Difficulty')}">${[1, 2, 3].map(l => `<button data-level="${l}" aria-pressed="${S.level === l}"><b>${dots(l)}${lvName(l)}</b><span>${t(LV[l][2], LV[l][3])}</span></button>`).join('')}</div>`;
}
function dialog(html, buttons) {
  const d = document.createElement('div'); d.className = 'dlg';
  d.innerHTML = `<div role="dialog" aria-modal="true" class="stack" style="--g:18px">${html}<div class="row" style="justify-content:flex-end">${buttons.map((b, i) => `<button class="btn ${b.cls || ''}" data-b="${i}">${b.label}</button>`).join('')}</div></div>`;
  d.addEventListener('click', e => { const b = e.target.closest('[data-b]'); if (b) { d.remove(); buttons[+b.dataset.b].fn?.(); } else if (e.target === d) d.remove(); });
  document.body.appendChild(d); d.querySelector('[data-b]')?.focus();
}
const fmtTime = s => { s = Math.max(0, Math.ceil(s)); const m = Math.floor(s / 60), ss = s % 60; return `${String(m).padStart(2, '0')}:${String(ss).padStart(2, '0')}`; };
const ICON = {
  pr: `<svg class="ic" viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2"><rect x="8" y="6" width="32" height="36" rx="5"/><circle cx="17" cy="18" r="3.5" fill="currentColor"/><circle cx="17" cy="30" r="3.5"/><path d="M25 18h9M25 30h9"/></svg>`,
  ch: `<svg class="ic" viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2"><path d="M24 6l5 10.5 11.5 1.6-8.3 8 2 11.4L24 32l-10.2 5.5 2-11.4-8.3-8L19 16.5z"/></svg>`,
  sim: `<svg class="ic" viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2"><circle cx="24" cy="26" r="15"/><path d="M24 26V17M20 5h8M36 13l3-3"/></svg>`,
};

/* ---------- Router ---------- */
const ROUTES = ['beranda', 'latihan', 'tantangan', 'simulasi', 'omsi2026', 'contoh'];
const NAVL = { beranda: ['Beranda', 'Home'], latihan: ['Latihan', 'Practice'], tantangan: ['Tantangan', 'Challenge'], simulasi: ['Simulasi OMSI', 'Mock Test'], omsi2026: ['OMSI 2026 (Asli)', 'OMSI 2026 (Real)'], contoh: ['Contoh OMSI', 'OMSI Sample'] };
let route = 'beranda';
function renderNav() {
  $('#nav').innerHTML = ROUTES.map(r => `<a href="#${r}" ${r === route ? 'aria-current="page"' : ''}>${t(NAVL[r][0], NAVL[r][1])}</a>`).join('');
  document.querySelectorAll('[data-lang]').forEach(b => b.setAttribute('aria-pressed', b.dataset.lang === S.lang));
  document.documentElement.lang = S.lang;
  document.title = t('Latihan OMSI Kelas 4', 'OMSI Grade 4 Practice');
}
function render() {
  renderNav();
  const app = $('#app');
  const v = { beranda: vHome, latihan: vPractice, tantangan: vChallenge, simulasi: vSim, omsi2026: vOmsi26, contoh: vSample }[route] || vHome;
  app.innerHTML = v() + `<p class="foot narrow">${t('Soal latihan disusun sendiri mengikuti format OMSI (25 IPA + 15 Matematika, 90 menit, benar +4, salah −1, kosong 0). Bukan soal atau kunci resmi panitia. Kemajuan disimpan di browser perangkat ini.', 'Practice questions written to follow the OMSI format (25 Science + 15 Maths, 90 minutes, correct +4, wrong −1, blank 0). Not official questions or answer keys. Progress is saved in this device\'s browser.')}</p>`;
  after[route]?.();
}
const after = {};
function go(r) { if (location.hash !== '#' + r) location.hash = r; else { route = r; render(); } }
window.addEventListener('hashchange', () => { const h = location.hash.slice(1); route = ROUTES.includes(h) ? h : 'beranda'; render(); window.scrollTo(0, 0); });

/* ---------- Beranda ---------- */
const RANKS = [[0, 'Pemula', 'Beginner'], [300, 'Penjelajah', 'Explorer'], [1000, 'Peneliti Cilik', 'Young Researcher'], [2500, 'Ilmuwan Muda', 'Young Scientist'], [5000, 'Juara OMSI', 'OMSI Champion']];
function rankOf(xp) { let i = 0; RANKS.forEach((r, j) => { if (xp >= r[0]) i = j; }); return i; }
function vHome() {
  const xp = store.get('xp', 0), hist = store.get('simHist', []), best = hist.filter(h => h.mode === 'full').reduce((m, h) => Math.max(m, h.score), null);
  const cnt = store.get('cntOk', { ipa: 0, mtk: 0 }), ri = rankOf(xp);
  return `<div class="stack" style="--g:36px">
<section class="hero">
  <h1>${t('Siap OMSI, selangkah demi selangkah', 'Ready for OMSI, one step at a time')}</h1>
  <p class="lead">${t('Latihan IPA dan Matematika kelas 4 dengan soal yang selalu baru. Pilih tingkat kesulitan, lalu pilih cara berlatih.', 'Grade 4 Science and Maths practice with fresh questions every time. Pick a difficulty, then pick how to practise.')}</p>
  <div><div class="label" style="margin-bottom:8px">${t('Tingkat kesulitan', 'Difficulty')}</div>${lvlPicker()}</div>
</section>
<section class="modes">
  <a class="mode" href="#latihan">${ICON.pr}<h3>${t('Latihan & pembahasan', 'Practice & answers')}</h3><p>${t('Kerjakan satu per satu dan langsung lihat jawaban serta penjelasannya. Bisa pilih topik.', 'One question at a time with the answer and explanation straight away. Choose a topic if you like.')}</p><span class="go">${t('Mulai latihan →', 'Start practice →')}</span></a>
  <a class="mode" href="#tantangan">${ICON.ch}<h3>${t('Tantangan kilat', 'Speed challenge')}</h3><p>${t('10 soal berwaktu. Jawab cepat dan benar untuk poin besar, kumpulkan bintang dan lencana.', '10 timed questions. Answer fast and right for big points, collect stars and badges.')}</p><span class="go">${t('Main tantangan →', 'Play a challenge →')}</span></a>
  <a class="mode main" href="#simulasi">${ICON.sim}<h3>${t('Simulasi OMSI', 'OMSI mock test')}</h3><p>${t('40 soal · 90 menit · benar +4, salah −1, kosong 0. Nilai langsung keluar, lengkap dengan pembahasan.', '40 questions · 90 minutes · correct +4, wrong −1, blank 0. Instant score with full explanations.')}</p><span class="go">${t('Mulai simulasi →', 'Start mock test →')}</span></a>
</section>
<a class="realcard" href="#omsi2026"><span class="chip">${t('Soal asli', 'Real paper')}</span><span><b>${t('Penyisihan OMSI 2026 · SD', 'OMSI 2026 qualifying round · primary')}</b><br><span class="mut">${t('40 soal asli dengan kunci, pembahasan, penghitung skor dari jawaban anak, dan simulasi ulang 90 menit.', '40 real questions with answers, worked solutions, a score calculator for your child\'s answers, and a 90-minute retake.')}</span></span><span class="go">→</span></a>
<section class="stack" style="--g:14px">
  <h2>${t('Kemajuanmu', 'Your progress')}</h2>
  <div class="stats">
    <div class="stat"><b>${t(RANKS[ri][1], RANKS[ri][2])}</b><span>${nf(xp)} XP</span></div>
    <div class="stat"><b>${best == null ? '–' : best}</b><span>${t('Nilai simulasi terbaik (maks 160)', 'Best mock score (max 160)')}</span></div>
    <div class="stat"><b>${nf(cnt.ipa)}</b><span>${t('Soal IPA dijawab benar', 'Science answered right')}</span></div>
    <div class="stat"><b>${nf(cnt.mtk)}</b><span>${t('Soal Matematika dijawab benar', 'Maths answered right')}</span></div>
  </div>
</section>
<section class="card soft stack" style="--g:16px">
  <h2>${t('Untuk orang tua: format OMSI', 'For parents: the OMSI format')}</h2>
  <div class="facts"><div><b>40</b><span>${t('soal pilihan ganda', 'multiple-choice questions')}</span></div><div><b>25 + 15</b><span>${t('IPA + Matematika', 'Science + Maths')}</span></div><div><b>90</b><span>${t('menit, dikerjakan sekaligus', 'minutes, all in one sitting')}</span></div><div><b>+4 / −1 / 0</b><span>${t('benar / salah / kosong', 'right / wrong / blank')}</span></div></div>
  <ul class="tips">
    <li>${t('Waktu rata-rata ±2 menit per soal. Ajak anak melewati soal yang sulit dulu, lalu kembali di akhir.', 'That is about 2 minutes per question. Encourage skipping hard ones and coming back at the end.')}</li>
    <li>${t('Soal kosong bernilai 0, salah −1. Menebak acak rata-rata masih +0,25 per soal; jika bisa mencoret 1 pilihan yang pasti salah, rata-rata naik menjadi sekitar +0,67, dan jika 2 pilihan, +1,5. Jadi kosongkan hanya bila benar-benar tidak tahu sama sekali.', 'Blank scores 0, wrong −1. A pure random guess still averages +0.25; ruling out 1 option raises it to about +0.67, and 2 options to +1.5. So only leave it blank when there is truly no clue.')}</li>
    <li>${t('Mulai dari Tantangan level Mudah untuk pemanasan, lalu Simulasi level Sedang. Level Sedang setara contoh soal OMSI.', 'Start with an Easy challenge to warm up, then a Medium mock test. Medium matches the OMSI sample.')}</li>
    <li>${t('Bawa pensil 2B dan alat tulis; peserta memakai seragam sekolah (sesuai petunjuk teknis panitia).', 'Bring 2B pencils and stationery; students wear school uniform (as in the organiser\'s guidelines).')}</li>
  </ul>
</section></div>`;
}

/* ---------- Latihan ---------- */
const P = { mode: 'one', subj: 'all', topic: '', list: [], i: 0, picked: null, checked: false, ok: 0, done: 0, bank: null, bankN: 12, src: null };
function practiceDraw() {
  const l = S.level;
  if (P.src === 'contoh') { P.list = shuffle(CONTOH.filter(c => c.a >= 0).map(c => makeQ({ key: 'c' + c.n, vkey: CONTOH_KEY[c.n], th: CONTOH_TH[c.n] || TH_PREFIX[keyPrefix(CONTOH_KEY[c.n])], subj: c.s, l: 2, t: c.s === 'ipa' ? 'percobaan' : 'logika', q: c.q, fig: c.fig, o: c.o, ans: c.a, e: c.e }))); return; }
  if (P.subj === 'all') P.list = shuffle([...draw('ipa', l, 5, P.topic && TOPICS.ipa.includes(P.topic) ? P.topic : null), ...draw('mtk', l, 5, P.topic && TOPICS.mtk.includes(P.topic) ? P.topic : null)]);
  else P.list = draw(P.subj, l, 10, P.topic || null);
  markSeen(P.list);
}
function vPractice() {
  if (!P.list.length) practiceDraw();
  const tabs = `<div class="seg" role="group"><button data-pmode="one" aria-pressed="${P.mode === 'one'}">${t('Satu per satu', 'One by one')}</button><button data-pmode="bank" aria-pressed="${P.mode === 'bank'}">${t('Daftar soal & kunci', 'Question list & answers')}</button></div>`;
  const subj = `<div class="seg" role="group">${['all', 'ipa', 'mtk'].map(s => `<button data-psubj="${s}" aria-pressed="${P.subj === s && P.src !== 'contoh'}">${s === 'all' ? t('Campuran', 'Mixed') : t(SUBJ[s][0], SUBJ[s][1])}</button>`).join('')}</div>`;
  const tops = P.subj === 'all' ? [] : TOPICS[P.subj];
  const topicSel = tops.length ? `<div class="seg" role="group"><button data-ptopic="" aria-pressed="${!P.topic}">${t('Semua topik', 'All topics')}</button>${tops.map(x => `<button data-ptopic="${x}" aria-pressed="${P.topic === x}">${t(TOPIC[x][0], TOPIC[x][1])}</button>`).join('')}</div>` : '';
  const head = `<div class="stack" style="--g:14px"><h1>${P.src === 'contoh' ? t('Latihan: contoh soal OMSI', 'Practice: OMSI sample') : t('Latihan & pembahasan', 'Practice & answers')}</h1>
  <div class="filters">${P.src === 'contoh' ? `<div><button class="btn sm" data-act="leave-contoh">← ${t('Kembali ke latihan biasa', 'Back to regular practice')}</button></div>` : `${tabs}${lvlPicker()}${subj}${topicSel}`}</div></div>`;
  if (P.mode === 'bank' && P.src !== 'contoh') return `<div class="narrow stack" style="--g:28px">${head}${bankHTML()}</div>`;
  const q = P.list[P.i];
  return `<div class="narrow stack" style="--g:28px">${head}
  <div class="row" style="justify-content:space-between"><span class="label">${t('Sesi ini', 'This session')}: ${P.ok} ${t('benar dari', 'right out of')} ${P.done}</span></div>
  <article class="qcard" id="pq">${qHTML(q, { num: P.i + 1, total: P.list.length, picked: P.picked, reveal: P.checked })}
  ${P.checked ? expHTML(q, P.picked) : ''}
  <div class="qnav"><span class="mut" style="font-size:15px">${P.checked ? '' : t('Pilih satu jawaban, lalu tekan Periksa.', 'Pick an answer, then press Check.')}</span>
  ${P.checked ? `<button class="btn pri" data-act="pnext">${P.i + 1 < P.list.length ? t('Soal berikutnya →', 'Next question →') : t('Ambil 10 soal baru →', 'Get 10 new questions →')}</button>` : `<button class="btn pri" data-act="pcheck" ${P.picked == null ? 'disabled' : ''}>${t('Periksa', 'Check')}</button>`}</div></article></div>`;
}
function bankHTML() {
  if (!P.bank) {
    const l = S.level, okT = x => !P.topic || x.t === P.topic, okS = x => P.subj === 'all' || x.subj === P.subj;
    const fx = FIXED.filter(x => x.l === l && okS(x) && okT(x));
    const gs = GEN.filter(g => g.lv.includes(l) && okS(g) && okT(g)).map(g => genOne(g, l)).filter(Boolean);
    P.bank = [...fx, ...gs].map(makeQ); P.bankN = 12;
  }
  const items = P.bank.slice(0, P.bankN).map((q, i) => `<article class="qd"><div class="qmeta" style="margin-bottom:10px"><span class="qnum">${i + 1}</span><span class="chip">${t(SUBJ[q.subj][0], SUBJ[q.subj][1])} · ${t(TOPIC[q.t][0], TOPIC[q.t][1])}</span></div><div class="qtext" style="font-size:18px">${tx(q.q)}</div>${q.fig ? `<div class="figwrap">${q.fig}</div>` : ''}
  <ul class="olist">${q.opts.map((o, j) => `<li data-k="${j === q.ans ? 1 : 0}"><span class="bub">${LET[j]}</span><span>${tx(o)}</span></li>`).join('')}</ul>
  <details><summary>${t('Lihat kunci & pembahasan', 'Show answer & explanation')}</summary>${expHTML(q, q.ans, 'compact').replace(/<div class="h">.*?<\/div>/, `<div class="h">${t('Jawaban', 'Answer')}: ${LET[q.ans]}</div>`)}</details></article>`).join('');
  return `<p class="mut">${t(`${P.bank.length} soal pada level ini. Soal hitungan diacak ulang setiap kali daftar dibuat.`, `${P.bank.length} questions at this level. Number questions are regenerated each time the list is built.`)}</p>
  <div class="qlist">${items}</div>
  <div class="row">${P.bankN < P.bank.length ? `<button class="btn" data-act="bmore">${t('Tampilkan lebih banyak', 'Show more')}</button>` : ''}<button class="btn" data-act="bnew">${t('Buat ulang soal hitungan', 'Regenerate number questions')}</button></div>`;
}

/* ---------- Tantangan (gaya kuis seru) ---------- */
const QT = { 1: 125, 2: 110, 3: 90 };
const BADGES = [
  ['first', 'Langkah pertama', 'First step', 'Selesaikan 1 tantangan', 'Finish 1 challenge', '1'],
  ['s5', 'Beruntun 5', 'Streak of 5', '5 benar berturut-turut', '5 right in a row', '5×'],
  ['perfect', 'Sempurna', 'Perfect', '10 dari 10 benar', '10 out of 10', '10'],
  ['fast', 'Kilat', 'Lightning', 'Rata-rata < 1/3 waktu', 'Average under 1/3 time', '⚡'],
  ['hard', 'Pemberani', 'Brave', '≥ 7 benar di level Sulit', '7+ right on Hard', 'S'],
  ['sim', 'Siap tempur', 'Battle-ready', 'Selesaikan 1 simulasi', 'Finish a mock test', '40'],
  ['sim100', 'Seratus', 'Hundred club', 'Nilai simulasi penuh ≥ 100', 'Full mock score 100+', '100'],
  ['days3', 'Rajin', 'Steady', 'Berlatih di 3 hari berbeda', 'Practise on 3 different days', '3d'],
  ['ipa50', 'Ahli IPA', 'Science pro', '50 soal IPA benar', '50 Science right', 'IPA'],
  ['mtk50', 'Ahli Hitung', 'Maths pro', '50 soal Matematika benar', '50 Maths right', '∑'],
];
function award(id) { const b = store.get('badges', {}); if (b[id]) return false; b[id] = Date.now(); store.set('badges', b); return true; }
function checkPassive() { const n = []; const c = store.get('cntOk', { ipa: 0, mtk: 0 }); if (c.ipa >= 50 && award('ipa50')) n.push('ipa50'); if (c.mtk >= 50 && award('mtk50')) n.push('mtk50'); if (store.get('days', []).length >= 3 && award('days3')) n.push('days3'); return n; }
const C = { phase: 'setup', subj: 'mix', list: [], i: 0, score: 0, streak: 0, best: 0, ok: 0, picked: null, gained: 0, left: 0, timer: null, t0: 0, times: [], answers: [], newBadges: [] };
function starSvg(on) { return `<svg viewBox="0 0 24 24"><path class="${on ? 'on' : 'off'}" d="M12 2.5l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.4l-5.9 3.1 1.2-6.5L2.5 9.4l6.6-.9z"/></svg>`; }
function vChallenge() {
  if (C.phase === 'setup') {
    const xp = store.get('xp', 0), ri = rankOf(xp), nx = RANKS[ri + 1], pr = nx ? (xp - RANKS[ri][0]) / (nx[0] - RANKS[ri][0]) * 100 : 100;
    const best = store.get('chBest', {}), bd = store.get('badges', {});
    return `<div class="narrow stack" style="--g:28px"><h1>${t('Tantangan kilat', 'Speed challenge')}</h1>
    <p class="lead mut" style="font-size:18px">${t(`10 soal, setiap soal ada waktunya (${QT[S.level]} detik di level ${lvName(S.level)}). Jawaban benar dapat 500 poin ditambah bonus kecepatan, dan bonus beruntun jika benar berturut-turut.`, `10 questions, each one timed (${QT[S.level]} seconds on ${lvName(S.level)}). A right answer earns 500 points plus a speed bonus, and a streak bonus for answers in a row.`)}</p>
    ${lvlPicker()}
    <div class="seg" role="group">${['mix', 'ipa', 'mtk'].map(s => `<button data-csubj="${s}" aria-pressed="${C.subj === s}">${s === 'mix' ? t('Campuran', 'Mixed') : t(SUBJ[s][0], SUBJ[s][1])}</button>`).join('')}</div>
    <div><button class="btn acc" data-act="cstart" style="min-width:220px">${t('Mulai tantangan', 'Start challenge')}</button></div>
    <div class="card stack" style="--g:14px"><div class="rank"><div style="flex:1"><div class="label">${t('Peringkatmu', 'Your rank')}</div><h3>${t(RANKS[ri][1], RANKS[ri][2])} · ${nf(xp)} XP</h3></div><div class="label">${nx ? t(`${nf(nx[0] - xp)} XP lagi ke ${nx[1]}`, `${nf(nx[0] - xp)} XP to ${nx[2]}`) : t('Peringkat tertinggi!', 'Top rank!')}</div></div><div class="xpbar"><i style="width:${pr}%"></i></div>
    <div class="row" style="gap:18px">${[1, 2, 3].map(l => `<span class="label">${lvName(l)}: <b style="color:var(--ink)">${best[l] ? nf(best[l]) : '–'}</b></span>`).join('')}</div></div>
    <div class="stack" style="--g:12px"><h2>${t('Lencana', 'Badges')}</h2><div class="badges">${BADGES.map(b => `<div class="badge ${bd[b[0]] ? 'on' : ''}"><span class="md">${b[5]}</span><span><b style="font-weight:600">${t(b[1], b[2])}</b><br>${t(b[3], b[4])}</span></div>`).join('')}</div></div></div>`;
  }
  if (C.phase === 'end') return chEnd();
  const q = C.list[C.i], fb = C.phase === 'fb', tot = QT[S.level];
  return `<div class="narrow"><div class="ch-top"><span class="qnum">${t('Soal', 'Question')} ${C.i + 1} / ${C.list.length}</span><span class="streak">${C.streak >= 2 ? t(`Beruntun ${C.streak}`, `Streak ${C.streak}`) : ''}</span><span class="pts" id="cpts">${nf(C.score)}</span></div>
  <div class="tbar" id="tbar"><i style="width:${fb ? 0 : C.left / tot * 100}%"></i></div>
  <article class="qcard">${qHTML(q, { picked: C.picked, reveal: fb, compactOpts: true })}
  ${fb ? `<div class="burst ${C.picked === q.ans ? 'ok' : 'no'}"><b>${C.picked === q.ans ? '+' + nf(C.gained) : C.picked == null ? t('Waktu habis', "Time's up") : t('Belum tepat', 'Not quite')}</b><span>${C.picked === q.ans ? (C.streak >= 2 ? t(`Beruntun ${C.streak}! Bonus beruntun ikut dihitung.`, `Streak ${C.streak}! Streak bonus included.`) : t('Hebat!', 'Great!')) : t('Tidak apa-apa, baca penjelasannya ya.', 'That is okay, read the explanation.')}</span></div>${expHTML(q, C.picked, 'compact').replace(/<div class="h">.*?<\/div>/, '')}
  <div class="qnav"><span></span><button class="btn pri" data-act="cnext">${C.i + 1 < C.list.length ? t('Lanjut →', 'Next →') : t('Lihat hasil →', 'See results →')}</button></div>` : ''}</article></div>`;
}
function chStart() {
  const l = S.level;
  C.list = C.subj === 'mix' ? shuffle([...draw('ipa', l, 5), ...draw('mtk', l, 5)]) : draw(C.subj, l, 10);
  markSeen(C.list); logDay();
  Object.assign(C, { phase: 'q', i: 0, score: 0, streak: 0, best: 0, ok: 0, picked: null, times: [], answers: [], newBadges: [] });
  chTick(); render(); window.scrollTo(0, 0);
}
function chTick() {
  clearInterval(C.timer); const tot = QT[S.level]; C.t0 = Date.now(); C.left = tot;
  C.timer = setInterval(() => {
    C.left = tot - (Date.now() - C.t0) / 1000;
    const bar = $('#tbar'); if (bar) { bar.firstElementChild.style.width = Math.max(0, C.left / tot * 100) + '%'; bar.classList.toggle('low', C.left < tot * .25); }
    if (C.left <= 0) chAnswer(null);
  }, 100);
}
function chAnswer(i) {
  if (C.phase !== 'q') return; clearInterval(C.timer);
  const q = C.list[C.i], tot = QT[S.level], used = Math.min(tot, (Date.now() - C.t0) / 1000);
  C.picked = i; C.times.push(used); C.answers.push(i);
  if (i === q.ans) { C.streak++; C.best = Math.max(C.best, C.streak); C.ok++; C.gained = Math.round(500 + 500 * (1 - used / tot)) + Math.min(C.streak - 1, 5) * 100; C.score += C.gained; }
  else { C.streak = 0; C.gained = 0; }
  countOk(q, i === q.ans);
  C.phase = 'fb'; render();
}
function chFinish() {
  const xp = store.get('xp', 0) + Math.round(C.score / 10); store.set('xp', xp);
  const best = store.get('chBest', {}); C.newBest = !best[S.level] || C.score > best[S.level]; if (C.newBest) { best[S.level] = C.score; store.set('chBest', best); }
  const nb = []; if (award('first')) nb.push('first'); if (C.best >= 5 && award('s5')) nb.push('s5'); if (C.ok === 10 && award('perfect')) nb.push('perfect');
  if (C.ok >= 7 && C.times.reduce((a, b) => a + b, 0) / C.times.length < QT[S.level] / 3 && award('fast')) nb.push('fast');
  if (S.level === 3 && C.ok >= 7 && award('hard')) nb.push('hard');
  C.newBadges = nb.concat(checkPassive()); C.phase = 'end'; render(); window.scrollTo(0, 0);
}
function chEnd() {
  const st = C.ok >= 9 ? 3 : C.ok >= 7 ? 2 : C.ok >= 5 ? 1 : 0;
  const msg = [t('Terus berlatih, kamu pasti bisa!', 'Keep practising, you can do it!'), t('Bagus! Satu bintang sudah kamu raih.', 'Nice! You earned a star.'), t('Hebat! Dua bintang!', 'Great! Two stars!'), t('Luar biasa! Tiga bintang!', 'Amazing! Three stars!')][st];
  return `<div class="narrow stack" style="--g:24px;text-align:center"><div class="stars">${[1, 2, 3].map(i => starSvg(i <= st)).join('')}</div>
  <h1>${msg}</h1><p class="pts" style="font-size:44px">${nf(C.score)} <span class="mut" style="font-size:18px;font-weight:400">${t('poin', 'points')}</span></p>
  <p class="mut">${t(`${C.ok} dari 10 benar · beruntun terpanjang ${C.best}`, `${C.ok} of 10 right · longest streak ${C.best}`)}${C.newBest ? ' · ' + t('Rekor baru!', 'New best!') : ''}</p>
  ${C.newBadges.length ? `<div class="card soft" style="text-align:left"><div class="label" style="margin-bottom:10px">${t('Lencana baru', 'New badges')}</div><div class="badges">${C.newBadges.map(id => { const b = BADGES.find(x => x[0] === id); return `<div class="badge on"><span class="md">${b[5]}</span><span><b>${t(b[1], b[2])}</b></span></div>`; }).join('')}</div></div>` : ''}
  <div class="row" style="justify-content:center"><button class="btn acc" data-act="cstart">${t('Main lagi (soal baru)', 'Play again (new questions)')}</button><button class="btn" data-act="creview">${t('Lihat pembahasan', 'See explanations')}</button><button class="btn" data-act="csetup">${t('Ganti level', 'Change level')}</button></div>
  <div id="crev" style="text-align:left"></div></div>`;
}

/* ---------- Simulasi OMSI ---------- */
const SIMCFG = { full: { ipa: 25, mtk: 15, min: 90 }, half: { ipa: 12, mtk: 8, min: 45 } };
let SM = store.get('simRun', null), simTimer = null, simView = 'setup', simMode = 'full', reviewFilter = 'all';
function simSave() { store.set('simRun', SM); }
function simStart() {
  const cfg = SIMCFG[simMode], l = S.level;
  const m = draw('mtk', l, cfg.mtk), i = draw('ipa', l, cfg.ipa);
  markSeen([...m, ...i]); logDay();
  SM = { mode: simMode, l, qs: [...m, ...i], ans: Array(cfg.mtk + cfg.ipa).fill(null), flag: Array(cfg.mtk + cfg.ipa).fill(false), cur: 0, startAt: Date.now(), endAt: Date.now() + cfg.min * 60000, done: false };
  simSave(); simView = 'run'; render(); window.scrollTo(0, 0);
}
function simStart26() {
  const qs = OMSI26.map(toQ26);
  SM = { mode: 'full', l: 2, src: 'omsi2026', qs, ans: Array(qs.length).fill(null), flag: Array(qs.length).fill(false), cur: 0, startAt: Date.now(), endAt: Date.now() + 90 * 60000, done: false };
  simSave(); logDay(); simView = 'run'; go('simulasi'); window.scrollTo(0, 0);
}
function simScore(s) {
  let ok = 0, no = 0, bl = 0; const by = { ipa: [0, 0, 0], mtk: [0, 0, 0] };
  s.qs.forEach((q, i) => { const a = s.ans[i]; const k = a == null ? 2 : a === q.ans ? 0 : 1; by[q.subj][k]++; if (k === 0) ok++; else if (k === 1) no++; else bl++; });
  return { ok, no, bl, score: ok * 4 - no, max: s.qs.length * 4, by };
}
function simFinish() {
  clearInterval(simTimer); SM.done = true; SM.finishedAt = Math.min(Date.now(), SM.endAt);
  const r = simScore(SM), h = store.get('simHist', []);
  h.unshift({ at: SM.finishedAt, mode: SM.mode, src: SM.src || null, l: SM.l, score: r.score, max: r.max, ok: r.ok, no: r.no, bl: r.bl, dur: Math.round((SM.finishedAt - SM.startAt) / 1000) });
  store.set('simHist', h.slice(0, 20));
  SM.qs.forEach((q, i) => countOk(q, SM.ans[i] === q.ans));
  const nb = []; if (award('sim')) nb.push('sim'); if (SM.mode === 'full' && r.score >= 100 && award('sim100')) nb.push('sim100'); checkPassive();
  store.set('xp', store.get('xp', 0) + Math.max(0, r.score) * 2);
  SM.newBadges = nb; simSave(); simView = 'result'; reviewFilter = 'all'; render(); window.scrollTo(0, 0);
}
function vSim() {
  if (SM && !SM.done && SM.endAt <= Date.now()) simView = 'run';
  if (SM && !SM.done && simView !== 'run' && SM.endAt > Date.now()) simView = 'resume';
  if (SM && SM.done && simView === 'run') simView = 'result';
  if (simView === 'run' && SM && !SM.done) return simRun();
  if (simView === 'result' && SM && SM.done) return simResult();
  const hist = store.get('simHist', []);
  return `<div class="narrow stack" style="--g:28px"><h1>${t('Simulasi OMSI', 'OMSI mock test')}</h1>
  ${simView === 'resume' ? `<div class="card soft row" style="justify-content:space-between"><span>${t('Ada simulasi yang belum selesai.', 'You have an unfinished mock test.')} <b>${fmtTime((SM.endAt - Date.now()) / 1000)}</b> ${t('tersisa', 'left')}</span><span class="row"><button class="btn pri sm" data-act="sresume">${t('Lanjutkan', 'Resume')}</button><button class="btn sm" data-act="sdiscard">${t('Hapus', 'Discard')}</button></span></div>` : ''}
  <p class="mut" style="font-size:18px">${t('Aturan sama seperti OMSI: soal Matematika dan IPA dikerjakan dalam satu waktu. Benar +4, salah −1, tidak dijawab 0. Waktu berjalan terus dan simulasi otomatis selesai saat waktu habis.', 'Same rules as OMSI: Maths and Science together in one sitting. Correct +4, wrong −1, blank 0. The clock keeps running and the test ends automatically when time is up.')}</p>
  <div class="stack" style="--g:10px"><div class="label">${t('Paket', 'Format')}</div><div class="seg" role="group"><button data-smode="full" aria-pressed="${simMode === 'full'}">${t('Penuh · 40 soal · 90 menit', 'Full · 40 questions · 90 min')}</button><button data-smode="half" aria-pressed="${simMode === 'half'}">${t('Singkat · 20 soal · 45 menit', 'Short · 20 questions · 45 min')}</button></div></div>
  <div class="stack" style="--g:10px"><div class="label">${t('Tingkat kesulitan', 'Difficulty')}</div>${lvlPicker()}</div>
  <div class="card soft"><ul class="tips">
    <li>${t(`Paket ${simMode === 'full' ? 'penuh' : 'singkat'}: ${SIMCFG[simMode].mtk} soal Matematika lalu ${SIMCFG[simMode].ipa} soal IPA. Nilai maksimal ${(SIMCFG[simMode].mtk + SIMCFG[simMode].ipa) * 4}.`, `${simMode === 'full' ? 'Full' : 'Short'} format: ${SIMCFG[simMode].mtk} Maths then ${SIMCFG[simMode].ipa} Science questions. Maximum score ${(SIMCFG[simMode].mtk + SIMCFG[simMode].ipa) * 4}.`)}</li>
    <li>${t('Tekan bulatan jawaban untuk memilih, tekan lagi untuk mengosongkan. Tandai "Ragu-ragu" agar mudah dicek kembali.', 'Tap an answer bubble to choose it, tap again to clear it. Mark "Unsure" to come back later.')}</li>
    <li>${t('Setiap simulasi memakai soal baru dengan urutan acak. Soal yang sudah pernah muncul diprioritaskan paling akhir.', 'Every mock test uses new questions in a random order. Questions you have already seen are used last.')}</li></ul></div>
  <div><button class="btn acc" data-act="sstart" style="min-width:220px">${t('Mulai simulasi', 'Start mock test')}</button></div>
  ${hist.length ? `<div class="stack" style="--g:12px"><h2>${t('Riwayat', 'History')}</h2><div class="scroll"><table class="tbl"><thead><tr><th>${t('Tanggal', 'Date')}</th><th>${t('Paket', 'Format')}</th><th>Level</th><th>${t('Benar', 'Right')}</th><th>${t('Salah', 'Wrong')}</th><th>${t('Kosong', 'Blank')}</th><th>${t('Nilai', 'Score')}</th></tr></thead><tbody>${hist.map(h => `<tr><td>${new Date(h.at).toLocaleDateString(S.lang === 'id' ? 'id-ID' : 'en-GB', { day: 'numeric', month: 'short' })} ${new Date(h.at).toLocaleTimeString(S.lang === 'id' ? 'id-ID' : 'en-GB', { hour: '2-digit', minute: '2-digit' })}</td><td>${h.src === 'omsi2026' ? 'OMSI 2026' : h.mode === 'full' ? t('Penuh', 'Full') : t('Singkat', 'Short')}</td><td>${h.src === 'omsi2026' ? t('Asli', 'Real') : lvName(h.l)}</td><td>${h.ok}</td><td>${h.no}</td><td>${h.bl}</td><td><b>${h.score}</b> / ${h.max}</td></tr>`).join('')}</tbody></table></div></div>` : ''}</div>`;
}
function simRun() {
  const s = SM, q = s.qs[s.cur], n = s.qs.length, answered = s.ans.filter(a => a != null).length, mt = SIMCFG[s.mode].mtk;
  const grid = (from, to) => s.qs.slice(from, to).map((_, j) => { const i = from + j; return `<button data-goto="${i}" class="${s.ans[i] != null ? 'ans' : ''} ${s.flag[i] ? 'flag' : ''} ${i === s.cur ? 'cur' : ''}" aria-label="${t('Soal', 'Question')} ${i + 1}">${i + 1}</button>`; }).join('');
  return `<div class="narrow"><div class="simbar"><span class="timer" id="stimer">${fmtTime((s.endAt - Date.now()) / 1000)}</span><span class="row" style="gap:10px;flex:1;justify-content:center"><span class="prog"><i style="width:${answered / n * 100}%"></i></span><span class="label">${answered}/${n}</span></span><button class="btn pri sm" data-act="sfinish">${t('Selesai', 'Finish')}</button></div>
  <article class="qcard">${qHTML(q, { num: s.cur + 1, total: n, picked: s.ans[s.cur] })}
  <div class="qnav three"><button class="btn" data-act="sprev" ${s.cur === 0 ? 'disabled' : ''}>← ${t('Sebelumnya', 'Previous')}</button>
  <button class="btn flagbtn" data-act="sflag" aria-pressed="${s.flag[s.cur]}">${t('Ragu-ragu', 'Unsure')}</button>
  <button class="btn ${s.cur === n - 1 ? '' : 'pri'}" data-act="snext" ${s.cur === n - 1 ? 'disabled' : ''}>${t('Berikutnya', 'Next')} →</button></div></article>
  <section class="card" style="margin-top:18px"><div class="row" style="justify-content:space-between"><h3>${t('Lembar jawaban', 'Answer sheet')}</h3><div class="legend"><span><i class="a"></i>${t('Dijawab', 'Answered')}</span><span><i class="f"></i>${t('Ragu-ragu', 'Unsure')}</span><span><i></i>${t('Kosong', 'Blank')}</span></div></div>
  <div class="sec">${t('Matematika', 'Maths')} · 1–${mt}</div><div class="grid">${grid(0, mt)}</div><div class="sec">${t('IPA', 'Science')} · ${mt + 1}–${n}</div><div class="grid">${grid(mt, n)}</div></section></div>`;
}
function simConfirm() {
  const bl = SM.ans.filter(a => a == null).length, fl = SM.flag.filter(Boolean).length;
  dialog(`<h3>${t('Selesaikan simulasi?', 'Finish the mock test?')}</h3><p class="mut">${t(`Masih ada ${bl} soal kosong dan ${fl} soal ditandai ragu-ragu. Waktu tersisa ${fmtTime((SM.endAt - Date.now()) / 1000)}.`, `There are still ${bl} blank and ${fl} unsure questions. Time left: ${fmtTime((SM.endAt - Date.now()) / 1000)}.`)}</p>`,
    [{ label: t('Kembali', 'Go back') }, { label: t('Ya, selesai', 'Yes, finish'), cls: 'pri', fn: simFinish }]);
}
function simResult() {
  const s = SM, r = simScore(s), pct = Math.max(0, r.score) / r.max, C2 = 2 * Math.PI * 62, dur = Math.round((s.finishedAt - s.startAt) / 1000);
  const msg = pct >= .75 ? t('Luar biasa! Kamu sangat siap.', 'Outstanding! You are well prepared.') : pct >= .5 ? t('Bagus! Tinggal sedikit lagi.', 'Good work! Nearly there.') : pct >= .3 ? t('Lumayan. Pelajari pembahasannya, lalu coba lagi.', 'Not bad. Study the explanations and try again.') : t('Ayo berlatih lagi dengan level yang lebih mudah dulu.', 'Let\'s practise more, starting with an easier level.');
  const list = s.qs.map((q, i) => ({ q, i, a: s.ans[i] })).filter(x => reviewFilter === 'all' || (reviewFilter === 'no' && x.a != null && x.a !== x.q.ans) || (reviewFilter === 'bl' && x.a == null) || (reviewFilter === 'ok' && x.a === x.q.ans));
  const rows = ['mtk', 'ipa'].map(k => { const b = r.by[k]; return `<tr><td>${t(SUBJ[k][0], SUBJ[k][1])}</td><td>${b[0]}</td><td>${b[1]}</td><td>${b[2]}</td><td><b>${nf(b[0] * 4 - b[1])}</b></td></tr>`; }).join('');
  return `<div class="narrow stack" style="--g:28px"><h1>${s.src === 'omsi2026' ? t('Hasil simulasi OMSI 2026 (soal asli)', 'OMSI 2026 retake results (real paper)') : t('Hasil simulasi', 'Mock test results')}</h1>
  <section class="card score"><svg class="ring" viewBox="0 0 150 150"><circle class="bg" cx="75" cy="75" r="62"/><circle class="fg" cx="75" cy="75" r="62" stroke-dasharray="${C2}" stroke-dashoffset="${C2 * (1 - pct)}"/><text x="75" y="80" text-anchor="middle">${nf(r.score)}</text><text class="s" x="75" y="102" text-anchor="middle">${t('dari', 'of')} ${r.max}</text></svg>
  <div class="stack" style="--g:12px"><h2>${msg}</h2><div class="row"><span class="chip ok">${t('Benar', 'Right')} ${r.ok} × 4</span><span class="chip no">${t('Salah', 'Wrong')} ${r.no} × −1</span><span class="chip">${t('Kosong', 'Blank')} ${r.bl} × 0</span></div>
  <p class="mut" style="font-size:15px">${s.src === 'omsi2026' ? t('Soal asli penyisihan OMSI 2026', 'Real OMSI 2026 paper') : `${t('Paket', 'Format')} ${s.mode === 'full' ? t('penuh', 'full') : t('singkat', 'short')} · ${lvName(s.l)}`} · ${t('waktu', 'time')} ${fmtTime(dur)}</p></div></section>
  <div class="scroll"><table class="tbl"><thead><tr><th>${t('Mapel', 'Subject')}</th><th>${t('Benar', 'Right')}</th><th>${t('Salah', 'Wrong')}</th><th>${t('Kosong', 'Blank')}</th><th>${t('Nilai', 'Score')}</th></tr></thead><tbody>${rows}</tbody></table></div>
  ${s.newBadges?.length ? `<div class="card soft"><div class="label" style="margin-bottom:10px">${t('Lencana baru', 'New badges')}</div><div class="badges">${s.newBadges.map(id => { const b = BADGES.find(x => x[0] === id); return `<div class="badge on"><span class="md">${b[5]}</span><span><b>${t(b[1], b[2])}</b></span></div>`; }).join('')}</div></div>` : ''}
  <div class="row"><button class="btn acc" data-act="snew">${s.src === 'omsi2026' ? t('Ulangi soal OMSI 2026', 'Retake the OMSI 2026 paper') : t('Simulasi lagi (soal baru)', 'New mock test (new questions)')}</button><button class="btn" data-act="ssetup">${t('Ganti paket / level', 'Change format / level')}</button></div>
  <section class="stack" style="--g:16px"><h2>${t('Jawaban & pembahasan', 'Answers & explanations')}</h2>
  <div class="grid">${s.qs.map((q, i) => `<button data-rgoto="${i}" class="${s.ans[i] == null ? '' : s.ans[i] === q.ans ? 'r-ok' : 'r-no'}">${i + 1}</button>`).join('')}</div>
  <div class="seg" role="group">${[['all', 'Semua', 'All'], ['no', 'Salah', 'Wrong'], ['bl', 'Kosong', 'Blank'], ['ok', 'Benar', 'Right']].map(f => `<button data-rf="${f[0]}" aria-pressed="${reviewFilter === f[0]}">${t(f[1], f[2])}</button>`).join('')}</div>
  <div class="qlist">${list.length ? list.map(x => `<article class="qcard" id="rv${x.i}">${qHTML(x.q, { num: x.i + 1, total: s.qs.length, picked: x.a, reveal: true, tagExtra: `<span class="chip ${x.a == null ? '' : x.a === x.q.ans ? 'ok' : 'no'}">${x.a == null ? '0' : x.a === x.q.ans ? '+4' : '−1'}</span>` })}${expHTML(x.q, x.a, 'compact')}</article>`).join('') : `<p class="mut">${t('Tidak ada soal pada filter ini.', 'No questions in this filter.')}</p>`}</div></section></div>`;
}
after.simulasi = () => {
  clearInterval(simTimer);
  if (simView === 'run' && SM && !SM.done) simTimer = setInterval(() => { const el = $('#stimer'), left = (SM.endAt - Date.now()) / 1000; if (el) { el.textContent = fmtTime(left); el.classList.toggle('low', left < 300); } if (left <= 0) { simFinish(); dialog(`<h3>${t('Waktu habis', "Time's up")}</h3><p class="mut">${t('Simulasi otomatis dikumpulkan.', 'Your mock test was submitted automatically.')}</p>`, [{ label: 'OK', cls: 'pri' }]); } }, 500);
};

/* ---------- Contoh OMSI ---------- */
function vSample() {
  return `<div class="narrow stack" style="--g:24px"><h1>${t('Pembahasan contoh soal OMSI', 'OMSI sample paper, worked answers')}</h1>
  <p class="mut" style="font-size:18px">${t('Ringkasan 20 contoh soal OMSI level SD yang dilampirkan, lengkap dengan kunci dan cara menjawab. Soal no. 15 sama dengan no. 14. Kunci disusun sendiri, bukan kunci resmi panitia.', 'A summary of the 20 attached OMSI primary sample questions with answers and working. Question 15 repeats question 14. Answers are our own working, not the organiser\'s official key.')}</p>
  <div><button class="btn acc" data-act="contoh-practice">${t('Kerjakan contoh ini sebagai latihan', 'Try these as practice')}</button></div>
  <div class="qlist">${CONTOH.map(c => `<article class="qd"><div class="qmeta" style="margin-bottom:10px"><span class="qnum">${t('No.', 'No.')} ${c.n}</span><span class="chip">${t(SUBJ[c.s][0], SUBJ[c.s][1])}</span></div><div class="qtext" style="font-size:18px">${tx(c.q)}</div>${c.fig ? `<div class="figwrap">${c.fig}</div>` : ''}
  <ul class="olist">${c.o.map((o, j) => `<li data-k="${j === c.a ? 1 : 0}"><span class="bub">${LET[j]}</span><span>${tx(o)}</span></li>`).join('')}</ul>
  <details><summary>${t('Lihat kunci & pembahasan', 'Show answer & explanation')}</summary>${c.a >= 0 ? expHTML({ key: 'c' + c.n, vkey: CONTOH_KEY[c.n], th: CONTOH_TH[c.n] || TH_PREFIX[keyPrefix(CONTOH_KEY[c.n])], q: c.q, e: c.e, opts: c.o, ans: c.a, t: c.s === 'ipa' ? 'percobaan' : 'logika', subj: c.s }, c.a, 'full').replace(/<div class="h">.*?<\/div>/, `<div class="h">${t('Jawaban', 'Answer')}: ${LET[c.a]}</div>`) : `<div class="exp"><div class="h">${t('Lihat gambar pada lembar contoh', 'See the picture on the sample sheet')}</div><div>${tx(c.e)}</div></div>`}</details></article>`).join('')}</div></div>`;
}

/* ---------- Soal asli OMSI 2026 ---------- */
const toQ26 = it => ({ key: 'o26-' + it.n, vkey: it.vkey, th: it.th, subj: it.s, l: 2, t: it.t, q: it.q, fig: it.fig || '', opts: it.o, ans: it.a, e: it.e });
const O26 = { tab: 'skor', f: 'all', show: false, ans: (() => { const v = store.get('o26ans', null); return Array.isArray(v) && v.length === 40 ? v : Array(40).fill(null); })() };
function o26Score() {
  const r = { ok: 0, no: 0, bl: 0, by: { mtk: [0, 0, 0], ipa: [0, 0, 0] }, wrong: [] };
  OMSI26.forEach((it, i) => { const x = O26.ans[i], k = x == null ? 2 : x === it.a ? 0 : 1; r.by[it.s][k]++; if (k === 0) r.ok++; else if (k === 1) { r.no++; r.wrong.push(it.n); } else r.bl++; });
  r.score = r.ok * 4 - r.no; return r;
}
function vOmsi26() {
  const tabs = [['skor', 'Hitung skor', 'Score calculator'], ['kunci', 'Kunci jawaban', 'Answer key'], ['bahas', 'Pembahasan', 'Worked solutions'], ['ulang', 'Kerjakan ulang', 'Retake']];
  let body = '';
  if (O26.tab === 'kunci') {
    body = `<p class="mut">${t('Ketuk nomor untuk membuka pembahasannya.', 'Tap a number to open its solution.')}</p>
    ${[['mtk', 'Matematika · 1–15', 'Maths · 1–15'], ['ipa', 'IPA · 16–40', 'Science · 16–40']].map(([s, li, le]) => `<div class="sec">${t(li, le)}</div><div class="keygrid">${OMSI26.filter(x => x.s === s).map(x => `<button data-o26go="${x.n}"><span>${x.n}</span><b>${LET[x.a]}</b></button>`).join('')}</div>`).join('')}`;
  } else if (O26.tab === 'bahas') {
    const list = OMSI26.filter(x => O26.f === 'all' || x.s === O26.f);
    body = `<div class="seg" role="group">${[['all', 'Semua', 'All'], ['mtk', 'Matematika', 'Maths'], ['ipa', 'IPA', 'Science']].map(f => `<button data-o26f="${f[0]}" aria-pressed="${O26.f === f[0]}">${t(f[1], f[2])}</button>`).join('')}</div>
    <div class="qlist">${list.map(it => { const q = toQ26(it); return `<article class="qd" id="o26-${it.n}"><div class="qmeta" style="margin-bottom:10px"><span class="qnum">${t('No.', 'No.')} ${it.n}</span><span class="row" style="gap:6px"><span class="chip">${t(SUBJ[it.s][0], SUBJ[it.s][1])} · ${t(TOPIC[it.t][0], TOPIC[it.t][1])}</span>${O26.ans[it.n - 1] != null ? `<span class="chip ${O26.ans[it.n - 1] === it.a ? 'ok' : 'no'}">${t('Jawaban anak', 'Child\'s answer')}: ${LET[O26.ans[it.n - 1]]}</span>` : ''}</span></div><div class="qtext" style="font-size:18px">${tx(it.q)}</div>${it.fig ? `<div class="figwrap">${it.fig}</div>` : ''}
    <ul class="olist">${it.o.map((o, j) => `<li data-k="${j === it.a ? 1 : 0}"><span class="bub">${LET[j]}</span><span>${tx(o)}</span></li>`).join('')}</ul>
    <details><summary>${t('Lihat kunci & pembahasan', 'Show answer & explanation')}</summary>${expHTML(q, q.ans, 'full').replace(/<div class="h">.*?<\/div>/, `<div class="h">${t('Jawaban', 'Answer')}: ${LET[it.a]}</div>`)}</details></article>`; }).join('')}</div>`;
  } else if (O26.tab === 'ulang') {
    body = `<div class="card soft stack" style="--g:14px"><p>${t('Kerjakan ulang 40 soal asli ini dengan aturan OMSI: 90 menit, benar +4, salah −1, kosong 0. Urutan soal dan pilihan sama dengan naskah ujian. Nilai dan pembahasan muncul otomatis di akhir.', 'Retake these 40 real questions under OMSI rules: 90 minutes, correct +4, wrong −1, blank 0. Questions and options are in the same order as the paper. The score and solutions appear automatically at the end.')}</p><div><button class="btn acc" data-act="o26sim">${t('Mulai simulasi 90 menit', 'Start the 90-minute retake')}</button></div></div>`;
  } else {
    const r = o26Score(), filled = O26.ans.filter(x => x != null).length;
    const row = it => { const i = it.n - 1, x = O26.ans[i], show = O26.show && x != null, ok = x === it.a; return `<div class="ljk ${show ? (ok ? 'is-ok' : 'is-no') : ''}"><b>${it.n}</b>${LET.map((L2, j) => `<button data-o26a="${i}-${j}" class="${x === j ? 'sel' : ''} ${O26.show && x != null && j === it.a ? 'key' : ''}" aria-pressed="${x === j}" aria-label="${it.n}${L2}">${L2}</button>`).join('')}<em>${show ? (ok ? '✓' : '✗') : ''}</em></div>`; };
    body = `<p class="mut">${t('Isi jawaban anak sesuai lembar jawabannya (ketuk lagi untuk mengosongkan), lalu tekan Hitung skor.', 'Enter your child\'s answers from their answer sheet (tap again to clear), then press Calculate.')}</p>
    ${O26.show ? `<section class="card score26"><div><div class="label">${t('Perkiraan nilai', 'Estimated score')}</div><div class="big26">${nf(r.score)} <span class="mut">/ 160</span></div></div><div class="row"><span class="chip ok">${t('Benar', 'Right')} ${r.ok} × 4</span><span class="chip no">${t('Salah', 'Wrong')} ${r.no} × −1</span><span class="chip">${t('Kosong', 'Blank')} ${r.bl}</span></div>
    <div class="scroll"><table class="tbl"><thead><tr><th>${t('Mapel', 'Subject')}</th><th>${t('Benar', 'Right')}</th><th>${t('Salah', 'Wrong')}</th><th>${t('Kosong', 'Blank')}</th><th>${t('Nilai', 'Score')}</th></tr></thead><tbody>${['mtk', 'ipa'].map(k => { const b = r.by[k]; return `<tr><td>${t(SUBJ[k][0], SUBJ[k][1])}</td><td>${b[0]}</td><td>${b[1]}</td><td>${b[2]}</td><td><b>${nf(b[0] * 4 - b[1])}</b></td></tr>`; }).join('')}</tbody></table></div>
    ${r.wrong.length ? `<div><div class="label" style="margin-bottom:8px">${t('Soal yang salah, ketuk untuk melihat pembahasan', 'Wrong answers, tap to see the solution')}</div><div class="cps">${r.wrong.map(n => `<button class="chipbtn" data-o26go="${n}">${n}</button>`).join('')}</div></div>` : ''}
    <p class="mut" style="font-size:14px">${t('Berdasarkan kunci yang kami susun sendiri, bukan kunci resmi panitia.', 'Based on our own answer key, not the official one.')}</p></section>` : ''}
    <div class="row"><button class="btn pri" data-act="o26calc" ${filled ? '' : 'disabled'}>${O26.show ? t('Sembunyikan koreksi', 'Hide marking') : t('Hitung skor', 'Calculate score')}</button><button class="btn" data-act="o26reset" ${filled ? '' : 'disabled'}>${t('Kosongkan semua', 'Clear all')}</button><span class="label">${filled}/40 ${t('terisi', 'filled')}</span></div>
    <div class="sec">${t('Matematika · 1–15', 'Maths · 1–15')}</div><div class="ljkgrid">${OMSI26.filter(x => x.s === 'mtk').map(row).join('')}</div>
    <div class="sec">${t('IPA · 16–40', 'Science · 16–40')}</div><div class="ljkgrid">${OMSI26.filter(x => x.s === 'ipa').map(row).join('')}</div>`;
  }
  return `<div class="narrow stack" style="--g:24px"><h1>${t('Soal asli Penyisihan OMSI 2026 · SD', 'Real OMSI 2026 qualifying paper · primary')}</h1>
  <p class="mut" style="font-size:18px">${t('40 soal penyisihan OMSI-11 (6 Desember 2026): 15 Matematika dan 25 IPA. Soal ditulis ulang dan gambarnya digambar ulang; urutan soal dan pilihan A–D sama dengan naskah. Kunci dan pembahasan disusun sendiri, bukan kunci resmi panitia.', 'The 40 questions from the OMSI-11 qualifying round (6 December 2026): 15 Maths and 25 Science. Questions are rewritten and figures redrawn; question and A–D option order match the paper. Answers and solutions are our own, not the official key.')}</p>
  <div class="seg" role="group">${tabs.map(x => `<button data-o26tab="${x[0]}" aria-pressed="${O26.tab === x[0]}">${t(x[1], x[2])}</button>`).join('')}</div>
  ${body}</div>`;
}

/* ---------- Event ---------- */
document.addEventListener('click', e => {
  const el = e.target.closest('button,[data-lang]'); if (!el) return;
  const d = el.dataset;
  if (d.lang) { S.lang = d.lang; store.set('lang', S.lang); render(); return; }
  if (d.level) { S.level = +d.level; store.set('level', S.level); P.list = []; P.i = 0; P.picked = null; P.checked = false; P.bank = null; render(); return; }
  if (route === 'latihan') {
    if (d.pmode) { P.mode = d.pmode; render(); return; }
    if (d.psubj) { P.subj = d.psubj; P.topic = ''; P.list = []; P.i = 0; P.picked = null; P.checked = false; P.bank = null; render(); return; }
    if (d.ptopic != null && 'ptopic' in d) { P.topic = d.ptopic; P.list = []; P.i = 0; P.picked = null; P.checked = false; P.bank = null; render(); return; }
    if (d.opt != null && !P.checked) { P.picked = +d.opt; render(); return; }
    if (d.act === 'pcheck') { const q = P.list[P.i]; P.checked = true; P.done++; if (P.picked === q.ans) P.ok++; countOk(q, P.picked === q.ans); logDay(); checkPassive(); render(); $('#pq')?.scrollIntoView({ block: 'nearest' }); return; }
    if (d.act === 'pnext') { if (P.i + 1 < P.list.length) P.i++; else { practiceDraw(); P.i = 0; } P.picked = null; P.checked = false; render(); $('#pq')?.scrollIntoView({ block: 'start', behavior: 'smooth' }); return; }
    if (d.act === 'bmore') { P.bankN += 12; render(); return; }
    if (d.act === 'bnew') { P.bank = null; render(); return; }
    if (d.act === 'leave-contoh') { P.src = null; P.list = []; P.i = 0; P.picked = null; P.checked = false; render(); return; }
  }
  if (route === 'tantangan') {
    if (d.csubj) { C.subj = d.csubj; render(); return; }
    if (d.act === 'cstart') return chStart();
    if (d.opt != null && C.phase === 'q') return chAnswer(+d.opt);
    if (d.act === 'cnext') { if (C.i + 1 < C.list.length) { C.i++; C.picked = null; C.phase = 'q'; chTick(); render(); window.scrollTo(0, 0); } else chFinish(); return; }
    if (d.act === 'csetup') { C.phase = 'setup'; render(); return; }
    if (d.act === 'creview') { $('#crev').innerHTML = `<div class="qlist">${C.list.map((q, i) => `<article class="qcard">${qHTML(q, { num: i + 1, total: C.list.length, picked: C.answers[i], reveal: true })}${expHTML(q, C.answers[i], 'compact')}</article>`).join('')}</div>`; el.disabled = true; return; }
  }
  if (route === 'simulasi') {
    if (d.smode) { simMode = d.smode; render(); return; }
    if (d.act === 'snew' && SM && SM.done && SM.src === 'omsi2026') return simStart26();
    if (d.act === 'sstart' || d.act === 'snew') { if (SM && !SM.done && SM.endAt > Date.now()) return dialog(`<h3>${t('Mulai ulang?', 'Start over?')}</h3><p class="mut">${t('Simulasi yang belum selesai akan dihapus.', 'Your unfinished mock test will be discarded.')}</p>`, [{ label: t('Batal', 'Cancel') }, { label: t('Mulai baru', 'Start new'), cls: 'pri', fn: simStart }]); return simStart(); }
    if (d.act === 'sresume') { simView = 'run'; render(); return; }
    if (d.act === 'sdiscard') { SM = null; store.set('simRun', null); simView = 'setup'; render(); return; }
    if (d.act === 'ssetup') { simView = 'setup'; render(); return; }
    if (d.act === 'sfinish') return simConfirm();
    if (SM && !SM.done) {
      if (d.opt != null) { const i = +d.opt; SM.ans[SM.cur] = SM.ans[SM.cur] === i ? null : i; simSave(); render(); return; }
      if (d.act === 'sflag') { SM.flag[SM.cur] = !SM.flag[SM.cur]; simSave(); render(); return; }
      if (d.act === 'sprev' && SM.cur > 0) { SM.cur--; simSave(); render(); return; }
      if (d.act === 'snext' && SM.cur < SM.qs.length - 1) { SM.cur++; simSave(); render(); return; }
      if (d.goto != null) { SM.cur = +d.goto; simSave(); render(); window.scrollTo({ top: 0 }); return; }
    }
    if (d.rf) { reviewFilter = d.rf; render(); return; }
    if (d.rgoto != null) { if (reviewFilter !== 'all') { reviewFilter = 'all'; render(); } $('#rv' + d.rgoto)?.scrollIntoView({ behavior: 'smooth', block: 'start' }); return; }
  }
  if (route === 'omsi2026') {
    if (d.o26tab) { O26.tab = d.o26tab; render(); return; }
    if (d.o26f) { O26.f = d.o26f; render(); return; }
    if (d.o26a) { const [i, j] = d.o26a.split('-').map(Number); O26.ans[i] = O26.ans[i] === j ? null : j; store.set('o26ans', O26.ans); const y = window.scrollY; render(); window.scrollTo(0, y); return; }
    if (d.act === 'o26calc') { O26.show = !O26.show; render(); return; }
    if (d.act === 'o26reset') return dialog(`<h3>${t('Kosongkan semua jawaban?', 'Clear all answers?')}</h3>`, [{ label: t('Batal', 'Cancel') }, { label: t('Kosongkan', 'Clear'), cls: 'pri', fn: () => { O26.ans = Array(40).fill(null); O26.show = false; store.set('o26ans', O26.ans); render(); } }]);
    if (d.o26go) { O26.tab = 'bahas'; O26.f = 'all'; render(); const el = document.getElementById('o26-' + d.o26go); if (el) { el.querySelector('details')?.setAttribute('open', ''); el.scrollIntoView({ behavior: 'smooth', block: 'start' }); } return; }
    if (d.act === 'o26sim') { if (SM && !SM.done && SM.endAt > Date.now()) return dialog(`<h3>${t('Mulai ulang?', 'Start over?')}</h3><p class="mut">${t('Simulasi yang belum selesai akan dihapus.', 'Your unfinished mock test will be discarded.')}</p>`, [{ label: t('Batal', 'Cancel') }, { label: t('Mulai', 'Start'), cls: 'pri', fn: simStart26 }]); return simStart26(); }
  }
  if (route === 'contoh' && d.act === 'contoh-practice') { P.src = 'contoh'; P.mode = 'one'; P.list = []; P.i = 0; P.picked = null; P.checked = false; P.ok = 0; P.done = 0; practiceDraw(); go('latihan'); return; }
});
document.addEventListener('keydown', e => {
  if (e.target.matches('input,select,textarea') || $('.dlg')) return;
  const k = e.key.toUpperCase(), i = LET.indexOf(k);
  if (i >= 0 || ['1', '2', '3', '4'].includes(e.key)) { const n = i >= 0 ? i : +e.key - 1; const b = document.querySelector(`.opt[data-opt="${n}"]:not(:disabled)`); if (b) { b.click(); e.preventDefault(); } }
  if (route === 'simulasi' && simView === 'run') { if (e.key === 'ArrowRight') $('[data-act=snext]')?.click(); if (e.key === 'ArrowLeft') $('[data-act=sprev]')?.click(); }
});

/* ---------- Mulai ---------- */
try { const hd = $('.top'); new ResizeObserver(() => document.documentElement.style.setProperty('--hh', hd.offsetHeight + 'px')).observe(hd); } catch (e) { }
{ const h = location.hash.slice(1); route = ROUTES.includes(h) ? h : 'beranda'; render(); }
