import { SUPABASE_URL, SUPABASE_KEY } from "../config.js";

// Inserts a row into the Supabase "christmas_responses" table via the REST API.
// Dependency-free (plain fetch). The key is the browser-safe Publishable key,
// and inserts are allowed by your Row Level Security policy.
// Note: the email column is named "email-id" (with a hyphen), so its JSON key
// must be quoted to match the column exactly.
export function saveResponse(name, email) {
  return fetch(SUPABASE_URL + "/rest/v1/christmas_responses", {
    method: "POST",
    headers: {
      apikey: SUPABASE_KEY,
      Authorization: "Bearer " + SUPABASE_KEY,
      "Content-Type": "application/json",
      Prefer: "return=minimal",
    },
    body: JSON.stringify({ name, "email-id": email }),
  });
}
