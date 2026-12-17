const math = String.raw

export const priority = [
  {
    id: 'ratio',
    summary:
      'Kapan data lama bisa memperbaiki dugaan baru? Bandingkan rasio, regresi, dan selisih pada pasangan data yang sama.',
    source: 'Scheaffer dkk., Elementary Survey Sampling, Bab 6, hlm. 168–215.',
    sections: [
      {
        title: 'Memilih estimator dari pola data',
        body: math`Misalnya kamu mengetahui jam belajar seluruh mahasiswa tahun lalu ($x$), tetapi hanya sempat mengukur sebagian mahasiswa tahun ini ($y$). Cocokkan kedua pengukuran pada orang yang sama. Gambar diagram pencar dengan $x$ di sumbu horizontal.
Jika $y$ naik sebanding dengan $x$ dan garisnya hampir melalui titik asal, pertimbangkan rasio. Jika ada nilai awal yang jelas, regresi memberi ruang untuk intersep. Jika perubahannya hampir tetap dalam satuan yang sama, pakai selisih. Jika tidak ada hubungan yang berguna, rata-rata sampel bisa lebih tepat.`,
        formula: math`\hat\mu(c)=\bar y+c(\mu_x-\bar x)`,
        symbols: math`$\mu_x$ ialah rata-rata populasi variabel bantu. $\bar x$ dan $\bar y$ ialah rata-rata sampel. Koefisien koreksi $c$ bernilai 0 untuk rata-rata biasa, $r$ untuk rasio, $b$ untuk regresi, dan 1 untuk selisih.`,
        derivation: math`Jika $c$ ditentukan sebelum pengambilan sampel acak sederhana, $E(\bar x)=\mu_x$ membuat nilai harapan koreksi sama dengan nol. Jika $c$ dihitung dari sampel, bias dapat muncul karena $c$ dan $\bar x$ bisa berkaitan.`,
        example: math`Gunakan contoh yang sama pada bagian berikut. Dari $N=100$ mahasiswa, ambil empat secara acak tanpa pengembalian. Jam tahun lalu $x=(1,2,3,4)$ dan tahun ini $y=(3,5,5,7)$. Maka $\bar x=2{,}5$ dan $\bar y=5$. Catatan lengkap menunjukkan $\mu_x=3$. Sampel ini memuat mahasiswa dengan jam belajar tahun lalu yang relatif rendah.`,
        pitfall:
          'Metode penarikan sampel menentukan siapa yang diukur. Estimator menentukan cara mengolah hasil pengukuran. Keduanya perlu disebutkan secara terpisah.',
      },
      {
        title: 'Rasio, rata-rata, atau total?',
        body: math`Perhatikan satuan jawaban. Jika ditanya berapa jam tahun ini untuk setiap satu jam tahun lalu, cari rasio. Untuk rata-rata per mahasiswa, kalikan rasio dengan $\mu_x$. Untuk total jam, kalikan dengan total jam tahun lalu $\tau_x$.`,
        formula: math`\begin{aligned}
R &= \frac{\mu_y}{\mu_x}=\frac{\tau_y}{\tau_x}, \qquad r=\frac{\sum y_i}{\sum x_i}=\frac{\bar y}{\bar x}\\
\hat\mu_R &= r\mu_x,\qquad \hat\tau_R=r\tau_x
\end{aligned}`,
        symbols: math`$R$ adalah rasio populasi, $r$ penduganya. $\tau_x=N\mu_x$. Untuk menduga $R$ saja, data pasangan sampel cukup selama $\bar x\ne0$.`,
        derivation: math`Jika hubungan tepat $y_i=kx_i$, menjumlahkannya memberi $\sum y_i=k\sum x_i$. Rasio sampel selalu menghasilkan $k$ ketika penyebutnya tidak nol. Semakin dekat pola ke hubungan ini, semakin kecil galatnya.`,
        example: math`Jumlah $y$ adalah 20 dan jumlah $x$ adalah 10. Maka $r=20/10=2$. Estimasi rata-rata $2(3)=6$ jam per mahasiswa. Estimasi total $2(300)=600$ jam. Nilai 2 berarti jumlah jam diperkirakan dua kali lipat, yakni naik 100%.`,
        pitfall: math`$\sum y_i/\sum x_i$ umumnya berbeda dari rata-rata $y_i/x_i$. Rasio total memberi bobot lebih besar pada unit dengan $x_i$ yang lebih besar jika semua $x_i$ positif.`,
      },
      {
        title: 'Varians rasio dan batas kesalahan',
        body: math`Pada simple random sampling tanpa pengembalian, ukur jarak vertikal dari tiap titik ke garis $y=rx$. Jarak bertanda ini disebut residual. Kuadrat residual menentukan ketelitian pendugaan.`,
        formula: math`\begin{aligned}
e_i&=y_i-rx_i,\qquad s_r^2=\frac{\sum e_i^2}{n-1}\\
A&=\left(1-\frac nN\right)\frac{s_r^2}{n}\\
\widehat V(r)&\approx\frac{A}{\mu_x^2},\quad
\widehat V(\hat\mu_R)\approx A\\
\widehat V(\hat\tau_R)&\approx N^2 A,\quad B\approx2\sqrt{\widehat V}
\end{aligned}`,
        symbols: math`$n$ ukuran sampel, $N$ ukuran populasi. Faktor $1-n/N$ mengoreksi pengambilan tanpa pengembalian. Jika $\mu_x$ tidak tersedia, gunakan $\bar x$ untuk menduga varians $r$. Jika hanya $\tau_x$ diketahui, gunakan $\tau_x^2\widehat V(r)$ untuk total. Abaikan koreksi populasi hanya bila fraksi sampel kecil.`,
        derivation: math`Dari $r-R=(\bar y-R\bar x)/\bar x$, ganti penyebut dengan $\mu_x$ untuk pendekatan orde pertama. Pembilang ialah rata-rata dari $y_i-Rx_i$. Terapkan varians rata-rata acak sederhana lalu gantikan $R$ dengan $r$. Pendekatan lebih meyakinkan jika $SE(\bar x)/|\bar x|$ kecil, misalnya di bawah 0,10.`,
        example: math`Residual contoh jam belajar adalah $(1,1,-1,-1)$, sehingga $s_r^2=4/3$. Diperoleh $A=0{,}96(4/3)/4=0{,}32$. Batas galat rata-rata $2\sqrt{0{,}32}=1{,}131$ jam. Batas untuk rasio $1{,}131/3=0{,}377$, sedangkan untuk total sekitar 113,1 jam. Empat observasi ini hanya untuk belajar berhitung.`,
        pitfall: math`$2SE$ adalah pendekatan buku. Jika soal meminta selang 95% dengan pendekatan normal, gunakan $\hat\theta\pm1{,}96SE$. Sampel kecil atau penyebut tidak stabil dapat membuat pendekatan buruk.`,
      },
      {
        title: 'Menentukan ukuran sampel',
        body: 'Mulai dari besarnya kesalahan yang bisa diterima. Gunakan data studi pendahuluan untuk memperkirakan varians residual terhadap garis rasio. Tentukan dahulu apakah targetnya rasio, rata-rata, atau total.',
        formula: math`\begin{aligned}
n&=\left\lceil\frac{NS_e^2}{ND+S_e^2}\right\rceil\\
D_R&=\frac{B^2\mu_x^2}{4},\qquad D_\mu=\frac{B^2}{4}\\
D_\tau&=\frac{B^2}{4N^2}
\end{aligned}`,
        symbols: math`$B$ adalah setengah lebar selang yang ditargetkan. $S_e^2$ dapat ditaksir dengan $s_r^2$ dari sampel awal. Gunakan satu nilai $D$ sesuai target. Untuk pengali $z$ lain, ganti 4 dengan $z^2$.`,
        derivation: math`Persamaan $B=2SE$ memberi $(1/n-1/N)S_e^2=D$. Pindahkan suku $1/N$ ke kanan, lalu ambil kebalikan. Karena batas galat harus dipenuhi, bulatkan $n$ ke atas.`,
        example: math`Untuk target rata-rata dengan $B=0{,}4$ jam, $N=100$ dan $S_e^2\approx4/3$, diperoleh $D=0{,}04$. Maka $n=100(4/3)/(4+4/3)=25$ mahasiswa. Ini ukuran sampel total yang direncanakan.`,
        pitfall:
          'Varians data y saja tidak mengukur sisa variasi setelah memakai variabel bantu. Periksa pula apakah satu pencilan membuat varians studi awal membengkak.',
      },
      {
        title: 'Rasio terpisah dan gabungan pada strata',
        body: math`Pada pengambilan acak independen di tiap strata, periksa apakah tiap strata punya hubungan $x$ dan $y$ yang berbeda. Pilih separate ratio jika rata-rata bantu tiap strata diketahui dan sampel tiap strata memadai. Pilih combined ratio ketika satu rasio masuk akal untuk semua strata atau hanya $\mu_x$ global yang tersedia.`,
        formula: math`\begin{aligned}
W_h&=N_h/N,\qquad r_h=\bar y_h/\bar x_h\\
\hat\mu_{SR}&=\sum_h W_h\mu_{xh}r_h\\
r_C&=\frac{\sum_h W_h\bar y_h}{\sum_h W_h\bar x_h},\quad
\hat\mu_{CR}=\mu_x r_C\\
\widehat V(\hat\mu)&\approx\sum_h W_h^2\left(1-\frac{n_h}{N_h}\right)\frac{s_{eh}^2}{n_h}
\end{aligned}`,
        symbols: math`$N_h$ dan $n_h$ ialah ukuran populasi dan sampel strata $h$. Bentuk residual $e_{hi}=y_{hi}-c_hx_{hi}$ dengan $c_h=r_h$ untuk terpisah atau $c_h=r_C$ untuk gabungan. Gunakan varians sampel residual dalam tiap strata, $s_{eh}^2=\sum_i(e_{hi}-\bar e_h)^2/(n_h-1)$. Untuk $r_C$, bagi varians rata-rata gabungan dengan $\mu_x^2$.`,
        derivation: math`Penduga terpisah mengoreksi setiap strata sebelum menimbang. Pada penduga gabungan, timbang rata-rata setiap variabel dahulu lalu bagi. Varians penjumlahan independen memakai kuadrat bobot. Residual terpisah memiliki rata-rata nol. Untuk gabungan, rumus pendekatan buku memakai $\sum_i e_{hi}^2/(n_h-1)$ dan mendekati versi terpusat bila rata-rata residual tiap strata dekat nol.`,
        example: math`Dua strata berbobot 0,4 dan 0,6 memiliki $(\bar x_h,\bar y_h)$ sebesar $(2,4)$ dan $(4,6)$, dengan $\mu_{xh}=3$ dan 5. Terpisah menghasilkan $0{,}4(3)(2)+0{,}6(5)(1{,}5)=6{,}9$. Gabungan memberi $r_C=5{,}2/3{,}2=1{,}625$, lalu $\hat\mu_{CR}=4{,}2(1{,}625)=6{,}825$.`,
        pitfall: math`Rata-rata rasio strata $\sum W_hr_h$ menjawab pertanyaan berbeda dari rasio dua total. Untuk rasio total dari penduga terpisah, bagi $\hat\mu_{SR}$ dengan $\mu_x$.`,
      },
      {
        title: 'Regresi dengan intersep bebas',
        body: math`Jika grafik menunjukkan garis lurus yang memotong sumbu vertikal jauh dari nol, gunakan regression estimation. Garis terbaik melewati $(\bar x,\bar y)$. Geser sepanjang garis hingga mencapai $x=\mu_x$ untuk membaca taksiran rata-rata $y$.`,
        formula: math`\begin{aligned}
b&=\frac{\sum(x_i-\bar x)(y_i-\bar y)}{\sum(x_i-\bar x)^2},\quad a=\bar y-b\bar x\\
\hat\mu_L&=\bar y+b(\mu_x-\bar x)\\
\widehat V(\hat\mu_L)&\approx\frac{1-n/N}{n}\frac{\sum(y_i-a-bx_i)^2}{n-2}
\end{aligned}`,
        symbols: math`$b$ adalah kemiringan, $a$ intersep. Diperlukan variasi pada $x$ dan $n>2$ untuk menaksir varians. Total diduga dengan $N\hat\mu_L$, variansnya dikalikan $N^2$.`,
        derivation: math`Minimalkan $\sum(y_i-a-bx_i)^2$. Turunan terhadap $a$ dan $b$ memberi $\sum e_i=0$ serta $\sum x_i e_i=0$. Persamaan pertama memberi $a=\bar y-b\bar x$. Substitusikan ke persamaan kedua untuk memperoleh $b$. Dua parameter ditaksir sehingga derajat bebas residual ialah $n-2$.`,
        example: math`Untuk data jam belajar, pembilang $b$ adalah 6 dan penyebutnya 5. Maka $b=1{,}2$, $a=2$, dan $\hat\mu_L=5+1{,}2(3-2{,}5)=5{,}6$ jam. Jumlah kuadrat residual $0{,}8$ menghasilkan $\widehat V=0{,}96(0{,}8)/(4\cdot2)=0{,}096$.`,
        pitfall: math`Periksa pola residual dan titik ekstrem. Jika $\mu_x$ jauh di luar rentang $x$ sampel, hasil sangat bergantung pada asumsi kelinieran.`,
      },
      {
        title: 'Selisih dengan kemiringan satu',
        body: 'Pada audit, nilai buku sering mendekati nilai aktual dengan koreksi tetap. Hitung selisih setiap pasangan, lalu tambahkan rata-ratanya pada nilai buku rata-rata populasi. Kedua ukuran harus sebanding.',
        formula: math`\begin{aligned}
d_i&=y_i-x_i,\quad \hat\mu_D=\mu_x+\bar d\\
\hat\tau_D&=\tau_x+N\bar d\\
\widehat V(\hat\mu_D)&=\left(1-\frac nN\right)\frac{\sum(d_i-\bar d)^2}{n(n-1)}
\end{aligned}`,
        symbols: math`$d_i$ selisih yang diamati pada unit yang sama. $\bar d$ merangkum perubahan rata-rata dari $x$ ke $y$.`,
        derivation: math`Dalam SRS, $E(\bar d)=\mu_y-\mu_x$. Menambah konstanta $\mu_x$ membuat penduga tak bias dan tidak mengubah varians $\bar d$. Ini sama dengan menetapkan $c=1$ sejak awal.`,
        example: math`Data jam belajar memberi $d=(2,3,2,3)$, $\bar d=2{,}5$ dan $s_d^2=1/3$. Maka $\hat\mu_D=3+2{,}5=5{,}5$ jam dengan varians $0{,}96(1/3)/4=0{,}08$. Totalnya 550 jam.`,
        pitfall: math`Jika memilih $d_i=x_i-y_i$, kurangkan $\bar d$ dari $\mu_x$. Pastikan tanda koreksi konsisten.`,
      },
      {
        title: 'Efisiensi relatif dan bias',
        body: 'Bandingkan penduga yang menargetkan parameter sama dengan rancangan dan ukuran sampel sama. Jika bias keduanya kecil, varians yang lebih rendah menunjukkan presisi yang lebih tinggi. Jika bias berarti, ikut perhitungkan kuadrat bias.',
        formula: math`\begin{aligned}
RE(A/B)&=\frac{V(B)}{V(A)}\\
\mathrm{MSE}(A)&=V(A)+\mathrm{Bias}(A)^2\\
S_{y-cx}^2&=S_y^2+c^2S_x^2-2cS_{xy}
\end{aligned}`,
        symbols: math`$RE(A/B)>1$ berarti A lebih presisi. $S_{xy}$ adalah kovarians populasi. MSE di sini mengukur risiko penduga, berbeda dari kuadrat tengah residual pada regresi.`,
        derivation: math`Turunkan varians residual terhadap $c$. Minimum tercapai saat $c=S_{xy}/S_x^2$. Untuk $c>0$, koreksi lebih efisien dari rata-rata biasa jika $\rho>cS_x/(2S_y)$. Gunakan $c=1$ untuk selisih atau $c=R$ untuk pendekatan rasio. Pada rasio, pendekatan Taylor orde dua memberi $E(r)-R\approx(1-n/N)(R S_x^2-S_{xy})/(n\mu_x^2)$. Bias mengecil saat $n$ membesar dan penyebut stabil. Estimasi kemiringan regresi dari sampel juga bisa menimbulkan bias.`,
        example: math`Pada data tadi, $s_y^2=8/3$ memberi $\widehat V(\bar y)=0{,}64$. Varians taksiran untuk rasio, regresi, dan selisih masing-masing 0,32, 0,096, dan 0,08. Jadi $\widehat{RE}(D/\bar y)=0{,}64/0{,}08=8$. Selisih tampak paling presisi di contoh ini, tetapi sampelnya kecil.`,
        pitfall:
          'Korelasi tinggi belum menjamin garis melalui titik asal atau memiliki kemiringan satu. Cocokkan pilihan dengan grafik, informasi bantu yang tersedia, dan mekanisme datanya.',
      },
    ],
  },
  {
    id: 'population',
    summary:
      'Gunakan proporsi individu bertanda untuk menduga banyaknya anggota populasi. Pelajari bagaimana aturan berhenti mengubah variansnya.',
    source:
      'Slide Estimasi Ukuran Populasi dan Scheaffer dkk., Elementary Survey Sampling, Bab 10, hlm. 312–327.',
    sections: [
      {
        title: 'Tangkap, tandai, lepas, tangkap kembali',
        body: 'Bayangkan kolam dengan jumlah ikan yang belum diketahui. Tangkap sebagian secara acak, beri tanda, lalu lepaskan. Tunggu sampai ikan bercampur. Jika tanda jarang terlihat dalam tangkapan kedua, kelompok yang ditandai kemungkinan hanya sebagian kecil dari seluruh ikan.',
        formula: math`p=\frac tN,\qquad \hat p=\frac sn,\qquad \hat N=\frac t{\hat p}=\frac{tn}{s}`,
        symbols: math`$N$ ukuran populasi yang dicari, $t$ jumlah individu yang ditandai, $n$ jumlah yang diperiksa pada tahap kedua, $s$ jumlah bertanda yang ditemukan kembali.`,
        derivation: math`Karena tanda dapat dilihat dan peluang tertangkap sama, peluang melihat tanda pada satu penarikan adalah $t/N$. Samakan peluang ini dengan frekuensi relatif $s/n$, lalu selesaikan untuk $N$.`,
        example: math`Ada 100 ikan bertanda. Dari 120 ikan yang ditangkap kemudian, 27 bertanda. Proporsi bertanda $27/120=0{,}225$. Taksiran total $100/0{,}225\approx444$ ikan, termasuk ikan yang ditandai.`,
        pitfall:
          'Populasi harus tertutup, tanda tidak hilang, dan penandaan tidak mengubah peluang tertangkap. Jika tanda memudar, jumlah yang terdeteksi terlalu rendah dan dugaan populasi cenderung terlalu tinggi.',
      },
      {
        title: 'Direct sampling dengan jumlah tangkapan tetap',
        body: math`Petunjuk soal biasanya berbunyi “ditangkap lagi sebanyak 200 ekor”. Peneliti menetapkan $n$ sebelum pengamatan, kemudian menghitung $s$. Karena penyebutnya acak, penduga ini cenderung terlalu tinggi bila jumlah tangkapan bertanda kecil.`,
        formula: math`\begin{aligned}
\hat N_D&=\frac{tn}{s},\qquad s>0\\
\widehat V(\hat N_D)&\approx\frac{t^2n(n-s)}{s^3}\\
B_D&=2\sqrt{\widehat V(\hat N_D)}
\end{aligned}`,
        symbols: math`$n-s$ jumlah tangkapan tanpa tanda. $B_D$ batas kesalahan dalam satuan individu menurut pendekatan dua standard error pada slide.`,
        derivation: math`Dengan pendekatan binomial, $V(\hat p)\approx p(1-p)/n$. Untuk $g(p)=t/p$, turunan $g'(p)=-t/p^2$. Linearisasi memberi $V(g(\hat p))\approx t^2(1-p)/(np^3)$. Masukkan $s/n$ untuk $p$.`,
        example: math`Tandai 300 rusa. Dua minggu kemudian, 62 dari 200 rusa sampel bertanda. Diperoleh $\hat N=300(200)/62=967{,}742$, lalu $\widehat V=300^2(200)(138)/62^3=10\,422{,}611$. Batasnya $2\sqrt{10\,422{,}611}=204{,}182$. Laporkan sekitar 968 rusa, dengan batas galat sekitar 205 ekor jika dibulatkan ke atas.`,
        pitfall: math`Jika $s=0$, rumus ini tidak terdefinisi. Jangan mengganti nol dengan satu sesuka hati. Bila $s$ sangat kecil, pendekatan selang simetris juga kurang dapat dipercaya.`,
      },
      {
        title: 'Inverse sampling dengan target tanda tetap',
        body: math`Petunjuknya adalah “terus menangkap sampai ditemukan 35 individu bertanda”. Nilai $s$ ditentukan dahulu, sedangkan $n$ baru diketahui ketika penangkapan berhenti. Bentuk penduga titik sama seperti direct sampling, tetapi sumber ketidakpastiannya berbeda.`,
        formula: math`\begin{aligned}
\hat N_I&=\frac{tn}{s},\qquad s>0\\
\widehat V(\hat N_I)&=\frac{t^2n(n-s)}{s^2(s+1)}\\
B_I&=2\sqrt{\widehat V(\hat N_I)}
\end{aligned}`,
        symbols: math`$n$ mencakup seluruh percobaan sampai tanda ke-$s$ ditemukan. Rumus ini mengikuti model binomial negatif dengan peluang bertanda tetap $p=t/N$.`,
        derivation: math`Pada percobaan independen, waktu tunggu sampai $s$ keberhasilan memenuhi $E(n)=s/p$ dan $V(n)=s(1-p)/p^2$. Maka $E(tn/s)=t/p=N$ dan $V(tn/s)=t^2(1-p)/(sp^2)$. Karena $E[n(n-s)]=s(s+1)(1-p)/p^2$, rumus varians di atas tak bias di bawah model ini.`,
        example: math`Sebanyak 150 burung ditandai. Tanda ke-35 muncul pada penangkapan ke-100. Diperoleh $\hat N=150(100)/35=428{,}571$ dan $B=2\sqrt{150^2(100)(65)/(35^2\cdot36)}=115{,}175$. Jadi ada sekitar 429 burung dengan batas galat sekitar 116 ekor jika dibulatkan ke atas.`,
        pitfall: math`Baca aturan berhenti, bukan besarnya angka. Jika penangkapan kedua dilakukan tanpa pengembalian dengan fraksi besar, peluang berubah antarpenarikan dan model binomial negatif perlu ditinjau.`,
      },
      {
        title: 'Merencanakan dua tahap penangkapan',
        body: math`Sebelum survei, gunakan dugaan awal $N_0$ dari penelitian terdahulu. Jika berupa rentang, ujung atasnya memberi batas galat rencana yang lebih besar ketika fraksinya tetap. Setelah survei, kembali ke data nyata untuk menghitung $\hat N$ dan galatnya.`,
        formula: math`\begin{aligned}
p_1&=t/N_0,\quad p_2=n/N_0\quad\text{(direct)}\\
\frac{V(\hat N_D)}{N_0}&\approx\frac{1-p_1}{p_1p_2}\\
\frac{V(\hat N_I)}{N_0}&=\frac{1-p_1}{s/N_0}\\
B&\approx 2\sqrt{V(\hat N)}
\end{aligned}`,
        symbols: math`Untuk inverse, fraksi target tanda $s/N_0$ berperan sebagai $p_2$ pada bentuk $(1-p_1)/p_2$. Jika $p_2$ berarti $E(n)/N_0$, maka $s/N_0=p_1p_2$. Selalu tulis definisi fraksi yang kamu gunakan.`,
        derivation: math`Untuk direct, masukkan $t=p_1N_0$, $n=p_2N_0$, dan $s\approx np_1$ ke varians dugaan. Untuk target galat $B$ dengan $p_1$ tetap, pilih $p_2\ge4N_0(1-p_1)/(p_1B^2)$. Untuk inverse, gunakan $V(\hat N_I)=N_0^2(1-p_1)/s$ dan $E(n)=s/p_1$.`,
        example: math`Pada contoh rusa di slide, gunakan $N_0=1\,000$ dan $p_1=p_2=0{,}25$ untuk direct. Nilai tabel $0{,}75/(0{,}25)^2=12$ menghasilkan $B=2\sqrt{12\,000}\approx219{,}09$. Jika diterima, tandai 250 lalu periksa 250. Jika 100 bertanda, hasil aktual $\hat N=625$ dan $B=2\sqrt{2\,343{,}75}\approx96{,}82$ ekor.`,
        pitfall: math`Angka tabel adalah $V(\hat N)/N_0$. Kalikan dengan $N_0$ sebelum menarik akar. Jika fraksi yang dibutuhkan melebihi satu untuk pengambilan tanpa pengembalian, ubah rancangan.`,
      },
      {
        title: 'Koreksi Chapman dan perubahan populasi',
        body: 'Untuk dua tangkapan acak tanpa pengembalian dalam masing-masing sesi, koreksi Chapman mengurangi bias yang muncul ketika tangkapan bertanda sedikit. Gunakan bila diminta atau jelaskan alasan memilihnya. Jika ada jumlah populasi acuan, perubahan relatif juga dapat ditaksir.',
        formula: math`\begin{aligned}
\hat N_C&=\frac{(t+1)(n+1)}{s+1}-1\\
\widehat V(\hat N_C)&=\frac{(t+1)(n+1)(t-s)(n-s)}{(s+1)^2(s+2)}\\
\%\text{ penurunan}&=100\left(1-\frac{\hat N}{N_{\text{awal}}}\right)
\end{aligned}`,
        symbols: math`$N_{\text{awal}}$ adalah jumlah acuan yang dianggap diketahui, misalnya jumlah benih yang ditebar. Tanda negatif pada persentase penurunan berarti kenaikan.`,
        derivation: math`Perubahan relatif membagi selisih $N_{\text{awal}}-\hat N$ dengan nilai awal. Karena ini transformasi linear untuk acuan tetap, batas galat dalam poin persentase adalah $100B/N_{\text{awal}}$.`,
        example: math`Dengan $t=300$, $n=200$, $s=62$, Chapman menghasilkan $301(201)/63-1=959{,}33$ dengan $B\approx176{,}89$. Jika jumlah acuan 1.200, penurunan diperkirakan $100(1-959{,}33/1\,200)=20{,}06\%$.`,
        pitfall:
          'Gunakan pasangan penduga dan varians yang sesuai. Hasil Chapman tetap berhingga saat tidak ada tangkapan berulang, tetapi informasi tentang ukuran populasi dalam situasi itu sangat terbatas.',
      },
      {
        title: 'Pengayaan buku, menghitung lewat petak',
        body: 'Untuk objek yang menetap seperti pohon, pilih beberapa petak acak berluas sama. Jika menghitung semua objek sulit, catat petak kosong dan terisi. Jika objek langka mengelompok, adaptive sampling memperluas pengamatan ke tetangga sesuai aturan yang ditentukan sebelumnya.',
        formula: math`\begin{aligned}
\hat\lambda&=\frac{\bar m}{a},\quad \hat T=A\hat\lambda,\quad
\widehat V(\hat\lambda)=\frac{s_m^2}{na^2}\\
\hat\lambda_0&=-\frac{\ln(y/n)}a,\qquad 0<y<n
\end{aligned}`,
        symbols: math`$A$ luas wilayah, $a$ luas satu petak, $\bar m$ rata-rata hitungan pada $n$ petak independen, $y$ banyak petak kosong. $\lambda$ ialah kepadatan per satuan luas.`,
        derivation: math`Pada penyebaran Poisson homogen, probabilitas petak kosong ialah $e^{-\lambda a}$. Samakan dengan $y/n$ lalu ambil logaritma alami. Pada adaptive sampling dengan sampel awal acak sederhana, hitung rata-rata jaringan untuk setiap petak awal, lalu rata-ratakan hasil itu.`,
        example: math`Pada luas 200 hektare, petak berukuran 0,5 hektare memiliki rata-rata 2,8 pohon terinfeksi. Kepadatannya $2{,}8/0{,}5=5{,}6$ pohon per hektare. Total dugaan $200(5{,}6)=1\,120$ pohon.`,
        pitfall:
          'Merata-ratakan langsung semua petak yang ditambahkan secara adaptif dapat memberi bobot berlebih pada area padat.',
      },
    ],
  },
  {
    id: 'two',
    summary:
      'Pilih kelompok, lalu pilih anggota di dalamnya. Telusuri asal bobot dan dua sumber galat saat menduga rata-rata, total, atau proporsi.',
    source:
      'Slide Two-Stage Cluster Sampling, hlm. 1–18, dan Scheaffer dkk., Elementary Survey Sampling, Bab 9, hlm. 289–305.',
    sections: [
      {
        title: 'Kapan mengambil sampel dua tahap?',
        body: 'Untuk mengetahui jam belajar siswa di satu kota, daftar seluruh siswa mungkin sulit diperoleh. Acak sekolah dahulu, lalu minta daftar siswa hanya dari sekolah terpilih. Sekolah menjadi primary sampling unit (PSU), siswa menjadi secondary sampling unit (SSU) sekaligus unit pengamatan.',
        formula: math`\pi_{ij}=\frac{n}{N}\frac{m_i}{M_i},\qquad w_{ij}=\frac1{\pi_{ij}}`,
        symbols: math`$N$ jumlah seluruh kelompok, $n$ jumlah kelompok terpilih. Dalam kelompok $i$, ada $M_i$ anggota dan $m_i$ yang dipilih. Rumus ini untuk acak sederhana tanpa pengembalian pada kedua tahap. $\pi_{ij}$ peluang anggota $j$ di kelompok $i$ masuk sampel, $w_{ij}$ bobotnya.`,
        derivation: math`Siswa hanya dapat terambil jika sekolahnya terpilih. Kalikan peluang sekolah terpilih dengan peluang siswa terpilih bersyarat pada sekolah itu. Bobot menyatakan banyak anggota populasi yang diwakili satu pengamatan.`,
        example: math`Ambil 3 dari 6 sekolah. Di sekolah berisi 10 siswa, ambil 2 siswa. Peluang per siswa $=(3/6)(2/10)=0{,}1$. Masing-masing mewakili 10 siswa. Jika sekolah berisi 6 dan tetap dipilih 2, bobotnya hanya 6.`,
        pitfall:
          'Stratifikasi mengambil sampel dari setiap strata. Cluster satu tahap mengukur semua anggota kelompok terpilih. Dua tahap memilih sebagian anggota lagi. Biaya perjalanan bisa turun, tetapi kemiripan anggota dalam sekolah dapat mengurangi informasi yang diperoleh.',
      },
      {
        title: 'Menduga total dan rata-rata jika M diketahui',
        body: math`Susun satu baris per sekolah. Hitung rata-rata sampel siswa di sekolah tersebut, kemudian kalikan dengan ukuran seluruh sekolah. Setelah tiap sekolah memiliki dugaan total, perluas hasil dari sekolah terpilih ke semua sekolah.`,
        formula: math`\begin{aligned}
\bar y_i&=\frac{\sum_{j=1}^{m_i}y_{ij}}{m_i},\quad \hat T_i=M_i\bar y_i\\
\hat\tau&=\frac{N}{n}\sum_{i\in s}\hat T_i,\qquad
\hat\mu=\frac{\hat\tau}{M}
\end{aligned}`,
        symbols: math`$M=\sum_{i=1}^N M_i$ jumlah seluruh siswa di populasi dan $s$ himpunan sekolah terpilih. $\hat T_i$ total taksiran untuk sekolah $i$. $\hat\tau$ total jam belajar di seluruh kota.`,
        derivation: math`Pada tahap kedua, $E_2(M_i\bar y_i\mid i)=T_i$. Selanjutnya, setiap sekolah berpeluang $n/N$ untuk masuk sampel. Maka $E(\hat\tau)=(N/n)(n/N)\sum_iT_i=\tau$. Membagi dengan konstanta $M$ mempertahankan sifat tak bias.`,
        example: math`Dari $N=6$ sekolah dan $M=72$ siswa, dipilih 3 sekolah dengan $M_i=(6,10,14)$. Dua siswa per sekolah mencatat jam belajar $(3,5)$, $(4,6)$, $(5,7)$. Rata-ratanya 4, 5, 6. Total sekolah taksiran 24, 50, 84. Jadi $\hat\tau=2(24+50+84)=316$ jam dan $\hat\mu=316/72=4{,}389$ jam per siswa.`,
        pitfall: math`Mengalikan $\bar y_i$ dengan $m_i$ hanya memberi jumlah pada sampel. Gunakan $M_i$. Untuk total, $M$ tidak diperlukan jika semua $M_i$ terpilih dan $N$ diketahui.`,
      },
      {
        title: 'Dua sumber varians',
        body: 'Coba bayangkan survei diulang. Hasil dapat berubah karena sekolah yang terpilih berbeda, atau karena siswa yang diukur berbeda meskipun sekolahnya sama. Hitung komponen antarsekolah dan komponen dalam sekolah secara terpisah agar tidak ada yang terlewat.',
        formula: math`\begin{aligned}
s_b^2&=\frac{\sum_{i\in s}(\hat T_i-\bar T_s)^2}{n-1}\\
U_i&=M_i^2\left(1-\frac{m_i}{M_i}\right)\frac{s_i^2}{m_i}\\
\widehat V(\hat\tau)&=N^2\left(1-\frac nN\right)\frac{s_b^2}{n}+\frac Nn\sum_{i\in s}U_i\\
\widehat V(\hat\mu)&=\widehat V(\hat\tau)/M^2
\end{aligned}`,
        symbols: math`$\bar T_s=\sum_{i\in s}\hat T_i/n$ rata-rata total taksiran sekolah. $s_i^2=\sum_j(y_{ij}-\bar y_i)^2/(m_i-1)$ varians siswa di sekolah $i$. $U_i$ dugaan varians total sekolah akibat tahap kedua. Gunakan $n>1$ dan $m_i>1$ untuk komponen yang perlu ditaksir.`,
        derivation: math`Hukum varians total memberi $V(\hat\tau)=V_1[E_2(\hat\tau\mid s)]+E_1[V_2(\hat\tau\mid s)]$. Varians sampel $\hat T_i$ sudah memuat sebagian variasi tahap kedua. Karena itu tambahan pada penduga varians memakai $(N/n)\sum U_i$, bukan pengali kuadrat. Jika semua anggota sekolah diukur, setiap $U_i=0$.`,
        example: math`Pada contoh 72 siswa, $s_i^2=2$ di tiap sekolah. Diperoleh $U_i=(24,80,168)$ dan $s_b^2=905{,}333$ dari angka 24, 50, 84. Varians total $=36(0{,}5)(905{,}333)/3+2(272)=5\,976$. Varians rata-rata $=5\,976/72^2=1{,}153$. Dengan $B=2SE$, hasilnya $4{,}389\pm2{,}147$ jam per siswa atau $316\pm154{,}609$ jam secara total.`,
        pitfall: math`Untuk $s_b^2$ ini gunakan varians total sekolah, bukan varians $\bar y_i$. Jika semua sekolah terpilih tetapi hanya sebagian siswa diukur, komponen tahap kedua tetap ada.`,
      },
      {
        title: 'Rata-rata jika M tidak diketahui',
        body: math`Misalkan sekolah terpilih melaporkan ukurannya, tetapi jumlah siswa seluruh kota belum tersedia. Duga $M$ dengan memperluas jumlah siswa pada sekolah terpilih. Bagi dugaan total jam dengan dugaan total siswa. Hasilnya adalah penduga rasio.`,
        formula: math`\begin{aligned}
\hat M&=\frac Nn\sum_{i\in s}M_i,\qquad
\hat\mu_r=\frac{\sum_{i\in s}M_i\bar y_i}{\sum_{i\in s}M_i}\\
s_r^2&=\frac{\sum_{i\in s}M_i^2(\bar y_i-\hat\mu_r)^2}{n-1}\\
\widehat V(\hat\mu_r)&\approx\frac{N^2(1-n/N)s_r^2/n+(N/n)\sum_{i\in s}U_i}{\hat M^2}
\end{aligned}`,
        symbols: math`$s_r^2$ dihitung dari residual total sekolah terhadap $M_i\hat\mu_r$. $U_i$ tetap memakai variasi di dalam sekolah. Rata-rata ukuran kelompok pada sampel adalah $\hat M/N$.`,
        derivation: math`Pada $\hat\tau/\hat M$, pengali $N/n$ saling menghilangkan. Untuk varians, linearisasikan rasio dengan residual $\hat T_i-M_i\hat\mu_r$. Rasio dua variabel acak dapat memiliki bias pada sampel kecil.`,
        example: math`Gunakan kembali data tiga sekolah, kali ini tanpa informasi $M=72$. Diperoleh $\hat M=2(6+10+14)=60$ dan $\hat\mu_r=158/30=5{,}267$. Residual memberi $s_r^2=85{,}138$. Variansnya sekitar $[6(85{,}138)+2(272)]/60^2=0{,}293$. Batas galat sekitar 1,083 jam. Dugaan total tetap 316 jam.`,
        pitfall: math`Penyebut rasio adalah jumlah $M_i$ di sekolah terpilih, yaitu 30. Angka 6 hanya banyak siswa yang diwawancarai. Gunakan hasil tak dibulatkan sampai langkah terakhir.`,
      },
      {
        title: 'Proporsi dari data ya atau tidak',
        body: 'Misalnya targetnya persentase siswa yang belajar lebih dari lima jam. Beri skor 1 untuk ya dan 0 untuk tidak. Rata-rata skor dalam sekolah sama dengan proporsi sampelnya. Terapkan penduga rasio untuk proporsi gabungan seperti pada slide.',
        formula: math`\begin{aligned}
\hat p_i&=a_i/m_i,\quad \hat p=\frac{\sum M_i\hat p_i}{\sum M_i}\\
s_r^2&=\frac{\sum M_i^2(\hat p_i-\hat p)^2}{n-1}\\
U_i&=M_i^2\left(1-\frac{m_i}{M_i}\right)\frac{\hat p_i(1-\hat p_i)}{m_i-1}
\end{aligned}`,
        symbols: math`$a_i$ jumlah siswa sampel yang memenuhi kriteria di sekolah $i$. Masukkan $s_r^2$ dan $U_i$ ini ke varians rasio bagian sebelumnya. Gunakan $M$ sebagai penyebut skala jika diketahui, atau $\hat M$ jika tidak.`,
        derivation: math`Nilai biner memenuhi $y_{ij}^2=y_{ij}$. Karena itu $s_i^2=m_i\hat p_i(1-\hat p_i)/(m_i-1)$. Saat dibagi $m_i$ dalam rumus $U_i$, tersisa penyebut $m_i-1$.`,
        example: math`Dari data jam belajar tadi, siswa yang belajar lebih dari lima jam berjumlah 0, 1, dan 1 dari dua siswa per sekolah. Proporsi sekolah adalah 0, 0,5, dan 0,5. Jadi $\hat p=[6(0)+10(0{,}5)+14(0{,}5)]/30=0{,}4$. Estimasinya 40% siswa.`,
        pitfall:
          'Proporsi gabungan tak berbobot dari enam siswa adalah 33,3%. Peluang masuk sampel setiap siswa berbeda, sehingga ukuran sekolah harus diperhitungkan.',
      },
      {
        title: 'Kasus khusus, kelompok sama besar',
        body: math`Jika setiap sekolah mempunyai $K$ siswa dan diambil $m$ siswa per sekolah, semua siswa punya peluang yang sama. Rata-rata dari rata-rata sekolah sama dengan rata-rata semua observasi. Perhitungan varians tetap memperhatikan dua tahap.`,
        formula: math`\begin{aligned}
\hat\mu &=\frac1n\sum_i\bar y_i,\qquad \hat\tau=NK\hat\mu\\
\widehat V(\hat\mu)&=\left(1-\frac nN\right)\frac{s_{\bar y}^2}{n}
+\left(1-\frac mK\right)\frac{\bar s_w^2}{Nm}
\end{aligned}`,
        symbols: math`$s_{\bar y}^2=\sum_i(\bar y_i-\hat\mu)^2/(n-1)$ adalah varians rata-rata kelompok. $\bar s_w^2=\sum_i s_i^2/n$ adalah rata-rata varians di dalam kelompok.`,
        derivation: math`Masukkan $M_i=K$, $M=NK$ dan $m_i=m$ ke rumus umum. Karena $\hat T_i=K\bar y_i$, muncul $s_b^2=K^2s_{\bar y}^2$. Faktor $K^2$ hilang saat dibagi dengan $M^2$.`,
        example: math`Misalkan sekarang setiap sekolah berisi 10 siswa, dengan $N=6$, $n=3$, $m=2$. Jika rata-rata sampelnya 4, 5, 6 dan setiap varians dalam sekolah 2, maka $\hat\mu=5$, $s_{\bar y}^2=1$. Varians dugaan $=0{,}5(1)/3+0{,}8(2)/12=0{,}3$. Jadi $B\approx1{,}095$ jam.`,
        pitfall: math`Periksa definisi varians antarkelompok di soal. Jika yang diberikan sudah berupa varians $\bar y_i$, jangan kalikan lagi dengan $K^2$ saat memakai bentuk sederhana ini.`,
      },
      {
        title: 'PPS dan rancangan bertingkat',
        body: 'Probability proportional to size (PPS) memberi peluang lebih besar kepada kelompok besar. Rumus berikut memakai penarikan kelompok independen dengan pengembalian, lalu sampel acak baru untuk setiap kelompok yang terambil, termasuk bila kelompok yang sama muncul kembali.',
        formula: math`\begin{aligned}
P(I=i)&=\frac{M_i}{M},\qquad \hat\mu_{pps}=\frac1n\sum_{k=1}^n\bar y_{I_k}\\
\widehat V(\hat\mu_{pps})&=\frac{\sum_k(\bar y_{I_k}-\hat\mu_{pps})^2}{n(n-1)}\\
\hat\tau_{pps}&=M\hat\mu_{pps},\quad
\widehat V(\hat\tau_{pps})=M^2\widehat V(\hat\mu_{pps})
\end{aligned}`,
        symbols: math`$I_k$ indeks sekolah pada pengundian ke-$k$. $M_i/M$ ialah peluang per pengundian. Jika jumlah siswa yang diambil per undian tetap $m$, peluang tiap siswa terambil dalam satu undian adalah $(M_i/M)(m/M_i)=m/M$.`,
        derivation: math`Rata-rata sampel sekolah menduga rata-rata sekolah secara tak bias. Merata-ratakan menurut peluang pemilihan sekolah memberi $E(\bar y_I)=\sum_i(M_i/M)\mu_i=\mu$. Karena pengundian independen, varians sampel dari rata-rata per undian dibagi $n$.`,
        example: math`Jika tiga undian PPS menghasilkan rata-rata 4, 5, 6, maka $\hat\mu_{pps}=5$ dan $\widehat V=2/(3\cdot2)=1/3$. Untuk $M=72$, totalnya 360 jam. Pada survei lebih luas, contoh empat tahap adalah kabupaten (PSU), sekolah (SSU), kelas (TSU), lalu siswa. Nyatakan kerangka dan pengacakan di tiap tahap.`,
        pitfall:
          'Jangan membobot ulang rata-rata sekolah dengan ukuran sekolah pada rancangan PPS ini. Untuk PPS tanpa pengembalian, gunakan peluang inklusi yang sesuai dengan rancangan.',
      },
    ],
  },
]
