// Page numbers count the PDF pages, including scans. Worked answers are independent of the exam author.
const papers = {
  16: { year: '2013/2014', solo: true },
  17: { year: '2012/2013', solo: true },
  1: { year: '2025/2026' },
  2: { year: '2025/2026' },
  3: { year: '2025/2026' },
  4: { year: '2024/2025' },
  9: { year: '2019/2020' },
  10: { year: '2019/2020' },
  11: { year: '2018/2019' },
  12: { year: '2017/2018' },
  13: { year: '2016/2017' },
  14: { year: '2015/2016' },
  15: { year: '2014/2015' },
  18: { year: '2011/2012' },
}

function question(page, number, topic, title, prompt, hint, steps, grade = {}) {
  return { solo: false, ...papers[page], page, number, topic, title, prompt, hint, steps, ...grade }
}

const variance =
  'Populasi terdiri atas 2, 4, 6, 8, 10, 12. Ambil sampel acak tanpa pengembalian dan abaikan urutan. Naskah tidak mencantumkan ukuran n. '
const sample =
  'Dari 120 unit, sampel acak sederhana tanpa pengembalian menghasilkan 35,51 · 36,47 · 32,62 · 38,24 · 30,19 · 29,79 · 26,38 · 32,21 · 28,94 · 34,16 · 38,05 · 27,49. '
const factory =
  'Empat pabrik memiliki 1.500, 2.000, 2.500, dan 3.000 pegawai. Sampel acak per pabrik berukuran 50, 75, 100, dan 125. Yang absen karena flu berturut-turut 5, 8, 12, dan 15 orang. '
const scores =
  'Dari 60 kelompok siswa, 10 dipilih dengan sampling kelompok sederhana. Banyak siswa tiap kelompok terpilih adalah 25, 20, 15, 25, 12, 22, 17, 25, 24, 15. Total skor masing-masing 1.575, 1.500, 1.290, 1.625, 804, 1.722, 1.309, 1.325, 1.320, 900. Jumlah siswi masing-masing 10, 13, 8, 14, 5, 6, 8, 10, 10, 6. '
const groupSteps = [
  'Sebutkan tujuan survei, populasi sasaran, wilayah, periode, variabel, dan parameter yang kamu duga.',
  'Jelaskan kerangka sampel, alasan pemilihan metode, ukuran sampel, dan proses pengacakan yang benar-benar dilakukan kelompokmu.',
  'Uraikan satu hasil beserta satuan, ketidakpastian, interpretasi, dan kemungkinan bias. Gunakan angka dari laporan kelompokmu sendiri.',
]
const groupDifference = [
  'Stratifikasi menjamin setiap kelompok terwakili. Contohnya, pisahkan mahasiswa menurut angkatan, lalu ambil sampel acak di setiap angkatan. Gabungkan dengan bobot ukuran angkatan.',
  'Cluster satu tahap menghemat perjalanan. Pilih sebagian sekolah secara acak, lalu wawancarai seluruh siswa di sekolah terpilih.',
  'Cluster dua tahap mengurangi beban di sekolah besar. Pilih sebagian sekolah, lalu pilih sebagian siswa secara acak di setiap sekolah terpilih. Perhitungkan peluang di kedua tahap.',
]

