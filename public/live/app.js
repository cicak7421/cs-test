// public/live/app.js — alur: data diri -> materi per modul -> tes -> hasil.
// Progres disimpan di localStorage supaya aman kalau halaman ter-refresh.
(function () {
  "use strict";
  const MODS = window.LIVE_MODULES || [];
  const KEY = "bb_live_v3";
  const app = document.getElementById("app");
  const topRight = document.getElementById("topRight");
  const modal = document.getElementById("modal");
  const modalBox = document.getElementById("modalBox");

  const esc = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const fmt = (s) => { s = Math.max(0, Math.round(s)); return Math.floor(s / 60) + ":" + String(s % 60).padStart(2, "0"); };

  let S = load();
  function load() {
    try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { return {}; }
  }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} }
  S.read = S.read || {};

  const isDone = (id) => !!(S.read[id] && S.read[id].done);
  const allDone = () => MODS.every((m) => isDone(m.id));
  const totalTrainSecs = () => MODS.reduce((t, m) => t + ((S.read[m.id] && S.read[m.id].secs) || 0), 0);

  let tick = null;
  function stopTick() { if (tick) { clearInterval(tick); tick = null; } }

  function showModal(html) { modalBox.innerHTML = html; modal.hidden = false; }
  function hideModal() { modal.hidden = true; modalBox.innerHTML = ""; }

  async function api(body) {
    const res = await fetch("/api/live", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) { const e = new Error(data.error || "Koneksi bermasalah. Coba lagi."); e.status = res.status; throw e; }
    return data;
  }

  function route() {
    stopTick();
    window.scrollTo(0, 0);
    if (!S.host) return viewWelcome();
    if (S.test && S.test.attempt_id) return viewTest();
    if (S.view === "result" && S.lastResult) return viewResult();
    if (S.view === "ready" && allDone()) return viewReady();
    return viewLesson(S.cur || firstOpen());
  }
  function firstOpen() { const m = MODS.find((x) => !isDone(x.id)); return (m || MODS[0]).id; }
  function setTop(html) { topRight.innerHTML = html || ""; }
  function hostTop() {
    setTop(`<span class="hide-sm">${esc(S.host.name)}</span><button class="btn btn-ghost btn-sm" id="swap">Ganti host</button>`);
    document.getElementById("swap").onclick = () => {
      showModal(`<h3>Ganti host?</h3><p class="muted">Progres materi <b>${esc(S.host.name)}</b> di perangkat ini akan dihapus. Hasil tes yang sudah dikumpulkan tetap tersimpan di server.</p><div class="modal-actions"><button class="btn btn-ghost btn-sm" id="mc">Batal</button><button class="btn btn-danger btn-sm" id="mo">Ganti host</button></div>`);
      document.getElementById("mc").onclick = hideModal;
      document.getElementById("mo").onclick = () => { hideModal(); stopTick(); S = { read: {} }; save(); route(); };
    };
  }

  // ---------------- 1. Data diri ----------------
  function viewWelcome() {
    setTop('<span class="hide-sm">Khusus host live</span>');
    app.innerHTML = `
<section class="hero">
  <div>
    <span class="pill">Training lanjutan host live</span>
    <h1>Jualan tetap jalan, ramai atau sepi.</h1>
    <p class="lead">Untuk host yang sudah pernah live. Isinya bukan dasar, tetapi cara menaikkan pesanan dari penonton yang sama: membaca angka live, loop jualan 3 menit, menaikkan nilai pesanan, dan playbook saat ramai maupun sepi. Baca semua modul, kerjakan latihannya, lalu ikuti tes di akhir.</p>
    <div class="steps">
      <div class="step"><span class="step-n">1</span><div><b>${MODS.length} modul materi</b><span>Sekitar 60 menit. Disusun dari angka Dasbor LIVE dan 17 butir penilaian TikTok. Tiap modul ada latihan kasus.</span></div></div>
      <div class="step"><span class="step-n">2</span><div><b>Tes pilihan ganda</b><span>40 soal kasus dan hitungan, 30 menit. Semua soal diambil dari materi. Nilai minimal lulus 80.</span></div></div>
      <div class="step"><span class="step-n">3</span><div><b>Hasil langsung keluar</b><span>Nilai dan modul yang perlu dipelajari ulang tampil setelah tes. Atasan menerima hasilnya.</span></div></div>
    </div>
  </div>
  <div>
    <div class="hero-img"><img src="/live/img/host-setup.jpg" alt="Host live BagusBag di depan meja produk" /></div>
    <div class="card">
      <h3 style="font-size:20px;margin-bottom:4px">Mulai training</h3>
      <p class="muted" style="font-size:14px;margin:0">Isi nama dan nomor WhatsApp yang kamu pakai di kantor.</p>
      <div id="err"></div>
      <form id="f">
        <label for="nm">Nama lengkap</label>
        <input type="text" id="nm" required minlength="2" autocomplete="name" placeholder="Nama kamu" />
        <label for="ph">Nomor WhatsApp</label>
        <input type="tel" id="ph" required autocomplete="tel" placeholder="08xxxxxxxxxx" />
        <button class="btn btn-primary btn-block" style="margin-top:18px" type="submit">Mulai baca materi</button>
        <p class="form-foot">Progres tersimpan di HP atau laptop ini. Gunakan perangkat yang sama sampai tes selesai.</p>
      </form>
    </div>
  </div>
</section>`;
    document.getElementById("f").onsubmit = (e) => {
      e.preventDefault();
      const name = document.getElementById("nm").value.trim();
      const phone = document.getElementById("ph").value.replace(/\D/g, "");
      const err = document.getElementById("err");
      if (!/^(0|62)8\d{7,12}$/.test(phone)) { err.innerHTML = '<div class="error-box" style="margin-top:12px">Nomor WhatsApp belum benar. Contoh: 081234567890.</div>'; return; }
      S.host = { name, phone }; S.cur = MODS[0].id; save(); route();
    };
  }

  // ---------------- 2. Materi ----------------
  function sideHtml(curId) {
    const doneN = MODS.filter((m) => isDone(m.id)).length;
    let prevDone = true;
    const items = MODS.map((m) => {
      const open = isDone(m.id) || prevDone;
      prevDone = isDone(m.id);
      const cls = ["mod-link", isDone(m.id) ? "done" : "", m.id === curId ? "on" : ""].join(" ");
      return `<button class="${cls}" data-m="${m.id}" ${open ? "" : "disabled"} title="${esc(m.judul)}"><span class="mod-dot">${isDone(m.id) ? "✓" : m.no}</span><span class="mod-name">${esc(m.judul)}</span></button>`;
    }).join("");
    return `<aside class="side"><h4>Progres materi · ${doneN}/${MODS.length}</h4><div class="prog"><i style="width:${(doneN / MODS.length) * 100}%"></i></div>
      <div class="side-list">${items}</div>
      <div class="side-test"><button class="btn ${allDone() ? "btn-primary" : "btn-ghost"} btn-sm btn-block" id="goTest" ${allDone() ? "" : "disabled"}>${allDone() ? "Lanjut ke tes" : "Tes terbuka setelah semua modul"}</button></div></aside>`;
  }

  function practiceHtml(c, key) {
    const st = (S.read[S.cur] && S.read[S.cur][key]) || null;
    const opts = c.o.map((t, i) => {
      let cls = "opt";
      if (st && st.ok && i === c.a) cls += " right";
      else if (st && !st.ok && i === st.pick) cls += " wrong";
      return `<button class="${cls}" data-k="${key}" data-i="${i}" ${st && st.ok ? "disabled" : ""}>${esc(t)}</button>`;
    }).join("");
    let why = "";
    if (st) why = st.ok ? `<div class="why ok"><b>Benar.</b> ${esc(c.why)}</div>` : `<div class="why no"><b>Belum tepat.</b> Baca lagi bagian materi di atas, lalu coba pilih jawaban lain.</div>`;
    return `<section class="practice"><span class="kick">Latihan</span><h4>${esc(c.q)}</h4>${opts}${why}</section>`;
  }

  // urutan pilihan latihan diacak sekali per modul supaya jawaban tidak selalu di atas
  function shuffledCek(m, key) {
    const c = m[key];
    if (!c) return null;
    S.order = S.order || {};
    const k = m.id + "_" + key;
    if (!S.order[k] || S.order[k].length !== c.o.length) {
      const idx = c.o.map((_, i) => i);
      for (let i = idx.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [idx[i], idx[j]] = [idx[j], idx[i]]; }
      S.order[k] = idx; save();
    }
    const ord = S.order[k];
    return { q: c.q, why: c.why, o: ord.map((i) => c.o[i]), a: ord.indexOf(c.a) };
  }

  function viewLesson(id) {
    const m = MODS.find((x) => x.id === id) || MODS[0];
    S.cur = m.id; S.view = "lesson"; save();
    const r = (S.read[m.id] = S.read[m.id] || { secs: 0 });
    const need = r.need || m.minDetik;
    const keys = ["cek", "cek2"].filter((k) => m[k]);
    const cks = {}; keys.forEach((k) => { cks[k] = shuffledCek(m, k); });
    const idx = MODS.indexOf(m);
    const next = MODS[idx + 1];

    hostTop();
    app.innerHTML = `<div class="train">${sideHtml(m.id)}
      <article class="lesson">
        <div class="lesson-head"><span class="kick">Modul ${m.no} dari ${MODS.length}</span><h2>${esc(m.judul)}</h2><p>${esc(m.ringkas)}</p></div>
        <div class="lesson-body">${m.html}</div>
        <div id="prac">${keys.map((k) => practiceHtml(cks[k], k)).join("")}</div>
        <div class="lesson-nav">
          <button class="btn btn-ghost" id="prev" ${idx === 0 ? "hidden" : ""}>Modul sebelumnya</button>
          <span class="wait" id="wait"></span>
          <button class="btn btn-primary" id="next" disabled>${next ? "Selesai, lanjut modul " + next.no : "Selesai, lanjut ke tes"}</button>
        </div>
      </article></div>`;

    bindSide();
    document.getElementById("prev").onclick = () => viewLesson(MODS[idx - 1].id);

    const prac = document.getElementById("prac");
    prac.onclick = (e) => {
      const b = e.target.closest(".opt"); if (!b || b.disabled) return;
      const k = b.dataset.k, i = +b.dataset.i;
      r[k] = { pick: i, ok: i === cks[k].a }; save();
      prac.innerHTML = keys.map((kk) => practiceHtml(cks[kk], kk)).join("");
      update();
    };

    const nextBtn = document.getElementById("next");
    const wait = document.getElementById("wait");
    function update() {
      const left = need - r.secs;
      const practOk = keys.every((k) => r[k] && r[k].ok);
      const ok = r.done || (left <= 0 && practOk);
      nextBtn.disabled = !ok;
      if (r.done) wait.textContent = "";
      else if (left > 0) wait.textContent = "Baca dulu, tombol lanjut aktif dalam " + fmt(left);
      else if (!practOk) wait.textContent = "Jawab latihan dengan benar untuk lanjut";
      else wait.textContent = "";
    }
    update();
    tick = setInterval(() => {
      if (document.visibilityState !== "visible") return;
      r.secs = (r.secs || 0) + 1;
      if (r.secs % 5 === 0) save();
      update();
    }, 1000);

    nextBtn.onclick = () => {
      r.done = true; delete r.need; save();
      if (next) viewLesson(next.id); else { S.view = "ready"; save(); route(); }
    };
  }

  function bindSide() {
    document.querySelectorAll(".mod-link").forEach((b) => b.onclick = () => { stopTick(); viewLesson(b.dataset.m); window.scrollTo(0, 0); });
    const g = document.getElementById("goTest");
    if (g) g.onclick = () => { stopTick(); S.view = "ready"; save(); route(); };
  }

  // ---------------- 3. Siap tes ----------------
  function viewReady() {
    hostTop();
    const tries = (S.history || []).length;
    app.innerHTML = `<div class="test-wrap"><div class="card">
      <span class="pill">Tes akhir${tries ? " · percobaan ke-" + (tries + 1) : ""}</span>
      <h2 style="font-size:28px;margin:12px 0 6px">Siap ikut tes?</h2>
      <p class="muted">Kerjakan sendiri tanpa bertanya ke teman. Hasilnya dikirim ke atasan.</p>
      <div class="rules">
        <div class="step"><span class="step-n">1</span><div><b>40 soal pilihan ganda, 30 menit</b><span>Timer mulai begitu kamu menekan tombol di bawah. Waktu habis = jawaban otomatis dikumpulkan.</span></div></div>
        <div class="step"><span class="step-n">2</span><div><b>Nilai minimal lulus 80</b><span>Kalau belum lulus, kamu wajib membaca ulang modul yang nilainya rendah sebelum tes lagi.</span></div></div>
        <div class="step"><span class="step-n">3</span><div><b>Jangan pindah tab atau aplikasi</b><span>Setiap keluar dari halaman tes tercatat dan terlihat oleh atasan.</span></div></div>
      </div>
      <div id="err"></div>
      <div style="display:flex;gap:10px;flex-wrap:wrap">
        <button class="btn btn-ghost" id="back">Baca materi lagi</button>
        <button class="btn btn-primary" id="start">Mulai tes sekarang</button>
      </div>
    </div></div>`;
    document.getElementById("back").onclick = () => { S.view = "lesson"; save(); viewLesson(S.cur || MODS[0].id); };
    document.getElementById("start").onclick = async (e) => {
      const b = e.currentTarget; b.disabled = true; b.textContent = "Menyiapkan soal...";
      try {
        const d = await api({ action: "start", name: S.host.name, phone: S.host.phone, training_seconds: totalTrainSecs() });
        S.test = { attempt_id: d.attempt_id, started: Date.now(), limit: d.time_limit_minutes * 60, questions: d.questions, answers: {}, idx: 0, tabs: 0 };
        S.view = "test"; save(); route();
      } catch (err) {
        document.getElementById("err").innerHTML = `<div class="error-box">${esc(err.message)}</div>`;
        b.disabled = false; b.textContent = "Mulai tes sekarang";
      }
    };
  }

  // ---------------- 4. Tes ----------------
  let submitting = false;
  function viewTest() {
    const T = S.test;
    const Q = T.questions;
    const left = () => T.limit - (Date.now() - T.started) / 1000;
    setTop(`<span class="timer" id="tm">${fmt(left())}</span>`);

    function render() {
      const q = Q[T.idx];
      const answered = Object.keys(T.answers).length;
      app.innerHTML = `<div class="test-wrap"><div class="q-card">
        <div class="q-meta"><span>Soal ${T.idx + 1} dari ${Q.length}</span><span>${answered} terjawab</span></div>
        <div class="q-text">${esc(q.q)}</div>
        <div id="opts">${q.o.map((o) => `<button class="opt ${T.answers[q.id] === o.i ? "sel" : ""}" data-i="${o.i}">${esc(o.t)}</button>`).join("")}</div>
        <div class="lesson-nav">
          <button class="btn btn-ghost" id="pv" ${T.idx === 0 ? "disabled" : ""}>Sebelumnya</button>
          ${T.idx < Q.length - 1 ? '<button class="btn btn-primary" id="nx">Berikutnya</button>' : '<button class="btn btn-primary" id="fin">Kumpulkan jawaban</button>'}
        </div>
        <div class="q-grid">${Q.map((x, i) => `<button data-j="${i}" class="${i === T.idx ? "cur" : T.answers[x.id] != null ? "ans" : ""}">${i + 1}</button>`).join("")}</div>
      </div>
      <p class="muted" style="text-align:center;font-size:13px;margin-top:14px">Kamu bisa kembali ke soal mana pun lewat nomor di atas sebelum mengumpulkan.</p></div>`;
      document.getElementById("opts").onclick = (e) => {
        const b = e.target.closest(".opt"); if (!b) return;
        T.answers[q.id] = +b.dataset.i; save();
        if (T.idx < Q.length - 1) { setTimeout(() => { T.idx++; save(); render(); }, 180); } else render();
      };
      document.getElementById("pv").onclick = () => { T.idx--; save(); render(); };
      const nx = document.getElementById("nx"); if (nx) nx.onclick = () => { T.idx++; save(); render(); };
      const fin = document.getElementById("fin"); if (fin) fin.onclick = confirmSubmit;
      app.querySelector(".q-grid").onclick = (e) => { const b = e.target.closest("button"); if (!b) return; T.idx = +b.dataset.j; save(); render(); };
    }

    function confirmSubmit() {
      const empty = Q.length - Object.keys(T.answers).length;
      showModal(`<h3>Kumpulkan jawaban?</h3><p class="muted">${empty ? `Masih ada <b>${empty} soal</b> yang belum dijawab. Soal kosong dihitung salah.` : "Semua soal sudah dijawab. Jawaban tidak bisa diubah setelah dikumpulkan."}</p>
        <div class="modal-actions"><button class="btn btn-ghost btn-sm" id="mc">Cek lagi</button><button class="btn btn-primary btn-sm" id="mo">Kumpulkan</button></div>`);
      document.getElementById("mc").onclick = hideModal;
      document.getElementById("mo").onclick = () => { hideModal(); submit(false); };
    }

    render();
    tick = setInterval(() => {
      const l = left();
      const tm = document.getElementById("tm");
      if (tm) { tm.textContent = fmt(l); tm.classList.toggle("warn", l <= 120); }
      if (l <= 0) submit(true);
    }, 500);
    if (left() <= 0) submit(true);
  }

  async function submit(auto) {
    if (submitting || !S.test) return;
    submitting = true; stopTick();
    const T = S.test;
    showModal(`<h3>${auto ? "Waktu habis" : "Mengumpulkan jawaban"}</h3><p class="muted" id="sm">Jawaban sedang dinilai...</p>`);
    for (let i = 0; i < 4; i++) {
      try {
        const d = await api({ action: "submit", attempt_id: T.attempt_id, answers: T.answers, tab_switches: T.tabs, auto_submitted: !!auto });
        finish(d); return;
      } catch (err) {
        if (err.status === 409 || err.status === 404) { finish(null, err.message); return; }
        const sm = document.getElementById("sm"); if (sm) sm.textContent = "Koneksi bermasalah, mencoba lagi...";
        await new Promise((r) => setTimeout(r, 1500 * (i + 1)));
      }
    }
    submitting = false;
    showModal(`<h3>Gagal mengirim</h3><p class="muted">Jawabanmu masih tersimpan di perangkat ini. Periksa internet lalu tekan kirim ulang.</p><div class="modal-actions"><button class="btn btn-primary btn-sm" id="rt">Kirim ulang</button></div>`);
    document.getElementById("rt").onclick = () => submit(auto);
  }

  function finish(d, msg) {
    submitting = false; hideModal();
    const result = d ? { ...d, at: Date.now() } : { error: msg || "Tes sudah dikumpulkan.", at: Date.now() };
    S.history = (S.history || []).concat([{ at: result.at, percent: d ? d.percent : null }]);
    S.lastResult = result; S.test = null; S.view = "result";
    if (d && !d.passed) {
      // modul dengan nilai di bawah 75% wajib dibaca ulang (waktu minimal separuh)
      (d.modules || []).forEach((m) => {
        if (m.total && m.correct / m.total < 0.75) {
          const mod = MODS.find((x) => x.id === m.module);
          S.read[m.module] = { secs: 0, need: Math.ceil(((mod && mod.minDetik) || 60) / 2) };
        }
      });
      if (allDone()) { // semua modul di atas 75% tapi tetap belum lulus: ulang modul terendah
        const low = (d.modules || []).slice().sort((a, b) => a.correct / a.total - b.correct / b.total).slice(0, 2);
        low.forEach((m) => { const mod = MODS.find((x) => x.id === m.module); S.read[m.module] = { secs: 0, need: Math.ceil(((mod && mod.minDetik) || 60) / 2) }; });
      }
      S.cur = firstOpen();
    }
    save(); route();
  }

  // ---------------- 5. Hasil ----------------
  function viewResult() {
    const d = S.lastResult;
    hostTop();
    if (d.error) {
      app.innerHTML = `<div class="test-wrap"><div class="card"><h2>Tes sudah dikumpulkan</h2><p class="muted">${esc(d.error)}</p><button class="btn btn-primary" id="again">Kembali ke materi</button></div></div>`;
      document.getElementById("again").onclick = () => { S.view = "lesson"; save(); route(); };
      return;
    }
    const color = d.passed ? "#16A34A" : "#DC2626";
    const bars = (d.modules || []).map((m) => {
      const p = Math.round((m.correct / m.total) * 100);
      return `<div class="mod-bar ${p < 75 ? "low" : ""}"><span>${esc(m.name)}</span><div class="bar"><i style="width:${p}%"></i></div><b>${m.correct}/${m.total}</b></div>`;
    }).join("");
    const weak = MODS.filter((m) => !isDone(m.id));
    app.innerHTML = `<div class="test-wrap"><div class="card">
      <div class="result-top">
        <div class="score-ring" style="background:conic-gradient(${color} ${d.percent * 3.6}deg,#E2E8F0 0)"><div style="width:122px;height:122px;border-radius:50%;background:#fff;display:grid;place-items:center">${d.percent}</div></div>
        <span class="badge ${d.passed ? "pass" : "fail"}">${d.passed ? "LULUS" : "BELUM LULUS"}</span>
        <h2 style="font-size:24px;margin:14px 0 6px">${d.passed ? "Selamat, kamu lulus training host live." : "Nilai minimal lulus " + d.pass_percent + ". Pelajari ulang lalu coba lagi."}</h2>
        <p class="muted">${d.score} dari ${d.total} soal benar. Hasil ini sudah tercatat dan bisa dilihat atasan.</p>
      </div>
      <h3 style="font-size:17px;margin-top:18px">Nilai per modul</h3>
      <div class="mod-bars">${bars}</div>
      ${d.passed ? `<div class="note">Terapkan di live berikutnya: hook di setiap putaran, demo dengan barang nyata, tetap jualan saat sepi, dan fokus ke produk baru serta yang kurang laku.</div>`
        : `<div class="note warn">Modul yang wajib dibaca ulang sebelum tes lagi: <b>${weak.map((m) => esc(m.judul)).join(", ")}</b>.</div>`}
      <div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:20px">
        <button class="btn ${d.passed ? "btn-ghost" : "btn-primary"}" id="again">${d.passed ? "Buka materi lagi" : "Baca ulang modul"}</button>
      </div>
    </div></div>`;
    document.getElementById("again").onclick = () => { S.view = "lesson"; S.cur = firstOpen(); save(); route(); };
  }

  // Catat keluar halaman saat tes
  document.addEventListener("visibilitychange", () => {
    if (!S.test || submitting) return;
    if (document.visibilityState === "hidden") { S.test.tabs = (S.test.tabs || 0) + 1; save(); }
    else {
      showModal(`<h3>Kamu keluar dari halaman tes</h3><p class="muted">Tercatat ${S.test.tabs} kali. Timer tetap berjalan. Tetap di halaman ini sampai tes selesai.</p><div class="modal-actions"><button class="btn btn-primary btn-sm" id="ok">Lanjut tes</button></div>`);
      document.getElementById("ok").onclick = hideModal;
    }
  });

  route();
})();
