// api/admin/update.js
// POST { candidate_id, decision?, hr_notes? }     -> ubah keputusan seleksi & catatan HR
// POST { action: "delete", candidate_ids: [...] } -> hapus data tes kandidat. Jawaban,
//      sesi simulasi, dan transkrip ikut terhapus (ON DELETE CASCADE). Tidak bisa dibatalkan.
// POST { action: "evaluate", candidate_id }       -> nilai (ulang) kandidat dengan AI (dulu api/admin/evaluate.js)
// (Hapus & nilai digabung di sini karena paket Vercel Hobby maksimal 12 serverless function.)

const { getSupabaseAdmin } = require("../_lib/supabaseClient");
const T = require("../_lib/tables");
const { requireAdmin } = require("../_lib/adminAuth");
const { evaluateCandidate } = require("../_lib/evaluateCandidate");

const DECISIONS = ["new", "shortlist", "interview", "hired", "rejected"];
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

async function deleteCandidates(body, res) {
  const ids = (Array.isArray(body.candidate_ids) ? body.candidate_ids : [body.candidate_id])
    .filter((id) => typeof id === "string" && UUID.test(id))
    .slice(0, 200);
  if (!ids.length) return res.status(400).json({ error: "Pilih minimal satu kandidat." });

  const { data, error } = await getSupabaseAdmin()
    .from(T.CANDIDATES)
    .delete()
    .in("id", ids)
    .select("id");
  if (error) throw error;
  return res.status(200).json({ deleted: (data || []).length });
}

module.exports = async (req, res) => {
  if (req.method !== "POST") return res.status(405).json({ error: "Method not allowed" });
  if (!requireAdmin(req, res)) return;

  try {
    const body = req.body || {};
    if (body.action === "delete") return await deleteCandidates(body, res);
    if (body.action === "evaluate") {
      if (!body.candidate_id) return res.status(400).json({ error: "candidate_id wajib diisi." });
      try {
        return res.status(200).json(await evaluateCandidate(getSupabaseAdmin(), body.candidate_id));
      } catch (err) {
        console.error("admin/update evaluate error:", err);
        if (/tidak ditemukan/.test(String(err && err.message))) return res.status(404).json({ error: "Kandidat tidak ditemukan." });
        return res.status(500).json({ error: "Penilaian AI gagal. Coba lagi sebentar." });
      }
    }

    const { candidate_id, decision, hr_notes } = body;
    if (!candidate_id) return res.status(400).json({ error: "candidate_id wajib diisi." });

    const patch = {};
    if (decision !== undefined) {
      if (!DECISIONS.includes(decision)) return res.status(400).json({ error: "Keputusan tidak valid." });
      patch.decision = decision;
    }
    if (hr_notes !== undefined) patch.hr_notes = String(hr_notes).slice(0, 2000);
    if (Object.keys(patch).length === 0) return res.status(400).json({ error: "Tidak ada perubahan." });

    const { error } = await getSupabaseAdmin().from(T.CANDIDATES).update(patch).eq("id", candidate_id);
    if (error) throw error;
    return res.status(200).json({ success: true });
  } catch (err) {
    console.error("admin/update error:", err);
    return res.status(500).json({ error: "Gagal menyimpan perubahan." });
  }
};
