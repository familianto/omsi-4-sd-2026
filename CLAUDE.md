# CLAUDE.md — Latihan OMSI Kelas 4

Web latihan Olimpiade Matematika Sains Indonesia (OMSI) untuk kelas 4 SD: IPA + Matematika, dwibahasa (ID/EN), 3 level, mode Latihan, Tantangan (gaya Kahoot), dan Simulasi OMSI (40 soal, 90 menit, +4/−1/0). Halaman statis satu file, tanpa framework dan tanpa backend.

## Struktur
- `src/shell.html` — HTML + CSS (token warna di `:root`, mode gelap via `prefers-color-scheme` dan `data-theme`). Placeholder `<script>/*SCRIPTS*/</script>` diisi saat build.
- `src/ipa.js` — bank soal IPA tulisan tangan: `I(level, topik, soal_id, soal_en, [opsi], penjelasan_id, penjelasan_en, fig?)`.
- `src/gen.js` — helper (`fmt`, `both`, `NO`, `TMO`, `fr`, `sqFig`, `angFig`), **generator soal acak** `G(subj, topik, [level], fn)`, soal logika tetap `M(...)`, dan `CONTOH` (pembahasan contoh soal resmi).
- `src/teori.js` — pembahasan bertahap: kartu **teori dasar** `TH` (dwibahasa, dengan visual), pemetaan soal → teori (`TH_RULES` untuk soal tetap, `TH_PREFIX` untuk generator, `CONTOH_TH`), pemecah langkah `stepsOf()` (memecah penjelasan per kalimat), pustaka visual `VZ` (tabel, model batang, grafik garis, jam, garis waktu, dll.), dan visual khusus per soal `VIZ` yang membaca parameter dari `key` generator.
- `src/omsi2026.js` — **soal riil Penyisihan OMSI 2026** (`OMSI26`, 40 soal: 1–15 MTK, 16–40 IPA), ditulis ulang dwibahasa dengan gambar SVG buatan sendiri (`F26`). Urutan soal dan pilihan A–D **sama dengan naskah** (tidak diacak); `a` = indeks kunci. Berisi juga kartu teori tambahan (roda gigi, rute, xilem-floem, kingdom, otak, campuran, tuas, dll.). Label dua bahasa di dalam SVG memakai `BT()` (tspan), di HTML memakai `BI()`.
- `src/app.js` — aplikasi: router hash (`#beranda #latihan #tantangan #simulasi #omsi2026 #contoh`), pengambilan soal `draw()`, tiga mode, lencana/XP, localStorage (prefix `omsi4_`).
- `src/build.py` — gabungkan semuanya menjadi `index.html` di root (dibungkus IIFE).
- `test/run.py` — uji end-to-end Playwright (desktop 1280 & HP 390): latihan, tantangan, simulasi, ganti bahasa; screenshot ke `test/shots/`.

## Perintah
- Build: `python3 src/build.py` (wajib setelah mengubah apa pun di `src/`; `index.html` ikut di-commit karena itulah yang di-deploy).
- Uji: `pip install playwright && playwright install chromium`, lalu `python3 test/run.py`. Harus lolos tanpa `pageerror` dan `scrollWidth` = lebar viewport (tidak ada scroll ke samping).
- Uji generator cepat (Node): muat `ipa.js` + `gen.js`, panggil setiap `GEN[i].f(level)` ratusan kali, pastikan 4 opsi unik di kedua bahasa dan tidak ada `NaN/undefined`.

## Aturan penulisan soal (penting)
- **Jawaban benar SELALU opsi pertama** di data (`I`, `M`, dan hasil generator). Opsi diacak saat tampil (`makeQ`). Karena itu, penjelasan **tidak boleh menyebut huruf** (A/B/C/D), sebut isinya.
- Opsi dwibahasa ditulis `"teks id // text en"`; tanpa `//` berarti sama di kedua bahasa (angka).
- Generator mengembalikan `{ key, q:{id,en}, o:[4 opsi], e:{id,en}, fig? }`. `key` harus memuat semua parameter acak (dipakai untuk melacak soal yang sudah dilihat). Kembalikan `null` bila kombinasi acak tidak valid; `genOne()` akan mencoba ulang.
- Untuk teks dwibahasa di generator pakai `both(L => L.t(id, en))`; angka lewat `L.n(x)` (ID: 1.234,5 / EN: 1,234.5). Opsi angka pakai `NO(benar, [pengecoh], satuan)`.
- Topik valid: IPA `tumbuhan hewan ekosistem tubuh zat gaya energi bumi percobaan`; MTK `bilangan pecahan geometri pola cerita logika`. Topik baru harus ditambahkan juga ke `TOPIC` dan `TOPICS` di `app.js`.
- Level: 1 Mudah (konsep), 2 Sedang (setara contoh OMSI), 3 Sulit (nalar beberapa langkah).
- Penjelasan (`e`) ditulis sebagai kalimat-kalimat berurutan: setiap kalimat menjadi satu langkah di pembahasan. Awali kalimat baru dengan huruf kapital/angka/simbol agar terpecah dengan benar.
- Soal baru otomatis mendapat teori lewat `TH_RULES`/`TH_PREFIX`; generator baru sebaiknya diberi entri `TH_PREFIX` dan, bila berguna, fungsi `VIZ[prefix]` yang membaca parameter dari `key`.

## Menu OMSI 2026 (Asli)
Empat tab: Hitung skor (lembar jawaban 40 nomor, disimpan di localStorage `omsi4_o26ans`), Kunci jawaban, Pembahasan (format bertahap yang sama), Kerjakan ulang (`simStart26()` memakai mesin Simulasi dengan `SM.src = 'omsi2026'`, 90 menit, urutan asli). Kunci bukan kunci resmi panitia.

## Konfigurasi yang sering diubah (app.js)
- `QT` — waktu per soal Tantangan (detik): Mudah 125, Sedang 110, Sulit 90.
- `SIMCFG` — komposisi & durasi simulasi (`full`: 15 MTK + 25 IPA, 90 menit; `half`: 8 + 12, 45 menit).
- Skor tantangan di `chAnswer()`; lencana di `BADGES`; peringkat di `RANKS`.

## Desain
Minimalis, sedikit warna: tinta grafit di atas putih, satu aksen biru; hijau/merah hanya untuk benar/salah. Font Lexend. Pilihan jawaban berbentuk bulatan LJK. Target sentuh ≥ 44px, teks isi ≥ 16px, satu kolom ≤ 860px. Jangan tambah warna atau dekorasi tanpa alasan.

## Deploy
Situs statis: `index.html` di root. Vercel (Framework preset: Other, tanpa build command) atau GitHub Pages (branch `main`, folder `/`).
