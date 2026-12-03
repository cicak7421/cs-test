// api/admin/delete.js
// POST { candidate_ids: [uuid, ...] } atau { candidate_id } (Authorization: Bearer <ADMIN_API_TOKEN>)
// -> menghapus data tes kandidat dari cs_candidates. Jawaban, sesi simulasi, dan
//    transkrip ikut terhapus (foreign key ON DELETE CASCADE). Tidak bisa dibatalkan.

const { getSupabaseAdmin } = require("../_lib/supabaseClient");
const T = require("../_lib/tables");
const { requireAdmin } = require("../_lib/adminAuth");

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

module.exports = async (req, res) => {
  if (req.method !== "POST") return res.status(405).json({ error: "Method not allowed" });
  if (!requireAdmin(req, res)) return;

  try {
    const body = req.body || {};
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
  } catch (err) {
    console.error("admin/delete error:", err);
    return res.status(500).json({ error: "Gagal menghapus data kandidat." });
  }
};
