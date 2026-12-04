// public/js/questions.js
// Bank soal test administrasi CS e-commerce (Shopee & TikTok Shop) — VERSI PUBLIK.
// PENTING: file ini dimuat di browser kandidat, jadi TIDAK berisi kunci jawaban.
// Kunci jawaban (correctIndex) hanya ada di server: api/_lib/questionBank.js
// Kalau mengubah/menambah soal di sini, pastikan juga update api/_lib/questionBank.js
// dengan question id yang SAMA persis (dan urutan correctIndex yang sesuai).

const TEST_CONFIG = {
  totalTimeLimitMinutes: 20, // satu timer untuk SEMUA soal (pengetahuan + simulasi komplain)
  knowledgeTimeLimitMinutes: 20,
  maxComplaintExchanges: 5, // maksimal jumlah balasan AI customer per simulasi
  minComplaintExchanges: 3, // minimal jumlah balasan CS sebelum boleh "Selesaikan Test"
  typingDurationSeconds: 60, // tes kecepatan mengetik di akhir (timer terpisah)
};

const QUESTION_BANK = [
  // ---------- MULTIPLE CHOICE ----------
  {
    id: "mc-01",
    type: "multiple_choice",
    text: "Seorang pembeli komplain barang belum sampai padahal status resi sudah 'Terkirim'. Langkah pertama yang paling tepat adalah?",
    options: [
      "Minta pembeli menunggu 1x24 jam karena status kurir biasanya terlambat update",
      "Minta pembeli cek ke tetangga/satpam, lalu bantu lacak detail resinya",
      "Langsung ajukan klaim paket hilang ke kurir dan janjikan kirim ulang hari ini",
      "Jelaskan bahwa status Terkirim berarti paket sudah sah diterima pembeli",
    ],
  },
  {
    id: "mc-02",
    type: "multiple_choice",
    text: "Dalam kebijakan umum marketplace (Shopee/TikTok Shop), Garansi/Perlindungan pembeli pada dasarnya berfungsi untuk?",
    options: [
      "Menjamin pembeli mendapat harga termurah dibanding toko lain di platform",
      "Menahan dana pembeli sampai pesanan dikonfirmasi, jadi penengah saat sengketa",
      "Mengganti semua barang rusak tanpa perlu bukti dari pembeli maupun penjual",
      "Memberi kompensasi otomatis ke pembeli setiap kali pengiriman terlambat",
    ],
  },
  {
    id: "mc-03",
    type: "multiple_choice",
    text: "Pembeli menulis pesan dengan huruf kapital semua dan nada marah karena barang rusak. Respons pembuka yang paling tepat dari CS adalah?",
    options: [
      "Balas dengan tegas dan minta pembeli menulis dengan sopan sebelum dibantu",
      "Minta maaf, akui masalahnya, lalu minta foto/video bukti kerusakan",
      "Langsung tawarkan refund penuh supaya pembeli cepat tenang tanpa cek bukti",
      "Jelaskan bahwa barang sudah dicek sebelum dikirim, jadi rusaknya dari kurir",
    ],
  },
  {
    id: "mc-04",
    type: "multiple_choice",
    text: "Kapan sebaiknya sebuah keluhan pembeli dieskalasi ke tim/atasan (bukan diselesaikan sendiri oleh CS baru)?",
    options: [
      "Setiap kali pembeli memakai nada tinggi atau huruf kapital di chat",
      "Saat ada potensi kerugian besar, indikasi penipuan, atau di luar wewenang CS",
      "Setelah CS sudah membalas lebih dari tiga kali tapi pembeli belum puas",
      "Hanya jika pembeli secara langsung meminta bicara dengan atasan toko",
    ],
  },
  {
    id: "mc-05",
    type: "multiple_choice",
    text: "Pembeli minta COD (Cash on Delivery) dibatalkan setelah paket sudah dikirim oleh kurir. Sikap CS yang tepat?",
    options: [
      "Jelaskan status & kebijakan COD, termasuk opsi menolak paket saat kurir tiba",
      "Batalkan pesanan di sistem lalu minta kurir mengembalikan paket ke gudang",
      "Sarankan pembeli tetap terima paket lalu ajukan retur agar tidak kena sanksi",
      "Jelaskan COD tidak bisa dibatalkan, lalu tetap minta pembeli membayar ke kurir",
    ],
  },
  {
    id: "mc-06",
    type: "multiple_choice",
    text: "Apa perbedaan mendasar antara 'refund' dan 'retur' dalam konteks umum belanja online?",
    options: [
      "Refund untuk barang rusak, retur untuk barang yang salah ukuran atau warna",
      "Refund = pengembalian dana, retur = pengembalian barang ke penjual",
      "Refund diproses oleh marketplace, sedangkan retur diproses oleh pihak kurir",
      "Keduanya sama, hanya istilah berbeda antara Shopee dan TikTok Shop",
    ],
  },
  {
    id: "mc-07",
    type: "multiple_choice",
    text: "Pembeli menuduh toko melakukan penipuan di chat publik/rating produk. Respons yang paling profesional?",
    options: [
      "Balas di kolom publik dengan bukti lengkap transaksi dan data pembeli tersebut",
      "Jawab tenang dan faktual di publik, lalu ajak lanjut lewat chat pribadi",
      "Minta tim menyembunyikan komentar itu dulu, baru hubungi pembeli lewat chat",
      "Tidak perlu dibalas di publik, cukup kirim permintaan maaf lewat chat pribadi",
    ],
  },
  {
    id: "mc-08",
    type: "multiple_choice",
    text: "Manakah informasi yang WAJIB diverifikasi CS sebelum memproses refund/kompensasi?",
    options: [
      "Nama lengkap, alamat rumah, dan nomor KTP pembeli sesuai identitas resmi",
      "Nomor pesanan, bukti foto/video, dan kecocokan dengan status di sistem",
      "Riwayat belanja pembeli dan berapa kali ia pernah komplain sebelumnya",
      "Rating yang diberikan pembeli dan apakah ulasannya sudah ditulis di toko",
    ],
  },
  {
    id: "mc-09",
    type: "multiple_choice",
    text: "Target waktu respons (response time) yang cepat di live chat marketplace penting terutama karena?",
    options: [
      "Supaya chat bisa ditutup cepat dan jumlah tiket per hari terlihat banyak",
      "Memengaruhi metrik performa toko serta kepuasan dan kepercayaan pembeli",
      "Karena marketplace memotong saldo toko setiap kali chat telat dibalas",
      "Karena pembeli otomatis dapat voucher kalau chat tidak dibalas 5 menit",
    ],
  },
  {
    id: "mc-10",
    type: "multiple_choice",
    text: "Pembeli salah memasukkan alamat pengiriman dan pesanan sudah diproses toko. Tindakan CS yang tepat?",
    options: [
      "Minta pembeli menunggu paket sampai lalu ubah alamatnya langsung ke kurir",
      "Cek apakah pesanan masih bisa diubah/dibatalkan, lalu jelaskan opsinya",
      "Langsung ubah alamat di label pengiriman tanpa perlu cek status pesanan",
      "Jelaskan alamat tidak bisa diubah, jadi pesanan tetap dikirim seperti semula",
    ],
  },
  {
    id: "mc-11",
    type: "multiple_choice",
    text: "Dalam SOP layanan pelanggan, apa fungsi utama mencatat/mengklasifikasikan setiap tiket komplain (mis. 'barang rusak', 'salah kirim', 'keterlambatan')?",
    options: [
      "Sebagai dasar menentukan bonus CS yang paling banyak menutup tiket",
      "Agar pola masalah berulang terlihat untuk perbaikan dan laporan manajemen",
      "Supaya pembeli yang sering komplain bisa ditandai dan diblokir otomatis",
      "Untuk memenuhi syarat audit marketplace yang wajib setiap akhir bulan",
    ],
  },
  {
    id: "mc-12",
    type: "multiple_choice",
    text: "Pembeli TikTok Shop komplain lewat kolom komentar video live bahwa pesanannya belum diproses. Prioritas tindakan CS?",
    options: [
      "Balas lengkap di komentar live supaya penonton lain lihat tokonya responsif",
      "Balas singkat dan sopan, lalu arahkan ke chat resmi untuk dicek lebih lanjut",
      "Minta host live langsung membacakan status pesanan pembeli tersebut",
      "Hapus komentarnya agar live tidak terganggu, lalu cari pembelinya nanti",
    ],
  },

  {
    id: "mc-13",
    type: "multiple_choice",
    text: "Pembeli Shopee mengeluh nomor resi yang diberikan tidak valid saat dicek di aplikasi kurir. Langkah CS yang paling tepat?",
    options: [
      "Minta pembeli menunggu 1x24 jam karena resi memang butuh waktu untuk aktif",
      "Cek ulang resi di sistem, pastikan tidak salah ketik, lalu konfirmasi ulang",
      "Langsung buatkan resi baru dan kirim ulang barangnya ke pembeli hari ini",
      "Sarankan pembeli cek di aplikasi kurir lain karena mungkin beda ekspedisi",
    ],
  },
  {
    id: "mc-14",
    type: "multiple_choice",
    text: "Apa yang sebaiknya TIDAK dilakukan CS saat menjawab chat pelanggan yang sedang emosi?",
    options: [
      "Meminta maaf atas ketidaknyamanan yang sedang dialami pelanggan",
      "Memakai kata-kata yang menyalahkan atau meremehkan keluhan",
      "Menawarkan solusi konkret sesuai kebijakan yang berlaku",
      "Mengonfirmasi ulang detail masalah sebelum memberi solusi",
    ],
  },
  {
    id: "mc-15",
    type: "multiple_choice",
    text: "Pembeli bertanya status pesanan yang masih 'Diproses' padahal sudah 3 hari, dan CS sendiri belum tahu penyebabnya. Sikap paling tepat?",
    options: [
      "Bilang barang sudah dikirim supaya pembeli tenang, sambil cek ke gudang",
      "Jujur sedang dicek ke gudang, beri estimasi update, lalu follow up",
      "Sarankan pembeli batalkan pesanan agar dana segera kembali ke rekening",
      "Jelaskan pesanan diproses berurutan, jadi pembeli cukup menunggu saja",
    ],
  },
  {
    id: "mc-16",
    type: "multiple_choice",
    text: "Dalam menangani banyak chat sekaligus di jam sibuk, prioritas penanganan yang paling wajar adalah?",
    options: [
      "Jawab sesuai urutan masuk, siapa yang chat duluan dibalas duluan",
      "Dahulukan kasus mendesak/berisiko tanpa membiarkan chat lain terlalu lama",
      "Dahulukan pembeli yang belanjanya paling besar atau pelanggan langganan",
      "Kirim balasan template ke semua chat dulu, baru dijawab detail satu-satu",
    ],
  },
  {
    id: "mc-17",
    type: "multiple_choice",
    text: "Pembeli minta data pribadi CS (nomor WhatsApp pribadi/alamat rumah) di luar sistem resmi toko. Respons yang tepat?",
    options: [
      "Berikan nomor pribadi asal pembeli janji tidak menyebarkannya ke orang lain",
      "Tolak dengan sopan dan jelaskan komunikasi tetap lewat chat resmi toko",
      "Berikan nomor kantor atasan supaya pembeli merasa ditangani lebih serius",
      "Abaikan permintaan itu dan lanjutkan membahas masalah pesanannya saja",
    ],
  },
  {
    id: "mc-18",
    type: "multiple_choice",
    text: "Apa tujuan utama CS mengonfirmasi ulang (misal membacakan kembali) detail komplain pembeli sebelum memproses solusi?",
    options: [
      "Supaya percakapan terlihat panjang dan sesuai standar durasi layanan",
      "Memastikan tidak ada salah paham soal masalah/data sebelum solusi diproses",
      "Agar pembeli sadar kesalahannya sendiri sebelum CS memberi penjelasan",
      "Untuk mengulur waktu sambil menunggu jawaban dari tim gudang",
    ],
  },

  {
    id: "mc-19",
    type: "multiple_choice",
    text: "Pembeli bilang paketnya diterima dalam keadaan kosong (isi hilang). Bukti apa yang paling kuat untuk diminta CS sebelum proses klaim?",
    options: [
      "Video unboxing dari paket masih tersegel, plus foto label resinya",
      "Foto isi paket setelah dibuka, ditambah foto barang di atas timbangan",
      "Screenshot halaman pesanan yang menunjukkan status sudah diterima",
      "Pernyataan tertulis pembeli yang disertai foto KTP sebagai jaminan",
    ],
  },
  {
    id: "mc-20",
    type: "multiple_choice",
    text: "Pembeli menawar harga lewat chat dan minta diskon di luar promo yang berlaku. Respons CS yang paling tepat?",
    options: [
      "Beri diskon kecil di luar promo supaya pembeli tidak jadi pindah toko",
      "Tolak dengan tegas dan jelaskan bahwa toko tidak melayani tawar-menawar",
      "Jelaskan sopan bahwa harga sesuai tertera, lalu infokan promo yang ada",
      "Janjikan diskon di pembelian berikutnya asal pembeli checkout sekarang",
    ],
  },
  {
    id: "mc-21",
    type: "multiple_choice",
    text: "Ada chat yang mengaku dari 'pihak Shopee/TikTok' dan meminta kode OTP akun toko untuk 'verifikasi'. Apa yang harus dilakukan CS?",
    options: [
      "Berikan OTP karena chat itu memakai logo, nama, dan centang resmi marketplace",
      "Minta bukti identitas pengirim dulu, baru berikan kode OTP-nya",
      "Teruskan kode ke pemilik toko agar beliau yang memberikan langsung",
      "Jangan berikan OTP ke siapa pun dan laporkan ke atasan sebagai penipuan",
    ],
  },
  {
    id: "mc-22",
    type: "multiple_choice",
    text: "Stok produk di etalase tertulis tersedia, tapi ternyata di gudang habis setelah pembeli membayar. Langkah CS yang paling tepat?",
    options: [
      "Hubungi pembeli, minta maaf, tawarkan tunggu restock, ganti varian, atau batal",
      "Kirim varian lain yang paling mirip tanpa konfirmasi agar pesanan tidak telat dikirim",
      "Biarkan pesanan batal otomatis oleh sistem supaya dana kembali sendiri",
      "Tunggu restock diam-diam lalu kirim begitu barang datang ke gudang",
    ],
  },
  {
    id: "mc-23",
    type: "multiple_choice",
    text: "Pembeli bertanya hal teknis produk yang CS belum tahu jawabannya. Sikap yang paling tepat?",
    options: [
      "Jawab sesuai perkiraan dulu supaya pembeli tidak menunggu terlalu lama",
      "Arahkan pembeli membaca deskripsi produk karena semua info sudah ada di sana",
      "Jujur akan dicek ke tim produk, beri perkiraan waktu, lalu kabari lagi",
      "Sarankan pembeli menghubungi pabrik atau brand resminya secara langsung",
    ],
  },
  {
    id: "mc-24",
    type: "multiple_choice",
    text: "Pembeli sudah lama tidak membalas setelah CS memberi solusi. Apa yang sebaiknya dilakukan?",
    options: [
      "Kirim follow-up singkat yang sopan, lalu tutup tiket jika tetap tidak dibalas",
      "Tutup tiket langsung karena pembeli yang diam berarti masalahnya sudah beres",
      "Kirim pesan ulang tiap jam sampai pembeli membalas agar tiket tidak menggantung",
      "Tandai pembeli sebagai tidak responsif dan abaikan jika ia chat lagi nanti",
    ],
  },

  // ---------- TES FOKUS / KETELITIAN (cocokkan dua deret) ----------
  // Tipe ini menguji ketelitian kandidat membandingkan dua deret angka/kode,
  // skill yang relevan untuk mencocokkan nomor resi, nomor pesanan, dsb.
  {
    id: "fc-01",
    type: "focus_match",
    text: "Perhatikan dua deret berikut. Apakah keduanya SAMA PERSIS atau BERBEDA?",
    pairA: "23718327183721",
    pairB: "23718327183721",
  },
  {
    id: "fc-02",
    type: "focus_match",
    text: "Perhatikan dua deret berikut. Apakah keduanya SAMA PERSIS atau BERBEDA?",
    pairA: "23718327183721",
    pairB: "23718327183712",
  },
  {
    id: "fc-03",
    type: "focus_match",
    text: "Perhatikan dua deret berikut. Apakah keduanya SAMA PERSIS atau BERBEDA?",
    pairA: "SPXID0098172633",
    pairB: "SPXID0098172633",
  },
  {
    id: "fc-04",
    type: "focus_match",
    text: "Perhatikan dua deret berikut. Apakah keduanya SAMA PERSIS atau BERBEDA?",
    pairA: "SPXID0098172633",
    pairB: "SPXID0098712633",
  },
  {
    id: "fc-05",
    type: "focus_match",
    text: "Perhatikan dua deret berikut. Apakah keduanya SAMA PERSIS atau BERBEDA?",
    pairA: "INV-2026-081204-JKT",
    pairB: "INV-2026-081204-JKT",
  },
  {
    id: "fc-06",
    type: "focus_match",
    text: "Perhatikan dua deret berikut. Apakah keduanya SAMA PERSIS atau BERBEDA?",
    pairA: "INV-2026-081204-JKT",
    pairB: "INV-2026-081240-JKT",
  },
  {
    id: "fc-07",
    type: "focus_match",
    text: "Perhatikan dua deret berikut. Apakah keduanya SAMA PERSIS atau BERBEDA?",
    pairA: "081234567890",
    pairB: "081234567890",
  },
  {
    id: "fc-08",
    type: "focus_match",
    text: "Perhatikan dua deret berikut. Apakah keduanya SAMA PERSIS atau BERBEDA?",
    pairA: "081234567890",
    pairB: "081234657890",
  },

  {
    id: "fc-09",
    type: "focus_match",
    text: "Perhatikan dua deret berikut. Apakah keduanya SAMA PERSIS atau BERBEDA?",
    pairA: "JX4829301556ID",
    pairB: "JX4829301556ID",
  },
  {
    id: "fc-10",
    type: "focus_match",
    text: "Perhatikan dua deret berikut. Apakah keduanya SAMA PERSIS atau BERBEDA?",
    pairA: "260312QKB7XW4M",
    pairB: "260312QKB7WX4M",
  },
  {
    id: "fc-11",
    type: "focus_match",
    text: "Perhatikan dua deret berikut. Apakah keduanya SAMA PERSIS atau BERBEDA?",
    pairA: "Rp1.284.500",
    pairB: "Rp1.248.500",
  },
  {
    id: "fc-12",
    type: "focus_match",
    text: "Perhatikan dua deret berikut. Apakah keduanya SAMA PERSIS atau BERBEDA?",
    pairA: "Jl. Mangga Dua Raya No. 18B",
    pairB: "Jl. Mangga Dua Raya No. 18B",
  },

  // ---------- ESSAY / SKENARIO TERTULIS ----------
  {
    id: "es-01",
    type: "essay",
    text:
      "Tuliskan contoh balasan chat (2-4 kalimat) untuk pembeli yang komplain menerima produk berbeda warna dari yang dipesan di Shopee. Gunakan nada sopan, empatik, dan solutif.",
  },
  {
    id: "es-02",
    type: "essay",
    text:
      "Seorang pembeli TikTok Shop meminta refund penuh padahal video unboxing yang ia kirim tidak menunjukkan kerusakan yang jelas, dan kebijakan toko mensyaratkan bukti jelas untuk refund. Bagaimana kamu menjelaskan situasi ini ke pembeli tanpa membuatnya makin marah?",
  },
  {
    id: "es-03",
    type: "essay",
    text:
      "Jelaskan singkat bagaimana kamu akan menangani pembeli yang memberi rating bintang 1 disertai ulasan negatif, padahal menurut catatan sistem pesanan sudah terkirim tepat waktu dan sesuai pesanan.",
  },
  {
    id: "es-04",
    type: "essay",
    text:
      "Menurutmu, apa 3 hal terpenting yang harus dimiliki seorang CS e-commerce agar pembeli tetap percaya pada toko meskipun sedang komplain? Jelaskan singkat alasannya.",
  },
  {
    id: "es-05",
    type: "essay",
    text:
      "Ceritakan pengalamanmu (atau bayangkan situasinya) saat harus menangani dua komplain berbeda dari dua pembeli di waktu bersamaan. Bagaimana kamu mengatur prioritas dan waktu supaya keduanya tetap terlayani dengan baik?",
  },
  {
    id: "es-06",
    type: "essay",
    text:
      "Seorang pembeli sudah 3x membalas dengan nada semakin kesal karena merasa masalahnya belum juga selesai, padahal menurutmu kamu sudah menjelaskan solusinya dengan jelas. Apa yang akan kamu lakukan selanjutnya?",
  },
];

// Hitung total soal per tipe untuk keperluan skor & progres
const MC_QUESTIONS = QUESTION_BANK.filter((q) => q.type === "multiple_choice");
const FOCUS_QUESTIONS = QUESTION_BANK.filter((q) => q.type === "focus_match");
const ESSAY_QUESTIONS = QUESTION_BANK.filter((q) => q.type === "essay");
