// Panel hasil training host live. Login memakai password admin yang sama dengan panel HR.
(function () {
  "use strict";
  const token = sessionStorage.getItem("admin_token");
  if (!token) { location.href = "/admin-login.html?next=/live/admin.html"; return; }
  const $ = (id) => document.getElementById(id);
  const esc = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const dur = (s) => (s == null ? "-" : s >= 3600 ? Math.floor(s / 3600) + "j " + Math.round((s % 3600) / 60) + "m" : Math.floor(s / 60) + "m " + (s % 60) + "d");
  const dt = (iso) => iso ? new Date(iso).toLocaleString("id-ID", { day: "numeric", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" }) : "-";
  let all = [], pass = 80, modNames = {};
  const nSkip = (a) => (Array.isArray(a.skipped_modules) ? a.skipped_modules.length : 0);

  async function api(url, opt) {
    const res = await fetch(url, Object.assign({ headers: { "Content-Type": "application/json", Authorization: "Bearer " + token } }, opt || {}));
    const d = await res.json().catch(() => ({}));
    if (res.status === 401) { sessionStorage.removeItem("admin_token"); location.href = "/admin-login.html?next=/live/admin.html"; throw new Error("Sesi habis"); }
    if (!res.ok) throw new Error(d.error || "Gagal memuat data.");
    return d;
  }

  $("hostLink").textContent = location.origin + "/live/";
  $("copy").onclick = () => { navigator.clipboard && navigator.clipboard.writeText(location.origin + "/live/"); $("copy").textContent = "Tersalin"; setTimeout(() => $("copy").textContent = "Salin", 1500); };
  $("logout").onclick = () => { sessionStorage.removeItem("admin_token"); location.href = "/admin-login.html?next=/live/admin.html"; };

  const key = (a) => (a.phone || a.host_name || "").toLowerCase();
  function attemptsOf(a) { return all.filter((x) => key(x) === key(a) && x.status === "submitted").length; }

  function rows() {
    const q = $("q").value.trim().toLowerCase();
    let list = all.slice();
    if ($("mode").value === "best") {
      const best = {};
      list.forEach((a) => {
        const k = key(a), cur = best[k];
        const score = a.status === "submitted" ? a.percent : -1;
        const curScore = cur ? (cur.status === "submitted" ? cur.percent : -1) : -2;
        if (score > curScore || (score === curScore && new Date(a.started_at) > new Date(cur.started_at))) best[k] = a;
      });
      list = Object.values(best);
    }
    const st = $("st").value;
    return list.filter((a) => {
      if (q && !(a.host_name || "").toLowerCase().includes(q) && !(a.phone || "").includes(q)) return false;
      if (st === "pass") return a.status === "submitted" && a.passed;
      if (st === "fail") return a.status === "submitted" && !a.passed;
      if (st === "prog") return a.status !== "submitted";
      return true;
    }).sort((a, b) => new Date(b.started_at) - new Date(a.started_at));
  }

  function render() {
    const sub = all.filter((a) => a.status === "submitted");
    const hosts = new Set(all.map(key));
    const passedHosts = new Set(sub.filter((a) => a.passed).map(key));
    const avg = sub.length ? Math.round(sub.reduce((t, a) => t + (a.percent || 0), 0) / sub.length) : 0;
    $("stats").innerHTML = [["Host ikut training", hosts.size], ["Host lulus", passedHosts.size], ["Tes dikumpulkan", sub.length], ["Rata-rata nilai", sub.length ? avg : "-"]]
      .map(([l, v]) => `<div class="stat"><span>${l}</span><b>${v}</b></div>`).join("");
    const list = rows();
    $("tb").innerHTML = list.length ? list.map((a) => {
      const status = a.status !== "submitted" ? '<span class="chip prog">Belum dikumpulkan</span>' : a.passed ? '<span class="chip ok">Lulus</span>' : '<span class="chip no">Belum lulus</span>';
      return `<tr class="row" data-id="${a.id}"><td><b>${esc(a.host_name)}</b><div class="muted" style="font-size:12.5px">${esc(a.phone)}</div></td>
        <td>${dt(a.started_at)}</td><td><b>${a.status === "submitted" ? a.percent : "-"}</b>${a.status === "submitted" ? `<span class="muted"> · ${a.score}/${a.total}</span>` : ""}</td>
        <td>${status}${a.auto_submitted ? ' <span class="chip prog">Waktu habis</span>' : ""}</td><td>${attemptsOf(a)}</td>
        <td>${dur(a.training_seconds)}${nSkip(a) ? `<div><span class="chip no">${nSkip(a)} modul dilewati</span></div>` : ""}</td><td>${dur(a.duration_seconds)}</td><td>${a.tab_switches ? `<b style="color:#DC2626">${a.tab_switches}x</b>` : "0"}</td></tr>`;
    }).join("") : '<tr><td colspan="8" class="muted" style="padding:24px">Belum ada data. Bagikan link training ke host.</td></tr>';
  }

  async function load() {
    $("err").innerHTML = "";
    try { const d = await api("/api/live?action=results"); all = d.attempts || []; pass = d.pass_percent || 80; modNames = d.module_names || {}; render(); }
    catch (e) { $("err").innerHTML = `<div class="error-box">${esc(e.message)}</div>`; $("tb").innerHTML = ""; }
  }

  async function openDetail(id) {
    $("drawer").classList.add("open");
    $("dp").innerHTML = '<p class="muted">Memuat...</p>';
    try {
      const d = await api("/api/live?action=detail&id=" + id);
      const a = d.attempt;
      const mods = (a.module_scores || []).map((m) => { const p = Math.round((m.correct / m.total) * 100); return `<div class="mod-bar ${p < 75 ? "low" : ""}"><span>${esc(m.name)}</span><div class="bar"><i style="width:${p}%"></i></div><b>${m.correct}/${m.total}</b></div>`; }).join("");
      const qs = a.status === "submitted" ? d.questions.map((q, n) => {
        const ok = q.chosen === q.correct;
        return `<div class="ans-item ${ok ? "" : "bad"}"><div class="muted" style="font-size:12px;font-weight:700">${n + 1}. ${esc(q.module)} · ${ok ? "Benar" : q.chosen == null ? "Tidak dijawab" : "Salah"}</div><b>${esc(q.q)}</b>
          <ol type="A">${q.options.map((o, i) => `<li class="${i === q.correct ? "c" : i === q.chosen ? "x" : ""}">${esc(o)}</li>`).join("")}</ol>${ok ? "" : `<div class="basis"><b>Dasar di materi</b> · bagian "${esc(q.section || "")}"<br>${(q.basis || []).map((b) => "“" + esc(b) + "”").join(" … ")}</div>`}</div>`;
      }).join("") : '<p class="muted">Tes ini belum dikumpulkan (host menutup halaman atau masih mengerjakan).</p>';
      $("dp").innerHTML = `<div style="display:flex;justify-content:space-between;gap:10px;align-items:flex-start">
        <div><h2 style="font-size:22px">${esc(a.host_name)}</h2><p class="muted" style="margin:4px 0 0">${esc(a.phone)} · ${dt(a.started_at)}</p></div>
        <button class="btn btn-ghost btn-sm" id="close">Tutup</button></div>
        <div class="stats" style="grid-template-columns:repeat(3,1fr)"><div class="stat"><span>Nilai</span><b>${a.status === "submitted" ? a.percent : "-"}</b></div><div class="stat"><span>Baca materi</span><b style="font-size:20px">${dur(a.training_seconds)}</b></div><div class="stat"><span>Keluar halaman</span><b>${a.tab_switches || 0}x</b></div></div>
        ${nSkip(a) ? `<div class="note warn" style="margin:0 0 16px"><b>${nSkip(a)} modul dilewati sebelum waktu bacanya habis:</b> ${a.skipped_modules.map((id) => esc("Modul " + id.slice(1) + " " + (modNames[id] || ""))).join(", ")}</div>` : ""}
        ${mods ? `<h3 style="font-size:16px">Nilai per modul</h3><div class="mod-bars">${mods}</div>` : ""}
        <h3 style="font-size:16px;margin:16px 0 10px">Jawaban per soal</h3>${qs}
        <div style="margin-top:18px"><button class="btn btn-danger btn-sm" id="del">Hapus percobaan ini</button></div>`;
      $("close").onclick = close;
      $("del").onclick = async () => {
        if (!confirm("Hapus percobaan tes ini? Data tidak bisa dikembalikan.")) return;
        try { await api("/api/live", { method: "POST", body: JSON.stringify({ action: "delete", ids: [id] }) }); close(); load(); } catch (e) { alert(e.message); }
      };
    } catch (e) { $("dp").innerHTML = `<div class="error-box">${esc(e.message)}</div><button class="btn btn-ghost btn-sm" id="close">Tutup</button>`; $("close").onclick = close; }
  }
  async function openBank() {
    $("drawer").classList.add("open");
    $("dp").innerHTML = '<p class="muted">Memuat...</p>';
    try {
      const d = await api("/api/live?action=bank");
      let lastMod = "";
      const body = d.questions.map((q, n) => {
        const head = q.module_id !== lastMod ? `<h3 class="bank-mod">Modul ${esc(q.module_id.slice(1))} · ${esc(q.module)}</h3>` : "";
        lastMod = q.module_id;
        return head + `<div class="ans-item"><div class="muted" style="font-size:12px;font-weight:700">Soal ${n + 1}</div><b>${esc(q.q)}</b>
          <ol type="A">${q.options.map((o, i) => `<li class="${i === q.correct ? "c" : ""}">${esc(o)}</li>`).join("")}</ol>
          <div class="basis"><b>Dasar di materi</b> · Modul ${esc(q.module_id.slice(1))}, bagian "${esc(q.section)}"<br>${q.basis.map((b) => "“" + esc(b) + "”").join(" … ")}</div></div>`;
      }).join("");
      $("dp").innerHTML = `<div style="display:flex;justify-content:space-between;gap:10px;align-items:flex-start">
        <div><h2 style="font-size:22px">Soal, kunci, dan dasar materinya</h2><p class="muted" style="margin:4px 0 0">${d.questions.length} soal · ${d.time_limit_minutes} menit · lulus ${d.pass_percent}. Jawaban benar berwarna hijau. Di tes, urutan soal dan pilihan diacak. Halaman ini hanya bisa dibuka atasan.</p></div>
        <button class="btn btn-ghost btn-sm" id="close">Tutup</button></div>${body}`;
      $("close").onclick = close;
    } catch (e) { $("dp").innerHTML = `<div class="error-box">${esc(e.message)}</div><button class="btn btn-ghost btn-sm" id="close">Tutup</button>`; $("close").onclick = close; }
  }
  $("bank").onclick = openBank;
  function close() { $("drawer").classList.remove("open"); }
  $("drawer").onclick = (e) => { if (e.target.id === "drawer") close(); };
  $("tb").onclick = (e) => { const tr = e.target.closest("tr.row"); if (tr) openDetail(tr.dataset.id); };
  ["q", "mode", "st"].forEach((id) => $(id).addEventListener("input", render));
  $("reload").onclick = load;
  $("csv").onclick = () => {
    const head = ["Nama", "WA", "Mulai tes", "Status", "Nilai", "Benar", "Total", "Lulus", "Baca materi (detik)", "Modul dilewati", "Lama tes (detik)", "Keluar halaman"];
    const lines = [head].concat(rows().map((a) => [a.host_name, a.phone, a.started_at, a.status, a.percent, a.score, a.total, a.passed ? "ya" : "tidak", a.training_seconds, nSkip(a), a.duration_seconds, a.tab_switches]));
    const csv = lines.map((r) => r.map((v) => `"${String(v == null ? "" : v).replace(/"/g, '""')}"`).join(",")).join("\n");
    const url = URL.createObjectURL(new Blob(["﻿" + csv], { type: "text/csv" }));
    const l = document.createElement("a"); l.href = url; l.download = "hasil-host-live.csv"; l.click(); URL.revokeObjectURL(url);
  };
  load();
})();
