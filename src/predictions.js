export const predictions = [
  {
    number: '1',
    topic: 'ratio',
    title: 'Koreksi timbangan gudang',
    reason:
      'Kisi-kisi menekankan pemilihan penduga dengan variabel bantu, seperti perbandingan pada review hlm. 9–18.',
    prompt:
      'Petugas mengetahui berat tercatat x setiap karung di gudang. Pada sampel acak, berat aktual y hampir selalu lebih rendah 0,4 kg dari x. Petugas ingin menggunakan pola selisih tetap tanpa menaksir kemiringan baru. Penduga rata-rata mana yang sesuai?',
    options: [
      'Rasio dengan garis melalui titik asal',
      'Selisih dengan kemiringan satu',
      'Regresi dengan kemiringan bebas',
      'Rata-rata y tanpa variabel bantu',
    ],
    answer: 1,
    hint: 'Jika x naik 1 kg, berapa kenaikan y menurut pola tersebut?',
    steps: [
      'Terjemahkan pola ke persamaan y ≈ x − 0,4. Garis ini memiliki kemiringan satu dan intersep −0,4.',
      'Hitung dᵢ = yᵢ − xᵢ untuk setiap pasangan. Duga rata-rata aktual dengan rata-rata x populasi ditambah rata-rata d sampel.',
      'Pilih B. Jika rata-rata tercatat 25 kg dan selisih rata-rata −0,4 kg, hasilnya 24,6 kg. Rasio menetapkan intersep nol, sedangkan regresi bebas masih harus menaksir kemiringan.',
    ],
  },
  {
    number: '2',
    topic: 'systematic',
    title: 'Pola berulang pada lini produksi',
    reason:
      'UAS 2019/2020 nomor 3 dan 2017/2018 nomor 1 menguji sampling sistematik, bagian dari materi sebelum UTS yang relevan dengan pemilihan metode.',
    prompt:
      'Sebuah pabrik memakai 5 mesin secara bergiliran dalam urutan tetap 1, 2, 3, 4, 5. Dari daftar 500 produk berurutan, pemeriksa memilih awal acak 1–5 lalu setiap produk ke-5. Mesin memiliki tingkat cacat berbeda. Apa kelemahan utama desain ini?',
    options: [
      'Tidak semua produk berpeluang terpilih',
      'Sampel pasti memuat jumlah produk yang sama dari setiap mesin',
      'Satu sampel hanya mencakup satu mesin sehingga hasilnya sensitif terhadap awal acak',
      'Rata-rata sampel pasti bias meskipun awal diundi seragam',
    ],
    answer: 2,
    hint: 'Coba tulis nomor produk jika titik awalnya 3.',
    steps: [
      'Dengan awal 3, urutannya 3, 8, 13, …, 498. Semua produk berasal dari mesin 3 karena intervalnya sama dengan periode produksi.',
      'Ada lima kemungkinan awal yang sama peluangnya dan tiap jalur berisi 100 produk. Setiap produk tetap memiliki peluang 1/5. Rata-rata seluruh jalur sama dengan rata-rata populasi.',
      'Pilih C. Estimator tetap tak bias di bawah pengacakan itu, tetapi varians antarsampel bisa besar. Untuk menjamin keterwakilan mesin, bentuk lima strata dan undi 20 produk per mesin.',
    ],
  },
  {
    number: '3',
    topic: 'two',
    title: 'Peluang terpilihnya seorang siswa',
    reason:
      'UAS 2025/2026 PG 2 dan review hlm. 1 membahas PPS sebagai tahap pertama pemilihan kelompok.',
    prompt:
      'Satu sekolah diundi dengan peluang sebanding jumlah siswanya (PPS) dari wilayah berisi 6.000 siswa. Kemudian 12 siswa diundi secara acak sederhana tanpa pengembalian di sekolah tersebut. Setiap sekolah memiliki sedikitnya 12 siswa. Berapa peluang seorang siswa tertentu masuk sampel?',
    options: ['1/6.000', '12 dibagi ukuran sekolahnya', 'Ukuran sekolahnya dibagi 6.000', '1/500'],
    answer: 3,
    hint: 'Kalikan peluang sekolah terpilih dengan peluang bersyarat siswa terpilih.',
    steps: [
      'Misalkan ada Mᵢ siswa di sekolah i. Sebagai PSU, sekolah itu terpilih dengan peluang Mᵢ/6.000.',
      'Jika sekolah i terpilih, setiap siswa di dalamnya memiliki peluang 12/Mᵢ untuk masuk sampel tahap kedua.',
      'Kalikan kedua peluang. Hasilnya (Mᵢ/6.000)(12/Mᵢ) = 12/6.000 = 1/500. Pilih D. Setiap siswa memiliki peluang sama meskipun ukuran sekolah berbeda.',
    ],
  },
  {
    number: '4',
    topic: 'ratio',
    title: 'Biaya pengiriman per paket',
    reason:
      'UAS 2024/2025 nomor 4 menguji rasio pada beberapa strata, sejalan dengan variabel bantu di kisi-kisi dan review Bab 6.',
    prompt:
      'Perusahaan memiliki 80 gerai kota dan 120 gerai desa. Dari tiap strata dipilih 10 gerai secara acak sederhana. Rata-rata biaya pengiriman harian per gerai (ribu rupiah) di kota dan desa adalah 90 dan 48. Rata-rata jumlah paket harian per gerai adalah 30 dan 12. Duga rasio gabungan total biaya terhadap total paket. Jelaskan apakah batas galat dapat dihitung dari ringkasan ini. Masukkan rasio hingga tiga desimal.',
    answer: 3.375,
    tolerance: 0.0005,
    unit: 'ribu rupiah per paket',
    hint: 'Duga dua total populasi secara terpisah sebelum membagi.',
    steps: [
      'Ambil y sebagai biaya dan x sebagai jumlah paket. Untuk tiap strata, kalikan rata-rata sampel dengan banyak gerai populasi. Sampel berukuran sama tidak berarti bobot strata sama.',
      'Total biaya dugaan = 80 × 90 + 120 × 48 = 12.960 ribu rupiah per hari.',
      'Total paket dugaan = 80 × 30 + 120 × 12 = 3.840 paket per hari.',
      'Rasio gabungan = 12.960 / 3.840 = 3,375 ribu rupiah per paket. Jadi rata-rata biaya per paket sekitar Rp3.375. Rata-rata sederhana kedua rasio, (3 + 4)/2, mengabaikan perbedaan volume paket.',
      'Batas galat belum dapat dihitung. Kita perlu ragam residual y − 3,375x di setiap strata, atau data pasangan yang cukup untuk menghitungnya.',
    ],
  },
  {
    number: '5',
    topic: 'ratio',
    title: 'Membandingkan hasil audit',
    reason:
      'Review hlm. 15–18 melatih regresi dan selisih, dua penduga yang sesuai dengan petunjuk Bu Rita tentang variabel bantu.',
    prompt:
      'Dari 250 rekening dipilih 25 dengan SRS tanpa pengembalian. Rata-rata saldo tercatat seluruh rekening 80 juta rupiah. Rata-rata saldo tercatat sampel 75 juta dan saldo audit sampel 73 juta. Kemiringan regresi saldo audit terhadap saldo tercatat adalah 0,8. MSE regresi 16 dan varians sampel selisih 25, keduanya dalam satuan juta rupiah kuadrat. Bandingkan kedua estimasi rata-rata dan batas galat B ≈ 2 SE. Masukkan estimasi rata-rata dari metode dengan B lebih kecil.',
    answer: 77,
    tolerance: 0.0005,
    unit: 'juta rupiah',
    hint: 'Kedua penduga memakai koreksi yang sama, tetapi pengalinya berbeda.',
    steps: [
      'Selisih antara rata-rata x populasi dan sampel = 80 − 75 = 5 juta rupiah. Koreksinya positif karena saldo tercatat sampel lebih rendah.',
      'Regresi memakai kemiringan 0,8. Hasilnya 73 + 0,8 × 5 = 77 juta. Penduga selisih memakai kemiringan satu, sehingga hasilnya 73 + 5 = 78 juta.',
      'Gunakan faktor (1 − n/N)/n = (1 − 25/250)/25 = 0,036. Perkiraan varians regresi = 0,036 × 16 = 0,576. Varians penduga selisih = 0,036 × 25 = 0,9.',
      'B regresi ≈ 2√0,576 = 1,518 juta. B selisih ≈ 2√0,9 = 1,897 juta.',
      'Pilih regresi dengan hasil Rp77 ± 1,518 juta per rekening. B lebih kecil menunjukkan presisi taksiran lebih baik pada data ini, tanpa menjamin nilai titiknya lebih dekat ke nilai sebenarnya.',
    ],
  },
  {
    number: '6',
    topic: 'population',
    title: 'Mengukur perubahan populasi kepiting',
    reason:
      'Kisi-kisi menyebut ukuran populasi, sementara UAS 2024/2025 nomor 2 dan review hlm. 27–28 menguji interpretasi tangkap ulang.',
    prompt:
      'Petugas menandai 180 kepiting lalu melepaskannya. Setelah tercampur, petugas menetapkan 240 tangkapan dengan pengembalian. Sebanyak 36 tangkapan bertanda. Anggap populasi tertutup, tanda utuh, dan peluang tertangkap sama. Tentukan metode, estimasi ukuran populasi, dan B ≈ 2 SE. Apakah hasilnya cukup untuk menyimpulkan kenaikan dari angka acuan 1.000 ekor? Masukkan estimasi titik tanpa pemisah ribuan.',
    answer: 1200,
    tolerance: 0.5,
    unit: 'ekor',
    hint: 'Manakah yang sudah ditetapkan sebelum penangkapan kedua, jumlah tangkapan atau banyak tanda yang ditemukan?',
    steps: [
      'Pakai direct sampling karena n = 240 tetap, sedangkan jumlah tangkapan bertanda s = 36 baru diketahui setelah pengamatan. Jumlah yang ditandai mula-mula t = 180.',
      'Proporsi bertanda pada tangkapan kedua = 36/240 = 0,15. Samakan dengan t/N untuk memperoleh N̂ = 180 / 0,15 = 1.200 ekor.',
      'Varians pendekatan = t²n(n − s)/s³ = 180² × 240 × 204 / 36³ = 34.000.',
      'B ≈ 2√34.000 = 368,78 ekor. Rentang pendekatan ialah 1.200 ± 368,78 atau sekitar 831 sampai 1.569 ekor.',
      'Taksiran titik lebih tinggi 200 ekor, tetapi 1.000 masih di dalam rentang. Hasil survei ini belum cukup untuk menyimpulkan populasi meningkat.',
    ],
  },
  {
    number: '7',
    topic: 'population',
    title: 'Berhenti setelah menemukan 24 tanda',
    reason:
      'Review hlm. 26–29 membandingkan aturan berhenti direct dan inverse sampling untuk topik pendugaan ukuran populasi.',
    prompt:
      'Peneliti menandai 160 ikan dan melepasnya kembali. Setelah ikan tercampur, peneliti menangkap dengan pengembalian sampai mendapatkan tangkapan bertanda ke-24. Target tercapai pada tangkapan ke-200. Asumsikan populasi tertutup, tanda utuh, dan peluang tangkap seragam. Hitung ukuran populasi dan nilai B ≈ 2 SE. Apakah klaim 2.000 ekor didukung hasil ini? Masukkan B hingga dua desimal.',
    answer: 500.31,
    tolerance: 0.005,
    unit: 'ekor',
    hint: 'Untuk target tanda tetap, perhatikan faktor s + 1 pada penyebut varians.',
    steps: [
      'Gunakan inverse sampling. Target s = 24 ditetapkan sebelum penelitian dan n = 200 merupakan jumlah tangkapan yang dibutuhkan.',
      'Taksiran titik N̂ = tn/s = 160 × 200 / 24 ≈ 1.333,33 ekor.',
      'Varians taksiran = t²n(n − s)/[s²(s + 1)] = 160² × 200 × 176 / (24² × 25) ≈ 62.577,778. Penyebut s³ berlaku pada pendekatan direct sampling.',
      'B ≈ 2√62.577,778 = 500,31 ekor. Rentang pendekatan sekitar 833 sampai 1.834 ekor.',
      'Angka 2.000 berada di atas batas atas. Klaim ini tidak didukung hasil survei pada pendekatan tersebut.',
    ],
  },
  {
    number: '8',
    topic: 'two',
    title: 'Konsumsi air di kompleks perumahan',
    reason:
      'UAS 2025/2026 nomor 1 dan review hlm. 2–3 memisahkan komponen varians antarkelompok dan dalam kelompok.',
    prompt:
      'Dari 40 blok yang masing-masing berisi 50 rumah, dipilih 4 blok dengan SRS tanpa pengembalian. Di setiap blok terpilih, 10 rumah dipilih dengan cara yang sama secara independen. Rata-rata sampel konsumsi air bulanan per rumah di empat blok adalah 12, 14, 16, 18 m³. Ragam sampel dalam setiap blok adalah 5 (m³)². Duga rata-rata dan total konsumsi beserta B ≈ 2 SE. Masukkan B untuk rata-rata hingga tiga desimal.',
    answer: 2.458,
    tolerance: 0.0005,
    unit: 'm³ per rumah per bulan',
    hint: 'Gunakan ragam sampel dari empat rata-rata blok. Penyebut komponen koreksi dalam blok menggunakan jumlah blok populasi.',
    steps: [
      'PSU adalah blok dan SSU adalah rumah. Dengan ukuran blok sama, rata-rata dugaan = (12 + 14 + 16 + 18)/4 = 15 m³ per rumah per bulan.',
      'Ragam sampel antarrata-rata blok = (9 + 1 + 1 + 9)/(4 − 1) = 20/3. Rata-rata ragam dalam blok = 5.',
      'Komponen antarblok = (1 − 4/40) × (20/3) / 4 = 1,5. Koreksi dalam blok = (1 − 10/50) × 5 / (40 × 10) = 0,01. Ragam rata-rata blok sampel sudah memuat sebagian variasi tahap kedua.',
      'Jumlah varians = 1,51. B rata-rata ≈ 2√1,51 = 2,458 m³. Konsumsi diperkirakan 15 ± 2,458 m³ per rumah per bulan.',
      'Ada 40 × 50 = 2.000 rumah. Kalikan rata-rata dan batas galat sebelum pembulatan dengan 2.000. Total bulanan diperkirakan 30.000 ± 4.915 m³.',
    ],
  },
  {
    number: '9',
    topic: 'two',
    title: 'Desain survei lintas kecamatan',
    reason:
      'UAS 2025/2026 nomor 2–3 dan review hlm. 4–8 meminta rancangan operasional serta alasan pemilihan metode.',
    prompt:
      'Pemkab ingin mengestimasi proporsi rumah tangga yang memiliki akses internet. Keenam kecamatan wajib terwakili. Tiap kecamatan memiliki 20 desa dengan jumlah rumah tangga berbeda, minimal 30 per desa. Anggaran cukup untuk 360 wawancara di 24 desa. Daftar rumah tangga hanya tersedia setelah desa dipilih. Rancang sampel, jelaskan peluang inklusi dan cara menduga proporsi, lalu bandingkan dengan SRS langsung.',
    hint: 'Perlakukan kecamatan sebagai strata. Tentukan apa yang benar-benar diundi di dua tahap berikutnya.',
    steps: [
      'Ambil seluruh enam kecamatan sebagai strata. Kecamatan tidak diundi, sehingga tidak dihitung sebagai tahap seleksi acak.',
      'Tahap pertama mengundi 4 dari 20 desa per kecamatan dengan SRS tanpa pengembalian. Desa adalah PSU. Jumlah lokasi = 6 × 4 = 24.',
      'Tahap kedua menyusun daftar Mᵢ rumah tangga per desa terpilih dan mengundi 15 rumah tangga dengan SRS tanpa pengembalian. Rumah tangga adalah SSU. Total wawancara = 24 × 15 = 360 jika respons lengkap.',
      'Peluang rumah tangga masuk sampel = (4/20)(15/Mᵢ) = 3/Mᵢ. Bobot desain = Mᵢ/3. Rumah tangga di desa besar memiliki peluang lebih kecil.',
      'Beri nilai y = 1 jika memiliki akses dan 0 jika tidak. Bila total populasi rumah tangga tidak diketahui, gunakan proporsi berbobot Σwy/Σw. Hindari rata-rata sederhana karena bobot berbeda.',
      'Desain ini membatasi kunjungan ke 24 desa dan hanya membutuhkan daftar lokal. SRS langsung memerlukan daftar lengkap seluruh rumah tangga. Kemiripan rumah tangga dalam desa bisa menambah varians, sehingga analisis perlu memperhitungkan strata dan kelompok.',
    ],
  },
  {
    number: '10',
    topic: 'strata',
    title: 'Membagi sampel antarangkatan',
    reason:
      'UAS 2024/2025 nomor 1 dan 2014/2015 nomor 2 membahas alokasi proporsional dan Neyman untuk sampling berstrata.',
    prompt:
      'Peneliti ingin mengestimasi rata-rata pengeluaran mahasiswa. Tiga angkatan terdiri atas 300, 200, dan 100 mahasiswa. Simpangan baku dari survei awal masing-masing 2, 3, dan 6 dalam ratusan ribu rupiah. Biaya per responden sama dan tersedia 60 tempat sampel. Bandingkan alokasi proporsional dan Neyman. Pilih yang lebih presisi menurut data awal, lalu jelaskan cara menggabungkan hasil tiap angkatan.',
    hint: 'Untuk membagi sampel dengan Neyman, gunakan hasil kali ukuran strata dan simpangan baku. Untuk menggabungkan rata-rata, gunakan bobot populasi.',
    steps: [
      'Angkatan menjadi strata karena setiap angkatan perlu diwakili dalam rancangan ini. Total mahasiswa = 600. Undi responden secara independen dengan SRS tanpa pengembalian dalam tiap strata.',
      'Alokasi proporsional memakai 60 × Nₕ/600. Hasilnya 30, 20, dan 10 mahasiswa.',
      'Neyman menggunakan NₕSₕ. Ketiganya bernilai 600, sehingga tiap angkatan mendapat 60 × 600/1.800 = 20 mahasiswa. Angkatan ketiga lebih kecil, tetapi pengeluarannya lebih bervariasi.',
      'Gunakan V = Σ(Nₕ/600)²(1 − nₕ/Nₕ)Sₕ²/nₕ. Setiap faktor (Nₕ/600)²Sₕ² bernilai 1. Untuk proporsional, V = 0,9 × (1/30 + 1/20 + 1/10) = 0,165.',
      'Untuk Neyman, V = (1 − 20/300)/20 + (1 − 20/200)/20 + (1 − 20/100)/20 ≈ 0,13167. Pilih Neyman karena varians rencananya lebih kecil pada biaya sama.',
      'Gabungkan hasil sebagai 0,5ȳ₁ + (1/3)ȳ₂ + (1/6)ȳ₃. Walaupun Neyman memberi 20 sampel per angkatan, bobot rata-rata tetap mengikuti proporsi mahasiswa dalam populasi.',
    ],
  },
]
