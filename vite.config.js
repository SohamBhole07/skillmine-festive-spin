import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Standard Vite + React config. Nothing to change here for Vercel —
// Vercel auto-detects Vite and runs `npm run build` into /dist.
export default defineConfig({
  plugins: [react()],
});