const solo = [
  question(
    16,
    '1a',
    'srs',
    'Variansi sampel terpilih',
    variance + 'Hitung variansi sampel terpilih dan bedakan dengan dua definisi variansi populasi.',
    'Pisahkan pembagi N, N − 1, dan n − 1. Pastikan data sampel memang tersedia.',
    [
      'Rata-rata populasi 7. Jumlah kuadrat simpangan terhadap 7 adalah 25 + 9 + 1 + 1 + 9 + 25 = 70.',
      'Variansi populasi dengan pembagi N ialah σ² = 70/6 ≈ 11,667. Dengan pembagi N − 1 diperoleh S² = 70/5 = 14.',
      'Untuk sampel, s² = Σ(xᵢ − x̄)²/(n − 1). Angka tunggal tidak bisa ditentukan tanpa mengetahui sampelnya. Sebagai ilustrasi saja, sampel (2, 4) memberi x̄ = 3 dan s² = 2.',
    ],
  ),
  question(
    16,
    '1b',
    'srs',
    'Banyak sampel yang mungkin',
    variance + 'Berapa banyak sampel yang bisa dibentuk?',
    'Gunakan kombinasi, sebab (2, 4) dan (4, 2) mewakili sampel yang sama.',
    [
      'Ada enam pilihan untuk unit pertama, lima untuk unit kedua, dan seterusnya. Setiap kelompok terhitung n! kali jika urutan masih diperhatikan.',
      'Banyak sampel adalah C(6, n) = 6! / [n!(6 − n)!]. Tanpa nilai n tidak ada satu jawaban numerik.',
      'Untuk n = 2, 3, 4, 5, 6, hasilnya berturut-turut 15, 20, 15, 6, dan 1 sampel.',
    ],
  ),
  question(
    16,
    '1c',
    'srs',
    'Daftar variansi sampel',
    variance + 'Hitung s² untuk setiap sampel yang mungkin. Nyatakan asumsi yang kamu gunakan.',
    'Untuk ilustrasi n = 2, kelompokkan semua pasangan menurut selisih nilainya.',
    [
      'Ambil n = 2 sebagai ilustrasi karena ukuran sampel asli tidak tercetak. Untuk dua nilai a dan b, s² = (a − b)²/2.',
      'Selisih 2 memberi s² = 2 untuk (2,4), (4,6), (6,8), (8,10), (10,12). Selisih 4 memberi s² = 8 untuk (2,6), (4,8), (6,10), (8,12).',
      'Selisih 6 memberi s² = 18 untuk (2,8), (4,10), (6,12). Selisih 8 memberi s² = 32 untuk (2,10), (4,12). Selisih 10 memberi s² = 50 untuk (2,12).',
      'Cek jumlahnya, 5 + 4 + 3 + 2 + 1 = 15 pasangan. Jika n berbeda, daftar harus dihitung ulang.',
    ],
  ),
  question(
    16,
    '1d',
    'srs',
    'Buktikan ketakbiasan s²',
    variance + 'Tunjukkan bahwa E(s²) = S² dengan pembagi populasi N − 1.',
    'Setiap pasangan unit memiliki probabilitas inklusi yang sama. Gunakan identitas jumlah kuadrat selisih pasangan.',
    [
      'Untuk ilustrasi n = 2, kelima nilai s² yang berbeda adalah 2, 8, 18, 32, 50 dengan frekuensi 5, 4, 3, 2, 1. Setiap pasangan sama mungkin.',
      'E(s²) = (5×2 + 4×8 + 3×18 + 2×32 + 50)/15 = 14. Ini sama dengan S² = 70/5.',
      'Untuk n ≥ 2, tulis s² = Σ(i < j) (xᵢ − xⱼ)²/[n(n − 1)] dengan penjumlahan atas pasangan sampel. Peluang pasangan tertentu masuk sampel adalah n(n − 1)/[N(N − 1)].',
      'Maka E(s²) sama dengan jumlah kuadrat selisih seluruh pasangan populasi dibagi N(N − 1). Pembilangnya NΣ(Xᵢ − X̄)², sehingga diperoleh S².',
    ],
  ),
  question(
    16,
    '2a',
    'srs',
    'Rata-rata populasi',
    sample + 'Tentukan nilai penduga rata-rata populasi.',
    'Gunakan ukuran sampel sebagai pembagi. Angka 120 adalah ukuran populasi.',
    [
      'Pada SRS tanpa pengembalian, semua unit punya peluang inklusi sama sehingga penduga tak bias untuk rata-rata adalah x̄.',
      'Jumlah 12 nilai sampel = 390,05. Bagi dengan 12 untuk memperoleh x̄ = 32,50417.',
      'Rata-rata dari seluruh 120 unit diperkirakan sekitar 32,50 satuan.',
    ],
    { answer: 32.50416667, tolerance: 0.005, unit: 'satuan' },
  ),
  question(
    16,
    '2b',
    'srs',
    'Interval kepercayaan 98%',
    sample + 'Tentukan interval kepercayaan 98% bagi rata-rata populasi.',
    'Taksir simpangan baku dari sampel. Perhatikan koreksi populasi terbatas dan nilai kritis dua sisi.',
    [
      'x̄ = 390,05/12 = 32,5042. Jumlah kuadrat data = 12.857,5835. Jadi s² = (12.857,5835 − 390,05²/12)/11 = 16,3030.',
      'SE = √[(1 − 12/120) × 16,3030/12] = 1,10577. Faktor 0,9 mengoreksi pengambilan tanpa pengembalian.',
      'Untuk sampel kecil dari populasi mendekati normal dan ragam tidak diketahui, gunakan pendekatan t dengan 11 derajat bebas. t pada kuantil 0,99 = 2,7181. Intervalnya 32,5042 ± 3,0056 atau [29,499, 35,510].',
      'Jika kuliah memakai pendekatan normal, z = 2,3263 memberi [29,932, 35,077]. Tuliskan pendekatanmu. Tingkat 98% mengacu pada cakupan jangka panjang prosedur interval.',
    ],
  ),
  question(
    16,
    '2c',
    'srs',
    'Ukuran sampel untuk presisi tertentu',
    sample +
      'Berapa ukuran sampel total untuk presisi ±1,5 dan α = 5%? Gunakan pendekatan normal dua sisi.',
    'Gunakan s² dari sampel awal untuk perencanaan. Bulatkan hasil akhir ke atas.',
    [
      'Dari data pendahuluan, s² = (12.857,5835 − 390,05²/12)/11 = 16,3030.',
      'Target B = 1,5. Dengan z = 1,96, syaratnya 1,96√[(1 − n/120) × 16,3030/n] ≤ 1,5.',
      'Susun ulang menjadi n ≥ 120 × 16,3030 / [120(1,5/1,96)² + 16,3030] = 22,5944.',
      'Diperlukan 23 unit secara keseluruhan. Jika 12 unit awal dapat digunakan, tambahkan 11 unit.',
    ],
    { answer: 23, tolerance: 0, unit: 'unit' },
  ),
  question(
    16,
    '3a',
    'strata',
    'Proporsi absen per pabrik',
    factory + 'Buat inferensi proporsi absen pada masing-masing pabrik dengan α = 5%.',
    'Hitung rasio absen di sampel setiap pabrik. Terapkan koreksi populasi terbatas secara terpisah.',
    [
      'Proporsi sampel per pabrik adalah 5/50 = 0,10, 8/75 = 0,10667, 12/100 = 0,12, dan 15/125 = 0,12.',
      'Untuk tiap pabrik h gunakan V̂ₕ = (1 − nₕ/Nₕ)p̂ₕ(1 − p̂ₕ)/(nₕ − 1). Contoh pabrik I, (1 − 50/1.500) × 0,10 × 0,90/49 = 0,00177551.',
      'Dengan pendekatan normal, interval marginal 95% ialah p̂ₕ ± 1,96√V̂ₕ. Pabrik I mendapat 1,74% sampai 18,26%. Pabrik II mendapat 3,77% sampai 17,57%.',
      'Pabrik III mendapat 5,73% sampai 18,27%. Pabrik IV mendapat 6,40% sampai 17,60%. Interval ini berlaku per pabrik. Pendekatan normal perlu kehati-hatian bila jumlah kasus kecil.',
    ],
  ),
  question(
    16,
    '3b',
    'strata',
    'Proporsi absen seluruh perusahaan',
    factory +
      'Buat inferensi proporsi absen seluruh perusahaan pada α = 5%. Masukkan estimasi titik dalam persen, lalu cocokkan intervalmu dengan pembahasan.',
    'Timbang tiap proporsi dengan bagian pabrik tersebut dari seluruh pegawai.',
    [
      'N = 9.000. Gunakan Wₕ = Nₕ/9.000, dengan p̂ₕ = 0,10, 0,10667, 0,12, dan 0,12.',
      'p̂ₛₜ = [1.500(5/50) + 2.000(8/75) + 2.500(12/100) + 3.000(15/125)]/9.000 = 0,113704.',
      'Karena sampel antarstrata independen, V̂ = ΣWₕ²(1 − nₕ/Nₕ)p̂ₕ(1 − p̂ₕ)/(nₕ − 1) = 0,000280218.',
      'B = 1,96√V̂ = 0,03281. Diperkirakan 11,37% pegawai absen karena flu, dengan interval kepercayaan normal 95% dari 8,09% sampai 14,65%.',
    ],
    { answer: 11.37037, tolerance: 0.01, unit: '%' },
  ),
  question(
    16,
    '3c',
    'strata',
    'Alokasi sampel dengan biaya berbeda',
    factory +
      'Biaya per pegawai pada keempat pabrik berturut-turut Rp10.000, Rp20.000, Rp30.000, dan Rp40.000. Tentukan ukuran sampel serta alokasi untuk presisi ±2,5 poin persentase pada α = 5%.',
    'Naskah memberi biaya. Gunakan alokasi optimum yang mempertimbangkan biaya dan nyatakan taksiran ragam yang dipakai.',
    [
      'Pakai Wₕ = Nₕ/9.000 dan ragam indikator awal sₕ² = nₕ p̂ₕ(1 − p̂ₕ)/(nₕ − 1). Diperoleh 0,09184, 0,09658, 0,10667, dan 0,10645.',
      'Bobot alokasi optimum aₕ sebanding dengan Nₕsₕ/√Cₕ. Normalkan hingga jumlahnya 1. Hasilnya 0,24507, 0,23694, 0,25414, dan 0,26385.',
      'Dengan nₕ baru = n aₕ, ragam rencana = A/n − D. Hitung A = ΣWₕ²sₕ²/aₕ = 0,10775143 dan D = ΣWₕ²sₕ²/Nₕ = 0,00001132.',
      'n ≥ A/[(0,025/1,96)² + D] = 619,22. Bulatkan ke 620. Dengan metode sisa terbesar, alokasi yang memenuhi target adalah 152, 147, 157, dan 164 pegawai. B setelah pembulatan ≈ 0,02498.',
      'Jika perkiraan awal ragam memakai p̂ₕ(1 − p̂ₕ) tanpa koreksi, hasilnya 613 dengan alokasi 150, 145, 156, dan 162. Tulis konvensi ragam agar hasil bisa diperiksa.',
    ],
  ),
  question(
    17,
    '1',
    'systematic',
    'Ketakbiasan sistematik metode B',
    'Dalam sampling sistematik metode B dengan ukuran sampel berbeda, apakah rata-rata sampel merupakan penduga tak bias bagi rata-rata populasi? Berikan contoh dan bukti.',
    'Tuliskan dulu peluang setiap awal. Bandingkan rata-rata antarsampel dengan rata-rata tertimbang menurut ukurannya.',
    [
      'Naskah tidak menjabarkan metode B. Untuk sistematik linear dengan awal seragam dari 1 sampai k dan berhenti di akhir daftar, rata-rata biasa tidak selalu tak bias.',
      'Ambil populasi berurutan 1, 2, 3, 4, 10 dan k = 2. Awal 1 menghasilkan (1, 3, 10) dengan rata-rata 14/3. Awal 2 menghasilkan (2, 4) dengan rata-rata 3.',
      'Nilai harapan = (14/3 + 3)/2 = 23/6, sedangkan rata-rata populasi = 20/5 = 4. Bias = −1/6.',
      'Secara umum, awal seragam memberi E(x̄ₛᵧ) = Σx̄ᵣ/k. Rata-rata populasi = Σnᵣx̄ᵣ/N. Jika metode B di kelas memilih awal dengan peluang nᵣ/N, rata-rata justru tak bias. Untuk awal seragam, alternatif tak bias ialah (k/N) kali total sampel.',
    ],
  ),
  question(
    17,
    '2a',
    'cluster',
    'Rata-rata skor siswa',
    scores + 'Taksir rata-rata skor per siswa serta batas kesalahannya. Masukkan rata-rata skor.',
    'Ukuran kelompok berbeda. Bagi jumlah skor gabungan dengan jumlah siswa gabungan. Gunakan residu total kelompok untuk ragam.',
    [
      'Jumlah siswa 200 dan total skor 13.370. Rata-rata ukuran kelompok m̄ = 20. Penduga rasio r = 13.370/200 = 66,85 poin per siswa.',
      'Untuk kelompok i hitung eᵢ = yᵢ − r mᵢ. Contoh kelompok pertama, 1.575 − 66,85 × 25 = −96,25.',
      'Jumlah kuadrat residu dibagi 9 memberi sₑ² = 47.193,6783. Maka V̂(r) ≈ (1 − 10/60)sₑ²/(10 × 20²) = 9,83202.',
      'B ≈ 2√V̂ = 6,27 poin. Estimasi rata-rata skor seluruh siswa adalah 66,85 ± 6,27 poin.',
    ],
    { answer: 66.85, tolerance: 0.005, unit: 'poin' },
  ),
  question(
    17,
    '2b',
    'cluster',
    'Proporsi siswi',
    scores +
      'Naskah menulis “proporsi score siswa Perempuannya”. Taksir proporsi siswi dan batas kesalahan yang didukung data. Masukkan proporsi dalam persen.',
    'Gunakan jumlah siswi sebagai pembilang. Adakah informasi tentang jumlah skor khusus siswi?',
    [
      'Data tidak memisahkan skor menurut jenis kelamin. Yang bisa diduga ialah proporsi siswi di antara semua siswa, bukan persentase skor yang disumbangkan siswi.',
      'Jumlah siswi 90 dari 200 siswa. p̂ = 90/200 = 0,45. Rata-rata ukuran kelompok 20.',
      'Hitung residu eᵢ = aᵢ − 0,45mᵢ. Contoh pertama 10 − 0,45 × 25 = −1,25. Diperoleh Σeᵢ²/9 = 4,99389.',
      'V̂ ≈ (1 − 10/60) × 4,99389/(10 × 20²) = 0,00104039. Dengan B ≈ 2√V̂, estimasinya 45% ± 6,45 poin persentase.',
    ],
    { answer: 45, tolerance: 0.01, unit: '%' },
  ),
  question(
    17,
    '3',
    'two',
    'Strata dan dua jenis cluster',
    'Jelaskan perbedaan penarikan sampel berstrata, cluster sederhana, dan cluster dua langkah.',
    'Kelompok mana yang terwakili? Setelah kelompok terpilih, siapa yang diukur?',
    groupDifference,
  ),
  question(
    17,
    '4',
    'survey',
    'Uraian proyek survei',
    'Ceritakan tugas kelompok yang kamu kerjakan secara singkat dan jelas.',
    'Sampaikan hubungan tujuan, rancangan, dan hasil. Gunakan tugas kelompokmu sendiri.',
    groupSteps,
  ),
]

