// api/submit-typing.js
// POST { candidate_id, target, typed, elapsed_ms, paste_count, tab_switches, violation }
// -> menyimpan hasil tes kecepatan mengetik. WPM & akurasi dihitung ulang di server
//    dari teks target vs teks yang diketik (tidak percaya angka dari browser).
//
// Rumus:
//   karakter benar = jumlah karakter yang cocok di posisi yang sama dengan target
//   WPM bersih     = (karakter benar / 5) / menit
//   akurasi        = karakter benar / karakter diketik × 100

const { getSupabaseAdmin } = require("./_lib/supabaseClient");
const T = require("./_lib/tables");

const MAX_SECONDS = 60;

module.exports = async (req, res) => {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  try {
    const { candidate_id, target, typed, elapsed_ms, paste_count, tab_switches, violation } =
      req.body || {};
    if (!candidate_id || typeof target !== "string" || typeof typed !== "string") {
      return res.status(400).json({ error: "Data tidak lengkap." });
    }

    const tgt = target.slice(0, 3000);
    const txt = typed.slice(0, 3000);

    let correct = 0;
    for (let i = 0; i < txt.length && i < tgt.length; i++) {
      if (txt[i] === tgt[i]) correct += 1;
    }
    const typedChars = txt.length;
    const errors = typedChars - correct;

    // Durasi efektif: 5–60 detik (hindari pembagian dengan angka sangat kecil)
    const seconds = Math.min(MAX_SECONDS, Math.max(5, (parseInt(elapsed_ms, 10) || 0) / 1000));
    const wpm = typedChars === 0 ? 0 : Math.min(250, Math.round(correct / 5 / (seconds / 60)));
    const accuracy = typedChars === 0 ? 0 : Math.round((correct / typedChars) * 100);

    const supabase = getSupabaseAdmin();

    const { data: cur, error: findErr } = await supabase
      .from(T.CANDIDATES)
      .select("id, tab_switches, typing_submitted_at")
      .eq("id", candidate_id)
      .single();
    if (findErr || !cur) {
      return res.status(404).json({ error: "Kandidat tidak ditemukan." });
    }
    if (cur.typing_submitted_at) {
      return res.status(409).json({ error: "Tes mengetik sudah pernah dikirim." });
    }

    const stored = cur.tab_switches || 0;
    const sent = parseInt(tab_switches, 10) || 0;

    const { error: uErr } = await supabase
      .from(T.CANDIDATES)
      .update({
        typing_wpm: wpm,
        typing_accuracy: accuracy,
        typing_chars: typedChars,
        typing_errors: errors,
        typing_seconds: Math.round(seconds),
        typing_paste_count: Math.min(parseInt(paste_count, 10) || 0, 999),
        typing_submitted_at: new Date().toISOString(),
        tab_switches: Math.min(Math.max(stored, sent, violation ? stored + 1 : 0), 999),
      })
      .eq("id", candidate_id);
    if (uErr) throw uErr;

    return res.status(200).json({ wpm, accuracy, typed_chars: typedChars, errors });
  } catch (err) {
    console.error("submit-typing error:", err);
    return res.status(500).json({ error: "Gagal menyimpan hasil tes mengetik." });
  }
};
