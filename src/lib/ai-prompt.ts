import type { RegistryItem } from "@/data/components-registry";

export type DesignStyleId =
  | "none"
  | "linear"
  | "geist"
  | "apple"
  | "stripe"
  | "supabase"
  | "raycast"
  | "notion"
  | "perplexity"
  | "brutalism";

export interface DesignStylePreset {
  id: DesignStyleId;
  label: string;
  labelZh: string;
  summary: string;
  tokens: string[];
}

export const AI_DESIGN_STYLES: DesignStylePreset[] = [
  {
    id: "none",
    label: "Default (Neutral)",
    labelZh: "默认中性风格",
    summary: "Clean shadcn/ui neutral palette with crisp 1px hairlines and balanced whitespace.",
    tokens: [
      "Surface: neutral light/dark with subtle 1px hairline borders (`border-black/8 dark:border-white/10`)",
      "Typography: clean geometric sans + monospace for metadata and tabular numerals (`tabular-nums`)",
      "Radius: consistent `8px–12px` (`rounded-lg` / `rounded-xl`), zero decorative gradients",
    ],
  },
  {
    id: "linear",
    label: "Linear Minimal",
    labelZh: "Linear 极简暗色",
    summary: "Deep neutral canvas, 1px hairline borders, compact density, keyboard-first hierarchy.",
    tokens: [
      "Surface: deep obsidian (`#08090A` / `#111214`) with ultra-subtle `1px` borders (`rgba(255,255,255,0.08)`)",
      "Accent: restrained indigo/violet focus ring only on active controls; no loud gradients",
      "Typography: tight tracking (`-0.02em`), 13px–14px UI density, `kbd` shortcut hints",
      "Motion: crisp 150ms–200ms cubic-bezier transitions, zero bouncy overshoot",
    ],
  },
  {
    id: "geist",
    label: "Vercel Geist",
    labelZh: "Vercel Geist 纯粹黑白",
    summary: "High-contrast monochrome (`#000` / `#fff`), razor-sharp grid lines, developer precision.",
    tokens: [
      "Surface: pure `#FFFFFF` / `#000000` with `#EAEAEA` / `#222222` hairlines",
      "Typography: Geist Sans + Geist Mono, strong heading weight contrast, tabular metrics",
      "Radius: tight `6px–8px` corners, flat surfaces without heavy drop shadows",
      "Color discipline: monochrome by default; semantic color reserved strictly for status",
    ],
  },
  {
    id: "apple",
    label: "Apple Smooth",
    labelZh: "Apple 流体质感",
    summary: "Generous whitespace, continuous squircle corners, soft diffuse shadows, translucent glass.",
    tokens: [
      "Surface: `#F5F5F7` / `#000000` with translucent blurred bars (`backdrop-blur-xl`)",
      "Radius: generous `14px–20px` corners with soft multi-layered elevation shadows",
      "Typography: SF-like optical sizing, relaxed line-height (`1.5–1.6`), calm hierarchy",
      "Motion: interruptible spring physics (`stiffness: 380, damping: 32`)",
    ],
  },
  {
    id: "stripe",
    label: "Stripe Fintech",
    labelZh: "Stripe 金融级精致",
    summary: "Crisp light canvas, elevated cards, tabular financial numbers, restrained mesh accents.",
    tokens: [
      "Surface: `#FFFFFF` on `#F6F9FC`, layered subtle elevation shadows",
      "Accent: trustworthy slate-navy (`#0A2540`) + indigo primary action (`#635BFF`)",
      "Typography: crisp tabular numerals for all KPIs, clear label/value hierarchy",
    ],
  },
  {
    id: "supabase",
    label: "Supabase Neon",
    labelZh: "Supabase 极客绿",
    summary: "Charcoal developer workspace paired with emerald accent (`#3ECF8E`) and terminal clarity.",
    tokens: [
      "Surface: charcoal `#121212` / `#1C1C1C` with `#2E2E2E` hairline borders",
      "Accent: emerald `#3ECF8E` strictly for primary CTAs, active indicators, and focus states",
      "Typography: monospace code blocks and SQL/API metadata alongside clean sans copy",
    ],
  },
  {
    id: "raycast",
    label: "Raycast Desktop",
    labelZh: "Raycast 桌面效率",
    summary: "macOS native command-bar aesthetic, frosted dark surfaces, high-contrast keyboard focus.",
    tokens: [
      "Surface: frosted dark panels (`#141416/85` + `backdrop-blur-md`) with crisp 1px rim highlights",
      "Interaction: command-palette first (`⌘K`), visible keyboard shortcuts, instant focus states",
      "Accent: restrained coral/red or neutral white highlight for selected rows",
    ],
  },
  {
    id: "notion",
    label: "Notion Editorial",
    labelZh: "Notion 纸感文档",
    summary: "Warm paper tones, distraction-free reading rhythm, minimal chrome.",
    tokens: [
      "Surface: warm off-white `#FAF9F6` / `#FFFFFF` with soft `#E9E7E2` dividers",
      "Typography: readable 16px body, optional serif display headings, generous 65ch measure",
      "Chrome: invisible borders until hovered; controls stay quiet until needed",
    ],
  },
  {
    id: "perplexity",
    label: "Perplexity AI",
    labelZh: "Perplexity AI 对话",
    summary: "Calm research-grade AI interface, crisp citations, clean answer streams, teal accent.",
    tokens: [
      "Surface: `#FCFCF9` / `#191A1A` with quiet card containers for citations and sources",
      "Accent: focused teal (`#20808D`) for active citations, links, and focus rings",
      "Layout: centered reading column with collapsible reasoning/source pills",
    ],
  },
  {
    id: "brutalism",
    label: "Neo-Brutalism",
    labelZh: "新粗野主义",
    summary: "Bold 2px black strokes, hard offset shadows, unapologetic high-contrast color blocks.",
    tokens: [
      "Borders: crisp `2px solid #000000` with hard `4px 4px 0 #000000` offset shadows",
      "Radius: sharp `0px–4px` corners, active press translates `2px` down-right",
      "Palette: warm off-white base with high-contrast accent blocks (yellow, coral, lime)",
    ],
  },
];

