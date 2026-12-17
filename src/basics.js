export const basics = [
  {
    id: 'intro',
    summary:
      'Tentukan siapa yang ingin kamu pelajari, siapa yang bisa terpilih, dan angka apa yang ingin kamu duga.',
    source: 'Pertemuan 1 · Pendahuluan 2026 dan Pertemuan 2 · hlm. 40–44',
    sections: [
      {
        title: 'Populasi, unit, dan kerangka sampel',
        body: 'Bayangkan kampus ingin tahu biaya hidup bulanan mahasiswa aktif. Tentukan dulu semester, kampus, dan komponen pengeluaran yang dihitung. Seluruh mahasiswa yang memenuhi batasan itu membentuk populasi target.\nUnit observasi adalah pihak yang datanya dicatat. Unit sampling adalah satuan yang diundi. Jika kelas diundi lalu semua anggotanya ditanya, unit sampling adalah kelas dan unit observasinya mahasiswa. Sampling frame ialah daftar atau mekanisme untuk menjangkau unit yang akan diundi.',
        example:
          'Dari 20.000 mahasiswa aktif, kampus mengundi 400 NIM tanpa pengembalian. Ukuran populasi N = 20.000, ukuran sampel n = 400, dan fraksi sampling n/N = 2%. Setiap NIM harus muncul tepat sekali dalam daftar.',
        pitfall:
          'Daftar penerima beasiswa melewatkan mahasiswa lain. Memperbesar sampel dari daftar itu tetap meninggalkan masalah cakupan.',
      },
      {
        title: 'Parameter, statistik, dan sumber galat',
        body: 'Parameter adalah angka tetap yang menggambarkan populasi. Statistik dihitung dari sampel. Aturan untuk menduga parameter disebut estimator. Angka yang keluar setelah data dimasukkan disebut estimasi.\nSensus mengamati semua unit dan menghilangkan galat akibat pemilihan sampel. Sampling menghemat biaya dan waktu, bahkan memungkinkan uji destruktif seperti mengukur umur pakai lampu hingga putus.',
        formula: String.raw`\mu=\frac{\sum_{i=1}^{N}Y_i}{N},\qquad \bar y=\frac{\sum_{i=1}^{n}y_i}{n},\qquad e=\bar y-\mu`,
        symbols: String.raw`$\mu$ adalah rata-rata populasi dan $\bar y$ rata-rata sampel. Galat aktual $e$ biasanya tidak diketahui karena $\mu$ belum diketahui.`,
        example:
          'Dalam simulasi, rerata asli Rp4 juta dan rerata sampel Rp4,2 juta. Galat aktualnya +Rp200 ribu. Standard error mengukur penyebaran estimator jika pengundian diulang.',
        pitfall:
          'Responden tidak menjawab, pewawancara menggiring, nominal salah ketik, dan daftar usang merupakan nonsampling error. Masalah ini juga dapat terjadi pada sensus.',
      },
      {
        title: 'Pilih desain dari informasi yang tersedia',
        body: 'Dalam probability sampling, setiap unit target punya peluang inklusi positif yang diketahui dari rancangan. Bila daftar individu lengkap, pertimbangkan acak sederhana. Bila unit datang berurutan, gunakan sistematik dengan awal acak dan periksa periodisitas. Bila setiap golongan harus terwakili, ambil sampel terpisah di tiap strata.\nBila perjalanan mahal dan hanya ada daftar wilayah, pilih sebagian wilayah. Amati semua unit di sana untuk cluster satu tahap, atau undi sebagian unit lagi untuk dua tahap. Desain multistage bisa diteruskan ke tingkat berikutnya.',
        example:
          'Untuk survei konsumsi nasional, undi kabupaten, lalu desa, lalu rumah tangga. Jika peluang berturut-turut adalah 1/5, 1/4, dan 1/10 secara bersyarat pada tahap sebelumnya, peluang sebuah rumah tangga terpilih adalah 1/200. Bobot dasarnya 200.',
        pitfall:
          'Quota memilih sampai kuota terisi, convenience memilih yang mudah ditemui, purposive memakai kriteria peneliti, dan snowball melalui rujukan responden. Tanpa mekanisme acak yang diketahui, interval berbasis desain acak tidak otomatis berlaku.',
      },
      {
        title: 'Pisahkan bias dari presisi',
        body: 'Ulangi penarikan sampel pada populasi yang sama dalam pikiranmu. Bias mengukur pergeseran pusat seluruh estimasi terhadap target. Varians mengukur seberapa tersebar estimasi di sekitar pusatnya sendiri. Mean squared error atau MSE menggabungkan keduanya.',
        formula: String.raw`\operatorname{MSE}(\hat\theta)=V(\hat\theta)+[E(\hat\theta)-\theta]^2`,
        symbols: String.raw`$\theta$ adalah target dan $\hat\theta$ penduganya. Ekspektasi diambil atas semua sampel menurut peluang pemilihannya.`,
        derivation: String.raw`Tulis $\hat\theta-\theta=(\hat\theta-E\hat\theta)+(E\hat\theta-\theta)$. Kuadratkan lalu ambil ekspektasi. Suku silang hilang karena $E(\hat\theta-E\hat\theta)=0$.`,
        example:
          'Estimator A punya varians 9 dan bias 0. Estimator B punya varians 4 dan bias 1. MSE masing-masing 9 dan 5. Jika kerugian diukur dengan kuadrat galat, B lebih baik.',
      },
    ],
  },
  {
    id: 'survey',
    summary:
      'Ubah konsep menjadi pertanyaan terukur. Periksa validitas, konsistensi, dan ketelitian survei sebelum turun ke lapangan.',
    source: 'Pertemuan 1 · Skala pengukuran dan Pertemuan 2 · hlm. 1–63',
    sections: [
      {
        title: 'Dari tujuan ke indikator',
        body: 'Mulai dari keputusan yang akan diambil dengan hasil survei. Pecah konsep menjadi dimensi, pilih indikator setiap dimensi, lalu tulis definisi operasional yang menetapkan unit, acuan waktu, dan cara penskoran.\nPilih kuesioner untuk jawaban seragam, wawancara untuk alasan yang perlu digali, observasi untuk perilaku nyata, dan diskusi kelompok terarah untuk menjelajahi beragam pengalaman. Eksperimen memberi perlakuan untuk menilai efeknya.',
        example:
          'Tujuan kampus adalah memperbaiki layanan akademik. Untuk dimensi ketepatan waktu, ukur lama tunggu sejak tiket masuk sampai jawaban pertama selama 30 hari terakhir. Simpan durasi dalam jam. Ukur kepuasan terhadap durasi dengan pertanyaan lain.',
        pitfall:
          'Pertanyaan “Apakah petugas cepat dan ramah?” memuat dua penilaian. Pisahkan keduanya supaya jawaban mahasiswa yang dilayani cepat tetapi kurang ramah tetap jelas.',
      },
      {
        title: 'Cocokkan format dan skala',
        body: 'Gunakan pertanyaan terbuka untuk menemukan alasan baru, pilihan tunggal dengan kategori yang lengkap dan tidak bertumpang tindih untuk satu jawaban, multiple response untuk beberapa pilihan, dan ranking untuk urutan prioritas.\nNominal membedakan kategori. Ordinal menambahkan urutan. Interval punya jarak bermakna, seperti derajat Celsius. Rasio juga punya nol mutlak, seperti biaya dalam rupiah.',
        example:
          'Likert menilai persetujuan terhadap pernyataan. Rating memberi nilai pada objek. Semantic differential memakai pasangan kata berlawanan seperti lambat dan cepat. Skala Guttman menyusun butir kumulatif sehingga persetujuan pada tingkat tinggi diharapkan mencakup tingkat di bawahnya.',
        pitfall:
          'Kode 1–5 pada satu butir Likert bersifat ordinal. Jarak psikologis antarjawaban belum tentu sama. Pada multiple response, persentase responden untuk semua pilihan dapat berjumlah lebih dari 100%.',
      },
      {
        title: 'Pilot survey dan validitas butir',
        body: 'Minta ahli memeriksa cakupan isi, lalu uji coba pada calon responden yang mirip populasi target. Perhatikan waktu pengisian, butir kosong, dan istilah yang ditafsirkan berbeda. Setelah arah skor disamakan, korelasi Pearson membantu memeriksa keselarasan butir dengan skala.',
        formula: String.raw`r=\frac{\sum_i(x_i-\bar x)(t_i-\bar t)}{\sqrt{\sum_i(x_i-\bar x)^2\sum_i(t_i-\bar t)^2}}`,
        symbols:
          'x adalah skor satu butir. t adalah skor total responden. Untuk corrected item–total correlation, keluarkan butir yang sedang diuji dari total.',
        derivation:
          'Bagi kovarians sampel dengan hasil kali simpangan baku dua skor. Faktor n−1 pada pembilang dan penyebut saling meniadakan.',
        example:
          'Untuk x = (1, 2, 3) dan t = (4, 5, 9), rata-ratanya 2 dan 6. Jumlah hasil kali simpangan 5, jumlah kuadrat simpangan 2 dan 14. Maka r = 5/√28 ≈ 0,945. Hubungannya positif kuat pada tiga pengamatan ini.',
        pitfall:
          'Korelasi tinggi saja belum membuktikan semua dimensi terukur. Jika semua responden memberi skor yang sama pada satu butir, r tidak terdefinisi.',
      },
      {
        title: 'Reliabilitas dengan Cronbach’s alpha',
        body: 'Periksa apakah butir yang dimaksudkan untuk mengukur konstruk yang sama bergerak konsisten. Balik dahulu skor butir negatif. Pada skala 1–5 gunakan skor baru = 6 − skor lama.',
        formula: String.raw`\alpha=\frac{k}{k-1}\left(1-\frac{\sum_{j=1}^k s_j^2}{s_T^2}\right)`,
        symbols: String.raw`$k$ banyak butir, $s_j^2$ varians butir ke-j, dan $s_T^2$ varians jumlah skor tiap responden.`,
        derivation:
          'Varians jumlah skor sama dengan jumlah varians butir ditambah dua kali jumlah kovarians setiap pasangan. Kovarians positif meningkatkan bagian varians total yang muncul dari gerak bersama.',
        example:
          'Untuk 4 butir dengan jumlah varians 3 dan varians total 8, alpha = (4/3)(1 − 3/8) = 0,833. Menurut rentang pada slide pertemuan 2, konsistensinya kuat.',
        pitfall:
          'Alpha tinggi bisa muncul dari butir yang berulang. Instrumen yang konsisten masih bisa mengukur konsep yang salah.',
      },
      {
        title: 'Ukuran sampel awal untuk proporsi',
        body: 'Tentukan toleransi galat absolut dan tingkat kepercayaan. Untuk populasi sangat besar atau ukuran yang belum diketahui, gunakan pendekatan Cochran. Bila N diketahui, gunakan koreksi populasi terbatas sesuai asumsi SRS tanpa pengembalian.',
        formula: String.raw`n_0=\frac{z^2p(1-p)}{e^2},\qquad n=\left\lceil\frac{Nn_0}{N-1+n_0}\right\rceil`,
        symbols:
          'z adalah nilai kritis normal, e batas galat, dan p proporsi dari studi awal. Bila p belum diketahui, 0,5 memaksimalkan p(1−p).',
        derivation: String.raw`Samakan $e$ dengan $z\sqrt{p(1-p)/n_0}$ lalu kuadratkan. Untuk N terbatas, kalikan varians dengan $(N-n)/(N-1)$ dan selesaikan terhadap n. Bentuk Isaac–Michael diperoleh dengan $z^2=\chi^2_{1-\alpha,1}$.`,
        example:
          'Pada 95%, z = 1,96 dan e = 0,05. Dengan p = 0,5, dibutuhkan 384,16 atau 385 respons untuk populasi sangat besar. Jika N = 1.000, gunakan nilai awal sebelum pembulatan sehingga diperoleh 277,74 atau 278 respons.',
        pitfall: String.raw`Jika soal secara khusus meminta Slovin, gunakan $n=N/(1+Ne^2)$ dan bulatkan ke atas. Rumus itu tidak menyertakan keragaman aktual atau pilihan tingkat kepercayaan secara eksplisit.`,
      },
    ],
  },
  {
    id: 'srs',
    summary:
      'Undi individu dari daftar lengkap. Hitung rata-rata, total, proporsi, dan batas galat dengan memperhatikan pengembalian.',
    source: 'Pertemuan 2 · hlm. 42–56 dan Pertemuan 3 · hlm. 2–34, Scheaffer §4.2–4.5',
    sections: [
      {
        title: 'Apa yang diacak dalam SRS?',
        body: 'Dalam simple random sampling tanpa pengembalian, semua himpunan berukuran n mempunyai peluang yang sama. Beri nomor unik, acak daftar, lalu pilih n nomor pertama. Jika memakai tabel angka acak, lewati nomor di luar jangkauan dan nomor yang terulang.\nDengan pengembalian, setiap penarikan mengembalikan unit ke daftar sehingga unit yang sama dapat terpilih lagi.',
        formula: String.raw`P(s)=\frac{1}{\binom Nn},\qquad \pi_i=\frac{\binom{N-1}{n-1}}{\binom Nn}=\frac nN`,
        symbols: String.raw`$s$ satu himpunan sampel tanpa pengembalian dan $\pi_i$ peluang unit i masuk sampel.`,
        derivation:
          'Agar unit i masuk sampel, tetapkan unit itu lalu pilih n−1 anggota lain dari N−1 sisanya. Bagi banyaknya pilihan ini dengan seluruh kombinasi.',
        example:
          'Untuk N = 4 dan n = 2, ada 6 pasangan tanpa pengembalian jika urutan diabaikan. Tiga pasangan memuat unit pertama, jadi peluang inklusinya 3/6. Dengan pengembalian ada 16 urutan dua penarikan yang sama mungkin.',
        pitfall:
          'Peluang inklusi sama saja belum menjamin SRS. Sistematik juga dapat memberi peluang sama, tetapi hanya mengizinkan kombinasi tertentu.',
      },
      {
        title: 'Distribusi sampling dan ketakbiasan',
        body: 'Buat satu rata-rata untuk setiap sampel yang mungkin, lalu timbang dengan peluang sampelnya. Distribusi angka ini adalah distribusi sampling rata-rata. Estimator tak bias jika pusat distribusinya sama dengan target.',
        formula: String.raw`E(\bar y)=\frac1n\sum_{i=1}^N Y_i E(I_i)=\frac1n\sum_{i=1}^N Y_i\frac nN=\mu`,
        symbols:
          'Indikator Iᵢ bernilai satu jika unit i terambil dan nol jika tidak. Nilai populasi Yᵢ tetap, sedangkan indikator berubah setiap kali sampel diundi.',
        example:
          'Dari populasi (1, 2, 5), ambil dua tanpa pengembalian. Rata-rata ketiga pasangan adalah 1,5, 3, dan 3,5. Rata-rata ketiganya 8/3, sama dengan rata-rata populasi.',
        pitfall:
          'Teorema limit pusat menjelaskan mengapa distribusi rata-rata bisa mendekati normal untuk sampel cukup besar dalam kondisi yang sesuai. Ukuran sampel 30 bukan jaminan untuk populasi yang sangat menceng atau didominasi pencilan.',
      },
      {
        title: 'Varians dan koreksi populasi terbatas',
        body: 'Ketika makin banyak unit unik telah diamati, makin sedikit ketidakpastian yang tersisa. Finite population correction atau FPC menangkap pengurangan ini pada pengambilan tanpa pengembalian.',
        formula: String.raw`\begin{aligned}s^2&=\frac{\sum_i y_i^2-(\sum_i y_i)^2/n}{n-1}\\\widehat V(\bar y)&=\left(1-\frac nN\right)\frac{s^2}{n},\qquad SE=\sqrt{\widehat V(\bar y)}\end{aligned}`,
        symbols: String.raw`$s^2$ menduga $S^2=\sum(Y_i-\mu)^2/(N-1)$. Dengan penyebut N, varians populasi adalah $\sigma^2=(N-1)S^2/N$.`,
        derivation: String.raw`Dua tarikan berbeda tanpa pengembalian mempunyai kovarians $-\sigma^2/(N-1)$ karena sesudah mengambil nilai tinggi, rata-rata yang tersisa turun. Maka $V(\bar y)=[n\sigma^2-n(n-1)\sigma^2/(N-1)]/n^2=(1-n/N)S^2/n$. Ganti $S^2$ dengan $s^2$ untuk estimasi.`,
        example:
          'Dari 100 rumah diundi 20 rumah, s² = 25. Maka varians rata-rata = 0,8 × 25/20 = 1 dan SE = 1. Jika seluruh 100 rumah dicacah, varians sampling menjadi nol.',
        pitfall:
          'Untuk tarikan independen dengan pengembalian, gunakan s²/n tanpa FPC. Saat menghitung SE tanpa pengembalian, faktor koreksi juga masuk akar.',
      },
      {
        title: 'Total, batas galat, dan selang kepercayaan',
        body: 'Untuk menduga total, kalikan rata-rata sampel dengan jumlah seluruh unit. Batas galat B adalah kelipatan SE. Banyak latihan kuliah memakai 2 SE sebagai pendekatan. Jika soal menyebut 95% dengan pendekatan normal, gunakan 1,96 SE.',
        formula: String.raw`\hat\tau=N\bar y,\qquad\widehat V(\hat\tau)=N^2\widehat V(\bar y),\qquad B=z\,SE(\hat\tau)`,
        derivation: String.raw`Karena $E(aX)=aE(X)$ dan $V(aX)=a^2V(X)$, pengali N pada rata-rata berubah menjadi $N^2$ pada varians. Setelah diakarkan, SE total adalah N kali SE rata-rata.`,
        example:
          'Jika N = 100, rata-rata konsumsi listrik 12 kWh dan SE rata-rata 1 kWh, estimasi total 1.200 kWh dengan SE 100 kWh. Selang 95% pendekatan normal adalah 1.200 ± 196 atau 1.004 sampai 1.396 kWh.',
        pitfall:
          'Tingkat kepercayaan 95% menggambarkan cakupan prosedur dalam pengambilan sampel berulang. Jangan menyimpulkan bahwa 95% rumah berada di selang untuk total.',
      },
      {
        title: 'Proporsi sebagai rata-rata indikator',
        body: 'Beri skor satu untuk unit yang memenuhi syarat dan nol untuk lainnya. Rata-rata indikator langsung menjadi proporsi. Untuk menduga jumlah unit yang memenuhi syarat, kalikan proporsi dengan N.',
        formula: String.raw`\hat p=\frac an,\qquad \widehat V(\hat p)=\left(1-\frac nN\right)\frac{\hat p(1-\hat p)}{n-1}`,
        symbols: 'a adalah banyak unit dengan skor satu dalam sampel.',
        derivation: String.raw`Karena $y_i^2=y_i$, maka $s^2=[a-a^2/n]/(n-1)=n\hat p(1-\hat p)/(n-1)$. Masukkan ke rumus varians rata-rata SRS.`,
        example:
          'Sebanyak 40 dari 100 siswa terpilih ikut organisasi, dengan N = 300. Proporsi dugaan 0,4. Varians = (2/3) × 0,24/99 ≈ 0,001616. SE ≈ 0,0402. Dengan 2 SE, batas galat sekitar 8,04 poin persentase.',
        pitfall:
          'Jika seluruh respons sama, rumus SE ini memberi nol. Pada sampel kecil, selang normal semacam itu tidak layak dianggap pasti.',
      },
      {
        title: 'Rancang n dari batas galat',
        body: 'Tentukan dulu apakah batas galat berlaku untuk rata-rata, total, atau proporsi. Gunakan keragaman dari data terdahulu yang sebanding, lalu bulatkan kebutuhan sampel ke atas.',
        formula: String.raw`n=\left\lceil\frac{N\sigma^2}{(N-1)D+\sigma^2}\right\rceil,\qquad D=\begin{cases}(B/z)^2 & \text{rata-rata}\\ (B/(zN))^2 & \text{total}\end{cases}`,
        symbols: String.raw`$\sigma^2$ memakai penyebut N. Untuk proporsi, gunakan $\sigma^2=p(1-p)$ dan D seperti rata-rata. Untuk batas 2 SE, pakai z = 2.`,
        derivation: String.raw`Selesaikan $(N-n)\sigma^2/[n(N-1)]\le D$. Jika data awal memberi $S^2$ berpenyebut N−1, bentuk ekuivalennya $n\ge NS^2/(ND+S^2)$.`,
        example:
          'Untuk N = 100, σ² = 25, target B = 2 pada rata-rata dan z = 2, D = 1. Diperoleh n ≥ 2.500/124 = 20,16, sehingga ambil 21 unit.',
      },
    ],
  },
  {
    id: 'systematic',
    summary:
      'Pilih satu awal acak, lanjutkan dengan langkah tetap, lalu periksa apakah urutan daftar memengaruhi hasil.',
    source: 'Pertemuan 4 · hlm. 2–21, Scheaffer §7.2–7.5 dan §7.7',
    sections: [
      {
        title: 'Awal acak dan interval tetap',
        body: 'Systematic sampling praktis untuk barisan botol, antrean kendaraan, atau daftar mahasiswa. Jika N habis dibagi n, undi satu posisi awal dari 1 sampai k secara seragam. Terus tambahkan k sampai memperoleh n unit.',
        formula: String.raw`k=N/n,\qquad s_r=\{r,r+k,\ldots,r+(n-1)k\}`,
        symbols: 'k adalah jarak antarunit dan r titik awal acak.',
        derivation:
          'Setiap unit masuk tepat satu dari k jalur yang sama panjang. Karena masing-masing awal berpeluang 1/k, peluang inklusi tiap unit n/N. Rata-rata semua jalur sama dengan rata-rata populasi.',
        example:
          'Untuk N = 1.000 dan n = 50, k = 20. Bila r = 7, unit terpilih adalah 7, 27, 47, dan seterusnya sampai 987.',
        pitfall:
          'Memulai selalu dari orang pertama menghilangkan pengacakan. Mengundi ulang pada setiap kelompok berisi k unit menghasilkan desain lain.',
      },
      {
        title: 'Pendugaan dan pengaruh urutan',
        body: 'Gunakan rata-rata satu jalur untuk menduga rata-rata populasi jika semua jalur sama panjang. Totalnya N kali rata-rata jalur. Untuk proporsi, masukkan indikator nol atau satu. Ketidakpastian bergantung pada seberapa berbeda rata-rata antarjalur.',
        formula: String.raw`\bar y_r=\frac1n\sum_{j=0}^{n-1}y_{r+jk},\qquad V(\bar y_r)=\frac1k\sum_{r=1}^{k}(\bar y_r-\mu)^2`,
        derivation:
          'Karena awal acak seragam, tiap rata-rata jalur memiliki bobot 1/k dalam distribusi sampling. Varians tepat di atas membutuhkan informasi semua jalur.',
        example:
          'Urutan nilai 1, 9, 1, 9, 1, 9 dengan k = 2 menghasilkan rata-rata jalur 1 atau 9. Rata-rata populasi 5, sehingga varians desain = (16 + 16)/2 = 16. Dalam tiap jalur, varians justru nol.',
        pitfall:
          'Periksa pola berulang yang sejalan dengan k, seperti hari kerja setiap tujuh hari. Sebaran sistematik pada daftar dengan tren mulus justru dapat membantu karena sampel menjangkau semua bagian daftar.',
      },
      {
        title: 'Pendekatan varians untuk daftar acak',
        body: 'Jika urutan dapat diperlakukan acak, pertemuan 4 menggunakan pendekatan SRS. Pakai pula perencanaan ukuran sampel SRS untuk target galat yang sama. Bila dugaan urutan acak lemah, pertimbangkan beberapa titik awal.',
        formula: String.raw`\begin{aligned}\widehat V(\bar y_{sy})&\approx(1-n/N)s^2/n\\\widehat V(\hat p_{sy})&\approx(1-n/N)\hat p_{sy}(1-\hat p_{sy})/(n-1)\end{aligned}`,
        symbols: String.raw`$s^2$ adalah varians nilai di jalur yang diamati. Untuk total, kalikan varians rata-rata dengan $N^2$.`,
        example:
          'Untuk 20 dari 100 botol dalam urutan acak dengan rata-rata 10 gram gula dan s² = 4, varians dugaan rata-rata ≈ 0,16. Batas 2 SE = 0,8 gram. Estimasi total 1.000 ± 80 gram.',
        pitfall:
          'Satu awal acak tidak menyediakan data tentang perbedaan antarjalur. Tuliskan asumsi urutan acak ketika memakai rumus pendekatan.',
      },
      {
        title: 'Saat panjang jalur berbeda',
        body: 'Jika pemilihan berjalan sampai ujung daftar dan N tidak habis dibagi k, jumlah anggota tiap jalur bisa berbeda. Awal seragam memberi bobot sama ke setiap jalur, padahal rata-rata populasi memberi bobot menurut panjang jalur.',
        formula: String.raw`E(\bar y_r)=\frac1k\sum_r\bar y_r,\qquad \mu=\sum_r\frac{n_r}{N}\bar y_r,\qquad \hat\mu_{\rm HT}=\frac{k}{N}\sum_{i\in s_r}y_i`,
        symbols:
          'nᵣ adalah banyak anggota jalur r. Bentuk terakhir menggunakan bobot kebalikan peluang inklusi.',
        derivation:
          'Setiap unit muncul di satu jalur dengan peluang 1/k. Ekspektasi total satu jalur sama dengan total populasi dibagi k. Mengalikan dengan k/N memberi estimator tak bias untuk rata-rata.',
        example:
          'Pada daftar (0, 10, 0, 10, 0) dengan k = 2, jalur ganjil dan genap punya rata-rata 0 dan 10. Ekspektasi rata-rata jalur adalah 5, tetapi rata-rata populasi 4. Estimator berbobot memberi 0 atau 8, sehingga ekspektasinya tepat 4.',
        pitfall:
          'Jangan langsung membulatkan N/n lalu berasumsi ukuran sampel tetap. Nyatakan aturan akhir jalur dan peluang pemilihannya.',
      },
    ],
  },
  {
    id: 'repeat',
    summary:
      'Gunakan beberapa awal acak agar perbedaan antarjalur bisa diamati dan dipakai untuk mengukur ketidakpastian.',
    source: 'Pertemuan 5 · hlm. 2–15, Scheaffer §7.6',
    sections: [
      {
        title: 'Bagi total sampel menjadi beberapa jalur',
        body: 'Pada repeated systematic sampling, undi beberapa awal berbeda tanpa pengembalian dari rentang yang lebih lebar. Setiap awal menghasilkan satu jalur. Atur agar panjang jalur sama dan total unit sesuai target.',
        formula: String.raw`m=n/n_s,\qquad k'=N/m=n_s(N/n)`,
        symbols: String.raw`$n_s$ adalah jumlah jalur terpilih, m jumlah unit per jalur, dan $k'$ interval baru sekaligus jumlah jalur yang mungkin. Di sini m dan $k'$ bilangan bulat.`,
        example:
          'Dari 960 unit, target n = 60 dengan 10 jalur. Setiap jalur berisi 6 unit dan k′ = 160. Undi 10 angka berbeda dari 1 sampai 160. Awal 6 menghasilkan 6, 166, 326, 486, 646, 806.',
        pitfall:
          'Jika 10 jalur masing-masing tetap memakai interval 16, totalnya menjadi 600 unit. Naikkan interval menjadi 160 untuk menjaga total 60.',
      },
      {
        title: 'Gunakan variasi antarjalur',
        body: 'Hitung satu rata-rata untuk setiap jalur. Perlakukan rata-rata itu sebagai data SRS dari seluruh jalur yang mungkin. Untuk mengestimasi total, kalikan rata-rata gabungan dengan N.',
        formula: String.raw`\begin{aligned}\hat\mu&=\frac1{n_s}\sum_{j=1}^{n_s}\bar y_j\\ \widehat V(\hat\mu)&=\left(1-\frac nN\right)\frac{\sum_j(\bar y_j-\hat\mu)^2}{n_s(n_s-1)}\end{aligned}`,
        derivation: String.raw`Fraksi jalur yang terpilih $n_s/k'$ sama dengan fraksi unit $n/N$. Terapkan rumus varians SRS pada $n_s$ rata-rata jalur. Untuk total, $\widehat V(\hat\tau)=N^2\widehat V(\hat\mu)$.`,
        example:
          'Dari N = 120, ambil n = 30 lewat 3 jalur. Rata-rata jalur 4, 5, dan 6 memberi rata-rata 5. Jumlah kuadrat simpangan 2. Varians = 0,75 × 2/6 = 0,25. Batas 2 SE = 1. Estimasi total 600 ± 120.',
        pitfall:
          'Penyebut memakai jumlah jalur, bukan jumlah seluruh unit. Satu jalur saja tidak cukup untuk mengestimasi varians antarjalur.',
      },
      {
        title: 'Proporsi dari beberapa jalur',
        body: 'Ubah tiap unit menjadi indikator dan hitung proporsi per jalur. Bila panjang jalur sama, rata-rata proporsi itu sama dengan proporsi seluruh unit terpilih. Varians desain dapat dihitung langsung dari variasi proporsi antarjalur.',
        formula: String.raw`\hat p=\frac1{n_s}\sum_j p_j,\qquad \widehat V(\hat p)=\left(1-\frac nN\right)\frac{\sum_j(p_j-\hat p)^2}{n_s(n_s-1)}`,
        symbols: 'pⱼ adalah jumlah keberhasilan dibagi banyak unit pada jalur j.',
        example:
          'Untuk N = 120 dan n = 30, tiga jalur berisi 10 unit masing-masing mencatat 2, 5, dan 8 keberhasilan. Proporsi gabungan 0,5. Jumlah kuadrat simpangan 0,18 menghasilkan varians 0,0225 dan batas 2 SE sebesar 0,30.',
        pitfall: String.raw`Slide 11–13 memakai bentuk sederhana $(1-n/N)\hat p(1-\hat p)/(n_s-1)$. Bentuk itu sama dengan rumus antarjalur jika setiap $p_j$ bernilai 0 atau 1. Untuk proporsi pecahan, bedakan pendekatan slide dari varians berbasis jalur dan sebutkan rumus yang dipakai.`,
      },
    ],
  },
  {
    id: 'strata',
    summary:
      'Ambil sampel di setiap golongan, pilih alokasi sesuai tujuan, lalu gabungkan hasil dengan bobot populasi.',
    source: 'Pertemuan 6 · hlm. 2–28, Scheaffer §5.2–5.7',
    sections: [
      {
        title: 'Kapan stratifikasi membantu?',
        body: 'Jika karakteristik populasi berbeda menurut golongan yang sudah diketahui, bagi populasi menjadi strata yang saling lepas dan mencakup semua unit. Di setiap strata, undi unit dengan SRS tanpa pengembalian secara independen. Upayakan unit dalam satu strata mirip terkait variabel yang diukur.\nStratifikasi memastikan setiap kelompok terwakili dan memungkinkan laporan per kelompok. Ketelitian bisa meningkat jika variasi dalam strata kecil.',
        formula: String.raw`N=\sum_{h=1}^L N_h,\qquad W_h=N_h/N,\qquad \sum_h W_h=1`,
        symbols: 'L banyak strata, Nₕ ukuran populasi strata h, dan Wₕ bobotnya.',
        example:
          'Ada 60 mahasiswa reguler dan 40 mahasiswa internasional. Jika keduanya harus terwakili, undi terpisah dari dua daftar. Berapa pun alokasi sampelnya, bobot untuk rata-rata seluruh mahasiswa tetap 0,6 dan 0,4.',
        pitfall:
          'Pada stratifikasi, semua strata ikut disampel. Pada cluster sampling, hanya sebagian kelompok dipilih.',
      },
      {
        title: 'Rata-rata dan total tertimbang',
        body: 'Hitung rata-rata sampel setiap strata. Kalikan dengan jumlah anggota populasi strata untuk menduga total strata. Jumlahkan semua total, lalu bagi dengan N untuk menduga rata-rata keseluruhan.',
        formula: String.raw`\begin{aligned}\bar y_{st}&=\sum_h W_h\bar y_h,\quad \hat\tau=N\bar y_{st}\\\widehat V(\bar y_{st})&=\sum_h W_h^2\left(1-\frac{n_h}{N_h}\right)\frac{s_h^2}{n_h}\end{aligned}`,
        symbols: 'nₕ dan sₕ² adalah banyak unit sampel dan varians sampel dalam strata h.',
        derivation: String.raw`Setiap $\bar y_h$ tak bias untuk $\mu_h$, maka ekspektasi gabungannya $\sum_h W_h\mu_h=\mu$. Pengundian antarstrata independen, jadi semua kovarians antarrata-rata nol. Masing-masing varians dikalikan kuadrat bobot. Varians total adalah $N^2\widehat V(\bar y_{st})$.`,
        example:
          'Untuk N₁ = 60 dan N₂ = 40, ambil 6 dan 4 mahasiswa. Rata-rata biaya dalam ribu rupiah adalah 20 dan 30, variansnya 25 dan 100. Rata-rata gabungan 0,6 × 20 + 0,4 × 30 = 24. Variansnya 0,36 × 0,9 × 25/6 + 0,16 × 0,9 × 100/4 = 4,95. Batas 2 SE ≈ 4,45 ribu rupiah.',
        pitfall:
          'Bobot dalam varians harus dikuadratkan. Untuk estimasi rata-rata, jangan memakai bobot nₕ/n kecuali alokasinya proporsional.',
      },
      {
        title: 'Proporsi dan jumlah keberhasilan',
        body: 'Untuk data kategori, tetapkan kejadian yang disebut berhasil. Hitung proporsi pada setiap strata, lalu gabungkan memakai bobot populasi. Kalikan dengan N jika yang diminta adalah jumlah orang.',
        formula: String.raw`\begin{aligned}\hat p_{st}&=\sum_h W_h\hat p_h,\quad\hat p_h=a_h/n_h\\\widehat V(\hat p_{st})&=\sum_h W_h^2\left(1-\frac{n_h}{N_h}\right)\frac{\hat p_h(1-\hat p_h)}{n_h-1}\end{aligned}`,
        derivation: String.raw`Masukkan varians sampel indikator $s_h^2=n_h\hat p_h(1-\hat p_h)/(n_h-1)$ ke dalam varians rata-rata berstrata.`,
        example:
          'Dua strata berbobot 0,6 dan 0,4 masing-masing diwakili 10 responden. Jika 8 dan 3 orang setuju, estimasi proporsi = 0,6 × 0,8 + 0,4 × 0,3 = 0,60. Perbandingan mentah 11/20 memberi 0,55 karena alokasi tidak proporsional.',
        pitfall:
          'Satu unit sampel pada strata yang belum disensus tidak cukup untuk menduga varians dalam strata itu. Sediakan sedikitnya dua bila varians akan dihitung dari sampel.',
      },
      {
        title: 'Alokasi sama, proporsional, Neyman, atau optimum',
        body: 'Untuk sampel sama besar gunakan n/L per strata bila memungkinkan. Untuk fraksi sampling yang sama gunakan alokasi proporsional. Bila n tetap, biaya seragam, dan simpangan baku diketahui dari studi awal, Neyman meminimalkan varians. Jika anggaran tetap dan biaya berbeda, gunakan alokasi optimum berbasis biaya.',
        formula: String.raw`\begin{aligned}n_h&=n\frac{a_h}{\sum_j a_j}\\a_h&=\begin{cases}N_h&\text{proporsional}\\N_hS_h&\text{Neyman}\\N_hS_h/\sqrt{c_h}&\text{optimum biaya}\end{cases}\end{aligned}`,
        symbols: String.raw`$S_h$ adalah simpangan baku dan $c_h$ biaya per observasi. Untuk anggaran variabel C, tentukan skala dengan $n_h=C a_h/\sum_j c_j a_j$ sebelum pembulatan.`,
        derivation: String.raw`Bagian varians yang bergantung pada alokasi sebanding dengan $\sum_h N_h^2 S_h^2/n_h$. Tambahkan kendala biaya $\lambda(\sum_h c_h n_h-C)$. Turunan terhadap $n_h$ menghasilkan $N_h^2S_h^2/n_h^2=\lambda c_h$. Ambil akar positif dan normalkan.`,
        example:
          'Misal N₁ = 60, N₂ = 40, S₁ = 5, S₂ = 10, dan n = 14. Proporsional menghasilkan 8,4 dan 5,6 atau 8 dan 6. Bobot Neyman 300 dan 400 menghasilkan 6 dan 8. Strata kedua mendapat lebih banyak sampel karena lebih bervariasi.',
        pitfall:
          'Jika soal memberi varians, ambil akar dahulu untuk Neyman. Sesudah pembulatan cek jumlah, kapasitas strata, dan anggaran. Bila suatu strata terlampaui, sensus strata itu dan alokasikan ulang sisanya.',
      },
      {
        title: 'Ukuran sampel pada alokasi tetap',
        body: 'Jika proporsi alokasi sudah ditentukan, cari total n yang membuat varians cukup kecil. Gunakan keragaman awal tiap strata dan bedakan galat untuk rata-rata dari galat untuk total.',
        formula: String.raw`n=\left\lceil\frac{\sum_h N_h^2S_h^2/w_h}{N^2D+\sum_h N_h S_h^2}\right\rceil`,
        symbols: String.raw`$w_h=n_h/n$ adalah fraksi alokasi. Untuk rata-rata, $D=(B/z)^2$. Untuk total, $D=(B/(zN))^2$ karena SE total sama dengan N kali SE rata-rata.`,
        derivation: String.raw`Substitusi $n_h=nw_h$ memberi $N^2V(\bar y_{st})=\sum_h N_h^2S_h^2/(nw_h)-\sum_h N_hS_h^2$. Tetapkan varians rata-rata sebesar D dan selesaikan untuk n.`,
        example:
          'Dengan N₁ = 60, N₂ = 40, S₁ = 5, S₂ = 10, serta w₁ = 0,6 dan w₂ = 0,4, target B = 4 dan z = 2 memberi D = 4. Kebutuhan n = ⌈550.000/45.500⌉ = 13. Alokasi 8 dan 5 memberi batas sekitar 3,89.',
      },
    ],
  },
  {
    id: 'cluster',
    summary:
      'Undi sebagian kelompok lalu ukur seluruh anggotanya. Bedakan rata-rata per elemen, total kelompok, dan ukuran kelompok.',
    source: 'Pertemuan 7 · hlm. 2–30, Scheaffer §8.2–8.9',
    sections: [
      {
        title: 'Kelompok sebagai unit sampling',
        body: 'Saat daftar rumah tangga tidak tersedia tetapi daftar blok lengkap, undi blok secara acak sederhana tanpa pengembalian. Kunjungi semua rumah tangga di blok terpilih. Ini disebut one-stage cluster sampling. Biaya perjalanan bisa turun, tetapi anggota satu blok yang sangat mirip memberi sedikit informasi tambahan.',
        formula: String.raw`M=\sum_{i=1}^N m_i,\qquad y_i=\sum_{j=1}^{m_i}y_{ij},\qquad \tau=\sum_{i=1}^N y_i`,
        symbols:
          'N dan n menghitung kelompok populasi dan kelompok sampel. M adalah banyak seluruh elemen, mᵢ ukuran kelompok, dan yᵢ total kelompok.',
        example:
          'Jika 4 dari 24 kelas terpilih dan semua siswa di keempat kelas diukur, n = 4. Bila hanya 5 siswa diundi per kelas terpilih, desain menjadi dua tahap.',
        pitfall:
          'Jika soal memberikan rata-rata kelas, kalikan dulu dengan jumlah siswanya untuk mendapatkan total kelas. Jika yang diberikan sudah berupa total, langsung gunakan.',
      },
      {
        title: 'Rata-rata per elemen dengan estimator rasio',
        body: 'Gabungkan total dari kelompok terpilih, lalu bagi dengan jumlah elemen yang benar-benar diamati. Kelompok besar menyumbang lebih banyak elemen. Ukur penyimpangan tiap total kelompok dari total yang diperkirakan berdasarkan ukurannya.',
        formula: String.raw`\begin{aligned}\hat\mu_R&=\frac{\sum_i y_i}{\sum_i m_i},\quad e_i=y_i-\hat\mu_R m_i\\ \widehat V(\hat\mu_R)&\approx\frac{1-n/N}{n\bar M^2}\frac{\sum_i e_i^2}{n-1}\end{aligned}`,
        symbols: String.raw`Jumlah diambil atas n kelompok sampel. Gunakan $\bar M=M/N$ bila diketahui, atau pendekatan $\bar m=\sum_i m_i/n$ bila M tidak diketahui.`,
        derivation: String.raw`Selisih $\hat\mu_R-\mu$ sama dengan rata-rata residual populasi $y_i-\mu m_i$ pada sampel dibagi rata-rata ukuran kelompok sampel. Linearisasi mengganti penyebut itu dengan $\bar M$. Terapkan varians SRS pada residual dan ganti $\mu$ dengan estimasinya.`,
        example:
          'Dari N = 10 kelompok, dua terpilih berukuran 10 dan 20 dengan total skor 60 dan 180. Rata-rata = 240/30 = 8. Residualnya −20 dan 20. Untuk ukuran kelompok rata-rata 15, varians pendekatan = 0,8 × 800/(2 × 225) ≈ 1,422.',
        pitfall:
          'Merata-ratakan 6 dan 9 secara langsung memberi 7,5, yaitu rata-rata dua kelompok dengan bobot sama. Estimator rasio untuk rata-rata per elemen umumnya memiliki sedikit bias jika ukuran kelompok berbeda.',
      },
      {
        title: 'Total ketika M diketahui atau belum diketahui',
        body: 'Jika M diketahui, kalikan rata-rata rasio dengan M untuk menduga total. Jika M tidak diketahui tetapi jumlah kelompok N diketahui, gunakan ekspansi total kelompok. Pilihan kedua juga sah ketika M diketahui dan tak bias di bawah SRS kelompok.',
        formula: String.raw`\begin{aligned}\hat\tau_R&=M\hat\mu_R,\quad \widehat V(\hat\tau_R)=M^2\widehat V(\hat\mu_R)\\\hat\tau_E&=N\bar y_c,\quad\widehat V(\hat\tau_E)=N^2(1-n/N)s_y^2/n\end{aligned}`,
        symbols: String.raw`$\bar y_c=\sum_i y_i/n$ adalah rata-rata total kelompok dan $s_y^2=\sum_i(y_i-\bar y_c)^2/(n-1)$.`,
        derivation: String.raw`Peluang inklusi kelompok $n/N$ memberi $E(\sum_{i\in s}y_i)=(n/N)\tau$. Kalikan jumlah sampel dengan $N/n$ untuk memperoleh ekspansi tak bias.`,
        example:
          'Dua dari 10 kelompok punya total 60 dan 180. Maka rata-rata total kelompok 120 dan ekspansi total 1.200. Bila M = 160 dan rata-rata rasio 8, penduga rasio memberi 1.280. Kedua hasil memakai informasi berbeda.',
        pitfall:
          'Memakai N kali rata-rata per elemen mencampur dua satuan. Kalikan N dengan rata-rata total kelompok, atau M dengan rata-rata per elemen.',
      },
      {
        title: 'Proporsi dalam populasi berkelompok',
        body: 'Ubah respons menjadi indikator. Total kelompok sekarang adalah banyak anggota yang memenuhi syarat. Gunakan residual hitungan untuk menghitung ketidakpastian.',
        formula: String.raw`\hat p=\frac{\sum_i a_i}{\sum_i m_i},\qquad\widehat V(\hat p)\approx\frac{1-n/N}{n\bar M^2}\frac{\sum_i(a_i-\hat p m_i)^2}{n-1}`,
        symbols: 'aᵢ adalah banyak anggota dengan karakteristik yang ditanya di kelompok i.',
        example:
          'Dua dari 10 kelompok terpilih berisi 10 dan 20 orang. Sebanyak 4 dan 14 orang setuju. Proporsi = 18/30 = 0,6. Residual −2 dan 2, sehingga dengan ukuran rata-rata 15 diperoleh varians 0,8 × 8/450 ≈ 0,01422. Batas 2 SE sekitar 0,239.',
        pitfall:
          'Penyebut hitungan harus sesuai target. Jika yang dicari proporsi siswa perempuan, gunakan jumlah siswa perempuan dan jumlah seluruh siswa. Jumlah skor tidak dapat menggantikan hitungan orang.',
      },
      {
        title: 'Berapa kelompok yang perlu diundi?',
        body: 'Ambil informasi dari studi awal. Untuk rata-rata rasio dan proporsi, gunakan varians residual kelompok. Untuk total ekspansi, gunakan varians total kelompok.',
        formula: String.raw`n=\left\lceil\frac{NS_c^2}{ND+S_c^2}\right\rceil,\qquad D=\begin{cases}\bar M^2(B/z)^2 & \text{rata-rata atau proporsi}\\ (B/(zN))^2 & \text{total ekspansi}\end{cases}`,
        symbols: String.raw`$S_c^2$ adalah varians yang dipilih sesuai target. Untuk total rasio, gunakan bentuk rata-rata dengan batas $B/M$.`,
        derivation: String.raw`Susun kebutuhan varians pada skala total per kelompok menjadi $(1-n/N)S_c^2/n\le D$, lalu pindahkan suku yang mengandung n ke satu sisi.`,
        example:
          'Jika N = 100, ukuran kelompok rata-rata 10, varians residual 400, B = 1 dan z = 2, maka D = 25. Diperoleh n ≥ 40.000/2.900 ≈ 13,79, sehingga ambil 14 kelompok.',
      },
      {
        title: 'PPS dengan pengembalian',
        body: 'Probability proportional to size memberi kelompok besar peluang lebih tinggi pada setiap undian. Desain ini menarik bila ukuran yang diketahui berkaitan erat dengan total yang dicari. Untuk undian independen dengan pengembalian, gunakan estimator Hansen–Hurwitz.',
        formula: String.raw`\begin{aligned}p_i&=m_i/M,\quad u_j=y_{i_j}/p_{i_j}\\ \hat\tau_{HH}&=\frac1n\sum_{j=1}^n u_j,\quad \widehat V(\hat\tau_{HH})=\frac{\sum_j(u_j-\hat\tau_{HH})^2}{n(n-1)}\end{aligned}`,
        symbols: String.raw`$i_j$ adalah kelompok pada undian ke-j. $p_i$ adalah peluang satu kali undian. Kelompok yang sama bisa muncul lagi.`,
        derivation: String.raw`Untuk satu undian, $E(u_j)=\sum_i p_i(y_i/p_i)=\tau$. Rata-rata n undian juga tak bias. Karena pengembalian, tidak ada koreksi populasi terbatas.`,
        example:
          'Kelompok A dan B berukuran 10 dan 30 dengan total 60 dan 240. Peluangnya 0,25 dan 0,75. Jika dua undian menghasilkan A dan B, estimasi total = (60/0,25 + 240/0,75)/2 = 280. Bagi 40 untuk menduga rata-rata per elemen sebesar 7.',
        pitfall:
          'Peluang satu undian berbeda dari peluang masuk sampel setidaknya sekali. Untuk PPS tanpa pengembalian, gunakan peluang inklusi sesuai rancangan aktual.',
      },
    ],
  },
]
