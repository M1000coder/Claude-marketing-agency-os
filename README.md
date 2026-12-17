# Claude Marketing Agency OS

![Claude Marketing Agency OS](assets/hero.svg)

Turn Claude — or ChatGPT, Gemini, Muse or Cursor — into a structured marketing agency instead of a single copywriter.

**20 divisions • 200 roles • 2,400 structured skills • 17 business-school programme maps • 12 sector playbooks • creative generators • CSV analytics • forecasts • 48 templates • local projects • multi-AI exports**

## What it does

- Builds an agency plan from a client brief: positioning, strategy, 90-day campaign, budget allocation and a 12-week calendar.
- Routes a mission to specialist roles across strategy, research, brand, content, social, SEO, paid media, email/lifecycle, CRO, product marketing, PR, partnerships, analytics, experimentation, revenue, customer experience, compliance and operations.
- Calculates CPC, cost per lead, CAC, ROAS, LTV, LTV:CAC, payback and funnel conversion.
- Estimates A/B-test sample size with stated assumptions.
- Searches the full skill library by text and division.
- Exports ready-to-paste agency packs for Claude, ChatGPT, Gemini, Muse and Cursor.
- Maps public marketing/business programme concepts from Harvard, Oxford Saïd, Cambridge Judge, MIT Sloan, Stanford GSB, Wharton, INSEAD, LBS, Kellogg, HEC Paris, ESSEC, Bocconi, IESE, IMD, Yale SOM, Columbia and Chicago Booth to divisions, roles and skills.
- Provides 12 sector playbooks and 8 objective playbooks.
- Generates hooks, video scripts, posts, emails, landing-page blueprints and ads, with creative/compliance scoring.
- Imports analytics CSV locally, aggregates channels and diagnoses funnel bottlenecks.
- Forecasts conservative/base/upside scenarios with explicit assumptions.
- Exports the 12-week calendar as CSV or ICS.
- Includes 48 searchable templates/prompts.
- Saves client projects locally in the browser and downloads Markdown reports.
- Optionally calls a free/local OpenAI-compatible AI endpoint you control; keys stay in memory only.

## Quick start

Open `index.html`, or serve the folder:

```bash
python3 -m http.server 8000
```

Then visit `http://localhost:8000`.

For Claude: open the app, fill the brief, choose **Claude**, click **Export Claude pack**, and paste the downloaded Markdown into a Claude Project or conversation. See [docs/INSTALL_AI.md](docs/INSTALL_AI.md).

## Honest scope

This is an original synthesis inspired by public programme pages, open courseware outlines and platform training catalogues listed in [docs/RESEARCH.md](docs/RESEARCH.md) and [docs/SCHOOLS.md](docs/SCHOOLS.md). No protected course, case, slide deck, reading, simulation or video transcript is copied. It is not affiliated with any school, does not claim degree equivalence, does not make an AI literally equivalent to a world-class human agency, and cannot guarantee growth. Results still depend on the offer, evidence, creative quality, distribution, budget, product and execution.

## Guardrails

No spam, auto-DM, fake reviews, fake urgency, invented proof, or publishing/sending/spending without explicit human approval. Every external action requires claims, consent, privacy, accessibility and platform-policy checks.

## Repository map

- `index.html`, `app.js`, `style.css` — agency app
- `core.js` — catalogue generator, router, planners, calculators and exporters
- `skills/catalog.json` — full structured catalogue
- `skills/CATALOG.md` — readable catalogue index
- `exports/` — Claude, ChatGPT, Gemini, Muse and Cursor packs
- `docs/SCHOOLS.md` — 17-school public programme map to concepts/divisions/roles/skills
- `docs/PLAYBOOKS.md` — sector and objective playbooks
- `docs/ANALYTICS.md` — CSV format, diagnosis thresholds and forecasting
- `docs/TEMPLATES.md` — 48 templates/prompts
- `docs/EXAMPLES.md` — complete fictional examples
- `docs/MASTERCLASS.md` — operating masterclass
- `docs/RESEARCH.md` — sources and coverage
- `docs/COMPLIANCE.md` — trust and approval rules
- `tests/` — automated tests

MIT licensed. Not affiliated with or endorsed by Anthropic, any university or any marketing platform.
