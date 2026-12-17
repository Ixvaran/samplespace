export const reviewNotes = [
  {
    title: 'UAS 2025/2026 · Pilihan ganda',
    pages: '1',
    body: 'Kunci pembahasan B, B, B, B, C cocok dengan kelima soal. Ingat urutan pemilihannya. Pada two-stage, pilih kelompok lalu sebagian anggotanya. PSU ialah unit yang dipilih pertama. PPS memberi kelompok lebih besar peluang lebih tinggi dan dapat meningkatkan presisi bila ukuran kelompok berkaitan dengan total yang diukur.',
  },
  {
    title: 'Pendapatan rumah tangga · Periksa skala varians',
    pages: '2–3',
    body: 'Gunakan 0,12 yang diberikan soal sebagai ragam rata-rata antardesa. Dari delapan rata-rata yang tercetak, hasil hitung ulangnya 0,11143. Tulis asumsi pilihanmu. Dalam rumus untuk total per desa, ragamnya 200² × 0,12 = 4.800. Dalam rumus untuk rata-rata per desa, langsung gunakan 0,12. Dengan kedua cara, hasil bulanan sekitar Rp4 ± 0,236 juta per rumah tangga dan Rp64 ± 3,776 miliar untuk seluruh kabupaten.',
  },
  {
    title: 'Survei diabetes · Hitung jumlah responden',
    pages: '4–5, 7',
    body: 'Pada contoh catatan, 34 provinsi dalam soal menjadi strata. Pilih 150 kabupaten atau kota secara berstrata, lalu 4 desa per kabupaten, 20 rumah tangga per desa secara sistematik dengan awal acak, dan 1 orang dewasa per rumah tangga secara acak. Hasil perkalian yang benar 150 × 4 × 20 × 1 = 12.000 responden. Rancangan lain juga bisa memenuhi target. Nyatakan kerangka, peluang pemilihan dan bobot tiap tahap.',
  },
  {
    title: 'Dua tahap · Bandingkan dengan anggaran sama',
    pages: '6–8',
    body: 'Untuk 80 siswa, mengamati seluruh siswa di dua kelas yang masing-masing berisi 40 siswa berarti cluster satu tahap. Memilih 20 siswa acak dari masing-masing empat kelas terpilih berarti dua tahap. Cara kedua menjangkau lebih banyak kelas tanpa menambah jumlah siswa. Kerangka lokal dan biaya lapangan bisa lebih ringan, tetapi kemiripan anggota, bobot yang berbeda, dan sedikitnya kelompok dapat memengaruhi presisi.',
  },
  {
    title: 'Latihan Bab 6 · Mengapa hasilnya berbeda?',
    pages: '9–18',
    body: 'Rasio mengasumsikan hubungan yang mendekati garis melalui titik asal. Regresi memperbolehkan intersep. Selisih menetapkan kemiringan satu. Pada audit, jarak rata-rata buku populasi dari sampel adalah 4 ribu. Regresi menambah 0,9 × 4 dan selisih menambah 4. Hasilnya Rp101,6 ± 1,90 ribu dan Rp102 ± 2,12 ribu.',
  },
  {
    title: 'Latihan Bab 9 · Simpan angka sebelum pembulatan',
    pages: '19–25',
    body: 'Untuk sentra kerajinan, jumlah total dugaan lima sentra adalah 3.038. Rata-rata per pengrajin 12,152 dan batas galatnya 2,43133. Kalikan masing-masing dengan 2.000 sebelum membulatkan untuk memperoleh 24.304 ± 4.863 unit. Pada soal pemilahan sampah, ukuran RT menimbang setiap proporsi. Hasilnya 40,4% dengan batas sekitar 10,12 poin persentase.',
  },
  {
    title: 'Soal penyu · Bedakan rencana dan hasil survei',
    pages: '27–28',
    body: 'Soal ini juga muncul pada UAS 2024/2025 nomor 2. Angka 1.200 adalah acuan perencanaan dan 240 batas galat rencana. Setelah 70 penyu bertanda ditemukan, dugaan titiknya 300 × 300 / 70 ≈ 1.286. Batas galat dari data sekitar 269, sehingga rentang 1.017–1.555 masih beririsan dengan kisaran lama 1.000–1.200. Angka tengahnya lebih tinggi, tetapi kesimpulan catatan bahwa populasi pasti meningkat terlalu kuat.',
  },
  {
    title: 'Latihan Bab 10 · Periksa aturan berhenti',
    pages: '26–29',
    body: 'Pada soal waduk, penangkapan berhenti saat ikan bertanda ke-30 ditemukan. Gunakan inverse sampling. Ada 600 tangkapan dan 250 ikan ditandai pada awalnya. Dugaan 5.000 ± 1.751 ekor tidak mendukung klaim 8.000. Untuk populasi menetap, tentukan apakah yang dicatat adalah jumlah objek, status petak kosong, atau jaringan petak bertetangga.',
  },
]

