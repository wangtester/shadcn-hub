"use client";

import React, { useState } from "react";
import {
  Search,
  ChevronDown,
  Bell,
  Check,
  Sparkles,
  Play,
  Home,
  Layers,
  Settings,
  Users,
  BarChart3,
  Globe,
  Terminal,
  CreditCard,
  Command,
  Shield,
  ArrowRight,
  Copy,
  Sliders,
} from "lucide-react";

/* ── Refero Design System Specimen (Real interactive token + component preview) ── */
interface ReferoTheme {
  name: string;
  bg: string;
  surface: string;
  text: string;
  muted: string;
  accent: string;
  border: string;
  radius: string;
  font: string;
  tag: string;
}

function ReferoSpecimen({ t }: { t: ReferoTheme }) {
  const [tab, setTab] = useState<"tokens" | "ui">("ui");
  const [copied, setCopied] = useState(false);
  return (
    <div
      style={{ backgroundColor: t.bg, color: t.text, borderColor: t.border }}
      className="w-full max-w-[380px] rounded-xl border p-3.5 shadow-sm transition-all"
    >
      <div className="flex items-center justify-between mb-2.5">
        <div className="flex items-center gap-2">
          <span className="w-3 h-3 rounded-full" style={{ backgroundColor: t.accent }} />
          <span className="text-xs font-semibold tracking-tight">{t.name}</span>
          <span
            style={{ backgroundColor: t.surface, color: t.muted, borderColor: t.border }}
            className="text-[9px] px-1.5 py-0.5 rounded border"
          >
            {t.tag}
          </span>
        </div>
        <div className="flex gap-1">
          {(["ui", "tokens"] as const).map((m) => (
            <button
              key={m}
              type="button"
              onClick={() => setTab(m)}
              style={{
                backgroundColor: tab === m ? t.accent : "transparent",
                color: tab === m ? "#ffffff" : t.muted,
              }}
              className="text-[10px] px-2 py-0.5 rounded font-medium transition-colors"
            >
              {m === "ui" ? "UI" : "Tokens"}
            </button>
          ))}
        </div>
      </div>

      {tab === "ui" ? (
        <div
          style={{ backgroundColor: t.surface, borderColor: t.border, borderRadius: t.radius }}
          className="border p-3 space-y-2.5"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-[11px] font-semibold">Workspace Status</p>
              <p style={{ color: t.muted }} className="text-[10px]">
                {t.font} · radius {t.radius}
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                setCopied(true);
                setTimeout(() => setCopied(false), 1200);
              }}
              style={{ backgroundColor: t.accent, borderRadius: t.radius }}
              className="px-2.5 py-1 text-[10px] font-medium text-white flex items-center gap-1"
            >
              {copied ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
              {copied ? "Copied" : "Deploy"}
            </button>
          </div>
          <div className="grid grid-cols-3 gap-1.5">
            {["Latency 18ms", "Uptime 99.9%", "Build #412"].map((m) => (
              <div
                key={m}
                style={{ backgroundColor: t.bg, borderColor: t.border, borderRadius: t.radius }}
                className="border px-2 py-1 text-[9px] text-center"
              >
                {m}
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-4 gap-1.5">
          {[
            { k: "BG", c: t.bg },
            { k: "Surface", c: t.surface },
            { k: "Accent", c: t.accent },
            { k: "Text", c: t.text },
          ].map((sw) => (
            <div
              key={sw.k}
              style={{ backgroundColor: t.surface, borderColor: t.border }}
              className="rounded-lg border p-1.5 text-center"
            >
              <div
                style={{ backgroundColor: sw.c, borderColor: t.border }}
                className="h-6 w-full rounded border mb-1"
              />
              <p className="text-[9px] font-medium">{sw.k}</p>
              <p style={{ color: t.muted }} className="text-[8px] font-mono">
                {sw.c}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

const REFERO_NAMED: Record<string, ReferoTheme> = {
  "refero-linear-dark-demo": {
    name: "Linear Dark",
    bg: "#0B0C10",
    surface: "#14161D",
    text: "#F4F5F8",
    muted: "#8A8F98",
    accent: "#5E6AD2",
    border: "#232632",
    radius: "8px",
    font: "Inter",
    tag: "SaaS",
  },
  "refero-stripe-clean-demo": {
    name: "Stripe Clean",
    bg: "#F6F9FC",
    surface: "#FFFFFF",
    text: "#0A2540",
    muted: "#425466",
    accent: "#635BFF",
    border: "#E3E8EE",
    radius: "8px",
    font: "Sohne",
    tag: "Fintech",
  },
  "refero-raycast-command-demo": {
    name: "Raycast Command",
    bg: "#111113",
    surface: "#1B1B1F",
    text: "#FAFAFA",
    muted: "#9A9AA4",
    accent: "#FF6363",
    border: "#2B2B33",
    radius: "10px",
    font: "SF Pro",
    tag: "Launcher",
  },
  "refero-vercel-minimal-demo": {
    name: "Vercel Minimal",
    bg: "#FFFFFF",
    surface: "#FAFAFA",
    text: "#000000",
    muted: "#666666",
    accent: "#171717",
    border: "#EAEAEA",
    radius: "6px",
    font: "Geist",
    tag: "DevTools",
  },
  "refero-apple-glass-demo": {
    name: "Apple Glass",
    bg: "#F5F5F7",
    surface: "#FFFFFF",
    text: "#1D1D1F",
    muted: "#6E6E73",
    accent: "#0071E3",
    border: "#D2D2D7",
    radius: "14px",
    font: "SF Pro Display",
    tag: "HIG",
  },
  "refero-airbnb-warm-demo": {
    name: "Airbnb Warm",
    bg: "#FFFFFF",
    surface: "#FFF8F6",
    text: "#222222",
    muted: "#717171",
    accent: "#FF385C",
    border: "#EBEBEB",
    radius: "12px",
    font: "Cereal",
    tag: "Consumer",
  },
  "refero-github-developer-demo": {
    name: "GitHub Developer",
    bg: "#0D1117",
    surface: "#161B22",
    text: "#E6EDF3",
    muted: "#8B949E",
    accent: "#2F81F7",
    border: "#30363D",
    radius: "6px",
    font: "Mona Sans",
    tag: "Code",
  },
  "refero-notion-editorial-demo": {
    name: "Notion Editorial",
    bg: "#FFFFFF",
    surface: "#F7F6F3",
    text: "#37352F",
    muted: "#787774",
    accent: "#2383E2",
    border: "#E9E9E7",
    radius: "6px",
    font: "Georgia / Inter",
    tag: "Docs",
  },
  "refero-framer-interactive-demo": {
    name: "Framer Interactive",
    bg: "#09090B",
    surface: "#141418",
    text: "#FFFFFF",
    muted: "#A1A1AA",
    accent: "#0099FF",
    border: "#27272A",
    radius: "12px",
    font: "GT Walsheim",
    tag: "Motion",
  },
};

const REFERO_CURATED_SYSTEMS: Array<[string, ReferoTheme]> = [
  ["refero-a73148b9-demo", { name: "Nordic Slate 48b9", bg: "#F8FAFC", surface: "#FFFFFF", text: "#0F172A", muted: "#64748B", accent: "#2563EB", border: "#E2E8F0", radius: "8px", font: "Inter", tag: "B2B" }],
  ["refero-4e3b4717-demo", { name: "Obsidian Mint 4717", bg: "#090D0B", surface: "#111916", text: "#ECFDF5", muted: "#6EE7B7", accent: "#10B981", border: "#1E2E27", radius: "10px", font: "Geist", tag: "Crypto" }],
  ["refero-e5f5f8cf-demo", { name: "Editorial Cream f8cf", bg: "#FAF8F5", surface: "#FFFFFF", text: "#1C1917", muted: "#78716C", accent: "#D97706", border: "#E7E5E4", radius: "4px", font: "Newsreader", tag: "Editorial" }],
  ["refero-f24daf3a-demo", { name: "Cobalt Grid af3a", bg: "#0A0E1A", surface: "#12192E", text: "#F1F5F9", muted: "#94A3B8", accent: "#3B82F6", border: "#1E293B", radius: "8px", font: "IBM Plex", tag: "Cloud" }],
  ["refero-34baa524-demo", { name: "Rose Studio a524", bg: "#FFF9FA", surface: "#FFFFFF", text: "#1F1215", muted: "#885862", accent: "#E11D48", border: "#F5D0D8", radius: "14px", font: "Plus Jakarta", tag: "Brand" }],
  ["refero-81afaa5c-demo", { name: "Graphite Mono aa5c", bg: "#121212", surface: "#1C1C1C", text: "#F5F5F5", muted: "#A3A3A3", accent: "#E5E5E5", border: "#2E2E2E", radius: "4px", font: "JetBrains Mono", tag: "CLI" }],
  ["refero-90ce5883-demo", { name: "Teal Health 5883", bg: "#F4FBF9", surface: "#FFFFFF", text: "#0D2B27", muted: "#4E7A74", accent: "#0D9488", border: "#CCFBF1", radius: "10px", font: "DM Sans", tag: "Health" }],
  ["refero-b38702a0-demo", { name: "Indigo AI 02a0", bg: "#0D0B1A", surface: "#16122B", text: "#EEF2FF", muted: "#A5B4FC", accent: "#6366F1", border: "#2B244D", radius: "12px", font: "Geist", tag: "AI" }],
  ["refero-13d6fc89-demo", { name: "Swiss Red fc89", bg: "#FFFFFF", surface: "#F4F4F5", text: "#09090B", muted: "#52525B", accent: "#DC2626", border: "#E4E4E7", radius: "2px", font: "Helvetica", tag: "Swiss" }],
  ["refero-12255b63-demo", { name: "Amber Analytics 5b63", bg: "#14110B", surface: "#201B11", text: "#FEF3C7", muted: "#D6BC8B", accent: "#F59E0B", border: "#362C1A", radius: "8px", font: "Inter", tag: "Data" }],
  ["refero-2bf4c61f-demo", { name: "Cyan Infra c61f", bg: "#071318", surface: "#0E2028", text: "#ECFEFF", muted: "#67E8F9", accent: "#06B6D4", border: "#163542", radius: "8px", font: "IBM Plex", tag: "Infra" }],
  ["refero-b58d92f6-demo", { name: "Lavender SaaS 92f6", bg: "#FAF8FF", surface: "#FFFFFF", text: "#1E1B4B", muted: "#6D6897", accent: "#7C3AED", border: "#EDE9FE", radius: "12px", font: "Manrope", tag: "Product" }],
  ["refero-1f204e95-demo", { name: "Forest Ops 4e95", bg: "#0A140F", surface: "#122119", text: "#DCFCE7", muted: "#86EFAC", accent: "#22C55E", border: "#1D3628", radius: "8px", font: "Inter", tag: "Ops" }],
  ["refero-aecf9dda-demo", { name: "Porcelain UI 9dda", bg: "#F7F8FA", surface: "#FFFFFF", text: "#111827", muted: "#6B7280", accent: "#1D4ED8", border: "#E5E7EB", radius: "8px", font: "Geist", tag: "System" }],
  ["refero-40be36d7-demo", { name: "Copper Finance 36d7", bg: "#181310", surface: "#241D18", text: "#FFEDD5", muted: "#D6A88A", accent: "#EA580C", border: "#3B2E26", radius: "6px", font: "Satoshi", tag: "Banking" }],
  ["refero-5fd3b3b4-demo", { name: "Sky Mobility b3b4", bg: "#F0F9FF", surface: "#FFFFFF", text: "#0C4A6E", muted: "#5B85A1", accent: "#0284C7", border: "#BAE6FD", radius: "12px", font: "Plus Jakarta", tag: "Travel" }],
  ["refero-c0717d1a-demo", { name: "Carbon Security 7d1a", bg: "#0C0E12", surface: "#151921", text: "#F8FAFC", muted: "#94A3B8", accent: "#38BDF8", border: "#262D3B", radius: "6px", font: "Space Grotesk", tag: "SecOps" }],
  ["refero-031056ff-demo", { name: "Sand Commerce 56ff", bg: "#FBF9F5", surface: "#FFFFFF", text: "#292524", muted: "#78716C", accent: "#B45309", border: "#E7E2D8", radius: "8px", font: "Instrument", tag: "Shop" }],
  ["refero-8b6b547f-demo", { name: "Violet Studio 547f", bg: "#100B18", surface: "#1A1226", text: "#F5F3FF", muted: "#C4B5FD", accent: "#8B5CF6", border: "#2F2045", radius: "10px", font: "Inter", tag: "Design" }],
  ["refero-418b374a-demo", { name: "Minimalist Paper 374a", bg: "#FFFFFF", surface: "#F9FAFB", text: "#111827", muted: "#6B7280", accent: "#111827", border: "#E5E7EB", radius: "6px", font: "Inter", tag: "Core" }],
];

/* ── Shared High-Craft Interactive Widgets for shadcnspace & 21st ── */
function SpaceAccordion() {
  const [open, setOpen] = useState(0);
  const items = [
    ["Zero-runtime CSS tokens", "Copy-paste Tailwind v4 classes with full light and dark parity."],
    ["Accessible keyboard nav", "Built on Radix primitives with WAI-ARIA roles out of the box."],
  ];
  return (
    <div className="w-full max-w-[360px] rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 divide-y divide-zinc-200 dark:divide-zinc-800">
      {items.map(([q, a], i) => (
        <div key={q}>
          <button
            type="button"
            onClick={() => setOpen(open === i ? -1 : i)}
            className="w-full flex items-center justify-between px-3.5 py-2.5 text-xs font-medium text-zinc-900 dark:text-zinc-100"
          >
            {q}
            <ChevronDown className={`w-3.5 h-3.5 transition-transform ${open === i ? "rotate-180" : ""}`} />
          </button>
          {open === i && <p className="px-3.5 pb-3 text-[11px] text-zinc-500">{a}</p>}
        </div>
      ))}
    </div>
  );
}

function SpaceAlert() {
  const [variant, setVariant] = useState<"info" | "success" | "warn">("info");
  const styles = {
    info: "border-blue-200 bg-blue-50/70 text-blue-900 dark:border-blue-900/60 dark:bg-blue-950/40 dark:text-blue-200",
    success: "border-emerald-200 bg-emerald-50/70 text-emerald-900 dark:border-emerald-900/60 dark:bg-emerald-950/40 dark:text-emerald-200",
    warn: "border-amber-200 bg-amber-50/70 text-amber-900 dark:border-amber-900/60 dark:bg-amber-950/40 dark:text-amber-200",
  };
  return (
    <div className="w-full max-w-[360px] space-y-2">
      <div className={`rounded-xl border p-3 ${styles[variant]}`}>
        <div className="flex items-center gap-2 text-xs font-semibold">
          <Bell className="w-3.5 h-3.5" />
          Deployment {variant === "info" ? "Queued" : variant === "success" ? "Live on Edge" : "Rate Limit 85%"}
        </div>
        <p className="text-[11px] opacity-80 mt-1">Production cluster us-east-1 synced in 1.2s.</p>
      </div>
      <div className="flex gap-1.5">
        {(["info", "success", "warn"] as const).map((v) => (
          <button
            key={v}
            type="button"
            onClick={() => setVariant(v)}
            className={`text-[10px] px-2 py-0.5 rounded capitalize ${variant === v ? "bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900" : "bg-zinc-100 dark:bg-zinc-800 text-zinc-500"}`}
          >
            {v}
          </button>
        ))}
      </div>
    </div>
  );
}

function SpaceCommandBar() {
  const [q, setQ] = useState("");
  const cmds = ["Create Workspace", "Switch Theme", "Invite Teammate", "Export UI-SPEC.md"].filter((c) =>
    c.toLowerCase().includes(q.toLowerCase())
  );
  return (
    <div className="w-full max-w-[360px] rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 overflow-hidden shadow-sm">
      <div className="flex items-center gap-2 px-3 py-2 border-b border-zinc-200 dark:border-zinc-800">
        <Search className="w-3.5 h-3.5 text-zinc-400" />
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Type a command..."
          className="flex-1 bg-transparent text-xs outline-none text-zinc-900 dark:text-zinc-100"
        />
        <kbd className="text-[9px] px-1.5 py-0.5 rounded bg-zinc-100 dark:bg-zinc-800 text-zinc-500">⌘K</kbd>
      </div>
      <div className="p-1.5 space-y-0.5">
        {cmds.map((c) => (
          <div key={c} className="flex items-center justify-between px-2.5 py-1.5 rounded-lg hover:bg-zinc-100 dark:hover:bg-zinc-900 text-xs text-zinc-700 dark:text-zinc-300 cursor-pointer">
            <span className="flex items-center gap-2"><Command className="w-3 h-3 text-blue-500" />{c}</span>
            <ArrowRight className="w-3 h-3 opacity-40" />
          </div>
        ))}
      </div>
    </div>
  );
}

function SpaceDataTable() {
  const [filter, setFilter] = useState("All");
  const rows = [
    { name: "Acme Billing", status: "Active", mrr: "$4,200" },
    { name: "Linear Sync", status: "Active", mrr: "$2,890" },
    { name: "Nova Labs", status: "Trial", mrr: "$0" },
  ].filter((r) => filter === "All" || r.status === filter);
  return (
    <div className="w-full max-w-[380px] rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 overflow-hidden">
      <div className="flex items-center justify-between px-3 py-2 border-b border-zinc-200 dark:border-zinc-800">
        <span className="text-xs font-semibold text-zinc-900 dark:text-zinc-100">Accounts</span>
        <div className="flex gap-1">
          {["All", "Active", "Trial"].map((f) => (
            <button key={f} type="button" onClick={() => setFilter(f)} className={`text-[10px] px-2 py-0.5 rounded ${filter === f ? "bg-blue-600 text-white" : "text-zinc-500 hover:bg-zinc-100 dark:hover:bg-zinc-800"}`}>
              {f}
            </button>
          ))}
        </div>
      </div>
      <div className="divide-y divide-zinc-100 dark:divide-zinc-900 text-xs">
        {rows.map((r) => (
          <div key={r.name} className="flex items-center justify-between px-3 py-2">
            <span className="font-medium text-zinc-900 dark:text-zinc-100">{r.name}</span>
            <span className={`text-[10px] px-1.5 py-0.5 rounded-full ${r.status === "Active" ? "bg-emerald-500/10 text-emerald-600" : "bg-amber-500/10 text-amber-600"}`}>{r.status}</span>
            <span className="font-mono text-zinc-600 dark:text-zinc-400">{r.mrr}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function SpaceSidebarNav() {
  const [active, setActive] = useState("Overview");
  const navs = [
    { label: "Overview", icon: Home },
    { label: "Components", icon: Layers },
    { label: "Analytics", icon: BarChart3 },
    { label: "Team", icon: Users },
    { label: "Settings", icon: Settings },
  ];
  return (
    <div className="w-full max-w-[380px] rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 flex overflow-hidden h-[155px]">
      <div className="w-36 border-r border-zinc-200 dark:border-zinc-800 p-2 space-y-0.5 bg-zinc-50/70 dark:bg-zinc-900/40">
        {navs.map(({ label, icon: Icon }) => (
          <button
            key={label}
            type="button"
            onClick={() => setActive(label)}
            className={`w-full flex items-center gap-2 px-2 py-1.5 rounded-md text-[11px] font-medium transition-colors ${active === label ? "bg-blue-600 text-white" : "text-zinc-600 dark:text-zinc-400 hover:bg-zinc-200/60 dark:hover:bg-zinc-800"}`}
          >
            <Icon className="w-3.5 h-3.5" />
            {label}
          </button>
        ))}
      </div>
      <div className="flex-1 p-3 flex flex-col justify-between">
        <div>
          <p className="text-[10px] uppercase tracking-wider text-zinc-400">Active View</p>
          <p className="text-sm font-semibold text-zinc-900 dark:text-zinc-100 mt-0.5">{active}</p>
        </div>
        <div className="h-12 rounded-lg border border-dashed border-zinc-200 dark:border-zinc-800 flex items-center justify-center text-[10px] text-zinc-400">
          Workspace Canvas · {active}
        </div>
      </div>
    </div>
  );
}

function SpaceKanban() {
  const [col, setCol] = useState<"todo" | "doing" | "done">("doing");
  return (
    <div className="w-full max-w-[400px] grid grid-cols-3 gap-2">
      {(["todo", "doing", "done"] as const).map((c) => (
        <div key={c} onClick={() => setCol(c)} className={`rounded-lg border p-2 cursor-pointer transition-all ${col === c ? "border-blue-500 bg-blue-50/40 dark:bg-blue-950/20" : "border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950"}`}>
          <p className="text-[10px] font-semibold uppercase text-zinc-500 mb-1.5">{c}</p>
          <div className="rounded-md bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 p-2 text-[10px] font-medium text-zinc-800 dark:text-zinc-200 shadow-xs">
            {c === "todo" ? "Audit tokens" : c === "doing" ? "Ship v2.4 UI" : "Deploy Pages"}
          </div>
        </div>
      ))}
    </div>
  );
}

function SpacePricing() {
  const [yearly, setYearly] = useState(true);
  return (
    <div className="w-full max-w-[360px] rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-3.5 space-y-2.5">
      <div className="flex items-center justify-between">
        <span className="text-xs font-semibold text-zinc-900 dark:text-zinc-100">Pro Plan</span>
        <button type="button" onClick={() => setYearly((y) => !y)} className="text-[10px] px-2 py-0.5 rounded-full bg-blue-600/10 text-blue-600 dark:text-blue-400 font-medium">
          {yearly ? "Yearly (-20%)" : "Monthly"}
        </button>
      </div>
      <div className="flex items-baseline gap-1">
        <span className="text-2xl font-bold text-zinc-900 dark:text-zinc-100">${yearly ? 19 : 24}</span>
        <span className="text-xs text-zinc-500">/mo</span>
      </div>
      <div className="flex items-center gap-2 text-[11px] text-zinc-600 dark:text-zinc-400">
        <Check className="w-3.5 h-3.5 text-emerald-500" /> Unlimited blocks & MCP export
      </div>
    </div>
  );
}

function SpaceDock() {
  const [hovered, setHovered] = useState<number | null>(null);
  const icons = [Home, Search, Layers, Terminal, Settings];
  return (
    <div className="flex items-end gap-2 px-3 py-2 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white/90 dark:bg-zinc-950/90 shadow-md">
      {icons.map((Icon, i) => (
        <button
          key={i}
          type="button"
          onMouseEnter={() => setHovered(i)}
          onMouseLeave={() => setHovered(null)}
          className={`flex items-center justify-center rounded-xl bg-zinc-100 dark:bg-zinc-900 text-zinc-700 dark:text-zinc-200 transition-all duration-150 ${hovered === i ? "w-11 h-11 -translate-y-1.5 bg-blue-600 text-white" : "w-9 h-9"}`}
        >
          <Icon className="w-4 h-4" />
        </button>
      ))}
    </div>
  );
}

function SpaceTabs() {
  const [tab, setTab] = useState("Design");
  return (
    <div className="w-full max-w-[360px] rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-3 space-y-2.5">
      <div className="grid grid-cols-3 p-1 rounded-lg bg-zinc-100 dark:bg-zinc-900">
        {["Design", "Code", "Tokens"].map((t) => (
          <button key={t} type="button" onClick={() => setTab(t)} className={`py-1 rounded-md text-[11px] font-medium transition-all ${tab === t ? "bg-white dark:bg-zinc-800 text-zinc-900 dark:text-zinc-100 shadow-xs" : "text-zinc-500"}`}>
            {t}
          </button>
        ))}
      </div>
      <p className="text-xs text-zinc-600 dark:text-zinc-400 px-1">
        {tab === "Design" ? "Figma auto-layout & spacing scale synced." : tab === "Code" ? "Zero-dependency React 19 + Tailwind CSS." : "CSS variables for light & dark mode."}
      </p>
    </div>
  );
}

function SpaceHero({ brand }: { brand: string }) {
  return (
    <div className="w-full max-w-[400px] rounded-xl border border-zinc-200 dark:border-zinc-800 bg-gradient-to-b from-white to-zinc-50 dark:from-zinc-950 dark:to-zinc-900 p-4 text-center space-y-2">
      <span className="inline-flex items-center gap-1 text-[10px] px-2 py-0.5 rounded-full bg-blue-600/10 text-blue-600 dark:text-blue-400 font-medium">
        <Sparkles className="w-3 h-3" /> {brand} v2
      </span>
      <h4 className="text-sm font-bold tracking-tight text-zinc-900 dark:text-zinc-100">Ship interfaces at 10x speed</h4>
      <p className="text-[11px] text-zinc-500">Accessible primitives engineered for AI-native teams.</p>
      <div className="flex justify-center gap-2 pt-1">
        <span className="px-3 py-1 rounded-lg bg-blue-600 text-white text-[11px] font-medium">Get Started</span>
        <span className="px-3 py-1 rounded-lg border border-zinc-200 dark:border-zinc-700 text-zinc-700 dark:text-zinc-300 text-[11px] font-medium">Live Demo</span>
      </div>
    </div>
  );
}

function SpaceNavbar() {
  const [active, setActive] = useState("Components");
  return (
    <div className="w-full max-w-[420px] rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3.5 py-2.5 flex items-center justify-between">
      <span className="text-xs font-bold tracking-tight text-zinc-900 dark:text-zinc-100">21st.dev</span>
      <div className="flex items-center gap-1">
        {["Components", "Templates", "Pricing"].map((n) => (
          <button key={n} type="button" onClick={() => setActive(n)} className={`px-2 py-1 rounded-md text-[11px] font-medium ${active === n ? "bg-zinc-100 dark:bg-zinc-800 text-zinc-900 dark:text-zinc-100" : "text-zinc-500"}`}>
            {n}
          </button>
        ))}
      </div>
      <span className="px-2.5 py-1 rounded-md bg-blue-600 text-white text-[10px] font-medium">Sign in</span>
    </div>
  );
}

function SpaceDialog() {
  const [open, setOpen] = useState(true);
  return open ? (
    <div className="w-full max-w-[340px] rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-3.5 shadow-lg space-y-2.5">
      <div className="flex items-center justify-between">
        <span className="text-xs font-semibold text-zinc-900 dark:text-zinc-100">Publish Component</span>
        <button type="button" onClick={() => setOpen(false)} className="text-[10px] text-zinc-400 hover:text-zinc-600">✕</button>
      </div>
      <p className="text-[11px] text-zinc-500">Push registry bundle to public CDN?</p>
      <div className="flex justify-end gap-1.5">
        <button type="button" onClick={() => setOpen(false)} className="px-2.5 py-1 rounded-md border border-zinc-200 dark:border-zinc-700 text-[10px]">Cancel</button>
        <button type="button" onClick={() => setOpen(false)} className="px-2.5 py-1 rounded-md bg-blue-600 text-white text-[10px] font-medium">Publish</button>
      </div>
    </div>
  ) : (
    <button type="button" onClick={() => setOpen(true)} className="px-3.5 py-1.5 rounded-lg bg-blue-600 text-white text-xs font-medium">
      Open Dialog Modal
    </button>
  );
}

function SpacePagination() {
  const [page, setPage] = useState(2);
  return (
    <div className="flex items-center gap-1 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-1.5">
      <button type="button" onClick={() => setPage((p) => Math.max(1, p - 1))} className="px-2 py-1 text-[11px] text-zinc-500 hover:bg-zinc-100 dark:hover:bg-zinc-800 rounded">Prev</button>
      {[1, 2, 3, 4].map((p) => (
        <button key={p} type="button" onClick={() => setPage(p)} className={`w-7 h-7 rounded-md text-xs font-medium ${page === p ? "bg-blue-600 text-white" : "text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-800"}`}>
          {p}
        </button>
      ))}
      <button type="button" onClick={() => setPage((p) => Math.min(4, p + 1))} className="px-2 py-1 text-[11px] text-zinc-500 hover:bg-zinc-100 dark:hover:bg-zinc-800 rounded">Next</button>
    </div>
  );
}

function SpaceForm() {
  const [email, setEmail] = useState("alex@studio.dev");
  const [saved, setSaved] = useState(false);
  return (
    <div className="w-full max-w-[340px] rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-3 space-y-2">
      <label className="text-[10px] font-medium text-zinc-500">Work Email</label>
      <div className="flex gap-1.5">
        <input value={email} onChange={(e) => setEmail(e.target.value)} className="flex-1 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 px-2.5 py-1.5 text-xs outline-none focus:border-blue-500" />
        <button type="button" onClick={() => setSaved(true)} className="px-3 py-1.5 rounded-lg bg-blue-600 text-white text-xs font-medium">
          {saved ? "Saved" : "Join"}
        </button>
      </div>
    </div>
  );
}

function SpaceBento() {
  return (
    <div className="w-full max-w-[380px] grid grid-cols-3 gap-2">
      <div className="col-span-2 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-3">
        <p className="text-[10px] text-blue-600 font-semibold">EDGE RUNTIME</p>
        <p className="text-xs font-bold text-zinc-900 dark:text-zinc-100 mt-0.5">14ms Global P95</p>
      </div>
      <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-blue-600 text-white p-3 flex flex-col justify-between">
        <Shield className="w-4 h-4" />
        <p className="text-[10px] font-semibold">SOC2</p>
      </div>
      <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-2.5">
        <p className="text-xs font-bold text-zinc-900 dark:text-zinc-100">99.99%</p>
        <p className="text-[9px] text-zinc-500">SLA</p>
      </div>
      <div className="col-span-2 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-2.5 flex items-center justify-between">
        <span className="text-[11px] font-medium text-zinc-700 dark:text-zinc-300">Zero-config MCP</span>
        <Sparkles className="w-3.5 h-3.5 text-blue-500" />
      </div>
    </div>
  );
}

function SpaceInteractiveButton() {
  const [clicked, setClicked] = useState(false);
  return (
    <div className="flex items-center gap-2">
      <button
        type="button"
        onClick={() => setClicked((c) => !c)}
        className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold shadow-sm transition-all active:scale-95 flex items-center gap-1.5"
      >
        {clicked ? <Check className="w-3.5 h-3.5" /> : <Sparkles className="w-3.5 h-3.5" />}
        {clicked ? "Action Triggered" : "Primary Action"}
      </button>
      <button type="button" className="px-3.5 py-2 rounded-xl border border-zinc-200 dark:border-zinc-700 text-xs font-medium text-zinc-700 dark:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-800">
        Secondary
      </button>
    </div>
  );
}

function SpaceCarousel() {
  const [idx, setIdx] = useState(0);
  const slides = ["Adaptive Design Tokens", "Zero-Runtime Motion", "AI-Ready Copy Prompts"];
  return (
    <div className="w-full max-w-[360px] rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-3.5 space-y-2.5">
      <div className="h-20 rounded-lg bg-gradient-to-r from-blue-600 to-indigo-600 text-white flex items-center justify-center text-xs font-semibold">
        {slides[idx]}
      </div>
      <div className="flex items-center justify-between">
        <button type="button" onClick={() => setIdx((i) => (i + 2) % 3)} className="text-[10px] px-2 py-0.5 rounded border border-zinc-200 dark:border-zinc-700">Prev</button>
        <div className="flex gap-1">
          {slides.map((_, i) => (
            <span key={i} className={`w-1.5 h-1.5 rounded-full ${idx === i ? "bg-blue-600" : "bg-zinc-300 dark:bg-zinc-700"}`} />
          ))}
        </div>
        <button type="button" onClick={() => setIdx((i) => (i + 1) % 3)} className="text-[10px] px-2 py-0.5 rounded border border-zinc-200 dark:border-zinc-700">Next</button>
      </div>
    </div>
  );
}

function SpaceTimeline() {
  const events = [
    ["v2.4 Released", "2m ago", "bg-emerald-500"],
    ["MCP Index Synced", "1h ago", "bg-blue-500"],
    ["Tokens Audited", "Yesterday", "bg-zinc-400"],
  ];
  return (
    <div className="w-full max-w-[340px] rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-3 space-y-2">
      {events.map(([t, time, dot]) => (
        <div key={t} className="flex items-center gap-2.5 text-xs">
          <span className={`w-2 h-2 rounded-full ${dot}`} />
          <span className="font-medium text-zinc-900 dark:text-zinc-100 flex-1">{t}</span>
          <span className="text-[10px] text-zinc-400">{time}</span>
        </div>
      ))}
    </div>
  );
}

function SpaceProfileCard() {
  const [following, setFollowing] = useState(false);
  return (
    <div className="w-full max-w-[340px] rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-3 flex items-center justify-between">
      <div className="flex items-center gap-2.5">
        <div className="w-9 h-9 rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 text-white text-xs font-bold flex items-center justify-center">AK</div>
        <div>
          <p className="text-xs font-semibold text-zinc-900 dark:text-zinc-100">Alex Kim</p>
          <p className="text-[10px] text-zinc-500">Staff Design Engineer</p>
        </div>
      </div>
      <button type="button" onClick={() => setFollowing((f) => !f)} className={`px-2.5 py-1 rounded-lg text-[11px] font-medium ${following ? "bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-200" : "bg-blue-600 text-white"}`}>
        {following ? "Following" : "Follow"}
      </button>
    </div>
  );
}

function SpaceStatsGrid() {
  return (
    <div className="w-full max-w-[380px] grid grid-cols-3 gap-2">
      {[
        ["Users", "24.8K", "+14%"],
        ["MRR", "$68.4K", "+9.2%"],
        ["P95", "18ms", "-4ms"],
      ].map(([k, v, d]) => (
        <div key={k} className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-2.5">
          <p className="text-[10px] text-zinc-500">{k}</p>
          <p className="text-sm font-bold text-zinc-900 dark:text-zinc-100 mt-0.5">{v}</p>
          <p className="text-[10px] font-mono text-emerald-600">{d}</p>
        </div>
      ))}
    </div>
  );
}

function SpaceGlobe() {
  return (
    <div className="w-full max-w-[320px] rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-950 p-3.5 text-white flex items-center gap-3">
      <div className="w-16 h-16 rounded-full border border-blue-500/40 bg-[radial-gradient(circle_at_30%_30%,#3b82f6,transparent_70%)] flex items-center justify-center shrink-0">
        <Globe className="w-8 h-8 text-blue-300 animate-spin" style={{ animationDuration: "14s" }} />
      </div>
      <div>
        <p className="text-xs font-semibold">Global Edge Network</p>
        <p className="text-[10px] text-zinc-400 mt-0.5">38 PoPs · 12ms median RTT</p>
      </div>
    </div>
  );
}

function SpaceVideoPlayer() {
  const [playing, setPlaying] = useState(false);
  return (
    <div className="w-full max-w-[360px] rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-950 p-3 text-white space-y-2">
      <div className="h-24 rounded-lg bg-gradient-to-br from-blue-950 via-zinc-900 to-indigo-950 flex items-center justify-center">
        <button type="button" onClick={() => setPlaying((p) => !p)} className="w-10 h-10 rounded-full bg-white/15 hover:bg-white/25 flex items-center justify-center backdrop-blur">
          <Play className="w-4 h-4 fill-white" />
        </button>
      </div>
      <div className="flex items-center justify-between text-[10px] text-zinc-400">
        <span>{playing ? "Playing · 00:14" : "Product Walkthrough"}</span>
        <span>02:30 HD</span>
      </div>
    </div>
  );
}

function SpaceTooltip() {
  const [show, setShow] = useState(true);
  return (
    <div className="relative flex flex-col items-center gap-2">
      {show && (
        <div className="px-2.5 py-1 rounded-md bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-900 text-[10px] font-medium shadow">
          Press ⌘C to copy token
        </div>
      )}
      <button type="button" onMouseEnter={() => setShow(true)} onClick={() => setShow((s) => !s)} className="px-3 py-1.5 rounded-lg border border-zinc-200 dark:border-zinc-700 text-xs font-medium">
        Hover / Click Tooltip
      </button>
    </div>
  );
}

function SpaceDropdown() {
  const [open, setOpen] = useState(true);
  const [picked, setPicked] = useState("Production");
  return (
    <div className="w-full max-w-[260px] relative">
      <button type="button" onClick={() => setOpen((o) => !o)} className="w-full flex items-center justify-between px-3 py-1.5 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 text-xs font-medium">
        <span>Env: {picked}</span>
        <ChevronDown className="w-3.5 h-3.5" />
      </button>
      {open && (
        <div className="mt-1 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-1 shadow-md">
          {["Production", "Staging", "Preview"].map((e) => (
            <button key={e} type="button" onClick={() => { setPicked(e); setOpen(false); }} className="w-full text-left px-2.5 py-1 rounded text-xs hover:bg-zinc-100 dark:hover:bg-zinc-800 flex items-center justify-between">
              {e} {picked === e && <Check className="w-3 h-3 text-blue-600" />}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

const REFERO_MAP: Record<string, () => React.ReactNode> = {
  ...Object.fromEntries(Object.entries(REFERO_NAMED).map(([k, t]) => [k, () => <ReferoSpecimen t={t} />])),
  ...Object.fromEntries(REFERO_CURATED_SYSTEMS.map(([k, t]) => [k, () => <ReferoSpecimen t={t} />])),
};

export const WAVE7_PREVIEWS: Record<string, () => React.ReactNode> = {
  ...REFERO_MAP,

  // shadcnspace (20)
  "shadcnspace-accordion-demo": () => <SpaceAccordion />,
  "shadcnspace-alert-demo": () => <SpaceAlert />,
  "shadcnspace-animated-list-demo": () => <SpaceTimeline />,
  "shadcnspace-animated-text-demo": () => (
    <div className="text-center space-y-1">
      <p className="text-lg font-extrabold tracking-tight bg-gradient-to-r from-blue-600 via-indigo-500 to-cyan-500 bg-clip-text text-transparent">
        Kinetic Typography
      </p>
      <p className="text-[11px] text-zinc-500">Gradient shimmer · Spring entrance</p>
    </div>
  ),
  "shadcnspace-cards-demo": () => <SpaceBento />,
  "shadcnspace-charts-suite-demo": () => <SpaceStatsGrid />,
  "shadcnspace-command-bar-demo": () => <SpaceCommandBar />,
  "shadcnspace-data-table-demo": () => <SpaceDataTable />,
  "shadcnspace-dialog-modal-demo": () => <SpaceDialog />,
  "shadcnspace-dock-menu-demo": () => <SpaceDock />,
  "shadcnspace-forms-builder-demo": () => <SpaceForm />,
  "shadcnspace-hero-header-demo": () => <SpaceHero brand="ShadcnSpace" />,
  "shadcnspace-kanban-flow-demo": () => <SpaceKanban />,
  "shadcnspace-pricing-table-demo": () => <SpacePricing />,
  "shadcnspace-sidebar-nav-demo": () => <SpaceSidebarNav />,
  "shadcnspace-stats-grid-demo": () => <SpaceStatsGrid />,
  "shadcnspace-tabs-switcher-demo": () => <SpaceTabs />,
  "shadcnspace-timeline-feed-demo": () => <SpaceTimeline />,
  "shadcnspace-user-profile-demo": () => <SpaceProfileCard />,
  "shadcnspace-widgets-dashboard-demo": () => <SpaceBento />,

  // 21st.dev (27)
  "21st-announcement-demo": () => (
    <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-blue-200 dark:border-blue-900 bg-blue-50/70 dark:bg-blue-950/40 text-xs text-blue-700 dark:text-blue-300">
      <span className="px-1.5 py-0.5 rounded-full bg-blue-600 text-white text-[9px] font-semibold">NEW</span>
      21st.dev Registry MCP v2 is live
      <ArrowRight className="w-3 h-3" />
    </div>
  ),
  "21st-background-demo": () => (
    <div className="w-full max-w-[360px] h-28 rounded-xl border border-zinc-800 bg-zinc-950 relative overflow-hidden flex items-center justify-center">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_25%_25%,rgba(37,99,235,0.45),transparent_55%),radial-gradient(circle_at_80%_75%,rgba(16,185,129,0.3),transparent_50%)]" />
      <span className="relative text-xs font-semibold text-white">Aurora Mesh Shader</span>
    </div>
  ),
  "21st-border-demo": () => (
    <div className="p-[1.5px] rounded-xl bg-gradient-to-r from-blue-500 via-indigo-500 to-emerald-500">
      <div className="rounded-[11px] bg-white dark:bg-zinc-950 px-5 py-3 text-xs font-semibold text-zinc-900 dark:text-zinc-100 flex items-center gap-2">
        <Sparkles className="w-3.5 h-3.5 text-blue-500" /> Animated Beam Border
      </div>
    </div>
  ),
  "21st-button-demo": () => <SpaceInteractiveButton />,
  "21st-card-demo": () => <SpaceProfileCard />,
  "21st-carousel-demo": () => <SpaceCarousel />,
  "21st-chart-demo": () => <SpaceStatsGrid />,
  "21st-dropdown-demo": () => <SpaceDropdown />,
  "21st-form-demo": () => <SpaceForm />,
  "21st-globe-demo": () => <SpaceGlobe />,
  "21st-hero-demo": () => <SpaceHero brand="21st.dev" />,
  "21st-input-demo": () => (
    <div className="w-full max-w-[320px] flex items-center gap-2 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2">
      <Search className="w-3.5 h-3.5 text-zinc-400" />
      <input defaultValue="Search 3,000+ components..." className="flex-1 bg-transparent text-xs outline-none text-zinc-900 dark:text-zinc-100" />
      <kbd className="text-[9px] px-1.5 py-0.5 rounded bg-zinc-100 dark:bg-zinc-800 text-zinc-500">/</kbd>
    </div>
  ),
  "21st-loader-demo": () => (
    <div className="flex items-center gap-3">
      <div className="w-5 h-5 rounded-full border-2 border-blue-600 border-t-transparent animate-spin" />
      <span className="text-xs font-medium text-zinc-600 dark:text-zinc-300">Compiling registry...</span>
    </div>
  ),
  "21st-marquee-demo": () => (
    <div className="w-full max-w-[380px] flex items-center gap-2 overflow-hidden">
      {["Vercel", "Linear", "Stripe", "Raycast", "Figma"].map((b) => (
        <span key={b} className="px-3 py-1.5 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 text-[11px] font-semibold text-zinc-700 dark:text-zinc-300 shrink-0">
          {b}
        </span>
      ))}
    </div>
  ),
  "21st-navbar-demo": () => <SpaceNavbar />,
  "21st-pagination-demo": () => <SpacePagination />,
  "21st-pricing-demo": () => <SpacePricing />,
  "21st-sidebar-demo": () => <SpaceSidebarNav />,
  "21st-skeleton-demo": () => (
    <div className="w-full max-w-[320px] rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-3 flex items-center gap-3">
      <div className="w-10 h-10 rounded-full bg-zinc-200 dark:bg-zinc-800 animate-pulse" />
      <div className="flex-1 space-y-2">
        <div className="h-2.5 w-3/4 rounded bg-zinc-200 dark:bg-zinc-800 animate-pulse" />
        <div className="h-2 w-1/2 rounded bg-zinc-100 dark:bg-zinc-900 animate-pulse" />
      </div>
    </div>
  ),
  "21st-table-demo": () => <SpaceDataTable />,
  "21st-text-demo": () => (
    <p className="text-lg font-extrabold tracking-tight bg-gradient-to-r from-zinc-900 via-blue-600 to-zinc-900 dark:from-white dark:via-blue-400 dark:to-white bg-clip-text text-transparent">
      Typewriter & Text Reveal
    </p>
  ),
  "21st-timeline-demo": () => <SpaceTimeline />,
  "21st-tooltip-demo": () => <SpaceTooltip />,
  "21st-video-demo": () => <SpaceVideoPlayer />,
  "21st-bento-grid-demo": () => <SpaceBento />,
  "21st-magnetic-cursor-demo": () => (
    <div className="flex items-center gap-2">
      <button type="button" className="px-4 py-2 rounded-full bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 text-xs font-semibold hover:scale-105 transition-transform">
        Magnetic CTA
      </button>
      <Sliders className="w-4 h-4 text-blue-500" />
    </div>
  ),
  "21st-noise-effect-demo": () => (
    <div className="w-full max-w-[340px] h-24 rounded-xl border border-zinc-800 bg-gradient-to-br from-zinc-900 via-slate-900 to-blue-950 p-3 flex items-end justify-between text-white">
      <span className="text-xs font-semibold">Film Grain Surface</span>
      <CreditCard className="w-4 h-4 opacity-70" />
    </div>
  ),
};
