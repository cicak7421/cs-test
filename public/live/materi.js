// public/live/materi.js
// Materi training host live BagusBag Jakarta, level lanjut (untuk host yang sudah pernah live).
// Dasar materi:
//  - Nama metrik persis seperti di Dasbor LIVE (Seller Center, TikTok Shop by Tokopedia).
//  - 17 butir penilaian LIVE yang ditampilkan TikTok di halaman "Lihat diagnosis".
//  - Aturan BagusBag soal produk prioritas (produk baru dan kurang laku).
// Angka performa toko sengaja TIDAK ditulis di sini karena halaman ini bisa dibuka tanpa login.
// Host diminta melihat angkanya sendiri di Dasbor LIVE.
// Setiap modul: id, judul, ringkas, minDetik (tombol lanjut baru aktif setelah ini),
// html (isi materi), cek / cek2 (soal latihan dengan pembahasan; BUKAN soal tes akhir).
// Alur: semua materi dulu (tanpa soal di tengah), lalu tahap Latihan (semua cek/cek2), baru tes akhir.
// Soal tes akhir + kunci + dasar materinya ada di server: api/_lib/liveQuiz.js
// Setelah mengubah materi atau soal, jalankan: node scripts/cek-soal-materi.js

window.LIVE_MODULES = [
  // ------------------------------------------------------------------ 1
  {
    id: "m1",
    no: 1,
    judul: "Dari menemani kamera ke menjual",
    ringkas: "Angka di Dasbor LIVE menunjukkan seberapa besar hasil yang sebenarnya ada di tangan host.",
    minDetik: 100,
    html: `
<figure class="fig wide"><img src="/live/img/host-setup.jpg" alt="Host live berdiri di depan meja berisi goodie bag dengan HP di tripod dan lampu" loading="lazy" /><figcaption>Kamera menyala berarti toko buka. Yang dilihat penonton baru pertama kali adalah kamu.</figcaption></figure>
<p class="lead-p">Kamu sudah pernah live dan sudah hafal produknya. Training ini tidak mengulang dasar. Isinya disusun dari <b>angka yang tampil di Dasbor LIVE</b> dan dari <b>17 butir penilaian yang dipakai TikTok</b>, supaya yang kamu pelajari benar-benar hal yang menaikkan pesanan.</p>

<h3>Empat angka yang harus kamu lihat dulu</h3>
<p>Sebelum lanjut, minta atasan membuka Dasbor LIVE dari sesi live terakhirmu, lalu catat empat angka ini di kertas.</p>
<div class="kpis">
  <div><b>Tayangan</b><span>berapa kali orang masuk ke live</span></div>
  <div><b>Durasi menonton rata-rata</b><span>berapa detik mereka bertahan</span></div>
  <div><b>Tayangan &gt;1 mnt</b><span>berapa yang bertahan lebih dari semenit</span></div>
  <div><b>Persentase pesanan</b><span>berapa persen yang membeli</span></div>
</div>
<p><b>Penontonnya ada.</b> Kamu akan melihat bahwa tayangan tetap masuk, bahkan di sesi yang berakhir tanpa pesanan. Kamu juga akan melihat bahwa durasi menonton rata-rata sangat pendek dibanding lamanya kamu menjelaskan. Yang membedakan sesi berhasil dan sesi gagal adalah apa yang terjadi setelah orang-orang itu masuk, dan itu pekerjaan host.</p>
<p>Orang tidak membuka produk dengan sendirinya. Mereka membukanya karena host menunjukkan produk, menyebut harga, dan menyebut nomor keranjang.</p>

<h3>Hitungan yang perlu kamu pegang</h3>
<div class="calc">
  <div class="calc-h">Pesanan = tayangan x persentase pesanan</div>
  <div class="calc-row"><span>Contoh: 400 tayangan x 0,5%</span><b>2 pesanan</b></div>
  <div class="calc-row"><span>Kalau persentase pesanan naik menjadi 2%: 400 x 2%</span><b>8 pesanan</b></div>
  <div class="calc-row tot"><span>Tambahan penonton yang dibutuhkan</span><b>nol</b></div>
</div>
<p>Masukkan angkamu sendiri ke rumus itu. Seluruh training ini adalah cara menaikkan persentase tersebut, ditambah satu hal lagi: nilai setiap pesanan.</p>

<h3>Kenapa santai itu mahal</h3>
<ul class="nope">
  <li><b>Penonton tidak gratis.</b> Sebagian penonton datang dari iklan yang dibayar toko. Kalau saat mereka masuk kamu sedang diam atau melihat HP, biaya itu hangus dalam beberapa detik.</li>
  <li><b>Platform mencatat.</b> TikTok menilai setiap sesi dengan 17 butir (modul 3), termasuk apakah host bersemangat, interaktif, dan apakah layar menampilkan hal yang tidak relevan.</li>
  <li><b>Rekaman tersimpan.</b> Atasan bisa menonton ulang live kapan pun, termasuk bagian ketika penonton sedang sedikit.</li>
</ul>

<h3>Standar on-air mulai sekarang</h3>
<div class="vs">
  <div class="vs-bad"><b>Tidak boleh terjadi</b>
    <ul><li>Main HP pribadi, nonton film atau video.</li><li>Ngobrol atau gosip dengan teman di ruangan.</li><li>Diam lebih dari 10 detik.</li><li>Mengeluh sepi di depan penonton.</li><li>Makan, atau meninggalkan kamera tanpa pengganti.</li></ul>
  </div>
  <div class="vs-good"><b>Selalu terjadi</b>
    <ul><li>Produk di tangan dan dekat ke kamera.</li><li>Kalimat inti diulang tiap 30 sampai 40 detik.</li><li>Setiap penonton baru disapa dan ditanya acaranya.</li><li>Yang dibawakan adalah produk prioritas hari itu.</li><li>Dasbor LIVE dicek tiap 15 menit.</li></ul>
  </div>
</div>
`,
    cek: {
      q: "Satu sesi live mendapat 600 tayangan dan persentase pesanannya 0,5%. Berapa pesanan yang terjadi, dan berapa kalau persentasenya naik menjadi 1,5%?",
      o: [
        "3 pesanan, lalu menjadi 9 pesanan tanpa tambahan penonton",
        "30 pesanan, lalu menjadi 90 pesanan tanpa tambahan penonton",
        "3 pesanan, dan tetap 3 pesanan kalau penontonnya tidak bertambah",
      ],
      a: 0,
      why: "Pesanan = tayangan x persentase pesanan. 600 x 0,5% = 3. 600 x 1,5% = 9. Penontonnya sama, yang berubah adalah persentasenya.",
    },
  },

  // ------------------------------------------------------------------ 2
  {
    id: "m2",
    no: 2,
    judul: "Baca Dasbor LIVE seperti pemilik toko",
    ringkas: "Nama angka persis seperti di layar Dasbor LIVE, artinya, dan apa yang kamu ubah ketika salah satunya jelek.",
    minDetik: 130,
    html: `
<p class="lead-p">Host berpengalaman tidak menebak. Mereka melihat angka, tahu bagian mana yang bocor, lalu mengubah cara jualannya saat itu juga. Angka di bawah memakai nama yang sama persis dengan yang tampil di <b>Dasbor LIVE</b>.</p>
<p class="small muted">Letaknya: Seller Center, menu Analitik, lalu Analitik LIVE &amp; video, lalu Detail, lalu tombol Dasbor LIVE di sesi yang sedang berjalan. Minta atasan membukakannya di laptop sebelum shift.</p>

<figure class="fig wide"><svg viewBox="0 0 760 330" role="img" aria-label="Corong penjualan live">
  <rect width="760" height="330" rx="18" fill="#F4F8FF"/>
  <text x="24" y="34" class="svg-t">Corong live: setiap tahap ada yang hilang. Tugas host memperkecil yang hilang.</text>
  <rect x="24" y="54" width="430" height="44" rx="10" fill="#0F172A"/><text x="40" y="81" class="svg-w">Impresi: cuplikan live tampil di layar orang</text>
  <rect x="54" y="106" width="370" height="44" rx="10" fill="#1D5CF5"/><text x="70" y="133" class="svg-w">Tayangan: orang mengetuk dan masuk</text>
  <rect x="84" y="158" width="310" height="44" rx="10" fill="#3B74F7"/><text x="100" y="185" class="svg-w">Tayangan &gt;1 mnt: yang bertahan</text>
  <rect x="114" y="210" width="250" height="44" rx="10" fill="#0EA5E9"/><text x="130" y="237" class="svg-w">CTR LIVE: mengetuk produk</text>
  <rect x="144" y="262" width="190" height="44" rx="10" fill="#16A34A"/><text x="160" y="289" class="svg-w">Pesanan</text>
  <text x="480" y="72" class="svg-t">Yang kamu kendalikan</text>
  <text x="480" y="90" class="svg-s">gerak, cahaya, produk dekat kamera</text>
  <text x="480" y="133" class="svg-s">hook dan kalimat inti</text>
  <text x="480" y="185" class="svg-s">demo, ganti visual, interaksi</text>
  <text x="480" y="237" class="svg-s">ajakan beli, sematkan produk</text>
  <text x="480" y="289" class="svg-s">jawab keraguan, hitung per orang</text>
</svg></figure>

<h3>Angka di Dasbor LIVE dan artinya</h3>
<table class="facts">
  <tr><th>Impresi</th><td>Berapa kali cuplikan live kamu tampil di layar orang.</td></tr>
  <tr><th>Rasio ketuk tayang</th><td>Dari yang melihat cuplikan, berapa persen mengetuk dan masuk. Biasanya hanya sebagian kecil. Mereka menilai dari beberapa detik cuplikan itu.</td></tr>
  <tr><th>Tayangan</th><td>Berapa kali orang masuk ke live.</td></tr>
  <tr><th>Durasi menonton rata-rata per tayangan</th><td>Berapa lama orang bertahan. Bandingkan angka ini dengan lamanya penjelasanmu.</td></tr>
  <tr><th>Tayangan &gt;1 mnt</th><td>Berapa tayangan yang bertahan lebih dari satu menit. Bandingkan dengan jumlah Tayangan.</td></tr>
  <tr><th>Persentase komentar, Rasio Like, Rasio Follower</th><td>Seberapa banyak penonton berinteraksi. Naik kalau host menyapa dengan nama dan mengajukan pertanyaan yang mudah dijawab.</td></tr>
  <tr><th>CTR LIVE</th><td>Berapa persen penonton mengetuk produk. Naik kalau produk disematkan, nomor keranjang disebut, dan ajakan belinya jelas.</td></tr>
  <tr><th>Persentase pesanan</th><td>Berapa persen tayangan berujung pesanan. Naik kalau keraguan soal harga, ukuran, ongkir, dan kualitas dijawab tuntas.</td></tr>
  <tr><th>GPM Sesi LIVE</th><td>Omzet per 1.000 tayangan. Merangkum semua tahap di atas, sehingga sesi sepi dan sesi ramai bisa dibandingkan secara adil.</td></tr>
</table>
<div class="note">Ini bukan teori. Di Dasbor LIVE, TikTok sendiri menulis: <b>"Mengoptimalkan metrik berikut bisa meningkatkan trafik"</b>, lalu mencantumkan antara lain durasi menonton rata-rata, Tayangan &gt;1 mnt, persentase komentar, Rasio Like, Rasio Follower, rasio ketuk tayang, CTR LIVE, persentase pesanan, dan GPM. Host yang memperbaiki angka-angka ini akan dikirimi penonton lebih banyak.</div>

<h3>Diagnosis cepat: gejala, penyebab, tindakan</h3>
<table class="diag">
  <tr><th>Gejala di Dasbor LIVE</th><th>Biasanya karena</th><th>Yang kamu lakukan sekarang</th></tr>
  <tr><td>Durasi menonton hanya puluhan detik, Tayangan &gt;1 mnt sedikit</td><td>Pembuka lemah, host diam, layar tidak berubah</td><td>Perkuat 30 detik pertama: produk di tangan, hook, kalimat inti, layar yang terus bergerak</td></tr>
  <tr><td>Persentase komentar tinggi, tapi CTR LIVE rendah</td><td>Terlalu banyak ngobrol, ajakan beli tidak ada atau tidak jelas</td><td>Kurangi ngobrol, sebut nomor keranjang, sematkan produk, ajakan beli lebih sering</td></tr>
  <tr><td>CTR LIVE tinggi, tapi persentase pesanan rendah</td><td>Ada keraguan: harga, ukuran, ongkir, atau kualitas</td><td>Tanya apa yang bikin ragu, hitung per orang, demo ulang, sebut voucher yang aktif</td></tr>
  <tr><td>Pesanan ada, tapi nilainya kecil</td><td>Pembeli hanya mengambil jumlah minimal</td><td>Tanya jumlah tamu, tawarkan paket di atasnya dan produk pasangan</td></tr>
</table>

<h3>Kebiasaan 15 menit</h3>
<ol class="check">
  <li>Setiap 15 menit, lihat Dasbor LIVE: tayangan, durasi menonton, CTR LIVE, pesanan.</li>
  <li>Cari satu tahap yang paling bocor memakai tabel di atas.</li>
  <li>Pilih <b>satu</b> tindakan dan jalankan di 15 menit berikutnya.</li>
</ol>
<p>Grafik Tren performa di Dasbor LIVE dirangkum per 5 menit. Dari situ terlihat di menit mana penonton naik dan turun, dan apa yang sedang kamu lakukan saat itu.</p>
`,
    cek: {
      q: "Di Dasbor LIVE terlihat pesanan masuk cukup sering, tetapi nilai tiap pesanan kecil. Tindakan yang paling tepat?",
      o: [
        "Tanya jumlah tamu, lalu tawarkan paket di atasnya dan produk pasangan",
        "Ganti hook pembuka dan lebih banyak bergerak supaya penonton baru masuk",
        "Lebih sering menyebut nomor keranjang supaya makin banyak yang membuka produk",
      ],
      a: 0,
      why: "Orang sudah masuk, sudah klik, dan sudah membeli. Yang bisa dinaikkan tinggal nilai pesanannya, lewat jumlah dan produk pasangan.",
    },
  },

  // ------------------------------------------------------------------ 3
  {
    id: "m3",
    no: 3,
    judul: "17 butir yang dinilai TikTok dari live kamu",
    ringkas: "TikTok memeriksa setiap sesi dengan 17 butir dan menunjukkan hasilnya di Seller Center. Ini butirnya dan artinya untuk kita.",
    minDetik: 130,
    html: `
<p class="lead-p">Setiap sesi live dinilai TikTok secara otomatis. Hasilnya ada di Seller Center, tombol <b>Lihat diagnosis</b> pada tiap sesi: butir mana yang "Sangat baik" dan butir mana yang "Perlu dioptimalkan". TikTok juga menyebut setiap butir berpengaruh ke hasil yang mana. Kutipan di bawah diambil dari halaman itu.</p>

<h3>Empat hasil yang dipantau TikTok</h3>
<div class="kpis">
  <div><b>Impresi per jam</b><span>seberapa sering live disebar</span></div>
  <div><b>Persentase kunjungan ruang</b><span>dari yang melihat, berapa yang masuk</span></div>
  <div><b>Durasi</b><span>lama siaran</span></div>
  <div><b>GPM</b><span>omzet per 1.000 tayangan</span></div>
</div>

<h3>17 butir, dikelompokkan menurut hasil yang dipengaruhinya</h3>
<table class="butir">
  <tr><th>Butir TikTok</th><th>Bunyi penilaiannya</th><th>Artinya untuk kita</th></tr>
  <tr class="grp"><td colspan="3">Memengaruhi Impresi per jam</td></tr>
  <tr><td>Tidak ada pelanggaran kebijakan</td><td>Sesi tetap menarik dengan tidak menampilkan gambar diam dan informasi yang tidak relevan.</td><td>Kamera menyorot meja kosong, host pergi, atau mengobrol hal di luar jualan ikut tercatat di butir ini.</td></tr>
  <tr><td>Konten sangat bermutu</td><td>Tidak menampilkan rekaman LIVE atau video dengan kualitas produksi rendah.</td><td>Gambar terang, suara jelas, kamera stabil.</td></tr>
  <tr><td>Memosting video teaser</td><td>Video teaser diposting sebelum LIVE.</td><td>Dikerjakan bersama atasan. Potongan live terbaikmu bisa menjadi bahannya.</td></tr>
  <tr class="grp"><td colspan="3">Memengaruhi Persentase kunjungan ruang dan Durasi</td></tr>
  <tr><td>Produk ditampilkan dengan jelas</td><td>Minimal satu produk tampil di bingkai utama selama minimal separuh durasi siaran.</td><td>Produk selalu di tangan dan di depan kamera, bukan di tumpukan belakang.</td></tr>
  <tr><td>Host tampak profesional</td><td>Menampilkan setidaknya satu host yang berpakaian dan berpenampilan rapi.</td><td>Host selalu ada di frame.</td></tr>
  <tr><td>Sangat interaktif</td><td>Host menyapa penonton menggunakan nama mereka, menjawab pertanyaan, dan mengajak aktif berkomentar.</td><td>Sapa nama, tanya acaranya, beri pertanyaan pilihan.</td></tr>
  <tr><td>Host terlihat bersemangat</td><td>Host semangat dan percaya diri saat mempromosikan produk dan berinteraksi.</td><td>Suara jelas, badan tegak, wajah ke kamera.</td></tr>
  <tr><td>Format kontennya kreatif</td><td>Berbagi tip informatif, cerita, dan adegan yang menggambarkan penggunaan produk.</td><td>Rakit goodie bag, papan hitung, adu ukuran (modul 12).</td></tr>
  <tr><td>Memberikan Giveaway LIVE</td><td>Host memakai Giveaway LIVE setidaknya sekali selama sesi.</td><td>Hanya kalau sudah disiapkan atasan.</td></tr>
  <tr><td>Durasi LIVE optimal</td><td>LIVE disiarkan selama minimal 45 menit.</td><td>Jangan mengakhiri sesi lebih cepat karena sepi.</td></tr>
  <tr class="grp"><td colspan="3">Memengaruhi GPM</td></tr>
  <tr><td>Fitur dan spesifikasi produk jelas</td><td>Host membagikan spesifikasi yang detail agar audiens bisa mengambil keputusan.</td><td>Sebut ukuran dalam cm, bahan, isi paket.</td></tr>
  <tr><td>Manfaat produk jelas</td><td>Host menjelaskan manfaat utama produk.</td><td>Muat apa, kuat membawa apa, cocok untuk acara apa.</td></tr>
  <tr><td>Demo produk jelas</td><td>Host menunjukkan pemakaian produk secara langsung.</td><td>Isi, angkat, close-up (modul 9).</td></tr>
  <tr><td>Berbicara kepada audiens target</td><td>Host menunjukkan penggunaan produk kepada audiens targetnya.</td><td>Sebut acaranya: ultah, seminar, pengajian, toko.</td></tr>
  <tr><td>Membangun kepercayaan pembeli</td><td>Host menjelaskan kualitas produk, kebijakan purnajual, dan informasi pengantaran.</td><td>Dikirim dari gudang sendiri, barang rusak bisa dikomplain lewat chat toko.</td></tr>
  <tr><td>Ajakan bertindaknya meyakinkan</td><td>Host mengajak membeli dengan memadukan ajakan yang menarik dengan promo berbatas waktu.</td><td>Ajakan beli spesifik dengan nomor keranjang (modul 10).</td></tr>
  <tr><td>Menawarkan promosi, diskon, atau bundle</td><td>Penonton tahu ada promosi berbatas waktu yang tersedia selama LIVE.</td><td>Sebut voucher dan paket yang benar-benar aktif.</td></tr>
</table>

<h3>Butir yang jatuh ketika host santai</h3>
<p>Ketika host diam, menunggu komentar, atau mengobrol di luar jualan, butir-butir inilah yang ditandai "Perlu dioptimalkan":</p>
<ul class="nope">
  <li>Sangat interaktif</li>
  <li>Host terlihat bersemangat</li>
  <li>Produk ditampilkan dengan jelas</li>
  <li>Manfaat produk jelas, serta fitur dan spesifikasi produk jelas</li>
  <li>Ajakan bertindaknya meyakinkan</li>
  <li>Tidak menampilkan gambar diam dan informasi yang tidak relevan</li>
</ul>
<p>Buka "Lihat diagnosis" sesi terakhirmu bersama atasan dan lihat butir mana yang ditandai.</p>
<p>Tidak ada satu pun dari butir itu yang butuh modal, alat baru, atau penonton lebih banyak. Semuanya adalah perilaku host selama on-air. Itulah yang dilatih di modul-modul berikutnya.</p>
<div class="note">Tiga butir yang tidak sepenuhnya di tangan host adalah video teaser, Giveaway LIVE, dan promosi. Ketiganya disiapkan bersama atasan. Empat belas butir lainnya ada di tanganmu.</div>
`,
    cek: {
      q: "Menurut butir TikTok \"Sangat interaktif\", apa yang harus terlihat dilakukan host?",
      o: [
        "Menyapa penonton dengan nama mereka, menjawab pertanyaan, dan mengajak aktif berkomentar",
        "Membacakan semua komentar yang masuk satu per satu secara berurutan dari atas",
        "Meminta penonton menekan like dan follow sebanyak mungkin sepanjang live",
      ],
      a: 0,
      why: "Bunyi butirnya: host menyapa penonton menggunakan nama mereka, menjawab pertanyaan, dan mengajak aktif berkomentar.",
    },
  },

  // ------------------------------------------------------------------ 4
  {
    id: "m4",
    no: 4,
    judul: "Pembeli kita: sedikit orang, banyak tas",
    ringkas: "Satu penonton serius bisa berarti satu acara. Cara mengenali kebutuhannya dalam tiga pertanyaan.",
    minDetik: 110,
    html: `
<p class="lead-p">Di live baju, satu penonton membeli satu baju. Di live kita, satu penonton membeli untuk <b>satu acara</b>: 30 tas untuk ulang tahun, 150 untuk seminar, 500 untuk toko. <b>Satu pesanan paket isi 50 atau 100 bisa menjadi sebagian besar omzet satu sesi</b>.</p>
<p>Karena itu live dengan 6 penonton tetap layak dikerjakan sepenuh tenaga. Salah satu dari 6 orang itu bisa menjadi pesanan terbesar hari ini.</p>

<h3>Tiga pertanyaan yang selalu ditanyakan</h3>
<div class="grid3">
  <div class="tile"><b>1. Buat acara apa, Kak?</b><span>Menentukan jenis tas dan motif yang kamu tunjukkan.</span></div>
  <div class="tile"><b>2. Untuk berapa orang?</b><span>Menentukan jumlah dan paket yang kamu tawarkan.</span></div>
  <div class="tile"><b>3. Acaranya kapan?</b><span>Menentukan seberapa mendesak, dan menjadi alasan untuk checkout hari ini.</span></div>
</div>
<p>Begitu satu penonton menjawab, kamu berhenti menjelaskan secara umum dan mulai melayani dia secara khusus. Ini juga yang dimaksud TikTok dengan butir "Berbicara kepada audiens target".</p>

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
  <div class="prod"><img src="/live/img/hb05.webp" alt="Tas hologram Happy Birthday" loading="lazy" /><div class="prod-body"><span class="tag">Hologram</span><p>Mengkilap kena cahaya. Umum: 20x20x10 dan 30x25x10 cm.</p></div></div>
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
<p>Rumusnya: jumlah tamu ditambah 10%, lalu dibulatkan ke paket terdekat di atasnya. Pembeli hampir selalu menyebut jumlah pas. Tugasmu mengingatkan cadangan. Kehabisan tas di hari acara jauh lebih merepotkan daripada sisa lima.</p>

<h3>Fakta yang tidak boleh salah</h3>
<table class="facts">
  <tr><th>Asal barang</th><td>Gudang sendiri di Pergudangan Arya Elang Mas, Tangerang. Dikirim ke seluruh Indonesia.</td></tr>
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
        "50 tas (satu paket isi 50) supaya sekalian punya stok untuk acara lain",
      ],
      a: 0,
      why: "Rumusnya tamu + 10%, lalu dibulatkan ke paket terdekat di atasnya. 27 + 3 = 30. Menawarkan hampir dua kali kebutuhan tanpa alasan membuat pembeli tidak percaya.",
    },
  },

  // ------------------------------------------------------------------ 5
  {
    id: "m5",
    no: 5,
    judul: "Produk prioritas: baru dan kurang laku",
    ringkas: "Aturan BagusBag soal produk yang dibawakan, dan teknik menjual produk yang belum dikenal.",
    minDetik: 100,
    html: `
<div class="rule-box">
  <b>Aturan BagusBag:</b> live dipakai untuk memperkenalkan <b>produk baru</b> dan <b>produk yang kurang laku</b>. Produk best seller <b>tidak perlu diperkenalkan terus-menerus</b>. Best seller hanya boleh di-spill kalau ada penonton yang bertanya, setelah itu host kembali ke etalase lain.
</div>

<h3>Kenapa aturannya begitu</h3>
<ul class="yes">
  <li><b>Best seller sudah punya jalan sendiri.</b> Produk itu ditemukan lewat pencarian, punya banyak ulasan, dan laku tanpa dibantu.</li>
  <li><b>Produk lain tidak dilihat kalau tidak ditunjukkan.</b> Di Dasbor LIVE ada daftar produk dengan kolom Produk Dilihat. Produk yang disematkan dan dibahas dilihat paling banyak, sedangkan produk yang tidak pernah diangkat host nyaris tidak dilihat.</li>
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
  <li>Sematkan produk itu selama dibahas, dan catat pertanyaan penonton untuk dilaporkan setelah live.</li>
</ul>

<h3>Kalau ada yang bertanya soal best seller</h3>
<div class="formula"><span>Jawab pertanyaannya</span><i>&rarr;</i><span>Sebut nomor keranjang</span><i>&rarr;</i><span>Ajak checkout</span><i>&rarr;</i><span>Jembatan ke produk prioritas</span></div>
<p>Contoh: "Yang floral navy masih ada, Kak, keranjang nomor 1, langsung checkout ya. <b>Kalau Kakak suka nuansa navy, ada desain baru yang senada, saya tunjukkan sekarang.</b>" Seluruhnya cukup satu menit.</p>
<div class="vs">
  <div class="vs-bad"><b>Salah</b><ul><li>Menolak menjawab karena "hari ini bukan jadwal produk itu".</li><li>Keterusan membahas best seller sampai sepuluh menit.</li><li>Membuka live dengan best seller karena paling gampang dijual.</li><li>Menyematkan best seller sepanjang sesi.</li></ul></div>
  <div class="vs-good"><b>Benar</b><ul><li>Layani pertanyaannya sampai dia bisa checkout.</li><li>Kembali ke produk prioritas dalam satu menit.</li><li>Sebelum live, minta daftar 3 sampai 5 produk prioritas hari itu ke atasan.</li><li>Yang disematkan adalah produk prioritas yang sedang dibahas.</li></ul></div>
</div>
`,
    cek: {
      q: "Menurut aturan BagusBag, kapan best seller boleh dibahas di live?",
      o: [
        "Hanya ketika ada penonton yang bertanya, lalu host kembali ke produk prioritas",
        "Di awal live, supaya penonton pertama cepat tertarik dan live menjadi ramai",
        "Kapan saja, selama produk baru juga sempat disebut satu kali di akhir sesi",
      ],
      a: 0,
      why: "Best seller sudah laku sendiri. Live dipakai untuk produk baru dan kurang laku; best seller hanya di-spill kalau ditanya.",
    },
  },

  // ------------------------------------------------------------------ 6
  {
    id: "m6",
    no: 6,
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
<p>Untuk setiap produk prioritas, tulis satu kartu kecil dan letakkan di meja. Dengan kartu ini kamu tidak pernah kehabisan bahan bicara.</p>
<div class="kartu">
  <div class="kartu-h"><span class="tag">Contoh kartu</span><b>Hologram Happy Birthday</b><small>Keranjang no. 2</small></div>
  <div class="kartu-b">
    <div><i>Untuk siapa</i><p>Ibu yang menyiapkan ultah anak, guru TK, panitia acara anak.</p></div>
    <div><i>Kalimat inti</i><p>"Goodie bag ultah anak, muat snack box plus botol, tiga ribuan per tas, keranjang nomor dua."</p></div>
    <div><i>3 poin jual</i><p>Mengkilap kena cahaya. Ukuran 20x20x10 dan 30x25x10 cm. Muat snack dan minum.</p></div>
    <div><i>Demo andalan</i><p>Putar di depan lampu, lalu isi snack box dan botol, angkat.</p></div>
    <div><i>Harga</i><p>Per pcs dan per paket disalin dari keranjang hari itu, lengkap dengan hitungan per anak.</p></div>
    <div><i>2 keberatan</i><p>"Muat nggak?" jawab dengan demo isi. "Mahal" jawab dengan hitungan per anak.</p></div>
  </div>
</div>
<p><b>Harga di kartu selalu disalin dari keranjang pada hari itu.</b> Harga bisa berubah, dan harga yang salah disebut membuat pembeli kecewa saat checkout.</p>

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
<div class="note">Penonton sudah masuk sejak menit pertama. Kalau sepuluh menit pertama habis untuk mencari sampel, penonton awal masuk saat tidak ada yang dijual, lalu pergi. Angka sesi itu sudah jelek sebelum kamu mulai menjual.</div>
`,
    cek: {
      q: "Apa isi kartu produk yang paling berguna saat live?",
      o: [
        "Untuk siapa, kalimat inti, 3 poin jual, demo andalan, harga dari keranjang, dan jawaban keberatan",
        "Seluruh deskripsi produk yang disalin lengkap dari halaman toko supaya bisa dibacakan",
        "Daftar harga semua produk di keranjang yang dihafalkan dari minggu sebelumnya",
      ],
      a: 0,
      why: "Kartu produk berisi bahan jualan yang siap diucapkan, dengan harga yang disalin dari keranjang hari itu.",
    },
  },

  // ------------------------------------------------------------------ 7
  {
    id: "m7",
    no: 7,
    judul: "Inti 30 detik dan loop 3 menit",
    ringkas: "Durasi menonton rata-rata hanya puluhan detik. Susunan bicara host harus dibangun dari angka itu.",
    minDetik: 130,
    html: `
<p class="lead-p">Lihat lagi dua angka di Dasbor LIVE: <b>Durasi menonton rata-rata per tayangan</b> dan <b>Tayangan &gt;1 mnt</b>. Kalau rata-rata orang menonton kurang dari satu menit, penjelasan yang baru sampai ke harga di menit ketiga hampir tidak didengar siapa pun.</p>

<h3>Kalimat inti: semua yang penting dalam 15 detik</h3>
<div class="formula"><span>Untuk siapa</span><i>+</i><span>Bukti singkat</span><i>+</i><span>Harga</span><i>+</i><span>Nomor keranjang</span></div>
<div class="script">
  <p>"Goodie bag ultah anak, muat snack box plus botol, tiga ribuan per tas, keranjang nomor dua."</p>
  <p>"Tas seminar muat map A4, bisa sablon logo, paket isi lima puluh, keranjang nomor empat."</p>
  <p>"Coolerbag buat katering, lapisan foil jaga dingin, keranjang nomor tujuh."</p>
</div>
<p><b>Kalimat inti diulang setiap 30 sampai 40 detik</b>, diselipkan di antara demo dan jawaban. Siapa pun yang masuk, kapan pun, akan mendengar untuk siapa produk ini, buktinya, harganya, dan di mana membelinya sebelum dia pergi. Harga selalu dibaca dari keranjang hari itu.</p>

<h3>Loop 3 menit: kerangka di antara kalimat inti</h3>
<figure class="fig wide"><svg viewBox="0 0 760 262" role="img" aria-label="Loop jualan tiga menit dengan kalimat inti">
  <rect width="760" height="262" rx="18" fill="#F4F8FF"/>
  <text x="20" y="32" class="svg-t">Satu loop = kira-kira 3 menit</text>
  <rect x="20" y="50" width="96" height="70" rx="12" fill="#1D5CF5"/><text x="68" y="80" text-anchor="middle" class="svg-w">Hook</text><text x="68" y="100" text-anchor="middle" class="svg-w2">10 detik</text>
  <rect x="124" y="50" width="200" height="70" rx="12" fill="#3B74F7"/><text x="224" y="80" text-anchor="middle" class="svg-w">Bukti: demo satu sudut</text><text x="224" y="100" text-anchor="middle" class="svg-w2">60 sampai 90 detik</text>
  <rect x="332" y="50" width="130" height="70" rx="12" fill="#0EA5E9"/><text x="397" y="80" text-anchor="middle" class="svg-w">Harga per pcs</text><text x="397" y="100" text-anchor="middle" class="svg-w2">30 detik</text>
  <rect x="470" y="50" width="120" height="70" rx="12" fill="#16A34A"/><text x="530" y="80" text-anchor="middle" class="svg-w">Ajak beli</text><text x="530" y="100" text-anchor="middle" class="svg-w2">20 detik</text>
  <rect x="598" y="50" width="142" height="70" rx="12" fill="#0F172A"/><text x="669" y="80" text-anchor="middle" class="svg-w">Sapa &amp; jawab</text><text x="669" y="100" text-anchor="middle" class="svg-w2">40 detik</text>
  <g fill="#F5C542"><circle cx="68" cy="146" r="7"/><circle cx="180" cy="146" r="7"/><circle cx="290" cy="146" r="7"/><circle cx="400" cy="146" r="7"/><circle cx="530" cy="146" r="7"/><circle cx="640" cy="146" r="7"/><circle cx="730" cy="146" r="7"/></g>
  <line x1="68" y1="146" x2="730" y2="146" stroke="#F5C542" stroke-width="2"/>
  <text x="380" y="176" text-anchor="middle" class="svg-t">Titik kuning = kalimat inti, tiap 30 sampai 40 detik</text>
  <path d="M669 188 C 669 226, 68 226, 68 194" fill="none" stroke="#94A3B8" stroke-width="2" stroke-dasharray="6 6" marker-end="url(#ar7)"/>
  <defs><marker id="ar7" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0 L10 5 L0 10z" fill="#94A3B8"/></marker></defs>
  <text x="380" y="248" text-anchor="middle" class="svg-s">Ulangi dengan sudut berbeda. Setelah 4 loop, rekap lalu ganti produk.</text>
</svg></figure>
<p>Urutan satu loop: <b>hook, bukti atau demo, harga per pcs, ajakan beli, lalu sapa dan jawab</b>. Kalimat inti tetap muncul di sela-selanya.</p>

<h3>Empat sudut untuk satu produk</h3>
<p>Mengulang bukan berarti mengucapkan kalimat yang sama. Produknya sama, tetapi setiap loop masuk dari sudut berbeda, sehingga penonton yang bertahan tetap mendapat hal baru.</p>
<table class="facts">
  <tr><th>Loop 1: acara</th><td>Untuk siapa dan acara apa. "Buat ultah anak, bingkisan sekolah, atau hadiah lomba."</td></tr>
  <tr><th>Loop 2: ukuran &amp; isi</th><td>Ukur dengan meteran, masukkan barang nyata, bandingkan dua ukuran.</td></tr>
  <tr><th>Loop 3: bahan &amp; kekuatan</th><td>Close-up jahitan, isi botol, angkat dari talinya.</td></tr>
  <tr><th>Loop 4: harga &amp; paket</th><td>Papan hitung: jumlah tamu, harga per pcs, total, pilihan paket.</td></tr>
</table>

<h3>Contoh satu loop untuk produk kurang laku</h3>
<div class="script">
  <p><b>Hook.</b> "Yang mau bikin pengajian atau syukuran, tas tamunya jangan kresek. Lihat ini."</p>
  <p><b>Bukti.</b> "Motif batik hijau, ukuran tiga puluh dua kali dua puluh tujuh. Saya masukkan nasi kotak dan air mineral... masuk, dan saya angkat dari talinya, aman."</p>
  <p><b>Kalimat inti.</b> "Tas pengajian motif batik, muat nasi kotak dan minum, keranjang nomor lima."</p>
  <p><b>Harga.</b> "Harganya saya bacakan dari keranjang. Ambil paket isi lima puluh, per tasnya lebih hemat."</p>
  <p><b>Ajak beli.</b> "Klik keranjang kuning, nomor lima, pilih motif hijau, pilih paket lima puluh, checkout."</p>
  <p><b>Sapa &amp; jawab.</b> "Halo Kak Dewi, baru masuk ya. Lagi cari buat acara apa, Kak?"</p>
</div>

<h3>Aturan loop</h3>
<ul class="yes">
  <li>Setiap loop <b>wajib</b> ditutup dengan ajakan beli yang menyebut nomor keranjang.</li>
  <li>Produk yang dibahas adalah produk yang <b>disematkan</b>. Kalau pindah produk, sematan ikut pindah.</li>
  <li>Produk selalu terlihat di kamera. TikTok menilai apakah produk tampil di bingkai utama minimal separuh durasi siaran.</li>
  <li>Setelah 4 loop (12 sampai 15 menit): rekap 30 detik, ganti ke produk prioritas berikutnya, pindahkan sematan.</li>
</ul>
`,
    cek: {
      q: "Kenapa kalimat inti harus diulang setiap 30 sampai 40 detik?",
      o: [
        "Karena rata-rata penonton menonton kurang dari satu menit, jadi tiap orang harus sempat mendengarnya",
        "Karena platform mewajibkan host mengulang kalimat yang sama setiap setengah menit",
        "Karena penonton lama biasanya lupa harga yang disebut setengah menit sebelumnya",
      ],
      a: 0,
      why: "Kalau durasi menonton rata-rata kurang dari satu menit, kalimat inti memastikan semua orang mendengar hal terpenting sebelum pergi.",
    },
    cek2: {
      q: "Kamu sudah menjalankan dua loop untuk produk yang sama. Loop ketiga sebaiknya?",
      o: [
        "Masuk dari sudut berbeda, misalnya bahan dan kekuatan, dengan demo yang belum ditunjukkan",
        "Mengulang kalimat dan demo yang persis sama supaya informasinya seragam",
        "Diisi obrolan santai dulu sampai penontonnya berganti semua",
      ],
      a: 0,
      why: "Produk sama, sudut berbeda: acara, ukuran dan isi, bahan dan kekuatan, harga dan paket.",
    },
  },

  // ------------------------------------------------------------------ 8
  {
    id: "m8",
    no: 8,
    judul: "Hook tingkat lanjut",
    ringkas: "Enam jenis hook, bank hook per jenis tas, dan cara mengetahui hook mana yang benar-benar bekerja.",
    minDetik: 100,
    html: `
<p class="lead-p">Hanya sebagian kecil orang yang melihat cuplikan live di feed mengetuk dan masuk. Angkanya ada di Dasbor LIVE: Rasio ketuk tayang. Hook adalah kalimat dan gerakan yang terlihat di cuplikan itu. Hook dipakai di awal setiap loop dan setiap kali jumlah penonton naik.</p>
<div class="formula"><span>Sapaan ke target</span><i>+</i><span>Masalah atau acara</span><i>+</i><span>Bukti atau angka</span></div>

<h3>Enam jenis hook</h3>
<div class="demo-grid">
  <div class="demo"><b>1. Masalah</b><span>"Bingung cari goodie bag yang lucu tapi muat banyak?"</span></div>
  <div class="demo"><b>2. Angka</b><span>"Lima puluh anak, lima puluh tas, saya hitungkan totalnya sekarang."</span></div>
  <div class="demo"><b>3. Bukti langsung</b><span>"Botol satu setengah liter saya masukin, saya angkat... lihat talinya."</span></div>
  <div class="demo"><b>4. Pilihan</b><span>"Buat pengajian lebih cocok yang hijau atau yang krem? Ketik 1 atau 2."</span></div>
  <div class="demo"><b>5. Kebaruan</b><span>"Ini baru masuk gudang minggu ini, belum banyak yang pakai."</span></div>
  <div class="demo"><b>6. Tenggat nyata</b><span>"Acaranya minggu depan? Pesan hari ini supaya aman di pengiriman."</span></div>
</div>

<h3>Bank hook per jenis tas</h3>
<table class="facts">
  <tr><th>Spunbond motif</th><td>"Panitia seminar, butuh tas muat map A4? Saya masukkan sekarang, lihat hasilnya."<br>"Yang mau pengajian, tas tamunya jangan kresek. Lihat motif batik ini."</td></tr>
  <tr><th>Hologram</th><td>"Bunda yang mau bikin ultah anak, lihat kilapnya kalau kena lampu."<br>"Goodie bag ultah yang bikin anak-anak rebutan, isinya saya tunjukkan."</td></tr>
  <tr><th>Paperbag</th><td>"Yang punya toko baju, paper bag ini bikin belanjaan pelanggan terlihat mahal."<br>"Hampers tinggal masuk, tasnya sudah berdiri sendiri. Lihat."</td></tr>
  <tr><th>Coolerbag</th><td>"Yang jualan frozen food, saya buka lapisan dalamnya sekarang."<br>"Katering antar makanan masih pakai kresek? Ini gantinya."</td></tr>
</table>

<h3>Re-hook saat penonton naik</h3>
<p>Kalau angka penonton tiba-tiba naik, itu tanda live kamu sedang disebar. Orang-orang itu baru masuk dan belum tahu apa-apa.</p>
<ol class="check">
  <li>Potong kalimat yang sedang diucapkan. Jangan lanjutkan penjelasan panjang.</li>
  <li>Ucapkan hook terkuat sambil mengangkat produk ke dekat kamera.</li>
  <li>Langsung sebut kalimat inti: untuk siapa, bukti, harga, nomor keranjang.</li>
  <li>Baru kembali ke loop.</li>
</ol>

<h3>Uji hook-mu sendiri</h3>
<p>Jangan menebak hook mana yang bagus. <b>Catat hook yang kamu pakai dan jamnya</b>, lalu setelah live cocokkan dengan grafik Tren performa di Dasbor LIVE, yang dirangkum per 5 menit. Simpan lima hook terbaik untuk tiap produk, buang yang tidak bekerja.</p>

<div class="vs">
  <div class="vs-bad"><b>Pembuka lemah</b><ul><li>"Halo halo, tes tes, kedengeran nggak?"</li><li>"Tunggu ramai dulu ya, baru saya jelasin."</li><li>"Selamat datang, hari ini banyak promo, yuk merapat."</li><li>Host belum memegang produk apa pun.</li></ul></div>
  <div class="vs-good"><b>Pembuka kuat</b><ul><li>Produk sudah di tangan, dekat ke kamera.</li><li>Kalimat pertama menyebut target dan acaranya.</li><li>Ada bukti atau angka dalam sepuluh detik.</li><li>Hook berbeda di setiap loop.</li></ul></div>
</div>
`,
    cek: {
      q: "Jumlah penonton tiba-tiba naik dari 8 menjadi 40 saat kamu sedang menjelaskan cara merawat tas. Apa yang kamu lakukan?",
      o: [
        "Potong penjelasan, ucapkan hook terkuat sambil mengangkat produk, lalu sebut kalimat inti",
        "Selesaikan dulu penjelasan cara merawat tas supaya penonton lama tidak bingung",
        "Sapa dulu semua penonton baru satu per satu, baru kembali ke produk",
      ],
      a: 0,
      why: "Penonton baru memutuskan bertahan atau pergi dalam beberapa detik. Mereka harus langsung melihat produk dan mendengar kalimat inti.",
    },
  },

  // ------------------------------------------------------------------ 9
  {
    id: "m9",
    no: 9,
    judul: "Demo yang membuktikan",
    ringkas: "Penonton tidak bisa memegang tas. Delapan demo yang membuat mereka merasa sudah memegangnya.",
    minDetik: 100,
    html: `
<figure class="fig wide"><img src="/live/img/demo-isi.jpg" alt="Tangan host memasukkan kotak snack ke dalam goodie bag hologram di depan kamera" loading="lazy" /><figcaption>Demo isi: masukkan barang nyata satu per satu, lalu angkat tasnya.</figcaption></figure>
<p class="lead-p">Kalimat "bahannya tebal kok, Kak" tidak membuktikan apa pun. Penonton percaya pada yang mereka <b>lihat</b>. "Demo produk jelas", "Fitur dan spesifikasi produk jelas", dan "Manfaat produk jelas" adalah tiga butir TikTok yang memengaruhi GPM. Setiap keraguan punya demo yang menjawabnya.</p>

<table class="diag">
  <tr><th>Keraguan penonton</th><th>Demo yang menjawab</th></tr>
  <tr><td>"Ukurannya segimana?"</td><td>Tempel meteran, sebut angkanya dalam cm, bandingkan dengan map A4, kotak nasi, atau botol.</td></tr>
  <tr><td>"Muat apa saja?"</td><td>Masukkan barang nyata satu per satu sambil dihitung.</td></tr>
  <tr><td>"Kuat nggak?"</td><td>Isi dengan botol 1,5 liter, angkat dari talinya, goyangkan.</td></tr>
  <tr><td>"Tipis nggak?"</td><td>Close-up 15 sampai 20 cm dari kamera, tahan 3 detik, tunjukkan jahitan dan tekstur.</td></tr>
  <tr><td>"Yang kecil atau yang besar?"</td><td>Dua ukuran berdampingan, diisi barang yang sama.</td></tr>
  <tr><td>"Coolerbag-nya beneran dingin?"</td><td>Buka lebar, tunjukkan lapisan foil, masukkan botol dingin, lalu tutup rapat.</td></tr>
  <tr><td>"Bagus nggak kalau sudah jadi?"</td><td>Rakit satu goodie bag lengkap di depan kamera sampai siap dibagikan.</td></tr>
  <tr><td>"Totalnya jadi berapa?"</td><td>Tulis di papan hitung: jumlah, harga per pcs, total.</td></tr>
</table>

<figure class="fig wide"><img src="/live/img/cooler-demo.jpg" alt="Coolerbag terbuka memperlihatkan lapisan foil dan botol minuman dingin di dalamnya" loading="lazy" /><figcaption>Demo coolerbag: yang dijual adalah lapisan dalamnya. Buka lebar dan tunjukkan.</figcaption></figure>

<h3>Cara bicara saat demo</h3>
<ul class="yes">
  <li><b>Sebut yang sedang kamu lakukan.</b> "Sekarang saya masukkan botol satu setengah liter, saya angkat, lihat talinya aman."</li>
  <li><b>Sebut spesifikasinya.</b> Ukuran dalam cm, bahan, isi paket. Penonton butuh angka untuk memutuskan.</li>
  <li><b>Tutup dengan acara pembeli.</b> "Jadi buat ultah anak, snack dan minumnya masuk semua."</li>
  <li><b>Gerak pelan.</b> Tahan tiga detik di setiap detail, supaya kamera sempat fokus.</li>
</ul>

<h3>Klaim yang boleh diucapkan</h3>
<p>Ucapkan hanya <b>sifat yang tertulis di deskripsi produk dan bisa kamu tunjukkan di depan kamera</b>. Jangan menambah-nambahi dengan kata seperti "100%", "pasti", atau "tidak akan pernah robek". Klaim yang tidak bisa dibuktikan adalah pelanggaran, dan pembeli yang kecewa akan komplain.</p>
<div class="vs">
  <div class="vs-bad"><b>Kesalahan demo</b><ul><li>Tas dipegang jauh dari kamera atau masih terlipat.</li><li>Demo kekuatan dengan tas kosong.</li><li>Menjelaskan tanpa menunjukkan.</li><li>Demo sambil diam.</li></ul></div>
  <div class="vs-good"><b>Demo yang benar</b><ul><li>Tas dibuka penuh, menghadap kamera.</li><li>Diisi barang nyata sebelum diangkat.</li><li>Setiap klaim langsung dibuktikan.</li><li>Setiap gerakan diberi narasi.</li></ul></div>
</div>
`,
    cek: {
      q: "Penonton menulis \"tipis nggak, Kak, bahannya?\". Respons terbaik?",
      o: [
        "Ulangi pertanyaannya, close-up bahan dan jahitan, lalu isi dengan botol dan angkat dari talinya",
        "Jawab \"tebal kok Kak, bahannya premium\" lalu lanjut ke kalimat inti produk",
        "Bacakan bagian bahan dari deskripsi produk supaya informasinya akurat",
      ],
      a: 0,
      why: "Keraguan soal kualitas dijawab dengan bukti yang terlihat. Mengulang pertanyaan membuat penonton lain yang punya keraguan sama ikut mendengar.",
    },
  },

  // ------------------------------------------------------------------ 10
  {
    id: "m10",
    no: 10,
    judul: "Harga, paket, dan menaikkan nilai pesanan",
    ringkas: "Cara menyebut harga supaya terasa ringan, dan tiga tangga untuk membesarkan setiap pesanan.",
    minDetik: 120,
    html: `
<p class="lead-p">Dua host bisa menjual ke jumlah pembeli yang sama, tetapi omzetnya berbeda jauh. Bedanya ada di cara menyebut harga dan keberanian menawarkan jumlah yang sesuai kebutuhan acara.</p>

<h3>Menyebut harga: hitungkan, pecah per orang, bandingkan dengan isinya</h3>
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
  <li><b>Hitungkan totalnya untuk pembeli.</b> Jangan menyuruh mereka menghitung sendiri.</li>
  <li><b>Tulis, jangan hanya diucapkan.</b> Angka di papan hitung tetap terlihat oleh penonton yang baru masuk.</li>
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
<p>Kuncinya selalu <b>alasan yang masuk akal untuk acara pembeli</b>: cadangan untuk tamu tambahan, guru, atau tas yang rusak saat diisi. Menawarkan 200 tas untuk 30 undangan membuat pembeli berhenti percaya.</p>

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
  <li><b>Spesifik.</b> Ajakan beli menyebut nomor keranjang, ukuran, paket, dan tombolnya. Bukan "silakan diorder ya".</li>
  <li><b>Sebut nama yang checkout.</b> "Terima kasih Kak Rina, paket 50 sudah masuk." Penonton lain jadi yakin tokonya nyata dan ada pembelinya.</li>
  <li><b>Tutup yang masih ragu.</b> "Yang sudah buka keranjang tapi belum checkout, ada yang masih bingung ukuran? Ketik saja, saya bantu."</li>
  <li><b>Voucher dan gratis ongkir</b> hanya disebut kalau benar-benar aktif, lengkap dengan cara klaimnya.</li>
  <li><b>Tenggat harus benar.</b> Hanya sebut "promo sampai jam 9" kalau memang sampai jam 9.</li>
</ul>

<h3>Pembeli grosir</h3>
<p>Reseller, toko, dan panitia besar peduli tiga hal: <b>stok aman</b>, <b>harga per pcs</b>, dan <b>bisa pesan ulang</b>. Sebut gudang sendiri di Tangerang. Untuk jumlah besar, sablon, atau custom, arahkan ke chat toko supaya tim menghitungkan. Ajak follow toko supaya mereka tahu stok baru.</p>
`,
    cek: {
      q: "Harga di keranjang Rp3.500 per pcs dan penonton butuh 40 tas. Kalimat mana yang paling menjual?",
      o: [
        "\"Totalnya Rp140.000 untuk 40 anak, per anak cuma Rp3.500, lebih murah dari isi snack-nya\"",
        "\"Harganya Rp3.500 per pcs ya Kak, murah banget kan, yuk langsung diorder\"",
        "\"Per pcs Rp3.500, totalnya nanti muncul sendiri di keranjang ya, Kak\"",
      ],
      a: 0,
      why: "Hitungkan totalnya, pecah per orang, lalu bandingkan dengan nilai isi atau acaranya. Pembeli tidak perlu menghitung sendiri.",
    },
    cek2: {
      q: "Penonton bingung memilih ukuran kecil atau besar. Cara terbaik membantunya?",
      o: [
        "Isi dua ukuran dengan barang yang sama, tunjukkan berdampingan, biarkan dia melihat sendiri",
        "Sarankan langsung ukuran yang paling besar supaya pasti muat untuk semua isi",
        "Sebutkan ukuran keduanya dalam cm, lalu minta dia memutuskan sendiri",
      ],
      a: 0,
      why: "Perbandingan visual menjawab keraguan lebih cepat daripada angka, dan pembeli yang melihat ukuran kecil sesak akan naik ukuran dengan sendirinya.",
    },
  },

  // ------------------------------------------------------------------ 11
  {
    id: "m11",
    no: 11,
    judul: "Live ramai: ubah arus jadi pesanan",
    ringkas: "Banyak penonton belum tentu banyak pesanan. Saat ramai, host pindah ke mode kasir.",
    minDetik: 80,
    html: `
<p class="lead-p">Kesalahan paling mahal saat ramai adalah larut membalas basa-basi. Momen ramai itu pendek. Selama berlangsung, hampir semua waktu dipakai untuk tiga hal: <b>harga, ajakan beli, dan menjawab pertanyaan pembeli</b>.</p>

<h3>Mode kasir</h3>
<table class="cmp">
  <tr><th></th><th>Saat sepi</th><th>Saat ramai</th></tr>
  <tr><td>Demo</td><td>Panjang dan detail</td><td>Dipersingkat ke bukti terkuat</td></tr>
  <tr><td>Ajakan beli</td><td>Di akhir setiap loop</td><td>Tiap 1 sampai 2 menit</td></tr>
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
  <li><b>Ajak follow dan share</b> saat ramai, supaya penonton ini kembali di live berikutnya.</li>
</ul>
<div class="note">Kalau ada rekan yang membantu di belakang kamera, minta dia membacakan pertanyaan pembeli dan mengecek stok. Kamu tetap menghadap kamera dan tetap menjual.</div>
`,
    cek: {
      q: "Live sedang ramai dan banyak yang menanyakan stok ukuran besar produk yang sedang kamu bahas. Jadwalmu seharusnya pindah produk. Sebaiknya?",
      o: [
        "Tahan di produk ini, jawab stok dan ukuran, ajak checkout, baru pindah setelah mereda",
        "Tetap pindah sesuai jadwal supaya produk prioritas berikutnya kebagian waktu",
        "Jawab sekilas sambil mulai memperkenalkan produk berikutnya supaya dua-duanya jalan",
      ],
      a: 0,
      why: "Orang yang menanyakan stok adalah calon pembeli. Pindah produk saat itu sama dengan meninggalkan pembeli di depan kasir.",
    },
  },

  // ------------------------------------------------------------------ 12
  {
    id: "m12",
    no: 12,
    judul: "Live sepi: playbook 10 menit",
    ringkas: "Sepi bukan waktu istirahat. Ini saat host terlihat profesional atau tidak, dan saat pesanan besar sering datang.",
    minDetik: 120,
    html: `
<figure class="fig"><svg viewBox="0 0 640 250" role="img" aria-label="Akibat host diam dan host aktif saat sepi">
  <rect width="640" height="250" rx="18" fill="#F4F8FF"/>
  <text x="160" y="34" text-anchor="middle" class="svg-t">Host diam saat sepi</text>
  <text x="480" y="34" text-anchor="middle" class="svg-t">Host tetap jualan saat sepi</text>
  <rect x="40" y="52" width="240" height="40" rx="10" fill="#FDE7E8"/><text x="160" y="77" text-anchor="middle" class="svg-s">Cuplikan menampilkan host diam</text>
  <rect x="40" y="102" width="240" height="40" rx="10" fill="#FDE7E8"/><text x="160" y="127" text-anchor="middle" class="svg-s">Rasio ketuk tayang turun</text>
  <rect x="40" y="152" width="240" height="40" rx="10" fill="#FDE7E8"/><text x="160" y="177" text-anchor="middle" class="svg-s">Durasi menonton turun</text>
  <rect x="40" y="202" width="240" height="40" rx="10" fill="#E5484D"/><text x="160" y="227" text-anchor="middle" class="svg-w">Impresi per jam makin kecil</text>
  <rect x="360" y="52" width="240" height="40" rx="10" fill="#E6F0FF"/><text x="480" y="77" text-anchor="middle" class="svg-s">Cuplikan menampilkan host aktif</text>
  <rect x="360" y="102" width="240" height="40" rx="10" fill="#E6F0FF"/><text x="480" y="127" text-anchor="middle" class="svg-s">Lebih banyak yang mengetuk masuk</text>
  <rect x="360" y="152" width="240" height="40" rx="10" fill="#E6F0FF"/><text x="480" y="177" text-anchor="middle" class="svg-s">Muncul komentar dan klik produk</text>
  <rect x="360" y="202" width="240" height="40" rx="10" fill="#1D5CF5"/><text x="480" y="227" text-anchor="middle" class="svg-w">Impresi per jam naik</text>
</svg><figcaption>Sepi yang hidup akan diberi penonton. Sepi yang mati akan makin sepi.</figcaption></figure>

<p class="lead-p">Ingat dua hal. Pertama, hanya sebagian kecil orang yang melihat cuplikan live di feed mengetuk dan masuk, jadi <b>cuplikan beberapa detik itu harus selalu menampilkan host yang bergerak dan produk yang jelas</b>. Kedua, satu penonton kita bisa berarti satu acara. Di jam sepi, yang masuk sering justru orang yang sengaja mencari.</p>

<h3>Playbook 10 menit, lalu ulang</h3>
<table class="play">
  <tr><th>Menit</th><th>Yang kamu lakukan</th></tr>
  <tr><td>0 - 3</td><td><b>Loop penuh produk prioritas 1</b> dari sudut acara. Bicara seperti kepada satu ibu yang sedang mencari goodie bag untuk anaknya.</td></tr>
  <tr><td>3 - 6</td><td><b>Demo panjang</b> yang tidak sempat dilakukan saat ramai: rakit satu goodie bag lengkap, atau bandingkan dua ukuran.</td></tr>
  <tr><td>6 - 8</td><td><b>Papan hitung + pertanyaan pilihan.</b> Hitung contoh acara 50 orang. "Ketik A kalau buat ultah, B kalau buat seminar."</td></tr>
  <tr><td>8 - 10</td><td><b>Ajak beli, rekap, ganti visual.</b> Ganti ukuran, warna, atau produk prioritas berikutnya. Berdiri, mendekat ke kamera.</td></tr>
</table>
<p>Sepanjang playbook, kalimat inti tetap diulang tiap 30 sampai 40 detik, dan <b>setiap orang yang masuk disapa dalam 3 detik</b> dengan namanya lalu ditanya acaranya. Itu yang membuat satu penonton menjadi satu percakapan, lalu satu pesanan.</p>

<figure class="fig wide"><img src="/live/img/rakit.jpg" alt="Tangan host merakit goodie bag ulang tahun di meja: tas hologram, kotak snack, minuman, mainan" loading="lazy" /><figcaption>Merakit satu goodie bag sampai jadi adalah konten 3 menit yang membuat penonton betah, sekaligus demo isi yang lengkap.</figcaption></figure>

<h3>Konten untuk mengisi sepi tanpa berhenti jualan</h3>
<p>TikTok menyebut ini butir "Format kontennya kreatif": berbagi tip informatif dan adegan yang menggambarkan penggunaan produk.</p>
<ul class="yes">
  <li>"Tiga kesalahan memilih goodie bag ulang tahun" sambil menunjukkan tas yang benar.</li>
  <li>"Cara menghitung butuh berapa tas untuk seminar 100 orang" di papan hitung.</li>
  <li>"Isi goodie bag sepuluh ribuan yang terlihat mahal" sambil merakitnya.</li>
  <li>Adu dua produk prioritas: mana yang lebih cocok untuk pengajian, mana untuk kantor.</li>
  <li>Tur ukuran: semua ukuran satu produk dijajarkan dari kecil ke besar.</li>
</ul>

<h3>Kalau penontonnya nol</h3>
<ul class="yes">
  <li><b>Tetap bicara dan bergerak.</b> Orang di feed melihat cuplikan live sebelum memutuskan masuk. Cuplikan host yang diam tidak akan diketuk.</li>
  <li><b>Jangan mengakhiri sesi lebih cepat, dan jangan mematikan lalu menyalakan live lagi.</b> TikTok menilai durasi siaran minimal 45 menit, dan penonton yang sedang menonton hilang.</li>
</ul>

<div class="vs">
  <div class="vs-bad"><b>Jangan</b><ul><li>"Sepi banget ya hari ini."</li><li>"Tunggu ramai dulu baru saya jelasin."</li><li>Mengurangi bicara untuk menghemat tenaga.</li><li>Diam sambil menunggu komentar.</li></ul></div>
  <div class="vs-good"><b>Lakukan</b><ul><li>"Halo Kak Sari, baru masuk ya? Lagi cari buat acara apa, Kak?"</li><li>"Saya tunjukkan isinya dulu, supaya Kakak bisa bayangkan untuk acaranya."</li><li>"Yang nonton dari tadi, ketik 1 kalau mau saya bandingkan ukuran kecil dan besarnya."</li></ul></div>
</div>
`,
    cek: {
      q: "Live sepi dan hanya ada satu penonton baru bernama Dewi. Apa yang kamu lakukan?",
      o: [
        "Sapa namanya dalam 3 detik, tanya acaranya dan untuk berapa orang, lalu tunjukkan produk yang cocok",
        "Tunggu Dewi berkomentar lebih dulu, supaya tidak terkesan memaksa dia membeli",
        "Lanjutkan loop seperti biasa tanpa menyapa, supaya alur penjelasan tidak terputus",
      ],
      a: 0,
      why: "Satu penonton bisa berarti satu acara. Disapa dengan nama dan ditanya kebutuhannya membuat orang bertahan dan merasa dilayani.",
    },
  },

  // ------------------------------------------------------------------ 13
  {
    id: "m13",
    no: 13,
    judul: "Keberatan dan pertanyaan sulit",
    ringkas: "Pola menjawab yang selalu berakhir dengan ajakan, dan jawaban untuk dua belas keberatan yang paling sering muncul.",
    minDetik: 120,
    html: `
<div class="formula"><span>Dengar</span><i>&rarr;</i><span>Ulangi pertanyaannya</span><i>&rarr;</i><span>Jawab dengan bukti</span><i>&rarr;</i><span>Ajak checkout</span></div>
<p>Contoh: "Kak Lia tanya, ukuran 20x20 muat snack box atau tidak. <i>(ulangi)</i> Muat, Kak, saya masukkan sekarang, dan botol kecil masih masuk. <i>(bukti)</i> Buat ultah anak pas sekali, keranjang nomor 2, pilih yang 20x20. <i>(ajak)</i>"</p>
<p>Keberatan bukan penolakan. Orang yang tidak berminat langsung pergi tanpa berkomentar. Orang yang menulis "mahal" atau "ongkirnya gimana" sedang mencari alasan untuk membeli. Menjawabnya dengan tuntas adalah butir TikTok "Membangun kepercayaan pembeli".</p>

<table class="facts obj">
  <tr><th>"Mahal, Kak"</th><td>Hitungkan total, pecah per orang, bandingkan dengan nilai isi atau acaranya. Lalu tawarkan ukuran yang lebih kecil atau paket yang per pcs-nya lebih hemat.</td></tr>
  <tr><th>"Toko sebelah lebih murah"</th><td>Jangan menjelekkan toko lain. Tunjukkan yang bisa dibuktikan sekarang: ukuran sebenarnya dengan meteran, jahitan, kekuatan saat diisi, dan stok siap kirim dari gudang sendiri.</td></tr>
  <tr><th>"Bisa kurang lagi?"</th><td>Host tidak mengubah harga. Arahkan ke yang memang tersedia: voucher aktif, atau paket lebih besar yang per pcs-nya lebih hemat.</td></tr>
  <tr><th>"Ongkirnya mahal"</th><td>Ongkir dibagi ke semua tas dalam paket. Makin banyak isi paketnya, makin kecil ongkir per tas. Ajak cek voucher gratis ongkir yang muncul saat checkout.</td></tr>
  <tr><th>"Bahannya tipis nggak?"</th><td>Jangan hanya bilang tebal. Close-up, isi, angkat, tarik talinya.</td></tr>
  <tr><th>"Bisa beli satuan?"</th><td>Lihat pilihan di keranjang dan sebut apa adanya. Jelaskan bahwa paket jatuhnya jauh lebih hemat per pcs.</td></tr>
  <tr><th>"Bisa lihat sampel dulu?"</th><td>"Saya tunjukkan sedekat mungkin sekarang, Kak." Lakukan demo lengkap. Kalau tetap ingin memegang, sarankan paket terkecil sebagai contoh.</td></tr>
  <tr><th>"Bisa sablon logo?"</th><td>Bisa untuk spunbond, paperbag, dan coolerbag. Minta dia mengirim detailnya lewat <b>chat toko</b> di aplikasi.</td></tr>
  <tr><th>"Ready, Kak?"</th><td>Lihat stok di keranjang dan sebut angkanya. Jangan menjawab "ready semua" tanpa mengecek.</td></tr>
  <tr><th>"Kapan sampai?"</th><td>Dikirim dari gudang Tangerang. Estimasi mengikuti kurir yang dipilih saat checkout. Jangan menjanjikan tanggal pasti.</td></tr>
  <tr><th>"Bisa COD?"</th><td>Arahkan untuk melihat pilihan pembayaran saat checkout. Jangan menjanjikan metode yang belum tentu tersedia.</td></tr>
  <tr><th>"Nanti saja deh"</th><td>Tanya tanggal acaranya. Ingatkan stok desain yang dia suka bisa habis, dan ajak memasukkan ke keranjang dulu supaya tidak hilang.</td></tr>
</table>
<div class="note warn"><b>Jangan pernah</b> menyebut nomor WhatsApp, media sosial lain, atau link luar di live, jangan meminta penonton menulis nomor HP di komentar, dan jangan mengajak transaksi di luar aplikasi. Mengarahkan pembeli keluar platform adalah pelanggaran yang bisa membuat toko terkena sanksi. Semua urusan custom dan pesanan besar diarahkan ke <b>chat toko</b>.</div>
`,
    cek: {
      q: "Penonton meminta: \"Kak, kasih nomor WA dong, mau order sablon 1.000 pcs.\" Jawaban yang benar?",
      o: [
        "\"Bisa banget, Kak, langsung chat toko di aplikasi ya, tim kami bantu hitungkan\"",
        "\"Siap, Kak, nomor WA-nya saya sebut pelan-pelan ya supaya bisa dicatat\"",
        "\"Tulis nomor HP Kakak di komentar ya, nanti tim kami yang menghubungi\"",
      ],
      a: 0,
      why: "Menyebut nomor WA, meminta nomor HP di komentar, atau mengajak transaksi di luar aplikasi melanggar aturan platform. Pesanan besar tetap dilayani, lewat chat toko.",
    },
    cek2: {
      q: "Penonton menulis: \"Di toko sebelah lebih murah, Kak.\" Respons terbaik?",
      o: [
        "Tunjukkan ukuran dengan meteran, jahitan, dan kekuatan saat diisi, tanpa menjelekkan toko lain",
        "Jelaskan bahwa barang murah biasanya tipis dan sering mengecewakan pembelinya",
        "Sebut bahwa harga bisa disamakan kalau dia checkout sekarang juga di live",
      ],
      a: 0,
      why: "Yang bisa kamu kendalikan adalah bukti di depan kamera. Menjelekkan toko lain melanggar etika, dan host tidak berhak mengubah harga.",
    },
  },

  // ------------------------------------------------------------------ 14
  {
    id: "m14",
    no: 14,
    judul: "Aturan platform dan etika",
    ringkas: "Hal-hal yang bisa membuat live dibatasi atau toko kena sanksi, dan cara menghadapi komentar negatif.",
    minDetik: 70,
    html: `
<p class="lead-p">Butir pertama dalam diagnosis TikTok adalah "Tidak ada pelanggaran kebijakan", dan butir itu memengaruhi Impresi per jam. Artinya pelanggaran bukan hanya soal sanksi. Pelanggaran juga membuat live makin jarang disebar.</p>
<h3>Yang harus dihindari</h3>
<ul class="nope">
  <li><b>Gambar diam dan informasi yang tidak relevan.</b> Kamera menyorot meja kosong, host meninggalkan frame, atau obrolan di luar jualan.</li>
  <li>Menyebut nomor WhatsApp, media sosial lain, link luar, atau mengajak transaksi di luar aplikasi.</li>
  <li>Klaim yang tidak bisa dibuktikan: "100%", "paling murah se-Indonesia", "pasti sampai besok".</li>
  <li>Stok atau hitung mundur palsu: "tinggal sedikit lagi!" tanpa mengecek angka di keranjang.</li>
  <li>Menjanjikan diskon, bonus, atau hadiah yang tidak ada di sistem.</li>
  <li>Kata kasar, membalas komentar dengan marah, menjelekkan toko lain.</li>
  <li>Membacakan alamat, nomor HP, atau data pribadi pembeli.</li>
  <li>Memutar lagu sembarangan dari HP.</li>
  <li>Makan, merokok, atau berpakaian tidak rapi di depan kamera.</li>
</ul>

<h3>Urgensi yang jujur</h3>
<p>Urgensi boleh dan efektif, selama angkanya benar. <b>Sebut stok sesuai angka di keranjang saat itu</b>: "Ukuran 30x25 tinggal 120 pcs." Sebut batas promo hanya kalau kamu tahu jam berakhirnya.</p>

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
        "Jelaskan di live bahwa keterlambatan itu dari kurir, sampai penonton lain ikut paham",
        "Abaikan komentarnya supaya penonton lain tidak ikut memperhatikan keluhan itu",
      ],
      a: 0,
      why: "Keluhan pesanan diselesaikan lewat chat toko. Di live, cukup tunjukkan sikap tenang dan peduli, lalu kembali menjual.",
    },
  },

  // ------------------------------------------------------------------ 15
  {
    id: "m15",
    no: 15,
    judul: "Rubrik host dan evaluasi shift",
    ringkas: "Sepuluh hal yang dinilai dari rekaman live, dan cara memperbaiki diri satu hal setiap shift.",
    minDetik: 90,
    html: `
<p class="lead-p">Host yang berkembang bukan yang paling berbakat, tetapi yang rutin menilai rekamannya sendiri. Rubrik di bawah menggabungkan butir TikTok dengan aturan BagusBag. Setiap butir bernilai 0, 1, atau 2. Nilai penuh 20.</p>

<table class="rubrik">
  <tr><th>#</th><th>Yang dinilai</th><th>Nilai 2 kalau</th></tr>
  <tr><td>1</td><td>Pembuka</td><td>Dalam 10 detik pertama sudah ada hook dan produk di tangan.</td></tr>
  <tr><td>2</td><td>Tidak ada jeda</td><td>Tidak pernah diam lebih dari 10 detik, tidak pernah meninggalkan frame.</td></tr>
  <tr><td>3</td><td>Produk prioritas</td><td>Yang dibawakan dan disematkan adalah produk baru dan kurang laku. Best seller hanya saat ditanya.</td></tr>
  <tr><td>4</td><td>Kalimat inti</td><td>Untuk siapa, bukti, harga, nomor keranjang terdengar tiap 30 sampai 40 detik.</td></tr>
  <tr><td>5</td><td>Loop jualan</td><td>Hook, bukti, harga, ajak beli, sapa dan jawab berulang dengan sudut berbeda.</td></tr>
  <tr><td>6</td><td>Demo</td><td>Memakai barang nyata, close-up, dan papan hitung. Spesifikasi disebut.</td></tr>
  <tr><td>7</td><td>Melayani penonton</td><td>Penonton baru disapa dengan nama dan ditanya acara serta jumlahnya.</td></tr>
  <tr><td>8</td><td>Menjawab</td><td>Pola ulangi, jawab dengan bukti, ajak checkout.</td></tr>
  <tr><td>9</td><td>Menaikkan pesanan</td><td>Menawarkan tamu + 10%, naik ukuran, atau produk pasangan dengan alasan.</td></tr>
  <tr><td>10</td><td>Disiplin &amp; aturan</td><td>Tanpa HP pribadi, tanpa ngobrol di luar jualan, tanpa pelanggaran platform.</td></tr>
</table>

<h3>Setelah setiap shift</h3>
<ol class="check">
  <li><b>Catat angka dari Dasbor LIVE</b>: tayangan, durasi menonton rata-rata, Tayangan &gt;1 mnt, CTR LIVE, pesanan, dan produk prioritas yang terjual.</li>
  <li><b>Buka "Lihat diagnosis"</b> sesi itu bersama atasan. Lihat butir mana yang ditandai TikTok "Perlu dioptimalkan".</li>
  <li><b>Tonton ulang 10 menit rekamanmu</b>, pilih bagian yang sepi. Nilai dengan rubrik di atas.</li>
  <li><b>Pilih satu butir dengan nilai terendah.</b> Itu fokus perbaikan di shift berikutnya.</li>
  <li><b>Catat 3 pertanyaan</b> yang paling sering muncul, dan laporkan kendala: stok habis, sampel kurang, harga tidak sesuai.</li>
  <li><b>Rapikan meja</b> dan kartu produk untuk host berikutnya.</li>
</ol>
<div class="note">Satu perbaikan kecil setiap shift lebih berguna daripada sepuluh rencana. Ukurannya sederhana: durasi menonton rata-rata, CTR LIVE, dan persentase pesanan minggu ini dibanding minggu lalu.</div>
<div class="note warn" style="margin-top:12px">Materi selesai di sini. Setelah ini ada latihan soal dengan pembahasan, yang tidak dinilai. Sesudah latihan baru tes akhir: 40 soal, 30 menit, berupa kasus dan hitungan. Setiap soal diambil dari materi yang baru kamu baca. Nilai minimal lulus 80.</div>
`,
    cek: {
      q: "Setelah shift, kamu menonton ulang 10 menit rekaman live sendiri. Bagian mana yang paling berguna untuk dinilai?",
      o: [
        "Bagian saat penonton sedang sepi, dinilai dengan rubrik",
        "Bagian saat penonton paling ramai, karena paling banyak pesanan",
        "Sepuluh menit terakhir, karena paling mudah diingat",
      ],
      a: 0,
      why: "Kualitas host paling terlihat saat sepi. Dari situ pilih satu butir dengan nilai terendah untuk diperbaiki.",
    },
  },
];
