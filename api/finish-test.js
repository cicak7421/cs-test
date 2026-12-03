// api/finish-test.js
// POST { candidate_id, auto_submitted, violation, tab_switches }
// -> menandai seluruh sesi test (knowledge + complaint simulation) selesai

const { getSupabaseAdmin } = require("./_lib/supabaseClient");
const T = require("./_lib/tables");

module.exports = async (req, res) => {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  try {
    const { candidate_id, auto_submitted, violation, tab_switches } = req.body || {};
    if (!candidate_id) {
      return res.status(400).json({ error: "candidate_id wajib diisi." });
    }

    const supabase = getSupabaseAdmin();

    const update = {
      status: "completed",
      completed_at: new Date().toISOString(),
      auto_submitted_complaint: !!auto_submitted,
    };

    // Catat jumlah keluar halaman (peringatan + pelanggaran). Ambil nilai terbesar
    // antara yang tersimpan, yang dikirim browser, dan +1 jika tes diakhiri.
    {
      const { data: cur } = await supabase
        .from(T.CANDIDATES)
        .select("tab_switches")
        .eq("id", candidate_id)
        .single();
      const stored = (cur && cur.tab_switches) || 0;
      const sent = parseInt(tab_switches, 10) || 0;
      update.tab_switches = Math.min(Math.max(stored, sent, violation ? stored + 1 : 0), 999);
    }

    const { error } = await supabase
      .from(T.CANDIDATES)
      .update(update)
      .eq("id", candidate_id);

    if (error) throw error;

    return res.status(200).json({ success: true });
  } catch (err) {
    console.error("finish-test error:", err);
    return res.status(500).json({ error: "Gagal menyelesaikan sesi test." });
  }
};
