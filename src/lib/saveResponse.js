import { SUPABASE_URL, SUPABASE_KEY } from "../config.js";

// Inserts { name, email } into the Supabase "responses" table via the REST API.
// Dependency-free (plain fetch). The key is the browser-safe Publishable key,
// and inserts are allowed by your Row Level Security policy.
export function saveResponse(name, email) {
  return fetch(SUPABASE_URL + "/rest/v1/responses", {
    method: "POST",
    headers: {
      apikey: SUPABASE_KEY,
      Authorization: "Bearer " + SUPABASE_KEY,
      "Content-Type": "application/json",
      Prefer: "return=minimal",
    },
    body: JSON.stringify({ name, email }),
  });
}
