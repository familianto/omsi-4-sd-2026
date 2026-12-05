/* ===== Generator soal acak (Matematika + IPA berbasis data) & soal logika ===== */
const R = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const pick = a => a[Math.floor(Math.random() * a.length)];
const r2 = x => Math.round(x * 100) / 100;
function fmt(n, lang) {
  const neg = n < 0; n = Math.abs(r2(n));
  let [a, b] = String(n).split('.');
  a = a.replace(/\B(?=(\d{3})+(?!\d))/g, lang === 'id' ? '.' : ',');
  return (neg ? '−' : '') + a + (b ? (lang === 'id' ? ',' : '.') + b : '');
}
const LID = { lang: 'id', n: x => fmt(x, 'id'), t: (a) => a };
const LEN = { lang: 'en', n: x => fmt(x, 'en'), t: (a, b) => b };
const both = f => ({ id: f(LID), en: f(LEN) });
const U = (u, L) => !u ? '' : typeof u === 'function' ? u(L) : u;
const TX = arr => arr.map(p => Array.isArray(p) ? { id: p[0], en: p[1] } : { id: p, en: p });
function NO(c, cands, u) {
  c = r2(c); const out = [c];
  for (const d0 of cands) { const d = r2(d0); if (out.length >= 4) break; if (Number.isFinite(d) && d >= 0 && !out.includes(d)) out.push(d); }
  let k = 1; while (out.length < 4) { for (const d of [c + k, c - k]) if (out.length < 4 && d >= 0 && !out.includes(r2(d))) out.push(r2(d)); k++; }
  return out.map(x => both(L => L.n(x) + U(u, L)));
}
const tm = (m, L) => { m = ((m % 1440) + 1440) % 1440; const h = String(Math.floor(m / 60)).padStart(2, '0'), mm = String(m % 60).padStart(2, '0'); return L.lang === 'id' ? `${h}.${mm}` : `${h}:${mm}`; };
function TMO(c, cands) {
  const out = [c]; for (const d of cands) if (out.length < 4 && !out.includes(d)) out.push(d);
  let k = 5; while (out.length < 4) { if (!out.includes(c + k)) out.push(c + k); k += 5; }
  return out.map(x => both(L => tm(x, L) + (L.lang === 'id' ? ' WIB' : '')));
}
const fr = (a, b) => `<span class="fr"><span>${a}</span><span>${b}</span></span>`;
const gcd = (a, b) => b ? gcd(b, a % b) : a, lcm = (a, b) => a / gcd(a, b) * b;
const isP = n => { if (n < 2) return false; for (let i = 2; i * i <= n; i++) if (n % i === 0) return false; return true; };
const divs = n => { let c = 0; for (let i = 1; i <= n; i++) if (n % i === 0) c++; return c; };
const tbl = (rows) => `<table class="qt"><tbody>${rows.map((r, i) => `<tr>${r.map(c => i === 0 ? `<th>${c}</th>` : `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
const tblH = (head, col) => `<table class="qt h"><tbody>${head.map((h, i) => `<tr><th>${h}</th>${col[i].map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table>`;

const GEN = [];
const G = (subj, t, lv, f) => GEN.push({ subj, t, lv, f });

/* ---------- MATEMATIKA ---------- */
// 1. Persamaan
G('mtk', 'pola', [1, 2, 3], l => {
  if (l === 1) {
    const b = R(12, 60), a = R(10, 90), c = a + b;
    return { key: `eq1-${a}-${b}`, q: both(L => L.t(`Jika □ + ${L.n(b)} = ${L.n(c)}, nilai □ adalah ....`, `If □ + ${L.n(b)} = ${L.n(c)}, what is □?`)),
      o: NO(a, [c + b, a + 10, a - 10]), e: both(L => L.t(`□ = ${L.n(c)} − ${L.n(b)} = ${L.n(a)}.`, `□ = ${L.n(c)} − ${L.n(b)} = ${L.n(a)}.`)) };
  }
  if (l === 2) {
    let d, e, b, c, a; do { d = R(2, 6); e = R(5, 15); b = R(10, 40); c = R(5, 30); a = d * e + b - c; } while (a <= 5 || b === c);
    const f = fr(`<i>a</i> − ${b} + ${c}`, d);
    return { key: `eq2-${a}-${b}-${c}-${d}`, q: both(L => L.t(`Diketahui ${f} = ${e}. Nilai <i>a</i> yang memenuhi adalah ....`, `Given ${f} = ${e}, what is the value of <i>a</i>?`)),
      o: NO(a, [d * e - b + c, d * e, a + 5, a - 5]),
      e: both(L => L.t(`Kalikan kedua ruas dengan ${d}: <i>a</i> − ${b} + ${c} = ${d * e}. Maka <i>a</i> = ${d * e} + ${b} − ${c} = ${a}.`, `Multiply both sides by ${d}: <i>a</i> − ${b} + ${c} = ${d * e}. So <i>a</i> = ${d * e} + ${b} − ${c} = ${a}.`)) };
  }
  let k, a, n, m, e; do { k = R(2, 4); a = R(5, 25); n = R(2, 5); m = R(1, 20); m += (n - (k * a + m) % n) % n; e = (k * a + m) / n; } while (m > 30);
  const f = fr(`${k}<i>x</i> + ${m}`, n);
  return { key: `eq3-${k}-${a}-${n}-${m}`, q: both(L => L.t(`Jika ${f} = ${e}, maka nilai <i>x</i> adalah ....`, `If ${f} = ${e}, what is <i>x</i>?`)),
    o: NO(a, [(n * e + m) / k, n * e - m, a + 2, a - 1].map(v => Number.isInteger(v) ? v : Math.round(v))),
    e: both(L => L.t(`${k}<i>x</i> + ${m} = ${e} × ${n} = ${n * e}. Lalu ${k}<i>x</i> = ${n * e} − ${m} = ${n * e - m}, jadi <i>x</i> = ${n * e - m} : ${k} = ${a}.`, `${k}<i>x</i> + ${m} = ${e} × ${n} = ${n * e}. Then ${k}<i>x</i> = ${n * e} − ${m} = ${n * e - m}, so <i>x</i> = ${n * e - m} ÷ ${k} = ${a}.`)) };
});
// 2. Kecepatan
G('mtk', 'cerita', [1, 2, 3], l => {
  if (l === 1) {
    const v = R(10, 60), t = R(2, 5); const nm = pick([['Pak Budi naik sepeda motor', 'Mr Budi rides a motorbike'], ['Sebuah bus melaju', 'A bus travels'], ['Kak Ani bersepeda', 'Ani cycles']]);
    return { key: `spd1-${v}-${t}`, q: both(L => L.t(`${nm[0]} dengan kecepatan tetap ${v} km/jam selama ${t} jam. Jarak yang ditempuh adalah ....`, `${nm[1]} at a steady ${v} km/h for ${t} hours. How far does it go?`)),
      o: NO(v * t, [v + t, v * (t + 1), v * (t - 1)], ' km'), e: both(L => L.t(`Jarak = kecepatan × waktu = ${v} × ${t} = ${v * t} km.`, `Distance = speed × time = ${v} × ${t} = ${v * t} km.`)) };
  }
  if (l === 2) {
    let v1, v2, t; do { v1 = R(6, 12); v2 = R(v1 + 2, 18); t = pick([12, 15, 18, 24, 30, 36, 45]); } while ((v2 - v1) * t % 3 !== 0);
    const d = (v2 - v1) * t * 50 / 3, s = (v1 + v2) * t * 50 / 3;
    return { key: `spd2-${v1}-${v2}-${t}`, q: both(L => L.t(`Nala dan ayah berlari dari rumah pada saat yang sama ke arah yang sama. Kecepatan Nala ${v1} km/jam dan ayah ${v2} km/jam. Jarak keduanya setelah berlari ${t} menit adalah ... meter.`, `Nala and Dad start running from home at the same time in the same direction. Nala runs at ${v1} km/h and Dad at ${v2} km/h. How many metres apart are they after ${t} minutes?`)),
      o: NO(d, [s, d / 1000 * 10, (v2 - v1) * t, d * 2].map(Math.round)),
      e: both(L => L.t(`Selisih kecepatan = ${v2} − ${v1} = ${v2 - v1} km/jam. ${t} menit = ${t}/60 jam. Jarak = ${v2 - v1} × ${t}/60 km = ${L.n(d / 1000)} km = ${L.n(d)} m.`, `Speed difference = ${v2} − ${v1} = ${v2 - v1} km/h. ${t} minutes = ${t}/60 h. Distance = ${v2 - v1} × ${t}/60 km = ${L.n(d / 1000)} km = ${L.n(d)} m.`)) };
  }
  let v1, v2, m, D; do { v1 = R(30, 50); v2 = R(30, 60); m = pick([30, 40, 45, 60, 75, 90, 120]); D = (v1 + v2) * m / 60; } while (!Number.isInteger(D));
  const st = pick([360, 420, 450, 480]);
  return { key: `spd3-${v1}-${v2}-${m}`, q: both(L => L.t(`Kota A dan kota B berjarak ${D} km. Pukul ${tm(st, L)} Andi berangkat dari A menuju B dengan kecepatan ${v1} km/jam, dan pada saat yang sama Beni berangkat dari B menuju A dengan kecepatan ${v2} km/jam. Mereka akan berpapasan pukul ....`, `Towns A and B are ${D} km apart. At ${tm(st, L)} Andi leaves A for B at ${v1} km/h, and at the same time Beni leaves B for A at ${v2} km/h. At what time do they meet?`)),
    o: TMO(st + m, [st + m + 15, st + m - 15, st + 2 * m]),
    e: both(L => L.t(`Karena saling mendekat, kecepatan dijumlah: ${v1} + ${v2} = ${v1 + v2} km/jam. Waktu = ${D} : ${v1 + v2} jam = ${m} menit. ${tm(st, L)} + ${m} menit = ${tm(st + m, L)}.`, `Moving towards each other, add speeds: ${v1} + ${v2} = ${v1 + v2} km/h. Time = ${D} ÷ ${v1 + v2} h = ${m} minutes. ${tm(st, L)} + ${m} min = ${tm(st + m, L)}.`)) };
});
// 3. Luas daerah tidak diarsir
function sqFig(sides, W, H) {
  const S = 200 / Math.max(W, H); let x = 0, out = '';
  for (const s of sides) { out += `<rect x="${10 + x * S}" y="${10 + (H - x - s) * S}" width="${s * S}" height="${s * S}" class="sh"/>`; x += s; }
  return `<svg class="qfig" viewBox="0 0 ${W * S + 20} ${H * S + 20}" style="max-width:${Math.round(W * S + 20)}px"><rect x="10" y="10" width="${W * S}" height="${H * S}" class="ol"/>${out}</svg>`;
}
G('mtk', 'geometri', [1, 2, 3], l => {
  if (l === 1) {
    const p = R(8, 15), w = R(5, p - 1), s = R(2, w - 1), A = p * w - s * s;
    return { key: `sq1-${p}-${w}-${s}`, fig: sqFig([s], p, w), q: both(L => L.t(`Sebuah persegi panjang berukuran ${p} cm × ${w} cm. Di sudutnya terdapat persegi berarsir dengan sisi ${s} cm. Luas daerah yang tidak diarsir adalah ... cm².`, `A rectangle measures ${p} cm × ${w} cm. In its corner is a shaded square with side ${s} cm. What is the unshaded area in cm²?`)),
      o: NO(A, [p * w, A + s, 2 * (p + w) - 4 * s, p * w - 2 * s]), e: both(L => L.t(`Luas persegi panjang = ${p} × ${w} = ${p * w}. Luas persegi = ${s} × ${s} = ${s * s}. Tidak diarsir = ${p * w} − ${s * s} = ${A} cm².`, `Rectangle = ${p} × ${w} = ${p * w}. Square = ${s} × ${s} = ${s * s}. Unshaded = ${p * w} − ${s * s} = ${A} cm².`)) };
  }
  const n = l === 2 ? 3 : 4; let s; do { s = Array.from({ length: n }, () => R(2, 7)).sort((a, b) => a - b); } while (new Set(s).size < n);
  const T = s.reduce((a, b) => a + b, 0), sh = s.reduce((a, b) => a + b * b, 0), A = T * T - sh;
  return { key: `sq${n}-${s.join('-')}`, fig: sqFig(s, T, T), q: both(L => L.t(`Terdapat ${n} persegi berarsir di dalam sebuah persegi besar seperti gambar. Panjang sisi persegi berarsir berturut-turut ${s.join(' cm, ')} cm. Luas daerah yang tidak diarsir adalah ... cm².`, `There are ${n} shaded squares inside a big square, as shown. Their sides are ${s.join(' cm, ')} cm. What is the unshaded area in cm²?`)),
    o: NO(A, [sh, T * T, A / 2, A - s[0] * s[0]]), e: both(L => L.t(`Sisi persegi besar = ${s.join(' + ')} = ${T} cm, luasnya ${T} × ${T} = ${T * T}. Luas berarsir = ${s.map(x => x * x).join(' + ')} = ${sh}. Tidak diarsir = ${T * T} − ${sh} = ${A} cm².`, `Big square side = ${s.join(' + ')} = ${T} cm, area ${T} × ${T} = ${T * T}. Shaded = ${s.map(x => x * x).join(' + ')} = ${sh}. Unshaded = ${T * T} − ${sh} = ${A} cm².`)) };
});
// 4. Susunan
G('mtk', 'logika', [1, 2, 3], l => {
  const sets = [[['buku Matematika', 'IPA', 'IPS', 'Bahasa'], ['a Maths book', 'Science', 'Social Studies', 'Language']], [['Ani', 'Budi', 'Cici', 'Dodi', 'Eka'], ['Ani', 'Budi', 'Cici', 'Dodi', 'Eka']], [['bendera merah', 'kuning', 'hijau', 'biru'], ['a red flag', 'yellow', 'green', 'blue']]];
  const v = l === 1 ? pick(['3free', '3left']) : l === 2 ? pick(['3mid', '4free', '3notend']) : pick(['4adj', '4notend', '5free', '4nonadj']);
  const S = pick(sets), I = S[0], E = S[1];
  const tab = {
    '3free': [3, 6, ['Ada 3 × 2 × 1 = 6 cara.', 'There are 3 × 2 × 1 = 6 ways.'], 'tanpa syarat apa pun', 'with no rules'],
    '3left': [3, 2, ['Posisi kiri sudah tetap, 2 benda sisanya dapat ditukar: 2 × 1 = 2 cara.', 'The left spot is fixed; the other 2 can swap: 2 × 1 = 2 ways.'], `dengan ${I[0]} harus di paling kiri`, `with ${E[0]} always on the far left`],
    '3mid': [3, 4, ['Semua susunan 3 × 2 × 1 = 6. Susunan dengan benda itu di tengah = 2. Jadi 6 − 2 = 4 cara.', 'All arrangements: 3 × 2 × 1 = 6. With it in the middle: 2. So 6 − 2 = 4 ways.'], `dengan ${I[0]} tidak boleh di tengah`, `with ${E[0]} not in the middle`],
    '3notend': [3, 2, ['Benda itu harus di tengah, 2 sisanya bertukar di ujung: 2 cara.', 'It must be in the middle; the other 2 swap at the ends: 2 ways.'], `dengan ${I[0]} tidak boleh di ujung`, `with ${E[0]} not at either end`],
    '4free': [4, 24, ['4 × 3 × 2 × 1 = 24 cara.', '4 × 3 × 2 × 1 = 24 ways.'], 'tanpa syarat apa pun', 'with no rules'],
    '4adj': [4, 12, ['Anggap dua benda itu satu kelompok: 3 × 2 × 1 = 6 susunan, dan di dalam kelompok bisa ditukar (2). 6 × 2 = 12 cara.', 'Treat the two as one block: 3 × 2 × 1 = 6, and they can swap inside the block (2). 6 × 2 = 12 ways.'], `dengan ${I[0]} dan ${I[1]} harus bersebelahan`, `with ${E[0]} and ${E[1]} always side by side`],
    '4nonadj': [4, 12, ['Semua susunan 24, yang bersebelahan 12. Tidak bersebelahan = 24 − 12 = 12 cara.', 'All arrangements: 24; side by side: 12. Not side by side = 24 − 12 = 12 ways.'], `dengan ${I[0]} dan ${I[1]} tidak boleh bersebelahan`, `with ${E[0]} and ${E[1]} never side by side`],
    '4notend': [4, 12, ['Benda itu hanya boleh di posisi 2 atau 3 (2 pilihan), 3 benda lain disusun 3 × 2 × 1 = 6. 2 × 6 = 12 cara.', 'It can only go in place 2 or 3 (2 choices); the other 3 are arranged 3 × 2 × 1 = 6. 2 × 6 = 12 ways.'], `dengan ${I[0]} tidak boleh di ujung`, `with ${E[0]} not at either end`],
    '5free': [5, 120, ['5 × 4 × 3 × 2 × 1 = 120 cara.', '5 × 4 × 3 × 2 × 1 = 120 ways.'], 'tanpa syarat apa pun', 'with no rules'],
  }[v];
  const [n, ans, ex, ci, ce] = tab;
  const items = (A) => A.slice(0, n);
  const its = i => { const a = items(i); return a.length > 4 ? a.join(', ') : a.join(', '); };
  return { key: `perm-${v}-${sets.indexOf(S)}`, q: both(L => L.t(`${n} benda/anak (${its(I)}) akan disusun berjajar dalam satu baris ${ci}. Banyak cara menyusunnya adalah ....`, `${n} items/children (${its(E)}) are lined up in a row ${ce}. How many ways can they be arranged?`)),
    o: NO(ans, [ans * 2, ans / 2, n * (n - 1), ans + n, n * n].filter(Number.isInteger), L => L.t(' cara', ' ways')), e: { id: ex[0], en: ex[1] } };
});
// 5. Persamaan simbol
G('mtk', 'pola', [1, 2, 3], l => {
  if (l === 1) {
    const x = R(3, 15), y = R(2, 20);
    return { key: `sym1-${x}-${y}`, q: both(L => L.t(`Perhatikan:<br>● + ● = ${2 * x}<br>● + ■ = ${x + y}<br>Nilai ■ adalah ....`, `Look:<br>● + ● = ${2 * x}<br>● + ■ = ${x + y}<br>What is ■?`)),
      o: NO(y, [x, x + y, 2 * x - y > 0 ? 2 * x - y : y + 3]), e: both(L => L.t(`● = ${2 * x} : 2 = ${x}. ■ = ${x + y} − ${x} = ${y}.`, `● = ${2 * x} ÷ 2 = ${x}. ■ = ${x + y} − ${x} = ${y}.`)) };
  }
  if (l === 2) {
    let t, s, c; do { t = R(5, 20); s = R(5, 20); c = R(2, 15); } while (t + s - c <= 0);
    const s1 = t + s, s2 = t + s - c;
    return { key: `sym2-${t}-${s}-${c}`, q: both(L => L.t(`Perhatikan persamaan berikut:<br>▲ + ■ = ${s1}<br>■ + ▲ − ● = ${s2}<br>● + ▲ + ■ = ?<br>Bilangan pengganti tanda tanya adalah ....`, `Look at these equations:<br>▲ + ■ = ${s1}<br>■ + ▲ − ● = ${s2}<br>● + ▲ + ■ = ?<br>What number replaces the question mark?`)),
      o: NO(s1 + c, [s1 + s2, s1 + c - 1, s1 + c + 1, s1]), e: both(L => L.t(`Karena ▲ + ■ = ${s1}, maka ${s1} − ● = ${s2}, jadi ● = ${c}. ● + ▲ + ■ = ${c} + ${s1} = ${s1 + c}.`, `Since ▲ + ■ = ${s1}, we get ${s1} − ● = ${s2}, so ● = ${c}. ● + ▲ + ■ = ${c} + ${s1} = ${s1 + c}.`)) };
  }
  let a, b, c; do { a = R(3, 20); b = R(3, 20); c = R(3, 20); } while (a === b || b === c || a === c);
  const p = a + b, q = b + c, r = a + c;
  return { key: `sym3-${a}-${b}-${c}`, q: both(L => L.t(`Diketahui:<br>● + ■ = ${p}<br>■ + ▲ = ${q}<br>● + ▲ = ${r}<br>Nilai ● adalah ....`, `Given:<br>● + ■ = ${p}<br>■ + ▲ = ${q}<br>● + ▲ = ${r}<br>What is ●?`)),
    o: NO(a, [b, c, (p + q + r) / 2]), e: both(L => L.t(`Jumlahkan ketiganya: 2 × (● + ■ + ▲) = ${p + q + r}, jadi ● + ■ + ▲ = ${(p + q + r) / 2}. ● = ${(p + q + r) / 2} − (■ + ▲) = ${(p + q + r) / 2} − ${q} = ${a}.`, `Add all three: 2 × (● + ■ + ▲) = ${p + q + r}, so ● + ■ + ▲ = ${(p + q + r) / 2}. ● = ${(p + q + r) / 2} − (■ + ▲) = ${(p + q + r) / 2} − ${q} = ${a}.`)) };
});
// 6. Faktor
G('mtk', 'bilangan', [1, 2, 3], l => {
  if (l === 1 || l === 3) {
    const N = l === 1 ? pick([12, 16, 18, 20, 24, 28, 30, 36]) : pick([48, 60, 72, 84, 90, 96, 100, 120, 144, 180, 200]);
    const d = divs(N), list = []; for (let i = 1; i <= N; i++) if (N % i === 0) list.push(i);
    return { key: `fac${l}-${N}`, q: both(L => L.t(`Banyak faktor dari ${N} adalah ....`, `How many factors does ${N} have?`)), o: NO(d, [d - 1, d + 1, d - 2, d + 2]),
      e: both(L => L.t(`Faktor ${N}: ${list.join(', ')}. Jumlahnya ${d}.`, `Factors of ${N}: ${list.join(', ')}. That is ${d}.`)) };
  }
  const N = pick([2025, 720, 360, 900, 1200, 540, 2026 * 0 + 1800]);
  const fs = []; for (let i = 2; i < N; i++) if (N % i === 0) fs.push(i);
  const k = R(2, 5), chosen = []; const f2 = fs.filter(x => x > 4 && x < 400); while (chosen.length < k) { const x = pick(f2); if (!chosen.includes(x)) chosen.push(x); }
  const non = []; while (non.length < 6 - k) { const x = R(6, 300); if (N % x !== 0 && !non.includes(x)) non.push(x); }
  const all = [...chosen, ...non].sort((a, b) => a - b);
  return { key: `fac2-${N}-${all.join('.')}`, q: both(L => L.t(`Berapa banyak bilangan berikut yang merupakan faktor dari ${N}?<br><b class="box">${all.join('&nbsp;&nbsp; ')}</b>`, `How many of these numbers are factors of ${N}?<br><b class="box">${all.join('&nbsp;&nbsp; ')}</b>`)),
    o: NO(k, [k + 1, k - 1, k + 2, 6]), e: both(L => L.t(`Bagi ${N} dengan setiap bilangan. Yang habis membagi: ${chosen.sort((a, b) => a - b).join(', ')}. Jadi ada ${k}.`, `Divide ${N} by each number. Those that divide exactly: ${chosen.sort((a, b) => a - b).join(', ')}. So there are ${k}.`)) };
});
// 7. Sudut
function angFig(al, be) {
  const rad = d => d * Math.PI / 180, Ax = 190, Ay = 20, Fy = 190;
  const Bx = Ax - (Fy - Ay) * Math.tan(rad(al)), rho = rad(al + be - 90), QF = 62, Rx = Ax + QF / Math.tan(rho);
  const dx = -Math.cos(rho), dy = -Math.sin(rho), ux = Bx - Ax, uy = Fy - Ay;
  // Rx + t dx = Ax + s ux ; Fy + t dy = Ay + s uy
  const det = dx * (-uy) - (-ux) * dy, t = ((Ax - Rx) * (-uy) - (-ux) * (Ay - Fy)) / det;
  const Px = Rx + t * dx, Py = Fy + t * dy, Ex = Rx + (t + 45) * dx, Ey = Fy + (t + 45) * dy;
  const W = Rx + 70;
  return `<svg class="qfig" viewBox="${Math.min(0, Ex - 10)} 0 ${W - Math.min(0, Ex - 10)} 215" style="max-width:${Math.round(W)}px">
<line x1="${Bx - 15}" y1="${Fy}" x2="${Rx + 55}" y2="${Fy}" class="ln"/><line x1="${Bx}" y1="${Fy}" x2="${Ax}" y2="${Ay}" class="ln"/><line x1="${Ax}" y1="${Ay}" x2="${Ax}" y2="${Fy}" class="ln"/>
<line x1="${Ex}" y1="${Ey}" x2="${Rx}" y2="${Fy}" class="ln"/><polyline points="${Ax},${Fy - 10} ${Ax + 10},${Fy - 10} ${Ax + 10},${Fy}" class="ln thin"/>
<text x="${Ax - 4}" y="${Ay + 56}" text-anchor="end" class="lb" style="font-size:13px">${al}°</text><text x="${Px - 10}" y="${Py + 5}" text-anchor="end" class="lb">${be}°</text><text x="${Rx + 14}" y="${Fy - 10}" class="lb">x°</text></svg>`;
}
G('mtk', 'geometri', [1, 2, 3], l => {
  if (l === 1) {
    const a = R(30, 80), b = R(30, 150 - a), c = 180 - a - b;
    return { key: `ang1-${a}-${b}`, q: both(L => L.t(`Pada segitiga ABC, besar sudut A = ${a}° dan sudut B = ${b}°. Besar sudut C adalah ....`, `In triangle ABC, angle A = ${a}° and angle B = ${b}°. What is angle C?`)),
      o: NO(c, [a + b, 360 - a - b, c + 10, 90 - a > 0 ? 90 - a : c - 10], '°'), e: both(L => L.t(`Jumlah sudut segitiga 180°. C = 180° − ${a}° − ${b}° = ${c}°.`, `Angles in a triangle add to 180°. C = 180° − ${a}° − ${b}° = ${c}°.`)) };
  }
  if (l === 2) {
    const a = R(20, 70), c = 90 - a, x = 180 - c;
    return { key: `ang2-${a}`, q: both(L => L.t(`Segitiga PQR siku-siku di Q. Besar sudut P = ${a}°. Sisi QR diperpanjang melewati R. Besar sudut luar di R adalah ....`, `Triangle PQR has a right angle at Q. Angle P = ${a}°. Side QR is extended beyond R. What is the exterior angle at R?`)),
      o: NO(x, [c, 180 - a, 90 + c, x + 10], '°'), e: both(L => L.t(`Sudut R di dalam = 180° − 90° − ${a}° = ${c}°. Sudut luar = 180° − ${c}° = ${x}° (sama dengan 90° + ${a}°).`, `Interior angle R = 180° − 90° − ${a}° = ${c}°. Exterior angle = 180° − ${c}° = ${x}° (equal to 90° + ${a}°).`)) };
  }
  let al, be; do { al = R(25, 45); be = R(95, 115); } while (al + be - 90 < 30 || al + be - 90 > 65);
  const Q = 180 - al - be, Rr = 90 - Q, x = 180 - Rr;
  return { key: `ang3-${al}-${be}`, fig: angFig(al, be), q: both(L => L.t(`Berapa nilai <i>x</i> pada gambar berikut? (Garis tegak membentuk sudut siku-siku dengan garis dasar.)`, `What is the value of <i>x</i> in the figure? (The upright line is at a right angle to the base.)`)),
    o: NO(x, [Rr, 180 - be, x + 5, x - 5, 360 - al - be]),
    e: both(L => L.t(`Pada segitiga kecil di atas: sudut ${al}°, sudut ${be}° (bertolak belakang), sehingga sudut ketiga = 180° − ${al}° − ${be}° = ${Q}°. Pada segitiga di bawah: ${Q}° + 90° + sudut dalam = 180°, jadi sudut dalam = ${Rr}°. Maka <i>x</i> = 180° − ${Rr}° = ${x}°.`, `In the small top triangle: ${al}° and ${be}° (vertically opposite), so the third angle = 180° − ${al}° − ${be}° = ${Q}°. In the lower triangle: ${Q}° + 90° + inner angle = 180°, so the inner angle = ${Rr}°. So <i>x</i> = 180° − ${Rr}° = ${x}°.`)) };
});
// 8. Kaki dan mata
G('mtk', 'cerita', [1, 2, 3], l => {
  if (l === 1) {
    const a = R(3, 15), b = R(2, 12), K = 2 * a + 4 * b;
    return { key: `leg1-${a}-${b}`, q: both(L => L.t(`Di kandang Pak Dedi ada ${a} ekor ayam dan ${b} ekor kambing. Jumlah seluruh kaki hewan adalah ....`, `Mr Dedi's farm has ${a} chickens and ${b} goats. How many legs are there altogether?`)),
      o: NO(K, [2 * (a + b), 4 * (a + b), 2 * b + 4 * a, K + 2]), e: both(L => L.t(`Ayam berkaki 2, kambing 4. ${a} × 2 + ${b} × 4 = ${2 * a} + ${4 * b} = ${K}.`, `Chickens have 2 legs, goats 4. ${a} × 2 + ${b} × 4 = ${2 * a} + ${4 * b} = ${K}.`)) };
  }
  if (l === 2) {
    let g, d; do { g = R(5, 25); d = R(5, 25); } while (g === d);
    const M = 2 * (g + d), K = 4 * g + 2 * d, ask = pick(['diff', 'goat']);
    const ans = ask === 'diff' ? Math.abs(g - d) : g;
    return { key: `leg2-${g}-${d}-${ask}`, q: both(L => L.t(`Pak Dedi memelihara kambing dan bebek. Jumlah kaki seluruh hewan ${K} dan jumlah mata seluruh hewan ${M}. ${ask === 'diff' ? 'Selisih banyaknya kambing dan bebek' : 'Banyak kambing'} adalah ....`, `Mr Dedi keeps goats and ducks. All the animals have ${K} legs and ${M} eyes altogether. ${ask === 'diff' ? 'What is the difference between the number of goats and ducks?' : 'How many goats are there?'}`)),
      o: NO(ans, ask === 'diff' ? [g + d, g, d, ans + 2] : [d, g + d, g - 1, g + 2]),
      e: both(L => L.t(`Setiap hewan punya 2 mata → ${M} : 2 = ${g + d} ekor. Jika semua bebek: ${2 * (g + d)} kaki. Kelebihan ${K} − ${2 * (g + d)} = ${K - 2 * (g + d)} kaki berasal dari kambing (2 kaki tambahan tiap ekor) → kambing = ${g}, bebek = ${d}.${ask === 'diff' ? ` Selisih = ${Math.abs(g - d)}.` : ''}`, `Each animal has 2 eyes → ${M} ÷ 2 = ${g + d} animals. If all were ducks: ${2 * (g + d)} legs. The extra ${K} − ${2 * (g + d)} = ${K - 2 * (g + d)} legs come from goats (2 extra each) → goats = ${g}, ducks = ${d}.${ask === 'diff' ? ` Difference = ${Math.abs(g - d)}.` : ''}`)) };
  }
  const c = R(4, 15), m = R(2, 6), g = c + m, K = 2 * c + 4 * g;
  return { key: `leg3-${c}-${m}`, q: both(L => L.t(`Di sebuah peternakan, banyak kambing ${m} ekor lebih banyak daripada banyak ayam. Jumlah seluruh kaki ayam dan kambing adalah ${K}. Banyak ayam adalah ....`, `On a farm there are ${m} more goats than chickens. The chickens and goats have ${K} legs altogether. How many chickens are there?`)),
    o: NO(c, [g, c + 1, c - 1, (K / 6)].map(Math.round)), e: both(L => L.t(`Misal ayam = <i>n</i>, kambing = <i>n</i> + ${m}. Kaki: 2<i>n</i> + 4(<i>n</i> + ${m}) = 6<i>n</i> + ${4 * m} = ${K}. 6<i>n</i> = ${K - 4 * m}, <i>n</i> = ${c}.`, `Let chickens = <i>n</i>, goats = <i>n</i> + ${m}. Legs: 2<i>n</i> + 4(<i>n</i> + ${m}) = 6<i>n</i> + ${4 * m} = ${K}. 6<i>n</i> = ${K - 4 * m}, <i>n</i> = ${c}.`)) };
});
// 9. Bilangan prima
G('mtk', 'bilangan', [1, 2, 3], l => {
  if (l === 1) {
    const N = R(12, 30), ps = []; for (let i = 2; i < N; i++) if (isP(i)) ps.push(i);
    return { key: `pr1-${N}`, q: both(L => L.t(`Banyak bilangan prima yang kurang dari ${N} adalah ....`, `How many prime numbers are less than ${N}?`)), o: NO(ps.length, [ps.length + 1, ps.length - 1, ps.length + 2]),
      e: both(L => L.t(`Bilangan prima < ${N}: ${ps.join(', ')} (ada ${ps.length}). Ingat, 1 bukan bilangan prima.`, `Primes below ${N}: ${ps.join(', ')} (${ps.length} of them). Remember 1 is not prime.`)) };
  }
  if (l === 2) {
    const a = R(10, 40), b = a + R(10, 20), ps = []; for (let i = a + 1; i < b; i++) if (isP(i)) ps.push(i);
    const s = ps.reduce((x, y) => x + y, 0);
    if (!ps.length) return null;
    return { key: `pr2-${a}-${b}`, q: both(L => L.t(`Jumlah semua bilangan prima di antara ${a} dan ${b} adalah ....`, `What is the sum of all prime numbers between ${a} and ${b}?`)), o: NO(s, [s + 2, s - 2, s + ps[0], s - ps[ps.length - 1]]),
      e: both(L => L.t(`Bilangan prima di antara ${a} dan ${b}: ${ps.join(', ')}. Jumlahnya ${ps.join(' + ')} = ${s}.`, `Primes between ${a} and ${b}: ${ps.join(', ')}. Sum: ${ps.join(' + ')} = ${s}.`)) };
  }
  const P = [11, 13, 17, 19, 23, 29, 31]; let p, q; do { p = pick(P); q = pick(P); } while (p >= q);
  return { key: `pr3-${p}-${q}`, q: both(L => L.t(`Hasil kali dua bilangan prima adalah ${p * q}. Jumlah kedua bilangan prima tersebut adalah ....`, `The product of two prime numbers is ${p * q}. What is their sum?`)), o: NO(p + q, [p + q + 2, p + q - 2, p + q + 6, q - p]),
    e: both(L => L.t(`Coba bagi ${p * q} dengan bilangan prima: ${p * q} = ${p} × ${q}. Jumlahnya ${p} + ${q} = ${p + q}.`, `Try dividing ${p * q} by primes: ${p * q} = ${p} × ${q}. Sum = ${p} + ${q} = ${p + q}.`)) };
});
// 10. KPK & FPB
G('mtk', 'bilangan', [1, 2, 3], l => {
  if (l === 1) {
    let a, b; do { a = R(2, 12); b = R(2, 12); } while (a === b || lcm(a, b) === a * b && a * b > 60);
    const k = lcm(a, b);
    return { key: `kpk1-${a}-${b}`, q: both(L => L.t(`KPK (Kelipatan Persekutuan Terkecil) dari ${a} dan ${b} adalah ....`, `What is the LCM (lowest common multiple) of ${a} and ${b}?`)), o: NO(k, [a * b, gcd(a, b), k * 2, a + b]),
      e: both(L => L.t(`Kelipatan ${a}: ${[1, 2, 3, 4, 5, 6].map(i => a * i).join(', ')}, ... Kelipatan ${b}: ${[1, 2, 3, 4, 5, 6].map(i => b * i).join(', ')}, ... Yang sama dan terkecil adalah ${k}.`, `Multiples of ${a}: ${[1, 2, 3, 4, 5, 6].map(i => a * i).join(', ')}, ... Multiples of ${b}: ${[1, 2, 3, 4, 5, 6].map(i => b * i).join(', ')}, ... The smallest common one is ${k}.`)) };
  }
  if (l === 2) {
    let a, b, k; do { a = R(2, 9); b = R(2, 10); k = lcm(a, b); } while (a === b || k > 27 || k === a || k === b);
    const d0 = R(1, 3);
    return { key: `kpk2-${a}-${b}-${d0}`, q: both(L => L.t(`Ani berenang setiap ${a} hari sekali, sedangkan Budi setiap ${b} hari sekali. Mereka berenang bersama pada tanggal ${d0} Januari. Mereka akan berenang bersama lagi pada tanggal ... Januari.`, `Ani goes swimming every ${a} days and Budi every ${b} days. They swim together on ${d0} January. On what date in January will they next swim together?`)),
      o: NO(d0 + k, [d0 + a * b > 31 ? d0 + k + a : d0 + a * b, d0 + k + 1, d0 + k - 1, d0 + a + b]),
      e: both(L => L.t(`Mereka bertemu lagi setelah KPK(${a}, ${b}) = ${k} hari. ${d0} + ${k} = ${d0 + k} Januari.`, `They meet again after LCM(${a}, ${b}) = ${k} days. ${d0} + ${k} = ${d0 + k} January.`)) };
  }
  if (Math.random() < .5) {
    let g, x, y; do { g = R(4, 12); x = R(2, 7); y = R(2, 7); } while (gcd(x, y) !== 1 || x === y);
    const A = g * x, B = g * y;
    return { key: `fpb3-${A}-${B}`, q: both(L => L.t(`Bu Rina memiliki ${A} apel dan ${B} jeruk. Ia ingin memasukkan semua buah ke dalam keranjang sebanyak-banyaknya dengan isi setiap keranjang sama (jumlah apel sama dan jumlah jeruk sama). Banyak apel di setiap keranjang adalah ....`, `Mrs Rina has ${A} apples and ${B} oranges. She wants to put all of them into as many baskets as possible, each basket holding the same number of apples and the same number of oranges. How many apples go in each basket?`)),
      o: NO(x, [g, y, x + 1, A / 2].filter(Number.isInteger)), e: both(L => L.t(`Banyak keranjang = FPB(${A}, ${B}) = ${g}. Apel tiap keranjang = ${A} : ${g} = ${x}.`, `Number of baskets = GCF(${A}, ${B}) = ${g}. Apples per basket = ${A} ÷ ${g} = ${x}.`)) };
  }
  let a, b, c, k; do { a = pick([10, 12, 15, 20, 30]); b = pick([12, 15, 20, 25, 40, 45]); c = pick([18, 20, 24, 30, 60]); k = lcm(lcm(a, b), c); } while (a === b || b === c || a === c || k > 360 || k < 60);
  const st = pick([420, 450, 480]);
  return { key: `kpk3-${a}-${b}-${c}`, q: both(L => L.t(`Tiga lampu berkedip bersama pada pukul ${tm(st, L)}. Lampu merah berkedip setiap ${a} menit, kuning setiap ${b} menit, dan hijau setiap ${c} menit. Ketiganya akan berkedip bersama lagi pada pukul ....`, `Three lights flash together at ${tm(st, L)}. Red flashes every ${a} minutes, yellow every ${b} minutes and green every ${c} minutes. When will all three flash together again?`)),
    o: TMO(st + k, [st + lcm(a, b), st + a + b + c, st + k + 30]), e: both(L => L.t(`KPK(${a}, ${b}, ${c}) = ${k} menit. ${tm(st, L)} + ${k} menit = ${tm(st + k, L)}.`, `LCM(${a}, ${b}, ${c}) = ${k} minutes. ${tm(st, L)} + ${k} min = ${tm(st + k, L)}.`)) };
});
// 11. Pecahan
G('mtk', 'pecahan', [1, 2, 3], l => {
  if (l === 1) {
    const q = pick([2, 3, 4, 5, 6, 8]), p = R(1, q - 1), N = q * R(3, 12), ans = N / q * p;
    return { key: `frc1-${p}-${q}-${N}`, q: both(L => L.t(`Nilai dari ${fr(p, q)} × ${N} adalah ....`, `What is ${fr(p, q)} × ${N}?`)), o: NO(ans, [N / q, N - ans, ans + p, N * p]),
      e: both(L => L.t(`${N} : ${q} = ${N / q}, lalu × ${p} = ${ans}.`, `${N} ÷ ${q} = ${N / q}, then × ${p} = ${ans}.`)) };
  }
  if (l === 2) {
    const [a, b] = pick([[3, 4], [2, 5], [3, 6], [4, 6], [2, 3], [4, 5]]), N = lcm(a, b) * R(2, 6), s = N - N / a - N / b;
    return { key: `frc2-${a}-${b}-${N}`, q: both(L => L.t(`Ibu membuat ${N} kue. Sebanyak ${fr(1, a)} bagian diberikan kepada tetangga dan ${fr(1, b)} bagian dimakan bersama keluarga. Sisa kue adalah ....`, `Mum bakes ${N} cakes. She gives ${fr(1, a)} of them to the neighbours and the family eats ${fr(1, b)}. How many cakes are left?`)),
      o: NO(s, [N / a + N / b, N - N / a, N - N / b, s + 2]), e: both(L => L.t(`Untuk tetangga: ${N} : ${a} = ${N / a}. Dimakan: ${N} : ${b} = ${N / b}. Sisa = ${N} − ${N / a} − ${N / b} = ${s}.`, `Neighbours: ${N} ÷ ${a} = ${N / a}. Eaten: ${N} ÷ ${b} = ${N / b}. Left = ${N} − ${N / a} − ${N / b} = ${s}.`)) };
  }
  const a = pick([2, 3, 4, 5]), b = pick([2, 3, 4]), k = R(2, 6), T = a * b * k, rem = k * (a - 1) * (b - 1);
  return { key: `frc3-${a}-${b}-${k}`, q: both(L => L.t(`Pada hari pertama Sinta membaca ${fr(1, a)} bagian buku. Pada hari kedua ia membaca ${fr(1, b)} dari sisanya. Ternyata masih tersisa ${rem} halaman. Tebal buku itu adalah ... halaman.`, `On day one Sinta reads ${fr(1, a)} of a book. On day two she reads ${fr(1, b)} of what is left. There are still ${rem} pages left. How many pages does the book have?`)),
    o: NO(T, [rem * 2, rem + T / a, T + a * b, Math.round(rem * b / (b - 1))]),
    e: both(L => L.t(`Setelah hari pertama sisa ${fr(a - 1, a)}. Hari kedua dibaca ${fr(1, b)} dari sisa, jadi tersisa ${fr(b - 1, b)} × ${fr(a - 1, a)} = ${fr((a - 1) * (b - 1), a * b)} buku = ${rem} halaman. Buku = ${rem} × ${a * b} : ${(a - 1) * (b - 1)} = ${T} halaman.`, `After day one ${fr(a - 1, a)} is left. Day two she reads ${fr(1, b)} of that, leaving ${fr(b - 1, b)} × ${fr(a - 1, a)} = ${fr((a - 1) * (b - 1), a * b)} of the book = ${rem} pages. Book = ${rem} × ${a * b} ÷ ${(a - 1) * (b - 1)} = ${T} pages.`)) };
});
// 12. Keliling & luas
G('mtk', 'geometri', [1, 2, 3], l => {
  if (l === 1) {
    const p = R(5, 25), w = R(3, p);
    const ask = pick(['L', 'K']); const ans = ask === 'L' ? p * w : 2 * (p + w);
    return { key: `rect1-${p}-${w}-${ask}`, q: both(L => L.t(`Sebuah kebun berbentuk persegi panjang dengan panjang ${p} m dan lebar ${w} m. ${ask === 'L' ? 'Luas' : 'Keliling'} kebun adalah ....`, `A garden is a rectangle ${p} m long and ${w} m wide. What is its ${ask === 'L' ? 'area' : 'perimeter'}?`)),
      o: NO(ans, ask === 'L' ? [2 * (p + w), p + w, p * w + p] : [p * w, p + w, 2 * p + w], ask === 'L' ? ' m²' : ' m'),
      e: both(L => ask === 'L' ? L.t(`Luas = panjang × lebar = ${p} × ${w} = ${ans} m².`, `Area = length × width = ${p} × ${w} = ${ans} m².`) : L.t(`Keliling = 2 × (panjang + lebar) = 2 × (${p} + ${w}) = ${ans} m.`, `Perimeter = 2 × (length + width) = 2 × (${p} + ${w}) = ${ans} m.`)) };
  }
  if (l === 2) {
    const p = R(6, 20), w = R(3, p - 1), A = p * w, K = 2 * (p + w);
    return { key: `rect2-${p}-${w}`, q: both(L => L.t(`Luas sebuah persegi panjang ${A} cm² dan panjangnya ${p} cm. Keliling persegi panjang itu adalah ....`, `A rectangle has an area of ${A} cm² and a length of ${p} cm. What is its perimeter?`)),
      o: NO(K, [p + w, A / 2, 2 * p + w, K + 4], ' cm'), e: both(L => L.t(`Lebar = ${A} : ${p} = ${w} cm. Keliling = 2 × (${p} + ${w}) = ${K} cm.`, `Width = ${A} ÷ ${p} = ${w} cm. Perimeter = 2 × (${p} + ${w}) = ${K} cm.`)) };
  }
  let s, w; do { s = R(6, 16); w = pick([2, 3, 4, 6, 8, 9, 12]); } while ((s * s) % w || w >= s);
  const len = s * s / w;
  return { key: `rect3-${s}-${w}`, q: both(L => L.t(`Keliling sebuah persegi adalah ${4 * s} cm. Sebuah persegi panjang memiliki luas yang sama dengan persegi itu dan lebarnya ${w} cm. Panjang persegi panjang tersebut adalah ....`, `A square has a perimeter of ${4 * s} cm. A rectangle has the same area as the square and is ${w} cm wide. How long is the rectangle?`)),
    o: NO(len, [s, 2 * s - w, s * s, len + w], ' cm'), e: both(L => L.t(`Sisi persegi = ${4 * s} : 4 = ${s} cm, luasnya ${s} × ${s} = ${s * s} cm². Panjang = ${s * s} : ${w} = ${len} cm.`, `Square side = ${4 * s} ÷ 4 = ${s} cm, area ${s} × ${s} = ${s * s} cm². Length = ${s * s} ÷ ${w} = ${len} cm.`)) };
});
// 13. Waktu
G('mtk', 'cerita', [1, 2, 3], l => {
  if (l === 1) {
    const st = R(13, 20) * 30 + pick([0, 15]), d = pick([25, 35, 40, 45, 50, 55, 70, 85]);
    return { key: `time1-${st}-${d}`, q: both(L => L.t(`Dito mulai belajar pukul ${tm(st, L)} selama ${d} menit. Dito selesai belajar pukul ....`, `Dito starts studying at ${tm(st, L)} for ${d} minutes. What time does he finish?`)),
      o: TMO(st + d, [st + d + 10, st + d - 10, st + 100 - (d < 60 ? 40 : 0)]), e: both(L => L.t(`${tm(st, L)} + ${d} menit = ${tm(st + d, L)}.`, `${tm(st, L)} + ${d} minutes = ${tm(st + d, L)}.`)) };
  }
  if (l === 2) {
    const st = R(14, 22) * 30 + R(0, 5) * 5, d = R(14, 40) * 5;
    return { key: `time2-${st}-${d}`, q: both(L => L.t(`Kereta berangkat pukul ${tm(st, L)} dan tiba pukul ${tm(st + d, L)} pada hari yang sama. Lama perjalanan kereta adalah ... menit.`, `A train leaves at ${tm(st, L)} and arrives at ${tm(st + d, L)} the same day. How many minutes is the journey?`)),
      o: NO(d, [d + 60, d - 40, d + 40, d - 60].filter(x => x > 0)), e: both(L => L.t(`Dari ${tm(st, L)} ke ${tm(st + d, L)} = ${Math.floor(d / 60)} jam ${d % 60} menit = ${d} menit.`, `From ${tm(st, L)} to ${tm(st + d, L)} = ${Math.floor(d / 60)} h ${d % 60} min = ${d} minutes.`)) };
  }
  const en = R(24, 40) * 30 + R(0, 5) * 5, h = R(1, 2), m = R(1, 11) * 5, d = h * 60 + m;
  return { key: `time3-${en}-${d}`, q: both(L => L.t(`Sebuah film berdurasi ${h} jam ${m} menit dan selesai pukul ${tm(en, L)}. Film itu dimulai pukul ....`, `A film lasts ${h} hours ${m} minutes and ends at ${tm(en, L)}. What time did it start?`)),
    o: TMO(en - d, [en - d + 60, en - d - 60 > 0 ? en - d - 60 : en - d + 30, en - h * 60 + m]), e: both(L => L.t(`${tm(en, L)} dikurangi ${h} jam = ${tm(en - h * 60, L)}, lalu dikurangi ${m} menit = ${tm(en - d, L)}.`, `${tm(en, L)} minus ${h} h = ${tm(en - h * 60, L)}, then minus ${m} min = ${tm(en - d, L)}.`)) };
});
// 14. Pola bilangan
G('mtk', 'pola', [1, 2, 3], l => {
  if (l === 1) {
    const a = R(1, 20), d = R(2, 9), s = [0, 1, 2, 3, 4].map(i => a + i * d);
    return { key: `seq1-${a}-${d}`, q: both(L => L.t(`Bilangan berikutnya dari pola ${s.join(', ')}, ... adalah ....`, `What comes next in the pattern ${s.join(', ')}, ...?`)), o: NO(a + 5 * d, [a + 6 * d, a + 5 * d + 1, a + 4 * d + 2 * d - 2]),
      e: both(L => L.t(`Setiap suku bertambah ${d}. ${s[4]} + ${d} = ${a + 5 * d}.`, `Each term goes up by ${d}. ${s[4]} + ${d} = ${a + 5 * d}.`)) };
  }
  if (l === 2) {
    const a = R(2, 15), d = R(3, 8), n = R(15, 50), v = a + (n - 1) * d;
    return { key: `seq2-${a}-${d}-${n}`, q: both(L => L.t(`Perhatikan pola: ${[0, 1, 2, 3].map(i => a + i * d).join(', ')}, ... Suku ke-${n} dari pola tersebut adalah ....`, `Look at the pattern: ${[0, 1, 2, 3].map(i => a + i * d).join(', ')}, ... What is term number ${n}?`)),
      o: NO(v, [a + n * d, n * d, v - d + 1, v + 2]), e: both(L => L.t(`Suku ke-${n} = suku pertama + (${n} − 1) × beda = ${a} + ${n - 1} × ${d} = ${v}.`, `Term ${n} = first term + (${n} − 1) × difference = ${a} + ${n - 1} × ${d} = ${v}.`)) };
  }
  const v = pick(['sum', 'match', 'sq']);
  if (v === 'sum') {
    const n = pick([20, 24, 30, 40, 50, 60, 100]), s = n * (n + 1) / 2;
    return { key: `seq3s-${n}`, q: both(L => L.t(`Hasil dari 1 + 2 + 3 + ... + ${n} adalah ....`, `What is 1 + 2 + 3 + ... + ${n}?`)), o: NO(s, [n * n / 2, s + n, n * (n - 1) / 2, s - 1]),
      e: both(L => L.t(`Pasangkan suku awal dan akhir: 1 + ${n} = ${n + 1}, 2 + ${n - 1} = ${n + 1}, ... Ada ${n} : 2 = ${n / 2} pasangan. ${n / 2} × ${n + 1} = ${L.n(s)}.`, `Pair first and last: 1 + ${n} = ${n + 1}, 2 + ${n - 1} = ${n + 1}, ... There are ${n} ÷ 2 = ${n / 2} pairs. ${n / 2} × ${n + 1} = ${L.n(s)}.`)) };
  }
  if (v === 'match') {
    const n = R(8, 25), s = 3 * n + 1;
    return { key: `seq3m-${n}`, q: both(L => L.t(`Batang korek api disusun membentuk persegi berderet. 1 persegi butuh 4 batang, 2 persegi butuh 7 batang, 3 persegi butuh 10 batang. Banyak batang untuk ${n} persegi berderet adalah ....`, `Matchsticks form squares in a row. 1 square uses 4 sticks, 2 squares use 7, 3 squares use 10. How many sticks for ${n} squares in a row?`)),
      o: NO(s, [4 * n, 3 * n, s + 3, 4 * n - 1]), e: both(L => L.t(`Batang pertama 1, lalu setiap persegi menambah 3 batang. ${n} persegi = 3 × ${n} + 1 = ${s}.`, `Start with 1 stick, then each square adds 3. ${n} squares = 3 × ${n} + 1 = ${s}.`)) };
  }
  const n = R(9, 20);
  return { key: `seq3q-${n}`, q: both(L => L.t(`Pola bilangan: 1, 4, 9, 16, 25, ... Suku ke-${n} adalah ....`, `Pattern: 1, 4, 9, 16, 25, ... What is term number ${n}?`)), o: NO(n * n, [2 * n, n * n + n, (n - 1) * (n - 1), n * n + 1]),
    e: both(L => L.t(`Pola bilangan persegi: suku ke-<i>n</i> = <i>n</i> × <i>n</i>. ${n} × ${n} = ${n * n}.`, `Square numbers: term <i>n</i> = <i>n</i> × <i>n</i>. ${n} × ${n} = ${n * n}.`)) };
});
// 15. Umur
G('mtk', 'cerita', [1, 2, 3], l => {
  if (l === 1) {
    const c = R(6, 11), k = R(3, 5), f = c * k;
    return { key: `age1-${c}-${k}`, q: both(L => L.t(`Umur Raka ${c} tahun. Umur ayahnya ${k} kali umur Raka. Selisih umur ayah dan Raka adalah ... tahun.`, `Raka is ${c} years old. His father is ${k} times as old. What is the difference in their ages (in years)?`)),
      o: NO(f - c, [f, f + c, c * (k - 2), f - c + 1]), e: both(L => L.t(`Umur ayah = ${k} × ${c} = ${f}. Selisih = ${f} − ${c} = ${f - c} tahun.`, `Father = ${k} × ${c} = ${f}. Difference = ${f} − ${c} = ${f - c} years.`)) };
  }
  if (l === 2) {
    const y = R(5, 12), d = R(2, 8), o = y + d, S = o + y;
    return { key: `age2-${y}-${d}`, q: both(L => L.t(`Jumlah umur kakak dan adik ${S} tahun. Kakak ${d} tahun lebih tua daripada adik. Umur kakak adalah ... tahun.`, `An older and younger sibling\'s ages add up to ${S}. The older one is ${d} years older. How old is the older sibling?`)),
      o: NO(o, [y, S - d, S / 2, o + 1].map(Math.round)), e: both(L => L.t(`Kakak = (jumlah + selisih) : 2 = (${S} + ${d}) : 2 = ${o} tahun.`, `Older = (sum + difference) ÷ 2 = (${S} + ${d}) ÷ 2 = ${o} years.`)) };
  }
  const C = R(6, 14), n = R(3, 15), F = 2 * C + n;
  return { key: `age3-${C}-${n}`, q: both(L => L.t(`Sekarang umur ayah ${F} tahun dan umur Tia ${C} tahun. Berapa tahun lagi umur ayah tepat 2 kali umur Tia?`, `Dad is ${F} and Tia is ${C}. In how many years will Dad be exactly twice Tia\'s age?`)),
    o: NO(n, [F - C, n + 2, n - 2, F - 2 * C + C]), e: both(L => L.t(`Selisih umur selalu ${F - C} tahun. Saat ayah 2 kali umur Tia, umur Tia = selisihnya = ${F - C}. Jadi ${F - C} − ${C} = ${n} tahun lagi.`, `The age gap is always ${F - C}. When Dad is twice Tia\'s age, Tia\'s age equals the gap = ${F - C}. So ${F - C} − ${C} = ${n} years.`)) };
});
// 16. Rata-rata
G('mtk', 'cerita', [1, 2, 3], l => {
  if (l <= 2) {
    const n = l === 1 ? 3 : R(4, 5); let v, s; do { v = Array.from({ length: n }, () => R(l === 1 ? 5 : 60, l === 1 ? 20 : 100)); s = v.reduce((a, b) => a + b, 0); } while (s % n);
    const avg = s / n;
    return { key: `avg${l}-${v.join('.')}`, q: both(L => L.t(`Nilai ulangan Mira: ${v.join(', ')}. Rata-rata nilai Mira adalah ....`, `Mira\'s test scores are ${v.join(', ')}. What is her average score?`)), o: NO(avg, [avg + 2, avg - 2, Math.max(...v), s]),
      e: both(L => L.t(`Jumlah = ${v.join(' + ')} = ${s}. Rata-rata = ${s} : ${n} = ${avg}.`, `Total = ${v.join(' + ')} = ${s}. Average = ${s} ÷ ${n} = ${avg}.`)) };
  }
  const n = R(3, 5), a = R(70, 84), b = a + R(1, 3), need = (n + 1) * b - n * a;
  if (need > 100) return null;
  return { key: `avg3-${n}-${a}-${b}`, q: both(L => L.t(`Rata-rata ${n} kali ulangan Bima adalah ${a}. Agar rata-rata ${n + 1} kali ulangan menjadi ${b}, nilai ulangan berikutnya harus ....`, `Bima\'s average over ${n} tests is ${a}. To make his average over ${n + 1} tests ${b}, what must he score on the next test?`)),
    o: NO(need, [b, b + (b - a), need - 5, need + 5].filter(x => x <= 100)), e: both(L => L.t(`Jumlah sekarang = ${n} × ${a} = ${n * a}. Jumlah yang dibutuhkan = ${n + 1} × ${b} = ${(n + 1) * b}. Nilai berikutnya = ${(n + 1) * b} − ${n * a} = ${need}.`, `Current total = ${n} × ${a} = ${n * a}. Needed total = ${n + 1} × ${b} = ${(n + 1) * b}. Next score = ${(n + 1) * b} − ${n * a} = ${need}.`)) };
});
// 17. Operasi hitung
G('mtk', 'bilangan', [1, 2, 3], l => {
  if (l === 1) {
    const a = R(10, 60), b = R(2, 9), c = R(2, 9), v = a + b * c;
    return { key: `ops1-${a}-${b}-${c}`, q: both(L => L.t(`Hasil dari ${a} + ${b} × ${c} adalah ....`, `What is ${a} + ${b} × ${c}?`)), o: NO(v, [(a + b) * c, a + b + c, v + 1]),
      e: both(L => L.t(`Kali dikerjakan lebih dulu daripada tambah: ${b} × ${c} = ${b * c}, lalu ${a} + ${b * c} = ${v}.`, `Multiply before adding: ${b} × ${c} = ${b * c}, then ${a} + ${b * c} = ${v}.`)) };
  }
  if (l === 2) {
    const c = R(3, 9), b = c * R(4, 15), d = R(2, 6), a = R(b / c * d + 20, 300), v = a - b / c * d;
    return { key: `ops2-${a}-${b}-${c}-${d}`, q: both(L => L.t(`Hasil dari ${a} − ${b} : ${c} × ${d} adalah ....`, `What is ${a} − ${b} ÷ ${c} × ${d}?`)), o: NO(v, [Math.round((a - b) / c * d), a - b / (c * d) | 0, v + d, v - c].filter(x => x > 0)),
      e: both(L => L.t(`Bagi dan kali dikerjakan dulu dari kiri: ${b} : ${c} = ${b / c}, × ${d} = ${b / c * d}. Lalu ${a} − ${b / c * d} = ${v}.`, `Divide and multiply first, left to right: ${b} ÷ ${c} = ${b / c}, × ${d} = ${b / c * d}. Then ${a} − ${b / c * d} = ${v}.`)) };
  }
  const n = R(40, 120), v = n % 2 ? (n + 1) / 2 : -n / 2;
  if (v < 0) {
    return { key: `ops3-${n}`, q: both(L => L.t(`Hasil dari 2 − 4 + 6 − 8 + ... + ${2 * n - 2} − ${2 * n} adalah ....`, `What is 2 − 4 + 6 − 8 + ... + ${2 * n - 2} − ${2 * n}?`)), o: [n, 0, n * 2].map(x => both(L => L.n(x))).concat([]).length ? [both(L => '−' + L.n(n)), both(L => L.n(n)), both(L => L.n(0)), both(L => '−' + L.n(2 * n))] : [],
      e: both(L => L.t(`Kelompokkan berpasangan: (2 − 4) + (6 − 8) + ... = (−2) × ${n / 2} pasangan = −${n}.`, `Group in pairs: (2 − 4) + (6 − 8) + ... = (−2) × ${n / 2} pairs = −${n}.`)) };
  }
  return { key: `ops3o-${n}`, q: both(L => L.t(`Hasil dari 1 − 2 + 3 − 4 + ... − ${n - 1} + ${n} adalah ....`, `What is 1 − 2 + 3 − 4 + ... − ${n - 1} + ${n}?`)), o: NO(v, [v - 1, n, (n - 1) / 2 * 0 + v + 1, n * 2]),
    e: both(L => L.t(`Pasangkan: (1 − 2) + (3 − 4) + ... + (${n - 2} − ${n - 1}) = −1 × ${(n - 1) / 2} = −${(n - 1) / 2}. Ditambah ${n}: ${n} − ${(n - 1) / 2} = ${v}.`, `Pair them: (1 − 2) + (3 − 4) + ... + (${n - 2} − ${n - 1}) = −1 × ${(n - 1) / 2} = −${(n - 1) / 2}. Add ${n}: ${n} − ${(n - 1) / 2} = ${v}.`)) };
});
// 18. Belanja
G('mtk', 'cerita', [1, 2, 3], l => {
  const rp = (x, L) => 'Rp' + L.n(x);
  if (l === 1) {
    const a = R(4, 18) * 1000 + pick([0, 500]), b = R(3, 15) * 1000, pay = a + b > 50000 ? 100000 : 50000, c = pay - a - b;
    return { key: `shop1-${a}-${b}`, q: both(L => L.t(`Sari membeli buku seharga ${rp(a, L)} dan pensil warna seharga ${rp(b, L)}. Ia membayar dengan uang ${rp(pay, L)}. Uang kembaliannya adalah ....`, `Sari buys a book for ${rp(a, L)} and coloured pencils for ${rp(b, L)}. She pays with ${rp(pay, L)}. How much change does she get?`)),
      o: NO(c, [c + 1000, c - 1000, a + b, c + 500].filter(x => x > 0), L => '').map((o, i) => o).map((o) => ({ id: 'Rp' + o.id, en: 'Rp' + o.en })),
      e: both(L => L.t(`Total belanja ${rp(a + b, L)}. Kembalian = ${rp(pay, L)} − ${rp(a + b, L)} = ${rp(c, L)}.`, `Total ${rp(a + b, L)}. Change = ${rp(pay, L)} − ${rp(a + b, L)} = ${rp(c, L)}.`)) };
  }
  if (l === 2) {
    const u = R(15, 60) * 100, n1 = R(3, 6), n2 = R(7, 15);
    return { key: `shop2-${u}-${n1}-${n2}`, q: both(L => L.t(`Harga ${n1} buah pensil adalah ${rp(u * n1, L)}. Harga ${n2} buah pensil yang sama adalah ....`, `${n1} pencils cost ${rp(u * n1, L)}. How much do ${n2} of the same pencils cost?`)),
      o: NO(u * n2, [u * n1 * n2 / 2, u * (n2 + 1), u * (n2 - 1), u * n1 + u * n2].filter(Number.isInteger)).map(o => ({ id: 'Rp' + o.id, en: 'Rp' + o.en })),
      e: both(L => L.t(`Harga 1 pensil = ${rp(u * n1, L)} : ${n1} = ${rp(u, L)}. ${n2} pensil = ${n2} × ${rp(u, L)} = ${rp(u * n2, L)}.`, `1 pencil = ${rp(u * n1, L)} ÷ ${n1} = ${rp(u, L)}. ${n2} pencils = ${n2} × ${rp(u, L)} = ${rp(u * n2, L)}.`)) };
  }
  const p = R(3, 9) * 1000, N = R(9, 22), paid = N - Math.floor(N / 4);
  return { key: `shop3-${p}-${N}`, q: both(L => L.t(`Toko kue memberi promo "beli 3 gratis 1". Harga satu kue ${rp(p, L)}. Ibu ingin membawa pulang ${N} kue dengan membayar seminimal mungkin. Ibu harus membayar ....`, `A bakery has a "buy 3, get 1 free" offer. One cake costs ${rp(p, L)}. Mum wants to take home ${N} cakes and pay as little as possible. How much does she pay?`)),
    o: NO(p * paid, [p * N, p * (N - Math.floor(N / 3)), p * (paid + 1), p * (paid - 1)]).map(o => ({ id: 'Rp' + o.id, en: 'Rp' + o.en })),
    e: both(L => L.t(`Setiap 4 kue hanya membayar 3. Dari ${N} kue ada ${Math.floor(N / 4)} kue gratis, jadi membayar ${paid} kue × ${rp(p, L)} = ${rp(p * paid, L)}.`, `Every 4 cakes cost 3. Out of ${N}, ${Math.floor(N / 4)} are free, so she pays for ${paid} × ${rp(p, L)} = ${rp(p * paid, L)}.`)) };
});
// 19. Satuan
G('mtk', 'geometri', [1, 2, 3], l => {
  if (l === 1) {
    const v = pick(['km', 'kg', 'jam', 'm']); const a = R(2, 9);
    const t = { km: [a * 1000, 'km', 'm', 1000], kg: [a * 1000, 'kg', 'g', 1000], jam: [a * 60, ['jam', 'hours'], ['menit', 'minutes'], 60], m: [a * 100, 'm', 'cm', 100] }[v];
    const u1 = L => Array.isArray(t[1]) ? L.t(t[1][0], t[1][1]) : t[1], u2 = L => Array.isArray(t[2]) ? L.t(t[2][0], t[2][1]) : t[2];
    return { key: `unit1-${v}-${a}`, q: both(L => L.t(`${a} ${u1(L)} = ... ${u2(L)}`, `${a} ${u1(L)} = ... ${u2(L)}`)), o: NO(t[0], [a * 10, a * 100 === t[0] ? a * 1000 : a * 100, a * 60 === t[0] ? a * 100 : a * 60]),
      e: both(L => L.t(`1 ${u1(L)} = ${L.n(t[3])} ${u2(L)}, jadi ${a} × ${L.n(t[3])} = ${L.n(t[0])} ${u2(L)}.`, `1 ${u1(L)} = ${L.n(t[3])} ${u2(L)}, so ${a} × ${L.n(t[3])} = ${L.n(t[0])} ${u2(L)}.`)) };
  }
  if (l === 2) {
    const a = R(1, 4), b = R(1, 9) * 50, c = R(2, 30) * 100, v = a * 1000 + b + c / 100;
    return { key: `unit2-${a}-${b}-${c}`, q: both(L => L.t(`${a} km + ${b} m + ${L.n(c)} cm = ... m`, `${a} km + ${b} m + ${L.n(c)} cm = ... m`)), o: NO(v, [a * 1000 + b + c, a * 100 + b + c / 100, a + b + c, v + 10]),
      e: both(L => L.t(`${a} km = ${L.n(a * 1000)} m, ${L.n(c)} cm = ${c / 100} m. Jumlah = ${L.n(a * 1000)} + ${b} + ${c / 100} = ${L.n(v)} m.`, `${a} km = ${L.n(a * 1000)} m, ${L.n(c)} cm = ${c / 100} m. Total = ${L.n(a * 1000)} + ${b} + ${c / 100} = ${L.n(v)} m.`)) };
  }
  const a = R(1, 3), d = R(1, 9), m = R(1, 9) * 25, v = a * 1000 + d * 100 + m, n = R(2, 5);
  const g = v % n === 0 ? v / n : null;
  if (!g) return null;
  return { key: `unit3-${a}-${d}-${m}-${n}`, q: both(L => L.t(`Ibu memiliki ${a} liter + ${d} desiliter + ${m} mililiter sirup. Sirup itu dibagi rata ke dalam ${n} botol. Isi setiap botol adalah ... mL.`, `Mum has ${a} litres + ${d} decilitres + ${m} millilitres of syrup. She shares it equally into ${n} bottles. How many mL go in each bottle?`)),
    o: NO(g, [v, Math.round((a * 1000 + d * 10 + m) / n), g + 25, g - 25]), e: both(L => L.t(`${a} L = ${L.n(a * 1000)} mL, ${d} dL = ${d * 100} mL. Total = ${L.n(v)} mL. ${L.n(v)} : ${n} = ${L.n(g)} mL.`, `${a} L = ${L.n(a * 1000)} mL, ${d} dL = ${d * 100} mL. Total = ${L.n(v)} mL. ${L.n(v)} ÷ ${n} = ${L.n(g)} mL.`)) };
});
// 20. Jabat tangan
G('mtk', 'logika', [2, 3], l => {
  const n = l === 2 ? R(4, 9) : R(10, 25), v = n * (n - 1) / 2, ctx = pick([['anak bersalaman satu sama lain tepat satu kali', 'children each shake hands with every other child exactly once', 'jabat tangan', 'handshakes'], ['tim bertanding dan setiap tim bertemu tim lain tepat satu kali', 'teams play and every team meets every other team exactly once', 'pertandingan', 'matches']]);
  return { key: `hs-${n}-${ctx[2]}`, q: both(L => L.t(`Ada ${n} ${ctx[0]}. Banyak ${ctx[2]} seluruhnya adalah ....`, `${n} ${ctx[1]}. How many ${ctx[3]} are there in total?`)), o: NO(v, [n * (n - 1), n * n, v + n, v - 1]),
    e: both(L => L.t(`Setiap peserta bertemu ${n - 1} lainnya: ${n} × ${n - 1} = ${n * (n - 1)}. Setiap pasangan terhitung dua kali, jadi dibagi 2: ${v}.`, `Each one meets ${n - 1} others: ${n} × ${n - 1} = ${n * (n - 1)}. Each pair is counted twice, so divide by 2: ${v}.`)) };
});
// 21. Hari
G('mtk', 'logika', [1, 2, 3], l => {
  const DI = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'], DE = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  const d = R(0, 6), k = l === 1 ? R(8, 20) : l === 2 ? R(30, 100) : R(150, 400), back = l === 3 && Math.random() < .4;
  const r = back ? ((d - k) % 7 + 7) % 7 : (d + k) % 7; const ds = [r, (r + 1) % 7, (r + 6) % 7, (r + 2) % 7];
  return { key: `day-${d}-${k}-${back}`, q: both(L => L.t(`Hari ini hari ${DI[d]}. ${k} hari ${back ? 'yang lalu' : 'lagi'} adalah hari ....`, `Today is ${DE[d]}. What day ${back ? 'was it' : 'will it be'} ${k} days ${back ? 'ago' : 'from now'}?`)), o: ds.map(i => ({ id: DI[i], en: DE[i] })),
    e: both(L => L.t(`Hari berulang setiap 7 hari. ${k} : 7 = ${Math.floor(k / 7)} sisa ${k % 7}. Hitung ${k % 7} hari ${back ? 'mundur' : 'maju'} dari ${DI[d]}: ${DI[r]}.`, `Days repeat every 7. ${k} ÷ 7 = ${Math.floor(k / 7)} remainder ${k % 7}. Count ${k % 7} days ${back ? 'back' : 'forward'} from ${DE[d]}: ${DE[r]}.`)) };
});
// 22. Sudut jarum jam
G('mtk', 'geometri', [2, 3], l => {
  const h = R(1, 11), half = l === 3; let d = half ? Math.abs(30 * h + 15 - 180) : 30 * h; if (d > 180) d = 360 - d;
  return { key: `clk-${h}-${half}`, q: both(L => L.t(`Besar sudut terkecil yang dibentuk jarum panjang dan jarum pendek jam pada pukul ${h}.${half ? '30' : '00'} adalah ....`, `What is the smaller angle between the hour hand and the minute hand at ${h}:${half ? '30' : '00'}?`)),
    o: NO(d, half ? [Math.abs(30 * h - 180) > 180 ? 360 - Math.abs(30 * h - 180) : Math.abs(30 * h - 180), d + 30, 360 - d] : [360 - d, d + 30, d - 30, d + 15], '°'),
    e: both(L => half ? L.t(`Setiap angka jam berjarak 30°. Pukul ${h}.30 jarum panjang di angka 6 (180°), jarum pendek di tengah antara ${h} dan ${h + 1} (${30 * h + 15}°). Selisihnya ${d}°.`, `Each hour mark is 30° apart. At ${h}:30 the minute hand is on 6 (180°) and the hour hand is halfway between ${h} and ${h + 1} (${30 * h + 15}°). The gap is ${d}°.`) : L.t(`Jarak antar angka 30°. Pukul ${h}.00, jarum pendek di angka ${h}, jarum panjang di 12: ${Math.min(h, 12 - h)} × 30° = ${d}°.`, `Hour marks are 30° apart. At ${h}:00 the hour hand is on ${h} and the minute hand on 12: ${Math.min(h, 12 - h)} × 30° = ${d}°.`)) };
});
// 23. Pohon / tiang
G('mtk', 'cerita', [1, 2, 3], l => {
  const d = pick([2, 4, 5, 6, 8, 10]), n = R(6, 20), Lg = d * n;
  const ans = l === 1 ? n + 1 : l === 2 ? 2 * (n + 1) : n;
  const qi = l === 1 ? `Di sepanjang satu sisi jalan yang panjangnya ${Lg} m akan ditanami pohon setiap ${d} m, mulai dari ujung awal sampai ujung akhir jalan. Banyak pohon yang dibutuhkan adalah ....` : l === 2 ? `Di kedua sisi jalan yang panjangnya ${Lg} m akan ditanami pohon setiap ${d} m, termasuk di kedua ujung jalan. Banyak pohon seluruhnya adalah ....` : `Di sekeliling kolam berbentuk lingkaran yang kelilingnya ${Lg} m dipasang lampu setiap ${d} m. Banyak lampu yang dibutuhkan adalah ....`;
  const qe = l === 1 ? `Trees are planted every ${d} m along one side of a ${Lg} m road, from one end to the other. How many trees are needed?` : l === 2 ? `Trees are planted every ${d} m on both sides of a ${Lg} m road, including both ends. How many trees in total?` : `Lamps are placed every ${d} m around a circular pond with a perimeter of ${Lg} m. How many lamps are needed?`;
  const ei = l === 1 ? `${Lg} : ${d} = ${n} jarak. Banyak pohon = jarak + 1 = ${n + 1}.` : l === 2 ? `Satu sisi: ${Lg} : ${d} + 1 = ${n + 1} pohon. Dua sisi: 2 × ${n + 1} = ${ans}.` : `Pada lingkaran, awal dan akhir bertemu, jadi banyak lampu = ${Lg} : ${d} = ${n}.`;
  const ee = l === 1 ? `${Lg} ÷ ${d} = ${n} gaps. Trees = gaps + 1 = ${n + 1}.` : l === 2 ? `One side: ${Lg} ÷ ${d} + 1 = ${n + 1} trees. Both sides: 2 × ${n + 1} = ${ans}.` : `On a closed loop the start and end meet, so lamps = ${Lg} ÷ ${d} = ${n}.`;
  return { key: `post${l}-${d}-${n}`, q: { id: qi, en: qe }, o: NO(ans, l === 1 ? [n, n + 2, n - 1] : l === 2 ? [2 * n, n + 1, 2 * n + 1] : [n + 1, n - 1, 2 * n]), e: { id: ei, en: ee } };
});
// 24. Angka halaman
G('mtk', 'bilangan', [3], l => {
  const N = R(40, 160), dig = N < 10 ? N : N < 100 ? 9 + (N - 9) * 2 : 9 + 180 + (N - 99) * 3;
  return { key: `pg-${N}`, q: both(L => L.t(`Untuk memberi nomor halaman sebuah buku dari halaman 1 sampai ${N}, banyak angka (digit) yang dituliskan adalah ....`, `To number the pages of a book from 1 to ${N}, how many digits are written in total?`)),
    o: NO(dig, [N * 2, dig + 9, dig - 9, N + 9]), e: both(L => N < 100 ? L.t(`Halaman 1–9: 9 angka. Halaman 10–${N}: ${N - 9} × 2 = ${(N - 9) * 2} angka. Total ${dig}.`, `Pages 1–9: 9 digits. Pages 10–${N}: ${N - 9} × 2 = ${(N - 9) * 2} digits. Total ${dig}.`) : L.t(`1–9: 9 angka; 10–99: 90 × 2 = 180; 100–${N}: ${N - 99} × 3 = ${(N - 99) * 3}. Total ${dig}.`, `1–9: 9 digits; 10–99: 90 × 2 = 180; 100–${N}: ${N - 99} × 3 = ${(N - 99) * 3}. Total ${dig}.`)) };
});
// 25. Nilai tempat & pembulatan
G('mtk', 'bilangan', [1, 2], l => {
  if (l === 1) {
    let n, pos; do { n = R(10000, 99999); pos = R(1, 4); } while (String(n).split('').filter(c => c === String(n)[4 - pos]).length > 1 || String(n)[4 - pos] === '0');
    const dgt = +String(n)[4 - pos], val = dgt * 10 ** pos, names = [['satuan', 'ones'], ['puluhan', 'tens'], ['ratusan', 'hundreds'], ['ribuan', 'thousands'], ['puluh ribuan', 'ten thousands']];
    return { key: `pv-${n}-${pos}`, q: both(L => L.t(`Nilai angka ${dgt} pada bilangan ${L.n(n)} adalah ....`, `What is the value of the digit ${dgt} in ${L.n(n)}?`)), o: NO(val, [dgt, dgt * 10 ** (pos + 1), dgt * 10 ** Math.max(pos - 1, 0) === val ? dgt * 10 ** (pos + 2) : dgt * 10 ** (pos - 1)]),
      e: both(L => L.t(`Angka ${dgt} berada di tempat ${names[pos][0]}, jadi nilainya ${L.n(val)}.`, `The ${dgt} is in the ${names[pos][1]} place, so its value is ${L.n(val)}.`)) };
  }
  const n = R(12000, 98000) + R(0, 999), r = Math.round(n / 1000) * 1000;
  return { key: `rnd-${n}`, q: both(L => L.t(`Hasil pembulatan ${L.n(n)} ke ribuan terdekat adalah ....`, `What is ${L.n(n)} rounded to the nearest thousand?`)), o: NO(r, [r === Math.floor(n / 1000) * 1000 ? r + 1000 : r - 1000, Math.round(n / 100) * 100, Math.round(n / 10000) * 10000]),
    e: both(L => L.t(`Lihat angka ratusan: ${String(n).slice(-3, -2)}. ${+String(n).slice(-3, -2) >= 5 ? '5 atau lebih → dibulatkan ke atas' : 'kurang dari 5 → dibulatkan ke bawah'}. Hasilnya ${L.n(r)}.`, `Look at the hundreds digit: ${String(n).slice(-3, -2)}. ${+String(n).slice(-3, -2) >= 5 ? '5 or more → round up' : 'less than 5 → round down'}. The answer is ${L.n(r)}.`)) };
});
// 26. Banyak kelipatan
G('mtk', 'bilangan', [2, 3], l => {
  const N = R(50, 200);
  if (l === 2) {
    const k = R(3, 9), v = Math.floor(N / k);
    return { key: `mul2-${N}-${k}`, q: both(L => L.t(`Banyak bilangan dari 1 sampai ${N} yang habis dibagi ${k} adalah ....`, `How many numbers from 1 to ${N} are divisible by ${k}?`)), o: NO(v, [v + 1, v - 1, Math.ceil(N / k) + 1]),
      e: both(L => L.t(`${N} : ${k} = ${v} sisa ${N % k}. Jadi ada ${v} bilangan (${k}, ${2 * k}, ..., ${v * k}).`, `${N} ÷ ${k} = ${v} remainder ${N % k}. So there are ${v} numbers (${k}, ${2 * k}, ..., ${v * k}).`)) };
  }
  const [a, b] = pick([[2, 3], [3, 5], [2, 5], [4, 6], [3, 4]]), m = lcm(a, b), v = Math.floor(N / a) + Math.floor(N / b) - Math.floor(N / m);
  return { key: `mul3-${N}-${a}-${b}`, q: both(L => L.t(`Banyak bilangan dari 1 sampai ${N} yang habis dibagi ${a} atau ${b} adalah ....`, `How many numbers from 1 to ${N} are divisible by ${a} or ${b}?`)), o: NO(v, [Math.floor(N / a) + Math.floor(N / b), v - 1, Math.floor(N / m), v + Math.floor(N / m) * 0 + 2]),
    e: both(L => L.t(`Habis dibagi ${a}: ${Math.floor(N / a)}. Habis dibagi ${b}: ${Math.floor(N / b)}. Yang terhitung dua kali (habis dibagi ${m}): ${Math.floor(N / m)}. Jadi ${Math.floor(N / a)} + ${Math.floor(N / b)} − ${Math.floor(N / m)} = ${v}.`, `Divisible by ${a}: ${Math.floor(N / a)}. By ${b}: ${Math.floor(N / b)}. Counted twice (divisible by ${m}): ${Math.floor(N / m)}. So ${Math.floor(N / a)} + ${Math.floor(N / b)} − ${Math.floor(N / m)} = ${v}.`)) };
});

/* ---------- IPA berbasis data (generator) ---------- */
G('ipa', 'percobaan', [1, 2, 3], l => {
  const T0 = pick([20, 25, 30]), r = l === 1 ? pick([5, 10]) : pick([6, 8, 10, 12]);
  const rows = [0, 1, 2, 3, 4];
  const fig = tblH([L_('Waktu (menit)', 'Time (min)'), L_('Suhu (°C)', 'Temp (°C)')], [rows, rows.map(t => T0 + r * t)]);
  if (l === 1) { const t = R(5, 6); return { key: `heat1-${T0}-${r}-${t}`, figL: fig, q: both(L => L.t(`Tabel menunjukkan suhu air yang dipanaskan. Jika kenaikan suhu tetap, suhu air pada menit ke-${t} adalah ....`, `The table shows the temperature of water being heated. If it keeps rising at the same rate, what is the temperature at minute ${t}?`)), o: NO(T0 + r * t, [T0 + r * (t - 1), T0 + r * t + r / 2, r * t], ' °C'), e: both(L => L.t(`Suhu naik ${r} °C setiap menit. ${T0} + ${r} × ${t} = ${T0 + r * t} °C.`, `It rises ${r} °C each minute. ${T0} + ${r} × ${t} = ${T0 + r * t} °C.`)) }; }
  if (l === 2) { const t = R(1, 5) + .5, v = T0 + r * t; return { key: `heat2-${T0}-${r}-${t}`, figL: fig, q: both(L => L.t(`Tabel menunjukkan suhu air yang dipanaskan. Jika laju pemanasan dianggap tetap, suhu air setelah ${L.n(t)} menit adalah ....`, `The table shows the temperature of water being heated. If the heating rate is steady, what is the temperature after ${L.n(t)} minutes?`)), o: NO(v, [v - r / 2, v + r / 2, T0 + r * Math.floor(t), v + r], ' °C'), e: both(L => L.t(`Kenaikan ${r} °C per menit, jadi setengah menit naik ${r / 2} °C. ${T0} + ${r} × ${L.n(t)} = ${L.n(v)} °C.`, `It rises ${r} °C per minute, so ${r / 2} °C per half minute. ${T0} + ${r} × ${L.n(t)} = ${L.n(v)} °C.`)) }; }
  const t = R(5, 7) + pick([0, .5]), X = T0 + r * t;
  if (X >= 100) return null;
  return { key: `heat3-${T0}-${r}-${t}`, figL: fig, q: both(L => L.t(`Tabel menunjukkan suhu air yang dipanaskan. Jika laju pemanasan tetap, suhu air mencapai ${L.n(X)} °C setelah ... menit.`, `The table shows the temperature of water being heated. At a steady rate, after how many minutes will it reach ${L.n(X)} °C?`)), o: NO(t, [t + .5, t - .5, t + 1, X / r].map(r2), L => L.t(' menit', ' min')), e: both(L => L.t(`Perlu naik ${L.n(X)} − ${T0} = ${L.n(X - T0)} °C. Dengan ${r} °C per menit: ${L.n(X - T0)} : ${r} = ${L.n(t)} menit.`, `It must rise ${L.n(X)} − ${T0} = ${L.n(X - T0)} °C. At ${r} °C per minute: ${L.n(X - T0)} ÷ ${r} = ${L.n(t)} min.`)) };
});
const CHAINS = [
  [['rumput', 'grass'], ['belalang', 'grasshoppers'], ['katak', 'frogs'], ['ular', 'snakes'], ['elang', 'eagles']],
  [['padi', 'rice plants'], ['tikus', 'rats'], ['ular', 'snakes'], ['elang', 'eagles']],
  [['fitoplankton', 'phytoplankton'], ['zooplankton', 'zooplankton'], ['ikan kecil', 'small fish'], ['ikan besar', 'big fish'], ['hiu', 'sharks']],
  [['daun', 'leaves'], ['ulat', 'caterpillars'], ['burung kecil', 'small birds'], ['ular', 'snakes'], ['elang', 'eagles']],
  [['rumput', 'grass'], ['kelinci', 'rabbits'], ['ular', 'snakes'], ['burung hantu', 'owls']],
];
G('ipa', 'ekosistem', [1, 2, 3], l => {
  const ci = R(0, CHAINS.length - 1), C = CHAINS[ci], ch = L => C.map(x => L.t(x[0], x[1])).join(' → ');
  if (l === 1) {
    const roles = [['produsen', 'producer'], ['konsumen tingkat I', 'primary consumer'], ['konsumen tingkat II', 'secondary consumer'], ['konsumen tingkat III', 'tertiary consumer'], ['pengurai', 'decomposer']];
    const i = R(0, Math.min(3, C.length - 1)), others = roles.filter((_, j) => j !== i).slice(0, 3);
    return { key: `fc1-${ci}-${i}`, q: both(L => L.t(`Perhatikan rantai makanan berikut: ${ch(L)}. ${C[i][0][0].toUpperCase() + C[i][0].slice(1)} berperan sebagai ....`, `Look at this food chain: ${ch(L)}. What role do the ${C[i][1]} play?`)), o: TX([roles[i], ...others]),
      e: both(L => L.t(`Urutan peran: produsen → konsumen I → konsumen II → dan seterusnya. ${C[i][0]} berada di urutan ke-${i + 1}, jadi ${roles[i][0]}.`, `Roles go: producer → primary consumer → secondary consumer → and so on. The ${C[i][1]} are number ${i + 1}, so ${roles[i][1]}.`)) };
  }
  const i = R(1, C.length - 2), A = C[i - 1], B = C[i], D = C[i + 1];
  if (l === 2) return { key: `fc2-${ci}-${i}`, q: both(L => L.t(`Perhatikan rantai makanan: ${ch(L)}. Jika populasi ${B[0]} berkurang drastis, yang paling mungkin terjadi lebih dulu adalah ....`, `Look at the food chain: ${ch(L)}. If the number of ${B[1]} falls sharply, what is most likely to happen first?`)),
    o: TX([[`populasi ${A[0]} meningkat`, `the ${A[1]} increase`], [`populasi ${A[0]} menurun`, `the ${A[1]} decrease`], [`populasi ${D[0]} meningkat`, `the ${D[1]} increase`], ['makhluk hidup lain tidak terpengaruh', 'the other living things are not affected']]),
    e: both(L => L.t(`${B[0]} memakan ${A[0]}. Jika ${B[0]} berkurang, ${A[0]} lebih sedikit dimangsa sehingga bertambah. Sebaliknya ${D[0]} kekurangan makanan.`, `The ${B[1]} eat the ${A[1]}. With fewer ${B[1]}, fewer ${A[1]} are eaten, so they increase, while the ${D[1]} lose food.`)) };
  return { key: `fc3-${ci}-${i}`, q: both(L => L.t(`Perhatikan rantai makanan: ${ch(L)}. Jika populasi ${B[0]} meningkat pesat, maka dampak yang paling mungkin adalah ....`, `Look at the food chain: ${ch(L)}. If the number of ${B[1]} rises sharply, what is the most likely effect?`)),
    o: TX([[`${A[0]} berkurang dan ${D[0]} bertambah`, `fewer ${A[1]} and more ${D[1]}`], [`${A[0]} bertambah dan ${D[0]} berkurang`, `more ${A[1]} and fewer ${D[1]}`], [`${A[0]} dan ${D[0]} sama-sama berkurang`, `fewer ${A[1]} and fewer ${D[1]}`], [`${A[0]} dan ${D[0]} sama-sama bertambah`, `more ${A[1]} and more ${D[1]}`]]),
    e: both(L => L.t(`Lebih banyak ${B[0]} berarti lebih banyak ${A[0]} yang dimakan (berkurang), dan ${D[0]} mendapat lebih banyak makanan (bertambah).`, `More ${B[1]} means more ${A[1]} get eaten (they decrease), and the ${D[1]} get more food (they increase).`)) };
});
G('ipa', 'percobaan', [1, 2, 3], l => {
  const h0 = R(2, 6), g = pick([1, 1.5, 2, 2.5, 3]), days = [0, 2, 4, 6];
  const fig = tblH([L_('Hari ke-', 'Day'), L_('Tinggi (cm)', 'Height (cm)')], [days, days.map(d => fmtL(h0 + g * d / 2))]);
  if (l === 1) { const v = h0 + g * 4; return { key: `grow1-${h0}-${g}`, figL: fig, q: both(L => L.t(`Tabel menunjukkan tinggi tanaman kacang. Jika pertumbuhannya tetap, tinggi tanaman pada hari ke-8 adalah ....`, `The table shows a bean plant\'s height. If it keeps growing at the same rate, how tall is it on day 8?`)), o: NO(v, [v + g, v - g, h0 + 8 * g], ' cm'), e: both(L => L.t(`Tanaman bertambah ${L.n(g)} cm setiap 2 hari. Hari ke-8: ${L.n(h0 + 3 * g)} + ${L.n(g)} = ${L.n(v)} cm.`, `It grows ${L.n(g)} cm every 2 days. Day 8: ${L.n(h0 + 3 * g)} + ${L.n(g)} = ${L.n(v)} cm.`)) }; }
  if (l === 2) { const d = pick([12, 14, 16, 20]), v = h0 + g * d / 2; return { key: `grow2-${h0}-${g}-${d}`, figL: fig, q: both(L => L.t(`Tabel menunjukkan tinggi tanaman kacang. Jika pertumbuhannya tetap, tinggi tanaman pada hari ke-${d} adalah ....`, `The table shows a bean plant\'s height. At a steady rate, how tall is it on day ${d}?`)), o: NO(v, [h0 + g * d, v - g, v + g, g * d / 2], ' cm'), e: both(L => L.t(`Bertambah ${L.n(g)} cm per 2 hari. Hari ke-${d} = ${d / 2} kali 2 hari. ${h0} + ${d / 2} × ${L.n(g)} = ${L.n(v)} cm.`, `It grows ${L.n(g)} cm per 2 days. Day ${d} = ${d / 2} lots of 2 days. ${h0} + ${d / 2} × ${L.n(g)} = ${L.n(v)} cm.`)) }; }
  const k = R(6, 12), H = h0 + g * k, d = 2 * k;
  return { key: `grow3-${h0}-${g}-${k}`, figL: fig, q: both(L => L.t(`Tabel menunjukkan tinggi tanaman kacang. Jika pertumbuhannya tetap, tanaman mencapai tinggi ${L.n(H)} cm pada hari ke-....`, `The table shows a bean plant\'s height. At a steady rate, on which day will it reach ${L.n(H)} cm?`)), o: NO(d, [k, d + 2, d - 2, Math.round(H / g)]), e: both(L => L.t(`Perlu tambah ${L.n(H)} − ${h0} = ${L.n(H - h0)} cm. Setiap 2 hari +${L.n(g)} cm → ${L.n(H - h0)} : ${L.n(g)} = ${k} kali 2 hari = hari ke-${d}.`, `It needs ${L.n(H)} − ${h0} = ${L.n(H - h0)} cm more. Every 2 days +${L.n(g)} cm → ${L.n(H - h0)} ÷ ${L.n(g)} = ${k} lots of 2 days = day ${d}.`)) };
});
G('ipa', 'gaya', [1, 2, 3], l => {
  const L0 = R(8, 15), e = pick([1, 2, 3]), ms = [0, 50, 100];
  const fig = tblH([L_('Beban (g)', 'Load (g)'), L_('Panjang pegas (cm)', 'Spring length (cm)')], [ms, ms.map(m => L0 + e * m / 50)]);
  if (l === 1) { const v = L0 + e * 3; return { key: `spr1-${L0}-${e}`, figL: fig, q: both(L => L.t(`Tabel menunjukkan panjang pegas saat diberi beban. Panjang pegas jika diberi beban 150 g adalah ....`, `The table shows a spring\'s length with different loads. How long is it with a 150 g load?`)), o: NO(v, [v + e, v - e, L0 + 150], ' cm'), e: both(L => L.t(`Setiap tambahan 50 g, pegas bertambah ${e} cm. ${L0 + 2 * e} + ${e} = ${v} cm.`, `Each extra 50 g adds ${e} cm. ${L0 + 2 * e} + ${e} = ${v} cm.`)) }; }
  if (l === 2) { const m = pick([250, 300, 400, 500]), v = L0 + e * m / 50; return { key: `spr2-${L0}-${e}-${m}`, figL: fig, q: both(L => L.t(`Tabel menunjukkan panjang pegas saat diberi beban. Jika pertambahan panjangnya tetap teratur, panjang pegas dengan beban ${m} g adalah ....`, `The table shows a spring\'s length with different loads. If it stretches evenly, how long is it with ${m} g?`)), o: NO(v, [e * m / 50, v + e, v - e, L0 + m / 10], ' cm'), e: both(L => L.t(`${m} g = ${m / 50} × 50 g. Pertambahan = ${m / 50} × ${e} = ${e * m / 50} cm. Panjang = ${L0} + ${e * m / 50} = ${v} cm.`, `${m} g = ${m / 50} × 50 g. Stretch = ${m / 50} × ${e} = ${e * m / 50} cm. Length = ${L0} + ${e * m / 50} = ${v} cm.`)) }; }
  const k = R(5, 10), X = L0 + e * k;
  return { key: `spr3-${L0}-${e}-${k}`, figL: fig, q: both(L => L.t(`Tabel menunjukkan panjang pegas saat diberi beban. Agar panjang pegas menjadi ${X} cm, beban yang harus digantungkan adalah ....`, `The table shows a spring\'s length with different loads. What load makes the spring ${X} cm long?`)), o: NO(k * 50, [X * 50 / e, (k + 1) * 50, (k - 1) * 50, X * 10].map(Math.round), ' g'), e: both(L => L.t(`Pertambahan yang dibutuhkan ${X} − ${L0} = ${X - L0} cm. Setiap ${e} cm butuh 50 g → ${X - L0} : ${e} = ${k} → ${k} × 50 = ${k * 50} g.`, `Stretch needed: ${X} − ${L0} = ${X - L0} cm. Every ${e} cm needs 50 g → ${X - L0} ÷ ${e} = ${k} → ${k} × 50 = ${k * 50} g.`)) };
});
G('ipa', 'hewan', [1, 2, 3], l => {
  if (l === 1) { const a = R(2, 9), b = R(2, 6), v = 6 * a + 8 * b; return { key: `ins1-${a}-${b}`, q: both(L => L.t(`Di sebuah kebun ada ${a} ekor semut dan ${b} ekor laba-laba. Jumlah seluruh kaki hewan tersebut adalah ....`, `In a garden there are ${a} ants and ${b} spiders. How many legs are there altogether?`)), o: NO(v, [6 * (a + b), 8 * (a + b), 6 * b + 8 * a, 4 * (a + b)]), e: both(L => L.t(`Semut termasuk serangga (6 kaki), laba-laba bukan serangga (8 kaki). ${a} × 6 + ${b} × 8 = ${v}.`, `Ants are insects (6 legs); spiders are not insects (8 legs). ${a} × 6 + ${b} × 8 = ${v}.`)) }; }
  if (l === 2) { const s = R(2, 10), a = R(2, 10), n = s + a, K = 6 * a + 8 * s; return { key: `ins2-${s}-${a}`, q: both(L => L.t(`Dalam sebuah kotak terdapat ${n} ekor kumbang dan laba-laba. Jumlah kaki seluruhnya ${K}. Banyak laba-laba adalah ....`, `A box holds ${n} beetles and spiders. They have ${K} legs altogether. How many spiders are there?`)), o: NO(s, [a, s + 1, s - 1, Math.round(K / 8)]), e: both(L => L.t(`Kumbang adalah serangga (6 kaki), laba-laba 8 kaki. Jika semua kumbang: ${n} × 6 = ${6 * n} kaki. Kelebihan ${K} − ${6 * n} = ${K - 6 * n} kaki; tiap laba-laba menambah 2 → ${(K - 6 * n) / 2} laba-laba.`, `Beetles are insects (6 legs), spiders have 8. If all were beetles: ${n} × 6 = ${6 * n} legs. The extra ${K} − ${6 * n} = ${K - 6 * n} legs; each spider adds 2 → ${(K - 6 * n) / 2} spiders.`)) }; }
  const x = R(2, 8), m = R(2, 5), K = 6 * x + 8 * (x + m);
  return { key: `ins3-${x}-${m}`, q: both(L => L.t(`Seorang peneliti mengamati kupu-kupu dan laba-laba. Banyak laba-laba ${m} ekor lebih banyak daripada kupu-kupu. Jika jumlah semua kaki ${K}, banyak kupu-kupu adalah ....`, `A researcher watches butterflies and spiders. There are ${m} more spiders than butterflies. If there are ${K} legs in all, how many butterflies are there?`)), o: NO(x, [x + m, x + 1, x - 1, Math.round(K / 14)]), e: both(L => L.t(`Kupu-kupu serangga (6 kaki), laba-laba 8 kaki. 6<i>n</i> + 8(<i>n</i> + ${m}) = 14<i>n</i> + ${8 * m} = ${K} → 14<i>n</i> = ${K - 8 * m} → <i>n</i> = ${x}.`, `Butterflies are insects (6 legs), spiders have 8. 6<i>n</i> + 8(<i>n</i> + ${m}) = 14<i>n</i> + ${8 * m} = ${K} → 14<i>n</i> = ${K - 8 * m} → <i>n</i> = ${x}.`)) };
});
G('ipa', 'energi', [2, 3], l => {
  if (l === 2) { const t = R(2, 8), v = 340 * t; return { key: `snd2-${t}`, q: both(L => L.t(`Kilat terlihat, lalu bunyi guntur terdengar ${t} detik kemudian. Jika cepat rambat bunyi di udara 340 m/detik, jarak kilat dari pengamat sekitar ....`, `Lightning is seen and the thunder is heard ${t} seconds later. If sound travels at 340 m/s in air, about how far away is the lightning?`)), o: NO(v, [v / 2, 340 + t, v + 340], ' m'), e: both(L => L.t(`Cahaya sampai hampir seketika, bunyi butuh ${t} detik. Jarak = 340 × ${t} = ${L.n(v)} m.`, `Light arrives almost instantly; sound takes ${t} s. Distance = 340 × ${t} = ${L.n(v)} m.`)) }; }
  const t = pick([1, 2, 3, 4, 1.5, 2.5]), v = 340 * t / 2;
  return { key: `snd3-${t}`, q: both(L => L.t(`Dodi berteriak di depan tebing dan mendengar gemanya ${L.n(t)} detik kemudian. Cepat rambat bunyi 340 m/detik. Jarak Dodi ke tebing adalah ....`, `Dodi shouts in front of a cliff and hears the echo ${L.n(t)} seconds later. Sound travels at 340 m/s. How far is Dodi from the cliff?`)), o: NO(v, [v * 2, v / 2, v + 170], ' m'), e: both(L => L.t(`Bunyi pergi ke tebing lalu kembali, jadi jarak tempuh = 340 × ${L.n(t)} = ${L.n(2 * v)} m untuk bolak-balik. Jarak ke tebing = ${L.n(2 * v)} : 2 = ${L.n(v)} m.`, `Sound goes to the cliff and back: 340 × ${L.n(t)} = ${L.n(2 * v)} m round trip. Distance to the cliff = ${L.n(2 * v)} ÷ 2 = ${L.n(v)} m.`)) };
});
function L_(a, b) { return `<span data-i>${a}</span><span data-e>${b}</span>`; }
function fmtL(x) { return `<span data-i>${fmt(x, 'id')}</span><span data-e>${fmt(x, 'en')}</span>`; }

/* ---------- Soal logika & matematika tetap ---------- */
const MTK = [];
function M(l, t, qi, qe, o, ei, ee, fig) { MTK.push({ subj: 'mtk', l, t, q: { id: qi, en: qe }, o: o.map(s => { const p = String(s).split(' // '); return { id: p[0], en: p[1] ?? p[0] }; }), e: { id: ei, en: ee }, fig }); }
M(1, 'logika', 'Ani lebih tinggi daripada Budi. Cici lebih pendek daripada Budi. Dedi lebih tinggi daripada Ani. Siapa yang paling pendek?', 'Ani is taller than Budi. Cici is shorter than Budi. Dedi is taller than Ani. Who is the shortest?', ['Cici', 'Budi', 'Ani', 'Dedi'], 'Urutan dari tinggi: Dedi, Ani, Budi, Cici. Yang paling pendek Cici.', 'From tallest: Dedi, Ani, Budi, Cici. The shortest is Cici.');
M(1, 'logika', 'Di sebuah laci ada 5 kaus kaki merah dan 5 kaus kaki biru. Tanpa melihat, paling sedikit berapa kaus kaki yang harus diambil agar pasti mendapat sepasang yang warnanya sama?', 'A drawer has 5 red socks and 5 blue socks. Without looking, what is the fewest socks you must take to be sure of a matching pair?', ['3', '2', '5', '6'], 'Dua kaus kaki pertama bisa berbeda warna (merah dan biru). Kaus kaki ketiga pasti sama dengan salah satunya.', 'The first two could be different (one red, one blue). The third must match one of them.');
M(2, 'logika', 'Lima ekor kucing: Cibu, Oyen, Hitam, Empus, dan Beru duduk dalam satu barisan. Cibu duduk di samping Oyen. Empus tidak duduk di samping Beru. Siapakah yang tidak mungkin duduk di tengah?', 'Five cats – Cibu, Oyen, Hitam, Empus and Beru – sit in a row. Cibu sits next to Oyen. Empus does not sit next to Beru. Who cannot sit in the middle?', ['Hitam', 'Cibu', 'Oyen', 'Empus'], 'Jika Hitam di tengah, pasangan Cibu–Oyen menempati satu sisi (2 kursi), sehingga Empus dan Beru terpaksa duduk berdampingan di sisi lain. Itu melanggar aturan.', 'If Hitam is in the middle, Cibu–Oyen take one side (2 seats), forcing Empus and Beru side by side on the other. That breaks the rule.');
M(2, 'logika', 'Empat anak antre: Ani, Budi, Cici, dan Dodi. Dodi paling depan. Ani tidak di paling depan maupun paling belakang. Budi tepat di belakang Cici. Siapa yang paling belakang?', 'Four children queue: Ani, Budi, Cici and Dodi. Dodi is at the front. Ani is neither first nor last. Budi is directly behind Cici. Who is last?', ['Budi', 'Cici', 'Ani', 'Dodi'], 'Dodi ke-1. Cici dan Budi harus berurutan. Jika Ani ke-2, maka Cici ke-3 dan Budi ke-4. Jika Ani ke-3, Cici–Budi tidak muat berurutan. Jadi Budi paling belakang.', 'Dodi is 1st. Cici and Budi must be together. If Ani is 2nd, Cici is 3rd and Budi 4th. If Ani is 3rd, Cici–Budi cannot fit together. So Budi is last.');
M(2, 'bilangan', 'Pada persegi ajaib 3 × 3, bilangan 1 sampai 9 diletakkan sehingga jumlah setiap baris, kolom, dan diagonal sama. Bilangan yang berada di kotak tengah adalah ....', 'In a 3 × 3 magic square, the numbers 1 to 9 are placed so every row, column and diagonal has the same sum. Which number is in the centre?', ['5', '9', '1', '4'], 'Jumlah 1 sampai 9 = 45, jadi setiap baris berjumlah 15. Kotak tengah dilalui 4 garis; satu-satunya yang cocok adalah 5 (contoh: 2-9-4 / 7-5-3 / 6-1-8).', '1 to 9 adds to 45, so each row sums to 15. The centre is on 4 lines; only 5 works (e.g. 2-9-4 / 7-5-3 / 6-1-8).');
M(2, 'logika', 'Ada 3 kotak: satu berisi apel, satu jeruk, satu campuran. Semua label kotak dipasang salah. Kamu boleh mengambil satu buah dari satu kotak saja. Dari kotak berlabel apa sebaiknya kamu mengambil?', 'There are 3 boxes: apples, oranges and mixed. Every label is wrong. You may take one fruit from one box only. Which labelled box should you choose?', ['Campuran // Mixed', 'Apel // Apples', 'Jeruk // Oranges', 'Semua sama saja // It does not matter'], 'Kotak berlabel "Campuran" pasti bukan campuran, jadi isinya hanya apel atau hanya jeruk. Satu buah langsung memberi tahu isinya, lalu dua kotak lain bisa ditebak.', 'The "Mixed" box cannot be mixed, so it holds only apples or only oranges. One fruit tells you which, and then the other two boxes follow.');
M(3, 'logika', 'Tiga anak berbicara. A: "B berbohong." B: "C berbohong." C: "A dan B berbohong." Siapakah yang berkata jujur?', 'Three children speak. A: "B is lying." B: "C is lying." C: "A and B are both lying." Who is telling the truth?', ['Hanya B // Only B', 'Hanya A // Only A', 'Hanya C // Only C', 'A dan C // A and C'], 'Jika C jujur, A dan B bohong; tetapi A bohong berarti B jujur — bertentangan. Jadi C bohong, sehingga B jujur. Karena B jujur, ucapan A salah, jadi A bohong.', 'If C were truthful, A and B lie; but A lying means B is truthful – a contradiction. So C lies, which makes B truthful. Then A\'s statement is false, so A lies.');
M(3, 'logika', 'Ada 9 kelereng yang tampak sama, tetapi satu kelereng sedikit lebih berat. Dengan neraca dua lengan, paling sedikit berapa kali penimbangan untuk pasti menemukan kelereng yang berat?', '9 marbles look the same, but one is slightly heavier. Using a balance scale, what is the fewest weighings needed to be sure of finding it?', ['2', '3', '4', '1'], 'Bagi menjadi 3 kelompok berisi 3. Timbang 2 kelompok: yang lebih berat (atau sisa jika seimbang) berisi kelereng berat. Lalu timbang 1 lawan 1 dari 3 kelereng itu. Total 2 kali.', 'Split into 3 groups of 3. Weigh two groups: the heavier one (or the third if balanced) has it. Then weigh 1 against 1 from those 3. Two weighings.');
M(3, 'geometri', 'Berapa banyak persegi (dari semua ukuran) yang terdapat pada papan kotak-kotak berukuran 3 × 3?', 'How many squares of all sizes are there on a 3 × 3 grid?', ['14', '9', '10', '13'], 'Persegi 1 × 1 ada 9, persegi 2 × 2 ada 4, persegi 3 × 3 ada 1. Total 9 + 4 + 1 = 14.', '1 × 1 squares: 9; 2 × 2 squares: 4; 3 × 3: 1. Total 9 + 4 + 1 = 14.');
M(3, 'logika', 'Banyak cara membayar Rp1.000 tepat dengan koin Rp500, Rp200, dan Rp100 (tidak harus memakai semua jenis koin) adalah ....', 'How many ways can you pay exactly Rp1,000 using Rp500, Rp200 and Rp100 coins (you do not have to use every type)?', ['10', '8', '6', '12'], 'Dua koin 500: 1 cara. Satu koin 500: sisa 500 dengan 200/100 → 0, 1, atau 2 koin 200 = 3 cara. Tanpa 500: 1.000 dengan 0–5 koin 200 = 6 cara. Total 1 + 3 + 6 = 10.', 'Two 500s: 1 way. One 500: the other 500 with 0, 1 or 2 coins of 200 = 3 ways. No 500: 0–5 coins of 200 = 6 ways. Total 1 + 3 + 6 = 10.');
M(3, 'cerita', 'Jika 3 ekor ayam bertelur 3 butir dalam 3 hari, berapa butir telur yang dihasilkan 6 ekor ayam dalam 6 hari?', 'If 3 hens lay 3 eggs in 3 days, how many eggs do 6 hens lay in 6 days?', ['12', '6', '18', '36'], 'Satu ayam bertelur 1 butir dalam 3 hari, jadi 2 butir dalam 6 hari. 6 ayam × 2 butir = 12.', 'One hen lays 1 egg in 3 days, so 2 eggs in 6 days. 6 hens × 2 eggs = 12.');
M(2, 'cerita', 'Sebuah siput memanjat dinding setinggi 10 m. Setiap siang ia naik 3 m dan setiap malam merosot 2 m. Pada hari ke berapa siput itu mencapai puncak?', 'A snail climbs a 10 m wall. Each day it climbs 3 m and each night it slips back 2 m. On which day does it reach the top?', ['8', '10', '7', '9'], 'Setiap hari-malam naik bersih 1 m. Setelah 7 hari ia berada di 7 m. Pada siang hari ke-8 naik 3 m → 10 m, sampai sebelum merosot.', 'Each full day it gains 1 m. After 7 days it is at 7 m. On day 8 it climbs 3 m → 10 m and reaches the top before slipping.');
M(1, 'bilangan', 'Bilangan genap terbesar yang terdiri atas angka 3, 8, 5, dan 6 (setiap angka dipakai sekali) adalah ....', 'What is the largest even number made from the digits 3, 8, 5 and 6 (each used once)?', ['8.536 // 8,536', '8.653 // 8,653', '8.635 // 8,635', '6.538 // 6,538'], 'Agar genap, angka satuan harus 8 atau 6. Pilih 6 di satuan agar 8 bisa di depan: 8.536. (8.653 dan 8.635 ganjil.)', 'To be even the last digit must be 8 or 6. Put 6 last so 8 can lead: 8,536. (8,653 and 8,635 are odd.)');
M(2, 'pecahan', 'Urutan pecahan dari yang terkecil adalah ....', 'Which list orders the fractions from smallest to largest?', ['1/3, 2/5, 1/2, 3/4', '1/2, 1/3, 2/5, 3/4', '3/4, 1/2, 2/5, 1/3', '1/3, 1/2, 2/5, 3/4'], 'Ubah ke desimal: 1/3 ≈ 0,33; 2/5 = 0,4; 1/2 = 0,5; 3/4 = 0,75.', 'As decimals: 1/3 ≈ 0.33; 2/5 = 0.4; 1/2 = 0.5; 3/4 = 0.75.');
M(1, 'geometri', 'Bangun datar yang memiliki 4 sisi sama panjang dan 4 sudut siku-siku adalah ....', 'Which flat shape has 4 equal sides and 4 right angles?', ['persegi // square', 'persegi panjang // rectangle', 'belah ketupat // rhombus', 'trapesium // trapezium'], 'Persegi: semua sisi sama dan semua sudut 90°. Belah ketupat sisinya sama tetapi sudutnya tidak selalu siku-siku.', 'A square has equal sides and all angles 90°. A rhombus has equal sides but not always right angles.');

/* ---------- Pembahasan contoh soal OMSI (lampiran) ---------- */
const CONTOH = [
  { n: 1, s: 'mtk', q: { id: `Diketahui ${fr('<i>a</i> − 20 + 25', 5)} = 10. Berapakah nilai <i>a</i>?`, en: `Given ${fr('<i>a</i> − 20 + 25', 5)} = 10, what is <i>a</i>?` }, o: ['35', '40', '45', '50'], a: 2, e: { id: 'Kalikan 5: <i>a</i> − 20 + 25 = 50 → <i>a</i> + 5 = 50 → <i>a</i> = 45.', en: 'Multiply by 5: <i>a</i> − 20 + 25 = 50 → <i>a</i> + 5 = 50 → <i>a</i> = 45.' } },
  { n: 2, s: 'mtk', q: { id: 'Nala (9 km/jam) dan ayah (12 km/jam) berlari dari rumah pukul 06.00 ke arah yang sama. Jarak keduanya setelah 15 menit adalah ... meter.', en: 'Nala (9 km/h) and Dad (12 km/h) run from home at 6:00 in the same direction. How many metres apart are they after 15 minutes?' }, o: ['45', '450', '600', '750'], a: 3, e: { id: 'Selisih kecepatan 3 km/jam. 15 menit = 1/4 jam → 3 × 1/4 = 0,75 km = 750 m.', en: 'Speed difference 3 km/h. 15 min = 1/4 h → 3 × 1/4 = 0.75 km = 750 m.' } },
  { n: 3, s: 'mtk', fig: sqFig([3, 4, 5], 12, 12), q: { id: 'Tiga persegi berarsir bersisi 3 cm, 4 cm, dan 5 cm berada di dalam persegi besar (lihat gambar). Luas daerah tidak diarsir adalah ... cm².', en: 'Three shaded squares with sides 3 cm, 4 cm and 5 cm sit inside a big square (see figure). What is the unshaded area in cm²?' }, o: ['50', '75', '82', '94'], a: 3, e: { id: 'Sisi besar = 3 + 4 + 5 = 12, luas 144. Berarsir = 9 + 16 + 25 = 50. Tidak diarsir = 144 − 50 = 94.', en: 'Big side = 3 + 4 + 5 = 12, area 144. Shaded = 9 + 16 + 25 = 50. Unshaded = 144 − 50 = 94.' } },
  { n: 4, s: 'mtk', q: { id: 'Ferdi menyusun 3 buku (Matematika, IPA, IPS) berdampingan. Buku Matematika tidak boleh di tengah. Banyak cara menyusunnya?', en: 'Ferdi lines up 3 books (Maths, Science, Social Studies). The Maths book may not be in the middle. How many ways?' }, o: ['2', '3', '4', '6'], a: 2, e: { id: 'Semua susunan 6. Matematika di tengah ada 2. 6 − 2 = 4 cara.', en: 'All arrangements: 6. Maths in the middle: 2. 6 − 2 = 4 ways.' } },
  { n: 5, s: 'mtk', q: { id: 'Baju + sepatu = 26; sepatu + baju − celana = 13; celana + baju + sepatu = ?', en: 'Shirt + shoe = 26; shoe + shirt − trousers = 13; trousers + shirt + shoe = ?' }, o: ['38', '39', '40', '41'], a: 1, e: { id: 'Dari dua persamaan pertama: 26 − celana = 13 → celana = 13. Jadi 13 + 26 = 39.', en: 'From the first two: 26 − trousers = 13 → trousers = 13. So 13 + 26 = 39.' } },
  { n: 6, s: 'mtk', q: { id: 'Berapa banyak dari bilangan 5, 9, 55, 81, 125, 225 yang merupakan faktor dari 2025?', en: 'How many of 5, 9, 55, 81, 125, 225 are factors of 2025?' }, o: ['3', '4', '5', '6'], a: 1, e: { id: '2025 = 81 × 25 = 3⁴ × 5². Faktor: 5, 9, 81, 225. Bukan faktor: 55 (ada 11), 125 (butuh 5³). Jadi 4.', en: '2025 = 81 × 25 = 3⁴ × 5². Factors: 5, 9, 81, 225. Not: 55 (has 11), 125 (needs 5³). So 4.' } },
  { n: 7, s: 'mtk', fig: angFig(35, 105), q: { id: 'Berapa nilai <i>x</i> pada gambar?', en: 'What is <i>x</i> in the figure?' }, o: ['130', '135', '140', '145'], a: 0, e: { id: 'Segitiga atas: 180 − 35 − 105 = 40°. Segitiga bawah: 180 − 90 − 40 = 50°. <i>x</i> = 180 − 50 = 130.', en: 'Top triangle: 180 − 35 − 105 = 40°. Lower triangle: 180 − 90 − 40 = 50°. <i>x</i> = 180 − 50 = 130.' } },
  { n: 8, s: 'mtk', q: { id: 'Soal labirin bilangan prima (lihat gambar pada lembar contoh).', en: 'Prime-number maze (see the picture on the sample sheet).' }, o: ['49', '54', '60', '62'], a: -1, e: { id: 'Soal ini harus ditelusuri langsung pada gambar labirin, jadi kuncinya tidak kami cantumkan. Tips: telusuri dari "Masuk" ke "Keluar", catat setiap bilangan yang dilewati, lalu jumlahkan. Ingat bilangan prima: 2, 3, 5, 7, 11, 13, 17, 19, 23, 29.', en: 'This one must be traced on the maze picture itself, so no key is given. Tip: trace from "In" to "Out", write down each number you pass, then add them. Primes: 2, 3, 5, 7, 11, 13, 17, 19, 23, 29.' } },
  { n: 9, s: 'mtk', q: { id: 'Pak Dedi memelihara kambing dan bebek. Jumlah kaki 94 dan jumlah mata 60. Selisih banyak kambing dan bebek?', en: 'Mr Dedi keeps goats and ducks. There are 94 legs and 60 eyes. What is the difference between the number of goats and ducks?' }, o: ['30', '15', '8', '4'], a: 3, e: { id: '60 mata → 30 hewan. Jika semua bebek: 60 kaki. Kelebihan 34 kaki : 2 = 17 kambing, bebek 13. Selisih 4.', en: '60 eyes → 30 animals. If all ducks: 60 legs. Extra 34 legs ÷ 2 = 17 goats, 13 ducks. Difference 4.' } },
  { n: 10, s: 'mtk', q: { id: 'Lima kucing (Cibu, Oyen, Hitam, Empus, Beru) duduk berbaris. Cibu di samping Oyen. Empus tidak di samping Beru. Siapa yang tidak mungkin di tengah?', en: 'Five cats (Cibu, Oyen, Hitam, Empus, Beru) sit in a row. Cibu is next to Oyen. Empus is not next to Beru. Who cannot be in the middle?' }, o: ['Cibu', 'Oyen', 'Hitam', 'Empus'], a: 2, e: { id: 'Jika Hitam di tengah, Cibu–Oyen mengisi satu sisi dan Empus–Beru terpaksa bersebelahan di sisi lain.', en: 'If Hitam is in the middle, Cibu–Oyen fill one side and Empus–Beru are forced together on the other.' } },
  { n: 11, s: 'ipa', q: { id: 'Jaring makanan (lihat gambar pada lembar contoh): organisme apa yang terpengaruh jika tanaman jagung diserang penyakit?', en: 'Food web (see the sample sheet): which organism is affected if the corn plants get a disease?' }, o: [{ id: 'Kupu-kupu berkurang karena makanannya berkurang', en: 'Butterflies decrease because their food decreases' }, { id: 'Belalang bertambah karena tidak terpengaruh', en: 'Grasshoppers increase because they are not affected' }, { id: 'Tikus berkurang karena sumber makanannya menurun', en: 'Rats decrease because their food supply falls' }, { id: 'Katak tidak terpengaruh', en: 'Frogs are not affected' }], a: 2, e: { id: 'Jagung adalah sumber makanan rantai yang menuju tikus (jagung → belalang/tikus). Jika jagung berkurang, pemakannya ikut berkurang. Kupu-kupu memakan bunga lain, dan katak ikut terpengaruh lewat belalang.', en: 'Corn feeds the chain that leads to the rats (corn → grasshoppers/rats). Less corn means fewer of the animals that depend on it. Butterflies feed on other flowers, and frogs are affected through grasshoppers.' } },
  { n: 12, s: 'ipa', q: { id: 'Gurita dapat mengubah warna kulit menyerupai lingkungannya. Selain menghindari predator, adaptasi ini menguntungkan dalam mencari mangsa karena ....', en: 'An octopus can change its skin to match its surroundings. Besides avoiding predators, this helps it hunt because ....' }, o: [{ id: 'gurita terlihat lebih besar sehingga mangsa takut', en: 'it looks bigger so prey freeze' }, { id: 'perubahan warna mengejutkan mangsa', en: 'the colour change shocks the prey' }, { id: 'gurita dapat mendekati mangsa tanpa terdeteksi', en: 'it can approach prey without being noticed' }, { id: 'warna cerah menarik mangsa mendekat', en: 'bright colours lure prey closer' }], a: 2, e: { id: 'Kamuflase membuat gurita tidak terlihat, sehingga bisa mendekati atau menunggu mangsa diam-diam.', en: 'Camouflage hides the octopus, so it can sneak up on prey or wait unseen.' } },
  { n: 13, s: 'ipa', q: { id: 'Bahan bakar fosil menjadi salah satu penyebab pemanasan global karena ....', en: 'Fossil fuels are one cause of global warming because ....' }, o: [{ id: 'menghasilkan panas', en: 'they produce heat' }, { id: 'menghasilkan oksigen', en: 'they produce oxygen' }, { id: 'merupakan sumber daya tak terbarukan', en: 'they are non-renewable' }, { id: 'menghasilkan karbon dioksida', en: 'they produce carbon dioxide' }], a: 3, e: { id: 'Pembakaran bahan bakar fosil melepas karbon dioksida (gas rumah kaca) yang menahan panas di atmosfer.', en: 'Burning fossil fuels releases carbon dioxide, a greenhouse gas that traps heat.' } },
  { n: 14, s: 'ipa', q: { id: 'Telur yang sama diletakkan di 350 mL air dengan 0, 2, dan 5 sendok garam: tenggelam, melayang, mengapung. Tujuan percobaan adalah ....', en: 'Identical eggs are put in 350 mL of water with 0, 2 and 5 spoons of salt: they sink, hover, float. The aim is ....' }, o: [{ id: 'mengetahui kualitas telur', en: 'to test egg quality' }, { id: 'mengetahui pengaruh jumlah garam terlarut terhadap posisi telur', en: 'to see how dissolved salt affects the egg\'s position' }, { id: 'mengetahui pengaruh larutan pada kualitas telur', en: 'to see how the solution affects egg quality' }, { id: 'mengetahui pengaruh jenis air', en: 'to see how the type of water matters' }], a: 1, e: { id: 'Yang diubah hanya jumlah garam, yang diamati posisi telur. Soal no. 15 pada lembar contoh sama dengan no. 14.', en: 'Only the salt changes and the egg position is observed. Question 15 on the sample sheet repeats question 14.' } },
  { n: 16, s: 'ipa', q: { id: 'Nala menguji warna lampu terhadap fotosintesis: tanpa cahaya 0–1, merah 18–22, biru 16–20, hijau 5–8 gelembung O₂/menit. Kesimpulan yang tepat?', en: 'Nala tests light colour on photosynthesis: no light 0–1, red 18–22, blue 16–20, green 5–8 O₂ bubbles/min. Best conclusion?' }, o: [{ id: 'tumbuhan tidak berfotosintesis dengan lampu hijau', en: 'plants cannot photosynthesise under green light' }, { id: 'gelembung pada P0 berasal dari respirasi', en: 'bubbles in P0 come from respiration' }, { id: 'warna terbaik untuk fotosintesis adalah merah dan biru', en: 'red and blue are the best colours for photosynthesis' }, { id: 'hijau lebih baik daripada biru', en: 'green is better than blue' }], a: 2, e: { id: 'Gelembung terbanyak pada lampu merah dan biru. Lampu hijau masih menghasilkan gelembung (5–8), jadi pilihan A salah.', en: 'Most bubbles under red and blue. Green still gives 5–8 bubbles, so option A is wrong.' } },
  { n: 17, s: 'ipa', q: { id: 'Menanam banyak varietas padi sekaligus mengurangi risiko gagal panen karena ....', en: 'Planting many rice varieties together lowers the risk of crop failure because ....' }, o: [{ id: 'tanah otomatis lebih subur', en: 'the soil becomes fertile by itself' }, { id: 'semua padi panen bersamaan', en: 'all rice is harvested at once' }, { id: 'varietas bersaing sehingga hama tidak menemukan makanan', en: 'varieties compete so pests find no food' }, { id: 'setiap varietas punya ketahanan berbeda terhadap hama/penyakit', en: 'each variety resists pests and diseases differently' }], a: 3, e: { id: 'Jika satu varietas terserang, varietas lain yang tahan tetap hidup.', en: 'If one variety is attacked, the resistant ones survive.' } },
  { n: 18, s: 'ipa', q: { id: 'Suhu air: 0 menit 30 °C, naik 10 °C tiap menit sampai 7 menit 100 °C. Suhu setelah 2,5 menit?', en: 'Water: 30 °C at 0 min, rising 10 °C each minute to 100 °C at 7 min. Temperature after 2.5 minutes?' }, o: ['55 °C', '57,5 °C // 57.5 °C', '60 °C', '65 °C'], a: 0, e: { id: '30 + 10 × 2,5 = 55 °C.', en: '30 + 10 × 2.5 = 55 °C.' } },
  { n: 19, s: 'ipa', q: { id: 'Banjir rob di pesisir membuat air sumur warga menjadi asin. Perubahan ini disebabkan proses ....', en: 'Coastal tidal flooding makes well water salty. This is caused by ....' }, o: [{ id: 'difusi', en: 'diffusion' }, { id: 'osmosis', en: 'osmosis' }, { id: 'transport aktif', en: 'active transport' }, { id: 'respirasi', en: 'respiration' }], a: 0, e: { id: 'Garam dari air laut menyebar ke air sumur yang tawar, dari tempat pekat ke kurang pekat (difusi). Osmosis adalah perpindahan air melalui selaput, yang tidak terjadi di sini. Catatan: ini analisis kami, bukan kunci resmi.', en: 'Salt from the sea spreads into fresh well water, from high to low concentration (diffusion). Osmosis is water crossing a membrane, which is not happening here. Note: this is our reasoning, not an official key.' } },
  { n: 20, s: 'ipa', q: { id: 'Di sekitar Patahan Cimandiri ada permukaan bumi yang menonjol akibat gaya tekan yang mendorong batuan ke atas. Bagian itu disebut ....', en: 'Near the Cimandiri Fault, parts of the land bulge up because forces push the rock upward. These parts are called ....' }, o: [{ id: 'dataran rendah', en: 'lowlands' }, { id: 'lembah', en: 'valleys' }, { id: 'pegunungan atau perbukitan', en: 'mountains or hills' }, { id: 'patahan turun', en: 'a sunken fault block' }], a: 2, e: { id: 'Batuan yang terdorong ke atas membentuk tonjolan tinggi: pegunungan atau perbukitan.', en: 'Rock pushed upward forms high ground: mountains or hills.' } },
];
CONTOH.forEach(c => c.o = c.o.map(x => typeof x === 'string' ? (x.includes(' // ') ? { id: x.split(' // ')[0], en: x.split(' // ')[1] } : { id: x, en: x }) : x));