const village =
  'Dari 80 desa, 8 dipilih acak. Di tiap desa terpilih, 20 dari 200 rumah tangga dipilih acak. Rata-rata pendapatan bulanan per desa dalam juta rupiah adalah 3,5 · 4,2 · 3,8 · 4,5 · 3,9 · 4,1 · 3,7 · 4,3. Ragam sampelnya 0,64 · 0,81 · 0,72 · 0,90 · 0,68 · 0,76 · 0,70 · 0,85. Soal memberi ragam antardesa 0,12. '
const villageBound = [
  'Ukuran desa sama sehingga rata-rata delapan rata-rata sampel = 32/8 = 4 juta rupiah. Rata-rata ragam di dalam desa = 6,06/8 = 0,7575.',
  'Ambil 0,12 dari soal sebagai taksiran ragam antarrata-rata sampel desa. Jika dihitung ulang dari angka tabel, ragam sampelnya 0,11143. Nyatakan angka yang kamu gunakan.',
  'Pada rumus taksiran ragam dua tahap, komponen antar = (1 − 8/80) × 0,12/8 = 0,0135. Koreksi dalam desa = (1 − 20/200) × 0,7575/(80 × 20) = 0,00042609.',
  'B ≈ 2√(0,0135 + 0,00042609) = 0,23602 juta rupiah. Jika 0,12 dimaksudkan sebagai ragam populasi antarrata-rata desa sejati, komponen dalam memakai 8 × 20 sebagai penyebut dan B menjadi 0,26654 juta.',
]
const company =
  'Sebuah perusahaan ingin menilai kinerja karyawan. Ada 50 orang di manajemen, 55 di keuangan, 150 di pemasaran, 45 di SDM, dan 500 di produksi. '
const turtle =
  'Tahun lalu jumlah penyu diperkirakan 1.000 sampai 1.200 ekor. Untuk direct sampling gunakan nilai rencana N = 1.200 dengan fraksi penangkapan p₁ = 0,25 dan p₂ = 0,25. '