const AI_AGENT_PATTERN =
  /\b(ai|agent|agentic|llm|gpt|claude|chat|chatbot|prompt|thinking|reasoning|thought|token|hitl|copilot|assistant|bubble|stream|streaming|typewriter|voice|orb|mcp|rag|citation|artifact|workflow|chain|tool[\s-]?call|message[\s-]?scroller|attachment|context[\s-]?chunk)\b/i;

const AI_AGENT_ZH_PATTERN =
  /(智能体|思维链|推理|对话|聊天|气泡|打字机|审批|人机协同|提示词|上下文|模型|流式|语音)/;

export function isAiAgentItem(item: RegistryItem): boolean {
  const haystack = `${item.name} ${item.description} ${item.tags.join(" ")}`;
  return AI_AGENT_PATTERN.test(haystack) || AI_AGENT_ZH_PATTERN.test(`${item.nameCn} ${item.description}`);
}

/**
 * Ranks genuinely AI-native primitives (prompt input, streaming response, thinking chain,
 * citations, HITL approval, voice orb, chat bubble) at the top of the AI & Agent UI view.
 */
export function getAiRelevanceScore(item: RegistryItem): number {
  const nameAndId = `${item.id} ${item.name}`.toLowerCase();
  const full = `${nameAndId} ${item.description} ${item.tags.join(" ")}`.toLowerCase();
  let score = 0;

  if (/\b(prompt[\s-]?input|ai[\s-]?input|streaming[\s-]?response|thinking|reasoning|thought[\s-]?chain|hitl|citation|citations|voice[\s-]?orb|token[\s-]?monitor|chat[\s-]?app)\b/.test(nameAndId)) {
    score += 100;
  }
  if (/\b(ai|agent|agentic|chat|prompt|copilot|assistant|llm|bubble|stream|orb|tool[\s-]?chip|context[\s-]?chunk|message)\b/.test(nameAndId)) {
    score += 50;
  }
  if (/(智能体|思维链|人机协同|提示词|流式|语音球|对话)/.test(`${item.nameCn} ${item.description}`)) {
    score += 30;
  }
  if (/\b(ai|agent|llm|chat|prompt)\b/.test(full)) {
    score += 10;
  }
  return score;
}

