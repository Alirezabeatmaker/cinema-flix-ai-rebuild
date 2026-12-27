// Public environment values only. Nothing secret belongs here —
// secrets live server-side (see .env.example and the Phase 3 proxy plan).

function required(name: string): string {
  const value = import.meta.env[name];
  if (typeof value !== "string" || value === "") {
    // Fail loudly at startup rather than showing users a blank screen later.
    throw new Error(`Missing required environment variable: ${name}`);
  }
  return value;
}

export const env = {
  supabaseUrl: required("VITE_SUPABASE_URL"),
  supabasePublishableKey: required("VITE_SUPABASE_PUBLISHABLE_KEY"),
  tmdbProxyUrl: import.meta.env.VITE_TMDB_PROXY_URL || "/api/tmdb",
} as const;
