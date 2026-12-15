"use client";

import React, { useState } from "react";
import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Tooltip,
} from "recharts";
import {
  Search,
  ChevronDown,
  ChevronRight,
  Check,
  Sparkles,
  Home,
  Layers,
  Settings,
  Users,
  BarChart3,
  Bell,
  Send,
  Terminal,
  Upload,
  Calendar,
  Clock,
  Star,
  Shield,
  Lock,
  Play,
  Copy,
  Command,
  Globe,
  Mic,
  Bot,
  CreditCard,
  AlertTriangle,
  Sliders,
  Plus,
  X,
  ArrowRight,
  Folder,
  FileCode,
  Heart,
  Share2,
} from "lucide-react";

const CHART_SERIES = [
  { x: "Jan", a: 38, b: 22 },
  { x: "Feb", a: 54, b: 31 },
  { x: "Mar", a: 49, b: 28 },
  { x: "Apr", a: 72, b: 40 },
  { x: "May", a: 66, b: 46 },
  { x: "Jun", a: 88, b: 54 },
];

const PIE_SERIES = [
  { name: "Web", value: 46, color: "#2563EB" },
  { name: "API", value: 32, color: "#10B981" },
  { name: "Edge", value: 22, color: "#8B5CF6" },
];

function humanizeKey(componentKey: string): { site: string; label: string; slug: string } {
  const clean = componentKey.replace(/-demo$/i, "");
  const parts = clean.split(/[-_]+/).filter(Boolean);
  const site = parts[0] || "ui";
  const rest = parts.length > 1 ? parts.slice(1) : parts;
  const label = rest
    .map((w) => (w.length <= 2 ? w.toUpperCase() : w[0].toUpperCase() + w.slice(1)))
    .join(" ");
  return { site, label: label || componentKey, slug: clean.toLowerCase() };
}

function accentForSite(site: string): string {
  const map: Record<string, string> = {
    aceternity: "#6366F1",
    heroui: "#006FEE",
    mynaui: "#2563EB",
    reui: "#10B981",
    shadcnblocks: "#0F172A",
    shadcnstudio: "#2563EB",
    animate: "#8B5CF6",
    beui: "#0EA5E9",
    boardui: "#2563EB",
    kobra: "#EA580C",
    motionbrew: "#D97706",
    veloraui: "#7C3AED",
    orbui: "#06B6D4",
    paceui: "#2563EB",
    affectui: "#E11D48",
    originkit: "#1D4ED8",
  };
  return map[site] || "#2563EB";
}

/* ── Pattern 1: Navbar / Header / Navigation Menu ── */
function SemNavbar({ label, accent }: { label: string; accent: string }) {
  const [active, setActive] = useState("Product");
  return (
    <div className="w-full max-w-[440px] rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3.5 py-2.5 flex items-center justify-between shadow-xs">
      <div className="flex items-center gap-2">
        <span className="w-5 h-5 rounded-md flex items-center justify-center text-[10px] font-bold text-white" style={{ backgroundColor: accent }}>
          {label[0]}
        </span>
        <span className="text-xs font-bold text-zinc-900 dark:text-zinc-100 truncate max-w-[100px]">{label}</span>
      </div>
      <div className="flex items-center gap-1">
        {["Product", "Docs", "Pricing"].map((item) => (
          <button
            key={item}
            type="button"
            onClick={() => setActive(item)}
            className={`px-2 py-1 rounded-md text-[11px] font-medium transition-colors ${active === item ? "bg-zinc-100 dark:bg-zinc-800 text-zinc-900 dark:text-zinc-100" : "text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-200"}`}
          >
            {item}
          </button>
        ))}
      </div>
      <button type="button" style={{ backgroundColor: accent }} className="px-2.5 py-1 rounded-md text-[10px] font-semibold text-white">
        Start
      </button>
    </div>
  );
}

/* ── Pattern 2: Sidebar / App Shell ── */
function SemSidebar({ label, accent }: { label: string; accent: string }) {
  const [active, setActive] = useState("Overview");
  const nav = [
    { name: "Overview", icon: Home },
    { name: "Projects", icon: Layers },
    { name: "Analytics", icon: BarChart3 },
    { name: "Team", icon: Users },
    { name: "Settings", icon: Settings },
  ];
  return (
    <div className="w-full max-w-[420px] h-[156px] rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 flex overflow-hidden">
      <div className="w-36 border-r border-zinc-200 dark:border-zinc-800 bg-zinc-50/70 dark:bg-zinc-900/40 p-2 space-y-0.5">
        {nav.map(({ name, icon: Icon }) => (
          <button
            key={name}
            type="button"
            onClick={() => setActive(name)}
            style={active === name ? { backgroundColor: accent, color: "#fff" } : undefined}
            className={`w-full flex items-center gap-2 px-2 py-1.5 rounded-md text-[11px] font-medium transition-colors ${active === name ? "" : "text-zinc-600 dark:text-zinc-400 hover:bg-zinc-200/60 dark:hover:bg-zinc-800"}`}
          >
            <Icon className="w-3.5 h-3.5" />
            {name}
          </button>
        ))}
      </div>
      <div className="flex-1 p-3 flex flex-col justify-between">
        <div>
          <p className="text-[10px] text-zinc-400 uppercase tracking-wider truncate">{label}</p>
          <p className="text-sm font-semibold text-zinc-900 dark:text-zinc-100 mt-0.5">{active}</p>
        </div>
        <div className="grid grid-cols-2 gap-2">
          <div className="rounded-lg bg-zinc-50 dark:bg-zinc-900 border border-zinc-200/70 dark:border-zinc-800 p-2 text-[10px] text-zinc-500">Active: 12</div>
          <div className="rounded-lg bg-zinc-50 dark:bg-zinc-900 border border-zinc-200/70 dark:border-zinc-800 p-2 text-[10px] text-zinc-500">Health: 99%</div>
        </div>
      </div>
    </div>
  );
}

