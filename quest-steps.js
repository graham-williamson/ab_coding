// Step-by-step quests for Summer Build Quest. Windows-first, REUSABLE-code focused.
// Each week builds ONE file inside the shared project folder: summer-build-quest/
// IMPORTANT: these are TASKS, not answers. They set the challenge + the spec (so files
// import each other later) but Max writes the actual code. Bit (the AI tutor) nudges him.
// Tick a step to earn XP; finish all = level CLEAR.
window.QUEST_STEPS = {
  1: [
    { id: "w1s1", title: "Make your project home folder", md:
`This folder is where **everything** lives all summer — every week adds one file, and the final week joins them up.

On your **Windows laptop**, make a folder called \`summer-build-quest\` (Documents is fine). Inside it you'll create this week's file: \`profit_calculator.py\`.

- In **IDLE** (what you use now): *File → New File*, then *File → Save As…* into the \`summer-build-quest\` folder.
- 📁 **Golden rule:** never save a week's file somewhere random — always into \`summer-build-quest\`.` },
    { id: "w1s2", title: "Run your first line of Python", md:
`**Your task:** make \`profit_calculator.py\` print a message of your choice, then run it with **F5** in IDLE.

You only need one built-in command for this — the one that shows text on screen. (Done it in Time To Code Level 1.)

✅ **Done when:** your message appears in the IDLE shell. You just ran code on your own machine.` },
    { id: "w1s3", title: "Do Time To Code Levels 1 & 2", md:
`These teach the exact Python this challenge needs — outputs, inputs, and \`if / else\` decisions.

- Level 1 — Inputs, outputs & structure: https://time2code.today/home/python-level-1
- Level 2 — Selections (if/else): https://time2code.today/home/python-level-2

Do them before or alongside the build.` },
    { id: "w1s4", title: "CHALLENGE: build the profit maths as a reusable function", md:
`This is the most important habit of the whole summer: write the calculation **as a function** so later weeks can borrow it without copy-paste.

**Your task — write a function with this exact shape** (Week 6 will import it by this name, so match it):

\`check_profit(buy_price, sell_price, fee_percent, shipping)\`  →  returns \`profit, margin, verdict\`

What it must work out:
- **fee** = the platform fee, which is \`fee_percent\` **percent of the sell price**
- **profit** = sell price minus the buy price, the fee, and the shipping
- **margin** = profit as a **percentage of the sell price**
- **verdict** = the text \`"WORTH IT"\` if the margin is 25% or more, otherwise \`"SKIP"\`

✅ **Test it:** buy 10, sell 30, fee 12.9, shipping 3 → you should get about **£13.13 profit, 43.8% margin, WORTH IT**.

💡 Hints: a percentage means "divide by 100 somewhere"; \`round(number, 2)\` tidies money to 2 decimal places. Don't print inside the function — *return* the three values.

Stuck on where to start? Tap **🤖 Ask Bit** — describe what each line should do in plain English first.` },
    { id: "w1s5", title: "CHALLENGE: let a person use it", md:
`Right now the function exists but nothing calls it. **Your task:** ask the user for the four numbers, run them through \`check_profit\`, and print the result nicely.

Think about:
- How do you **ask** the user to type something? And why must you **convert** what they type before doing maths on it? (Hint: typed input always arrives as *text*.)
- Put the "ask + print" part under \`if __name__ == "__main__":\` — that line means *"only run this when I start this file directly"*, so Week 6 can import \`check_profit\` without triggering the questions. Work out why that matters.

✅ **Done when:** you run the file, type four numbers, and see a profit, margin and verdict printed.` },
    { id: "w1s6", title: "Make a GitHub account + first repo", md:
`GitHub stores your project online and becomes your public portfolio. Make a free account at https://github.com (sensible username).

Then create a repository called \`summer-build-quest\` — follow **Step 1: Create a repository**: https://docs.github.com/en/get-started/start-your-journey/hello-world` },
    { id: "w1s7", title: "Commit your calculator to GitHub", md:
`Upload \`profit_calculator.py\` using **Add file → Upload files**, add a short README saying what it does, and write a commit message like \`My first Profit Calculator\`.

✅ **Level 1 clear when:** the calculator runs and prints a verdict, and your code is in GitHub with one commit. 🏆` },
  ],
  2: [
    { id: "w2s1", title: "Add this week's file to the project", md:
`Same folder, new file: create \`price_watcher.py\` inside \`summer-build-quest\`. Everything stays in the one project folder so Week 6 can join it all up.` },
    { id: "w2s2", title: "Do Time To Code L3 & L4", md:
`- L3 — while loops: https://time2code.today/home/python-level-3 (repeat code over each item)
- L4 — number operations & libraries: https://time2code.today/home/python-level-4 (teaches \`import\` — exactly how you switch on \`requests\`)` },
    { id: "w2s3", title: "Install the requests library (Windows)", md:
`Open a terminal (in VS Code: *Terminal → New Terminal*; or the Windows **Command Prompt**) and run:

\`\`\`
pip install requests
\`\`\`

You want to see \`Successfully installed requests-…\`. *(If \`pip\` isn't found, the Python install didn't tick "Add to PATH" — re-run the installer, choose **Modify**, tick **Add to PATH**.)*` },
    { id: "w2s4", title: "CHALLENGE: pull one product off the internet", md:
`An **API** is a way to ask another computer for data. The library \`requests\` fetches it; calling \`.json()\` on the reply turns it into a Python **dictionary** (labels → values).

**Your task:** using the free practice API \`https://fakestoreapi.com/products/1\`, print just the product's **title** and **price**.

💡 Hints: you'll \`import requests\`, fetch the URL, turn the reply into a dictionary, then read values out of it by their label (like \`data["title"]\`). Try \`print(data)\` first to see what labels exist.

✅ **Done when:** one product's title and price print out.` },
    { id: "w2s5", title: "CHALLENGE: build the reusable Price Watcher", md:
`**Your task — write two functions** (Week 5's agent and Week 6 reuse \`fetch_prices\`, so match the name):

\`fetch_prices()\`  →  returns a **list** of \`{"name": ..., "price": ...}\` for *all* products (URL: \`https://fakestoreapi.com/products\`)
\`log_prices(rows)\`  →  appends each row to \`prices.csv\` with the **date & time** it was recorded

Think about:
- How do you loop over every product and build a list? (L3/L4)
- The \`csv\` module writes spreadsheet rows; \`datetime.now()\` gives the time. Open the file in **append** mode (\`"a"\`) so new runs add lines instead of wiping it.

✅ **Done when:** running it creates/extends \`prices.csv\`, and running it again **adds** new timestamped rows.` },
    { id: "w2s6", title: "Register the eBay sandbox (with Dad)", md:
`The sandbox is a free, fake-money playground. With Dad, sign up at https://developer.ebay.com/develop/tools/sandbox and register at https://developer.ebay.com/sandbox/register.

You'll get an **API key** (a secret password). **Never paste keys into your code** — keep them in a separate \`keys.py\` or \`.env\` file. (Field Guide → "Keep secrets safe".)` },
    { id: "w2s7", title: "Commit + run it a few days", md:
`Push \`price_watcher.py\` to your repo. Run it on a few different days and you've built a real price-history dataset.

✅ **Level 2 clear when:** \`fetch_prices()\` works, \`prices.csv\` gains timestamped rows each run, and L3 + L4 are done. 🏆` },
  ],
  3: [
    { id: "w3s1", title: "Add the scraper file to your project", md:
`New file in \`summer-build-quest\`: \`bargain_finder.py\`. One folder, growing every week.` },
    { id: "w3s2", title: "Do Time To Code L5, L6 & L7", md:
`Exactly the skills scraping needs:
- L5 — Lists: https://time2code.today/home/python-level-5
- L6 — For loops & scope: https://time2code.today/home/python-level-6
- L7 — String operations: https://time2code.today/home/python-level-7` },
    { id: "w3s3", title: "Install BeautifulSoup", md:
`In your terminal:

\`\`\`
pip install requests beautifulsoup4
\`\`\`

\`requests\` downloads the page; **BeautifulSoup** reads the messy HTML so you can pull out the bits you want by tag and class.` },
    { id: "w3s4", title: "CHALLENGE: grab one book's title & price", md:
`Practice site (built for this): https://books.toscrape.com

Open it in your browser, right-click a book → **Inspect**. You'll see each book is an \`<article class="product_pod">\`; inside, the title is in an \`<h3>\` link and the price is in a \`<p class="price_color">\`.

**Your task:** download the page and print **one** book's title and price.

💡 Hints: \`BeautifulSoup(page_text, "html.parser")\` makes the HTML searchable; \`.find(tag, class_=...)\` gets the first match; a link's title is an attribute, a price is the tag's \`.text\`.

✅ **Done when:** you print something like \`A Light in the Attic - £51.77\`.` },
    { id: "w3s5", title: "CHALLENGE: build the reusable Bargain Finder", md:
`**Your task — write a function** (Week 5 & 6 import \`find_candidate_items\`, so match it):

\`find_candidate_items()\`  →  returns a **list** of \`{"name": ..., "price": ...}\` scraped from a few pages.

Make it a **polite** scraper:
- send an honest **user-agent** header that says who you are
- pause with \`time.sleep(2)\` between pages so you don't hammer the site
- loop pages 1–3 (page 2 onward live at \`/catalogue/page-N.html\`)

💡 Hint: \`.find_all("article", class_="product_pod")\` gives every book on a page — loop it and append to your list.

✅ **Done when:** \`find_candidate_items()\` returns ~60 items.` },
    { id: "w3s6", title: "Learn the rules of scraping", md:
`Before ever scraping a *real* site: check its \`robots.txt\`, read its Terms of Service, keep a delay, send an honest user-agent, never take personal or copyrighted data. **If a site offers an API, use that instead.**

Read first: https://www.datacamp.com/blog/ethical-web-scraping` },
    { id: "w3s7", title: "Save to CSV + commit", md:
`Save your scraped rows to a CSV (reuse the idea from Week 2) and push \`bargain_finder.py\`.

✅ **Level 3 clear when:** \`find_candidate_items()\` returns a list of products, you can explain \`robots.txt\` in your own words, and L5–L7 are done. 🏆` },
  ],
  4: [
    { id: "w4s1", title: "Add the AI file to your project", md:
`New file in \`summer-build-quest\`: \`product_analyst.py\`. This week adds the "brain".` },
    { id: "w4s2", title: "Do Time To Code L8 (files & exceptions)", md:
`https://time2code.today/home/python-level-8 — read files, and use \`try\`/\`except\` so one failed API call doesn't crash the whole program.` },
    { id: "w4s3", title: "Watch how LLMs actually work", md:
`So you understand *why* AI is great for judgement and terrible for maths:
- Karpathy — Intro to LLMs (first ~11 min): https://www.youtube.com/watch?v=zjkBMFhNj_g

Key idea: an LLM **predicts the next word** — it's *probabilistic*, so the same prompt can give different answers. Brilliant for words, never for money maths.` },
    { id: "w4s4", title: "Get a free API key (with Dad) — keep it secret", md:
`Create a free key with Dad at https://aistudio.google.com/apikey (Gemini), then install the library:

\`\`\`
pip install -q -U google-genai
\`\`\`

On Windows, set the key for this terminal session (don't put it in your code):

\`\`\`
set GEMINI_API_KEY=paste-your-key-here
\`\`\`` },
    { id: "w4s5", title: "CHALLENGE: write the AI analyst functions", md:
`The trick with AI is asking for an answer your **code** can read — so tell the model to reply as **JSON only**.

**Your task — write these** (Week 6 imports \`score_demand\` and \`draft_listing\`, so match the names):

\`analyse_product(name)\`  →  sends the product name to the LLM and returns a dict with keys: \`category\`, \`appeal_score\` (1–10), \`evergreen_or_fad\`, \`title\`, \`description\`.
\`score_demand(item)\`  →  returns just the appeal score.
\`draft_listing(item)\`  →  returns a catchy title + description.

Think about:
- **You write the prompt.** What exactly do you ask the model so it returns *only* JSON with those keys? (Be specific — vague prompts give messy replies.)
- \`json.loads(text)\` turns JSON text into a dict — but models sometimes wrap it in backticks, so you may need to clean the text first. Use \`try\`/\`except\` (L8) so a bad reply doesn't crash you.
- **The money maths stays in Week 1's \`check_profit\`.** The AI never touches numbers.

✅ **Done when:** you feed a product in and get back a sensible title + a 1–10 score, without crashing on \`json.loads\`.` },
    { id: "w4s6", title: "CHALLENGE: analyse your Week-3 items", md:
`**Your task:** loop the items from \`find_candidate_items()\` through \`analyse_product\`, and print each one's title + score. Keep any profit maths in \`check_profit\` — see how cleanly *AI for words, code for numbers* splits.

✅ **Done when:** several products print with an AI title + score each.` },
    { id: "w4s7", title: "Commit (key NOT included!)", md:
`Push \`product_analyst.py\`. Double-check your **API key is not** anywhere in the file.

✅ **Level 4 clear when:** the analyst returns clean JSON, \`score_demand\` + \`draft_listing\` work, and your key is safely out of the code. 🏆` },
  ],
  5: [
    { id: "w5s1", title: "Add the agent file to your project", md:
`New file in \`summer-build-quest\`: \`research_agent.py\`. This is where your tools start working together.` },
    { id: "w5s2", title: "Time To Code checkpoint", md:
`Prove the basics are solid with the Levels 1–9 assessment "school timetable": https://time2code.today/python-school-timetable (optional bonus: L9 2D lists).` },
    { id: "w5s3", title: "CHALLENGE: build the research agent by REUSING your tools", md:
`"An agent is just a model using tools in a loop." The whole point: you should write **almost no new logic** — you *import and reuse* what you already built.

**Your task — write a function:**

\`research(category)\`  →  returns a shortlist (top 5) of the most promising items.

It should:
- \`from bargain_finder import find_candidate_items\` and \`from product_analyst import score_demand\` (this is the payoff for making them functions!)
- loop the candidates, score each one's demand, keep the strong ones (say demand ≥ 6)
- sort best-first and return the top 5

💡 Hints: sorting by a value uses \`list.sort(key=..., reverse=True)\`; \`[:5]\` takes the first five. If an import fails, the filename or function name doesn't match — check spelling.

✅ **Done when:** it prints ~5 items, each with a demand score.` },
    { id: "w5s4", title: "Read how a real agent loop works", md:
`Same shape, but the LLM picks the tool: read just "Component 4: Agent Loop" — https://www.leoniemonigatti.com/blog/ai-agent-from-scratch-in-python.html` },
    { id: "w5s5", title: "Build your first n8n flow (trigger → action)", md:
`In Dad's **n8n**, make a workflow \`Bargain Alert\`:
1. Add a **Webhook** trigger — copy its Test URL (the "doorbell").
2. Add a **Telegram** (or Send Email) action — message \`New bargain: \` + the \`name\` field.
3. Click **Listen for test event**.

Quickstart: https://docs.n8n.io/try-it-out/quickstart/` },
    { id: "w5s6", title: "CHALLENGE: connect Python to n8n", md:
`**Your task — write a function** (Week 6 imports \`send_alert\`, so match it):

\`send_alert(item, listing)\`  →  "rings the doorbell" by sending the data to your n8n webhook URL.

💡 Hint: you've used \`requests\` to *get* data — here you *send* it. Look up how \`requests\` posts JSON to a URL.

✅ **Done when:** you run it and the data appears in n8n and an alert reaches your phone/email.` },
    { id: "w5s7", title: "Write your 'which tool when' note + commit", md:
`In one paragraph (your own words): when would you pick a plain **script** vs an **n8n flow** vs an **agent**? Push \`research_agent.py\`.

✅ **Level 5 clear when:** \`research()\` prints a shortlist, your n8n flow sends a real alert, and you can explain script vs flow vs agent. 🏆` },
  ],
  6: [
    { id: "w6s1", title: "Gather every file in one folder", md:
`Your \`summer-build-quest\` folder should now hold all five tools: \`profit_calculator.py\`, \`price_watcher.py\`, \`bargain_finder.py\`, \`product_analyst.py\`, \`research_agent.py\`.

Because each exposes **functions**, the capstone can import them with no copy-paste. This is the moment it pays off. 🧩` },
    { id: "w6s2", title: "CHALLENGE: start main.py and import your tools", md:
`New file \`main.py\` in the same folder — the "conveyor belt" that joins everything.

**Your task:** at the top, import the functions you'll need from your earlier files — \`find_candidate_items\`, \`score_demand\`, \`draft_listing\`, \`check_profit\`, \`send_alert\`. Then write a small \`log(message)\` helper that prints the message **and** appends it (with a timestamp) to \`pipeline_log.txt\`.

💡 Every \`from … import …\` only works *because* you wrote reusable functions. If one errors, the name doesn't match — fix the spelling.

✅ **Done when:** \`main.py\` runs with no import errors and writes a line to \`pipeline_log.txt\`.` },
    { id: "w6s3", title: "CHALLENGE: build the pipeline with a human gate", md:
`**Your task — write \`run_pipeline()\`** that ties it together. For each candidate item:
1. **score** its demand (AI) — skip it if it's weak (e.g. under 6)
2. **draft** a listing (AI)
3. **STOP at a human-approval gate:** print the listing and use \`input()\` to ask *"Dad: approve? (yes/no)"* — only continue on \`yes\`
4. if approved, \`send_alert(...)\` and log it

The system **prepares**; a human **approves**. Nothing real happens without a "yes".

💡 Hint: \`input().lower().strip()\` makes the yes/no check forgiving of capitals and spaces. End the file with \`if __name__ == "__main__": run_pipeline()\`.

✅ **Done when:** running \`main.py\` walks the steps and stops at the gate for your answer.` },
    { id: "w6s4", title: "Write the README", md:
`In the folder, make \`README.md\` with: **Name**, **Description**, **Requirements** (Python 3, n8n, sandbox keys), **Usage** (\`python main.py\`), and a **Safety** note: *"Sandbox only. A human approves every listing via the input() gate."* Guide: https://www.makeareadme.com` },
    { id: "w6s5", title: "Draw the architecture diagram", md:
`In https://excalidraw.com or https://app.diagrams.net, draw six boxes with arrows: **Source → Analyse → Decide → Draft Listing → [Human Approval] → Alert + Log**. Export a PNG and link it in your README.` },
    { id: "w6s6", title: "Write the deterministic-vs-AI-vs-automation map", md:
`One short paragraph each, in your own words, using your project as the example:

| Component | Type | Why |
|---|---|---|
| Profit maths | Deterministic code | Numbers must be exact & repeatable. |
| Demand score + listing text | AI | Judging "how wanted" and writing copy needs language. |
| Sold-item / alert | n8n automation | A repetitive trigger-and-notify job. |` },
    { id: "w6s7", title: "Record a 3-minute walkthrough + commit", md:
`Use the Windows recorder (**Win + Alt + R**), run \`main.py\`, and talk through each step as it prints — show the approval gate stopping for "yes". Push everything to GitHub.

✅ **FINAL BOSS DOWN when:** \`main.py\` runs end-to-end and stops at the gate, the log fills up, and you have a README, diagram, the one-pager and the recording. 🏆🏆` },
  ],
};
