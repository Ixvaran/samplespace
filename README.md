# Samplespace

Web aplikasi belajar mandiri untuk mata kuliah **Metode Sampling** (Statistika), dirancang sebagai persiapan UAS dengan pendekatan interaktif (*Brilliant × Seeing Theory*). Mendukung mode terang/gelap, penyimpanan progres lokal (`localStorage`), dan dua mode build: **offline single-file** serta **web production** (tanpa scan naskah ujian).

## Fitur Utama

- **Persiapan UAS (`#`)** — Beranda dengan ringkasan progres, tiga topik prioritas, dan akses cepat ke seluruh fitur.
- **Materi Pembelajaran (`#materi`)** — 10 bab (54 bagian) mencakup intuisi, teori, rumus KaTeX, pembuktian, contoh hitungan, interpretasi, dan jebakan umum. Prioritas pada Scheaffer Bab 6 (rasio, regresi, selisih), Bab 9 (*two-stage cluster*), dan Bab 10 (estimasi ukuran populasi).
- **Lab Sampling (`#lab`)** — Simulasi interaktif dengan populasi contoh, dilengkapi kalkulator statistik yang dapat diedit untuk tiga topik utama (dua tahap berukuran sama, tangkap ulang, dan variabel bantu).
- **Bank Soal (`#bank`)** — Memisahkan arsip UAS (11 tahun, 71 soal/subsoal dari naskah yang mengampu Bu Rita Rahmawati) dari catatan review dan latihan tambahan asistensi (8 catatan, 20 latihan).
- **Prediksi UAS 2026/2027 (`#prediksi`)** — 10 soal latihan orisinal terpisah dari naskah asli, lengkap dengan *hint*, langkah penyelesaian, dan alasan pemilihan topik.
- **Latihan & Simulasi UAS (`#latihan`, `#simulasi`)** — Latihan adaptif dan simulasi berbatas waktu (*timer* tetap berjalan meski halaman ditutup). Soal angka dan pilihan ganda dinilai otomatis; uraian dinilai mandiri.
- **Cheat Sheet (`#cheat`)** — Penyimpanan rumus pilihan dan dua bidang catatan untuk membantu menyusun lembar catatan A4 bolak-balik tulisan tangan.
- **Progres Belajar (`#progres`)** — Ringkasan bab selesai dan riwayat hasil latihan tersimpan lokal per browser dan asal URL.

## Struktur Proyek

```text
├── index.html               # Entry HTML & inisialisasi tema (ss.theme)
├── package.json             # Dependensi & skrip npm (Node 22.x)
├── vite.config.js           # Konfigurasi Vite (offline singlefile vs web build)
├── vercel.json              # Konfigurasi deployment Vercel
├── src/
│   ├── main.jsx             # Router hash, layout header/footer, root React
│   ├── Home.jsx             # Beranda & halaman progres
│   ├── Course.jsx           # Materi pembelajaran & Cheat Sheet
│   ├── basics.js            # Konten bab dasar
│   ├── priority.js          # Konten bab prioritas (6, 9, 10)
│   ├── Lab.jsx              # Visualisasi & simulasi sampling
│   ├── Calculator.jsx       # Kalkulator statistik interaktif
│   ├── stats.js             # Fungsi perhitungan statistik & sampling
│   ├── Practice.jsx         # Bank soal, latihan adaptif, simulasi & prediksi
│   ├── exams.js             # Adaptasi soal & pembahasan arsip UAS
│   ├── review.js            # Catatan & latihan asistensi
│   ├── predictions.js       # 10 soal prediksi orisinal 2026/2027
│   ├── localPapers.js       # Loader scan naskah lokal (build offline)
│   ├── noPapers.js          # Stub kosong untuk build web (tanpa scan)
│   ├── Art.jsx & art/       # Ilustrasi visual beranda
│   ├── ui.jsx & model.js    # Komponen utilitas & helper state
│   └── style.css & lab.css  # Styling tema terang/gelap & lab
├── scripts/
│   └── check-browser.mjs    # Verifikasi end-to-end offline via Playwright
└── tests/
    └── sampling.test.js     # Pengujian integritas data & logika statistik
```

## Prasyarat & Pengembangan Lokal

- **Node.js** `22.12+` (direkomendasikan `22.x`)
- **npm** `10+`

```bash
# Install dependensi
npm ci

# Jalankan server pengembangan lokal
npm run dev
```

## Build: Offline vs Web

| Perintah | Output | Kegunaan |
| :--- | :--- | :--- |
| `npm run build` | `dist/index.html` | Build **offline** satu berkas HTML mandiri (memuat scan di `src/papers/` jika tersedia secara lokal). |
| `npm run build:web` | `web-dist/` | Build **web production** untuk hosting. Otomatis mengganti `localPapers.js` dengan `noPapers.js` sehingga scan naskah tidak ikut ter-bundle. |
| `npm run preview` | — | Pratinjau lokal hasil build offline. |
| `npx vite preview --mode web` | — | Pratinjau lokal hasil build web. |

## Pengujian

```bash
# Jalankan unit test (validasi KaTeX, integritas bank soal, logika sampling)
npm test

# Verifikasi browser otomatis untuk build offline (memerlukan Google Chrome)
node scripts/check-browser.mjs
```

## Deployment (GitHub & Vercel)

Proyek ini terhubung langsung ke Vercel melalui repository GitHub. Setiap `push` ke branch `main` akan memicu deployment production otomatis ke https://samplespace-seven.vercel.app.

- **Framework Preset:** Vite
- **Install Command:** `npm ci`
- **Build Command:** `npm run build:web`
- **Output Directory:** `web-dist`
- **Node.js Version:** `22.x`

## Catatan Privasi & Hak Cipta

- Aplikasi ini dibuat untuk **keperluan belajar mandiri**. Pembahasan soal disusun sebagai bahan belajar, bukan kunci jawaban resmi.
- Folder `src/papers/` (scan naskah), `dist/`, `web-dist/`, `.env*`, `.vercel/`, `.qa/`, `Samplespace.png`, dan `GEMINI.md` dikecualikan dari Git melalui `.gitignore`.
- Build web tidak menyertakan gambar scan naskah, namun teks adaptasi soal, materi, dan pembahasan tetap dikirim ke browser. Jika suatu saat ingin membatasi akses URL production hanya untuk pemilik akun, aktifkan *Vercel Deployment Protection* (**All Deployments**) di pengaturan proyek Vercel.
- Data progres belajar disimpan lokal di browser (`localStorage`) dan tidak disinkronkan antarperangkat.
