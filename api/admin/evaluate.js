// api/admin/evaluate.js
// POST { candidate_id } (Authorization: Bearer <ADMIN_API_TOKEN>)
// -> nilai (ulang) kandidat dengan AI. Logika ada di api/_lib/evaluateCandidate.js.

const { getSupabaseAdmin } = require("../_lib/supabaseClient");
const { requireAdmin } = require("../_lib/adminAuth");
const { evaluateCandidate } = require("../_lib/evaluateCandidate");

module.exports = async (req, res) => {
  if (req.method !== "POST") return res.status(405).json({ error: "Method not allowed" });
  if (!requireAdmin(req, res)) return;

  try {
    const { candidate_id } = req.body || {};
    if (!candidate_id) return res.status(400).json({ error: "candidate_id wajib diisi." });
    const result = await evaluateCandidate(getSupabaseAdmin(), candidate_id);
    return res.status(200).json(result);
  } catch (err) {
    console.error("admin/evaluate error:", err);
    if (/tidak ditemukan/.test(String(err && err.message))) {
      return res.status(404).json({ error: "Kandidat tidak ditemukan." });
    }
    return res.status(500).json({ error: "Penilaian AI gagal. Coba lagi sebentar." });
  }
};