const recent = [
  question(
    1,
    'PG 1',
    'two',
    'Satu tahap atau dua tahap',
    'Apa perbedaan utama antara cluster sampling satu tahap dan two-stage cluster sampling?',
    'Bayangkan sekolah sudah terpilih. Siapa yang akan didata di sekolah itu?',
    [
      'Pada satu tahap, semua elemen di setiap cluster terpilih diukur.',
      'Pada dua tahap, peneliti melakukan pengacakan lagi di dalam cluster terpilih. Jumlah tahap ditentukan oleh proses seleksi.',
    ],
    {
      options: [
        'Ukuran cluster yang digunakan',
        'Two-stage melakukan subsampling dalam cluster terpilih',
        'Cluster sampling lebih efisien',
        'Two-stage hanya untuk populasi kecil',
        'Tidak ada perbedaan signifikan',
      ],
      answer: 1,
    },
  ),
  question(
    1,
    'PG 2',
    'two',
    'Peluang sebanding ukuran',
    'Mengapa probability proportional to size (PPS) sering digunakan pada tahap pertama multistage sampling?',
    'Pertimbangkan peluang terpilih untuk desa berpenduduk banyak dibandingkan desa kecil.',
    [
      'Peluang pemilihan per tarikan pada PPS sebanding dengan ukuran kelompok. Desa dua kali lebih besar memperoleh peluang dua kali lipat.',
      'Ini dapat meningkatkan efisiensi saat ukuran berkaitan erat dengan total variabel target. Peningkatan efisiensi bergantung pada kondisi populasi.',
    ],
    {
      options: [
        'Lebih murah',
        'Unit yang lebih besar lebih mungkin terpilih sehingga estimator bisa lebih efisien',
        'Lebih mudah dihitung',
        'Tidak memerlukan kerangka sampel',
        'Varians selalu nol',
      ],
      answer: 1,
    },
  ),
  question(
    1,
    'PG 3',
    'two',
    'Hierarki survei nasional',
    'Dalam three-stage sampling untuk survei nasional, hierarki sampling mana yang paling tepat?',
    'Cari urutan wilayah yang menyempit dan saling tercakup di setiap tahap.',
    [
      'Pilih provinsi, pilih kabupaten di dalam provinsi terpilih, lalu kecamatan di dalam kabupaten terpilih.',
      'Setiap tahap mempunyai kerangka sampel yang jelas. Pilihan ini sesuai konteks survei wilayah nasional.',
    ],
    {
      options: [
        'Rumah tangga → RT/RW → provinsi',
        'Provinsi → kabupaten → kecamatan',
        'Individu → keluarga → desa',
        'Sekolah → kelas → guru',
        'Perusahaan → departemen → provinsi',
      ],
      answer: 1,
    },
  ),
  question(
    1,
    'PG 4',
    'two',
    'Arti PSU',
    'Dalam two-stage sampling, apa yang dimaksud dengan primary sampling unit (PSU)?',
    'Kata primary mengacu pada urutan pemilihan.',
    [
      'PSU adalah unit yang diundi pada tahap pertama, misalnya desa.',
      'Rumah tangga yang diundi di dalam desa pada tahap berikutnya merupakan secondary sampling unit (SSU).',
    ],
    {
      options: [
        'Unit observasi akhir yang diamati',
        'Cluster atau kelompok yang dipilih pada tahap pertama',
        'Seluruh populasi yang akan diteliti',
        'Metode pemilihan sampel',
        'Unit yang dipilih pada tahap kedua',
      ],
      answer: 1,
    },
  ),
  question(
    1,
    'PG 5',
    'two',
    'Kapan memakai two-stage sampling?',
    'Pada kondisi mana two-stage sampling cocok digunakan?',
    'Bandingkan biaya mengunjungi banyak tempat dan biaya mendata semua orang di setiap lokasi.',
    [
      'Memilih sebagian lokasi membantu mengendalikan biaya perjalanan ketika populasi tersebar.',
      'Mengambil sebagian unit di tiap lokasi juga mengendalikan biaya observasi di dalam cluster besar.',
    ],
    {
      options: [
        'Populasi sangat homogen dan terkonsentrasi',
        'Anggaran tidak terbatas',
        'Populasi tersebar geografis dan biaya observasi semua unit dalam cluster terlalu tinggi',
        'Kerangka sampel lengkap tersedia untuk semua unit',
        'Populasi sangat kecil',
      ],
      answer: 2,
    },
  ),
  question(
    2,
    '1a',
    'two',
    'Pendapatan rata-rata rumah tangga',
    village +
      'Hitung taksiran rata-rata pendapatan rumah tangga dan batas kesalahannya. Masukkan rata-rata dalam juta rupiah.',
    'Ukuran desa identik. Pisahkan komponen ragam antardesa dan dalam desa.',
    [
      ...villageBound,
      'Dengan konvensi taksiran ragam sampel, pendapatan bulanan per rumah tangga ditaksir Rp4 juta dengan batas kesalahan sekitar Rp236 ribu.',
    ],
    { answer: 4, tolerance: 0.001, unit: 'juta rupiah' },
  ),
  question(
    2,
    '1b',
    'two',
    'Pendapatan total se-kabupaten',
    village +
      'Hitung total pendapatan bulanan seluruh rumah tangga dan batas kesalahannya. Masukkan total dalam miliar rupiah.',
    'Kalikan rata-rata dan batas kesalahan rata-rata dengan jumlah rumah tangga di seluruh kabupaten.',
    [
      ...villageBound,
      'Ada 80 × 200 = 16.000 rumah tangga. Taksiran total = 16.000 × 4 juta = 64 miliar rupiah per bulan.',
      'Dengan konvensi taksiran ragam sampel, B total = 16.000 × 0,23602 juta ≈ 3,776 miliar rupiah.',
    ],
    { answer: 64, tolerance: 0.001, unit: 'miliar rupiah' },
  ),
  question(
    2,
    '2a',
    'two',
    'Rancangan survei empat tahap',
    'Kementerian Kesehatan hendak menyurvei prevalensi diabetes pada orang dewasa. Soal mengasumsikan 34 provinsi, target 12.000 responden, dan anggaran terbatas. Rancang empat tahap seleksi, sebutkan PSU, SSU, TSU, unit akhir, metode, serta alokasi tiap tahap.',
    'Contoh desain boleh berbeda. Pastikan perkalian jumlah terpilih menghasilkan 12.000 dan setiap orang punya peluang positif.',
    [
      'Contoh dengan provinsi sebagai strata tetap. Tahap 1 memilih 120 kabupaten/kota sebagai PSU secara acak berstrata. Alokasikan minimal dua per provinsi jika tersedia, lalu distribusikan sisa menurut jumlah penduduk dewasa dan kapasitas.',
      'Tahap 2 memilih 5 desa/kelurahan (SSU) per PSU dengan SRS. Didapat 600 desa. Tahap 3 memilih 4 blok sensus (TSU) per desa secara sistematik dengan awal acak. Didapat 2.400 blok.',
      'Tahap 4 memilih 5 orang dewasa per blok secara acak dari daftar penduduk dewasa. Total 120 × 5 × 4 × 5 = 12.000. Pastikan kerangka di tiap tahap mencukupi dan perhitungkan nonrespons.',
      'Gunakan bobot kebalikan hasil kali peluang seleksi setiap tahap untuk menaksir prevalensi. Perhitungkan strata dan cluster saat menghitung ragam.',
    ],
  ),
  question(
    2,
    '2b',
    'two',
    'Survei nasional dan efisiensi biaya',
    'Untuk survei prevalensi diabetes dengan 12.000 responden dewasa di Indonesia, jelaskan minimal tiga alasan mengapa multistage sampling lebih praktis daripada SRS nasional.',
    'Pertimbangkan kerangka individu, jarak perjalanan, dan pengorganisasian tim.',
    [
      'Pemetaan lebih hemat karena daftar individu cukup disusun di blok terpilih. SRS nasional memerlukan kerangka seluruh individu sasaran.',
      'Responden terkonsentrasi di lokasi terpilih, sehingga ongkos perjalanan dan waktu antarwawancara bisa ditekan.',
      'Koordinasi pemeriksaan dan pengawasan tim lebih mudah saat alat dan petugas dijadwalkan per wilayah. Tetap perhitungkan korelasi antarresponden dalam blok.',
    ],
  ),
  question(
    3,
    '3a',
    'two',
    'Ilustrasi cluster dua tahap',
    'Jelaskan perbedaan mendasar antara one-stage cluster sampling dan two-stage cluster sampling. Berikan ilustrasi sederhana.',
    'Mulai dari kerangka sekolah yang sama.',
    groupDifference.slice(1),
  ),
  question(
    3,
    '3b',
    'two',
    'Memilih metode untuk survei lapangan',
    'Dalam situasi apa two-stage sampling lebih menguntungkan dibandingkan SRS dan one-stage cluster sampling? Berikan contoh konkret untuk tiap perbandingan.',
    'Pisahkan manfaat pemilihan lokasi dari manfaat pengambilan sebagian individu.',
    [
      'Dibandingkan SRS, dua tahap berguna ketika rumah tangga tersebar dan daftar nasional sulit diperoleh. Contohnya, undi desa lalu susun daftar rumah tangga di desa terpilih saja.',
      'Dibandingkan cluster satu tahap, dua tahap berguna ketika sekolah terpilih memiliki ribuan siswa. Undi 30 siswa per sekolah agar beban wawancara terkendali.',
      'Efisiensi biaya perlu ditimbang bersama ketelitian. Semakin mirip siswa dalam satu sekolah, semakin penting mengambil cukup banyak sekolah.',
    ],
  ),
  question(
    3,
    '3c',
    'two',
    'Kelebihan dan kelemahan dua tahap',
    'Sebutkan tiga keuntungan dan tiga kerugian two-stage sampling.',
    'Hubungkan biaya dan kerangka dengan ketelitian dan analisis.',
    [
      'Keuntungannya meliputi penghematan perjalanan, kebutuhan daftar individu hanya pada lokasi terpilih, dan fleksibilitas mengatur beban sampel dalam tiap lokasi.',
      'Kerugiannya meliputi kemungkinan ragam lebih besar daripada SRS saat korelasi intracluster positif, bobot yang perlu memperhitungkan dua peluang seleksi, dan perhitungan ragam yang harus memperhitungkan kedua tahap.',
    ],
  ),
  question(
    4,
    '1a',
    'srs',
    'Ukuran sampel Slovin',
    company + 'Gunakan rumus Slovin untuk menentukan ukuran sampel pada e = 5%.',
    'Jumlahkan seluruh bagian dan ubah persen menjadi desimal sebelum dikuadratkan.',
    [
      'N = 50 + 55 + 150 + 45 + 500 = 800. Soal meminta aturan Slovin, n = N/(1 + Ne²).',
      'n = 800/[1 + 800(0,05)²] = 800/3 = 266,667. Bulatkan ke atas menjadi 267 karyawan.',
      'Rumus ini digunakan sesuai permintaan naskah. Untuk perencanaan berbasis ragam, tentukan pula parameter, tingkat kepercayaan, dan desain sampling.',
    ],
    { answer: 267, tolerance: 0, unit: 'karyawan' },
  ),
  question(
    4,
    '1b',
    'strata',
    'Rancangan survei kinerja',
    company + 'Teknik sampling apa yang bisa dipakai? Jelaskan cara memilih sampelnya.',
    'Ada daftar karyawan dan informasi bagian. Apakah setiap bagian harus terwakili?',
    [
      'SRS memungkinkan jika tersedia daftar lengkap. Beri nomor 1 sampai 800 lalu undi 267 nomor berbeda tanpa pengembalian.',
      'Untuk stratifikasi, bagi daftar menurut bagian dan pilih karyawan secara acak independen di kelima bagian. Alokasi proporsional memastikan setiap bagian tercakup sesuai ukurannya.',
      'Sistematik juga mungkin. Acak urutan daftar lalu gunakan interval pecahan 800/267 dan awal acak dalam satu interval. Ambil nomor hasil pembulatan ke atas untuk 267 titik berjarak tetap. Hindari periodisitas dalam daftar.',
    ],
  ),
  question(
    4,
    '1c',
    'strata',
    'Alokasi proporsional per bagian',
    company +
      'Dengan ukuran sampel dari Slovin pada e = 5%, tentukan banyak sampel dari setiap bagian menggunakan alokasi proporsional.',
    'Gunakan nₕ = nNₕ/N. Sesudah dibulatkan, periksa jumlahnya.',
    [
      'N = 800 dan n = ⌈800/(1 + 800 × 0,05²)⌉ = 267.',
      'Kalikan tiap ukuran bagian dengan 267/800. Hasilnya 16,6875 · 18,35625 · 50,0625 · 15,01875 · 166,875.',
      'Lantai kelima nilai berjumlah 265. Tambahkan dua unit pada sisa pecahan terbesar, yaitu produksi dan manajemen.',
      'Hasil akhir ialah 17 manajemen, 18 keuangan, 50 pemasaran, 15 SDM, dan 167 produksi. Jumlahnya 267 karyawan.',
    ],
  ),
  question(
    4,
    '2a',
    'population',
    'Batas kesalahan survei penyu',
    turtle + 'Hitung batas kesalahan perencanaan.',
    'Kedua fraksi mengacu pada ukuran populasi. Pakai pendekatan B = 2√V.',
    [
      'Ragam perencanaan Scheaffer memenuhi V(N̂)/N ≈ (1 − p₁)/(p₁p₂).',
      'Substitusi memberi V ≈ 1.200 × 0,75/(0,25 × 0,25) = 14.400 ekor².',
      'SE = 120 ekor, sehingga B ≈ 2 × 120 = 240 ekor. Ini batas rencana sebelum melihat hasil tangkapan ulang.',
    ],
    { answer: 240, tolerance: 0.001, unit: 'ekor' },
  ),
  question(
    4,
    '2b',
    'population',
    'Dua ukuran tangkapan',
    turtle +
      'Jika batas kesalahan rencana diterima, tentukan ukuran sampel pertama dan kedua. Masukkan jumlah ekor untuk satu tahap karena kedua fraksi sama.',
    'Pada direct sampling, ukuran tangkapan kedua ditentukan sebelum survei.',
    [
      'Tangkapan pertama t = p₁N = 0,25 × 1.200 = 300. Tandai dan lepaskan kembali 300 penyu.',
      'Tangkapan kedua n = p₂N = 0,25 × 1.200 = 300. Beri waktu agar penyu bertanda bercampur dengan populasi.',
      'Jumlah penyu bertanda yang tertangkap kembali adalah peubah acak. Nilai harapan rencana = 300 × 0,25 = 75 ekor.',
    ],
    { answer: 300, tolerance: 0, unit: 'ekor per tahap' },
  ),
  question(
    4,
    '2c',
    'population',
    'Taksiran jumlah penyu',
    turtle +
      'Sebanyak 70 penyu bertanda ditemukan pada tangkapan kedua. Berapa estimasi ukuran populasi tahun ini dan apa kesimpulanmu? Masukkan taksiran titik.',
    'Gunakan perbandingan jumlah bertanda di sampel kedua dan di populasi. Hindari menyimpulkan perubahan hanya dari estimasi titik.',
    [
      't = n = 1.200 × 0,25 = 300. Dari tangkapan kedua, 70/300 bertanda. Samakan proporsi ini dengan 300/N̂.',
      'N̂ = tn/s = 300 × 300/70 = 1.285,714 atau sekitar 1.286 ekor. Asumsi meliputi populasi tertutup, tanda tetap terbaca, dan peluang tangkap setara setelah pencampuran.',
      'Menggunakan B rencana 240, rentang kasarnya 1.045,714 sampai 1.525,714. Jika memakai ragam hasil survei langsung, B ≈ 2√[t²n(n − s)/s³] = 269,109 ekor.',
      'Estimasi titik di atas 1.200, tetapi rentang ketidakpastiannya bertumpang tindih dengan kisaran tahun lalu. Data ini belum cukup untuk menyatakan jumlahnya berubah atau persis sama.',
    ],
    { answer: 1285.714286, tolerance: 0.5, unit: 'ekor' },
  ),
  question(
    4,
    '3',
    'cluster',
    'Spesifikasi 300 ponsel',
    'Setiap ponsel memiliki enam kriteria spesifikasi. Dari 300 ponsel dipilih 10 secara acak sebagai cluster. Banyak kriteria yang gagal tiap ponsel adalah 3, 2, 1, 4, 3, 0, 2, 1, 3, 3. Hitung interval kepercayaan 95% untuk proporsi yang memenuhi spesifikasi.',
    'Bedakan proporsi kriteria yang lolos dari proporsi ponsel yang lolos seluruh kriteria. Jelaskan definisi yang kamu pakai.',
    [
      'Sebagai soal cluster, setiap ponsel memuat enam elemen. Dari 60 pemeriksaan, 22 gagal dan 38 lolos. Proporsi kriteria yang lolos = 38/60 = 0,63333.',
      'Ragam sampel banyak kriteria gagal per ponsel = 1,51111. Ragam banyak kriteria lolos sama. V̂(p̂) = (1 − 10/300) × 1,51111/(10 × 6²) = 0,004058.',
      'Pendekatan normal 95% memberikan 0,63333 ± 1,96√0,004058, yakni [0,508, 0,758]. Ini interval proporsi kriteria yang lolos.',
      'Jika target harfiahnya ponsel yang lolos semua kriteria, hanya 1 dari 10 ponsel yang gagal nol kriteria. Estimasi proporsi ponsel lolos = 0,10. Interval Wald dengan koreksi populasi menjadi 0,10 ± 0,193. Ujung negatif menunjukkan pendekatan normal buruk. Sebagai pembanding, pendekatan Wilson binomial memberi [0,018, 0,404] dengan mengabaikan fraksi sampling yang kecil.',
    ],
  ),
  question(
    4,
    '4',
    'ratio',
    'Rasio biaya terhadap pendapatan',
    'Untuk divisi A, B, C berturut-turut, jumlah unit populasi adalah 100, 150, 300 dan jumlah sampel 20, 30, 50. Rata-rata biaya sampel adalah 50, 40, 30 dan rata-rata pendapatan 100, 80, 60. Hitung rasio rata-rata biaya produksi terhadap pendapatan, batas kesalahan, serta interpretasinya. Masukkan nilai rasio dalam desimal.',
    'Gunakan pendapatan sebagai variabel bantu x. Tinjau apakah informasi ragam dalam divisi tersedia.',
    [
      'Ambil y = biaya dan x = pendapatan. Rasio per divisi adalah 50/100 = 40/80 = 30/60 = 0,5.',
      'Rasio gabungan = ΣNₕȳₕ/ΣNₕx̄ₕ = (5.000 + 6.000 + 9.000)/(10.000 + 12.000 + 18.000) = 0,500. Setiap Rp1 pendapatan berkaitan dengan sekitar Rp0,50 biaya produksi.',
      'Untuk strata independen, pendekatan V̂(r) = Σ[Nₕ²(1 − nₕ/Nₕ)sₑₕ²/nₕ]/(ΣNₕx̄ₕ)² dengan residu e = y − rx. B ≈ 2√V̂(r).',
      'Naskah hanya memberi rata-rata. Diperlukan ragam residu tiap divisi atau data berpasangan untuk menghitung B. Rata-rata residu nol pada tiap divisi tidak menjamin ragam residunya nol.',
    ],
    { answer: 0.5, tolerance: 0.0005, unit: 'rasio' },
  ),
]

