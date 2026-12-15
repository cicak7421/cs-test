# PT Tre Joy Ease Indonesia — Platform Seleksi Customer Service (Shopee & TikTok Shop)

Website untuk seleksi administrasi calon customer service e-commerce, mencakup:

1. **Form registrasi kandidat** (`index.html`)
2. **Tes pengetahuan** — pilihan ganda + esai, dengan timer countdown yang **otomatis submit** saat waktu habis (`test.html`)
3. **Simulasi menangani komplain** — AI (via Groq) berperan sebagai pelanggan Shopee/TikTok Shop yang komplain, kandidat membalas sebagai CS. Percakapan disimpan apa adanya (tanpa skor otomatis) untuk dibaca HR (`complaint.html`)
4. **Panel admin** — HR login lalu melihat semua kandidat, skor tes pengetahuan, jawaban esai, dan transkrip simulasi komplain (`admin.html`)

## Stack

- **Frontend**: HTML/CSS/JS statis (tanpa build step), konsisten dengan pola `packingsistem` kamu.
- **Backend**: Vercel Serverless Functions (folder `/api`, Node.js, CommonJS).
- **Database**: Supabase (Postgres).
- **AI Router**: Groq (OpenAI-compatible endpoint) dengan **auto-failover 6 API key** — kalau key-1 gagal/limit, otomatis coba key-2, dst sampai key-6.

## Setup

### 1. Supabase

1. Buat project baru di Supabase (atau pakai yang sudah ada).
2. Buka **SQL Editor**, jalankan seluruh isi `supabase-schema.sql`.
3. Catat **Project URL** dan **Service Role Key** (Settings → API) — JANGAN pakai anon key untuk ini karena semua akses lewat server.

### 2. Environment Variables

Salin `.env.example`, isi semua value-nya. Kalau deploy ke Vercel, masukkan lewat:
**Project → Settings → Environment Variables**.

Penting:
- `ADMIN_PASSWORD` — password yang diketik HR di halaman login.
- `ADMIN_API_TOKEN` — string acak panjang (generate sendiri, mis. `openssl rand -hex 32`), dipakai sebagai token sesi setelah login.
- `GROQ_API_KEY_1` s/d `GROQ_API_KEY_6` — isi minimal 1, idealnya semua 6 untuk failover maksimal.

**PENTING SOAL KEAMANAN**: jangan pernah taruh API key asli (Groq/Supabase) di kode, di file yang di-commit ke Git, atau di chat manapun. Selalu lewat Environment Variables. Kalau ada key yang pernah ter-expose (misal pernah dipaste di chat/tempat publik), sebaiknya **regenerate/revoke** key itu di dashboard Groq dan pakai yang baru.

### 3. Deploy ke Vercel

```bash
npm install -g vercel   # kalau belum ada
cd cs-test-platform
vercel                  # ikuti instruksi, hubungkan ke akun kamu
vercel --prod
```

Vercel otomatis mendeteksi:
- Semua file di `/public` sebagai static hosting.
- Semua file `.js` di `/api` (kecuali yang di folder `_lib`, diawali underscore) sebagai serverless function endpoint.

### 4. Akses

- Kandidat: `https://domain-kamu.vercel.app/`
- Admin/HR: `https://domain-kamu.vercel.app/admin-login.html`

## Kustomisasi

- **Soal tes**: edit `public/js/questions.js` (teks soal & pilihan) DAN `api/_lib/questionBank.js` (kunci jawaban, `question_id` harus sama persis di kedua file).
- **Durasi timer**: env var `TOTAL_TIME_LIMIT_MINUTES` (default 15 menit, satu timer untuk seluruh soal termasuk simulasi komplain). Ubah juga `totalTimeLimitMinutes` di `public/js/questions.js` dan teks di `public/index.html`.
- **Anti-curang**: `public/js/guard.js` mengakhiri tes otomatis jika kandidat pindah tab, membuka tab baru, minimize, atau menutup halaman.
- **Jumlah putaran simulasi komplain**: env var `MAX_COMPLAINT_EXCHANGES` (default 5 balasan CS per sesi).
- **Skenario/persona AI complaint**: edit array `TOPICS` dan `PERSONAS` di `api/generate-complaint.js`.

## Catatan Keamanan