/**
 * Removes redundant English title prefixes from Chinese subtitles
 * (e.g. name="beUI Prompt Input", nameCn="beUI Prompt Input 动效交互组件" -> "动效交互组件").
 */
export function cleanCnSubtitle(name: string, nameCn: string): string {
  if (!nameCn) return "";
  const trimmedCn = nameCn.trim();
  const trimmedName = name.trim();
  if (!trimmedName) return trimmedCn;
  if (trimmedCn.toLowerCase() === trimmedName.toLowerCase()) return "";
  if (trimmedCn.toLowerCase().startsWith(trimmedName.toLowerCase())) {
    return trimmedCn.slice(trimmedName.length).replace(/^[\s·\-—:：]+/, "").trim();
  }
  return trimmedCn;
}

const WIDE_PREVIEW_PATTERN =
  /\b(navbar|nav[\s-]?bar|navigation[\s-]?menu|menubar|sidebar|sidebars|hero|pricing|datatable|data[\s-]?grid|bento|kanban|gantt|dashboard|footer|resizable|timeline|compare|testimonials|marquee|carousel|client[\s-]?wall|feature[\s-]?grid|onboarding|workspace|template)\b/i;

/**
 * Returns true when a component/block/template needs full horizontal space (1 card per row)
 * to display its real-world layout without squishing.
 */
export function isWidePreviewItem(item: RegistryItem): boolean {
  if (item.category === "template") return true;
  return WIDE_PREVIEW_PATTERN.test(`${item.id} ${item.name}`);
}

export function getDesignStyle(styleId?: DesignStyleId): DesignStylePreset {
  return AI_DESIGN_STYLES.find((s) => s.id === styleId) ?? AI_DESIGN_STYLES[0];
}

/**
 * Generates a concise, high-signal implementation prompt for Cursor / Claude Code / v0 / Windsurf.
 */
export function buildItemAiPrompt(item: RegistryItem, styleId: DesignStyleId = "none"): string {
  const style = getDesignStyle(styleId);
  const lines = [
    `Implement a production-ready React component inspired by **${item.name}** from **${item.siteName}**.`,
    "",
    "### Reference",
    `- Component: ${item.name}${item.nameCn ? ` (${item.nameCn})` : ""}`,
    `- Category: ${item.category}`,
    `- Source library: ${item.siteName}`,
    `- Reference URL: ${item.originUrl}`,
    `- Summary: ${item.description}`,
  ];

  if (item.tags.length > 0) {
    lines.push(`- Tags: ${item.tags.join(", ")}`);
  }

  lines.push(
    "",
    "### Implementation Requirements",
    "- Stack: React + TypeScript + Tailwind CSS (v4 semantic tokens) + shadcn/ui conventions (`cn()` utility, accessible keyboard & ARIA states).",
    "- Support both Light and Dark mode cleanly using semantic tokens (`bg-background`, `text-foreground`, `text-muted-foreground`, `border`).",
    "- Keep animations purposeful, GPU-friendly (`transform`/`opacity`), and respect `prefers-reduced-motion`.",
    "- Avoid generic AI-slop styling (no loud purple-pink gradients, no unnecessary neon glows, no placeholder lorem ipsum)."
  );

  if (style.id !== "none") {
    lines.push(
      "",
      `### Visual Style Direction: ${style.label}`,
      `- ${style.summary}`,
      ...style.tokens.map((t) => `- ${t}`)
    );
  }

  return lines.join("\n");
}

/**
 * Generates a full UI-SPEC.md document from a shortlist of components + chosen design style,
 * ready to drop into a repository for Claude Code / Cursor / Windsurf / v0.
 */
