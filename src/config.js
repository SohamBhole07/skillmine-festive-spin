// =====================================================================
//  SETTINGS  —  the only file you normally need to touch
// ---------------------------------------------------------------------
//  Two ways to set these (pick ONE):
//
//  A) Easiest: just replace the fallback text after each "||" below.
//  B) Recommended for Vercel: leave the fallbacks and instead add the
//     VITE_* variables in Vercel → Settings → Environment Variables
//     (see .env.example). Those win over the fallbacks automatically.
// =====================================================================

// Supabase project URL — Supabase → Connect (or Settings → Data API)
export const SUPABASE_URL =
  import.meta.env.VITE_SUPABASE_URL || "https://YOUR-PROJECT.supabase.co";

// Supabase Publishable key (sb_publishable_...) — browser-safe, guarded by RLS
export const SUPABASE_KEY =
  import.meta.env.VITE_SUPABASE_KEY || "YOUR-PUBLISHABLE-KEY";

// Where people land after the "You've been phished" reveal
export const COURSE_URL =
  import.meta.env.VITE_COURSE_URL ||
  "https://skill-mine.com/service/cybersecurity-consulting-services/";

// How long the phished popup shows before auto-redirecting (milliseconds).
// Popup 1 (the gift) has no timer — it closes only when "Claim Now" is clicked.
export const PHISH_MS = Number(import.meta.env.VITE_PHISH_MS) || 4000;
