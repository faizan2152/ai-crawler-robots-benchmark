// Live Empirical Audit: 100 Top Tech, AI, SaaS, SEO, E-Commerce & Media Domains
// Audits live /robots.txt AI crawler rules and /llms.txt + /llms-full.txt adoption.
// Uses standard polite HTTP GET with a transparent research User-Agent and timeout.

import fs from "node:fs";
import path from "node:path";

const DOMAINS = [
  // AI & LLM Platforms (15)
  { domain: "openai.com", category: "AI & LLM Platforms" },
  { domain: "anthropic.com", category: "AI & LLM Platforms" },
  { domain: "perplexity.ai", category: "AI & LLM Platforms" },
  { domain: "huggingface.co", category: "AI & LLM Platforms" },
  { domain: "mistral.ai", category: "AI & LLM Platforms" },
  { domain: "cohere.com", category: "AI & LLM Platforms" },
  { domain: "deepseek.com", category: "AI & LLM Platforms" },
  { domain: "x.ai", category: "AI & LLM Platforms" },
  { domain: "cursor.com", category: "AI & LLM Platforms" },
  { domain: "replicate.com", category: "AI & LLM Platforms" },
  { domain: "together.ai", category: "AI & LLM Platforms" },
  { domain: "groq.com", category: "AI & LLM Platforms" },
  { domain: "elevenlabs.io", category: "AI & LLM Platforms" },
  { domain: "midjourney.com", category: "AI & LLM Platforms" },
  { domain: "stability.ai", category: "AI & LLM Platforms" },

  // Developer Infrastructure & Cloud (25)
  { domain: "vercel.com", category: "Developer & Cloud" },
  { domain: "nextjs.org", category: "Developer & Cloud" },
  { domain: "cloudflare.com", category: "Developer & Cloud" },
  { domain: "supabase.com", category: "Developer & Cloud" },
  { domain: "stripe.com", category: "Developer & Cloud" },
  { domain: "github.com", category: "Developer & Cloud" },
  { domain: "gitlab.com", category: "Developer & Cloud" },
  { domain: "netlify.com", category: "Developer & Cloud" },
  { domain: "render.com", category: "Developer & Cloud" },
  { domain: "railway.com", category: "Developer & Cloud" },
  { domain: "fly.io", category: "Developer & Cloud" },
  { domain: "neon.tech", category: "Developer & Cloud" },
  { domain: "planetscale.com", category: "Developer & Cloud" },
  { domain: "upstash.com", category: "Developer & Cloud" },
  { domain: "prisma.io", category: "Developer & Cloud" },
  { domain: "tailwindcss.com", category: "Developer & Cloud" },
  { domain: "astro.build", category: "Developer & Cloud" },
  { domain: "svelte.dev", category: "Developer & Cloud" },
  { domain: "react.dev", category: "Developer & Cloud" },
  { domain: "nuxt.com", category: "Developer & Cloud" },
  { domain: "sentry.io", category: "Developer & Cloud" },
  { domain: "datadoghq.com", category: "Developer & Cloud" },
  { domain: "postman.com", category: "Developer & Cloud" },
  { domain: "resend.com", category: "Developer & Cloud" },
  { domain: "clerk.com", category: "Developer & Cloud" },

  // B2B SaaS & Productivity (20)
  { domain: "linear.app", category: "B2B SaaS & Productivity" },
  { domain: "notion.so", category: "B2B SaaS & Productivity" },
  { domain: "figma.com", category: "B2B SaaS & Productivity" },
  { domain: "slack.com", category: "B2B SaaS & Productivity" },
  { domain: "atlassian.com", category: "B2B SaaS & Productivity" },
  { domain: "hubspot.com", category: "B2B SaaS & Productivity" },
  { domain: "salesforce.com", category: "B2B SaaS & Productivity" },
  { domain: "shopify.com", category: "B2B SaaS & Productivity" },
  { domain: "webflow.com", category: "B2B SaaS & Productivity" },
  { domain: "framer.com", category: "B2B SaaS & Productivity" },
  { domain: "airtable.com", category: "B2B SaaS & Productivity" },
  { domain: "zapier.com", category: "B2B SaaS & Productivity" },
  { domain: "miro.com", category: "B2B SaaS & Productivity" },
  { domain: "canva.com", category: "B2B SaaS & Productivity" },
  { domain: "dropbox.com", category: "B2B SaaS & Productivity" },
  { domain: "zoom.us", category: "B2B SaaS & Productivity" },
  { domain: "intercom.com", category: "B2B SaaS & Productivity" },
  { domain: "zendesk.com", category: "B2B SaaS & Productivity" },
  { domain: "posthog.com", category: "B2B SaaS & Productivity" },
  { domain: "mixpanel.com", category: "B2B SaaS & Productivity" },

  // SEO, Marketing & Publishing Platforms (15)
  { domain: "ahrefs.com", category: "SEO & Marketing" },
  { domain: "semrush.com", category: "SEO & Marketing" },
  { domain: "moz.com", category: "SEO & Marketing" },
  { domain: "yoast.com", category: "SEO & Marketing" },
  { domain: "screamingfrog.co.uk", category: "SEO & Marketing" },
  { domain: "searchengineland.com", category: "SEO & Marketing" },
  { domain: "searchenginejournal.com", category: "SEO & Marketing" },
  { domain: "backlinko.com", category: "SEO & Marketing" },
  { domain: "mailchimp.com", category: "SEO & Marketing" },
  { domain: "klaviyo.com", category: "SEO & Marketing" },
  { domain: "wordpress.org", category: "SEO & Marketing" },
  { domain: "ghost.org", category: "SEO & Marketing" },
  { domain: "substack.com", category: "SEO & Marketing" },
  { domain: "medium.com", category: "SEO & Marketing" },
  { domain: "hashnode.com", category: "SEO & Marketing" },

  // News, Reference & Community Platforms (25)
  { domain: "nytimes.com", category: "News & Reference" },
  { domain: "bbc.com", category: "News & Reference" },
  { domain: "theguardian.com", category: "News & Reference" },
  { domain: "reuters.com", category: "News & Reference" },
  { domain: "bloomberg.com", category: "News & Reference" },
  { domain: "wsj.com", category: "News & Reference" },
  { domain: "forbes.com", category: "News & Reference" },
  { domain: "techcrunch.com", category: "News & Reference" },
  { domain: "theverge.com", category: "News & Reference" },
  { domain: "wired.com", category: "News & Reference" },
  { domain: "arstechnica.com", category: "News & Reference" },
  { domain: "cnn.com", category: "News & Reference" },
  { domain: "washingtonpost.com", category: "News & Reference" },
  { domain: "economist.com", category: "News & Reference" },
  { domain: "ft.com", category: "News & Reference" },
  { domain: "wikipedia.org", category: "News & Reference" },
  { domain: "reddit.com", category: "News & Reference" },
  { domain: "stackoverflow.com", category: "News & Reference" },
  { domain: "dev.to", category: "News & Reference" },
  { domain: "producthunt.com", category: "News & Reference" },
  { domain: "quora.com", category: "News & Reference" },
  { domain: "yelp.com", category: "News & Reference" },
  { domain: "tripadvisor.com", category: "News & Reference" },
  { domain: "amazon.com", category: "News & Reference" },
  { domain: "ebay.com", category: "News & Reference" },
];

