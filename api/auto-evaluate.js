// api/auto-evaluate.js
// POST { candidate_id }
// -> dipanggil otomatis dari browser kandidat (keepalive) begitu tes selesai,
//    supaya HR tidak perlu klik "Nilai dengan AI". Hanya menilai kandidat yang
//    statusnya sudah "completed" dan BELUM pernah dinilai, jadi aman dipanggil berulang.
//    Kalau gagal, HR tetap bisa menilai dari panel admin (panel juga menilai otomatis
//    kandidat yang tertinggal).

const { getSupabaseAdmin } = require("./_lib/supabaseClient");
const T = require("./_lib/tables");
const { evaluateCandidate } = require("./_lib/evaluateCandidate");

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

module.exports = async (req, res) => {
  if (req.method !== "POST") return res.status(405).json({ error: "Method not allowed" });

  try {
    const { candidate_id } = req.body || {};
    if (!candidate_id) return res.status(400).json({ error: "candidate_id wajib diisi." });

    const supabase = getSupabaseAdmin();

    // Request penanda "selesai" bisa jalan bersamaan dengan request ini:
    // tunggu sebentar sampai status jadi completed.
    let cand = null;
    for (let i = 0; i < 8; i++) {
      const { data } = await supabase
        .from(T.CANDIDATES)
        .select("id, status, evaluated_at")
        .eq("id", candidate_id)
        .single();
      cand = data;
      if (!cand || cand.status === "completed") break;
      await sleep(1000);
    }

    if (!cand) return res.status(404).json({ error: "Kandidat tidak ditemukan." });
    if (cand.evaluated_at) return res.status(200).json({ skipped: "sudah dinilai" });
    if (cand.status !== "completed") return res.status(200).json({ skipped: "tes belum selesai" });

    const result = await evaluateCandidate(supabase, candidate_id);
    return res.status(200).json({ evaluated: true, total_score: result.total_score });
  } catch (err) {
    console.error("auto-evaluate error:", err);
    return res.status(500).json({ error: "Penilaian otomatis gagal." });
  }
};