const sales =
  'Perusahaan mempunyai 100 cabang. Rata-rata penjualan bulan lalu untuk seluruh cabang Rp50 juta. Pada sampel acak sederhana 10 cabang, rata-rata bulan lalu Rp48 juta dan bulan ini Rp60 juta. Varians residual rasio 16 dalam satuan juta rupiah kuadrat. '
const audit =
  'Auditor mengambil sampel acak sederhana 20 dari 200 barang. Rata-rata nilai buku populasi 100, rata-rata nilai buku sampel 96, dan rata-rata audit sampel 98, semuanya dalam ribu rupiah. Kemiringan regresi b = 0,9, MSE regresi 20, dan varians selisih 25. '
const craft =
  'Dari 40 sentra dengan 2.000 pengrajin, lima sentra dipilih acak. Ukurannya 48, 55, 50, 47, 50 pengrajin. Jumlah produk cacat mingguan pada sampel acak pengrajin di tiap sentra berturut-turut (10, 12, 11, 9), (14, 15, 13, 14, 14), (8, 10, 9, 11, 7), (12, 13, 11, 12), (15, 16, 14, 15, 15). '
const waste =
  'Dari 60 RT dipilih lima secara acak. Ukuran RT berturut-turut 40, 50, 45, 55, 60 rumah tangga. Dari sampel acak 8, 10, 10, 10, 12 rumah tangga, yang memilah sampah berturut-turut 2, 4, 3, 5, 6. '
const fish =
  'Pengelola menandai 250 ikan nila dan melepaskannya kembali ke waduk. Dua minggu kemudian, penangkapan dilanjutkan sampai ikan bertanda ke-30 ditemukan. Saat itu sudah ada 600 tangkapan. '

const craftSteps = [
  'Rata-rata kelima sentra ialah 10,5 · 14 · 9 · 12 · 15. Kalikan dengan ukuran masing-masing sentra. Dugaan totalnya 504, 770, 450, 564, 750 atau 3.038 jika dijumlahkan.',
  'Faktor perluasan 40/5 = 8. Total dugaan = 8 × 3.038 = 24.304 unit. Bagi dengan 2.000 untuk mendapatkan 12,152 unit cacat per pengrajin per minggu.',
  'Varians lima total sentra sᵦ² = 84.123,2/4 = 21.030,8. Varians sampel dalam sentra ialah 5/3, 1/2, 5/2, 2/3, 1/2. Jumlah Mᵢ(Mᵢ − mᵢ)sᵢ²/mᵢ = 880 + 275 + 1.125 + 336,833 + 225 = 2.841,833.',
  'Ukuran sentra rata-rata = 2.000/40 = 50. V̂ rata-rata = (1 − 5/40) × 21.030,8/(5 × 50²) + 2.841,833/(5 × 40 × 50²) = 1,47784.',
  'B rata-rata = 2√1,47784 ≈ 2,43133. B total = 2.000 × 2,43133 ≈ 4.863 unit. Hasil mingguan 12,152 ± 2,431 unit per pengrajin atau 24.304 ± 4.863 unit untuk seluruh populasi.',
]
const fishSteps = [
  'Target 30 ikan bertanda ditentukan di awal. Dalam model inverse sampling, s tetap dan n acak. Diasumsikan tanda utuh, ikan tercampur, dan peluang melihat tanda konstan.',
  'N̂ = tn/s = 250 × 600 / 30 = 5.000 ikan.',
  'V̂ = t²n(n − s) / [s²(s + 1)] = 250² × 600 × 570 / (30² × 31) = 766.129,032 ekor kuadrat.',
  'B = 2√766.129,032 ≈ 1.750,576 ekor. Rentangnya sekitar 3.249 sampai 6.751 ekor. Klaim 8.000 ekor berada di luar rentang sehingga tidak didukung oleh hasil survei ini.',
]