const BOTS = [
  "GPTBot",
  "OAI-SearchBot",
  "ChatGPT-User",
  "ClaudeBot",
  "anthropic-ai",
  "PerplexityBot",
  "Google-Extended",
  "CCBot",
  "Bytespider",
  "Applebot-Extended",
  "Amazonbot",
  "meta-externalagent",
];

const UA = "Mozilla/5.0 (compatible; NitroSERP-Research-Audit/1.0; +https://www.nitroserp.com/about)";

async function fetchText(url, timeoutMs = 9000) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const res = await fetch(url, {
      redirect: "follow",
      signal: controller.signal,
      headers: {
        "User-Agent": UA,
        Accept: "text/plain, text/markdown, text/html;q=0.5, */*;q=0.1",
      },
    });
    const contentType = (res.headers.get("content-type") || "").toLowerCase();
    const text = await res.text();
    clearTimeout(timer);
    return { ok: res.ok, status: res.status, finalUrl: res.url, contentType, text: text.slice(0, 200000) };
  } catch (err) {
    clearTimeout(timer);
    return { ok: false, status: 0, finalUrl: url, contentType: "", text: "", error: err.name || String(err) };
  }
}

function parseRobotsGroups(raw) {
  const lines = raw.split(/\r?\n/);
  const groups = [];
  let current = null;
  let seenRule = false;

  for (const rawLine of lines) {
    const line = rawLine.replace(/#.*$/, "").trim();
    if (!line) continue;
    const colon = line.indexOf(":");
    if (colon === -1) continue;
    const key = line.slice(0, colon).trim().toLowerCase();
    const val = line.slice(colon + 1).trim();

    if (key === "user-agent") {
      if (!current || seenRule) {
        current = { agents: [], allow: [], disallow: [] };
        groups.push(current);
        seenRule = false;
      }
      current.agents.push(val.toLowerCase());
    } else if (key === "disallow" && current) {
      current.disallow.push(val);
      seenRule = true;
    } else if (key === "allow" && current) {
      current.allow.push(val);
      seenRule = true;
    }
  }
  return groups;
}

function evaluateBotPolicy(groups, botName) {
  const target = botName.toLowerCase();
  const specificGroups = groups.filter((g) => g.agents.includes(target));
  const wildcardGroups = groups.filter((g) => g.agents.includes("*"));

  const evalGroups = (gs) => {
    const disallows = gs.flatMap((g) => g.disallow);
    const allows = gs.flatMap((g) => g.allow);
    const hasRootDisallow = disallows.some((d) => d === "/" || d === "/*");
    const hasRootAllow = allows.some((a) => a === "/" || a === "/*");
    const hasEmptyDisallow = disallows.some((d) => d === "");
    const hasPartialDisallow = disallows.some((d) => d.length > 1 && d !== "/*");

    if (hasRootDisallow && !hasRootAllow) return "blocked";
    if (hasRootAllow || hasEmptyDisallow) return hasPartialDisallow ? "partial" : "allowed";
    if (hasPartialDisallow) return "partial";
    return "allowed";
  };

  if (specificGroups.length > 0) {
    return { status: evalGroups(specificGroups), explicit: true };
  }
  if (wildcardGroups.length > 0) {
    const wStatus = evalGroups(wildcardGroups);
    return { status: wStatus === "blocked" ? "blocked_via_wildcard" : "default_allowed", explicit: false };
  }
  return { status: "default_allowed", explicit: false };
}

function validateLlmsTxt(res) {
  if (!res.ok || res.status !== 200) return { valid: false, reason: `http_${res.status}` };
  const trimmed = res.text.trim();
  if (!trimmed) return { valid: false, reason: "empty" };
  // Reject HTML soft-404s or homepage redirects
  if (res.contentType.includes("text/html") || /^<!doctype\s+html|^<html/i.test(trimmed)) {
    return { valid: false, reason: "html_soft_404" };
  }
  // Must look like markdown or structured text (starts with #, has links/headings, >80 chars)
  const hasH1 = /^#\s+\S+/m.test(trimmed);
  const hasLinks = /https?:\/\/|\]\(\//.test(trimmed);
  if (trimmed.length < 60) return { valid: false, reason: "too_short" };
  if (!hasH1 && !hasLinks) return { valid: false, reason: "non_llms_text" };
  return {
    valid: true,
    bytes: Buffer.byteLength(res.text, "utf8"),
    hasH1,
    linkCount: (trimmed.match(/https?:\/\/[^\s)>]+/g) || []).length,
    finalUrl: res.finalUrl,
  };
}

