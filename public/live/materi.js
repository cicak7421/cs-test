// public/live/materi.js
// Materi training host live BagusBag Jakarta, level lanjut (untuk host yang sudah pernah live).
// Setiap modul: id, judul, ringkas, minDetik (tombol lanjut baru aktif setelah ini),
// html (isi materi), cek / cek2 (soal latihan, langsung ada pembahasan; BUKAN soal tes akhir).
// Soal tes akhir + kunci jawabannya ada di server: api/_lib/liveQuiz.js

window.LIVE_MODULES = [
  // ------------------------------------------------------------------ 1
  {
    id: "m1",
    no: 1,
    judul: "Dari menemani kamera ke menjual",
    ringkas: "Kamu sudah bisa live. Modul ini menunjukkan seberapa besar hasil yang sebenarnya ada di tangan host.",
    minDetik: 90,
    html: `
<figure class="fig wide"><img src="/live/img/host-setup.jpg" alt="Host live berdiri di depan meja berisi goodie bag dengan HP di tripod dan lampu" loading="lazy" /><figcaption>Kamera menyala berarti toko buka. Yang dilihat penonton baru pertama kali adalah kamu.</figcaption></figure>
<p class="lead-p">Kamu sudah pernah live dan sudah hafal produknya. Training ini tidak mengulang dasar. Isinya tentang hal yang membedakan host yang <b>menghasilkan pesanan</b> dengan host yang hanya <b>menemani kamera</b>.</p>

<h3>Hitungan yang perlu kamu lihat</h3>
<p>Dua host live di jam yang sama, produk sama, jumlah penonton sama. Yang berbeda hanya cara mereka bekerja.</p>
<table class="cmp">
  <tr><th></th><th>Host A<br><small>santai, menunggu komentar</small></th><th>Host B<br><small>aktif, pakai teknik di training ini</small></th></tr>
  <tr><td>Penonton masuk dalam 1 jam</td><td>400 orang</td><td>400 orang</td></tr>
  <tr><td>Yang klik produk</td><td>4% = 16 orang</td><td>9% = 36 orang</td></tr>
  <tr><td>Yang checkout dari yang klik</td><td>8% = 1 pesanan</td><td>15% = 5 pesanan</td></tr>
  <tr class="tot"><td>Hasil</td><td>1 pesanan</td><td>5 pesanan</td></tr>
</table>
<p class="small muted">Angka di atas adalah contoh untuk menunjukkan cara kerjanya. Angka asli live kamu ada di dashboard.</p>
<p>Penontonnya tidak bertambah satu orang pun. Selisih lima kali lipat itu datang dari dua hal yang sepenuhnya dikendalikan host: <b>berapa banyak penonton yang mau membuka produk</b>, dan <b>berapa banyak yang yakin untuk checkout</b>. Seluruh training ini adalah cara menaikkan dua angka itu, ditambah satu lagi: nilai setiap pesanan.</p>

<h3>Kenapa santai itu mahal</h3>
<ul class="nope">
  <li><b>Penonton tidak gratis.</b> Sebagian penonton datang dari iklan dan promosi yang dibayar toko. Kalau saat mereka masuk kamu sedang diam atau melihat HP, biaya itu hangus dalam 3 detik.</li>
  <li><b>Platform mencatat.</b> Live yang penontonnya cepat keluar akan makin jarang disebar, termasuk di sesi berikutnya. Malas hari ini membuat live besok ikut sepi.</li>
  <li><b>Rekaman tersimpan.</b> Atasan bisa menonton ulang live kapan pun, termasuk bagian ketika penonton sedang sedikit.</li>
</ul>

<h3>Standar on-air mulai sekarang</h3>
<div class="vs">
  <div class="vs-bad"><b>Tidak boleh terjadi</b>
    <ul><li>Main HP pribadi, nonton film atau video.</li><li>Ngobrol atau gosip dengan teman di ruangan.</li><li>Diam lebih dari 10 detik.</li><li>Mengeluh sepi di depan penonton.</li><li>Makan, atau meninggalkan kamera tanpa pengganti.</li></ul>
  </div>
  <div class="vs-good"><b>Selalu terjadi</b>
    <ul><li>Produk di tangan dan dekat ke kamera.</li><li>Ajakan beli yang spesifik paling lama tiap 3 sampai 5 menit.</li><li>Setiap penonton baru disapa dan ditanya acaranya.</li><li>Yang dibawakan adalah produk prioritas hari itu.</li><li>Angka live dicek tiap 15 menit.</li></ul>
  </div>
</div>
`,
    cek: {
      q: "Host A dan Host B mendapat jumlah penonton yang sama, tetapi pesanan Host B lima kali lipat. Apa penjelasan yang paling tepat?",
      o: [
        "Host B menaikkan persentase penonton yang klik produk dan yang yakin checkout",
        "Host B kebetulan mendapat penonton yang lebih kaya dan lebih mudah membeli",
        "Host B menurunkan harga sendiri di live supaya penonton cepat checkout",
      ],
      a: 0,
      why: "Jumlah penonton sama. Yang berbeda adalah berapa persen yang membuka produk dan berapa persen yang checkout, dan dua angka itu dibentuk oleh cara kerja host.",
    },
  },

  // ------------------------------------------------------------------ 2
  {
    id: "m2",
    no: 2,
    judul: "Baca angka live seperti pemilik toko",
    ringkas: "Lima angka yang menentukan omzet, dan apa yang harus kamu ubah ketika salah satunya jelek.",
    minDetik: 120,
    html: `
<p class="lead-p">Host berpengalaman tidak menebak. Mereka melihat angka, tahu bagian mana yang bocor, lalu mengubah cara jualannya saat itu juga. Urutannya selalu sama, di TikTok maupun Shopee, walaupun nama angkanya bisa sedikit berbeda.</p>

<figure class="fig wide"><svg viewBox="0 0 760 330" role="img" aria-label="Corong penjualan live">
  <rect width="760" height="330" rx="18" fill="#F4F8FF"/>
  <text x="24" y="34" class="svg-t">Corong live: setiap tahap ada yang hilang. Tugas host memperkecil yang hilang.</text>
  <g>
    <rect x="24" y="54" width="430" height="44" rx="10" fill="#0F172A"/><text x="40" y="81" class="svg-w">1. Tayangan: orang melihat cuplikan live di beranda</text>
    <rect x="54" y="106" width="370" height="44" rx="10" fill="#1D5CF5"/><text x="70" y="133" class="svg-w">2. Masuk live</text>
    <rect x="84" y="158" width="310" height="44" rx="10" fill="#3B74F7"/><text x="100" y="185" class="svg-w">3. Bertahan menonton</text>
    <rect x="114" y="210" width="250" height="44" rx="10" fill="#0EA5E9"/><text x="130" y="237" class="svg-w">4. Klik produk</text>
    <rect x="144" y="262" width="190" height="44" rx="10" fill="#16A34A"/><text x="160" y="289" class="svg-w">5. Pesanan</text>
  </g>
  <g>
    <text x="480" y="72" class="svg-t">Yang kamu kendalikan</text>
    <text x="480" y="90" class="svg-s">gerak, cahaya, produk dekat kamera</text>
    <text x="480" y="133" class="svg-s">hook 3 detik pertama</text>
    <text x="480" y="185" class="svg-s">demo, ganti visual, interaksi</text>
    <text x="480" y="237" class="svg-s">ajakan beli spesifik, pin produk</text>
    <text x="480" y="289" class="svg-s">jawab keraguan, hitung per pcs, paket</text>
  </g>
</svg></figure>

<h3>Lima angka dan artinya</h3>
<table class="facts">
  <tr><th>Tingkat masuk live</th><td>Dari orang yang melihat cuplikan live kamu, berapa persen yang masuk. Ditentukan oleh apa yang terlihat di 3 detik itu: kamu bergerak atau diam, produk terlihat atau tidak.</td></tr>
  <tr><th>Durasi tonton</th><td>Berapa lama rata-rata penonton bertahan. Naik kalau ada hook, demo, dan layar yang terus berubah. Turun kalau host diam atau bicara berputar-putar.</td></tr>
  <tr><th>Klik produk (CTR)</th><td>Dari yang menonton, berapa persen membuka produk di keranjang. Naik kalau ajakan belinya jelas, produk dipin, dan nomor keranjang disebut.</td></tr>
  <tr><th>Klik jadi pesanan</th><td>Dari yang membuka produk, berapa persen checkout. Naik kalau keraguan soal harga, ukuran, ongkir, dan kualitas dijawab tuntas.</td></tr>
  <tr><th>Nilai per pesanan</th><td>Rata-rata rupiah per pesanan. Naik kalau host menawarkan jumlah, ukuran, atau pasangan produk yang lebih besar dengan alasan yang masuk akal.</td></tr>
</table>
<div class="note"><b>GPM</b> adalah omzet per 1.000 tayangan. Angka ini merangkum semua tahap di atas, sehingga live dengan 50 penonton bisa dibandingkan secara adil dengan live 500 penonton. Platform memakai angka seperti ini sebagai tanda kualitas live: makin tinggi, makin sering live kamu direkomendasikan.</div>

<h3>Diagnosis cepat: gejala, penyebab, tindakan</h3>
<table class="diag">
  <tr><th>Gejala di dashboard</th><th>Biasanya karena</th><th>Yang kamu lakukan sekarang</th></tr>
  <tr><td>Banyak yang masuk, tapi keluar dalam beberapa detik</td><td>Pembuka lemah, host diam, layar tidak berubah</td><td>Pegang produk, mendekat ke kamera, pakai hook baru, langsung demo</td></tr>
  <tr><td>Penonton betah dan komentar ramai, tapi klik produk sedikit</td><td>Terlalu banyak ngobrol, ajakan beli tidak ada atau tidak jelas</td><td>Sebut nomor keranjang, pin produk, ajakan beli tiap 3 menit</td></tr>
  <tr><td>Klik produk banyak, pesanan sedikit</td><td>Ada keraguan: harga, ukuran, ongkir, atau kualitas</td><td>Tanya langsung apa yang bikin ragu, hitung per pcs, demo ulang, sebut voucher yang aktif</td></tr>
  <tr><td>Pesanan ada, tapi nilainya kecil</td><td>Pembeli hanya ambil jumlah minimal</td><td>Tanya jumlah tamu, tawarkan paket di atasnya dan produk pasangan</td></tr>
</table>

<h3>Kebiasaan 15 menit</h3>
<ol class="check">
  <li>Setiap 15 menit, lihat dashboard: penonton saat ini, klik produk, pesanan.</li>
  <li>Cari satu tahap yang paling bocor memakai tabel di atas.</li>
  <li>Pilih <b>satu</b> tindakan dan jalankan di 15 menit berikutnya.</li>
</ol>
<p>Kalau belum tahu letak dashboard live di HP atau laptop yang dipakai, minta atasan menunjukkannya sebelum shift dimulai.</p>
`,
    cek: {
      q: "Di dashboard terlihat klik produk tinggi, tetapi pesanan sangat sedikit. Tindakan yang paling tepat?",
      o: [
        "Tanya apa yang bikin ragu, hitung harga per pcs, demo ulang, dan sebut voucher yang aktif",
        "Ganti hook pembuka dan lebih banyak bergerak supaya penonton baru mau masuk ke live",
        "Lebih sering menyebut nomor keranjang supaya makin banyak penonton membuka produk",
      ],
      a: 0,
      why: "Orang sudah membuka produk, berarti hook dan ajakan belinya sudah bekerja. Yang bocor adalah tahap terakhir: mereka masih ragu soal harga, ukuran, ongkir, atau kualitas.",
    },
  },

  // ------------------------------------------------------------------ 3
  {
    id: "m3",
    no: 3,
    judul: "Pembeli kita: sedikit orang, banyak tas",
    ringkas: "Satu penonton serius bisa berarti satu acara. Cara mengenali kebutuhannya dalam tiga pertanyaan.",
    minDetik: 110,
    html: `
<p class="lead-p">Di live baju, satu penonton membeli satu baju. Di live kita, satu penonton membeli untuk <b>satu acara</b>: 30 tas untuk ulang tahun, 150 untuk seminar, 500 untuk toko. Karena itu live dengan 6 penonton tetap layak dikerjakan sepenuh tenaga. Salah satu dari 6 orang itu bisa menjadi pesanan terbesar hari ini.</p>

<h3>Tiga pertanyaan yang selalu ditanyakan</h3>
<div class="grid3">
  <div class="tile"><b>1. Buat acara apa, Kak?</b><span>Menentukan jenis tas dan motif yang kamu tunjukkan.</span></div>
  <div class="tile"><b>2. Untuk berapa orang?</b><span>Menentukan jumlah dan paket yang kamu tawarkan.</span></div>
  <div class="tile"><b>3. Acaranya kapan?</b><span>Menentukan seberapa mendesak, dan jadi alasan untuk checkout hari ini.</span></div>
</div>
<p>Begitu satu penonton menjawab, kamu berhenti menjelaskan secara umum dan mulai melayani dia secara khusus. Penonton lain yang punya acara serupa ikut terlayani.</p>

<h3>Dari acara ke rekomendasi</h3>
<table class="diag">
  <tr><th>Acara pembeli</th><th>Tunjukkan</th><th>Yang mereka pedulikan</th></tr>
  <tr><td>Ulang tahun anak, bingkisan sekolah</td><td>Hologram ukuran kecil dan sedang</td><td>Lucu, muat snack dan minum, harga per anak</td></tr>
  <tr><td>Seminar, pelatihan, acara kantor</td><td>Spunbond ukuran besar</td><td>Muat map A4, terlihat rapi, bisa sablon logo</td></tr>
  <tr><td>Pengajian, syukuran, arisan, aqiqah</td><td>Spunbond motif batik, etnik, mandala</td><td>Pantas untuk tamu, kuat membawa makanan, jumlah banyak</td></tr>
  <tr><td>Hampers Lebaran, Natal, Imlek</td><td>Paperbag, spunbond motif, coolerbag</td><td>Terlihat mahal, sampai sebelum hari raya</td></tr>
  <tr><td>Toko, butik, UMKM</td><td>Paperbag dan spunbond ukuran sedang</td><td>Stok selalu ada, bisa beli rutin, harga grosir</td></tr>
  <tr><td>Katering, frozen food, delivery</td><td>Coolerbag semua ukuran</td><td>Tahan dingin, muat berapa kotak, kuat</td></tr>
</table>

<div class="prod-row">
  <div class="prod"><img src="/live/img/sp29.webp" alt="Tas spunbond Floral Navy" loading="lazy" /><div class="prod-body"><span class="tag">Spunbond</span><p>Non-woven, ringan, jahitan press, bisa dipakai ulang. Umum: 32x27x10, 42x32x10, 47x36x10 cm.</p></div></div>
  <div class="prod"><img src="/live/img/hb05.webp" alt="Tas hologram Happy Birthday" loading="lazy" /><div class="prod-body"><span class="tag">Hologram</span><p>Mengkilap kena cahaya, tahan percikan air. Umum: 20x20x10 dan 30x25x10 cm.</p></div></div>
  <div class="prod"><img src="/live/img/npb04.webp" alt="Paperbag Marble Hitam Emas" loading="lazy" /><div class="prod-body"><span class="tag">Paperbag</span><p>Kertas tebal, tali kokoh, berdiri tegak, kesan premium.</p></div></div>
  <div class="prod"><img src="/live/img/cb1.webp" alt="Coolerbag Polos Pink" loading="lazy" /><div class="prod-body"><span class="tag">Coolerbag</span><p>Lapisan foil menjaga dingin atau hangat. 21x28x11 sampai 30x30x20 cm.</p></div></div>
</div>

<h3>Rumus jumlah: tamu + 10%</h3>
<div class="calc">
  <div class="calc-h">Papan hitung</div>
  <div class="calc-row"><span>Undangan ulang tahun</span><b>45 anak</b></div>
  <div class="calc-row"><span>Cadangan 10% (tamu tambahan, guru, tas rusak saat diisi)</span><b>+ 5</b></div>
  <div class="calc-row tot"><span>Yang ditawarkan</span><b>50 tas, ambil paket isi 50</b></div>
</div>
<p>Pembeli hampir selalu menyebut jumlah pas. Tugasmu mengingatkan cadangan. Kehabisan tas di hari acara jauh lebih merepotkan daripada sisa lima.</p>

<h3>Fakta yang tidak boleh salah</h3>
<table class="facts">
  <tr><th>Asal barang</th><td>Gudang sendiri di Pergudangan Arya Elang Mas, Tangerang. Dikirim ke seluruh Indonesia.</td></tr>
  <tr><th>Pilihan</th><td>Lebih dari 140 desain ready stock.</td></tr>
  <tr><th>Sablon logo</th><td>Bisa di spunbond, paperbag, dan coolerbag. Detail dan harga dibahas lewat chat toko.</td></tr>
  <tr><th>Custom ukuran</th><td>Minimal 5.000 pcs per desain.</td></tr>
  <tr><th>Harga &amp; stok</th><td>Selalu baca dari keranjang saat itu. Jangan menyebut dari ingatan.</td></tr>
</table>
`,
    cek: {
      q: "Penonton menulis: \"Buat ultah anak, undangannya 27 orang.\" Tersedia paket isi 10 dan isi 50. Tawaran terbaik?",
      o: [
        "30 tas (tiga paket isi 10): 27 undangan ditambah cadangan sekitar 10%",
        "27 tas pas sesuai undangan supaya pembeli tidak merasa dipaksa membeli lebih",
        "100 tas (dua paket isi 50) supaya omzet live hari ini lebih cepat tercapai",
      ],
      a: 0,
      why: "Rumusnya tamu + 10%, lalu dibulatkan ke paket terdekat di atasnya. 27 + 3 = 30. Menawarkan 100 untuk 27 anak tidak masuk akal dan membuat pembeli tidak percaya.",
    },
  },

  // ------------------------------------------------------------------ 4
  {
    id: "m4",
    no: 4,
    judul: "Produk prioritas: baru dan kurang laku",
    ringkas: "Aturan BagusBag soal produk yang dibawakan, dan teknik menjual produk yang belum dikenal.",
    minDetik: 100,
    html: `
<div class="rule-box">
  <b>Aturan BagusBag:</b> live dipakai untuk memperkenalkan <b>produk baru</b> dan <b>produk yang kurang laku</b>. Produk best seller <b>tidak perlu diperkenalkan terus-menerus</b>. Best seller hanya boleh di-spill kalau ada penonton yang bertanya, setelah itu host kembali ke etalase lain.
</div>

<h3>Kenapa aturannya begitu</h3>
<ul class="yes">
  <li><b>Best seller sudah punya jalan sendiri.</b> Produk itu ditemukan lewat pencarian, punya banyak ulasan, dan laku tanpa dibantu. Menjelaskannya lagi di live hanya memindahkan penjualan yang memang akan terjadi.</li>
  <li><b>Waktu live terbatas.</b> Satu shift hanya cukup untuk membahas beberapa produk dengan benar. Waktu itu paling bernilai kalau dipakai untuk produk yang belum bisa laku sendiri.</li>
  <li><b>Produk kurang laku biasanya bukan produk jelek.</b> Sering kali produk itu belum pernah ditunjukkan dengan benar atau belum bertemu pembeli yang cocok. Itu pekerjaan host.</li>
</ul>

<h3>Lima teknik menjual produk yang kurang laku</h3>
<div class="demo-grid">
  <div class="demo"><b>1. Carikan acaranya</b><span>Motif etnik dan batik untuk pengajian, syukuran, dan hampers Lebaran. Garis warna netral untuk kantor dan toko. Sebut acaranya, jangan hanya motifnya.</span></div>
  <div class="demo"><b>2. Tunjukkan dalam keadaan terisi</b><span>Tas kosong terlihat biasa. Isi dengan nasi kotak, snack, atau buku, lalu tunjukkan hasil jadinya.</span></div>
  <div class="demo"><b>3. Jual kelebihan yang nyata</b><span>Stok banyak berarti aman untuk pesanan ratusan. Motif yang jarang dipakai berarti acaranya tidak kembar dengan orang lain.</span></div>
  <div class="demo"><b>4. Minta penonton memilih</b><span>"Lebih cocok yang hijau atau yang krem untuk pengajian?" Orang yang ikut memilih jadi ikut merasa memiliki.</span></div>
  <div class="demo"><b>5. Pasangkan</b><span>Tawarkan sebagai pasangan produk lain untuk satu acara: tas tamu dan tas panitia, tas makanan dan tas souvenir.</span></div>
</div>

<h3>Memperkenalkan produk baru</h3>
<ul class="yes">
  <li>Buka dengan kata <b>baru</b>: "Ini baru masuk gudang minggu ini, belum banyak yang punya."</li>
  <li>Tunjukkan detailnya lebih lama daripada produk lain, karena belum ada ulasan yang bisa dibaca pembeli.</li>
  <li>Sebut stok awal sesuai keranjang, dan catat pertanyaan penonton soal produk itu untuk dilaporkan setelah live.</li>
</ul>

<h3>Kalau ada yang bertanya soal best seller</h3>
<div class="formula"><span>Jawab pertanyaannya</span><i>&rarr;</i><span>Sebut nomor keranjang</span><i>&rarr;</i><span>Ajak checkout</span><i>&rarr;</i><span>Jembatan ke produk prioritas</span></div>
<p>Contoh: "Yang floral navy masih ada Kak, keranjang nomor 1, ukuran sedang stoknya aman, langsung checkout ya. <b>Kalau Kakak suka nuansa navy, ada desain baru yang senada, saya tunjukkan sekarang.</b>" Seluruhnya cukup satu menit.</p>
<div class="vs">
  <div class="vs-bad"><b>Salah</b><ul><li>Menolak menjawab karena "hari ini bukan jadwal produk itu".</li><li>Keterusan membahas best seller sampai sepuluh menit.</li><li>Membuka live dengan best seller karena paling gampang dijual.</li></ul></div>
  <div class="vs-good"><b>Benar</b><ul><li>Layani pertanyaannya sampai dia bisa checkout.</li><li>Kembali ke produk prioritas dalam satu menit.</li><li>Sebelum live, minta daftar 3 sampai 5 produk prioritas hari itu ke atasan.</li></ul></div>
</div>
`,
    cek: {
      q: "Menurut aturan BagusBag, produk apa yang diutamakan untuk dibawakan saat live?",
      o: [
        "Produk baru dan produk yang penjualannya masih kurang laku",
        "Produk best seller, karena sudah terbukti paling banyak dicari",
        "Produk yang paling disukai host supaya semangat menjelaskannya",
      ],
      a: 0,
      why: "Best seller sudah laku sendiri. Waktu live dipakai untuk produk yang belum bisa laku tanpa dibantu.",
    },
    cek2: {
      q: "Saat membahas produk baru, penonton bertanya soal tas best seller. Apa yang kamu lakukan?",
      o: [
        "Jawab, sebut nomor keranjang, ajak checkout, lalu kembali ke produk prioritas dalam semenit",
        "Bilang best seller tidak dibahas hari ini dan minta penonton mencarinya sendiri di keranjang",
        "Pindah membahas best seller itu sampai akhir live karena terbukti paling banyak yang minat",
      ],
      a: 0,
      why: "Pertanyaan penonton tetap dilayani sampai dia bisa checkout, tetapi fokus live tetap produk baru dan produk yang kurang laku.",
    },
  },

  // ------------------------------------------------------------------ 5
  {
    id: "m5",
    no: 5,
    judul: "Persiapan: meja dan kartu produk",
    ringkas: "Host berpengalaman tidak menghafal skrip. Mereka menyiapkan kartu untuk setiap produk prioritas.",
    minDetik: 90,
    html: `
<figure class="fig"><svg viewBox="0 0 640 360" role="img" aria-label="Denah meja live dari atas">
  <rect x="0" y="0" width="640" height="360" rx="18" fill="#F4F8FF"/>
  <rect x="90" y="150" width="460" height="150" rx="14" fill="#fff" stroke="#C9D8F2" stroke-width="2"/>
  <text x="320" y="322" text-anchor="middle" class="svg-s">Meja live (tampak atas)</text>
  <rect x="120" y="170" width="120" height="56" rx="10" fill="#1D5CF5"/><text x="180" y="196" text-anchor="middle" class="svg-w">Produk prioritas</text><text x="180" y="214" text-anchor="middle" class="svg-w2">semua ukuran</text>
  <rect x="260" y="170" width="120" height="56" rx="10" fill="#DCE7FF"/><text x="320" y="196" text-anchor="middle" class="svg-t">Produk ke-2 &amp; 3</text><text x="320" y="214" text-anchor="middle" class="svg-s">urut keranjang</text>
  <rect x="400" y="170" width="120" height="56" rx="10" fill="#DCE7FF"/><text x="460" y="196" text-anchor="middle" class="svg-t">Barang isi</text><text x="460" y="214" text-anchor="middle" class="svg-s">botol, map, snack</text>
  <rect x="190" y="240" width="260" height="40" rx="10" fill="#EAF7EF"/><text x="320" y="265" text-anchor="middle" class="svg-t">Meteran, papan hitung, kartu produk</text>
  <rect x="290" y="40" width="60" height="70" rx="10" fill="#0F172A"/><text x="320" y="80" text-anchor="middle" class="svg-w">HP</text>
  <line x1="320" y1="110" x2="320" y2="146" stroke="#94A3B8" stroke-width="2" stroke-dasharray="5 5"/>
  <circle cx="190" cy="70" r="26" fill="#FFF7D6" stroke="#F5C542" stroke-width="2"/><text x="190" y="75" text-anchor="middle" class="svg-s">Lampu</text>
  <circle cx="450" cy="70" r="26" fill="#FFF7D6" stroke="#F5C542" stroke-width="2"/><text x="450" y="75" text-anchor="middle" class="svg-s">Lampu</text>
  <text x="492" y="66" class="svg-s">Kamera &amp; lampu</text><text x="492" y="84" class="svg-s">di depan host</text>
</svg><figcaption>Produk yang sedang dijual selalu paling dekat ke kamera. Semua alat demo dalam jangkauan tangan, supaya kamu tidak pernah meninggalkan frame.</figcaption></figure>

<h3>Kartu produk</h3>
<p>Untuk setiap produk prioritas, tulis satu kartu kecil dan letakkan di meja. Dengan kartu ini kamu tidak pernah kehabisan bahan bicara, dan tidak pernah salah menyebut harga.</p>
<div class="kartu">
  <div class="kartu-h"><span class="tag">Contoh kartu</span><b>Hologram Happy Birthday</b><small>Keranjang no. 2</small></div>
  <div class="kartu-b">
    <div><i>Untuk siapa</i><p>Ibu yang menyiapkan ultah anak, guru TK, panitia acara anak.</p></div>
    <div><i>Hook</i><p>"Lima puluh anak, lima puluh tas, tetap hemat. Saya hitungkan sekarang."</p></div>
    <div><i>3 poin jual</i><p>Mengkilap kena cahaya. Tahan percikan air. Muat snack dan minum.</p></div>
    <div><i>Demo andalan</i><p>Putar di depan lampu, lalu isi snack box dan botol, angkat.</p></div>
    <div><i>Harga</i><p>Per pcs dan per paket disalin dari keranjang hari ini, lengkap dengan hitungan per anak.</p></div>
    <div><i>2 keberatan</i><p>"Muat nggak?" jawab dengan demo isi. "Mahal" jawab dengan hitungan per anak.</p></div>
  </div>
</div>

<h3>Checklist 30 menit sebelum live</h3>
<ol class="check">
  <li><b>Daftar produk prioritas</b> hari itu dari atasan, lengkap dengan nomor keranjangnya.</li>
  <li><b>Keranjang</b> diurutkan sesuai rencana jualan. Harga, stok, voucher, dan promo dicek benar-benar aktif.</li>
  <li><b>Sampel</b> setiap produk dan setiap ukuran, bersih dan sudah dibuka dari plastik.</li>
  <li><b>Barang isi</b>: botol 1,5 liter, map A4, kotak nasi, snack, botol dingin untuk coolerbag.</li>
  <li><b>Kartu produk</b> dan papan hitung kecil beserta spidol.</li>
  <li><b>HP dan koneksi</b>: baterai penuh sambil dicas, mode jangan ganggu, sinyal stabil.</li>
  <li><b>Cahaya dan latar</b>: lampu dari depan, latar rapi.</li>
  <li><b>Diri sendiri</b>: pakaian rapi, minum, ke toilet. HP pribadi disimpan di luar jangkauan.</li>
</ol>
<div class="note">Sepuluh menit pertama adalah saat platform menguji apakah live kamu layak disebar. Kalau sepuluh menit itu habis untuk mencari sampel, sisa shift dimulai dengan penonton yang lebih sedikit.</div>
`,
    cek: {
      q: "Apa isi kartu produk yang paling berguna saat live?",
      o: [
        "Untuk siapa, hook, 3 poin jual, demo andalan, harga dari keranjang, dan jawaban keberatan",
        "Seluruh deskripsi produk disalin lengkap dari halaman toko supaya bisa dibacakan saat live",
        "Daftar nama penonton tetap dan jam mereka biasanya masuk ke dalam live toko kita",
      ],
      a: 0,
      why: "Kartu produk berisi bahan jualan yang siap diucapkan. Membacakan deskripsi panjang membuat penonton pergi.",
    },
  },

  // ------------------------------------------------------------------ 6
  {
    id: "m6",
    no: 6,
    judul: "Loop 3 menit: mesin jualan",
    ringkas: "Penonton datang dan pergi dalam hitungan menit. Susun jualanmu sebagai loop pendek yang utuh dan terus diulang.",
    minDetik: 110,
    html: `
<p class="lead-p">Sebagian besar penonton bertahan kurang dari tiga menit. Kalau penjelasanmu baru sampai ke harga di menit kedelapan, hampir tidak ada yang mendengarnya. Karena itu satu putaran jualan harus <b>selesai dalam kira-kira tiga menit</b>: dari hook sampai ajakan beli. Lalu diulang.</p>

<figure class="fig wide"><svg viewBox="0 0 760 230" role="img" aria-label="Loop jualan tiga menit">
  <rect width="760" height="230" rx="18" fill="#F4F8FF"/>
  <text x="20" y="32" class="svg-t">Satu loop = kira-kira 3 menit</text>
  <rect x="20" y="50" width="96" height="80" rx="12" fill="#1D5CF5"/><text x="68" y="84" text-anchor="middle" class="svg-w">Hook</text><text x="68" y="104" text-anchor="middle" class="svg-w2">10 detik</text>
  <rect x="124" y="50" width="200" height="80" rx="12" fill="#3B74F7"/><text x="224" y="84" text-anchor="middle" class="svg-w">Bukti: demo satu sudut</text><text x="224" y="104" text-anchor="middle" class="svg-w2">60 sampai 90 detik</text>
  <rect x="332" y="50" width="130" height="80" rx="12" fill="#0EA5E9"/><text x="397" y="84" text-anchor="middle" class="svg-w">Harga per pcs</text><text x="397" y="104" text-anchor="middle" class="svg-w2">30 detik</text>
  <rect x="470" y="50" width="120" height="80" rx="12" fill="#16A34A"/><text x="530" y="84" text-anchor="middle" class="svg-w">Ajak beli</text><text x="530" y="104" text-anchor="middle" class="svg-w2">20 detik</text>
  <rect x="598" y="50" width="142" height="80" rx="12" fill="#0F172A"/><text x="669" y="84" text-anchor="middle" class="svg-w">Sapa &amp; jawab</text><text x="669" y="104" text-anchor="middle" class="svg-w2">40 detik</text>
  <path d="M669 140 C 669 200, 68 200, 68 140" fill="none" stroke="#94A3B8" stroke-width="2" stroke-dasharray="6 6" marker-end="url(#ar6)"/>
  <defs><marker id="ar6" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0 L10 5 L0 10z" fill="#94A3B8"/></marker></defs>
  <text x="380" y="215" text-anchor="middle" class="svg-s">Ulangi dengan sudut berbeda. Setelah 4 loop, rekap singkat lalu ganti produk.</text>
</svg></figure>

<h3>Empat sudut untuk satu produk</h3>
<p>Mengulang bukan berarti mengucapkan kalimat yang sama. Produknya sama, tetapi setiap loop masuk dari sudut berbeda, sehingga penonton lama tetap mendapat hal baru dan penonton baru tetap mendapat cerita utuh.</p>
<table class="facts">
  <tr><th>Loop 1: acara</th><td>Untuk siapa dan acara apa. "Buat ultah anak, bingkisan sekolah, atau hadiah lomba."</td></tr>
  <tr><th>Loop 2: ukuran &amp; isi</th><td>Ukur dengan meteran, masukkan barang nyata, bandingkan dua ukuran.</td></tr>
  <tr><th>Loop 3: bahan &amp; kekuatan</th><td>Close-up jahitan, isi botol, angkat dari talinya.</td></tr>
  <tr><th>Loop 4: harga &amp; paket</th><td>Papan hitung: jumlah tamu, harga per pcs, total, pilihan paket.</td></tr>
</table>

<h3>Contoh satu loop utuh</h3>
<div class="script">
  <p><b>Hook.</b> "Bunda yang mau bikin ultah anak, tas tiga ribuan ini muat snack box plus botol. Saya buktikan."</p>
  <p><b>Bukti.</b> "Ini ukuran dua puluh kali dua puluh. Saya masukin snack box... masuk. Botol kecil... masuk. Masih ada ruang buat mainan. Saya angkat dari talinya, aman. Lihat kilapnya kalau kena lampu."</p>
  <p><b>Harga.</b> "Harganya saya bacakan dari keranjang ya. Ambil paket isi lima puluh, jatuhnya per tas lebih hemat daripada beli satuan."</p>
  <p><b>Ajak beli.</b> "Klik keranjang kuning, nomor dua, pilih ukuran dua puluh, pilih paket lima puluh, checkout."</p>
  <p><b>Sapa &amp; jawab.</b> "Halo Kak Dewi, baru masuk ya. Lagi cari buat acara apa, Kak? Kak Rina tanya warna lain, ada pink dan hijau, saya tunjukkan."</p>
</div>

<h3>Aturan loop</h3>
<ul class="yes">
  <li>Setiap loop <b>wajib</b> ditutup dengan ajakan beli yang menyebut nomor keranjang.</li>
  <li>Produk yang dibahas adalah produk yang <b>dipin</b>. Kalau pindah produk, pin ikut pindah.</li>
  <li>Tidak pernah lebih dari 60 detik tanpa menyebut atau menunjukkan produk.</li>
  <li>Setelah 4 loop (12 sampai 15 menit): rekap 30 detik, lalu ganti ke produk prioritas berikutnya.</li>
</ul>
`,
    cek: {
      q: "Kenapa satu putaran jualan harus selesai dalam kira-kira tiga menit?",
      o: [
        "Karena kebanyakan penonton bertahan singkat, jadi tiap orang harus sempat dengar bukti dan ajakan beli",
        "Karena platform mewajibkan host berganti produk setiap tiga menit selama live berlangsung",
        "Karena penonton lama biasanya lupa harga yang disebut tiga menit sebelumnya oleh host",
      ],
      a: 0,
      why: "Penonton terus berganti. Loop pendek memastikan siapa pun yang masuk mendapat cerita utuh sampai ajakan beli sebelum dia pergi.",
    },
    cek2: {
      q: "Kamu sudah menjalankan dua loop untuk produk yang sama. Supaya penonton lama tidak bosan, loop ketiga sebaiknya?",
      o: [
        "Masuk dari sudut berbeda, misalnya bahan dan kekuatan, dengan demo yang belum ditunjukkan",
        "Mengulang kalimat yang persis sama supaya penonton baru mendapat informasi yang seragam",
        "Dilewati saja, isi dengan ngobrol santai dulu sampai jumlah penontonnya berganti semua",
      ],
      a: 0,
      why: "Produk sama, sudut berbeda: acara, ukuran dan isi, bahan dan kekuatan, harga dan paket.",
    },
  },

  // ------------------------------------------------------------------ 7
  {
    id: "m7",
    no: 7,
    judul: "Hook tingkat lanjut",
    ringkas: "Enam jenis hook, kapan mengulangnya, dan cara mengetahui hook mana yang benar-benar bekerja.",
    minDetik: 90,
    html: `
<p class="lead-p">Hook bukan hanya kalimat pembuka live. Hook dipakai di awal setiap loop, dan setiap kali jumlah penonton naik. Host yang kuat punya banyak jenis hook dan tahu mana yang paling menahan penonton untuk tiap produk.</p>

<h3>Enam jenis hook</h3>
<div class="demo-grid">
  <div class="demo"><b>1. Masalah</b><span>"Bingung cari goodie bag yang lucu tapi muat banyak?"</span></div>
  <div class="demo"><b>2. Angka</b><span>"Lima puluh anak, lima puluh tas, budget di bawah dua ratus ribu. Saya hitungkan."</span></div>
  <div class="demo"><b>3. Bukti langsung</b><span>"Botol satu setengah liter saya masukin, saya angkat... lihat talinya."</span></div>
  <div class="demo"><b>4. Pilihan</b><span>"Buat pengajian lebih cocok yang hijau atau yang krem? Ketik 1 atau 2."</span></div>
  <div class="demo"><b>5. Kebaruan</b><span>"Ini baru masuk gudang minggu ini, belum banyak yang pakai."</span></div>
  <div class="demo"><b>6. Tenggat nyata</b><span>"Acaranya minggu depan? Pesan hari ini supaya aman di pengiriman."</span></div>
</div>
<div class="formula"><span>Sapaan ke target</span><i>+</i><span>Masalah atau acara</span><i>+</i><span>Bukti atau angka</span></div>

<h3>Re-hook saat penonton naik</h3>
<p>Kalau angka penonton tiba-tiba naik, misalnya dari 8 menjadi 40, itu tanda live kamu sedang disebar. Orang-orang itu baru masuk dan belum tahu apa-apa. Kamu punya kira-kira sepuluh detik.</p>
<ol class="check">
  <li>Potong kalimat yang sedang diucapkan. Jangan lanjutkan penjelasan panjang.</li>
  <li>Ucapkan hook terkuat sambil mengangkat produk ke dekat kamera.</li>
  <li>Langsung sebut tawaran dan nomor keranjangnya.</li>
  <li>Baru kembali ke loop.</li>
</ol>

<h3>Uji hook-mu sendiri</h3>
<p>Jangan menebak hook mana yang bagus. Tulis hook yang kamu pakai di kartu produk, lalu setelah live lihat grafik penonton: di menit mana penonton naik atau bertahan. Simpan lima hook terbaik untuk tiap produk, buang yang tidak bekerja.</p>

<div class="vs">
  <div class="vs-bad"><b>Pembuka lemah</b><ul><li>"Halo halo, tes tes, kedengeran nggak?"</li><li>"Tunggu ramai dulu ya, baru saya jelasin."</li><li>"Sepi ya hari ini."</li><li>Host belum memegang produk apa pun.</li></ul></div>
  <div class="vs-good"><b>Pembuka kuat</b><ul><li>Produk sudah di tangan, dekat ke kamera.</li><li>Kalimat pertama menyebut target dan acaranya.</li><li>Ada bukti atau angka dalam sepuluh detik.</li><li>Hook berbeda di setiap loop.</li></ul></div>
</div>
`,
    cek: {
      q: "Jumlah penonton tiba-tiba naik dari 8 menjadi 40 saat kamu sedang menjelaskan cara merawat tas. Apa yang kamu lakukan?",
      o: [
        "Potong penjelasan, ucapkan hook terkuat sambil mengangkat produk, lalu sebut tawaran dan nomor keranjang",
        "Selesaikan dulu penjelasan cara merawat tas sampai tuntas supaya penonton lama tidak bingung",
        "Berhenti bicara sebentar dan tunggu penonton baru itu berkomentar lebih dulu baru dilayani",
      ],
      a: 0,
      why: "Penonton baru memutuskan bertahan atau pergi dalam beberapa detik. Mereka harus langsung melihat produk dan mendengar tawaran.",
    },
  },

  // ------------------------------------------------------------------ 8
  {
    id: "m8",
    no: 8,
    judul: "Demo yang membuktikan",
    ringkas: "Penonton tidak bisa memegang tas. Delapan demo yang membuat mereka merasa sudah memegangnya.",
    minDetik: 100,
    html: `
<figure class="fig wide"><img src="/live/img/demo-isi.jpg" alt="Tangan host memasukkan kotak snack ke dalam goodie bag hologram di depan kamera" loading="lazy" /><figcaption>Demo isi: masukkan barang nyata satu per satu, lalu angkat tasnya.</figcaption></figure>
<p class="lead-p">Kalimat "bahannya tebal kok, Kak" tidak membuktikan apa pun. Penonton percaya pada yang mereka <b>lihat</b>. Setiap keraguan punya demo yang menjawabnya.</p>

<table class="diag">
  <tr><th>Keraguan penonton</th><th>Demo yang menjawab</th></tr>
  <tr><td>"Ukurannya segimana?"</td><td>Tempel meteran, sebut angkanya, bandingkan dengan map A4, kotak nasi, atau botol.</td></tr>
  <tr><td>"Muat apa saja?"</td><td>Masukkan barang nyata satu per satu sambil dihitung.</td></tr>
  <tr><td>"Kuat nggak?"</td><td>Isi dengan botol 1,5 liter, angkat dari talinya, goyangkan.</td></tr>
  <tr><td>"Tipis nggak?"</td><td>Close-up 15 sampai 20 cm dari kamera, tahan 3 detik, tunjukkan jahitan dan tekstur.</td></tr>
  <tr><td>"Yang kecil atau yang besar?"</td><td>Dua ukuran berdampingan, diisi barang yang sama.</td></tr>
  <tr><td>"Coolerbag-nya beneran dingin?"</td><td>Buka, tunjukkan lapisan foil, masukkan botol dingin, tutup rapat.</td></tr>
  <tr><td>"Bagus nggak kalau sudah jadi?"</td><td>Rakit satu goodie bag lengkap di depan kamera sampai siap dibagikan.</td></tr>
  <tr><td>"Totalnya jadi berapa?"</td><td>Tulis di papan hitung: jumlah, harga per pcs, total.</td></tr>
</table>

<figure class="fig wide"><img src="/live/img/cooler-demo.jpg" alt="Coolerbag terbuka memperlihatkan lapisan foil dan botol minuman dingin di dalamnya" loading="lazy" /><figcaption>Demo coolerbag: yang dijual adalah lapisan dalamnya. Buka lebar dan tunjukkan.</figcaption></figure>

<h3>Cara bicara saat demo</h3>
<ul class="yes">
  <li><b>Sebut yang sedang kamu lakukan.</b> "Sekarang saya masukkan botol satu setengah liter, saya angkat, lihat talinya aman."</li>
  <li><b>Pakai kata yang bisa dirasakan.</b> Tebal, kaku, halus, mengkilap, dingin, tegak, rapi.</li>
  <li><b>Tutup dengan acara pembeli.</b> "Jadi buat ultah anak, snack dan minumnya masuk semua, tidak perlu plastik tambahan."</li>
  <li><b>Gerak pelan.</b> Tahan tiga detik di setiap detail. Kamera HP butuh waktu untuk fokus.</li>
</ul>
<div class="vs">
  <div class="vs-bad"><b>Kesalahan demo</b><ul><li>Tas dipegang jauh dari kamera atau masih terlipat.</li><li>Demo kekuatan dengan tas kosong.</li><li>Klaim "anti air 100%" atau "tidak akan robek".</li><li>Demo sambil diam.</li></ul></div>
  <div class="vs-good"><b>Demo yang benar</b><ul><li>Tas dibuka penuh, menghadap kamera.</li><li>Diisi barang nyata sebelum diangkat.</li><li>Klaim sesuai deskripsi: "tahan percikan air".</li><li>Setiap gerakan diberi narasi.</li></ul></div>
</div>
`,
    cek: {
      q: "Penonton menulis \"tipis nggak, Kak, bahannya?\". Respons terbaik?",
      o: [
        "Ulangi pertanyaannya, dekatkan tas ke kamera, lalu isi dengan botol dan angkat dari talinya",
        "Jawab singkat \"tebal kok Kak, dijamin\" lalu langsung lanjut ke produk yang berikutnya",
        "Minta penonton membaca sendiri deskripsi produk di keranjang karena sudah lengkap",
      ],
      a: 0,
      why: "Keraguan soal kualitas dijawab dengan bukti yang terlihat. Mengulang pertanyaan membuat penonton lain yang punya keraguan sama ikut mendengar.",
    },
  },

  // ------------------------------------------------------------------ 9
  {
    id: "m9",
    no: 9,
    judul: "Harga, paket, dan menaikkan nilai pesanan",
    ringkas: "Cara menyebut harga supaya terasa ringan, dan tiga tangga untuk membesarkan setiap pesanan.",
    minDetik: 120,
    html: `
<p class="lead-p">Dua host bisa menjual ke jumlah pembeli yang sama, tetapi omzetnya berbeda jauh. Bedanya ada di cara menyebut harga dan keberanian menawarkan jumlah yang sesuai kebutuhan acara.</p>

<h3>Menyebut harga: pecah per orang, bandingkan dengan isinya</h3>
<div class="calc">
  <div class="calc-h">Papan hitung · harga contoh, selalu pakai harga keranjang</div>
  <div class="calc-row"><span>Kebutuhan</span><b>40 tas</b></div>
  <div class="calc-row"><span>Harga per pcs</span><b>Rp3.500</b></div>
  <div class="calc-row tot"><span>Total tas untuk satu acara</span><b>Rp140.000</b></div>
</div>
<div class="script">
  <p>"Empat puluh anak, totalnya seratus empat puluh ribu. <b>Per anak cuma tiga ribu lima ratus.</b> Isi goodie bag-nya saja bisa lima belas ribu per anak, masa tasnya pakai kresek?"</p>
</div>
<ul class="yes">
  <li><b>Tulis, jangan hanya diucapkan.</b> Angka yang ditulis di papan hitung lebih dipercaya dan tetap terlihat oleh penonton yang baru masuk.</li>
  <li><b>Pecah ke satuan terkecil</b>: per anak, per tamu, per peserta.</li>
  <li><b>Bandingkan dengan nilai isinya</b> atau dengan nilai acaranya, bukan dengan tas lain.</li>
</ul>

<h3>Tiga tangga menaikkan pesanan</h3>
<div class="ladder">
  <div><span class="step-n">1</span><div><b>Jumlah: tamu + 10%, bulatkan ke paket</b><p>"Butuh 40? Ambil paket 50. Sisanya untuk tamu tambahan, guru, dan cadangan kalau ada yang rusak saat diisi."</p></div></div>
  <div><span class="step-n">2</span><div><b>Ukuran: tunjukkan yang kecil sesak</b><p>Isi dua ukuran dengan barang yang sama. Kalau yang kecil terlihat penuh sesak, pembeli sendiri yang memilih naik ukuran.</p></div></div>
  <div><span class="step-n">3</span><div><b>Pasangan: satu acara, dua kebutuhan</b><p>"Buat tamunya hologram. Buat bingkisan orang tua atau guru, paperbag ini pas." Katering ditawari coolerbag, hampers ditawari paperbag.</p></div></div>
</div>
<figure class="fig wide"><img src="/live/img/ukuran.jpg" alt="Dua ukuran tas diisi barang yang sama: yang kecil penuh sesak, yang besar masih longgar" loading="lazy" /><figcaption>Tangga ukuran: isi yang sama di dua ukuran. Penonton langsung melihat yang kecil kepenuhan.</figcaption></figure>
<p>Kuncinya selalu <b>alasan yang masuk akal untuk acara pembeli</b>. Menawarkan 200 tas untuk 30 undangan membuat pembeli berhenti percaya.</p>

<h3>Ajakan beli yang membuat orang bergerak</h3>
<figure class="fig"><svg viewBox="0 0 640 210" role="img" aria-label="Langkah checkout yang disebut host">
  <rect width="640" height="210" rx="18" fill="#F4F8FF"/>
  <text x="24" y="34" class="svg-t">Sebut langkahnya persis seperti yang dilihat penonton</text>
  <rect x="24" y="56" width="132" height="110" rx="14" fill="#fff" stroke="#C9D8F2"/><circle cx="90" cy="92" r="18" fill="#F5C542"/><text x="90" y="98" text-anchor="middle" class="svg-t">1</text><text x="90" y="136" text-anchor="middle" class="svg-s">Klik keranjang</text><text x="90" y="153" text-anchor="middle" class="svg-s">kuning</text>
  <rect x="176" y="56" width="132" height="110" rx="14" fill="#fff" stroke="#C9D8F2"/><circle cx="242" cy="92" r="18" fill="#1D5CF5"/><text x="242" y="98" text-anchor="middle" class="svg-w">2</text><text x="242" y="136" text-anchor="middle" class="svg-s">Pilih produk</text><text x="242" y="153" text-anchor="middle" class="svg-s">nomor 3</text>
  <rect x="328" y="56" width="132" height="110" rx="14" fill="#fff" stroke="#C9D8F2"/><circle cx="394" cy="92" r="18" fill="#1D5CF5"/><text x="394" y="98" text-anchor="middle" class="svg-w">3</text><text x="394" y="136" text-anchor="middle" class="svg-s">Pilih ukuran</text><text x="394" y="153" text-anchor="middle" class="svg-s">dan paket</text>
  <rect x="480" y="56" width="132" height="110" rx="14" fill="#fff" stroke="#C9D8F2"/><circle cx="546" cy="92" r="18" fill="#16A34A"/><text x="546" y="98" text-anchor="middle" class="svg-w">4</text><text x="546" y="136" text-anchor="middle" class="svg-s">Checkout</text><text x="546" y="153" text-anchor="middle" class="svg-s">&amp; bayar</text>
  <text x="320" y="194" text-anchor="middle" class="svg-s">"Klik keranjang kuning, produk nomor 3, pilih ukuran 30x25, pilih paket isi 50, checkout."</text>
</svg></figure>
<ul class="yes">
  <li><b>Spesifik.</b> Nomor keranjang, ukuran, paket, tombol. Bukan "silakan diorder ya".</li>
  <li><b>Sebut nama yang checkout.</b> "Terima kasih Kak Rina, paket 50 sudah masuk." Penonton lain jadi yakin tokonya nyata dan ramai pembeli.</li>
  <li><b>Tutup yang masih ragu.</b> "Yang sudah buka keranjang tapi belum checkout, ada yang masih bingung ukuran? Ketik saja, saya bantu."</li>
  <li><b>Voucher dan gratis ongkir</b> hanya disebut kalau benar-benar aktif, lengkap dengan cara klaimnya.</li>
  <li><b>Tenggat harus benar.</b> Hanya sebut "promo sampai jam 9" kalau memang sampai jam 9.</li>
</ul>

<h3>Pembeli grosir</h3>
<p>Reseller, toko, dan panitia besar peduli tiga hal: <b>stok aman</b>, <b>harga per pcs</b>, dan <b>bisa pesan ulang</b>. Sebut gudang sendiri di Tangerang dan lebih dari 140 desain ready. Untuk jumlah besar, sablon, atau custom, arahkan ke chat toko supaya tim menghitungkan. Ajak follow toko supaya mereka tahu stok baru.</p>
`,
    cek: {
      q: "Harga di keranjang Rp3.500 per pcs dan penonton butuh 40 tas. Kalimat mana yang paling menjual?",
      o: [
        "\"Totalnya Rp140.000 untuk 40 anak, per anak cuma Rp3.500, lebih murah dari isi snack-nya\"",
        "\"Harganya Rp3.500 ya Kak, murah banget kan, yuk langsung diorder sekarang juga\"",
        "\"Totalnya nanti dihitung sendiri saja ya Kak di keranjang, saya lanjut ke produk lain\"",
      ],
      a: 0,
      why: "Hitungkan totalnya, pecah per orang, lalu bandingkan dengan nilai isi atau acaranya. Harga jadi terasa ringan dan pembeli tidak perlu menghitung sendiri.",
    },
    cek2: {
      q: "Penonton bingung memilih ukuran kecil atau besar. Cara terbaik membantunya?",
      o: [
        "Isi dua ukuran dengan barang yang sama, tunjukkan berdampingan, biarkan dia melihat sendiri",
        "Sarankan langsung ukuran yang paling besar karena harganya paling tinggi untuk toko",
        "Bilang dua-duanya bagus dan minta dia memutuskan sendiri sesuai seleranya saja",
      ],
      a: 0,
      why: "Perbandingan visual menjawab keraguan lebih cepat daripada penjelasan, dan pembeli yang melihat ukuran kecil sesak akan naik ukuran dengan sendirinya.",
    },
  },

  // ------------------------------------------------------------------ 10
  {
    id: "m10",
    no: 10,
    judul: "Live ramai: ubah arus jadi pesanan",
    ringkas: "Banyak penonton belum tentu banyak pesanan. Saat ramai, host pindah ke mode kasir.",
    minDetik: 80,
    html: `
<p class="lead-p">Kesalahan paling mahal saat ramai adalah larut membalas basa-basi. Momen ramai itu pendek. Selama berlangsung, hampir semua waktu dipakai untuk tiga hal: <b>harga, ajakan beli, dan menjawab pertanyaan pembeli</b>.</p>

<h3>Mode kasir</h3>
<table class="cmp">
  <tr><th></th><th>Saat sepi</th><th>Saat ramai</th></tr>
  <tr><td>Demo</td><td>Panjang dan detail</td><td>Singkat, hanya bukti terkuat</td></tr>
  <tr><td>Ajakan beli</td><td>Tiap 3 menit</td><td>Tiap 1 sampai 2 menit</td></tr>
  <tr><td>Komentar</td><td>Semua disapa</td><td>Pertanyaan pembeli lebih dulu</td></tr>
  <tr><td>Ganti produk</td><td>Tiap 12 sampai 15 menit</td><td>Tahan di produk yang sedang ramai ditanya</td></tr>
</table>

<h3>Urutan membalas komentar</h3>
<ol class="check">
  <li><b>Pertanyaan pembeli</b>: ukuran, harga, stok, cara pesan, ongkir. Mereka paling dekat ke checkout.</li>
  <li><b>Konfirmasi pesanan</b>: "Terima kasih Kak Rina sudah checkout paket 50."</li>
  <li><b>Sapaan dan pujian</b>: balas singkat dengan menyebut nama, lalu kembali ke produk.</li>
</ol>

<h3>Teknik saat ramai</h3>
<ul class="yes">
  <li><b>Ulangi pertanyaan sebelum menjawab.</b> "Kak Dimas tanya muat map A4 atau tidak. Muat, Kak, saya tunjukkan." Satu jawaban melayani semua orang yang punya pertanyaan sama.</li>
  <li><b>Jawab yang paling banyak ditanya, sekali, dengan jelas.</b> Jangan mencoba menjawab semua komentar satu per satu.</li>
  <li><b>Buat antrian.</b> "Yang mau navy ketik N, yang mau pink ketik P, saya cek stoknya."</li>
  <li><b>Jangan pindah produk</b> selama produk itu masih ramai ditanyakan.</li>
  <li><b>Urgensi yang jujur.</b> Sebut stok sesuai angka di keranjang. Jangan mengarang.</li>
  <li><b>Rekap tiap 5 menit</b> untuk penonton baru: produk, harga, nomor keranjang.</li>
  <li><b>Ajak follow dan share</b> saat ramai, supaya penonton ini kembali di live berikutnya.</li>
</ul>
<div class="note">Kalau ada rekan yang membantu di belakang kamera, minta dia membacakan pertanyaan pembeli dan memegang stok. Kamu tetap menghadap kamera dan tetap menjual.</div>
`,
    cek: {
      q: "Live sedang ramai dan banyak yang menanyakan stok ukuran besar produk yang sedang kamu bahas. Jadwalmu seharusnya pindah produk. Sebaiknya?",
      o: [
        "Tahan di produk ini, jawab stok dan ukuran, ajak checkout, baru pindah setelah mereda",
        "Tetap pindah sesuai jadwal supaya semua produk di keranjang kebagian waktu dibahas",
        "Minta penonton menunggu live berikutnya untuk pertanyaan soal stok ukuran besar",
      ],
      a: 0,
      why: "Orang yang menanyakan stok adalah calon pembeli. Pindah produk saat itu sama dengan meninggalkan pembeli di depan kasir.",
    },
  },

  // ------------------------------------------------------------------ 11
  {
    id: "m11",
    no: 11,
    judul: "Live sepi: playbook 10 menit",
    ringkas: "Sepi bukan waktu istirahat. Ini saat host terlihat profesional atau tidak, dan saat pesanan besar sering datang.",
    minDetik: 120,
    html: `
<figure class="fig"><svg viewBox="0 0 640 250" role="img" aria-label="Akibat host diam dan host aktif saat sepi">
  <rect width="640" height="250" rx="18" fill="#F4F8FF"/>
  <text x="160" y="34" text-anchor="middle" class="svg-t">Host diam saat sepi</text>
  <text x="480" y="34" text-anchor="middle" class="svg-t">Host tetap jualan saat sepi</text>
  <rect x="40" y="52" width="240" height="40" rx="10" fill="#FDE7E8"/><text x="160" y="77" text-anchor="middle" class="svg-s">Host diam atau main HP</text>
  <rect x="40" y="102" width="240" height="40" rx="10" fill="#FDE7E8"/><text x="160" y="127" text-anchor="middle" class="svg-s">Penonton baru langsung keluar</text>
  <rect x="40" y="152" width="240" height="40" rx="10" fill="#FDE7E8"/><text x="160" y="177" text-anchor="middle" class="svg-s">Durasi tonton turun</text>
  <rect x="40" y="202" width="240" height="40" rx="10" fill="#E5484D"/><text x="160" y="227" text-anchor="middle" class="svg-w">Live makin jarang disebar</text>
  <rect x="360" y="52" width="240" height="40" rx="10" fill="#E6F0FF"/><text x="480" y="77" text-anchor="middle" class="svg-s">Host aktif, demo, bertanya</text>
  <rect x="360" y="102" width="240" height="40" rx="10" fill="#E6F0FF"/><text x="480" y="127" text-anchor="middle" class="svg-s">Penonton baru bertahan lebih lama</text>
  <rect x="360" y="152" width="240" height="40" rx="10" fill="#E6F0FF"/><text x="480" y="177" text-anchor="middle" class="svg-s">Muncul komentar dan klik produk</text>
  <rect x="360" y="202" width="240" height="40" rx="10" fill="#1D5CF5"/><text x="480" y="227" text-anchor="middle" class="svg-w">Live disebar ke lebih banyak orang</text>
</svg><figcaption>Sepi yang hidup akan diberi penonton. Sepi yang mati akan makin sepi, sampai ke sesi berikutnya.</figcaption></figure>

<p class="lead-p">Ingat modul 3: satu penonton kita bisa berarti satu acara dengan seratus tas. Di jam sepi, penonton yang masuk justru sering orang yang sengaja mencari, bukan yang sekadar lewat. Mereka layak mendapat host yang sedang bekerja.</p>

<h3>Playbook 10 menit, lalu ulang</h3>
<table class="play">
  <tr><th>Menit</th><th>Yang kamu lakukan</th></tr>
  <tr><td>0 - 3</td><td><b>Loop penuh produk prioritas 1</b> dari sudut acara. Bicara seperti kepada satu ibu yang sedang mencari goodie bag untuk anaknya.</td></tr>
  <tr><td>3 - 6</td><td><b>Demo panjang</b> yang tidak sempat dilakukan saat ramai: rakit satu goodie bag lengkap, atau bandingkan dua ukuran.</td></tr>
  <tr><td>6 - 8</td><td><b>Papan hitung + pertanyaan pilihan.</b> Hitung contoh acara 50 orang. "Ketik A kalau buat ultah, B kalau buat seminar."</td></tr>
  <tr><td>8 - 10</td><td><b>Ajak beli, rekap, ganti visual.</b> Ganti ukuran, warna, atau produk prioritas berikutnya. Berdiri, mendekat ke kamera.</td></tr>
</table>
<p>Sepanjang playbook, <b>setiap orang yang masuk disapa dalam 3 detik</b> dengan namanya dan ditanya acaranya. Itu yang membuat satu penonton menjadi satu percakapan, lalu satu pesanan.</p>

<figure class="fig wide"><img src="/live/img/rakit.jpg" alt="Tangan host merakit goodie bag ulang tahun di meja: tas hologram, kotak snack, minuman, mainan" loading="lazy" /><figcaption>Merakit satu goodie bag sampai jadi adalah konten 3 menit yang membuat penonton betah, sekaligus demo isi yang lengkap.</figcaption></figure>

<h3>Konten untuk mengisi sepi tanpa berhenti jualan</h3>
<ul class="yes">
  <li>"Tiga kesalahan memilih goodie bag ulang tahun" sambil menunjukkan tas yang benar.</li>
  <li>"Cara menghitung butuh berapa tas untuk seminar 100 orang" di papan hitung.</li>
  <li>"Isi goodie bag sepuluh ribuan yang terlihat mahal" sambil merakitnya.</li>
  <li>Adu dua produk prioritas: mana yang lebih cocok untuk pengajian, mana untuk kantor.</li>
  <li>Tur ukuran: semua ukuran satu produk dijajarkan dari kecil ke besar.</li>
</ul>

<h3>Kalau penontonnya nol</h3>
<ul class="yes">
  <li><b>Tetap bicara dan bergerak.</b> Orang di beranda melihat cuplikan live selama beberapa detik sebelum memutuskan masuk. Cuplikan host yang diam tidak akan diklik.</li>
  <li><b>Angka penonton sering terlambat</b> dan sebagian orang menonton tanpa terhitung sebagai aktif.</li>
  <li><b>Jangan mematikan live lalu menyalakannya lagi</b> karena sepi. Live yang putus-sambung justru makin jarang disebar.</li>
</ul>

<div class="vs">
  <div class="vs-bad"><b>Jangan</b><ul><li>"Sepi banget ya hari ini."</li><li>"Nggak ada yang beli nih."</li><li>"Tunggu ramai dulu baru saya jelasin."</li><li>Diam sambil menunggu komentar.</li></ul></div>
  <div class="vs-good"><b>Lakukan</b><ul><li>"Halo Kak Sari, baru masuk ya? Lagi cari buat acara apa, Kak?"</li><li>"Saya tunjukkan isinya dulu, supaya Kakak bisa bayangkan untuk acaranya."</li><li>"Yang nonton dari tadi, ketik 1 kalau mau saya bandingkan ukuran kecil dan besarnya."</li></ul></div>
</div>
`,
    cek: {
      q: "Live sepi dan hanya ada satu penonton baru bernama Dewi. Apa yang kamu lakukan?",
      o: [
        "Sapa namanya dalam 3 detik, tanya acaranya dan untuk berapa orang, lalu tunjukkan produk yang cocok",
        "Tunggu Dewi berkomentar lebih dulu, baru disapa supaya tidak terkesan memaksa dia membeli",
        "Lanjutkan saja yang sedang dibicarakan, karena satu penonton belum perlu dilayani khusus",
      ],
      a: 0,
      why: "Satu penonton bisa berarti satu acara. Disapa dengan nama dan ditanya kebutuhannya membuat orang bertahan dan merasa dilayani.",
    },
    cek2: {
      q: "Dashboard menunjukkan 0 penonton selama beberapa menit. Yang benar?",
      o: [
        "Tetap bicara dan demo, karena orang di beranda melihat cuplikan live sebelum memutuskan masuk",
        "Matikan live sebentar lalu nyalakan lagi supaya live terlihat baru dan didorong ulang",
        "Istirahat dan cek HP pribadi dulu, lanjut jualan lagi setelah angka penontonnya naik",
      ],
      a: 0,
      why: "Cuplikan host yang diam tidak akan diklik, dan live yang putus-sambung makin jarang disebar.",
    },
  },

  // ------------------------------------------------------------------ 12
  {
    id: "m12",
    no: 12,
    judul: "Keberatan dan pertanyaan sulit",
    ringkas: "Pola menjawab yang selalu berakhir dengan ajakan, dan jawaban untuk dua belas keberatan yang paling sering muncul.",
    minDetik: 120,
    html: `
<div class="formula"><span>Dengar</span><i>&rarr;</i><span>Ulangi pertanyaannya</span><i>&rarr;</i><span>Jawab dengan bukti</span><i>&rarr;</i><span>Ajak checkout</span></div>
<p>Contoh: "Kak Lia tanya, ukuran 20x20 muat snack box atau tidak. <i>(ulangi)</i> Muat, Kak, saya masukkan sekarang, dan botol kecil masih masuk. <i>(bukti)</i> Buat ultah anak pas sekali, keranjang nomor 2, pilih yang 20x20. <i>(ajak)</i>"</p>
<p>Keberatan bukan penolakan. Orang yang tidak berminat akan langsung pergi tanpa berkomentar. Orang yang menulis "mahal" atau "ongkirnya gimana" sedang mencari alasan untuk membeli.</p>

<table class="facts obj">
  <tr><th>"Mahal, Kak"</th><td>Hitungkan total, pecah per orang, bandingkan dengan nilai isi atau acaranya. Lalu tawarkan ukuran yang lebih kecil atau paket yang per pcs-nya lebih hemat.</td></tr>
  <tr><th>"Toko sebelah lebih murah"</th><td>Jangan menjelekkan toko lain. Tunjukkan yang bisa dibuktikan sekarang: ukuran sebenarnya dengan meteran, jahitan, kekuatan saat diisi, dan stok siap kirim dari gudang sendiri.</td></tr>
  <tr><th>"Bisa kurang lagi?"</th><td>Host tidak mengubah harga. Arahkan ke yang memang tersedia: voucher aktif, atau paket lebih besar yang per pcs-nya lebih murah.</td></tr>
  <tr><th>"Ongkirnya mahal"</th><td>Ongkir dibagi ke semua tas. Makin banyak isi paketnya, makin kecil ongkir per tas. Cek voucher gratis ongkir yang muncul saat checkout.</td></tr>
  <tr><th>"Bahannya tipis nggak?"</th><td>Jangan hanya bilang tebal. Close-up, isi, angkat, tarik talinya.</td></tr>
  <tr><th>"Bisa beli satuan?"</th><td>Lihat pilihan di keranjang dan sebut apa adanya. Jelaskan bahwa paket jatuhnya jauh lebih hemat per pcs.</td></tr>
  <tr><th>"Bisa lihat sampel dulu?"</th><td>"Saya tunjukkan sedekat mungkin sekarang, Kak." Lakukan demo lengkap. Kalau tetap ingin memegang, sarankan paket terkecil sebagai contoh.</td></tr>
  <tr><th>"Bisa sablon logo?"</th><td>Bisa untuk spunbond, paperbag, dan coolerbag. Minta dia mengirim detailnya lewat <b>chat toko</b> di aplikasi.</td></tr>
  <tr><th>"Ready, Kak?"</th><td>Lihat stok di keranjang dan sebut angkanya. Jangan menjawab "ready semua" tanpa mengecek.</td></tr>
  <tr><th>"Kapan sampai?"</th><td>Dikirim dari gudang Tangerang. Estimasi mengikuti kurir yang dipilih saat checkout. Jangan menjanjikan tanggal pasti.</td></tr>
  <tr><th>"Bisa COD?"</th><td>Arahkan untuk melihat pilihan pembayaran saat checkout. Jangan menjanjikan metode yang belum tentu tersedia.</td></tr>
  <tr><th>"Nanti saja deh"</th><td>Tanya tanggal acaranya. Ingatkan stok desain yang dia suka bisa habis, dan ajak memasukkan ke keranjang dulu supaya tidak hilang.</td></tr>
</table>
<div class="note warn"><b>Jangan pernah</b> menyebut nomor WhatsApp, media sosial lain, atau link luar di live, dan jangan mengajak transaksi di luar aplikasi. Mengarahkan pembeli keluar platform adalah pelanggaran yang bisa membuat live diputus dan toko terkena sanksi. Semua urusan custom dan pesanan besar diarahkan ke <b>chat toko</b>.</div>
`,
    cek: {
      q: "Penonton meminta: \"Kak, kasih nomor WA dong, mau order sablon 1.000 pcs.\" Jawaban yang benar?",
      o: [
        "\"Bisa banget, Kak, langsung chat toko di aplikasi ya, tim kami bantu hitungkan\"",
        "\"Siap, Kak, nomor WA kami 0882 sekian, langsung chat saja ke nomor itu ya\"",
        "\"Maaf, Kak, 1.000 pcs tidak bisa kami terima, maksimal beli lewat keranjang\"",
      ],
      a: 0,
      why: "Menyebut nomor WA atau mengajak transaksi di luar aplikasi melanggar aturan platform. Pesanan besar tetap diterima, lewat chat toko.",
    },
    cek2: {
      q: "Penonton menulis: \"Di toko sebelah lebih murah, Kak.\" Respons terbaik?",
      o: [
        "Tunjukkan ukuran dengan meteran, jahitan, dan kekuatan saat diisi, tanpa menjelekkan toko lain",
        "Bilang toko sebelah barangnya tipis dan sering mengecewakan pembeli yang sudah order",
        "Langsung turunkan harga di live supaya sama dengan harga yang disebut penonton itu",
      ],
      a: 0,
      why: "Yang bisa kamu kendalikan adalah bukti di depan kamera. Menjelekkan toko lain melanggar etika, dan host tidak berhak mengubah harga.",
    },
  },

  // ------------------------------------------------------------------ 13
  {
    id: "m13",
    no: 13,
    judul: "Aturan platform dan etika",
    ringkas: "Hal-hal yang bisa membuat live diputus atau toko kena sanksi, dan cara menghadapi komentar negatif.",
    minDetik: 60,
    html: `
<p class="lead-p">Satu pelanggaran bisa menghapus hasil kerja satu bulan: live diputus, fitur dibatasi, atau toko terkena poin pelanggaran. Aturan ini berlaku untuk semua host tanpa pengecualian.</p>
<h3>Pelanggaran yang harus dihindari</h3>
<ul class="nope">
  <li>Menyebut nomor WhatsApp, media sosial lain, link luar, atau mengajak transaksi di luar aplikasi.</li>
  <li>Klaim yang tidak benar: "anti air 100%", "paling murah se-Indonesia", "pasti sampai besok".</li>
  <li>Stok atau hitung mundur palsu: "tinggal 3!" padahal stok ratusan.</li>
  <li>Menjanjikan diskon, bonus, atau hadiah yang tidak ada di sistem.</li>
  <li>Kata kasar, membalas komentar dengan marah, menjelekkan toko lain.</li>
  <li>Membacakan alamat, nomor HP, atau data pribadi pembeli.</li>
  <li>Memutar lagu sembarangan dari HP. Lagu berhak cipta bisa membuat live dibisukan.</li>
  <li>Makan, merokok, atau berpakaian tidak rapi di depan kamera.</li>
</ul>

<h3>Menghadapi komentar negatif</h3>
<ol class="check">
  <li><b>Tetap tenang.</b> Nada suara tidak berubah. Penonton lain menilai toko dari cara kamu merespons.</li>
  <li><b>Akui dan arahkan.</b> "Maaf ya, Kak. Boleh dibantu lewat chat toko dengan nomor pesanannya, tim kami cek langsung."</li>
  <li><b>Jangan berdebat di live</b> dan jangan menjelaskan panjang lebar siapa yang salah.</li>
  <li><b>Kembali ke produk</b> dalam sepuluh detik.</li>
</ol>
<div class="note">Kalau kamu ragu apakah suatu kalimat boleh diucapkan, jangan diucapkan. Tanyakan ke atasan setelah live.</div>
`,
    cek: {
      q: "Seorang penonton marah di komentar karena pesanannya belum sampai. Respons yang tepat?",
      o: [
        "Minta maaf dengan tenang, arahkan ke chat toko dengan nomor pesanan, lalu kembali ke produk",
        "Jelaskan panjang lebar di live bahwa itu kesalahan kurir sampai penonton itu puas",
        "Balas dengan nada tegas supaya penonton lain tahu toko tidak bersalah dalam hal ini",
      ],
      a: 0,
      why: "Keluhan pesanan diselesaikan lewat chat toko. Di live, cukup tunjukkan sikap tenang dan peduli, lalu kembali menjual.",
    },
  },

  // ------------------------------------------------------------------ 14
  {
    id: "m14",
    no: 14,
    judul: "Rubrik host dan evaluasi shift",
    ringkas: "Sepuluh hal yang dinilai dari rekaman live, dan cara memperbaiki diri satu hal setiap hari.",
    minDetik: 90,
    html: `
<p class="lead-p">Host yang berkembang bukan yang paling berbakat, tetapi yang rutin menilai rekamannya sendiri. Rubrik di bawah dipakai untuk menilai rekaman live. Setiap butir bernilai 0, 1, atau 2. Nilai penuh 20.</p>

<table class="rubrik">
  <tr><th>#</th><th>Yang dinilai</th><th>Nilai 2 kalau</th></tr>
  <tr><td>1</td><td>Pembuka</td><td>Dalam 10 detik pertama sudah ada hook dan produk di tangan.</td></tr>
  <tr><td>2</td><td>Tidak ada jeda</td><td>Tidak pernah diam lebih dari 10 detik selama shift.</td></tr>
  <tr><td>3</td><td>Produk prioritas</td><td>Yang dibawakan produk baru dan kurang laku. Best seller hanya saat ditanya, lalu kembali.</td></tr>
  <tr><td>4</td><td>Loop jualan</td><td>Hook, bukti, harga, ajak beli berulang kira-kira tiap 3 menit dengan sudut berbeda.</td></tr>
  <tr><td>5</td><td>Ajakan beli</td><td>Selalu menyebut nomor keranjang, ukuran, dan paket.</td></tr>
  <tr><td>6</td><td>Demo</td><td>Memakai barang nyata, close-up, dan papan hitung.</td></tr>
  <tr><td>7</td><td>Melayani penonton</td><td>Penonton baru disapa dengan nama dan ditanya acara serta jumlahnya.</td></tr>
  <tr><td>8</td><td>Menjawab</td><td>Pola ulangi, jawab dengan bukti, ajak checkout.</td></tr>
  <tr><td>9</td><td>Menaikkan pesanan</td><td>Menawarkan tamu + 10%, naik ukuran, atau produk pasangan dengan alasan.</td></tr>
  <tr><td>10</td><td>Disiplin &amp; aturan</td><td>Tanpa HP pribadi, tanpa ngobrol di luar jualan, tanpa pelanggaran platform.</td></tr>
</table>

<h3>Setelah setiap shift</h3>
<ol class="check">
  <li><b>Catat angka</b>: durasi, penonton, klik produk, pesanan, omzet, produk prioritas yang terjual.</li>
  <li><b>Catat 3 pertanyaan</b> yang paling sering muncul. Itu bahan hook dan kartu produk berikutnya.</li>
  <li><b>Tonton ulang 10 menit rekamanmu</b>, pilih bagian yang sepi. Nilai dengan rubrik di atas.</li>
  <li><b>Pilih satu butir</b> yang nilainya paling rendah. Itu fokus perbaikan di shift berikutnya.</li>
  <li><b>Laporkan kendala</b>: stok habis, sampel kurang, harga tidak sesuai, pertanyaan soal produk baru.</li>
  <li><b>Rapikan meja</b> dan kartu produk untuk host berikutnya.</li>
</ol>
<div class="note">Satu perbaikan kecil setiap shift lebih berguna daripada sepuluh rencana. Dalam sebulan, itu berarti dua puluh lebih perbaikan yang bisa dilihat di angka live kamu.</div>
<div class="note warn" style="margin-top:12px">Setelah modul ini kamu mengerjakan tes pilihan ganda: 40 soal, 30 menit, sebagian berupa kasus dan hitungan. Nilai minimal lulus 80.</div>
`,
    cek: {
      q: "Setelah shift, kamu menonton ulang 10 menit rekaman live sendiri. Bagian mana yang paling berguna untuk dinilai?",
      o: [
        "Bagian saat penonton sedang sepi, lalu pilih satu butir rubrik terendah untuk diperbaiki",
        "Bagian saat penonton paling ramai saja, karena di situ penampilan terlihat paling bagus",
        "Tidak perlu ditonton, cukup melihat jumlah pesanan yang masuk selama shift tersebut",
      ],
      a: 0,
      why: "Kualitas host paling terlihat saat sepi. Memilih satu butir untuk diperbaiki membuat kemajuan nyata dari shift ke shift.",
    },
  },
];
