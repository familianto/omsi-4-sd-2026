# HANDOFF_SPRINT01 — Latihan OMSI Kelas 4

Tanggal: 5 Desember 2026 (sehari sebelum babak penyisihan OMSI-11, Minggu 6 Des, 07.30 WIB).

## Status saat ini
- Repo: https://github.com/familianto/omsi-4-sd-2026
- Versi pertama selesai di chat Claude dan terbit sebagai artifact claude.ai: https://claude.ai/artifact/TWPoVR4DxE6F2rZ93R7RVd
- Isi bank soal: 108 IPA tulisan tangan (L1 39, L2 35, L3 34), 15 soal logika/matematika tetap, 32 generator acak (26 Matematika, 6 IPA berbasis data), 19 pembahasan contoh soal resmi.
- Sudah diuji: semua generator × 400 percobaan tanpa opsi ganda/NaN; uji Playwright desktop & HP tanpa error; tidak ada soal berulang lintas sesi (latihan + tantangan + 1 simulasi penuh).
- Perubahan terakhir: waktu per soal Tantangan per level — Mudah 125, Sedang 110, Sulit 90 detik (`QT` di `src/app.js`).

- Pembahasan bertahap (5 Des): setiap soal di Latihan kini menampilkan teori dasar (61 kartu: 33 IPA, 28 Matematika; 35 dengan gambar/tabel), langkah penyelesaian bernomor, dan visual khusus soal (grafik, model batang, tabel kelipatan, jam, garis waktu, dll.). Di Simulasi/Tantangan/Daftar soal teori dilipat secara bawaan.

- Menu OMSI 2026 (Asli) (6 Des): 40 soal riil penyisihan OMSI-11, ditulis ulang dwibahasa dengan gambar digambar ulang; kunci, pembahasan bertahap, penghitung skor dari jawaban anak, dan simulasi ulang 90 menit. Kunci = pengerjaan sendiri (no. 24, 29, 37 punya catatan tafsiran).

## Catatan
- Contoh no. 8 (labirin) tidak diberi kunci karena harus ditelusuri pada gambar.
- Kunci contoh no. 19 (difusi) adalah analisis sendiri, bukan kunci resmi.
- Progres anak disimpan di localStorage browser (per perangkat).

## Ide sprint berikutnya
1. Deploy ke Vercel / GitHub Pages agar bisa diakses publik dengan domain sendiri.
2. Tambah soal IPA (target ≥ 60 per level) agar simulasi berulang tidak memakai soal yang sama.
3. Soal bergambar IPA (SVG: rangkaian listrik, fase bulan, rantai makanan).
4. Mode "ulangi soal yang salah" dari riwayat simulasi.
5. Ekspor/impor progres (kode salin-tempel) agar bisa pindah perangkat.
6. Level kelas 5–6 (bank & generator terpisah).
