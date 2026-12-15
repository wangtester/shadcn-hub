import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const REGISTRY_PATH = path.join(ROOT, "src", "data", "components-registry.ts");
const PUBLIC_DIR = path.join(ROOT, "public");
const SITE_BASE = "https://wangtester.github.io/shadcn-hub";

const AI_AGENT_PATTERN =
  /\b(ai|agent|agentic|llm|gpt|claude|chat|chatbot|prompt|thinking|reasoning|thought|token|hitl|copilot|assistant|bubble|stream|streaming|typewriter|voice|orb|mcp|rag|citation|artifact|workflow|chain|tool[\s-]?call|message[\s-]?scroller|attachment|context[\s-]?chunk)\b/i;

const AI_AGENT_ZH_PATTERN =
  /(智能体|思维链|推理|对话|聊天|气泡|打字机|审批|人机协同|提示词|上下文|模型|流式|语音)/;

function isAiAgentItem(item) {
  const haystack = `${item.name} ${item.description} ${(item.tags || []).join(" ")}`;
  return (
    AI_AGENT_PATTERN.test(haystack) ||
    AI_AGENT_ZH_PATTERN.test(`${item.nameCn || ""} ${item.description || ""}`)
  );
}

function extractConstArray(source, exportName) {
  const marker = `export const ${exportName}`;
  const startIdx = source.indexOf(marker);
  if (startIdx === -1) {
    throw new Error(`Could not find ${marker} in ${REGISTRY_PATH}`);
  }
  const eqIdx = source.indexOf("=", startIdx);
  const openBracket = source.indexOf("[", eqIdx);
  if (openBracket === -1) {
    throw new Error(`Could not find opening '[' for ${exportName}`);
  }

  let depth = 0;
  let inString = false;
  let stringChar = "";
  let escaped = false;

  for (let i = openBracket; i < source.length; i++) {
    const ch = source[i];
    if (inString) {
      if (escaped) {
        escaped = false;
      } else if (ch === "\\") {
        escaped = true;
      } else if (ch === stringChar) {
        inString = false;
      }
      continue;
    }

    if (ch === '"' || ch === "'" || ch === "`") {
      inString = true;
      stringChar = ch;
    } else if (ch === "[") {
      depth++;
    } else if (ch === "]") {
      depth--;
      if (depth === 0) {
        const arrayLiteral = source.slice(openBracket, i + 1);
        return new Function(`return (${arrayLiteral});`)();
      }
    }
  }

  throw new Error(`Unterminated array for ${exportName}`);
}