- Kunci jawaban pilihan ganda **tidak pernah** dikirim ke browser kandidat — hanya ada di server (`api/_lib/questionBank.js`), sehingga tidak bisa diintip lewat DevTools.
- Akses tabel Supabase hanya lewat Service Role Key di server; RLS aktif tanpa policy publik sehingga anon key browser tidak bisa akses langsung.
- Panel admin dilindungi token sederhana (`ADMIN_API_TOKEN`) — cukup untuk tim kecil/internal. Kalau butuh multi-admin dengan akun terpisah, perlu ditambah sistem auth yang lebih lengkap (mis. Supabase Auth).


## Upgrade v2 (PT Tre Joy Ease Indonesia)

**Wajib:** jalankan ulang `supabase-schema.sql` di Supabase SQL Editor (aman untuk data lama, hanya menambah kolom).
Jika error pada `cs_uniq_candidates_email`, berarti ada email ganda di data lama; hapus duplikatnya lalu jalankan ulang.

Fitur baru untuk mendapatkan kandidat CS terbaik:
- **Skor akhir 0-100** = pilihan ganda & ketelitian 30% + esai 30% + simulasi komplain 40% (bobot di `api/_lib/scoring.js`).
- **Penilaian AI dengan rubrik CS** (`api/admin/update.js`, action `evaluate`): empati, penggalian informasi, solusi & kebijakan, profesionalisme, ketenangan. Menghasilkan skor esai, skor simulasi, ringkasan, kekuatan, dan catatan perhatian.
- **Ranking otomatis** di panel HR, filter status/keputusan, tombol "Nilai semua yang belum dinilai", dan unduh CSV.
- **Alur keputusan**: Baru, Shortlist, Interview, Diterima, Ditolak, plus catatan HR per kandidat.
- **Penanda integritas**: jumlah pindah tab dan paste di esai dicatat (hanya penanda, tidak mengurangi skor).
- **Anti pendaftar ganda**: satu email hanya bisa ikut tes satu kali; nomor WhatsApp kini wajib.
- `vercel.json` menambah batas durasi fungsi AI agar penilaian tidak timeout.

Skor AI adalah alat bantu penyaringan. Keputusan akhir tetap oleh HR setelah membaca jawaban dan transkrip.


## Akademi Host Live BagusBag (`/live`)

Modul terpisah untuk melatih dan menguji host live BagusBag Jakarta. Tidak mengubah alur tes CS.

- **Host**: `https://domain-kamu/live/` → isi nama & WhatsApp → 15 modul materi level lanjut untuk host berpengalaman (materi saja, ada waktu baca per modul; modul bisa dilewati lewat konfirmasi, tetapi modul yang dilewati terkunci sampai tes dan tercatat di panel atasan) → tahap Latihan: 18 soal latihan dengan pembahasan, tidak dinilai → tes akhir 40 soal pilihan ganda berupa kasus dan hitungan, 30 menit, lulus 80. Kalau belum lulus, modul yang nilainya rendah wajib dibaca ulang sebelum tes lagi.
- **Atasan**: `https://domain-kamu/live/admin.html` (password sama dengan panel HR) → nilai per host, nilai per modul, jawaban per soal, waktu baca materi, jumlah keluar halaman, unduh CSV.
- **Materi**: `public/live/materi.js`. Gambar di `public/live/img/`.
- **Soal & kunci jawaban**: `api/_lib/liveQuiz.js` (hanya di server; `a` = indeks jawaban benar, `m` = modul). Nilai lulus dan durasi juga di file ini.
- **API**: `api/live.js` (satu function untuk semua aksi, karena batas 12 function Vercel Hobby).
- **Database**: tabel `cs_live_attempts` (lihat bagian akhir `supabase-schema.sql`).

**Dasar materi.** Materi memakai nama metrik persis seperti di Dasbor LIVE (Seller Center), 17 butir penilaian LIVE yang ditampilkan TikTok di halaman "Lihat diagnosis", dan aturan BagusBag soal produk prioritas. Angka performa toko tidak ditulis di materi karena halaman `/live` bisa dibuka tanpa login; host diminta melihat angkanya sendiri di Dasbor LIVE.

**Soal harus sesuai materi.** Setiap soal di `api/_lib/liveQuiz.js` punya `s` (bagian di modul) dan `d` (kalimat materi yang menjadi dasar jawaban, dikutip persis). Jalankan `node scripts/cek-soal-materi.js` setiap kali materi atau soal diubah: script gagal kalau ada soal yang dasarnya tidak ditemukan di modulnya, ada modul tanpa soal, atau soal tes sama dengan soal latihan. Atasan bisa melihat semua soal, kunci, dan dasar materinya di panel hasil lewat tombol "Soal, kunci & dasar materi".
