#!/usr/bin/env node
/**
 * shadcn-hub-mcp — Zero-dependency Model Context Protocol (MCP) stdio server.
 * Searches 51 shadcn ecosystem libraries & 3,064+ live components, and generates
 * structured implementation prompts and UI-SPEC.md blueprints for AI coding agents.
 */

import fs from "node:fs";
import path from "node:path";
import readline from "node:readline";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DEFAULT_INDEX_URL =
  process.env.SHADCN_HUB_INDEX_URL ||
  "https://wangtester.github.io/shadcn-hub/registry-index.json";
const LOCAL_INDEX_PATH = path.resolve(__dirname, "..", "..", "public", "registry-index.json");
const PROTOCOL_VERSION = "2024-11-05";

const DESIGN_STYLES = {
  none: {
    label: "Default (Neutral)",
    summary: "Clean shadcn/ui neutral palette with crisp 1px hairlines and balanced whitespace.",
    tokens: [
      "Surface: neutral light/dark with subtle 1px hairline borders",
      "Typography: geometric sans + monospace metadata with tabular-nums",
      "Radius: consistent 8px-12px corners, zero decorative gradients",
    ],
  },
  linear: {
    label: "Linear Minimal",
    summary: "Deep neutral canvas, 1px hairline borders, compact density, keyboard-first hierarchy.",
    tokens: [
      "Surface: deep obsidian (#08090A / #111214) with 1px subtle borders",
      "Accent: restrained indigo focus ring only on active controls",
      "Typography: tight tracking (-0.02em), compact density, visible kbd hints",
    ],
  },
  geist: {
    label: "Vercel Geist",
    summary: "High-contrast monochrome (#000 / #fff), razor-sharp grid lines, developer precision.",
    tokens: [
      "Surface: pure #FFFFFF / #000000 with #EAEAEA / #222222 hairlines",
      "Typography: Geist Sans + Geist Mono, strong heading contrast, tabular metrics",
      "Radius: tight 6px-8px corners, flat surfaces",
    ],
  },
  apple: {
    label: "Apple Smooth",
    summary: "Generous whitespace, continuous squircle corners, soft diffuse shadows, translucent glass.",
    tokens: [
      "Surface: #F5F5F7 / #000000 with translucent backdrop-blur-xl bars",
      "Radius: generous 14px-20px corners with soft multi-layered elevation",
      "Motion: interruptible spring physics (stiffness: 380, damping: 32)",
    ],
  },
  stripe: {
    label: "Stripe Fintech",
    summary: "Crisp light canvas, elevated cards, tabular financial numbers, trustworthy slate-navy.",
    tokens: [
      "Surface: #FFFFFF on #F6F9FC with layered subtle elevation shadows",
      "Accent: slate-navy (#0A2540) + indigo primary CTA (#635BFF)",
      "Typography: crisp tabular-nums for all KPIs and pricing figures",
    ],
  },
  supabase: {
    label: "Supabase Neon",
    summary: "Charcoal developer workspace paired with emerald accent (#3ECF8E) and terminal clarity.",
    tokens: [
      "Surface: charcoal #121212 / #1C1C1C with #2E2E2E hairline borders",
      "Accent: emerald #3ECF8E strictly for primary CTAs and active states",
      "Typography: monospace code metadata alongside clean sans copy",
    ],
  },
  raycast: {
    label: "Raycast Desktop",
    summary: "macOS native command-bar aesthetic, frosted dark surfaces, high-contrast keyboard focus.",
    tokens: [
      "Surface: frosted dark panels (#141416/85 + backdrop-blur-md) with 1px rim highlights",
      "Interaction: command-palette first (Cmd+K), instant focus states",
    ],
  },
  notion: {
    label: "Notion Editorial",
    summary: "Warm paper tones, distraction-free reading rhythm, minimal chrome.",
    tokens: [
      "Surface: warm off-white #FAF9F6 / #FFFFFF with soft #E9E7E2 dividers",
      "Typography: readable 16px body, generous 65ch measure",
    ],
  },
  perplexity: {
    label: "Perplexity AI",
    summary: "Calm research-grade AI interface, crisp citations, clean answer streams, teal accent.",
    tokens: [
      "Surface: #FCFCF9 / #191A1A with quiet card containers for citations",
      "Accent: focused teal (#20808D) for citations, links, and focus rings",
    ],
  },
  brutalism: {
    label: "Neo-Brutalism",
    summary: "Bold 2px black strokes, hard offset shadows, unapologetic high-contrast color blocks.",
    tokens: [
      "Borders: 2px solid #000000 with hard 4px 4px 0 #000000 offset shadows",
      "Radius: sharp 0px-4px corners",
    ],
  },
};

let cachedIndex = null;

