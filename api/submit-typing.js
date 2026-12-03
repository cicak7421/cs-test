// api/submit-typing.js
// POST { candidate_id, words: [...], typed_words: [...], elapsed_ms, paste_count, tab_switches, violation }
// -> menyimpan hasil tes kecepatan mengetik (model per kata: spasi = kata dikunci).
//    WPM & akurasi dihitung ulang di server, tidak percaya angka dari browser.
//
// Rumus (gaya 10fastfingers):
//   karakter benar = jumlah huruf kata yang diketik benar + 1 spasi per kata benar
//   WPM            = (karakter benar / 5) / menit
//   akurasi        = kata benar / kata diketik × 100
// typing_chars = total karakter yang diketik (termasuk spasi), typing_errors = jumlah kata salah.
// Format lama { target, typed } (satu string) tetap diterima.

const { getSupabaseAdmin } = require("./_lib/supabaseClient");
const T = require("./_lib/tables");

const MAX_SECONDS = 60;

module.exports = async (req, res) => {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  try {
    const { candidate_id, words, typed_words, target, typed, elapsed_ms, paste_count, tab_switches, violation } =
      req.body || {};
    if (!candidate_id) return res.status(400).json({ error: "Data tidak lengkap." });

    let targetWords, typedWords;
    if (Array.isArray(words) && Array.isArray(typed_words)) {
      targetWords = words.slice(0, 400).map(String);
      typedWords = typed_words.slice(0, 400).map(String);
    } else if (typeof target === "string" && typeof typed === "string") {
      targetWords = target.trim().split(/\s+/).slice(0, 400);
      typedWords = typed.trim() ? typed.trim().split(/\s+/).slice(0, 400) : [];
    } else {
      return res.status(400).json({ error: "Data tidak lengkap." });
    }

    let correctWords = 0;
    let correctChars = 0;
    let typedChars = 0;
    typedWords.forEach((w, i) => {
      typedChars += w.length + 1;
      if (w === targetWords[i]) {
        correctWords += 1;
        correctChars += w.length + 1;
      }
    });
    const errors = typedWords.length - correctWords;

    // Durasi efektif: 5–60 detik (hindari pembagian dengan angka sangat kecil)
    const seconds = Math.min(MAX_SECONDS, Math.max(5, (parseInt(elapsed_ms, 10) || 0) / 1000));
    const wpm = typedWords.length === 0 ? 0 : Math.min(250, Math.round(correctChars / 5 / (seconds / 60)));
    const accuracy = typedWords.length === 0 ? 0 : Math.round((correctWords / typedWords.length) * 100);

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

    return res.status(200).json({ wpm, accuracy, typed_chars: typedChars, errors, correct_words: correctWords });
  } catch (err) {
    console.error("submit-typing error:", err);
    return res.status(500).json({ error: "Gagal menyimpan hasil tes mengetik." });
  }
};