/* ── Pattern 3: Floating Dock ── */
function SemDock({ accent }: { accent: string }) {
  const [idx, setIdx] = useState(2);
  const items = [
    { name: "Home", icon: Home },
    { name: "Search", icon: Search },
    { name: "Layers", icon: Layers },
    { name: "Terminal", icon: Terminal },
    { name: "Settings", icon: Settings },
  ];
  return (
    <div className="flex items-end gap-2 px-3 py-2 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white/95 dark:bg-zinc-950/95 shadow-md">
      {items.map(({ name, icon: Icon }, i) => (
        <button
          key={name}
          type="button"
          onClick={() => setIdx(i)}
          onMouseEnter={() => setIdx(i)}
          style={idx === i ? { backgroundColor: accent, color: "#fff" } : undefined}
          className={`flex items-center justify-center rounded-xl transition-all duration-150 ${idx === i ? "w-11 h-11 -translate-y-1.5 shadow-sm" : "w-9 h-9 bg-zinc-100 dark:bg-zinc-900 text-zinc-600 dark:text-zinc-300"}`}
          aria-label={name}
        >
          <Icon className="w-4 h-4" />
        </button>
      ))}
    </div>
  );
}

/* ── Pattern 4: Tabs / Segmented Control ── */
function SemTabs({ label, accent }: { label: string; accent: string }) {
  const [tab, setTab] = useState("Overview");
  const tabs = ["Overview", "Analytics", "Settings"];
  return (
    <div className="w-full max-w-[360px] rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-3 space-y-2.5">
      <div className="grid grid-cols-3 p-1 rounded-lg bg-zinc-100 dark:bg-zinc-900">
        {tabs.map((t) => (
          <button
            key={t}
            type="button"
            onClick={() => setTab(t)}
            style={tab === t ? { color: accent } : undefined}
            className={`py-1 rounded-md text-[11px] font-semibold transition-all ${tab === t ? "bg-white dark:bg-zinc-800 shadow-xs" : "text-zinc-500"}`}
          >
            {t}
          </button>
        ))}
      </div>
      <div className="px-1 flex items-center justify-between text-xs">
        <span className="font-medium text-zinc-800 dark:text-zinc-200">{tab} Panel</span>
        <span className="text-[10px] text-zinc-400 truncate max-w-[140px]">{label}</span>
      </div>
    </div>
  );
}

/* ── Pattern 5: Command Palette / Search ── */
function SemCommand({ label }: { label: string }) {
  const [q, setQ] = useState("");
  const cmds = ["Jump to Component", "Copy AI Prompt", "Toggle Dark Mode", "Open Documentation"].filter((c) =>
    c.toLowerCase().includes(q.toLowerCase())
  );
  return (
    <div className="w-full max-w-[360px] rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 overflow-hidden shadow-sm">
      <div className="flex items-center gap-2 px-3 py-2 border-b border-zinc-200 dark:border-zinc-800">
        <Search className="w-3.5 h-3.5 text-zinc-400" />
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder={`Search ${label}...`}
          className="flex-1 bg-transparent text-xs outline-none text-zinc-900 dark:text-zinc-100"
        />
        <kbd className="text-[9px] px-1.5 py-0.5 rounded bg-zinc-100 dark:bg-zinc-800 text-zinc-500">⌘K</kbd>
      </div>
      <div className="p-1.5 space-y-0.5">
        {cmds.slice(0, 3).map((c) => (
          <div key={c} className="flex items-center justify-between px-2.5 py-1.5 rounded-md hover:bg-zinc-100 dark:hover:bg-zinc-900 text-xs text-zinc-700 dark:text-zinc-300 cursor-pointer">
            <span className="flex items-center gap-2"><Command className="w-3 h-3 text-blue-500" />{c}</span>
            <ArrowRight className="w-3 h-3 opacity-40" />
          </div>
        ))}
      </div>
    </div>
  );
}