async function auditDomain(entry) {
  const base = `https://${entry.domain}`;
  let robotsRes = await fetchText(`${base}/robots.txt`);
  if (!robotsRes.ok && robotsRes.status === 0) {
    robotsRes = await fetchText(`https://www.${entry.domain}/robots.txt`);
  }
  const robotsValid =
    robotsRes.ok &&
    !robotsRes.contentType.includes("text/html") &&
    !/^<!doctype\s+html|^<html/i.test(robotsRes.text.trim());

  const groups = robotsValid ? parseRobotsGroups(robotsRes.text) : [];
  const bots = {};
  for (const bot of BOTS) {
    bots[bot] = robotsValid ? evaluateBotPolicy(groups, bot) : { status: "robots_unreachable", explicit: false };
  }

  let llmsRes = await fetchText(`${base}/llms.txt`);
  let llmsCheck = validateLlmsTxt(llmsRes);
  if (!llmsCheck.valid) {
    const wwwRes = await fetchText(`https://www.${entry.domain}/llms.txt`);
    const wwwCheck = validateLlmsTxt(wwwRes);
    if (wwwCheck.valid) {
      llmsRes = wwwRes;
      llmsCheck = wwwCheck;
    }
  }

  // Also check docs.<domain>/llms.txt for developer/SaaS/AI platforms if root missing?
  // No — keep methodology strictly root domain (/llms.txt) for apples-to-apples fairness!
  const llmsFullRes = llmsCheck.valid ? await fetchText(`${new URL(llmsRes.finalUrl).origin}/llms-full.txt`) : { ok: false, status: 0, text: "", contentType: "" };
  const llmsFullCheck = validateLlmsTxt(llmsFullRes);

  return {
    domain: entry.domain,
    category: entry.category,
    robotsStatus: robotsRes.status,
    robotsValid,
    robotsBytes: robotsValid ? Buffer.byteLength(robotsRes.text, "utf8") : 0,
    llmsTxt: llmsCheck.valid,
    llmsTxtStatus: llmsRes.status,
    llmsTxtBytes: llmsCheck.valid ? llmsCheck.bytes : 0,
    llmsTxtLinks: llmsCheck.valid ? llmsCheck.linkCount : 0,
    llmsTxtReason: llmsCheck.valid ? "valid" : llmsCheck.reason,
    llmsFullTxt: llmsFullCheck.valid,
    bots,
  };
}