async function loadRegistryIndex() {
  if (cachedIndex) return cachedIndex;

  // Prefer local file when running inside the cloned repo (instant, works offline)
  if (!process.env.SHADCN_HUB_FORCE_REMOTE && fs.existsSync(LOCAL_INDEX_PATH)) {
    const raw = fs.readFileSync(LOCAL_INDEX_PATH, "utf8");
    cachedIndex = JSON.parse(raw);
    return cachedIndex;
  }

  const res = await fetch(DEFAULT_INDEX_URL, {
    headers: { "user-agent": "shadcn-hub-mcp/0.1.0" },
  });
  if (!res.ok) {
    throw new Error(`Failed to fetch registry index (${res.status}) from ${DEFAULT_INDEX_URL}`);
  }
  cachedIndex = await res.json();
  return cachedIndex;
}

const TOOLS = [
  {
    name: "search_components",
    description:
      "Search across 3,064+ live shadcn/ui ecosystem components, blocks, and templates from 51 libraries (Magic UI, Aceternity, BoardUI, ShadcnStore, Refero, beUI, RareUI, etc.).",
    inputSchema: {
      type: "object",
      properties: {
        query: {
          type: "string",
          description: "Search keywords (e.g. 'thinking chain', 'bento grid', 'pricing', 'voice orb').",
        },
        category: {
          type: "string",
          enum: ["component", "block", "template"],
          description: "Optional filter by resource category.",
        },
        siteId: {
          type: "string",
          description: "Optional filter by library ID (e.g. 'magicui', 'boardui', 'shadcn', 'beui').",
        },
        aiOnly: {
          type: "boolean",
          description: "Set true to only return AI & Agent UI primitives (chat, reasoning, HITL, prompt inputs, citations).",
        },
        limit: {
          type: "number",
          description: "Maximum results to return (default 12, max 40).",
        },
      },
    },
  },
  {
    name: "list_libraries",
    description:
      "List all 51 indexed shadcn ecosystem libraries with item counts, categories, and official URLs.",
    inputSchema: {
      type: "object",
      properties: {
        category: {
          type: "string",
          enum: ["core", "motion", "system", "community"],
          description: "Optional filter by library category.",
        },
      },
    },
  },
  {
    name: "get_component_prompt",
    description:
      "Generate a ready-to-execute React + Tailwind v4 + shadcn/ui implementation prompt for a specific component, optionally styled with one of the 9 design languages.",
    inputSchema: {
      type: "object",
      required: ["idOrName"],
      properties: {
        idOrName: {
          type: "string",
          description: "Component ID (from search_components) or exact/partial component name.",
        },
        style: {
          type: "string",
          enum: Object.keys(DESIGN_STYLES),
          description: "Optional visual design style (linear, geist, apple, stripe, supabase, raycast, notion, perplexity, brutalism).",
        },
      },
    },
  },
  {
    name: "generate_ui_spec",
    description:
      "Generate a complete UI-SPEC.md blueprint combining multiple component IDs with a chosen design system direction.",
    inputSchema: {
      type: "object",
      required: ["componentIds"],
      properties: {
        componentIds: {
          type: "array",
          items: { type: "string" },
          description: "Array of component IDs from search_components.",
        },
        style: {
          type: "string",
          enum: Object.keys(DESIGN_STYLES),
          description: "Design system style preset (default: 'linear').",
        },
        title: {
          type: "string",
          description: "Optional title for the UI-SPEC.md document.",
        },
      },
    },
  },
];

