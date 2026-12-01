/**
 * Lightweight Supabase keep-alive ping.
 * Queries `public.menu_items` (public SELECT RLS policy) via PostgREST so
 * Supabase registers real database activity and does not pause for inactivity.
 */

const rawUrl = process.env.SUPABASE_URL || process.env.VITE_SUPABASE_URL;
const anonKey =
  process.env.SUPABASE_ANON_KEY || process.env.VITE_SUPABASE_ANON_KEY;

if (!rawUrl || !anonKey) {
  console.error(
    "Missing Supabase credentials. Set SUPABASE_URL/SUPABASE_ANON_KEY or VITE_SUPABASE_URL/VITE_SUPABASE_ANON_KEY."
  );
  process.exit(1);
}

const baseUrl = rawUrl.replace(/\/+$/, "");
const endpoint = `${baseUrl}/rest/v1/menu_items?select=id&limit=1`;

async function pingSupabase() {
  const startedAt = new Date().toISOString();
  const response = await fetch(endpoint, {
    method: "GET",
    headers: {
      apikey: anonKey,
      Authorization: `Bearer ${anonKey}`,
      Accept: "application/json",
    },
    signal: AbortSignal.timeout(15000),
  });

  if (!response.ok) {
    const body = await response.text().catch(() => "");
    console.error(
      `[${startedAt}] Keep-alive failed: HTTP ${response.status} ${response.statusText} - ${body}`
    );
    process.exit(1);
  }

  const rows = await response.json();
  const count = Array.isArray(rows) ? rows.length : 0;
  console.log(
    `[${startedAt}] Supabase keep-alive succeeded (HTTP ${response.status}, rows returned: ${count}).`
  );
}

pingSupabase().catch((error) => {
  console.error("Supabase keep-alive error:", error);
  process.exit(1);
});
