# Summer Build Quest — deploy to Railway

A self-paced, gamified coding course for Max, with **Bit**, an AI tutor that guides
(rather than answers). This little server hosts the Quest and keeps your Anthropic API
key safely on the server side.

## What's in here
- `Summer Build Quest.dc.html` — the Quest (the whole app)
- `support.js`, `quest-walkthroughs.js`, `quest-steps.js` — files the Quest loads
- `server.js` — tiny Express server: serves the Quest + a `/api/tutor` proxy for Bit
- `package.json` — start script + Express dependency

## Deploy on Railway (about 2 minutes)

1. Go to **railway.app → New Project**.
2. Either:
   - **Deploy from GitHub:** push this `railway/` folder to a repo and pick it, **or**
   - **Empty service → upload:** drag this folder in.
3. Open the service → **Variables** → add:
   - **Key:** `ANTHROPIC_API_KEY`
   - **Value:** your `sk-ant-...` key (paste it **here only** — never in the code)
4. Railway auto-detects Node, runs `npm install`, then `npm start`.
5. Under **Settings → Networking**, click **Generate Domain** to get a public URL.

That's it. Open the URL and Bit will work through your own key.

## How Bit picks where to call
The Quest tries the built-in helper first (used inside the design tool). When that
isn't present — i.e. on your Railway URL — it calls **`/api/tutor`**, which this server
forwards to Anthropic using `ANTHROPIC_API_KEY`. Model: `claude-haiku-4-5`
(change it at the top of `server.js`).

## Run locally first (optional)
```
npm install
set ANTHROPIC_API_KEY=sk-ant-...   (Windows)   |   export ANTHROPIC_API_KEY=sk-ant-...  (Mac/Linux)
npm start
```
Then open http://localhost:3000

## Security notes
- The key lives **only** in Railway's Variables (an environment variable). It is never
  in the HTML, JS, or this repo — so the front-end can be public safely.
- If a key ever appears in your code or a screenshot, rotate it in the Anthropic Console.
- Progress and rewards are saved in the **browser** (localStorage), per device.