async function handleToolCall(name, args = {}) {
  const index = await loadRegistryIndex();

  if (name === "list_libraries") {
    let sites = index.sites || [];
    if (args.category) {
      sites = sites.filter((s) => s.category === args.category);
    }
    const text = [
      `# shadcn-hub Libraries (${sites.length} / ${index.stats?.sites ?? sites.length})`,
      "",
      ...sites.map(
        (s) => `- **${s.name}** (\`siteId: "${s.id}"\`, ${s.itemsCount} items, ${s.category}) — ${s.desc} | ${s.url}`
      ),
    ].join("\n");
    return { content: [{ type: "text", text }] };
  }

  if (name === "search_components") {
    const q = String(args.query || "").trim().toLowerCase();
    const limit = Math.min(Math.max(Number(args.limit) || 12, 1), 40);

    const matched = (index.items || []).filter((item) => {
      if (args.aiOnly && !item.ai) return false;
      if (args.category && item.category !== args.category) return false;
      if (args.siteId && item.siteId !== args.siteId) return false;
      if (q) {
        const hay = `${item.id} ${item.name} ${item.description} ${item.siteName} ${(item.tags || []).join(" ")}`.toLowerCase();
        return q.split(/\s+/).every((term) => hay.includes(term));
      }
      return true;
    });

    const slice = matched.slice(0, limit);
    if (slice.length === 0) {
      return {
        content: [
          {
            type: "text",
            text: "No matching components found. Try broader keywords or call `list_libraries` to inspect available sources.",
          },
        ],
      };
    }

    const lines = [
      `Found ${matched.length} matching items (showing top ${slice.length}):`,
      "",
      ...slice.map(
        (item, idx) =>
          `${idx + 1}. **${item.name}** (\`id: "${item.id}"\` · ${item.siteName} · ${item.category}${item.ai ? " · AI" : ""})\n   - ${item.description}\n   - Source: ${item.originUrl}`
      ),
    ];
    return { content: [{ type: "text", text: lines.join("\n") }] };
  }

  if (name === "get_component_prompt") {
    const key = String(args.idOrName || "").trim().toLowerCase();
    const items = index.items || [];
    const item =
      items.find((i) => i.id.toLowerCase() === key) ||
      items.find((i) => i.name.toLowerCase() === key) ||
      items.find((i) => i.name.toLowerCase().includes(key) || i.id.toLowerCase().includes(key));

    if (!item) {
      return {
        isError: true,
        content: [{ type: "text", text: `Component "${args.idOrName}" not found. Use search_components first.` }],
      };
    }

    const style = DESIGN_STYLES[args.style] || DESIGN_STYLES.none;
    const prompt = [
      `Implement a production-ready React component inspired by **${item.name}** from **${item.siteName}**.`,
      "",
      "### Reference",
      `- ID: \`${item.id}\``,
      `- Category: ${item.category}`,
      `- Source URL: ${item.originUrl}`,
      `- Description: ${item.description}`,
      ...(item.tags?.length ? [`- Tags: ${item.tags.join(", ")}`] : []),
      "",
      `### Visual Style Direction: ${style.label}`,
      `- ${style.summary}`,
      ...style.tokens.map((t) => `- ${t}`),
      "",
      "### Guardrails",
      "- React + TypeScript + Tailwind CSS v4 semantic tokens + shadcn/ui (`cn()` utility).",
      "- Full Light & Dark mode parity, keyboard accessible, respects `prefers-reduced-motion`.",
      "- Avoid generic AI-slop gradients or lorem ipsum.",
    ].join("\n");

    return { content: [{ type: "text", text: prompt }] };
  }

  if (name === "generate_ui_spec") {
    const ids = Array.isArray(args.componentIds) ? args.componentIds : [];
    const itemMap = new Map((index.items || []).map((i) => [i.id, i]));
    const selected = ids.map((id) => itemMap.get(id)).filter(Boolean);

    if (selected.length === 0) {
      return {
        isError: true,
        content: [{ type: "text", text: "None of the provided componentIds were found in the registry." }],
      };
    }

    const style = DESIGN_STYLES[args.style] || DESIGN_STYLES.linear;
    const title = args.title || "UI-SPEC.md — AI Coding Implementation Brief";
    const spec = [
      `# ${title}`,
      "",
      "> Generated via shadcn-hub-mcp (https://wangtester.github.io/shadcn-hub/)",
      "",
      "## 1. Visual Design System",
      `**Direction:** ${style.label}`,
      style.summary,
      "",
      ...style.tokens.map((t) => `- ${t}`),
      "",
      `## 2. Selected Components (${selected.length})`,
      "",
      ...selected.flatMap((item, i) => [
        `### ${i + 1}. ${item.name} (\`${item.siteName}\` · ${item.category})`,
        `- Reference: ${item.originUrl}`,
        `- Purpose: ${item.description}`,
        "",
      ]),
      "## 3. Shareable Live Preview",
      `https://wangtester.github.io/shadcn-hub/gallery?stack=${selected.map((i) => i.id).join(",")}&style=${args.style || "linear"}`,
    ].join("\n");

    return { content: [{ type: "text", text: spec }] };
  }

  return {
    isError: true,
    content: [{ type: "text", text: `Unknown tool: ${name}` }],
  };
}

function send(msg) {
  process.stdout.write(`${JSON.stringify(msg)}\n`);
}

const rl = readline.createInterface({ input: process.stdin, crlfDelay: Infinity });

rl.on("line", async (line) => {
  const trimmed = line.trim();
  if (!trimmed) return;

  let req;
  try {
    req = JSON.parse(trimmed);
  } catch {
    return;
  }

  const { id, method, params } = req;

  // Notifications have no id and expect no response
  if (id === undefined || id === null) return;

  try {
    if (method === "initialize") {
      send({
        jsonrpc: "2.0",
        id,
        result: {
          protocolVersion: PROTOCOL_VERSION,
          capabilities: { tools: {} },
          serverInfo: { name: "shadcn-hub-mcp", version: "0.1.0" },
        },
      });
    } else if (method === "ping") {
      send({ jsonrpc: "2.0", id, result: {} });
    } else if (method === "tools/list") {
      send({ jsonrpc: "2.0", id, result: { tools: TOOLS } });
    } else if (method === "tools/call") {
      const result = await handleToolCall(params?.name, params?.arguments);
      send({ jsonrpc: "2.0", id, result });
    } else {
      send({
        jsonrpc: "2.0",
        id,
        error: { code: -32601, message: `Method not found: ${method}` },
      });
    }
  } catch (err) {
    send({
      jsonrpc: "2.0",
      id,
      error: {
        code: -32603,
        message: err instanceof Error ? err.message : String(err),
      },
    });
  }
});