const corn =
  'Dari 98 ladang dengan total 499 pohon, 5 ladang dipilih secara acak sederhana. Dalam tiap ladang, pilih acak sebagian pohon. Data (banyak pohon, banyak sampel, rata-rata, ragam) berturut-turut (50, 15, 217.73, 30746.209), (43, 10, 223.2, 17060.1778), (10, 4, 237, 18465.330), (41, 11, 242, 24393.964), (21, 8, 261, 38930.125). Titik pada tabel menyatakan desimal. '
const cornSteps = [
  'Total elemen M diketahui, jadi gunakan penduga ekspansi dua tahap. Kalikan Mᵢ dengan ȳᵢ. Dugaan total tiap ladang = 10.886,5 · 9.597,6 · 2.370 · 9.922 · 5.481.',
  'T̂ = (98/5)ΣMᵢȳᵢ = 749.839,16. Ragam sampel kelima dugaan total ladang = 13.003.253,232.',
  'Komponen ragam antar = 98²(1 − 5/98) × 13.003.253,232/5 = 23.702.329.991,29. Komponen dalam = (98/5)ΣMᵢ²(1 − mᵢ/Mᵢ)sᵢ²/mᵢ = 202.684.699,83.',
  'B total untuk interval normal 95% = 1,96√(23.702.329.991,29 + 202.684.699,83) = 303.040,43. Pendekatan ini perlu hati-hati karena hanya lima ladang terpilih.',
  'Cek satuan. Naskah menyebut ton/ha, tetapi memberikan jumlah pohon. Perhitungan ini mengasumsikan variabel aditif per pohon. Untuk mengubah laju per hektare menjadi total ton dibutuhkan informasi luas.',
]
const income =
  'Di Semarang terdapat 5.000 keluarga dalam 60 kelurahan. Tiga kelurahan dipilih dengan SRS dan seluruh keluarga di dalamnya dicatat. Jumlah rumah tangga 100, 80, 60. Kolom terakhir pada naskah berlabel “Banyak RT Terpilih” tetapi berisi 1.300, 1.200, 700. '
const incomeSteps = [
  'Angka 1.300, 1.200, dan 700 melebihi jumlah rumah tangga. Klarifikasi tabel diperlukan. Sebagai ilustrasi, asumsikan angka itu total pendapatan tiap kelurahan, dengan satuan yang sama.',
  'Dengan pendekatan rasio pada sampling cluster, r = (1.300 + 1.200 + 700)/(100 + 80 + 60) = 13,333 satuan pendapatan per keluarga.',
  'Karena M = 5.000 diketahui, total berbasis rasio = Mr = 66.666,667. Penduga alternatif berbasis ekspansi cluster menghasilkan (60/3) × 3.200 = 64.000, atau 12,8 per keluarga.',
  'Untuk interval normal 95% pendekatan rasio, residunya −33,333 · 133,333 · −100. Ragam residu = 15.555,556. Dengan M̄ = 5.000/60, B rata-rata = 1,96√[(1 − 3/60) × 15.555,556/(3M̄²)] ≈ 1,65. Untuk total, kalikan B dengan 5.000. Hanya tiga cluster, jadi interval ini sangat kasar.',
]
const expenses =
  'Dari 100 rumah tangga, dipilih secara sistematik rumah tangga ke-5, 25, 45, 65, 85. Pengeluaran mereka 3.000, 2.000, 2.500, 2.800, 2.300 dalam ribu rupiah. '
