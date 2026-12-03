// api/generate-complaint.js
// POST { candidate_id }
// -> membuat sesi complaint_simulations baru, minta Groq generate keluhan pembuka
//    dari persona customer Shopee/TikTok Shop yang komplain, simpan sebagai pesan pertama.

const { getSupabaseAdmin } = require("./_lib/supabaseClient");
const T = require("./_lib/tables");
const { callGroqWithRouter } = require("./_lib/groqRouter");
const { TOPICS, PERSONAS, pickRandom, systemPrompt, openingInstruction, cleanReply } = require("./_lib/customerPersona");

module.exports = async (req, res) => {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  try {
    const { candidate_id } = req.body || {};
    if (!candidate_id) {
      return res.status(400).json({ error: "candidate_id wajib diisi." });
    }

    const supabase = getSupabaseAdmin();

    const { data: candidate, error: candErr } = await supabase
      .from(T.CANDIDATES)
      .select("id, platform_focus")
      .eq("id", candidate_id)
      .single();

    if (candErr || !candidate) {
      return res.status(404).json({ error: "Kandidat tidak ditemukan." });
    }

    // Pilih topik sesuai fokus platform kandidat (kalau 'both', bebas random)
    let candidateTopics = TOPICS;
    if (candidate.platform_focus === "shopee" || candidate.platform_focus === "tiktok") {
      candidateTopics = TOPICS.filter((t) => t.platform === candidate.platform_focus);
    }
    const chosen = pickRandom(candidateTopics);
    const persona = pickRandom(PERSONAS);

    const { text: raw, usedKeyIndex } = await callGroqWithRouter(
      [
        { role: "system", content: systemPrompt({ platform: chosen.platform, topic: chosen.topic, persona }) },
        { role: "user", content: openingInstruction() },
      ],
      { temperature: 0.95, max_tokens: 400 }
    );
    const text = cleanReply(raw);

    const { data: sim, error: simErr } = await supabase
      .from(T.SIMULATIONS)
      .insert({
        candidate_id,
        platform: chosen.platform,
        scenario_topic: chosen.topic,
        persona,
      })
      .select()
      .single();

    if (simErr) throw simErr;

    const { error: msgErr } = await supabase.from(T.MESSAGES).insert({
      simulation_id: sim.id,
      role: "ai_customer",
      message: text,
    });
    if (msgErr) throw msgErr;

    return res.status(200).json({
      simulation_id: sim.id,
      platform: chosen.platform,
      opening_message: text,
      _debug_groq_key_used: usedKeyIndex, // aman ditampilkan, cuma index (1-6) bukan value key
    });
  } catch (err) {
    console.error("generate-complaint error:", err);
    return res.status(500).json({
      error:
        "Gagal membuat simulasi komplain (AI router gagal di semua API key). Coba lagi sebentar.",
    });
  }
};