async function runPool(items, concurrency, fn) {
  const results = new Array(items.length);
  let idx = 0;
  async function worker() {
    while (idx < items.length) {
      const i = idx++;
      results[i] = await fn(items[i]);
    }
  }
  await Promise.all(Array.from({ length: concurrency }, () => worker()));
  return results;
}

const startedAt = new Date().toISOString();
const rows = await runPool(DOMAINS, 10, auditDomain);
const finishedAt = new Date().toISOString();

const reachableRobots = rows.filter((r) => r.robotsValid);
const summary = {
  auditedDate: "2026-12-10",
  startedAt,
  finishedAt,
  totalDomains: rows.length,
  robotsReachable: reachableRobots.length,
  llmsTxtValidCount: rows.filter((r) => r.llmsTxt).length,
  llmsFullTxtValidCount: rows.filter((r) => r.llmsFullTxt).length,
  botBreakdown: {},
  categoryBreakdown: {},
};

for (const bot of BOTS) {
  const blocked = reachableRobots.filter((r) => r.bots[bot].status === "blocked").length;
  const blockedWildcard = reachableRobots.filter((r) => r.bots[bot].status === "blocked_via_wildcard").length;
  const explicitAllowed = reachableRobots.filter((r) => r.bots[bot].explicit && r.bots[bot].status === "allowed").length;
  const explicitMentioned = reachableRobots.filter((r) => r.bots[bot].explicit).length;
  summary.botBreakdown[bot] = {
    explicitBlocked: blocked,
    blockedViaWildcard: blockedWildcard,
    totalBlocked: blocked + blockedWildcard,
    blockedPctOfReachable: Number((((blocked + blockedWildcard) / reachableRobots.length) * 100).toFixed(1)),
    explicitAllowed,
    explicitMentioned,
  };
}

const cats = [...new Set(DOMAINS.map((d) => d.category))];
for (const cat of cats) {
  const sub = rows.filter((r) => r.category === cat);
  const subRobots = sub.filter((r) => r.robotsValid);
  summary.categoryBreakdown[cat] = {
    total: sub.length,
    robotsReachable: subRobots.length,
    llmsTxtCount: sub.filter((r) => r.llmsTxt).length,
    llmsTxtPct: Number(((sub.filter((r) => r.llmsTxt).length / sub.length) * 100).toFixed(1)),
    gptBotBlocked: subRobots.filter((r) => r.bots.GPTBot.status === "blocked" || r.bots.GPTBot.status === "blocked_via_wildcard").length,
    oaiSearchBotBlocked: subRobots.filter((r) => r.bots["OAI-SearchBot"].status === "blocked" || r.bots["OAI-SearchBot"].status === "blocked_via_wildcard").length,
    claudeBotBlocked: subRobots.filter((r) => r.bots.ClaudeBot.status === "blocked" || r.bots.ClaudeBot.status === "blocked_via_wildcard").length,
    perplexityBlocked: subRobots.filter((r) => r.bots.PerplexityBot.status === "blocked" || r.bots.PerplexityBot.status === "blocked_via_wildcard").length,
  };
}

const outDir = path.dirname(new URL(import.meta.url).pathname);
fs.writeFileSync(path.join(outDir, "study_results_2026_12.json"), JSON.stringify({ summary, domains: rows }, null, 2));

console.log(JSON.stringify(summary, null, 2));
console.log("\n--- DOMAINS WITH VALID /llms.txt ---");
console.log(rows.filter((r) => r.llmsTxt).map((r) => `${r.domain} (${r.category}, ${r.llmsTxtBytes}B, full:${r.llmsFullTxt})`).join("\n"));
console.log("\n--- UNREACHABLE ROBOTS.TXT ---");
console.log(rows.filter((r) => !r.robotsValid).map((r) => `${r.domain}: HTTP ${r.robotsStatus}`).join("\n"));
console.log("\n--- BLOCKS GPTBot BUT ALLOWS OAI-SearchBot (NUANCED SPLIT) ---");
console.log(
  reachableRobots
    .filter((r) => r.bots.GPTBot.status === "blocked" && !r.bots["OAI-SearchBot"].status.startsWith("blocked"))
    .map((r) => `${r.domain} (${r.category}, OAI-SearchBot:${r.bots["OAI-SearchBot"].status})`)
    .join("\n")
);
console.log("\n--- BLOCKS BOTH GPTBot AND OAI-SearchBot ---");
console.log(
  reachableRobots
    .filter((r) => r.bots.GPTBot.status.startsWith("blocked") && r.bots["OAI-SearchBot"].status.startsWith("blocked"))
    .map((r) => `${r.domain} (${r.category})`)
    .join("\n")
);
