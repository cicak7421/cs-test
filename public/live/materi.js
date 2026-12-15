// public/live/materi.js
// Materi training host live BagusBag Jakarta.
// Setiap modul: id, judul, ringkas, minDetik (tombol lanjut baru aktif setelah ini),
// html (isi materi), cek (1 soal latihan, langsung ada pembahasan; BUKAN soal tes akhir).
// Soal tes akhir + kunci jawabannya ada di server: api/_lib/liveQuiz.js

window.LIVE_MODULES = [
  {
    id: "m1",
    no: 1,
    judul: "Standar host BagusBag",
    ringkas: "Kenapa host menentukan omzet, dan apa yang tidak boleh terjadi saat on-air.",
    minDetik: 60,
    html: `
<figure class="fig wide"><img src="/live/img/host-setup.jpg" alt="Host live berdiri di depan meja berisi goodie bag dengan HP di tripod dan lampu" loading="lazy" /><figcaption>Kamera menyala = toko buka. Yang dilihat penonton baru pertama kali adalah kamu.</figcaption></figure>
<p class="lead-p">Lebih dari separuh penjualan TikTok Shop BagusBag datang dari live. Artinya selama kamu on-air, kamu adalah toko, etalase, sekaligus penjualnya. Kalau host diam, tokonya tutup walaupun lampunya masih menyala.</p>

<h3>Tiga hal yang dinilai dari seorang host</h3>
<div class="grid3">
  <div class="tile"><b>Energi</b><span>Suara jelas, wajah ke kamera, badan tegak. Penonton memutuskan tetap nonton atau geser dalam 3 detik.</span></div>
  <div class="tile"><b>Konsistensi</b><span>Terus jualan dari menit pertama sampai terakhir, ramai atau sepi. Bukan cuma semangat kalau ada yang komentar.</span></div>
  <div class="tile"><b>Penguasaan produk</b><span>Hafal bahan, ukuran, kegunaan, dan cara checkout. Penonton percaya pada host yang yakin.</span></div>
</div>

<h3>Dilarang selama on-air</h3>
<ul class="nope">
  <li>Main HP pribadi, nonton film atau video, scroll media sosial.</li>
  <li>Ngobrol atau gosip dengan teman di ruangan, apalagi membelakangi kamera.</li>
  <li>Diam lebih dari 10 detik, duduk lemas, atau terlihat bosan.</li>
  <li>Makan, merokok, atau meninggalkan kamera tanpa pengganti.</li>
  <li>Mengeluh di depan penonton: "sepi banget ya", "nggak ada yang beli".</li>
</ul>

<h3>Angka yang dilihat setiap selesai live</h3>
<div class="kpis">
  <div><b>Penonton</b><span>berapa orang masuk</span></div>
  <div><b>Durasi tonton</b><span>berapa lama mereka bertahan</span></div>
  <div><b>Klik keranjang</b><span>berapa yang buka produk</span></div>
  <div><b>Pesanan &amp; omzet</b><span>hasil akhirnya</span></div>
</div>
<p>Durasi tonton dan interaksi (komentar, like, share) dipakai platform untuk memutuskan apakah live kamu disebar ke lebih banyak orang. Host yang terus bicara dan mengajak interaksi akan dikirimi penonton lebih banyak. Host yang diam akan makin sepi.</p>
`,
    cek: {
      q: "Live sudah 20 menit dan penontonnya cuma 3 orang. Apa yang paling tepat?",
      o: [
        "Tetap jualan dengan putaran normal, karena penonton baru masuk setiap menit",
        "Istirahat sebentar sambil main HP sampai penonton naik lagi sendiri",
        "Bilang ke penonton bahwa live lagi sepi supaya mereka kasihan dan beli",
      ],
      a: 0,
      why: "Penonton yang masuk belakangan tidak tahu live tadi sepi. Yang mereka lihat hanya host yang sedang jualan atau host yang sedang diam.",
    },
  },

  {
    id: "m2",
    no: 2,
    judul: "Kenal produk BagusBag",
    ringkas: "Empat jenis tas, ukurannya, siapa pembelinya, dan fakta yang wajib hafal.",
    minDetik: 90,
    html: `
<p class="lead-p">Pembeli kita bukan orang yang beli satu tas untuk dirinya. Mereka membeli untuk acara, toko, atau usaha. Jadi yang dijual bukan cuma tas, tapi "acaranya jadi rapi" dan "tokonya terlihat profesional".</p>

<div class="prod-grid">
  <div class="prod">
    <img src="/live/img/sp29.webp" alt="Tas spunbond Floral Navy" loading="lazy" />
    <div class="prod-body">
      <span class="tag">Spunbond</span>
      <b>Goodie bag spunbond</b>
      <p>Bahan kain non-woven, ringan, kuat, jahitan press, bisa dipakai berulang. Motif paling banyak: floral, batik, mandala, karakter, polos.</p>
      <p class="sz">Ukuran umum: 32x27x10, 42x32x10, 47x36x10 cm</p>
      <p class="buyer">Seminar &amp; kantor, hampers, souvenir, tas belanja toko</p>
    </div>
  </div>
  <div class="prod">
    <img src="/live/img/hb05.webp" alt="Tas hologram Happy Birthday" loading="lazy" />
    <div class="prod-body">
      <span class="tag">Hologram</span>
      <b>Spunbond lapis hologram</b>
      <p>Mengkilap kalau kena cahaya dan tahan percikan air. Paling kuat dijual dengan diputar pelan di depan lampu.</p>
      <p class="sz">Ukuran umum: 20x20x10 dan 30x25x10 cm</p>
      <p class="buyer">Goodie bag ulang tahun anak, bingkisan sekolah</p>
    </div>
  </div>
  <div class="prod">
    <img src="/live/img/npb04.webp" alt="Paperbag Marble Hitam Emas" loading="lazy" />
    <div class="prod-body">
      <span class="tag">Paperbag</span>
      <b>Paper bag</b>
      <p>Kertas tebal, tali kokoh, berdiri tegak, tampilan rapi dan premium. Motif marble, floral, polos, pita.</p>
      <p class="sz">Contoh ukuran: 28x20x10 cm</p>
      <p class="buyer">Kemasan toko &amp; butik, hampers, kado, souvenir nikahan</p>
    </div>
  </div>
  <div class="prod">
    <img src="/live/img/cb1.webp" alt="Coolerbag Polos Pink" loading="lazy" />
    <div class="prod-body">
      <span class="tag">Coolerbag</span>
      <b>Cooler bag</b>
      <p>Lapisan dalam aluminium foil yang menjaga makanan dan minuman tetap dingin atau hangat lebih lama.</p>
      <p class="sz">Ukuran: 21x28x11 sampai 30x30x20 cm</p>
      <p class="buyer">Katering, frozen food, bekal, delivery, hampers</p>
    </div>
  </div>
</div>

<h3>Fakta yang wajib hafal</h3>
<table class="facts">
  <tr><th>Asal barang</th><td>Gudang sendiri di Pergudangan Arya Elang Mas, Tangerang. Dikirim ke seluruh Indonesia.</td></tr>
  <tr><th>Pilihan desain</th><td>Lebih dari 140 desain ready stock (spunbond, paperbag, coolerbag).</td></tr>
  <tr><th>Sablon logo</th><td>Bisa di spunbond, paperbag, dan coolerbag. Di website mulai Rp2.200 per warna per sisi. Detail custom ditanyakan lewat chat toko.</td></tr>
  <tr><th>Custom ukuran</th><td>Minimal 5.000 pcs per desain.</td></tr>
  <tr><th>Harga &amp; stok</th><td>Selalu ikuti yang tertulis di keranjang saat live. Jangan menyebut harga dari ingatan, harga bisa berubah.</td></tr>
</table>

<h3>Siapa yang nonton live kita</h3>
<div class="persona">
  <div><b>Ibu yang mau bikin ultah anak</b><span>butuh 20 sampai 50 tas lucu, harga per pcs penting, takut tas tidak muat snack.</span></div>
  <div><b>Panitia acara / admin kantor</b><span>butuh 100+ tas rapi untuk seminar, peduli ukuran muat map A4 dan bisa sablon logo.</span></div>
  <div><b>Pemilik toko / UMKM</b><span>belanja rutin untuk kemasan, peduli stok selalu ada dan harga grosir.</span></div>
  <div><b>Usaha katering &amp; frozen food</b><span>butuh coolerbag, peduli dinginnya tahan berapa lama dan muat berapa kotak.</span></div>
</div>
<p>Saat menjelaskan produk, selalu sebut <b>untuk siapa</b> dan <b>untuk acara apa</b>. "Ini cocok buat ultah anak, muat snack box plus botol minum" jauh lebih menjual daripada "ini tas hologram ukuran 30x25".</p>
`,
    cek: {
      q: "Penonton bertanya: \"Kak, bisa bikin ukuran custom 40x40 nggak? Butuh 300 pcs.\" Jawaban yang benar?",
      o: [
        "Custom ukuran minimal 5.000 pcs, untuk 300 pcs kakak bisa pilih ukuran ready yang paling dekat",
        "Bisa kak, berapa pun jumlahnya, nanti ukurannya kami potongkan khusus untuk kakak",
        "Tidak bisa sama sekali kak, kami cuma jual tas polos tanpa custom apa pun",
      ],
      a: 0,
      why: "Custom ukuran minimal 5.000 pcs. Untuk jumlah kecil, arahkan ke ukuran ready stock terdekat supaya penonton tetap bisa beli hari ini.",
    },
  },

  {
    id: "m3",
    no: 3,
    judul: "Persiapan 30 menit sebelum live",
    ringkas: "Meja, alat demo, HP, cahaya, stok, dan daftar hook. Live bagus dimulai sebelum tombol live ditekan.",
    minDetik: 60,
    html: `
<figure class="fig"><svg viewBox="0 0 640 360" role="img" aria-label="Denah meja live dari atas">
  <rect x="0" y="0" width="640" height="360" rx="18" fill="#F4F8FF"/>
  <rect x="90" y="150" width="460" height="150" rx="14" fill="#fff" stroke="#C9D8F2" stroke-width="2"/>
  <text x="320" y="322" text-anchor="middle" class="svg-s">Meja live (tampak atas)</text>
  <rect x="120" y="170" width="120" height="56" rx="10" fill="#1D5CF5"/><text x="180" y="196" text-anchor="middle" class="svg-w">Produk hero</text><text x="180" y="214" text-anchor="middle" class="svg-w2">semua ukuran</text>
  <rect x="260" y="170" width="120" height="56" rx="10" fill="#DCE7FF"/><text x="320" y="196" text-anchor="middle" class="svg-t">Produk ke-2 &amp; 3</text><text x="320" y="214" text-anchor="middle" class="svg-s">urut keranjang</text>
  <rect x="400" y="170" width="120" height="56" rx="10" fill="#DCE7FF"/><text x="460" y="196" text-anchor="middle" class="svg-t">Barang isi</text><text x="460" y="214" text-anchor="middle" class="svg-s">botol, map, snack</text>
  <rect x="190" y="240" width="260" height="40" rx="10" fill="#EAF7EF"/><text x="320" y="265" text-anchor="middle" class="svg-t">Meteran + kertas nomor keranjang</text>
  <rect x="290" y="40" width="60" height="70" rx="10" fill="#0F172A"/><text x="320" y="80" text-anchor="middle" class="svg-w">HP</text>
  <line x1="320" y1="110" x2="320" y2="146" stroke="#94A3B8" stroke-width="2" stroke-dasharray="5 5"/>
  <circle cx="190" cy="70" r="26" fill="#FFF7D6" stroke="#F5C542" stroke-width="2"/><text x="190" y="75" text-anchor="middle" class="svg-s">Lampu</text>
  <circle cx="450" cy="70" r="26" fill="#FFF7D6" stroke="#F5C542" stroke-width="2"/><text x="450" y="75" text-anchor="middle" class="svg-s">Lampu</text>
  <text x="560" y="80" class="svg-s">Kamera &amp; lampu</text><text x="560" y="98" class="svg-s">di depan host</text>
</svg><figcaption>Produk yang sedang dijual selalu paling dekat ke kamera. Lampu dari depan, bukan dari belakang.</figcaption></figure>

<h3>Checklist sebelum live</h3>
<ol class="check">
  <li><b>Cek keranjang.</b> Urutkan produk di keranjang sesuai rencana jualan. Catat nomor keranjang setiap produk di kertas kecil.</li>
  <li><b>Cek harga, stok, dan promo hari ini.</b> Kalau ada voucher atau diskon, pastikan sudah aktif sebelum disebut.</li>
  <li><b>Siapkan sampel.</b> Setiap produk di keranjang minimal 1 sampel per ukuran, dalam keadaan bersih dan sudah dibuka dari plastik.</li>
  <li><b>Siapkan barang isi untuk demo.</b> Botol air 1,5 liter, map atau buku A4, kotak nasi, snack, es batu atau botol dingin untuk coolerbag.</li>
  <li><b>HP dan koneksi.</b> Baterai penuh dan dicas, mode jangan ganggu, notifikasi pribadi dimatikan, sinyal atau WiFi stabil.</li>
  <li><b>Cahaya dan latar.</b> Lampu dari depan, wajah dan produk terang. Latar rapi, tidak ada tumpukan kardus berantakan.</li>
  <li><b>Siapkan 10 kalimat hook</b> (lihat modul 5) dan urutan produk 1 jam ke depan.</li>
  <li><b>Diri sendiri.</b> Pakaian rapi, sudah minum, ke toilet sebelum mulai. Jangan mulai live lalu izin pergi.</li>
</ol>
<div class="note">Live yang dimulai tanpa persiapan biasanya habis 10 menit pertama untuk mencari barang. Padahal 10 menit pertama adalah saat platform menguji apakah live kamu layak disebar.</div>
`,
    cek: {
      q: "Mana yang paling penting dicek SEBELUM menyebut diskon di live?",
      o: [
        "Diskon atau voucher itu benar sudah aktif di keranjang dan harganya sesuai",
        "Penonton sudah lebih dari 50 orang supaya diskonnya didengar banyak orang",
        "Teman satu ruangan setuju diskonnya disebut di awal atau di akhir live",
      ],
      a: 0,
      why: "Menyebut diskon yang belum aktif membuat penonton kecewa saat checkout dan bisa jadi komplain atau pelanggaran.",
    },
  },

  {
    id: "m4",
    no: 4,
    judul: "Struktur live: putaran 15 menit",
    ringkas: "Penonton datang dan pergi. Pakai putaran yang diulang supaya setiap orang dengar ajakan beli.",
    minDetik: 75,
    html: `
<p class="lead-p">Kebanyakan penonton hanya bertahan kurang dari satu menit. Jadi jangan menunggu "nanti kalau sudah ramai baru jualan". Setiap beberapa menit harus ada ajakan beli yang jelas, dan setiap 15 menit seluruh cerita diulang untuk penonton baru.</p>
<figure class="fig wide"><svg viewBox="0 0 760 230" role="img" aria-label="Putaran jualan 15 menit">
  <rect width="760" height="230" rx="18" fill="#F4F8FF"/>
  <g font-family="inherit">
    <rect x="20" y="50" width="70" height="80" rx="12" fill="#1D5CF5"/><text x="55" y="84" text-anchor="middle" class="svg-w">Hook</text><text x="55" y="104" text-anchor="middle" class="svg-w2">0:00</text>
    <rect x="98" y="50" width="110" height="80" rx="12" fill="#3B74F7"/><text x="153" y="84" text-anchor="middle" class="svg-w">Untuk siapa</text><text x="153" y="104" text-anchor="middle" class="svg-w2">0:30</text>
    <rect x="216" y="50" width="160" height="80" rx="12" fill="#5B8BF9"/><text x="296" y="84" text-anchor="middle" class="svg-w">Demo produk</text><text x="296" y="104" text-anchor="middle" class="svg-w2">2:00</text>
    <rect x="384" y="50" width="110" height="80" rx="12" fill="#0EA5E9"/><text x="439" y="84" text-anchor="middle" class="svg-w">Harga &amp; paket</text><text x="439" y="104" text-anchor="middle" class="svg-w2">5:00</text>
    <rect x="502" y="50" width="90" height="80" rx="12" fill="#16A34A"/><text x="547" y="84" text-anchor="middle" class="svg-w">Ajak beli</text><text x="547" y="104" text-anchor="middle" class="svg-w2">7:00</text>
    <rect x="600" y="50" width="140" height="80" rx="12" fill="#0F172A"/><text x="670" y="84" text-anchor="middle" class="svg-w">Komentar + rekap</text><text x="670" y="104" text-anchor="middle" class="svg-w2">8:00 - 15:00</text>
  </g>
  <path d="M670 140 C 670 200, 55 200, 55 140" fill="none" stroke="#94A3B8" stroke-width="2" stroke-dasharray="6 6" marker-end="url(#ar)"/>
  <defs><marker id="ar" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0 L10 5 L0 10z" fill="#94A3B8"/></marker></defs>
  <text x="380" y="215" text-anchor="middle" class="svg-s">Ulangi dengan produk berikutnya, atau produk yang sama dengan hook berbeda</text>
  <text x="20" y="32" class="svg-t">Satu putaran = satu produk utama, kurang lebih 15 menit</text>
</svg></figure>

<h3>Isi setiap tahap</h3>
<table class="facts">
  <tr><th>Hook (30 detik)</th><td>Kalimat yang menahan jempol. Produk sudah di tangan dan dekat ke kamera.</td></tr>
  <tr><th>Untuk siapa</th><td>Sebut acara atau usaha yang cocok: ultah anak, seminar, toko, katering.</td></tr>
  <tr><th>Demo</th><td>Tunjukkan ukuran, isi, kekuatan, detail bahan (modul 6).</td></tr>
  <tr><th>Harga &amp; paket</th><td>Sebut harga sesuai keranjang, hitung per pcs, tawarkan paket isi lebih banyak.</td></tr>
  <tr><th>Ajak beli</th><td>Langkah checkout persis: "klik keranjang kuning, nomor 3, pilih ukuran, pilih paket, checkout".</td></tr>
  <tr><th>Komentar + rekap</th><td>Jawab pertanyaan, sapa yang checkout, lalu rekap singkat untuk penonton baru sebelum pindah produk.</td></tr>
</table>

<h3>Produk mana yang dibawakan</h3>
<div class="rule-box">
  <b>Aturan BagusBag:</b> live dipakai untuk memperkenalkan <b>produk baru</b> dan <b>produk yang kurang laku</b>. Produk best seller sudah laku sendiri, jadi <b>tidak perlu diperkenalkan terus-menerus</b>.
</div>
<ul class="yes">
  <li><b>Prioritas putaran</b>: produk baru masuk, lalu produk yang penjualannya masih pelan. Tanyakan ke atasan daftar produk prioritas hari itu sebelum live.</li>
  <li><b>Best seller hanya di-spill kalau ditanya.</b> Kalau ada penonton yang menanyakan produk best seller, tunjukkan sebentar: jawab pertanyaannya, sebut nomor keranjangnya, ajak checkout.</li>
  <li><b>Setelah itu kembali</b> ke produk baru atau produk kurang laku di etalase lain. Jangan keterusan membahas best seller.</li>
  <li>Gilir 3 sampai 4 produk prioritas bergantian supaya penonton yang sudah lama tidak bosan.</li>
  <li>Pin produk yang sedang dibahas di keranjang. Jangan membahas produk A tapi yang terpin produk B.</li>
  <li>Aturan minimal: <b>setiap 3 sampai 5 menit ada ajakan beli</b>, setiap 10 sampai 15 menit ada rekap.</li>
</ul>
`,
    cek2: {
      q: "Penonton tanya soal tas best seller yang tidak sedang dibahas. Apa yang kamu lakukan?",
      o: [
        "Spill sebentar: jawab, sebut nomor keranjang, ajak checkout, lalu kembali ke produk prioritas",
        "Bilang best seller tidak dibahas hari ini dan minta penonton mencarinya sendiri di keranjang",
        "Ganti putaran ke best seller itu sampai akhir live karena terbukti paling banyak yang minat",
      ],
      a: 0,
      why: "Pertanyaan penonton tetap dilayani, tapi best seller sudah laku sendiri. Fokus live tetap produk baru dan produk yang kurang laku.",
    },
    cek: {
      q: "Kenapa ajakan beli harus diulang setiap beberapa menit, padahal sudah disebut di awal?",
      o: [
        "Karena penonton terus berganti dan yang baru masuk belum pernah dengar ajakannya",
        "Karena platform mewajibkan host mengulang kalimat yang sama setiap tiga menit",
        "Karena penonton lama biasanya lupa harga yang disebut lima menit sebelumnya",
      ],
      a: 0,
      why: "Mayoritas penonton datang dan pergi dalam hitungan detik sampai menit. Ajakan beli yang diulang memastikan setiap orang sempat mendengarnya.",
    },
  },

  {
    id: "m5",
    no: 5,
    judul: "Hook: 3 detik pertama",
    ringkas: "Cara membuka live dan membuka setiap putaran supaya penonton tidak geser.",
    minDetik: 60,
    html: `
<p class="lead-p">Penonton masuk dari halaman For You atau beranda live sambil scroll. Dalam 3 detik mereka memutuskan berhenti atau lanjut. Hook yang bagus selalu: <b>produk terlihat</b>, <b>menyebut masalah atau acara</b>, dan <b>memancing rasa penasaran</b>.</p>

<div class="vs">
  <div class="vs-bad"><b>Pembuka lemah</b>
    <ul><li>"Halo halo, tes tes, kedengeran nggak?"</li><li>"Ya, selamat siang semuanya, hari ini kita live lagi ya..."</li><li>"Sepi ya, belum ada yang masuk."</li><li>Host belum pegang produk, kamera masih menyorot meja kosong.</li></ul>
  </div>
  <div class="vs-good"><b>Pembuka kuat</b>
    <ul><li>"Bikin ultah anak minggu depan? Ini goodie bag hologramnya, muat snack box plus botol, harganya cuma tiga ribuan!"</li><li>"Panitia seminar, merapat! Tas ini muat map A4 dan bisa disablon logo kantor."</li><li>"Coba lihat, botol 1,5 liter saya masukin dan saya angkat... kuat kan?"</li><li>"Yang jualan frozen food, cooler bag ini menjaga es tetap dingin, saya buktikan sekarang."</li></ul>
  </div>
</div>

<h3>Rumus hook</h3>
<div class="formula"><span>Sapaan ke target</span><i>+</i><span>Masalah / acara</span><i>+</i><span>Bukti atau angka</span></div>
<p>Contoh: "<b>Bunda yang mau bikin ultah anak</b>, <b>bingung cari goodie bag yang lucu tapi muat banyak</b>? <b>Ini isinya saya tunjukin sekarang</b>."</p>

<h3>Bank hook siap pakai</h3>
<ul class="yes">
  <li>"Jangan geser dulu, tas tiga ribuan tapi kuat angkat botol satu setengah liter. Saya buktikan."</li>
  <li>"Yang punya toko baju, paper bag ini bikin belanjaan pelanggan kelihatan mahal."</li>
  <li>"Lima puluh anak, lima puluh tas, budget di bawah dua ratus ribu. Bisa? Bisa, ini caranya."</li>
  <li>"Hampers Natal dan Tahun Baru tinggal sebentar lagi, ini desain baru yang baru masuk gudang minggu ini."</li>
  <li>"Pilih mana, yang pink atau yang navy? Ketik 1 atau 2 di komentar!"</li>
</ul>
<div class="note">Hook dipakai bukan hanya di awal live, tapi di <b>awal setiap putaran</b> dan setiap kali penonton baru masuk banyak. Gunakan hook berbeda supaya penonton lama tidak bosan.</div>
`,
    cek: {
      q: "Pembuka live mana yang paling kuat?",
      o: [
        "\"Bunda yang mau bikin ultah anak, tas hologram ini muat snack box plus botol, lihat nih\"",
        "\"Halo semuanya, selamat siang, kita mulai live dulu ya, tunggu teman-teman masuk\"",
        "\"Tes, tes, suaranya sudah masuk belum kak? Kalau sudah, tolong ketik di komentar\"",
      ],
      a: 0,
      why: "Hook yang kuat langsung menyebut target, acara, dan menunjukkan produk. Pembuka basa-basi membuat penonton geser sebelum tahu kamu jualan apa.",
    },
  },

  {
    id: "m6",
    no: 6,
    judul: "Demo produk yang bikin orang checkout",
    ringkas: "Penonton tidak bisa memegang tas. Tugasmu membuat mereka merasa sedang memegangnya.",
    minDetik: 90,
    html: `
<figure class="fig wide"><img src="/live/img/demo-isi.jpg" alt="Tangan host memasukkan botol dan snack ke dalam goodie bag di depan kamera" loading="lazy" /><figcaption>Demo isi: masukkan barang nyata, lalu angkat tasnya di depan kamera.</figcaption></figure>
<p class="lead-p">Kalimat "bahannya tebal kok kak" tidak membuktikan apa-apa. Penonton percaya pada apa yang mereka <b>lihat</b>. Setiap produk punya demo andalan.</p>

<div class="demo-grid">
  <div class="demo"><b>1. Demo ukuran</b><span>Bandingkan dengan benda yang semua orang tahu: map A4, kotak nasi, botol 1,5 liter. Tempelkan meteran di depan kamera dan sebut angkanya.</span></div>
  <div class="demo"><b>2. Demo isi</b><span>Masukkan barang nyata satu per satu sambil dihitung: "snack box, botol, buku mewarnai, masih muat."</span></div>
  <div class="demo"><b>3. Demo kekuatan</b><span>Isi tas lalu angkat dari talinya, goyangkan sedikit. Tarik tali dan tunjukkan jahitan tidak lepas.</span></div>
  <div class="demo"><b>4. Close-up detail</b><span>Dekatkan tas 15 sampai 20 cm dari kamera, tahan 3 detik. Tunjukkan jahitan, tekstur bahan, motif, tali.</span></div>
  <div class="demo"><b>5. Demo coolerbag</b><span>Buka dan tunjukkan lapisan foil di dalam. Masukkan botol dingin atau es batu, sebut kegunaannya untuk katering dan frozen food.</span></div>
  <div class="demo"><b>6. Demo hologram &amp; paperbag</b><span>Hologram: putar pelan di depan lampu sampai berkilau. Paperbag: berdirikan di meja, tunjukkan tegak dan rapi.</span></div>
</div>

<h3>Cara bicara saat demo</h3>
<ul class="yes">
  <li><b>Sebut apa yang kamu lakukan</b>: "Sekarang saya masukkan botol satu setengah liter... saya angkat... lihat, talinya aman."</li>
  <li><b>Pakai kata yang bisa dirasakan</b>: tebal, kaku, halus, mengkilap, dingin, tegak, rapi.</li>
  <li><b>Hubungkan ke acara pembeli</b>: "Jadi buat ultah anak, snack sama botol minumnya masuk semua, nggak perlu plastik tambahan."</li>
  <li><b>Bandingkan ukuran</b> dengan menaruh dua ukuran bersebelahan supaya penonton bisa memilih.</li>
</ul>
<div class="vs">
  <div class="vs-bad"><b>Kesalahan demo</b><ul><li>Tas dipegang jauh dari kamera atau terlipat.</li><li>Kamera goyang, produk keluar frame.</li><li>Demo kekuatan dengan tas kosong.</li><li>Mengklaim "anti air 100%" atau "tidak akan robek" tanpa bukti.</li></ul></div>
  <div class="vs-good"><b>Demo yang benar</b><ul><li>Tas dibuka penuh, menghadap kamera.</li><li>Gerakan pelan, tahan 3 detik di setiap detail.</li><li>Isi dengan barang nyata sebelum diangkat.</li><li>Klaim sesuai deskripsi produk: "tahan percikan air", bukan "anti air".</li></ul></div>
</div>
`,
    cek: {
      q: "Penonton komentar \"tipis nggak kak bahannya?\". Respon terbaik?",
      o: [
        "Ulang pertanyaannya, lalu dekatkan tas ke kamera, isi dengan botol, dan angkat",
        "Jawab singkat \"tebal kok kak, dijamin\" lalu langsung lanjut ke produk berikutnya",
        "Minta penonton membaca deskripsi produk di keranjang sendiri karena sudah lengkap",
      ],
      a: 0,
      why: "Keraguan soal kualitas dijawab dengan bukti visual. Mengulang pertanyaan juga membuat penonton lain yang punya keraguan sama ikut mendengar jawabannya.",
    },
  },

  {
    id: "m7",
    no: 7,
    judul: "Saat live ramai",
    ringkas: "Banyak penonton bukan berarti banyak pesanan. Kendalikan arus komentar dan arahkan ke checkout.",
    minDetik: 60,
    html: `
<p class="lead-p">Saat live ramai, kesalahan paling umum adalah host larut membalas basa-basi, lupa ajakan beli, atau panik pindah-pindah produk. Ramai adalah kesempatan terbaik, jadi semua tenaga diarahkan ke pesanan.</p>

<h3>Prioritas membalas komentar</h3>
<ol class="check">
  <li><b>Pertanyaan pembeli</b>: ukuran, harga, stok, cara pesan, ongkir. Ini orang yang sudah dekat ke checkout.</li>
  <li><b>Konfirmasi pesanan</b>: "Terima kasih Kak Rina sudah checkout paket 50!" Ini bukti sosial untuk penonton lain.</li>
  <li><b>Sapaan dan pujian</b>: balas singkat dengan menyebut nama, lalu kembali ke produk.</li>
</ol>

<h3>Teknik saat ramai</h3>
<ul class="yes">
  <li><b>Ulangi pertanyaan sebelum menjawab</b>: "Kak Dimas tanya, muat map A4 nggak? Muat kak, saya tunjukkan." Penonton lain dengar pertanyaan dan jawabannya.</li>
  <li><b>Pin komentar penting</b> atau pin produk yang sedang ramai ditanyakan.</li>
  <li><b>Jangan pindah produk</b> kalau masih banyak yang bertanya soal produk itu. Tahan sampai pertanyaannya mereda.</li>
  <li><b>Buat antrian</b>: "Yang mau yang navy ketik N, yang pink ketik P, saya cek stoknya satu-satu."</li>
  <li><b>Urgensi yang jujur</b>: sebut stok sesuai angka di keranjang. "Ukuran 30x25 tinggal 120, kemarin habis dalam dua hari." Jangan mengarang stok.</li>
  <li><b>Rekap tiap 5 menit</b>: penonton baru masuk terus, ringkas lagi produk, harga, dan nomor keranjang.</li>
  <li><b>Ajak follow dan share</b> saat ramai, supaya penonton ini bisa kembali di live berikutnya.</li>
</ul>
<div class="note">Kalau komentar terlalu cepat, jangan coba menjawab semuanya. Pilih pertanyaan yang paling banyak ditanyakan, jawab sekali dengan jelas untuk semua orang.</div>
`,
    cek: {
      q: "Live sedang ramai, banyak yang tanya stok ukuran besar produk yang sedang dibahas. Rencana kamu mau pindah ke produk berikutnya. Sebaiknya?",
      o: [
        "Tahan dulu di produk ini, jawab soal stok dan ukuran, ajak checkout, baru pindah",
        "Tetap pindah sesuai jadwal supaya semua produk di keranjang kebagian dibahas",
        "Minta penonton menunggu sampai live berikutnya untuk pertanyaan soal stok",
      ],
      a: 0,
      why: "Orang yang bertanya stok adalah calon pembeli. Pindah produk saat mereka masih bertanya sama dengan meninggalkan pembeli di depan kasir.",
    },
  },

  {
    id: "m8",
    no: 8,
    judul: "Saat live sepi",
    ringkas: "Sepi bukan alasan berhenti jualan. Justru di sini host terlihat profesional atau tidak.",
    minDetik: 90,
    html: `
<figure class="fig"><svg viewBox="0 0 640 250" role="img" aria-label="Lingkaran live sepi">
  <rect width="640" height="250" rx="18" fill="#F4F8FF"/>
  <text x="160" y="34" text-anchor="middle" class="svg-t">Host diam saat sepi</text>
  <text x="480" y="34" text-anchor="middle" class="svg-t">Host tetap jualan saat sepi</text>
  <g><rect x="40" y="52" width="240" height="40" rx="10" fill="#FDE7E8"/><text x="160" y="77" text-anchor="middle" class="svg-s">Host diam / main HP</text>
  <rect x="40" y="102" width="240" height="40" rx="10" fill="#FDE7E8"/><text x="160" y="127" text-anchor="middle" class="svg-s">Penonton baru langsung geser</text>
  <rect x="40" y="152" width="240" height="40" rx="10" fill="#FDE7E8"/><text x="160" y="177" text-anchor="middle" class="svg-s">Durasi tonton turun</text>
  <rect x="40" y="202" width="240" height="40" rx="10" fill="#E5484D"/><text x="160" y="227" text-anchor="middle" class="svg-w">Platform kirim lebih sedikit penonton</text></g>
  <g><rect x="360" y="52" width="240" height="40" rx="10" fill="#E6F0FF"/><text x="480" y="77" text-anchor="middle" class="svg-s">Host aktif, demo, bertanya</text>
  <rect x="360" y="102" width="240" height="40" rx="10" fill="#E6F0FF"/><text x="480" y="127" text-anchor="middle" class="svg-s">Penonton baru bertahan lebih lama</text>
  <rect x="360" y="152" width="240" height="40" rx="10" fill="#E6F0FF"/><text x="480" y="177" text-anchor="middle" class="svg-s">Muncul komentar dan like</text>
  <rect x="360" y="202" width="240" height="40" rx="10" fill="#1D5CF5"/><text x="480" y="227" text-anchor="middle" class="svg-w">Platform kirim lebih banyak penonton</text></g>
</svg><figcaption>Live sepi yang hidup akan diberi penonton. Live sepi yang mati akan makin sepi.</figcaption></figure>

<h3>Apa yang dilakukan saat sepi</h3>
<ul class="yes">
  <li><b>Bicara seperti ke satu orang nyata.</b> Bayangkan ada satu ibu yang sedang cari goodie bag ultah anaknya. Jelaskan ke dia.</li>
  <li><b>Sapa setiap orang yang masuk dalam 3 detik</b>, sebut namanya. Saat sepi, satu penonton sangat berharga.</li>
  <li><b>Ajukan pertanyaan yang gampang dijawab</b>: "Ketik A kalau buat ultah, B kalau buat seminar." "Pink atau navy?"</li>
  <li><b>Pakai waktu untuk demo paling detail</b>: ukur, isi, angkat, close-up jahitan. Saat ramai, demo selengkap ini sering tidak sempat.</li>
  <li><b>Konten edukasi</b>: "3 kesalahan memilih goodie bag ultah", "cara hitung butuh berapa tas untuk seminar 100 orang".</li>
  <li><b>Ganti visual setiap 2 sampai 3 menit</b>: ambil produk lain, ganti ukuran, berdiri, dekatkan ke kamera. Layar yang bergerak menahan penonton.</li>
  <li><b>Tetap jalankan putaran dan tetap ajak beli</b>. Satu pembeli yang checkout saat sepi tetap pesanan.</li>
</ul>

<h3>Kalimat saat sepi</h3>
<div class="vs">
  <div class="vs-bad"><b>Jangan</b><ul><li>"Sepi banget ya hari ini."</li><li>"Nggak ada yang beli nih."</li><li>"Tunggu ramai dulu baru saya jelasin."</li><li>Diam sambil menunggu komentar.</li></ul></div>
  <div class="vs-good"><b>Lakukan</b><ul><li>"Halo Kak Sari, baru masuk ya? Lagi cari buat acara apa kak?"</li><li>"Saya tunjukin dulu isinya, nanti kakak bisa bayangin buat acara kakak."</li><li>"Yang nonton dari tadi, ketik 1 kalau mau saya bandingin ukuran kecil dan besarnya."</li></ul></div>
</div>
<div class="note">Ukuran host yang baik bukan seberapa seru dia saat ramai, tapi seberapa konsisten dia saat sepi. Atasan bisa melihat rekaman live kapan pun.</div>
`,
    cek: {
      q: "Live sepi, ada 1 penonton baru bernama Dewi masuk. Apa yang kamu lakukan?",
      o: [
        "Sapa namanya dalam 3 detik, tanya acaranya, lalu tunjukkan produk yang cocok",
        "Tunggu Dewi komentar dulu, baru disapa supaya tidak terkesan memaksa dia",
        "Lanjutkan saja yang sedang dibicarakan, satu penonton belum perlu disapa",
      ],
      a: 0,
      why: "Saat sepi, setiap penonton berharga. Disapa dengan nama dan ditanya kebutuhannya membuat orang bertahan dan merasa dilayani.",
    },
  },

  {
    id: "m9",
    no: 9,
    judul: "Menjawab pertanyaan & keberatan",
    ringkas: "Pola Dengar, Ulangi, Jawab, Ajak. Plus jawaban untuk keberatan yang paling sering muncul.",
    minDetik: 75,
    html: `
<div class="formula"><span>Dengar</span><i>&rarr;</i><span>Ulangi pertanyaannya</span><i>&rarr;</i><span>Jawab dengan bukti</span><i>&rarr;</i><span>Ajak checkout</span></div>
<p>Contoh: "Kak Lia tanya, ukuran 20x20 muat snack box nggak? <i>(ulangi)</i> Muat kak, saya masukin nih, plus botol 330 ml juga masih masuk. <i>(bukti)</i> Kalau buat ultah anak pas banget, keranjang nomor 2, pilih yang 20x20. <i>(ajak)</i>"</p>

<h3>Keberatan yang sering muncul</h3>
<table class="facts obj">
  <tr><th>"Mahal kak"</th><td>Hitung per pcs dan bandingkan dengan nilainya. "Per tas cuma tiga ribuan, sudah bisa dipakai ulang dan bikin acara terlihat rapi." Tawarkan ukuran lebih kecil atau paket isi banyak yang per pcs-nya lebih hemat.</td></tr>
  <tr><th>"Ongkirnya mahal"</th><td>Beli sekaligus dalam paket, ongkirnya dibagi ke banyak tas jadi per tas jauh lebih ringan. Cek voucher gratis ongkir yang tersedia di platform saat checkout.</td></tr>
  <tr><th>"Bahannya tipis nggak?"</th><td>Jangan hanya bilang tebal. Demo: dekatkan ke kamera, isi, angkat, tarik talinya.</td></tr>
  <tr><th>"Bisa sablon logo?"</th><td>Bisa untuk spunbond, paperbag, dan coolerbag (kecuali desain tertentu seperti hologram motif). Minta penonton kirim detailnya lewat <b>chat toko</b> di aplikasi.</td></tr>
  <tr><th>"Ready kak?"</th><td>Lihat stok di keranjang dan sebut angkanya. Jangan menjawab "ready semua" kalau belum cek.</td></tr>
  <tr><th>"Kapan sampai?"</th><td>Dikirim dari gudang Tangerang, estimasi sampai mengikuti kurir yang dipilih saat checkout. Jangan menjanjikan tanggal pasti.</td></tr>
  <tr><th>"Bisa COD / bayar di tempat?"</th><td>Arahkan untuk melihat pilihan pembayaran yang muncul saat checkout. Jangan menjanjikan metode yang belum tentu tersedia.</td></tr>
  <tr><th>"Nanti saja deh"</th><td>Tanya tanggal acaranya. Ingatkan stok desain yang dia suka bisa habis, dan tawarkan masukkan ke keranjang dulu supaya tidak lupa.</td></tr>
</table>
<div class="note warn"><b>Jangan pernah</b> menyebut nomor WhatsApp, Instagram, atau link luar di live, dan jangan mengajak transaksi di luar aplikasi. Ini pelanggaran aturan platform dan live bisa diputus atau akun kena sanksi. Semua pertanyaan custom diarahkan ke <b>chat toko</b>.</div>
`,
    cek: {
      q: "Penonton minta: \"Kak, kasih nomor WA dong, mau order sablon 1.000 pcs.\" Jawaban yang benar?",
      o: [
        "\"Siap kak, bisa banget, langsung chat toko di aplikasi ya, tim kami bantu hitungkan\"",
        "\"Siap kak, nomor WA kami 0882 sekian, langsung chat saja ke nomor itu ya kak\"",
        "\"Maaf kak, untuk 1.000 pcs kami tidak bisa terima, maksimal beli di keranjang saja\"",
      ],
      a: 0,
      why: "Menyebut nomor WA atau mengajak transaksi di luar aplikasi melanggar aturan platform. Pesanan besar tetap diterima, arahkan lewat chat toko.",
    },
  },

  {
    id: "m10",
    no: 10,
    judul: "Closing, paket & grosir",
    ringkas: "Ubah penonton yang tertarik jadi pembeli, dan naikkan jumlah belanjanya.",
    minDetik: 75,
    html: `
<figure class="fig"><svg viewBox="0 0 640 210" role="img" aria-label="Langkah checkout yang disebut host">
  <rect width="640" height="210" rx="18" fill="#F4F8FF"/>
  <text x="24" y="34" class="svg-t">Sebut langkahnya persis seperti yang dilihat penonton</text>
  <g>
    <rect x="24" y="56" width="132" height="110" rx="14" fill="#fff" stroke="#C9D8F2"/><circle cx="90" cy="92" r="18" fill="#F5C542"/><text x="90" y="98" text-anchor="middle" class="svg-t">1</text><text x="90" y="136" text-anchor="middle" class="svg-s">Klik keranjang</text><text x="90" y="153" text-anchor="middle" class="svg-s">kuning</text>
    <rect x="176" y="56" width="132" height="110" rx="14" fill="#fff" stroke="#C9D8F2"/><circle cx="242" cy="92" r="18" fill="#1D5CF5"/><text x="242" y="98" text-anchor="middle" class="svg-w">2</text><text x="242" y="136" text-anchor="middle" class="svg-s">Pilih produk</text><text x="242" y="153" text-anchor="middle" class="svg-s">nomor 3</text>
    <rect x="328" y="56" width="132" height="110" rx="14" fill="#fff" stroke="#C9D8F2"/><circle cx="394" cy="92" r="18" fill="#1D5CF5"/><text x="394" y="98" text-anchor="middle" class="svg-w">3</text><text x="394" y="136" text-anchor="middle" class="svg-s">Pilih ukuran</text><text x="394" y="153" text-anchor="middle" class="svg-s">dan paket</text>
    <rect x="480" y="56" width="132" height="110" rx="14" fill="#fff" stroke="#C9D8F2"/><circle cx="546" cy="92" r="18" fill="#16A34A"/><text x="546" y="98" text-anchor="middle" class="svg-w">4</text><text x="546" y="136" text-anchor="middle" class="svg-s">Checkout</text><text x="546" y="153" text-anchor="middle" class="svg-s">&amp; bayar</text>
  </g>
  <text x="320" y="194" text-anchor="middle" class="svg-s">"Klik keranjang kuning, produk nomor 3, pilih ukuran 30x25, pilih paket isi 50, checkout."</text>
</svg></figure>

<h3>Teknik closing</h3>
<ul class="yes">
  <li><b>Ajakan yang spesifik.</b> Bukan "silakan diorder ya", tapi nomor keranjang, ukuran, paket, dan tombolnya.</li>
  <li><b>Hitung per pcs dalam paket.</b> "Paket isi 50, jadi per tasnya cuma sekian. Lebih hemat daripada beli satuan."</li>
  <li><b>Naikkan jumlah dengan alasan.</b> "Butuh 40 untuk ultah? Ambil paket 50, sisanya buat cadangan kalau ada tamu tambahan atau buat guru dan wali kelas."</li>
  <li><b>Tawarkan pasangan.</b> Paperbag untuk hampers sekalian, coolerbag untuk katering acaranya.</li>
  <li><b>Sebut nama yang checkout.</b> "Terima kasih Kak Rina, paket 50 hologram sudah masuk!" Penonton lain jadi yakin.</li>
  <li><b>Deadline harus benar.</b> Hanya sebut "promo sampai jam 9" kalau memang sampai jam 9.</li>
</ul>

<h3>Bicara dengan pembeli grosir</h3>
<p>Reseller, toko, dan panitia besar belanja dalam jumlah ratusan sampai ribuan. Mereka peduli tiga hal: <b>stok aman</b>, <b>harga per pcs</b>, dan <b>bisa repeat order</b>.</p>
<ul class="yes">
  <li>Sebut bahwa barang dikirim dari gudang sendiri di Tangerang dan ada lebih dari 140 desain ready.</li>
  <li>Untuk jumlah besar, sablon logo, atau custom, arahkan ke chat toko supaya tim bisa menghitungkan. Custom ukuran minimal 5.000 pcs.</li>
  <li>Ajak follow toko supaya mereka tahu kapan live berikutnya dan stok baru.</li>
</ul>
`,
    cek: {
      q: "Ajakan beli mana yang paling efektif?",
      o: [
        "\"Klik keranjang kuning nomor 2, pilih ukuran 20x20, paket isi 50, lalu checkout\"",
        "\"Silakan diorder ya kak, barangnya bagus-bagus dan lengkap di keranjang kami\"",
        "\"Yang minat bisa langsung cek-cek dulu ya kak, nanti kalau cocok baru beli\"",
      ],
      a: 0,
      why: "Ajakan yang menyebut langkah persis membuat penonton tidak bingung. Ajakan umum mudah diabaikan.",
    },
  },

  {
    id: "m11",
    no: 11,
    judul: "Aturan platform, etika & evaluasi",
    ringkas: "Yang bisa membuat live diputus atau akun kena sanksi, dan cara evaluasi setelah live.",
    minDetik: 60,
    html: `
<h3>Pelanggaran yang harus dihindari</h3>
<ul class="nope">
  <li>Menyebut nomor WhatsApp, media sosial lain, link luar, atau mengajak transaksi di luar aplikasi.</li>
  <li>Klaim yang tidak benar: "anti air 100%", "paling murah se-Indonesia", "pasti sampai besok".</li>
  <li>Stok atau hitung mundur palsu: "tinggal 3!" padahal stok ratusan.</li>
  <li>Kata kasar, membalas komentar dengan marah, menjelekkan toko lain.</li>
  <li>Membacakan alamat, nomor HP, atau data pribadi pembeli.</li>
  <li>Memutar lagu sembarangan dari HP. Lagu berhak cipta bisa membuat live dibisukan atau kena pelanggaran.</li>
  <li>Makan, merokok, atau berpakaian tidak rapi di depan kamera.</li>
</ul>

<h3>Menghadapi komentar negatif</h3>
<p>Tetap tenang dan sopan. Kalau ada keluhan pesanan, jawab: "Maaf ya kak, boleh dibantu lewat chat toko dengan nomor pesanannya, tim kami cek langsung." Jangan berdebat di live, lalu kembali ke produk.</p>

<h3>Setelah live selesai</h3>
<ol class="check">
  <li>Catat: durasi live, jumlah penonton, pesanan, omzet, dan produk paling laku.</li>
  <li>Catat 3 pertanyaan yang paling sering muncul. Ini bahan hook dan jawaban untuk live berikutnya.</li>
  <li>Catat kendala: stok habis, sampel kurang, sinyal putus, harga tidak sesuai.</li>
  <li>Pilih <b>satu hal</b> yang mau diperbaiki di live berikutnya. Satu perbaikan kecil setiap hari lebih berguna daripada sepuluh rencana.</li>
  <li>Rapikan sampel dan meja supaya host berikutnya bisa langsung mulai.</li>
</ol>
<div class="note">Selesai materi ini kamu akan mengerjakan tes pilihan ganda. Nilai minimal lulus 80. Kalau belum lulus, baca ulang materinya lalu ulangi tes.</div>
`,
    cek: {
      q: "Ada penonton marah di komentar karena pesanannya belum sampai. Respon yang tepat?",
      o: [
        "Minta maaf dengan sopan, arahkan ke chat toko dengan nomor pesanan, lalu lanjut jualan",
        "Jelaskan panjang lebar di live bahwa itu salah kurir sampai penontonnya puas",
        "Hapus dan blokir komentarnya supaya penonton lain tidak ikut membaca keluhannya",
      ],
      a: 0,
      why: "Keluhan pesanan diselesaikan lewat chat toko. Di live, cukup tunjukkan sikap sopan dan peduli, lalu kembali ke produk.",
    },
  },
];