function exercise(page, number, topic, title, prompt, hint, steps, grade = {}) {
  return { year: 'Asistensi', page, number, topic, title, prompt, hint, steps, ...grade }
}

export const extra = [
  exercise(
    9,
    'PG 1',
    'ratio',
    'Pola garis dengan intersep',
    'Rata-rata populasi x diketahui. Diagram pencar hubungan x dan y membentuk garis lurus yang tidak melalui titik asal. Manakah penduga rata-rata y yang umumnya paling sesuai?',
    'Periksa apakah model memberi ruang bagi intersep yang berbeda dari nol.',
    [
      'Penduga regresi mengevaluasi garis a + bx pada rata-rata x populasi. Nilai a bisa berbeda dari nol.',
      'Rasio lebih cocok jika garis mendekati titik asal. Penduga selisih menetapkan kemiringan satu.',
    ],
    {
      options: [
        'Rata-rata sampel sederhana',
        'Penduga rasio',
        'Penduga regresi',
        'Penduga selisih dengan syarat b selalu negatif',
      ],
      answer: 2,
    },
  ),
  exercise(
    11,
    'PG 2',
    'ratio',
    'Kapan rasio lebih presisi?',
    'Variabel positif x dan y memiliki koefisien variasi hampir sama. Dalam pendekatan varians orde pertama, apa syarat korelasi agar penduga rasio lebih efisien daripada rata-rata sampel?',
    'Bandingkan varians residual rasio dengan varians y.',
    [
      'Untuk rasio positif, syaratnya ρ > CV(x) / [2 CV(y)]. Ini diperoleh dari Sᵧ² + R²Sₓ² − 2RρSₓSᵧ < Sᵧ².',
      'Karena kedua koefisien variasi hampir sama, ambang korelasinya mendekati 1/2.',
    ],
    { options: ['ρ < 0', 'ρ > 1/2', 'ρ = 0', 'ρ < 1/2'], answer: 1 },
  ),
  exercise(
    13,
    'PG 3',
    'ratio',
    'Strata dengan sampel kecil',
    'Sampel setiap strata sangat kecil dan rasio antarstrata hampir sama. Penduga rasio mana yang lebih disarankan untuk mengurangi risiko bias besar?',
    'Pertimbangkan kestabilan penyebut bila setiap strata menghasilkan satu rasio sendiri.',
    [
      'Rasio terpisah memakai penyebut kecil di tiap strata. Bias tiap rasio dapat ikut terakumulasi.',
      'Jika pola rasio antarstrata serupa, gabungkan rata-rata tertimbang y dan x terlebih dahulu, lalu bagi. Ini menghasilkan combined ratio estimator.',
    ],
    {
      options: [
        'Combined ratio estimator',
        'Separate ratio estimator',
        'Difference estimator',
        'Rata-rata sampel tanpa pembobotan',
      ],
      answer: 0,
    },
  ),
  exercise(
    15,
    '1a',
    'ratio',
    'Penjualan rata-rata cabang',
    sales +
      'Hitung penduga rasio untuk rata-rata bulan ini beserta batas 2SE. Masukkan rata-ratanya dalam juta rupiah.',
    'Tentukan faktor perubahan dari data sampel, lalu terapkan ke rata-rata lama populasi.',
    [
      'Rasio r = 60/48 = 1,25. Estimasi rata-rata = 1,25 × 50 = 62,5 juta rupiah.',
      'V̂ = (1 − 10/100) × 16/10 = 1,44. Maka B = 2√1,44 = 2,4 juta rupiah.',
      'Rata-rata penjualan bulan ini diperkirakan Rp62,5 ± 2,4 juta per cabang.',
    ],
    { answer: 62.5, tolerance: 0.005, unit: 'juta rupiah' },
  ),
  exercise(
    15,
    '1b',
    'ratio',
    'Total penjualan cabang',
    sales + 'Hitung total penjualan bulan ini dan batas 2SE. Masukkan totalnya dalam juta rupiah.',
    'Total dan batas galat total masing-masing mengalikan hasil untuk rata-rata dengan N.',
    [
      'Rasio 60/48 = 1,25. Total bulan lalu 100 × 50 = 5.000 juta. Estimasi bulan ini 1,25 × 5.000 = 6.250 juta.',
      'B total = 100 × 2√[(1 − 10/100) × 16/10] = 240 juta. Hasilnya Rp6,25 ± 0,24 miliar.',
    ],
    { answer: 6250, tolerance: 0.01, unit: 'juta rupiah' },
  ),
  exercise(
    17,
    '2a',
    'ratio',
    'Audit dengan regresi',
    audit + 'Gunakan penduga regresi dan hitung batas 2SE. Masukkan rata-rata dugaan dalam ribu rupiah.',
    'Kalikan selisih rata-rata buku dengan koefisien kemiringan b.',
    [
      'Koreksi regresi = 0,9 × (100 − 96) = 3,6. Hasilnya 98 + 3,6 = 101,6 ribu rupiah.',
      'V̂ = (1 − 20/200) × 20/20 = 0,9. B = 2√0,9 ≈ 1,897. Nilai audit rata-rata diperkirakan Rp101,6 ± 1,90 ribu.',
    ],
    { answer: 101.6, tolerance: 0.005, unit: 'ribu rupiah' },
  ),
  exercise(
    17,
    '2b',
    'ratio',
    'Audit dengan selisih',
    audit + 'Gunakan penduga selisih dan hitung batas 2SE. Masukkan rata-rata dugaan dalam ribu rupiah.',
    'Selisih d = y − x menggunakan koefisien koreksi satu.',
    [
      'Selisih rata-rata = 98 − 96 = 2. Tambahkan ke rata-rata buku populasi untuk memperoleh 100 + 2 = 102 ribu rupiah.',
      'V̂ = (1 − 20/200) × 25/20 = 1,125. B = 2√1,125 ≈ 2,121. Hasilnya Rp102 ± 2,12 ribu. Regresi pada data ini memberi batas lebih kecil.',
    ],
    { answer: 102, tolerance: 0.005, unit: 'ribu rupiah' },
  ),
  exercise(
    19,
    'PG 1',
    'two',
    'Seleksi dalam kelompok',
    'Apa yang paling membedakan prosedur cluster sederhana dan cluster dua tahap?',
    'Perhatikan tindakan setelah kelompok terpilih.',
    [
      'Pada cluster sederhana semua anggota kelompok terpilih diukur. Pada dua tahap peneliti memilih sampel anggota lagi.',
      'Akibatnya, varians dua tahap memperhitungkan pengacakan antarkelompok dan di dalam kelompok.',
    ],
    {
      options: [
        'Dasar pengelompokan menurut homogenitas',
        'Pemilihan acak sebagian anggota kelompok terpilih pada dua tahap',
        'Bobot setiap anggota selalu identik',
        'Total anggota populasi wajib diketahui untuk semua penduga',
        'Tidak ada komponen varians di dalam kelompok pada dua tahap',
      ],
      answer: 1,
    },
  ),
  exercise(
    19,
    'PG 2',
    'two',
    'Jam lembur karyawan',
    'Dari 40 perusahaan dengan 1.600 karyawan, empat dipilih acak lalu diambil sampel acak karyawan. Ukuran perusahaan 35, 45, 40, 40. Rata-rata jam lembur mingguan masing-masing 12, 10, 15, 13. Berapa estimasi rata-rata jam lembur per karyawan?',
    'Gunakan total anggota populasi yang diketahui.',
    [
      'Jumlah total jam dugaan pada empat perusahaan = 35 × 12 + 45 × 10 + 40 × 15 + 40 × 13 = 1.990.',
      'Perluas dengan 40/4 lalu bagi 1.600. Hasilnya 19.900/1.600 = 12,4375 jam per karyawan per minggu.',
    ],
    { options: ['12,1500 jam', '12,3500 jam', '12,4375 jam', '12,5000 jam', '12,6250 jam'], answer: 2 },
  ),
  exercise(
    20,
    'PG 3',
    'two',
    'Pengeluaran listrik dengan PPS',
    'Dalam dua tahap dengan lima undian desa PPS independen, rata-rata pengeluaran bulanan sampel per desa adalah 24,2 · 26,8 · 25,0 · 23,4 · 25,6 dalam ratusan ribu rupiah. Berapa rata-rata dugaan beserta batas 2SE?',
    'Ukuran desa telah digunakan saat pengundian. Gunakan variasi rata-rata antarundian.',
    [
      'Rata-rata = 125/5 = 25. Jumlah kuadrat simpangan = 0,64 + 3,24 + 0 + 2,56 + 0,36 = 6,80.',
      'V̂ = 6,80/(5 × 4) = 0,34. B = 2√0,34 ≈ 1,17. Dalam rupiah, rata-rata sekitar Rp2.500.000 dengan batas sekitar Rp117.000.',
    ],
    {
      options: ['25,00 ± 0,58', '25,00 ± 0,68', '25,00 ± 1,17', '25,00 ± 1,36', '25,00 ± 2,33'],
      answer: 2,
    },
  ),
  exercise(
    21,
    '1a',
    'two',
    'Produk cacat per pengrajin',
    craft + 'Hitung rata-rata dan batas galat 2SE. Masukkan rata-rata per pengrajin.',
    'Kalikan rata-rata tiap sentra dengan banyak seluruh pengrajin di sentra itu.',
    craftSteps,
    { answer: 12.152, tolerance: 0.005, unit: 'unit' },
  ),
  exercise(
    21,
    '1b',
    'two',
    'Total produk cacat',
    craft + 'Hitung total produk cacat setiap minggu beserta batas galat 2SE. Masukkan totalnya.',
    'Total taksiran memakai faktor perluasan 40/5. Simpan angka penuh untuk menghitung batas galat.',
    craftSteps,
    { answer: 24304, tolerance: 0.5, unit: 'unit' },
  ),
  exercise(
    23,
    '2a',
    'two',
    'Proporsi pemilah sampah',
    waste + 'Hitung estimasi proporsi dalam persen dan batas galat 2SE. Masukkan persentasenya.',
    'Timbang proporsi setiap RT dengan ukuran populasinya.',
    [
      'Proporsi per RT 0,25 · 0,40 · 0,30 · 0,50 · 0,50. Jumlah tertimbang = 10 + 20 + 13,5 + 27,5 + 30 = 101. Taksiran = 101/250 = 0,404.',
      'Ukuran rata-rata RT terpilih = 50. Varians residual antar-RT = ΣMᵢ²(p̂ᵢ − 0,404)²/4 = 120,944/4 = 30,236.',
      'Komponen dalam RT memakai ΣMᵢ(Mᵢ − mᵢ)p̂ᵢ(1 − p̂ᵢ)/(mᵢ − 1) = 258,5736.',
      'V̂ = (55/60) × 30,236/(5 × 50²) + 258,5736/(5 × 60 × 50²) ≈ 0,00256207. Hasil 40,4% dengan batas 2√V̂ × 100 ≈ 10,12 poin persentase.',
    ],
    { answer: 40.4, tolerance: 0.01, unit: '%' },
  ),
  exercise(
    23,
    '2b',
    'two',
    'Strata dan kelompok',
    'Bandingkan stratified random sampling, cluster satu tahap, dan cluster dua tahap. Jelaskan karakteristik kelompok dan mekanisme pemilihan anggota masing-masing.',
    'Pisahkan banyaknya kelompok yang terwakili dari banyaknya anggota yang diukur per kelompok.',
    [
      'Stratifikasi mengambil sampel dari tiap strata. Idealnya unit dalam satu strata serupa dan rata-rata antarstrata berbeda.',
      'Cluster satu tahap memilih sebagian kelompok secara acak lalu mencacah semua anggotanya. Dua tahap memilih kembali sebagian anggota di tiap kelompok terpilih.',
      'Kelompok yang beragam di dalam dan serupa satu sama lain dapat membantu presisi cluster sampling. Ini kondisi ideal, bukan syarat mutlak. Pada kelompok alami anggota sering mirip sehingga ketelitian dapat berkurang.',
    ],
  ),
  exercise(
    26,
    'PG 1',
    'population',
    'Aturan berhenti penangkapan',
    'Apa pembeda utama direct sampling dan inverse sampling untuk menduga ukuran populasi satwa liar?',
    'Manakah yang ditetapkan sebelum tahap kedua, n atau s?',
    [
      'Direct menetapkan n, lalu s dihitung. Inverse menetapkan s dan terus menangkap sampai target itu terpenuhi.',
      'Kedua metode memerlukan penandaan awal. Ukuran sampel pertama tidak menentukan nama metode.',
    ],
    {
      options: [
        'Direct untuk populasi menetap, inverse untuk populasi bergerak',
        'Direct menetapkan n, inverse menetapkan s',
        'Inverse tanpa penandaan awal',
        'Direct selalu memakai sampel pertama lebih besar',
      ],
      answer: 1,
    },
  ),
  exercise(
    27,
    'PG 2',
    'population',
    'Informasi pada petak',
    'Bagaimana data yang dikumpulkan pada quadrat sampling berbeda dari stocked quadrats?',
    'Pikirkan pekerjaan petugas saat melihat lima pohon dalam satu petak.',
    [
      'Quadrat mencatat lima pohon. Stocked quadrats cukup mencatat bahwa petak berisi pohon.',
      'Pada model Poisson homogen, proporsi petak kosong dapat dipakai untuk menduga kepadatan. Kehilangan informasi jumlah biasanya mengurangi presisi untuk ukuran sampel sama.',
    ],
    {
      options: [
        'Stocked quadrats menandai individu bergerak',
        'Quadrat mencatat jumlah, stocked quadrats mencatat ada atau tidak',
        'Stocked quadrats selalu lebih presisi',
        'Quadrat hanya untuk hewan air dan stocked quadrats untuk tumbuhan',
      ],
      answer: 1,
    },
  ),
  exercise(
    27,
    'PG 3',
    'population',
    'Penelusuran petak tetangga',
    'Mengapa adaptive sampling memperluas pencarian ke petak tetangga setelah objek ditemukan pada petak awal?',
    'Bayangkan tumbuhan langka yang tumbuh berkelompok.',
    [
      'Bila objek mengelompok, satu temuan memberi petunjuk bahwa area terdekat juga layak diperiksa.',
      'Aturan perluasan dan penghentian ditetapkan sebelum survei. Jumlah petak akhir dapat berubah menurut hasil pengamatan.',
    ],
    {
      options: [
        'Menjaga ukuran sampel akhir tetap',
        'Objek langka yang mengelompok mungkin juga ada di sekitar temuan',
        'Menjamin semua petak tercacah',
        'Menyeragamkan populasi',
      ],
      answer: 1,
    },
  ),
  exercise(
    27,
    '2a',
    'population',
    'Ikan nila di waduk',
    fish + 'Berapa dugaan jumlah ikan nila?',
    'Bandingkan proporsi ikan bertanda dengan proporsi tanda dalam populasi.',
    fishSteps,
    { answer: 5000, tolerance: 0.5, unit: 'ekor' },
  ),
  exercise(
    27,
    '2b',
    'population',
    'Galat inverse sampling',
    fish + 'Hitung varians, batas galat 2SE dan interval dugaan. Masukkan batas galat dalam ekor.',
    'Penyebut varians inverse sampling menggunakan s²(s + 1).',
    fishSteps,
    { answer: 1750.575942, tolerance: 0.5, unit: 'ekor' },
  ),
  exercise(
    27,
    '2c',
    'population',
    'Klaim populasi ikan',
    fish +
      'Apakah data mendukung klaim pengelola bahwa jumlah ikan mencapai 8.000 ekor? Jelaskan dengan interval dua standard error.',
    'Bandingkan angka klaim dengan kedua ujung interval.',
    fishSteps,
  ),
]
