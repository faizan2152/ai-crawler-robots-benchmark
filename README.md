# AI Search Crawler & `/llms.txt` Adoption Benchmark (December 2026)

[![Dataset License: CC BY 4.0](https://img.shields.io/badge/Dataset-CC--BY--4.0-blue.svg)](https://creativecommons.org/licenses/by/4.0/)
[![Audit Script: MIT](https://img.shields.io/badge/Code-MIT-green.svg)](LICENSE)
[![Audited Domains](https://img.shields.io/badge/Domains_Audited-100-E2B44A.svg)](data/ai-crawler-study-2026-12.csv)

Open-source empirical benchmark auditing live **`/robots.txt`** rules across **12 AI crawlers** (`GPTBot`, `OAI-SearchBot`, `ChatGPT-User`, `ClaudeBot`, `anthropic-ai`, `PerplexityBot`, `Google-Extended`, `CCBot`, `Bytespider`, `Applebot-Extended`, `Amazonbot`, `meta-externalagent`) and **`/llms.txt` / `/llms-full.txt`** adoption across **100 major Tech, AI, SaaS, SEO, and News domains**.

- **Full Written Report & Analysis:** [AI Crawler Blocking & llms.txt Adoption: 100-Domain Study (December 2026)](https://www.nitroserp.com/blog/ai-crawler-robots-txt-llms-txt-adoption-study-2026)
- **Interactive Browser Explorer (GitHub Pages):** [faizan2152.github.io/ai-crawler-robots-benchmark](https://faizan2152.github.io/ai-crawler-robots-benchmark/)
- **Test Your Own Domain Live (Free, No Signup):** [NitroSERP ChatGPT & AI Search Visibility Checker](https://www.nitroserp.com/tools/chatgpt-visibility-checker)

---

## Key Headline Findings (`2026-12-10`)

- **50 of 100 domains (`50.0%`)** serve a verified own-domain `/llms.txt` (`18/100` also publish `/llms-full.txt`), with a **`15.7 KB`** median file size.
- **Developer & Cloud leads at `88.0%` (`22/25`)** with **`0%` AI crawler blocks**, vs. **News & Reference at `8.0%` (`2/25`)** where **`87.0%`** block `ClaudeBot` and **`73.9%`** block `PerplexityBot`.
- **`Bytespider` (`27.8%`)** and **`ClaudeBot` (`25.6%`)** are blocked more often than **`GPTBot` (`18.9%`)** across the `90` reachable `robots.txt` files.
- **Majority of `GPTBot` blockers keep ChatGPT Search open:** **9 of 17** `GPTBot`-blocking domains (`52.9%`: `figma.com`, `canva.com`, `medium.com`, `forbes.com`, `techcrunch.com`, `economist.com`, `tripadvisor.com`, `ebay.com`, and `reuters.com`) allow or carve out **`OAI-SearchBot`**, while **8 of 17** (`nytimes.com`, `bbc.com`, `bloomberg.com`, `cnn.com`, `reddit.com`, `quora.com`, `yelp.com`, `amazon.com`) block both.

| Vertical | Audited | Verified `/llms.txt` | Adoption % | `/llms-full.txt` | `GPTBot` Blocked | `OAI-SearchBot` Blocked | `ClaudeBot` Blocked | `PerplexityBot` Blocked |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| **Developer & Cloud** | 25 | 22 | **88.0%** | 14 | 0 | 0 | 0 | 0 |
| **B2B SaaS & Productivity** | 20 | 13 | **65.0%** | 3 | 2 | 0 | 2 | 0 |
| **SEO & Marketing** | 15 | 8 | **53.3%** | 1 | 1 | 0 | 1 | 0 |
| **AI & LLM Platforms** | 15 | 5 | **33.3%** | 0 | 0 | 0 | 0 | 0 |
| **News & Reference** | 25 | 2 | **8.0%** | 0 | 14 | 8 | 20 | 17 |
| **Total** | **100** | **50** | **50.0%** | **18** | **17** | **8** | **23** | **17** |

---

## Files in This Repository

- [`data/ai-crawler-study-2026-12.csv`](data/ai-crawler-study-2026-12.csv) — Clean 100-row × 20-column CSV ready for Excel, Pandas, DuckDB, or SQL.
- [`data/ai-crawler-study-2026-12.json`](data/ai-crawler-study-2026-12.json) — Complete structured JSON with summary statistics and per-crawler status flags.
- [`audit.mjs`](audit.mjs) — Zero-dependency Node.js 20+ script to re-run the live HTTP audit yourself:

```bash
node audit.mjs
```

---

## Companion Free Tools (No Signup)

- [ChatGPT & AI Visibility Checker](https://www.nitroserp.com/tools/chatgpt-visibility-checker) — Audit any live domain's `OAI-SearchBot`, `GPTBot`, `ClaudeBot`, `PerplexityBot`, `/llms.txt`, and JSON-LD entities.
- [Free `/llms.txt` Generator](https://www.nitroserp.com/tools/llms-txt-generator) — Generate a concise, spec-compliant Markdown roadmap for AI assistants.
- [AI-Aware `robots.txt` Generator](https://www.nitroserp.com/tools/robots-txt-generator) — Block AI model training while keeping search citations open.

## Citation & License

- **Dataset (`data/*`):** Licensed under **CC-BY-4.0**. If you cite this benchmark in an article, newsletter, or paper, please link to:
  `https://www.nitroserp.com/blog/ai-crawler-robots-txt-llms-txt-adoption-study-2026`
- **Audit Script (`audit.mjs`):** MIT License — maintained by [Faizan Ali](https://www.nitroserp.com/about#founder).

## Companion Chrome Extension (Free)

Inspect any live page or \`localhost\` across Technical SEO, Schema.org JSON-LD, RFC 9309 AI crawler rules, and \`/llms.txt\` in 1 click: **[Install NitroSERP from the Chrome Web Store](https://chromewebstore.google.com/detail/nitroserp-%E2%80%94-technical-seo/komlmacjndhafjfjnfnmpkcdpfoodolc)**.
