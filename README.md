# Skillmine Festive Spin & Win — React (Vite)

A festive "Spin & Win" landing page for the Skillmine phishing-awareness test.
Flow: **entry form (Name + Email → saved to Supabase) → spin the wheel → "You've won" gift → "You've been phished" reveal → auto-redirect to the awareness course.**

This is the React version of the single-file HTML page, split into components and ready to deploy on **Vercel** with responses stored in **Supabase**.

---

## 1. What's inside

```
src/
  App.jsx                 flow: form → wheel → gift popup → phished popup → redirect
  config.js               ← YOUR SETTINGS: course link, timing, Supabase keys
  data.js                 prize list + gift icons
  styles.css              all the styling
  lib/saveResponse.js     saves Name + Email to Supabase
  components/             Header, Decorations, Wheel, FormGate, GiftPopup, PhishPopup
  assets/skillmine-logo.png
```

The **only file you normally edit is `src/config.js`** (or set the same values in Vercel — see step 4).

---

## 2. Run it on your computer

You need **Node.js 18+** installed (https://nodejs.org).

```bash
npm install     # one time — downloads dependencies
npm run dev      # starts a local preview, opens http://localhost:5173
```

Edit a file and the browser refreshes automatically. Stop it with `Ctrl + C`.

---

## 3. Set up Supabase (stores the responses)

1. Go to https://supabase.com → create a free account → **New project**. Pick a name and a strong database password; wait ~2 minutes for it to finish.
2. In the left sidebar open **Table Editor → New table**:
   - Name: `responses`
   - Keep **Row Level Security (RLS) enabled** (leave the checkbox ticked).
   - Columns: it already has `id` and `created_at`. Add two text columns: **`name`** (type `text`) and **`email`** (type `text`).
   - Save.
3. Allow the page to insert rows. Open **Authentication → Policies** (or the "RLS policies" area), select the `responses` table → **New policy → For full customization**:
   - Policy name: `allow public insert`
   - Allowed operation: **INSERT**
   - Target roles: `anon`
   - WITH CHECK expression: `true`
   - Save. (This lets the public form add rows, but not read or edit them.)
4. Get your two values:
   - **Project URL** — click **Connect** at the top (or **Settings → Data API**). It looks like `https://abcd1234.supabase.co`.
   - **Publishable key** — **Settings → API Keys**. Copy the key that starts with `sb_publishable_...`.
     (This key is safe in the browser — it's protected by the RLS policy above. Never use the **Secret** key here.)

---

## 4. Add your settings

Pick **one** of these:

**Option A — quick (edit the file):** open `src/config.js` and replace the placeholder text after each `||` with your Project URL, Publishable key, and course link.

**Option B — recommended for Vercel (environment variables):** leave `config.js` as-is and instead add these in Vercel (step 5) or in a local `.env` file (copy `.env.example` to `.env`):

```
VITE_SUPABASE_URL = https://YOUR-PROJECT.supabase.co
VITE_SUPABASE_KEY = sb_publishable_xxxxxxxx
VITE_COURSE_URL   = https://skill-mine.com/service/cybersecurity-consulting-services/
VITE_PHISH_MS     = 4000
```

> In Vite, environment variables **must start with `VITE_`** to reach the app.

---

## 5. Deploy to Vercel

1. Put this project on GitHub (create a new repo and push this folder). `node_modules` and `dist` are already git-ignored.
2. Go to https://vercel.com → **Add New → Project** → import your GitHub repo.
3. Vercel auto-detects Vite. Leave the defaults (Build command `npm run build`, Output `dist`).
4. Expand **Environment Variables** and add the four `VITE_...` values from step 4 (if you used Option B).
5. Click **Deploy**. You'll get a public URL like `https://your-page.vercel.app` — that's the link you put behind the banner in the lure email.

After the first deploy, every `git push` redeploys automatically. If you change environment variables later, trigger a redeploy for them to take effect.

---

## 6. Common tweaks

- **Course link / redirect timing:** `src/config.js` (`COURSE_URL`, `PHISH_MS`).
- **Prizes (names / descriptions):** `src/data.js` → `PRIZES`.
- **Any wording on the page** (title, subtitle, popups): `src/App.jsx` and the files in `src/components/`.

## 7. See who filled the form

Supabase → **Table Editor → responses**. Each submission is a row with name, email, and timestamp. You can **Export → CSV** from there.
