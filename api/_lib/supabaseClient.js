// api/_lib/supabaseClient.js
// Database Supabase ini dipakai bareng BagusBag. Server cs-test login sebagai
// role Postgres terbatas "cs_app" (SUPABASE_CS_JWT) yang hanya bisa mengakses
// tabel cs_*. Fallback ke service_role key hanya untuk setup lama/lokal.
const { createClient } = require("@supabase/supabase-js");

let cachedClient = null;

function getSupabaseAdmin() {
  if (cachedClient) return cachedClient;

  const url = process.env.SUPABASE_URL;
  const anonKey = process.env.SUPABASE_ANON_KEY;
  const csJwt = process.env.SUPABASE_CS_JWT;
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

  if (url && anonKey && csJwt) {
    cachedClient = createClient(url, anonKey, {
      auth: { persistSession: false, autoRefreshToken: false },
      global: { headers: { Authorization: `Bearer ${csJwt}` } },
    });
    return cachedClient;
  }

  if (url && serviceKey) {
    cachedClient = createClient(url, serviceKey, { auth: { persistSession: false } });
    return cachedClient;
  }

  throw new Error(
    "SUPABASE_URL / SUPABASE_ANON_KEY / SUPABASE_CS_JWT belum di-set di environment variables."
  );
}

module.exports = { getSupabaseAdmin };
