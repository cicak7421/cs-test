// public/js/typing.js — Tes kecepatan mengetik (tahap terakhir), model per kata
// Cara kerja (mirip 10fastfingers):
//  - Kata acak tampil di kotak dengan tinggi tetap; kata aktif di-highlight.
//  - Kandidat mengetik satu kata di kotak input. Spasi/Enter = kata dikunci, input
//    dikosongkan, lanjut ke kata berikutnya. Kata yang sudah lewat tidak bisa direvisi.
//  - Timer 60 detik mulai saat huruf pertama diketik.
(function () {
  const candidateId = sessionStorage.getItem("candidate_id");
  if (!candidateId) {
    window.location.href = "/index.html";
    return;
  }

  const DURATION =
    ((typeof TEST_CONFIG !== "undefined" && TEST_CONFIG.typingDurationSeconds) || 60) * 1000;

  // Kata acak (huruf kecil semua, tanpa tanda baca) yang sering dipakai CS marketplace.
  const WORDS = (
    "paket pesanan kurir resi alamat pembeli toko barang ukuran warna stok gudang " +
    "promo voucher ongkir refund retur dana saldo bayar transfer harga diskon produk " +
    "kemasan label segel rusak cacat hilang terlambat sampai kirim terima tukar ganti " +
    "cek bantu maaf terima kasih kakak mohon tunggu segera proses selesai batal ulang " +
    "foto video bukti nomor nama kota pulau hari jam minggu bulan cepat lambat aman " +
    "baru lama besar kecil hitam putih merah biru hijau abu sepatu tas baju celana " +
    "jaket topi kaos kemeja sandal dompet jam tangan kain bahan katun jahitan kancing " +
    "resleting tali sol karet ulasan bintang rating komplain keluhan solusi jawab tanya " +
    "chat pesan balas sopan ramah jelas teliti jujur sabar tenang tepat benar salah " +
    "cocok sesuai lengkap kurang lebih sisa habis tersedia kosong siap kemas antar jemput " +
    "aplikasi menu akun email nomor kode sistem data catat laporan tim atasan admin"
  ).split(" ");

  function buildWords(n) {
    const out = [];
    let prev = "";
    while (out.length < n) {
      const w = WORDS[Math.floor(Math.random() * WORDS.length)];
      if (w === prev) continue; // hindari kata sama berturut-turut
      out.push(w);
      prev = w;
    }
    return out;
  }

  const $ = (id) => document.getElementById(id);
  $("ticketNo").textContent = "Sesi #" + candidateId.slice(0, 8).toUpperCase();
  $("durLabel").textContent = Math.round(DURATION / 1000) + " detik";

  const words = buildWords(150); // jauh lebih banyak dari yang bisa diketik dalam 60 detik
  const typed = []; // kata yang sudah dikunci, per posisi
  const box = $("wordBox");
  const input = $("typingInput");
  const timerValueEl = $("timerValue");
  const timerBoxEl = $("timerBox");

  const spans = words.map((w) => {
    const sp = document.createElement("span");
    sp.className = "w";
    sp.textContent = w;
    box.appendChild(sp);
    box.appendChild(document.createTextNode(" "));
    return sp;
  });

  let startedAt = 0;
  let done = false;
  let pasteCount = 0;

  function stats() {
    let correctWords = 0;
    let correctChars = 0;
    typed.forEach((t, i) => {
      if (t === words[i]) {
        correctWords++;
        correctChars += t.length + 1; // +1 untuk spasi
      }
    });
    const elapsed = startedAt ? Math.min(DURATION, Date.now() - startedAt) : 0;
    const minutes = Math.max(5000, elapsed) / 60000;
    return {
      correctWords,
      wrongWords: typed.length - correctWords,
      wpm: typed.length ? Math.round(correctChars / 5 / minutes) : 0,
      acc: typed.length ? Math.round((correctWords / typed.length) * 100) : 100,
      elapsed,
    };
  }

  // Geser tampilan supaya baris kata aktif selalu di baris pertama kotak
  function scrollToCurrent() {
    const cur = spans[typed.length];
    if (!cur) return;
    box.scrollTop = Math.max(0, cur.offsetTop - spans[0].offsetTop);
  }

  function markCurrent() {
    const cur = spans[typed.length];
    if (!cur) return;
    const val = input.value;
    cur.className = "w cur" + (val && !words[typed.length].startsWith(val) ? " cur-bad" : "");
  }

  function updateLive() {
    const s = stats();
    $("wpmLive").textContent = s.wpm + " WPM";
    $("accLive").textContent = "Akurasi " + s.acc + "%";
  }

  function commitWord(value) {
    const i = typed.length;
    if (i >= words.length) return;
    typed.push(value);
    spans[i].className = "w " + (value === words[i] ? "ok" : "bad");
    if (typed.length >= words.length) return finish(false);
    scrollToCurrent();
    updateLive();
  }

  function fmt(ms) {
    const t = Math.max(0, Math.ceil(ms / 1000));
    return String(Math.floor(t / 60)).padStart(2, "0") + ":" + String(t % 60).padStart(2, "0");
  }

  function tick() {
    if (done) return;
    const remaining = DURATION - (Date.now() - startedAt);
    timerValueEl.textContent = fmt(remaining);
    if (remaining <= 10000) timerBoxEl.classList.add("warning");
    if (remaining <= 0) return finish(false);
    setTimeout(tick, 200);
  }

  // Input: spasi/Enter mengunci kata. Ditangani lewat event "input" supaya juga
  // jalan di keyboard HP (yang sering tidak mengirim keydown spasi).
  input.addEventListener("input", () => {
    if (done) return;
    if (!startedAt && input.value.trim()) {
      startedAt = Date.now();
      tick();
    }
    const val = input.value;
    if (/\s/.test(val)) {
      const parts = val.split(/\s+/);
      if (parts[0]) commitWord(parts[0]);
      // Sisa ketikan setelah spasi (kalau mengetik sangat cepat) jadi awal kata berikutnya
      input.value = parts.slice(1).join("");
    }
    markCurrent();
  });
  input.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      if (input.value.trim()) {
        commitWord(input.value.trim());
        input.value = "";
        markCurrent();
      }
    }
  });
  ["paste", "drop"].forEach((ev) =>
    input.addEventListener(ev, (e) => {
      e.preventDefault();
      pasteCount++;
    })
  );
  box.addEventListener("copy", (e) => e.preventDefault());
  box.addEventListener("click", () => input.focus());

  function start() {
    $("introCard").hidden = true;
    $("typingCard").hidden = false;
    markCurrent();
    scrollToCurrent();
    input.focus();
  }

  async function finish(violation) {
    if (done) return;
    done = true;
    Guard.stop();
    input.disabled = true;
    $("finishBtn").disabled = true;
    // Kata yang sedang diketik saat waktu habis tidak dihitung (belum dikunci)
    const s = stats();

    const req = fetch("/api/submit-typing", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      keepalive: true,
      body: JSON.stringify({
        candidate_id: candidateId,
        words: words.slice(0, typed.length),
        typed_words: typed,
        elapsed_ms: startedAt ? s.elapsed : 0,
        paste_count: pasteCount,
        tab_switches: Guard.count(),
        violation: !!violation,
      }),
    });

    // Seluruh tes selesai: minta penilaian AI otomatis (berjalan di latar belakang)
    fetch("/api/auto-evaluate", { method: "POST", headers: { "Content-Type": "application/json" }, keepalive: true, body: JSON.stringify({ candidate_id: candidateId }) }).catch(() => {});

    if (violation) {
      await Promise.race([req.catch(() => {}), new Promise((r) => setTimeout(r, 2500))]);
      sessionStorage.clear();
      window.location.href = "/done.html?r=violation";
      return;
    }

    $("typingCard").hidden = true;
    $("resultCard").hidden = false;
    $("resWpm").textContent = s.wpm;
    $("resAcc").textContent = s.acc + "%";
    $("resWords").textContent = s.correctWords + " kata benar · " + s.wrongWords + " kata salah";
    try {
      const res = await req;
      const data = await res.json().catch(() => ({}));
      if (res.ok) {
        $("resWpm").textContent = data.wpm;
        $("resAcc").textContent = data.accuracy + "%";
      }
      $("resNote").textContent = "Hasil tersimpan. Mengarahkan ke halaman akhir...";
    } catch (e) {
      $("resNote").textContent = "Hasil gagal tersimpan karena koneksi. Mengarahkan ke halaman akhir...";
    }
    sessionStorage.clear();
    setTimeout(() => (window.location.href = "/done.html"), 3500);
  }

  $("startBtn").addEventListener("click", start);
  $("finishBtn").addEventListener("click", () => finish(false));

  Guard.start({ onTerminate: () => finish(true) });
})();
