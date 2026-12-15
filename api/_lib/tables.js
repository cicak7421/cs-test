// api/_lib/tables.js
// Nama tabel Supabase. Diberi prefix cs_ supaya bisa berbagi project
// Supabase dengan tabel lain (mis. BagusBag) tanpa bentrok.
module.exports = {
  CANDIDATES: "cs_candidates",
  TEST_ANSWERS: "cs_test_answers",
  SIMULATIONS: "cs_complaint_simulations",
  MESSAGES: "cs_complaint_messages",
  LIVE_ATTEMPTS: "cs_live_attempts", // training & tes host live BagusBag
};
