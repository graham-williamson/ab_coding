// Summer Build Quest — tiny server for Railway.
// Serves the Quest and proxies Bit (the AI tutor) to Anthropic.
// The API key is read from the ANTHROPIC_API_KEY environment variable — it is
// NEVER stored in the front-end. Set it in Railway → your service → Variables.

const express = require("express");
const path = require("path");

const app = express();
app.use(express.json({ limit: "1mb" }));

const MODEL = "claude-haiku-4-5"; // fast, low-cost tier (3.5 Sonnet was retired 2025-10-28)
const ENTRY = "Summer Build Quest.dc.html";

// --- Bit's tutor proxy -------------------------------------------------------
app.post("/api/tutor", async (req, res) => {
  const prompt = (req.body && req.body.prompt) || "";
  const key = process.env.ANTHROPIC_API_KEY;
  if (!key) return res.status(500).json({ error: "ANTHROPIC_API_KEY is not set on the server." });
  try {
    const r = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: {
        "content-type": "application/json",
        "x-api-key": key,
        "anthropic-version": "2023-06-01",
      },
      body: JSON.stringify({
        model: MODEL,
        max_tokens: 1024,
        messages: [{ role: "user", content: prompt }],
      }),
    });
    const data = await r.json();
    if (!r.ok) {
      console.error("Anthropic error:", data);
      return res.status(502).json({ error: "tutor upstream error" });
    }
    const text = (data.content && data.content[0] && data.content[0].text) || "";
    res.json({ text });
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: "tutor request failed" });
  }
});

// --- Static site -------------------------------------------------------------
app.use(express.static(__dirname));
app.get("/", (_req, res) => res.sendFile(path.join(__dirname, ENTRY)));

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log("Summer Build Quest running on port " + PORT));