const spendingSteps = [
  'Awal 5 dan interval 20 menghasilkan sampel yang tersebar merata di daftar. Jumlah pengeluaran sampel = 12.600 ribu rupiah. Rata-rata = 12.600/5 = 2.520 ribu rupiah.',
  'Dengan asumsi daftar terurut acak, gunakan pendekatan SRS untuk interval 95%. Ragam sampel 157.000 memberi B = 1,96√[(1 − 5/100) × 157.000/5] = 338,519 ribu rupiah.',
  'Satu awal acak saja tidak cukup untuk menaksir ragam desain sistematik secara tak bias pada semua urutan populasi.',
]
const year19 = [
  question(
    9,
    '1a',
    'two',
    'Rata-rata produksi jagung',
    corn + 'Hitung estimasi titik dan interval rata-rata produksi pada α = 5%.',
    'Total jumlah pohon diketahui. Gunakan penduga total dibagi jumlah pohon populasi.',
    [
      ...cornSteps,
      'Bagi total dan batas kesalahannya dengan 499. Rata-rata taksiran 1.502,684 ± 607,295 atau [895,388, 2.109,979] dalam satuan variabel tiap pohon.',
    ],
  ),
  question(
    9,
    '1b',
    'two',
    'Total produksi jagung',
    corn + 'Hitung estimasi titik dan interval total produksi pada α = 5%.',
    'Perluas rata-rata tiap ladang ke total ladang, lalu perluas hasil kelima ladang ke seluruh ladang.',
    [
      ...cornSteps,
      'Interval total dalam satuan aditif yang diasumsikan adalah 749.839,16 ± 303.040,43 atau [446.798,73, 1.052.879,59].',
    ],
  ),
  question(
    9,
    '2a',
    'cluster',
    'Penghasilan rata-rata keluarga',
    income + 'Taksir rata-rata penghasilan keluarga pada α = 5% dan nyatakan asumsi pembacaan tabel.',
    'Periksa konsistensi satuan pada kolom terakhir sebelum menghitung.',
    incomeSteps,
  ),
  question(
    9,
    '2b',
    'cluster',
    'Total penghasilan keluarga',
    income + 'Taksir total penghasilan keluarga pada α = 5% dan nyatakan asumsi pembacaan tabel.',
    'Pilih penduga yang konsisten dengan rata-rata yang kamu hitung.',
    incomeSteps,
  ),
  question(
    10,
    '3a',
    'systematic',
    'Rata-rata pengeluaran rumah tangga',
    expenses +
      'Tentukan perkiraan rata-rata pengeluaran dan pertimbangkan α = 5%. Masukkan rata-rata dalam ribu rupiah.',
    'Gunakan rata-rata sampel sistematik. Jelaskan asumsi ragam bila menghitung interval.',
    [
      ...spendingSteps,
      'Rata-rata diperkirakan 2.520 ribu rupiah, dengan interval pendekatan [2.181,481, 2.858,519] ribu rupiah.',
    ],
    { answer: 2520, tolerance: 0.001, unit: 'ribu rupiah' },
  ),
  question(
    10,
    '3b',
    'systematic',
    'Total pengeluaran rumah tangga',
    expenses + 'Tentukan perkiraan total pengeluaran pada α = 5%. Masukkan total dalam juta rupiah.',
    'Ekspansikan rata-rata sampel ke seluruh 100 rumah tangga.',
    [
      ...spendingSteps,
      'T̂ = 100 × 2.520 ribu = 252 juta rupiah. B total ≈ 33,852 juta, jadi interval pendekatannya [218,148, 285,852] juta rupiah.',
    ],
    { answer: 252, tolerance: 0.001, unit: 'juta rupiah' },
  ),
]

const systematicExample =
  'Di pabrik, tetapkan interval k = 20 lalu undi awal 1 sampai 20. Jika hasilnya 7, periksa produk ke-7, 27, 47, dan seterusnya. Cara ini menyebar pemeriksaan sepanjang produksi tanpa perlu mengundi setiap unit. Periksa apakah ada siklus mesin yang berimpit dengan interval.'
function taxiPaper(page, cars, blocks) {
  const taxi =
    'Dari ' +
    cars +
    ' taksi, 25 dipilih secara acak sebagai cluster. Banyak ban kurang bagus per taksi adalah 2, 4, 0, 1, 2, 0, 4, 1, 3, 1, 2, 0, 1, 1, 2, 2, 4, 1, 0, 0, 3, 1, 2, 2, 1. Asumsikan empat ban diperiksa per taksi. '
  const is2018 = page === 11
  return [
    is2018
      ? question(
          page,
          '1',
          'systematic',
          'Dua penerapan sampel sistematik',
          'Berikan dua contoh kasus yang cocok untuk sampling sistematik dan jelaskan alasannya.',
          'Cari aliran produksi atau daftar yang mudah disusuri dengan langkah tetap.',
          [
            systematicExample,
            'Untuk 2.000 nama terurut acak dan target 100 orang, undi awal antara 1 dan 20 lalu ambil setiap nama ke-20. Hanya satu titik awal perlu diundi dan seluruh rentang daftar terjangkau.',
          ],
        )
      : question(
          page,
          '1',
          'ratio',
          'Sampling sistematik dan pendugaan rasio',
          'Berikan masing-masing satu contoh sampling sistematik dan pendugaan rasio. Jelaskan mengapa cocok untuk setiap kasus.',
          'Bedakan rancangan pengambilan sampel dari cara menggunakan variabel bantu saat menduga.',
          [
            systematicExample,
            'Jika luas total sawah diketahui, ukur luas x dan produksi y pada sampel petak acak. Kalikan Σy/Σx dengan luas total. Rasio cocok bila produksi hampir proporsional terhadap luas dan hubungan mendekati titik asal.',
          ],
        ),
    question(
      page,
      '2',
      'cluster',
      'Ban taksi kurang bagus',
      taxi + 'Taksir proporsi ban kurang bagus dan batas kesalahannya. Masukkan proporsi dalam persen.',
      'Jumlah ban dalam tiap mobil sama. Gunakan ragam jumlah ban kurang bagus antarmobil.',
      [
        'Ada 40 ban kurang bagus dari 25 × 4 = 100 yang diperiksa. Jadi p̂ = 0,40.',
        'Rata-rata jumlah ban kurang bagus per taksi 1,6 dan ragamnya 1,58333. V̂ = (1 − 25/' +
          cars +
          ') × 1,58333/(25 × 4²).',
        'B ≈ 2√V̂. Diperkirakan 40% ban kurang bagus dengan batas kesalahan ' +
          (is2018 ? '11,937' : '11,770') +
          ' poin persentase.',
      ],
      { answer: 40, tolerance: 0.01, unit: '%' },
    ),
    question(
      page,
      '3',
      'cluster',
      'Memperkecil batas kesalahan',
      taxi +
        'Berapa taksi yang diperlukan secara keseluruhan agar batas kesalahan pendugaan proporsi menjadi setengahnya?',
      'Pertahankan ragam per cluster dari sampel awal dan koreksi populasi terbatas.',
      [
        'Jika ragam antartaksi dipertahankan, B² sebanding dengan (1/n − 1/N). Agar B menjadi separuh, ragam harus menjadi seperempat.',
        '1/n baru = 1/' + cars + ' + (1/25 − 1/' + cars + ')/4.',
        is2018
          ? 'n baru = 76,923. Diperlukan 77 taksi secara keseluruhan.'
          : 'n baru = 72,727. Diperlukan 73 taksi secara keseluruhan.',
      ],
      { answer: is2018 ? 77 : 73, tolerance: 0, unit: 'taksi' },
    ),
    question(
      page,
      '4',
      'two',
      'Total pensiunan di kota',
      'Dari ' +
        blocks +
        ' blok sensus dipilih 4 blok, berisi 18, 14, 9, dan 12 keluarga. Tiga keluarga dipilih per blok. Banyak pensiunan pada masing-masing blok adalah (1,0,2), (0,3,0), (1,1,2), dan (0,1,1). Taksir total pensiunan dan batas kesalahan. Masukkan estimasi total.',
      'Taksir total tiap blok dari rata-rata sampelnya. Gunakan dua komponen ragam.',
      [
        'Dugaan total blok = Mᵢȳᵢ, yakni 18, 14, 12, dan 8. Rata-rata total per blok 13, sehingga T̂ = ' +
          blocks +
          ' × 13 = ' +
          blocks * 13 +
          ' orang.',
        'Ragam dugaan total blok 17,33333. Komponen antarblok = N²(1 − 4/N) × 17,33333/4 = ' +
          (is2018 ? '94.900.' : '384.800.'),
        'Ragam dalam blok adalah 1, 3, 1/3, dan 1/3. Jumlah Mᵢ²(1 − 3/Mᵢ)sᵢ²/3 adalah 262. Komponen dalam blok = (N/4) × 262 = ' +
          (is2018 ? '9.825.' : '19.650.'),
        'B ≈ 2 kali akar jumlah kedua komponen. Total pensiunan diperkirakan ' +
          (is2018 ? '1.950 ± 647' : '3.900 ± 1.272') +
          ' orang.',
      ],
      { answer: blocks * 13, tolerance: 0.001, unit: 'orang' },
    ),
  ]
}

const branches =
  'Sebanyak 15 dari 87 cabang dipilih acak. Banyak pegawai per cabang adalah 51, 62, 49, 73, 101, 48, 65, 49, 73, 61, 58, 52, 65, 49, 55. Banyak pendukung aturan pensiun baru berturut-turut 42, 53, 40, 45, 63, 31, 38, 30, 54, 45, 51, 29, 46, 37, 42. '
