// api/live.js
// Training & tes host live BagusBag Jakarta. Satu function untuk semua aksi
// (paket Vercel Hobby maksimal 12 serverless function).
//
// Publik (host):
//   POST { action: "start", name, phone, training_seconds, skipped_modules } -> buat percobaan tes, kirim soal acak tanpa kunci
//   POST { action: "submit", attempt_id, answers: {qid: idx}, tab_switches, auto_submitted } -> nilai di server
// Admin (Authorization: Bearer <ADMIN_API_TOKEN>):
//   GET  ?action=results                 -> semua percobaan
//   GET  ?action=detail&id=<uuid>        -> jawaban per soal + kunci
//   GET  ?action=bank                    -> semua soal + kunci + dasar materinya (untuk ditinjau atasan)
//   POST { action: "delete", ids: [...] } -> hapus percobaan

const { getSupabaseAdmin } = require("./_lib/supabaseClient");
const T = require("./_lib/tables");
const { requireAdmin } = require("./_lib/adminAuth");
const { QUESTIONS, MODULE_NAMES, PASS_PERCENT, TIME_LIMIT_MINUTES } = require("./_lib/liveQuiz");

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const GRACE_SECONDS = 90;

function shuffle(arr) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function publicQuestions() {
  return shuffle(QUESTIONS).map((q) => ({
    id: q.id,
    q: q.q,
    o: shuffle(q.o.map((t, i) => ({ i, t }))),
  }));
}

function grade(answers) {
  const byModule = {};
  let score = 0;
  const detail = QUESTIONS.map((q) => {
    const raw = answers && Object.prototype.hasOwnProperty.call(answers, q.id) ? answers[q.id] : null;
    const chosen = Number.isInteger(raw) && raw >= 0 && raw < q.o.length ? raw : null;
    const correct = chosen === q.a;
    if (correct) score++;
    const m = byModule[q.m] || (byModule[q.m] = { module: q.m, name: MODULE_NAMES[q.m] || q.m, correct: 0, total: 0 });
    m.total++;
    if (correct) m.correct++;
    return { id: q.id, chosen, correct };
  });
  const total = QUESTIONS.length;
  const percent = Math.round((score / total) * 100);
  return { score, total, percent, passed: percent >= PASS_PERCENT, modules: Object.values(byModule), detail };
}

async function start(body, res) {
  const name = String(body.name || "").trim().slice(0, 80);
  const phone = String(body.phone || "").replace(/\D/g, "").slice(0, 16);
  if (name.length < 2) return res.status(400).json({ error: "Nama wajib diisi." });
  if (!/^(0|62)8\d{7,12}$/.test(phone)) return res.status(400).json({ error: "Nomor WhatsApp belum benar. Contoh: 081234567890." });
  const training_seconds = Math.max(0, Math.min(parseInt(body.training_seconds, 10) || 0, 24 * 3600));

  // modul yang dilewati host sebelum waktu bacanya habis (dikirim browser, hanya id modul yang dikenal)
  const skipped_modules = (Array.isArray(body.skipped_modules) ? body.skipped_modules : [])
    .filter((x) => typeof x === "string" && Object.prototype.hasOwnProperty.call(MODULE_NAMES, x));
  const row = { host_name: name, phone, training_seconds, total: QUESTIONS.length, skipped_modules: [...new Set(skipped_modules)] };

  const supabase = getSupabaseAdmin();
  let { data, error } = await supabase.from(T.LIVE_ATTEMPTS).insert(row).select("id, started_at").single();
  if (error && /skipped_modules/.test(String(error.message || ""))) {
    // kolom skipped_modules belum dibuat di database: tetap izinkan tes berjalan
    delete row.skipped_modules;
    ({ data, error } = await supabase.from(T.LIVE_ATTEMPTS).insert(row).select("id, started_at").single());
  }
  if (error) throw error;

  return res.status(200).json({
    attempt_id: data.id,
    started_at: data.started_at,
    time_limit_minutes: TIME_LIMIT_MINUTES,
    pass_percent: PASS_PERCENT,
    questions: publicQuestions(),
  });
}