function main() {
  const source = fs.readFileSync(REGISTRY_PATH, "utf8");
  const sites = extractConstArray(source, "SITES_METADATA");
  const items = extractConstArray(source, "REGISTRY_DATA");

  const siteCounts = new Map();
  for (const item of items) {
    siteCounts.set(item.siteId, (siteCounts.get(item.siteId) || 0) + 1);
  }

  const aiItems = items.filter(isAiAgentItem);
  const categoryCounts = {
    component: items.filter((i) => i.category === "component").length,
    block: items.filter((i) => i.category === "block").length,
    template: items.filter((i) => i.category === "template").length,
  };

  // 1. Write machine-readable public/registry-index.json
  const registryIndex = {
    name: "shadcn-hub",
    description:
      "Panoramic shadcn/ui ecosystem workbench indexing live components, blocks, and templates for AI coding agents and frontend engineers.",
    url: `${SITE_BASE}/`,
    llmsTxt: `${SITE_BASE}/llms.txt`,
    stats: {
      sites: sites.length,
      items: items.length,
      aiItems: aiItems.length,
      categories: categoryCounts,
    },
    sites: sites.map((s) => ({
      id: s.id,
      name: s.name,
      url: s.url,
      workbenchUrl: `${SITE_BASE}/sites/${s.id}`,
      category: s.category,
      badge: s.badge,
      desc: s.desc,
      itemsCount: siteCounts.get(s.id) || s.itemsCount || 0,
    })),
    items: items.map((i) => ({
      id: i.id,
      name: i.name,
      category: i.category,
      siteId: i.siteId,
      siteName: i.siteName,
      originUrl: i.originUrl,
      description: i.description,
      tags: i.tags,
      ai: isAiAgentItem(i),
    })),
  };

  fs.mkdirSync(PUBLIC_DIR, { recursive: true });
  fs.writeFileSync(
    path.join(PUBLIC_DIR, "registry-index.json"),
    JSON.stringify(registryIndex),
    "utf8"
  );

  // 2. Write public/llms.txt (llmstxt.org format)
  const llmsLines = [
    "# shadcn-hub",
    "",
    `> Panoramic shadcn/ui ecosystem workbench and AI UI Spec generator. Indexes ${items.length.toLocaleString("en-US")} live interactive components, blocks, and templates across ${sites.length} curated libraries (${aiItems.length} AI & Agent UI primitives), built on Next.js 16, React 19, Tailwind CSS v4, and Base UI.`,
    "",
    "## Machine-Readable Index",
    "",
    `- [Full JSON Registry (${items.length.toLocaleString("en-US")} items)](${SITE_BASE}/registry-index.json): Complete structured index of all ${sites.length} libraries and ${items.length.toLocaleString("en-US")} items with tags, descriptions, and official reference URLs.`,
    `- [Live Panorama Gallery](${SITE_BASE}/gallery): Interactive filterable workbench with 1-click AI Prompt copy and UI-SPEC.md export.`,
    `- [AI & Agent UI Collection](${SITE_BASE}/gallery?scene=ai): Curated ${aiItems.length} components for chat interfaces, reasoning chains, HITL approvals, voice orbs, and prompt inputs.`,
    `- [Official shadcn/ui Core Matrix (64)](${SITE_BASE}/shadcn): All 64 official shadcn/ui core components.`,
    `- [9 Design Language Benchmarks](${SITE_BASE}/sites/refero/styles): Linear, Vercel Geist, Apple, Stripe, Supabase, Raycast, Notion, Perplexity, Neo-Brutalism.`,
    `- [Designer Toolbox](${SITE_BASE}/tools): Curated color, typography, shadow, motion, and accessibility utilities.`,
    "",
    "## How AI Coding Agents Should Use This Site",
    "",
    `1. Fetch \`${SITE_BASE}/registry-index.json\` to search across all ${items.length.toLocaleString("en-US")} components by \`name\`, \`tags\`, \`category\` (\`component\` | \`block\` | \`template\`), \`siteId\`, or \`ai: true\`.`,
    "2. Prefer semantic Tailwind CSS v4 tokens (`bg-background`, `text-foreground`, `text-muted-foreground`, `border`) with full Light/Dark parity.",
    "3. Pair chosen components with one of the 9 design style directions (e.g., Linear Minimal, Vercel Geist, Apple Smooth, Perplexity AI) to avoid generic AI-slop styling.",
    "",
    `## Indexed Ecosystem Libraries (${sites.length})`,
    "",
    ...sites.map((s) => {
      const count = siteCounts.get(s.id) || s.itemsCount || 0;
      return `- [${s.name}](${s.url}) (${count} items · ${s.category}) — ${s.desc} | Workbench: ${SITE_BASE}/sites/${s.id}`;
    }),
    "",
    `## Highlighted AI & Agent UI Components (showing 40 of ${aiItems.length})`,
    "",
    ...aiItems.slice(0, 40).map(
      (item) => `- [${item.name}](${item.originUrl}) (${item.siteName} · ${item.category}): ${item.description}`
    ),
    "",
  ];

  fs.writeFileSync(path.join(PUBLIC_DIR, "llms.txt"), llmsLines.join("\n"), "utf8");

  console.log(
    `[gen:ai] Generated public/llms.txt and public/registry-index.json (${sites.length} sites, ${items.length} items, ${aiItems.length} AI items)`
  );
}

main();