/* ── Pattern 5b: Interactive Dropdown / Action / Slash / Radial Menu ── */
function SemMenu({ label, accent }: { label: string; accent: string }) {
  const [open, setOpen] = useState(true);
  const [picked, setPicked] = useState("New Document");
  const actions = [
    { name: "New Document", kbd: "⌘N" },
    { name: "Duplicate Block", kbd: "⌘D" },
    { name: "Share Workspace", kbd: "⌘S" },
    { name: "Archive", kbd: "⌫" },
  ];
  return (
    <div className="w-full max-w-[300px] space-y-1.5">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className="w-full flex items-center justify-between px-3 py-1.5 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 text-xs font-medium text-zinc-900 dark:text-zinc-100"
      >
        <span className="truncate">{label}</span>
        <ChevronDown className={`w-3.5 h-3.5 transition-transform ${open ? "rotate-180" : ""}`} />
      </button>
      {open && (
        <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-1 shadow-md space-y-0.5">
          {actions.map((a) => (
            <button
              key={a.name}
              type="button"
              onClick={() => setPicked(a.name)}
              className={`w-full flex items-center justify-between px-2.5 py-1.5 rounded-lg text-xs transition-colors ${
                picked === a.name
                  ? "bg-zinc-100 dark:bg-zinc-900 font-semibold text-zinc-900 dark:text-zinc-100"
                  : "text-zinc-600 dark:text-zinc-400 hover:bg-zinc-50 dark:hover:bg-zinc-900/60"
              }`}
            >
              <span className="flex items-center gap-1.5">
                {picked === a.name && <Check className="w-3 h-3" style={{ color: accent }} />}
                {a.name}
              </span>
              <kbd className="text-[9px] font-mono text-zinc-400">{a.kbd}</kbd>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

/* ── Pattern 6: Breadcrumb / Pagination / Stepper ── */
function SemBreadcrumb() {
  const [cur, setCur] = useState("Components");
  const crumbs = ["Workspace", "Registry", "Components"];
  return (
    <nav className="flex items-center gap-1.5 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3.5 py-2 text-xs">
      {crumbs.map((c, i) => (
        <React.Fragment key={c}>
          {i > 0 && <ChevronRight className="w-3.5 h-3.5 text-zinc-400" />}
          <button type="button" onClick={() => setCur(c)} className={cur === c ? "font-semibold text-zinc-900 dark:text-zinc-100" : "text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-200"}>
            {c}
          </button>
        </React.Fragment>
      ))}
    </nav>
  );
}

function SemPagination({ accent }: { accent: string }) {
  const [p, setP] = useState(2);
  return (
    <div className="flex items-center gap-1 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-1.5">
      <button type="button" onClick={() => setP((x) => Math.max(1, x - 1))} className="px-2 py-1 text-[11px] text-zinc-500 hover:bg-zinc-100 dark:hover:bg-zinc-800 rounded">Prev</button>
      {[1, 2, 3, 4].map((n) => (
        <button
          key={n}
          type="button"
          onClick={() => setP(n)}
          style={p === n ? { backgroundColor: accent, color: "#fff" } : undefined}
          className={`w-7 h-7 rounded-md text-xs font-medium ${p === n ? "" : "text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-800"}`}
        >
          {n}
        </button>
      ))}
      <button type="button" onClick={() => setP((x) => Math.min(4, x + 1))} className="px-2 py-1 text-[11px] text-zinc-500 hover:bg-zinc-100 dark:hover:bg-zinc-800 rounded">Next</button>
    </div>
  );
}

function SemStepper({ accent }: { accent: string }) {
  const [step, setStep] = useState(2);
  const items = ["Setup", "Configure", "Launch"];
  return (
    <div className="w-full max-w-[360px] flex items-center justify-between rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3.5 py-2.5">
      {items.map((s, idx) => {
        const n = idx + 1;
        const done = n <= step;
        return (
          <button key={s} type="button" onClick={() => setStep(n)} className="flex items-center gap-1.5">
            <span style={done ? { backgroundColor: accent, color: "#fff" } : undefined} className={`w-6 h-6 rounded-full text-[11px] font-bold flex items-center justify-center ${done ? "" : "bg-zinc-100 dark:bg-zinc-800 text-zinc-500"}`}>
              {n < step ? <Check className="w-3.5 h-3.5" /> : n}
            </span>
            <span className={`text-[11px] font-medium ${done ? "text-zinc-900 dark:text-zinc-100" : "text-zinc-400"}`}>{s}</span>
          </button>
        );
      })}
    </div>
  );
}

/* ── Pattern 7: Charts (Area / Bar / Line / Pie / Spark) ── */
function SemChart({ slug, label, accent }: { slug: string; label: string; accent: string }) {
  const isBar = /bar|column|histogram|waterfall/.test(slug);
  const isPie = /pie|donut|ring|radial/.test(slug);
  const isLine = /line|spark|stock|candle/.test(slug);
  return (
    <div className="w-full max-w-[380px] rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-3">
      <div className="flex items-center justify-between mb-1.5">
        <span className="text-xs font-semibold text-zinc-900 dark:text-zinc-100 truncate">{label}</span>
        <span className="text-[10px] font-mono text-emerald-600">+18.4%</span>
      </div>
      <div className="h-[120px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          {isPie ? (
            <PieChart>
              <Pie data={PIE_SERIES} dataKey="value" innerRadius={28} outerRadius={48} paddingAngle={3}>
                {PIE_SERIES.map((e) => (
                  <Cell key={e.name} fill={e.color} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          ) : isBar ? (
            <BarChart data={CHART_SERIES}>
              <Tooltip />
              <Bar dataKey="a" fill={accent} radius={[4, 4, 0, 0]} />
            </BarChart>
          ) : isLine ? (
            <LineChart data={CHART_SERIES}>
              <Tooltip />
              <Line type="monotone" dataKey="a" stroke={accent} strokeWidth={2.2} dot={{ r: 3 }} />
            </LineChart>
          ) : (
            <AreaChart data={CHART_SERIES}>
              <Tooltip />
              <Area type="monotone" dataKey="a" stroke={accent} fill={accent} fillOpacity={0.2} strokeWidth={2} />
            </AreaChart>
          )}
        </ResponsiveContainer>
      </div>
    </div>
  );
}

/* ── Pattern 8: AI Prompt / Chat / Streaming / Thinking / Voice ── */
function SemAI({ slug, label, accent }: { slug: string; label: string; accent: string }) {
  const [prompt, setPrompt] = useState("Generate a pricing table with dark mode");
  const [sent, setSent] = useState(false);
  const isVoice = /voice|audio|orb|mic|wave|speech/.test(slug);
  if (isVoice) {
    return (
      <div className="w-full max-w-[340px] rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-950 text-white p-3.5 flex items-center gap-3">
        <button
          type="button"
          onClick={() => setSent((s) => !s)}
          style={{ backgroundColor: accent }}
          className={`w-11 h-11 rounded-full flex items-center justify-center shrink-0 ${sent ? "animate-pulse" : ""}`}
        >
          <Mic className="w-5 h-5" />
        </button>
        <div className="flex-1">
          <p className="text-xs font-semibold truncate">{label}</p>
          <p className="text-[10px] text-zinc-400">{sent ? "Listening · 48kHz PCM..." : "Click orb to start voice session"}</p>
        </div>
      </div>
    );
  }
  return (
    <div className="w-full max-w-[380px] rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-3 space-y-2.5">
      <div className="flex items-center gap-2 text-[11px] text-zinc-500">
        <Bot className="w-3.5 h-3.5" style={{ color: accent }} />
        <span className="font-semibold text-zinc-900 dark:text-zinc-100 truncate">{label}</span>
        {sent && <span className="ml-auto text-[10px] text-emerald-600 font-medium">Streaming...</span>}
      </div>
      <div className="flex items-center gap-1.5 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 px-2.5 py-1.5">
        <input value={prompt} onChange={(e) => setPrompt(e.target.value)} className="flex-1 bg-transparent text-xs outline-none text-zinc-900 dark:text-zinc-100" />
        <button type="button" onClick={() => setSent((s) => !s)} style={{ backgroundColor: accent }} className="p-1.5 rounded-md text-white">
          <Send className="w-3 h-3" />
        </button>
      </div>
    </div>
  );
}

/* ── Pattern 9: Button / CTA / Magnetic / Shimmer ── */
function SemButton({ label, accent }: { label: string; accent: string }) {
  const [clicked, setClicked] = useState(false);
  return (
    <div className="flex flex-wrap items-center justify-center gap-2">
      <button
        type="button"
        onClick={() => setClicked((c) => !c)}
        style={{ backgroundColor: accent }}
        className="px-4 py-2 rounded-xl text-white text-xs font-semibold shadow-sm hover:opacity-95 active:scale-95 transition-all flex items-center gap-1.5"
      >
        {clicked ? <Check className="w-3.5 h-3.5" /> : <Sparkles className="w-3.5 h-3.5" />}
        {clicked ? "Confirmed" : label}
      </button>
      <button type="button" className="px-3.5 py-2 rounded-xl border border-zinc-200 dark:border-zinc-700 text-xs font-medium text-zinc-700 dark:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-800">
        Ghost
      </button>
    </div>
  );
}

/* ── Pattern 10: Switch / Toggle / Checkbox / Radio / Slider ── */
function SemSwitch({ label, accent }: { label: string; accent: string }) {
  const [on, setOn] = useState(true);
  return (
    <button
      type="button"
      onClick={() => setOn((o) => !o)}
      className="flex items-center gap-3 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3.5 py-2.5"
    >
      <span className="text-xs font-medium text-zinc-800 dark:text-zinc-200 truncate max-w-[180px]">{label}</span>
      <span style={{ backgroundColor: on ? accent : "#d4d4d8" }} className="w-9 h-5 rounded-full p-0.5 transition-colors flex items-center">
        <span className={`w-4 h-4 rounded-full bg-white shadow transition-transform ${on ? "translate-x-4" : "translate-x-0"}`} />
      </span>
    </button>
  );
}

function SemSlider({ label, accent }: { label: string; accent: string }) {
  const [v, setV] = useState(68);
  return (
    <div className="w-full max-w-[320px] rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-3 space-y-1.5">
      <div className="flex justify-between text-xs">
        <span className="font-medium text-zinc-700 dark:text-zinc-300 truncate">{label}</span>
        <span className="font-mono font-semibold" style={{ color: accent }}>{v}%</span>
      </div>
      <input type="range" min={0} max={100} value={v} onChange={(e) => setV(Number(e.target.value))} className="w-full accent-blue-600" />
    </div>
  );
}

/* ── Pattern 11: Input / Form / OTP / Select / Upload / Date / Auth ── */
function SemForm({ slug, label, accent }: { slug: string; label: string; accent: string }) {
  const [val, setVal] = useState("alex@studio.dev");
  const [ok, setOk] = useState(false);
  if (/otp|pin|code-input/.test(slug)) {
    return (
      <div className="flex gap-1.5">
        {["4", "2", "8", "1", "9", "0"].map((d, i) => (
          <input key={i} defaultValue={d} maxLength={1} className="w-8 h-9 text-center font-mono text-sm font-bold rounded-lg border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-950" />
        ))}
      </div>
    );
  }
  if (/upload|dropzone|file/.test(slug)) {
    return (
      <div className="w-full max-w-[340px] rounded-xl border border-dashed border-zinc-300 dark:border-zinc-700 bg-zinc-50/70 dark:bg-zinc-900/40 p-4 text-center space-y-1">
        <Upload className="w-5 h-5 mx-auto text-blue-600" />
        <p className="text-xs font-semibold text-zinc-800 dark:text-zinc-200">Drop files to upload</p>
        <p className="text-[10px] text-zinc-500">PNG, SVG, JSON up to 10MB</p>
      </div>
    );
  }
  if (/date|calendar|picker|time/.test(slug)) {
    return (
      <div className="w-full max-w-[300px] rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-3 space-y-2">
        <div className="flex items-center justify-between text-xs font-semibold">
          <span className="flex items-center gap-1.5"><Calendar className="w-3.5 h-3.5 text-blue-600" /> December 2026</span>
          <span className="text-[10px] text-zinc-400">Today</span>
        </div>
        <div className="grid grid-cols-7 gap-1 text-center text-[10px]">
          {[12, 13, 14, 15, 16, 17, 18].map((d) => (
            <span key={d} style={d === 15 ? { backgroundColor: accent, color: "#fff" } : undefined} className={`py-1 rounded ${d === 15 ? "font-bold" : "text-zinc-600 dark:text-zinc-400"}`}>
              {d}
            </span>
          ))}
        </div>
      </div>
    );
  }
  if (/login|auth|sign|register|password/.test(slug)) {
    return (
      <div className="w-full max-w-[320px] rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-3.5 space-y-2">
        <div className="flex items-center gap-1.5 text-xs font-semibold"><Lock className="w-3.5 h-3.5 text-blue-600" /> Sign in to Workspace</div>
        <input value={val} onChange={(e) => setVal(e.target.value)} className="w-full rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 px-2.5 py-1.5 text-xs outline-none" />
        <button type="button" onClick={() => setOk(true)} style={{ backgroundColor: accent }} className="w-full py-1.5 rounded-lg text-white text-xs font-semibold">
          {ok ? "Signed In ✓" : "Continue with Email"}
        </button>
      </div>
    );
  }
  return (
    <div className="w-full max-w-[340px] rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-3 space-y-1.5">
      <label className="text-[10px] font-medium text-zinc-500 truncate block">{label}</label>
      <div className="flex gap-1.5">
        <input value={val} onChange={(e) => setVal(e.target.value)} className="flex-1 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 px-2.5 py-1.5 text-xs outline-none focus:border-blue-500" />
        <button type="button" onClick={() => setOk((s) => !s)} style={{ backgroundColor: accent }} className="px-3 py-1.5 rounded-lg text-white text-xs font-medium">
          {ok ? "Saved" : "Apply"}
        </button>
      </div>
    </div>
  );
}

/* ── Pattern 12: Dialog / Modal / Drawer / Sheet / Popover / Tooltip ── */
function SemOverlay({ slug, label, accent }: { slug: string; label: string; accent: string }) {
  const [open, setOpen] = useState(true);
  if (/tooltip/.test(slug)) {
    return (
      <div className="flex flex-col items-center gap-1.5">
        <span className="px-2.5 py-1 rounded-md bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-900 text-[10px] font-medium">{label}</span>
        <span className="px-3 py-1.5 rounded-lg border border-zinc-200 dark:border-zinc-700 text-xs">Hover Target</span>
      </div>
    );
  }
  return open ? (
    <div className="w-full max-w-[340px] rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-3.5 shadow-lg space-y-2">
      <div className="flex items-center justify-between">
        <span className="text-xs font-semibold text-zinc-900 dark:text-zinc-100 truncate">{label}</span>
        <button type="button" onClick={() => setOpen(false)} className="text-zinc-400 hover:text-zinc-600"><X className="w-3.5 h-3.5" /></button>
      </div>
      <p className="text-[11px] text-zinc-500">Accessible focus-trapped overlay with keyboard ESC dismiss.</p>
      <div className="flex justify-end gap-1.5">
        <button type="button" onClick={() => setOpen(false)} className="px-2.5 py-1 rounded-md border border-zinc-200 dark:border-zinc-700 text-[10px]">Cancel</button>
        <button type="button" onClick={() => setOpen(false)} style={{ backgroundColor: accent }} className="px-2.5 py-1 rounded-md text-white text-[10px] font-medium">Confirm</button>
      </div>
    </div>
  ) : (
    <button type="button" onClick={() => setOpen(true)} style={{ backgroundColor: accent }} className="px-3.5 py-1.5 rounded-lg text-white text-xs font-medium">
      Open {label}
    </button>
  );
}

/* ── Pattern 13: Alert / Toast / Notification / Banner / Skeleton / Loader ── */
function SemFeedback({ slug, label, accent }: { slug: string; label: string; accent: string }) {
  if (/skeleton|shimmer/.test(slug)) {
    return (
      <div className="w-full max-w-[320px] rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-3 flex items-center gap-3">
        <div className="w-10 h-10 rounded-full bg-zinc-200 dark:bg-zinc-800 animate-pulse" />
        <div className="flex-1 space-y-2">
          <div className="h-2.5 w-3/4 rounded bg-zinc-200 dark:bg-zinc-800 animate-pulse" />
          <div className="h-2 w-1/2 rounded bg-zinc-100 dark:bg-zinc-900 animate-pulse" />
        </div>
      </div>
    );
  }
  if (/loader|spinner|progress/.test(slug)) {
    return (
      <div className="flex items-center gap-2.5 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-4 py-2.5">
        <div style={{ borderColor: accent, borderTopColor: "transparent" }} className="w-4 h-4 rounded-full border-2 animate-spin" />
        <span className="text-xs font-medium text-zinc-700 dark:text-zinc-300">{label}</span>
      </div>
    );
  }
  return (
    <div className="w-full max-w-[360px] rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-3 flex items-start gap-2.5 shadow-xs">
      <Bell className="w-4 h-4 mt-0.5 shrink-0" style={{ color: accent }} />
      <div className="flex-1 min-w-0">
        <p className="text-xs font-semibold text-zinc-900 dark:text-zinc-100 truncate">{label}</p>
        <p className="text-[11px] text-zinc-500">All systems operational · synced 2s ago.</p>
      </div>
    </div>
  );
}

/* ── Pattern 14: Accordion / FAQ / Collapsible ── */
function SemAccordion({ label }: { label: string }) {
  const [open, setOpen] = useState(0);
  const items = [
    ["How does installation work?", "Copy-paste directly or run the shadcn CLI with zero extra runtime."],
    ["Does it support Dark Mode?", "Every surface and hairline border adapts via CSS variables."],
  ];
  return (
    <div className="w-full max-w-[360px] rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 divide-y divide-zinc-200 dark:divide-zinc-800">
      {items.map(([q, a], i) => (
        <div key={q}>
          <button type="button" onClick={() => setOpen(open === i ? -1 : i)} className="w-full flex items-center justify-between px-3 py-2 text-xs font-medium text-zinc-900 dark:text-zinc-100">
            <span className="truncate">{q}</span>
            <ChevronDown className={`w-3.5 h-3.5 shrink-0 transition-transform ${open === i ? "rotate-180" : ""}`} />
          </button>
          {open === i && <p className="px-3 pb-2.5 text-[11px] text-zinc-500">{a} ({label})</p>}
        </div>
      ))}
    </div>
  );
}

/* ── Pattern 15: Table / DataGrid / Kanban / Timeline ── */
function SemData({ slug, label, accent }: { slug: string; label: string; accent: string }) {
  if (/kanban|board/.test(slug)) {
    return (
      <div className="w-full max-w-[400px] grid grid-cols-3 gap-2">
        {["Backlog", "In Progress", "Shipped"].map((c, i) => (
          <div key={c} className="rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-2">
            <p className="text-[10px] font-semibold text-zinc-500 mb-1.5">{c}</p>
            <div className="rounded bg-zinc-50 dark:bg-zinc-900 border border-zinc-200/70 dark:border-zinc-800 p-1.5 text-[10px] font-medium">
              Task #{i + 104}
            </div>
          </div>
        ))}
      </div>
    );
  }
  if (/timeline|activity|feed|changelog/.test(slug)) {
    return (
      <div className="w-full max-w-[340px] rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-3 space-y-2">
        {[["Released v2.5", "Just now"], ["Synced Tokens", "14m ago"], ["Merged PR #82", "2h ago"]].map(([t, d]) => (
          <div key={t} className="flex items-center gap-2 text-xs">
            <span className="w-2 h-2 rounded-full" style={{ backgroundColor: accent }} />
            <span className="font-medium flex-1 text-zinc-900 dark:text-zinc-100">{t}</span>
            <span className="text-[10px] text-zinc-400">{d}</span>
          </div>
        ))}
      </div>
    );
  }
  return (
    <div className="w-full max-w-[380px] rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 overflow-hidden text-xs">
      <div className="grid grid-cols-3 px-3 py-1.5 bg-zinc-50 dark:bg-zinc-900 text-[10px] font-semibold text-zinc-500">
        <span>Item</span><span>Status</span><span className="text-right">Latency</span>
      </div>
      {[
        [label.slice(0, 14), "Active", "14ms"],
        ["Edge Worker", "Synced", "9ms"],
      ].map(([n, s, l]) => (
        <div key={n} className="grid grid-cols-3 px-3 py-2 border-t border-zinc-100 dark:border-zinc-900">
          <span className="font-medium truncate">{n}</span>
          <span className="text-emerald-600">{s}</span>
          <span className="text-right font-mono text-zinc-500">{l}</span>
        </div>
      ))}
    </div>
  );
}

/* ── Pattern 16: Pricing / Billing / Checkout / Stats / KPI ── */
function SemPricing({ accent }: { accent: string }) {
  const [yr, setYr] = useState(true);
  return (
    <div className="w-full max-w-[340px] rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-3.5 space-y-2">
      <div className="flex items-center justify-between">
        <span className="text-xs font-bold">Pro Plan</span>
        <button type="button" onClick={() => setYr((y) => !y)} style={{ color: accent }} className="text-[10px] font-semibold">
          {yr ? "Annual (-20%)" : "Monthly"}
        </button>
      </div>
      <div className="flex items-baseline gap-1">
        <span className="text-2xl font-bold">${yr ? 19 : 24}</span>
        <span className="text-xs text-zinc-500">/ seat</span>
      </div>
      <div className="flex items-center gap-1.5 text-[11px] text-zinc-500">
        <Check className="w-3.5 h-3.5 text-emerald-500" /> Unlimited components & CLI sync
      </div>
    </div>
  );
}

/* ── Pattern 17: Hero / Marketing / Footer / Testimonial / Bento ── */
function SemHero({ label, accent }: { label: string; accent: string }) {
  return (
    <div className="w-full max-w-[420px] rounded-xl border border-zinc-200 dark:border-zinc-800 bg-gradient-to-b from-white to-zinc-50 dark:from-zinc-950 dark:to-zinc-900 p-4 text-center space-y-2">
      <span className="inline-flex items-center gap-1 text-[10px] px-2 py-0.5 rounded-full bg-blue-600/10 text-blue-600 dark:text-blue-400 font-semibold">
        <Sparkles className="w-3 h-3" /> {label}
      </span>
      <h4 className="text-sm font-bold text-zinc-900 dark:text-zinc-100">Build modern interfaces faster</h4>
      <div className="flex justify-center gap-2 pt-1">
        <span style={{ backgroundColor: accent }} className="px-3 py-1 rounded-lg text-white text-[11px] font-medium">Get Started</span>
        <span className="px-3 py-1 rounded-lg border border-zinc-200 dark:border-zinc-700 text-[11px] font-medium">Docs</span>
      </div>
    </div>
  );
}

function SemFooter({ label }: { label: string }) {
  return (
    <div className="w-full max-w-[420px] rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-3.5 space-y-2.5">
      <div className="grid grid-cols-3 gap-2 text-[10px]">
        <div><p className="font-semibold text-zinc-900 dark:text-zinc-100 mb-1">Product</p><p className="text-zinc-500">Blocks · CLI</p></div>
        <div><p className="font-semibold text-zinc-900 dark:text-zinc-100 mb-1">Company</p><p className="text-zinc-500">About · Blog</p></div>
        <div><p className="font-semibold text-zinc-900 dark:text-zinc-100 mb-1">Legal</p><p className="text-zinc-500">MIT · Privacy</p></div>
      </div>
      <div className="pt-2 border-t border-zinc-100 dark:border-zinc-900 flex justify-between text-[10px] text-zinc-400">
        <span>© 2026 {label}</span><span>All rights reserved</span>
      </div>
    </div>
  );
}

/* ── Pattern 18: Text FX / Typography ── */
function SemTextFx({ label }: { label: string }) {
  const [tick, setTick] = useState(0);
  return (
    <button type="button" onClick={() => setTick((t) => t + 1)} className="text-center space-y-1 group">
      <p key={tick} className="text-lg font-extrabold tracking-tight bg-gradient-to-r from-zinc-900 via-blue-600 to-indigo-600 dark:from-white dark:via-blue-400 dark:to-indigo-400 bg-clip-text text-transparent">
        {label}
      </p>
      <p className="text-[10px] text-zinc-400 group-hover:text-blue-500 transition-colors">Click to replay kinetic typography</p>
    </button>
  );
}

/* ── Pattern 19: Visual Effects / Backgrounds / Beams / Particles / Globe ── */
function SemVisualFx({ label, accent }: { label: string; accent: string }) {
  return (
    <div className="w-full max-w-[360px] h-28 rounded-xl border border-zinc-800 bg-zinc-950 relative overflow-hidden flex items-center justify-center p-3">
      <div
        className="absolute inset-0 opacity-60"
        style={{
          background: `radial-gradient(circle at 28% 30%, ${accent}, transparent 55%), radial-gradient(circle at 78% 72%, #10B981, transparent 50%)`,
        }}
      />
      <div className="relative text-center">
        <p className="text-xs font-bold text-white">{label}</p>
        <p className="text-[10px] text-zinc-300 mt-0.5">GPU-accelerated ambient surface</p>
      </div>
    </div>
  );
}

/* ── Pattern 20: Code / Terminal / Editor / Tree ── */
function SemCode({ label }: { label: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <div className="w-full max-w-[360px] rounded-xl border border-zinc-800 bg-zinc-950 p-3 text-zinc-100 font-mono text-[11px] space-y-1.5">
      <div className="flex items-center justify-between text-[10px] text-zinc-400 pb-1 border-b border-zinc-800">
        <span className="flex items-center gap-1.5"><FileCode className="w-3.5 h-3.5 text-blue-400" /> {label}</span>
        <button type="button" onClick={() => setCopied(true)} className="flex items-center gap-1 hover:text-white">
          {copied ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
          {copied ? "Copied" : "Copy"}
        </button>
      </div>
      <p className="text-blue-400">$ npx shadcn@latest add component</p>
      <p className="text-emerald-400">✔ Ready in 180ms</p>
    </div>
  );
}

/* ── Pattern 21: Card / Bento / Avatar / Badge / Interactive Specimen ── */
function SemCard({ label, site, accent }: { label: string; site: string; accent: string }) {
  const [liked, setLiked] = useState(false);
  return (
    <div className="w-full max-w-[340px] rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-3.5 space-y-2.5 shadow-xs hover:shadow-md transition-shadow">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="w-7 h-7 rounded-lg flex items-center justify-center text-white text-xs font-bold" style={{ backgroundColor: accent }}>
            {label[0]}
          </span>
          <div className="min-w-0">
            <p className="text-xs font-semibold text-zinc-900 dark:text-zinc-100 truncate max-w-[180px]">{label}</p>
            <p className="text-[10px] text-zinc-500">{site} · Interactive Primitive</p>
          </div>
        </div>
        <button type="button" onClick={() => setLiked((l) => !l)} className={`p-1.5 rounded-lg border ${liked ? "border-rose-300 bg-rose-50 dark:bg-rose-950/40 text-rose-500" : "border-zinc-200 dark:border-zinc-800 text-zinc-400"}`}>
          <Heart className={`w-3.5 h-3.5 ${liked ? "fill-current" : ""}`} />
        </button>
      </div>
      <div className="flex items-center justify-between pt-1 border-t border-zinc-100 dark:border-zinc-900 text-[10px] text-zinc-500">
        <span className="flex items-center gap-1"><Shield className="w-3 h-3 text-emerald-500" /> Accessible · Dark Ready</span>
        <span className="flex items-center gap-1 font-medium text-zinc-700 dark:text-zinc-300"><Share2 className="w-3 h-3" /> Share</span>
      </div>
    </div>
  );
}

export function SemanticLivePreview({
  componentKey,
}: {
  componentKey: string;
  originUrl?: string;
}) {
  const { site, label, slug } = humanizeKey(componentKey);
  const accent = accentForSite(site);

  // 1. Navigation patterns
  if (/sidebar|drawer-nav|app-shell|rail/.test(slug)) return <SemSidebar label={label} accent={accent} />;
  if (/dock|floating-nav|floating-bar/.test(slug)) return <SemDock accent={accent} />;
  if (/navbar|header|topbar|menubar|navigation-menu|nav-menu|mega-menu|card-nav|radial-nav|-nav$/.test(slug)) return <SemNavbar label={label} accent={accent} />;
  if (/breadcrumb/.test(slug)) return <SemBreadcrumb />;
  if (/pagination|pager/.test(slug)) return <SemPagination accent={accent} />;
  if (/stepper|wizard|steps/.test(slug)) return <SemStepper accent={accent} />;
  if (/tabs|segmented|switcher/.test(slug)) return <SemTabs label={label} accent={accent} />;
  if (/command|spotlight-search|palette|search-bar|autocomplete/.test(slug)) return <SemCommand label={label} />;
  if (/footer/.test(slug)) return <SemFooter label={label} />;
  if (/menu/.test(slug)) return <SemMenu label={label} accent={accent} />;

  // 2. Charts & Data Viz
  if (/chart|graph|plot|sparkline|gauge|heatmap|radar|sankey|funnel|metric|kpi|stats|analytics/.test(slug)) {
    return <SemChart slug={slug} label={label} accent={accent} />;
  }

  // 3. AI / Agent / Chat / Voice
  if (/\bai\b|chat|prompt|stream|agent|thinking|reasoning|citation|voice|orb|copilot|assistant|llm|message/.test(slug)) {
    return <SemAI slug={slug} label={label} accent={accent} />;
  }

  // 4. Data Display (Table / Kanban / Timeline)
  if (/table|grid-data|datagrid|kanban|board|timeline|feed|changelog|list|tree|directory/.test(slug)) {
    return <SemData slug={slug} label={label} accent={accent} />;
  }

  // 5. Overlays & Modals
  if (/dialog|modal|sheet|drawer|popover|tooltip|hover-card|dropdown|context-menu|select-menu/.test(slug)) {
    return <SemOverlay slug={slug} label={label} accent={accent} />;
  }

  // 6. Feedback & Status
  if (/alert|toast|sonner|banner|notification|skeleton|loader|spinner|progress|empty|error/.test(slug)) {
    return <SemFeedback slug={slug} label={label} accent={accent} />;
  }

  // 7. Accordion / FAQ / Collapsible
  if (/accordion|faq|collapsible|disclosure/.test(slug)) {
    return <SemAccordion label={label} />;
  }

  // 8. Pricing / Billing / Commerce
  if (/pricing|plan|billing|checkout|invoice|payment|cart|subscription/.test(slug)) {
    return <SemPricing accent={accent} />;
  }

  // 9. Forms & Inputs
  if (/switch|toggle/.test(slug)) return <SemSwitch label={label} accent={accent} />;
  if (/slider|range/.test(slug)) return <SemSlider label={label} accent={accent} />;
  if (/input|form|field|textarea|checkbox|radio|select|combobox|otp|pin|upload|dropzone|date|calendar|time|login|auth|sign|register|password|contact|newsletter/.test(slug)) {
    return <SemForm slug={slug} label={label} accent={accent} />;
  }

  // 10. Buttons & Actions
  if (/button|btn|cta|action|copy|share|download/.test(slug)) {
    return <SemButton label={label} accent={accent} />;
  }

  // 11. Code & Terminal
  if (/code|terminal|cli|console|editor|snippet|diff|markdown/.test(slug)) {
    return <SemCode label={label} />;
  }

  // 12. Text Effects
  if (/text|typewriter|word|letter|heading|title|marquee|ticker|number|counter|scramble|flip-word|typing/.test(slug)) {
    return <SemTextFx label={label} />;
  }

  // 13. Visual Effects / Shaders / Backgrounds / 3D / Globe
  if (/aurora|beam|particle|meteor|sparkle|spotlight|glow|shader|gradient|grid|dot|noise|mesh|vortex|lamp|background|bg|globe|map|3d|canvas|cursor|border|ripple|confetti|firework|lens|compare|parallax|scroll|reveal|motion|animate/.test(slug)) {
    return <SemVisualFx label={label} accent={accent} />;
  }

  // 14. Hero / Landing / Marketing / Feature / Testimonial
  if (/hero|feature|cta|landing|testimonial|review|logo|brand|team|about|blog|portfolio|gallery|carousel|video|bento|section|template|dashboard|page|block/.test(slug)) {
    return <SemHero label={label} accent={accent} />;
  }

  // 15. Clean interactive Card specimen fallback (never a fake stub)
  return <SemCard label={label} site={site} accent={accent} />;
}