async function submit(body, res) {
  const id = String(body.attempt_id || "");
  if (!UUID.test(id)) return res.status(400).json({ error: "Sesi tes tidak valid." });
  const supabase = getSupabaseAdmin();

  const { data: att, error: e1 } = await supabase
    .from(T.LIVE_ATTEMPTS)
    .select("id, status, started_at")
    .eq("id", id)
    .single();
  if (e1 || !att) return res.status(404).json({ error: "Sesi tes tidak ditemukan." });
  if (att.status === "submitted") return res.status(409).json({ error: "Tes ini sudah dikumpulkan." });

  const answers = body.answers && typeof body.answers === "object" ? body.answers : {};
  const g = grade(answers);
  const now = new Date();
  const duration = Math.round((now - new Date(att.started_at)) / 1000);
  const late = duration > TIME_LIMIT_MINUTES * 60 + GRACE_SECONDS;

  const { error: e2 } = await supabase
    .from(T.LIVE_ATTEMPTS)
    .update({
      status: "submitted",
      submitted_at: now.toISOString(),
      duration_seconds: duration,
      score: g.score,
      total: g.total,
      percent: g.percent,
      passed: g.passed,
      module_scores: g.modules,
      answers: g.detail,
      tab_switches: Math.max(0, Math.min(parseInt(body.tab_switches, 10) || 0, 999)),
      auto_submitted: !!body.auto_submitted || late,
    })
    .eq("id", id)
    .eq("status", "in_progress");
  if (e2) throw e2;

  // Kunci jawaban tidak dikirim ke host; hanya skor dan skor per modul.
  return res.status(200).json({
    score: g.score,
    total: g.total,
    percent: g.percent,
    passed: g.passed,
    pass_percent: PASS_PERCENT,
    modules: g.modules,
  });
}

async function results(res) {
  const cols = "id, host_name, phone, status, training_seconds, started_at, submitted_at, duration_seconds, score, total, percent, passed, module_scores, tab_switches, auto_submitted";
  const supabase = getSupabaseAdmin();
  const run = (sel) => supabase.from(T.LIVE_ATTEMPTS).select(sel).order("started_at", { ascending: false }).limit(2000);
  let { data, error } = await run(cols + ", skipped_modules");
  if (error && /skipped_modules/.test(String(error.message || ""))) ({ data, error } = await run(cols));
  if (error) throw error;
  return res.status(200).json({ attempts: data, pass_percent: PASS_PERCENT, module_names: MODULE_NAMES });
}

async function detail(id, res) {
  if (!UUID.test(String(id || ""))) return res.status(400).json({ error: "id tidak valid." });
  const { data, error } = await getSupabaseAdmin().from(T.LIVE_ATTEMPTS).select("*").eq("id", id).single();
  if (error || !data) return res.status(404).json({ error: "Data tidak ditemukan." });
  const chosenById = {};
  (data.answers || []).forEach((a) => { chosenById[a.id] = a.chosen; });
  const questions = QUESTIONS.map((q) => ({
    id: q.id,
    module: MODULE_NAMES[q.m] || q.m,
    section: q.s || "",
    basis: Array.isArray(q.d) ? q.d : [q.d],
    q: q.q,
    options: q.o,
    correct: q.a,
    chosen: Object.prototype.hasOwnProperty.call(chosenById, q.id) ? chosenById[q.id] : null,
  }));
  return res.status(200).json({ attempt: data, questions });
}

function bank(res) {
  return res.status(200).json({
    pass_percent: PASS_PERCENT,
    time_limit_minutes: TIME_LIMIT_MINUTES,
    questions: QUESTIONS.map((q) => ({
      id: q.id,
      module_id: q.m,
      module: MODULE_NAMES[q.m] || q.m,
      section: q.s || "",
      basis: Array.isArray(q.d) ? q.d : [q.d],
      q: q.q,
      options: q.o,
      correct: q.a,
    })),
  });
}

async function remove(body, res) {
  const ids = (Array.isArray(body.ids) ? body.ids : []).filter((x) => typeof x === "string" && UUID.test(x)).slice(0, 500);
  if (!ids.length) return res.status(400).json({ error: "Pilih minimal satu data." });
  const { data, error } = await getSupabaseAdmin().from(T.LIVE_ATTEMPTS).delete().in("id", ids).select("id");
  if (error) throw error;
  return res.status(200).json({ deleted: (data || []).length });
}

module.exports = async (req, res) => {
  try {
    if (req.method === "GET") {
      if (!requireAdmin(req, res)) return;
      const action = req.query && req.query.action;
      if (action === "results") return await results(res);
      if (action === "detail") return await detail(req.query.id, res);
      if (action === "bank") return bank(res);
      return res.status(400).json({ error: "Aksi tidak dikenal." });
    }
    if (req.method !== "POST") return res.status(405).json({ error: "Method not allowed" });

    const body = req.body || {};
    if (body.action === "start") return await start(body, res);
    if (body.action === "submit") return await submit(body, res);
    if (body.action === "delete") {
      if (!requireAdmin(req, res)) return;
      return await remove(body, res);
    }
    return res.status(400).json({ error: "Aksi tidak dikenal." });
  } catch (err) {
    console.error("live error:", err);
    const msg = String((err && err.message) || "");
    const code = String((err && err.code) || "");
    let hint = "";
    if (code === "42P01" || code === "PGRST205" || /does not exist|could not find the table/i.test(msg)) {
      hint = " (Tabel cs_live_attempts belum dibuat. Jalankan supabase-schema.sql.)";
    } else if (code === "42501" || /permission denied/i.test(msg)) {
      hint = " (Role cs_app belum diberi akses ke cs_live_attempts. Jalankan supabase-schema.sql.)";
    }
    return res.status(500).json({ error: "Terjadi kesalahan server. Coba lagi." + hint });
  }
};