export function buildUiSpecMarkdown(
  items: RegistryItem[],
  options?: { styleId?: DesignStyleId; title?: string }
): string {
  const style = getDesignStyle(options?.styleId ?? "none");
  const title = options?.title || "UI-SPEC.md — AI Coding Implementation Brief";

  const lines = [
    `# ${title}`,
    "",
    "> Generated with [shadcn-hub](https://wangtester.github.io/shadcn-hub/) — drop this file into your repository or paste it into Cursor / Claude Code / v0.",
    "",
    "## 1. Visual Design System",
    "",
    `**Selected Direction:** ${style.label}`,
    `${style.summary}`,
    "",
    ...style.tokens.map((t) => `- ${t}`),
    "",
    "## 2. Engineering & Anti-Slop Guardrails",
    "",
    "- Use React + TypeScript + Tailwind CSS + shadcn/ui architecture (`@/components/ui/*`, `cn()` helper).",
    "- Keep full Light/Dark mode parity via semantic CSS variables; never hardcode raw colors that break in the opposite theme.",
    "- Ensure real keyboard navigation, focus-visible rings, and responsive mobile-to-desktop layouts.",
    "- Use realistic domain copy and tabular numbers (`tabular-nums`); avoid generic purple gradients or decorative fluff.",
    "",
    `## 3. Selected Component & Block Blueprint (${items.length} items)`,
    "",
  ];

  items.forEach((item, index) => {
    lines.push(
      `### ${index + 1}. ${item.name} (\`${item.siteName}\` · ${item.category})`,
      `- **Reference:** ${item.originUrl}`,
      `- **Purpose:** ${item.description}`,
      ...(item.tags.length > 0 ? [`- **Keywords:** ${item.tags.join(", ")}`] : []),
      ""
    );
  });

  lines.push(
    "## 4. Suggested Build Order",
    "",
    "1. Configure design tokens and typography scale in `globals.css` matching Section 1.",
    "2. Build reusable atomic primitives first, then compose blocks and page-level sections.",
    "3. Verify interactive states (hover, focus, empty, loading) in both light and dark modes."
  );

  return lines.join("\n");
}

export async function copyToClipboard(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    const el = document.createElement("textarea");
    el.value = text;
    el.style.position = "fixed";
    el.style.opacity = "0";
    document.body.appendChild(el);
    el.select();
    const ok = document.execCommand("copy");
    document.body.removeChild(el);
    return ok;
  }
}

export interface StarterRecipe {
  id: string;
  label: string;
  labelZh: string;
  styleId: DesignStyleId;
  itemIds: string[];
}

export const STARTER_RECIPES: StarterRecipe[] = [
  {
    id: "perplexity-ai",
    label: "Perplexity AI Search",
    labelZh: "Perplexity AI 搜索套件",
    styleId: "perplexity",
    itemIds: [
      "beui-agents-prompt-input",
      "beui-agents-streaming-response",
      "beui-agents-citations",
      "beui-agents-message-bubble",
      "kokonut-ai-prompt-input",
      "beui-voice-orb",
    ],
  },
  {
    id: "linear-agent",
    label: "Linear Agent Dashboard",
    labelZh: "Linear 智能体控制台",
    styleId: "linear",
    itemIds: [
      "shadcn-sidebar",
      "shadcn-command",
      "shadcn-datatable",
      "kibo-timeline-audit",
      "shadcnspace-command-bar",
      "shadcn-io-command-accounts",
    ],
  },
  {
    id: "saas-launch",
    label: "SaaS Launch Landing",
    labelZh: "SaaS 官网发布页",
    styleId: "geist",
    itemIds: [
      "shadcnstore-hero",
      "magicui-bento-grid",
      "magicui-animated-beam",
      "magicui-marquee",
      "magicui-border-beam",
      "shadcnstore-pricing",
    ],
  },
];

export function downloadMarkdownFile(filename: string, content: string): void {
  const blob = new Blob([content], { type: "text/markdown;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}
