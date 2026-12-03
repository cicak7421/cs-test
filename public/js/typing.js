// public/js/typing.js — Tes kecepatan mengetik (tahap terakhir)
(function () {
  const candidateId = sessionStorage.getItem("candidate_id");
  if (!candidateId) {
    window.location.href = "/index.html";
    return;
  }

  const DURATION =
    ((typeof TEST_CONFIG !== "undefined" && TEST_CONFIG.typingDurationSeconds) || 60) * 1000;

  // Kata acak (huruf kecil semua, tanpa tanda baca) yang sering dipakai CS marketplace.
  // Tiap kandidat mendapat urutan acak, jadi tidak membentuk kalimat yang nyambung.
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

  function buildTarget() {
    // ±120 kata acak (±750 karakter): cukup panjang supaya tidak habis dalam 60 detik.
    const out = [];
    let prev = "";
    while (out.length < 120) {
      const w = WORDS[Math.floor(Math.random() * WORDS.length)];
      if (w === prev) continue; // hindari kata sama berturut-turut
      out.push(w);
      prev = w;
    }
    return out.join(" ");
  }

  const $ = (id) => document.getElementById(id);
  $("ticketNo").textContent = "Sesi #" + candidateId.slice(0, 8).toUpperCase();
  $("durLabel").textContent = Math.round(DURATION / 1000) + " detik";

  const target = buildTarget();
  const input = $("typingInput");
  const targetEl = $("targetText");
  const timerValueEl = $("timerValue");
  const timerBoxEl = $("timerBox");

  // Render teks target sebagai span per karakter
  const spans = [];
  for (const ch of target) {
    const sp = document.createElement("span");
    sp.textContent = ch;
    targetEl.appendChild(sp);
    spans.push(sp);
  }

  let startedAt = 0;
  let done = false;
  let pasteCount = 0;

  function stats() {
    const typed = input.value;
    let correct = 0;
    for (let i = 0; i < typed.length && i < target.length; i++) if (typed[i] === target[i]) correct++;
    const elapsed = startedAt ? Math.min(DURATION, Date.now() - startedAt) : 0;
    const minutes = Math.max(5000, elapsed) / 60000;
    return {
      typed,
      correct,
      elapsed,
      wpm: typed.length ? Math.round(correct / 5 / minutes) : 0,
      acc: typed.length ? Math.round((correct / typed.length) * 100) : 100,
    };
  }

  let lastLen = 0;
  function paint() {
    const typed = input.value;
    const upTo = Math.max(lastLen, typed.length) + 1;
    for (let i = 0; i < Math.min(upTo, spans.length); i++) {
      const sp = spans[i];
      if (i < typed.length) sp.className = typed[i] === target[i] ? "ok" : "bad";
      else sp.className = i === typed.length ? "cur" : "";
    }
    lastLen = typed.length;
    // Gulir supaya karakter aktif tetap terlihat
    const cur = spans[Math.min(typed.length, spans.length - 1)];
    if (cur) {
      const top = cur.offsetTop - targetEl.offsetTop;
      if (top > targetEl.scrollTop + targetEl.clientHeight - 40 || top < targetEl.scrollTop) {
        targetEl.scrollTop = Math.max(0, top - 30);
      }
    }
    const s = stats();
    $("wpmLive").textContent = s.wpm + " WPM";
    $("accLive").textContent = "Akurasi " + s.acc + "%";
    if (typed.length >= target.length) finish(false);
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

  function start() {
    $("introCard").hidden = true;
    $("typingCard").hidden = false;
    startedAt = Date.now();
    paint();
    input.focus();
    tick();
  }

  async function finish(violation) {
    if (done) return;
    done = true;
    Guard.stop();
    input.disabled = true;
    $("finishBtn").disabled = true;
    const s = stats();

    const req = fetch("/api/submit-typing", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      keepalive: true,
      body: JSON.stringify({
        candidate_id: candidateId,
        target,
        typed: s.typed,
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
    setTimeout(() => (window.location.href = "/done.html"), 3000);
  }

  // Cegah copy-paste / drag teks ke kolom ketik
  ["paste", "drop"].forEach((ev) =>
    input.addEventListener(ev, (e) => {
      e.preventDefault();
      pasteCount++;
    })
  );
  targetEl.addEventListener("copy", (e) => e.preventDefault());
  input.addEventListener("input", paint);
  input.addEventListener("keydown", (e) => {
    if (e.key === "Enter") e.preventDefault(); // teks satu paragraf
  });
  $("startBtn").addEventListener("click", start);
  $("finishBtn").addEventListener("click", () => finish(false));

  Guard.start({ onTerminate: () => finish(true) });
})();