const branchSteps = [
  'Terdapat 646 pendukung dari 911 pegawai. p̂ = 646/911 = 0,709111. Ukuran cabang rata-rata m̄ = 911/15 = 60,7333.',
  'Untuk tiap cabang hitung eᵢ = aᵢ − p̂mᵢ. Ragam residu = Σeᵢ²/14 = 38,72561.',
  'V̂ ≈ (1 − 15/87) × 38,72561/(15 × 60,7333²) = 0,00057925. Dengan B ≈ 2√V̂, estimasinya 70,911% ± 4,814 poin persentase.',
]
function branchQuestion(page, number) {
  return question(
    page,
    number,
    'cluster',
    'Dukungan kebijakan pensiun',
    branches +
      'Tentukan penduga proporsi pegawai yang mendukung dan batas kesalahan. Masukkan proporsi dalam persen.',
    'Timbang proporsi cabang menurut jumlah pegawainya.',
    branchSteps,
    { answer: 70.91109, tolerance: 0.01, unit: '%' },
  )
}
function bottles(page) {
  return question(
    page,
    '3',
    'two',
    'Mesin pengisi botol',
    'Mesin mengisi 24 kotak, masing-masing berisi 12 botol. Pilih acak 6 kotak lalu 4 botol per kotak. Rata-rata isi per kotak terpilih adalah 7,9 · 8,0 · 7,8 · 7,9 · 8,1 · 7,9 dan ragamnya 0,15 · 0,12 · 0,09 · 0,11 · 0,10 · 0,12. Taksir rata-rata isi per botol dan batas kesalahannya. Masukkan rata-rata.',
    'Ukuran kotak sama. Bedakan ragam antarrata-rata kotak dari rata-rata ragam dalam kotak.',
    [
      'Rata-rata keseluruhan = 47,6/6 = 7,93333. Ragam enam rata-rata kotak = 0,0106667. Rata-rata ragam dalam kotak = 0,69/6 = 0,115.',
      'Komponen antar = (1 − 6/24) × 0,0106667/6 = 0,00133333. Koreksi dalam = (1 − 4/12) × 0,115/(24 × 4) = 0,00079861.',
      'B ≈ 2√(0,00133333 + 0,00079861) = 0,09235. Rata-rata isi per botol ditaksir 7,933 ± 0,092 dalam satuan isi yang diukur.',
    ],
    { answer: 7.93333333, tolerance: 0.005, unit: page === 13 ? 'oz' : 'satuan isi' },
  )
}
const chips =
  'Pabrik A memproduksi 60% cip dan B 40%. Dalam sampel 100 cip, ditemukan 6 rusak dari 38 cip A dan 10 rusak dari 62 cip B. '
const chipSRS = [
  'Dengan SRS, semua cip sampel mendapat bobot sama. p̂ = (6 + 10)/100 = 0,16.',
  'Ukuran populasi tidak disebut. Jika fraksi sampel kecil, B ≈ 2√(0,16 × 0,84/99) = 0,07369. Perkiraan proporsi rusak 16% ± 7,369 poin persentase.',
]
const chipStrata = [
  'Proporsi per pabrik adalah 6/38 = 0,15789 dan 10/62 = 0,16129. Timbang dengan bobot populasi. p̂ₛₜ = 0,6 × 6/38 + 0,4 × 10/62 = 0,159253.',
  'Asumsikan fraksi sampling kecil. V̂ = 0,6²(6/38)(32/38)/37 + 0,4²(10/62)(52/62)/61. B ≈ 2√V̂ = 0,08120. Estimasinya 15,925% ± 8,120 poin persentase.',
]
const broccoli =
  'Keuntungan panen brokoli dalam dolar menurut luas lahan adalah (90, 85, 75, 70) untuk kurang dari 1 ha, (120, 150, 135) untuk 1 sampai 3 ha, dan (180, 190, 200, 210, 320) untuk lebih dari 3 ha. Ukuran populasi tiap strata 50, 40, dan 10 petani. '
const broccoliStats =
  'Rata-rata strata 80, 135, 220. Ragam dengan pembagi nₕ − 1 adalah 83,3333 · 225 · 3.250.'
const middle = [
  question(
    13,
    '1',
    'systematic',
    'Pemilihan berkala',
    'Berikan satu contoh penerapan sampling sistematik dan jelaskan mengapa metode tersebut tepat.',
    'Sebutkan interval, awal acak, serta risiko pola berulang.',
    [
      systematicExample,
      'Dengan awal yang diundi, setiap produk memiliki peluang masuk 1/20 untuk panjang daftar kelipatan 20.',
    ],
  ),
  branchQuestion(13, '2a'),
  question(
    13,
    '2b',
    'cluster',
    'Target presisi satu poin persentase',
    branches + 'Jika diinginkan B = 0,01, berapa cabang yang perlu dipilih secara keseluruhan?',
    'Gunakan ragam residu dari studi awal dan rata-rata ukuran cabang untuk menghitung D.',
    [
      ...branchSteps,
      'Untuk target baru, D = B²m̄²/4 = 0,01² × 60,7333²/4 ≈ 0,09221.',
      'n = Nsₑ²/(ND + sₑ²) = 72,070. Bulatkan ke 73 cabang untuk memenuhi target.',
    ],
    { answer: 73, tolerance: 0, unit: 'cabang' },
  ),
  bottles(13),
  question(
    14,
    '1',
    'two',
    'Latar belakang pemilihan metode',
    'Bedakan stratified, cluster, dan two-stage cluster sampling berdasarkan alasan penggunaan serta teknik penarikan. Berikan satu contoh penerapan tiap metode.',
    'Susun jawaban menurut tujuan, kelompok yang dipilih, dan unit yang diukur.',
    groupDifference,
  ),
  question(
    14,
    '2a',
    'srs',
    'Kerusakan cip dengan SRS',
    chips +
      'Jika dianggap sampel acak sederhana, taksir proporsi kerusakan beserta batas kesalahannya. Masukkan proporsi dalam persen.',
    'Gunakan seluruh sampel sebagai satu kelompok.',
    chipSRS,
    { answer: 16, tolerance: 0.01, unit: '%' },
  ),
  question(
    14,
    '2b',
    'strata',
    'Kerusakan cip berstrata',
    chips +
      'Jika dianggap sampel berstrata menurut pabrik, taksir proporsi kerusakan beserta batas kesalahannya. Masukkan proporsi dalam persen.',
    'Gunakan pangsa produksi sebenarnya sebagai bobot.',
    chipStrata,
    { answer: 15.925297, tolerance: 0.01, unit: '%' },
  ),
  question(
    14,
    '2c',
    'strata',
    'Membandingkan ketelitian penduga',
    chips +
      'Bandingkan penduga SRS dan penduga berstrata. Mana yang lebih baik dari segi presisi pada data ini?',
    'Bandingkan ragam atau batas kesalahan pada tingkat yang sama.',
    [
      ...chipSRS,
      ...chipStrata,
      'Pada perbandingan ini batas kesalahan SRS lebih kecil. Proporsi kerusakan kedua pabrik mirip, sedangkan alokasi sampel jauh dari proporsional. Dalam praktik, analisis tetap harus mengikuti rancangan yang benar-benar digunakan.',
    ],
  ),
  bottles(14),
  question(
    15,
    '1',
    'strata',
    'Strata atau cluster?',
    'Bedakan sampling berstrata dan sampling cluster dari segi alasan penggunaan serta teknik penarikan. Berikan satu contoh masing-masing.',
    'Bedakan pemilihan individu dalam semua kelompok dari pemilihan sebagian kelompok.',
    groupDifference.slice(0, 2),
  ),
  question(
    15,
    '2a',
    'strata',
    'Total keuntungan petani',
    broccoli +
      'Taksir total keuntungan seluruh petani beserta batas kesalahannya. Masukkan taksiran total.',
    'Kalikan rata-rata tiap strata dengan ukuran populasinya.',
    [
      broccoliStats,
      'T̂ = 50 × 80 + 40 × 135 + 10 × 220 = 11.600 dolar.',
      'V̂(T̂) = ΣNₕ²(1 − nₕ/Nₕ)sₕ²/nₕ. Dengan nₕ sebesar 4, 3, dan 5, diperoleh 191.416,667. B ≈ 2√V̂ = 875,024 dolar.',
      'Total keuntungan per panen diperkirakan 11.600 ± 875 dolar.',
    ],
    { answer: 11600, tolerance: 0.001, unit: 'dolar' },
  ),
  question(
    15,
    '2b',
    'strata',
    'Alokasi Neyman untuk keuntungan',
    broccoli +
      'Tentukan besar sampel per strata untuk batas kesalahan total 800 dolar dengan alokasi Neyman.',
    'Batas ini berlaku pada total. Setelah pembulatan, cek kembali batas kesalahannya.',
    [
      broccoliStats,
      'Tetapkan A = ΣNₕsₕ = 1.626,523 dan D = ΣNₕsₕ² = 45.666,667. Untuk alokasi Neyman, V(T̂) ≈ A²/n − D.',
      'n ≥ A²/[(800/2)² + D] = 12,8634. Pilih 13 petani. Alokasi 13Nₕsₕ/A menghasilkan 3,648 · 4,796 · 4,556.',
      'Dengan pembulatan sisa terbesar, gunakan 4, 5, dan 4 petani. B ≈ 799,166 dolar sehingga target tercapai.',
    ],
  ),
  branchQuestion(15, '3'),
]

