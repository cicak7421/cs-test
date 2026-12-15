// scripts/cek-soal-materi.js
// Memeriksa bahwa setiap soal tes (api/_lib/liveQuiz.js) benar-benar punya dasar di materi
// (public/live/materi.js). Jalankan setiap kali materi atau soal diubah:
//   node scripts/cek-soal-materi.js
// Gagal (exit 1) kalau ada soal yang dasarnya tidak ditemukan di modulnya.
const path = require("path");
global.window = {};
require(path.join(__dirname, "../public/live/materi.js"));
const MODS = global.window.LIVE_MODULES;
const { QUESTIONS, MODULE_NAMES } = require(path.join(__dirname, "../api/_lib/liveQuiz.js"));

const norm = (s) => String(s)
  .replace(/<[^>]+>/g, " ")
  .replace(/&amp;/g, "&").replace(/&gt;/g, ">").replace(/&lt;/g, "<").replace(/&rarr;/g, "→").replace(/&nbsp;/g, " ")
  .replace(/\s+([.,:;?!])/g, "$1")
  .replace(/\s+/g, " ").trim().toLowerCase();

const text = {};
MODS.forEach((m) => { text[m.id] = norm(m.judul + " " + m.ringkas + " " + m.html); });

let bad = 0;
const perModule = {};
const ids = new Set();
QUESTIONS.forEach((q) => {
  const err = (msg) => { bad++; console.log("SALAH " + q.id + ": " + msg); };
  if (ids.has(q.id)) err("id ganda"); ids.add(q.id);
  if (!text[q.m]) return err("modul " + q.m + " tidak ada di materi");
  if (!MODULE_NAMES[q.m]) err("nama modul belum diisi");
  if (!Array.isArray(q.o) || q.o.length !== 4) err("pilihan harus 4");
  if (new Set(q.o).size !== q.o.length) err("ada pilihan kembar");
  if (!(q.a >= 0 && q.a < q.o.length)) err("kunci di luar pilihan");
  if (!q.s) err("bagian (s) kosong");
  const ds = Array.isArray(q.d) ? q.d : [q.d];
  if (!ds.length || !ds[0]) err("dasar (d) kosong");
  ds.forEach((d) => { if (!text[q.m].includes(norm(d))) err('dasar tidak ditemukan di ' + q.m + ': "' + d + '"'); });
  const len = q.o.map((s) => s.length);
  const others = len.filter((_, i) => i !== q.a);
  if (len[q.a] > Math.max(...others) + 14) err("jawaban benar jauh lebih panjang dari pengecoh (" + len.join("/") + ")");
  perModule[q.m] = (perModule[q.m] || 0) + 1;
});
MODS.forEach((m) => { if (!perModule[m.id]) { bad++; console.log("SALAH: modul " + m.id + " tidak punya soal"); } });

// soal latihan di materi tidak boleh sama dengan soal tes
const tesQ = new Set(QUESTIONS.map((q) => norm(q.q)));
MODS.forEach((m) => ["cek", "cek2"].forEach((k) => { if (m[k] && tesQ.has(norm(m[k].q))) { bad++; console.log("SALAH: latihan " + m.id + "." + k + " sama dengan soal tes"); } }));

console.log(MODS.length + " modul, " + QUESTIONS.length + " soal. Soal per modul: " + MODS.map((m) => m.id + "=" + (perModule[m.id] || 0)).join(" "));
if (bad) { console.log(bad + " masalah ditemukan."); process.exit(1); }
console.log("OK: semua soal punya dasar kalimat di modulnya.");