const ordered =
  'Populasi berurutan 1, 4, 7, 10, 13, 2, 5, 8, 11, 14, 3, 6, 9, 12. Gunakan sampling sistematik 1/4 metode A. '
const orderedSteps = [
  'Metode A tidak dijabarkan di naskah. Asumsi pembahasan ini adalah sistematik linear dengan awal seragam dari 1 sampai 4, interval 4, lalu berhenti di ujung daftar.',
  'Awal 1 memberi (1, 13, 11, 9). Awal 2 memberi (4, 2, 14, 12). Awal 3 memberi (7, 5, 3). Awal 4 memberi (10, 8, 6).',
  'Ukuran sampel 4, 4, 3, dan 3 karena 14 tidak habis dibagi 4. Jika definisi metode A di kelas menggunakan awal berbeda atau pemilihan melingkar, ruang sampelnya perlu disesuaikan.',
]
const score20 =
  'Dari 60 kelas dipilih 20 secara acak. Jumlah murid per kelas adalah 21, 19, 15, 25, 12, 21, 17, 25, 24, 15, 30, 28, 28, 17, 20, 30, 22, 25, 11, 19. '
const raw20 =
  score20 +
  'Skor total tiap kelas berturut-turut 1575, 1501, 1290, 1625, 804, 1722, 1309, 1325, 1320, 900, 1980, 1970, 1988, 1156, 1200, 1950, 1738, “\u0060750”, 880, 1463. Angka ke-18 memiliki karakter yang kurang jelas pada naskah. '
const earliest = [
  question(
    18,
    '1',
    'systematic',
    'Sampel karyawan secara sistematik',
    'Suatu perusahaan ingin menaksir pengeluaran bulanan 10.000 karyawan. Jelaskan cara mengambil sampel 200 karyawan secara sistematik.',
    'Mulai dengan menghitung interval dan menetapkan himpunan awal yang mungkin.',
    [
      'Siapkan daftar bernomor 1 sampai 10.000. Pastikan tidak ada periodisitas yang berimpit dengan interval k = 10.000/200 = 50.',
      'Undi satu bilangan r dari 1 sampai 50 dengan peluang sama. Pilih nomor r + 50j untuk j = 0, 1, …, 199.',
      'Jika r = 17, nomor terpilih mulai 17, 67, 117, …, 9.967. Ada tepat 200 karyawan dengan peluang inklusi masing-masing 1/50.',
    ],
  ),
  question(
    18,
    '2a',
    'systematic',
    'Menentukan semua sampel sistematik',
    ordered + 'Tentukan semua kemungkinan sampel.',
    'Bedakan indeks dalam daftar dari angka pada indeks tersebut.',
    orderedSteps,
  ),
  question(
    18,
    '2b',
    'systematic',
    'Nilai harapan rata-rata sistematik',
    ordered + 'Hitung E(x̄ₛᵧ). Nyatakan asumsi tentang awal acak.',
    'Timbang rata-rata tiap sampel dengan peluang awalnya.',
    [
      ...orderedSteps,
      'Keempat rata-ratanya adalah 8,5 · 8 · 5 · 8. Jika tiap awal berpeluang 1/4, E(x̄ₛᵧ) = (8,5 + 8 + 5 + 8)/4 = 7,375.',
      'Jika peluang awal sebanding dengan ukuran sampel, ekspektasinya menjadi (4 × 8,5 + 4 × 8 + 3 × 5 + 3 × 8)/14 = 7,5.',
    ],
  ),
  question(
    18,
    '2c',
    'systematic',
    'Bias pada ukuran tidak sama',
    ordered + 'Apakah x̄ₛᵧ penduga tak bias bagi rata-rata populasi? Jelaskan.',
    'Bandingkan nilai harapan penduga dengan rata-rata 14 nilai.',
    [
      ...orderedSteps,
      'Rata-rata populasi adalah 105/14 = 7,5. Untuk awal seragam, E(x̄ₛᵧ) = (8,5 + 8 + 5 + 8)/4 = 7,375.',
      'Biasnya −0,125. Rata-rata biasa memberi kelompok kecil pengaruh relatif berlebih. Jika peluang awal sebanding ukuran kelompok, E(x̄ₛᵧ) = 7,5 dan biasnya nol.',
    ],
  ),
  question(
    18,
    '2d',
    'systematic',
    'Korelasi dalam sampel sistematik',
    ordered + 'Hitung koefisien korelasinya dan simpulkan homogenitas unit sampel.',
    'Ukuran sampel berbeda. Sebutkan bagaimana pasangan unit ditimbang sebelum menghitung korelasi.',
    [
      ...orderedSteps,
      'Pilih definisi eksplisit berupa korelasi Pearson dua nilai dari seluruh pasangan terurut berbeda dalam kelompok awal yang sama, dengan setiap pasangan berbobot sama.',
      'Ada 4×3 + 4×3 + 3×2 + 3×2 = 36 pasangan. Rata-rata kedua koordinat = 7,6667. Jumlah hasil kali simpangan = −150. Jumlah kuadrat simpangan masing-masing koordinat = 646.',
      'r = −150/646 ≈ −0,232. Dengan konvensi ini, nilai-nilai dalam kelompok cenderung berbeda, dengan hubungan negatif lemah. Naskah tidak menetapkan pembobotan. Jangan langsung memakai rumus khusus ukuran kelompok sama.',
    ],
  ),
  question(
    18,
    '3a',
    'cluster',
    'Rata-rata skor dari 20 kelas',
    raw20 + 'Taksir rata-rata skor dan batas kesalahannya.',
    'Berikan pembacaanmu atas kelas ke-18. Bagi total skor dengan total murid.',
    [
      'Jika skor kelas ke-18 dibaca 750, jumlah murid 424 dan total skor 28.446. Penduga rasio = 28.446/424 = 67,090.',
      'Dengan eᵢ = yᵢ − r mᵢ, Σeᵢ²/19 = 80.934,372. Rata-rata ukuran kelas 21,2. B ≈ 2√[(1 − 20/60) × 80.934,372/(20 × 21,2²)] = 4,900 poin.',
      'Jika yang dimaksud 1.750, hasilnya 69,448 ± 3,216 poin. Konfirmasi entri itu sebelum memilih hasil akhir.',
    ],
  ),
  question(
    18,
    '3b',
    'cluster',
    'Total skor seluruh kelas',
    raw20 + 'Taksir total skor dan batas kesalahannya.',
    'Jumlah kelas diketahui. Gunakan penduga ekspansi total kelas.',
    [
      'Jika angka kelas ke-18 dibaca 750, total sampel 28.446 dan total populasi ditaksir (60/20) × 28.446 = 85.338 poin.',
      'Hitung s² dari 20 total skor kelas. Gunakan B ≈ 2 × 60√[(1 − 20/60)s²/20] = 8.767,890 poin.',
      'Jika angka itu 1.750, total sampel menjadi 29.446 dan taksirannya 88.338 ± 8.179,673 poin. Konfirmasi angka sebelum menggunakan simpulan.',
    ],
  ),
  question(
    18,
    '3c',
    'cluster',
    'Proporsi siswa laki-laki',
    score20 +
      'Jumlah siswa laki-laki per kelas adalah 10, 7, 10, 10, 8, 17, 11, 15, 15, 10, 20, 20, 15, 10, 15, 25, 15, 10, 8, 10. Taksir proporsi siswa laki-laki dan batas kesalahannya. Masukkan proporsi dalam persen.',
    'Ukuran kelas berbeda sehingga rata-rata proporsi kelas tanpa bobot tidak tepat.',
    [
      'Jumlah siswa laki-laki 261 dari 424 siswa. p̂ = 261/424 = 0,615566. Rata-rata ukuran kelas 21,2.',
      'Ragam residu sₑ² = Σ(aᵢ − p̂mᵢ)²/19 = 9,41885. V̂(p̂) ≈ (1 − 20/60) × 9,41885/(20 × 21,2²) = 0,00069856.',
      'Dengan B ≈ 2√V̂, proporsi siswa laki-laki diperkirakan 61,557% ± 5,286 poin persentase.',
    ],
    { answer: 61.55660377, tolerance: 0.01, unit: '%' },
  ),
  question(
    18,
    '4',
    'survey',
    'Ringkasan tugas kelompok',
    'Ceritakan secara singkat dan jelas tugas kelompok yang telah kamu kerjakan.',
    'Hubungkan tujuan survei, desain sampel, dan hasil utama.',
    groupSteps,
  ),
]

export const exams = [
  ...recent,
  ...year19,
  ...taxiPaper(11, 250, 150),
  ...taxiPaper(12, 200, 300),
  ...middle,
  ...solo,
  ...earliest,
]
