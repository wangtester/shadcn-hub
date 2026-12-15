"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Sparkles,
  Check,
  X,
  Send,
  ArrowRight,
  ChevronRight,
  Bell,
  Plus,
  Layers,
  Shield,
  Sliders,
  Volume2,
  Radar,
  FileText,
  Zap,
  Globe,
  BarChart3,
} from "lucide-react";

/* === 4 Single-Item Sites (100% Live) === */
function TailAdminDemo() {
  const [tab, setTab] = useState<"Sales" | "Users">("Sales");
  return (
    <div className="w-full rounded-xl border border-border bg-card p-3.5 text-left">
      <div className="flex items-center justify-between">
        <span className="flex items-center gap-1.5 text-[12px] font-semibold">
          <BarChart3 className="h-3.5 w-3.5 text-brand" /> TailAdmin KPI
        </span>
        <div className="flex gap-1 font-mono text-[10px]">
          {(["Sales", "Users"] as const).map((t) => (
            <button key={t} type="button" onClick={() => setTab(t)} className={`cursor-pointer rounded px-2 py-0.5 ${tab === t ? "bg-brand text-white" : "bg-muted text-muted-foreground"}`}>
              {t}
            </button>
          ))}
        </div>
      </div>
      <div className="mt-2.5 flex items-baseline justify-between">
        <span className="font-mono text-[20px] font-semibold tabular-nums">{tab === "Sales" ? "$48,290" : "14,820"}</span>
        <span className="rounded-full bg-emerald-500/15 px-2 py-0.5 font-mono text-[10px] text-emerald-600 dark:text-emerald-400">+12.4%</span>
      </div>
    </div>
  );
}

function DesignEngineerDemo() {
  const [stiffness, setStiffness] = useState(320);
  return (
    <div className="w-full space-y-2 rounded-xl border border-border bg-card p-3.5 text-left">
      <div className="flex items-center justify-between font-mono text-[10px]">
        <span className="text-muted-foreground">Spring Inspector</span>
        <span className="text-brand">stiffness: {stiffness}</span>
      </div>
      <input type="range" min={120} max={500} value={stiffness} onChange={(e) => setStiffness(Number(e.target.value))} className="w-full cursor-pointer accent-brand" />
      <motion.div
        key={stiffness}
        initial={{ x: -12 }}
        animate={{ x: 0 }}
        transition={{ type: "spring", stiffness, damping: 20 }}
        className="rounded-lg bg-brand/10 px-3 py-1.5 font-mono text-[11px] text-brand"
      >
        Spring curve preview →
      </motion.div>
    </div>
  );
}

function MotionPromptDemo() {
  const [preset, setPreset] = useState("Snap");
  const prompts: Record<string, string> = {
    Snap: "spring(stiffness: 420, damping: 32), 180ms enter",
    Fluid: "cubic-bezier(0.22, 1, 0.36, 1), 320ms stagger",
    Micro: "scale(0.97) on press, 120ms ease-out",
  };
  return (
    <div className="w-full space-y-2 rounded-xl border border-border bg-card p-3.5 text-left">
      <div className="flex gap-1.5">
        {Object.keys(prompts).map((k) => (
          <button key={k} type="button" onClick={() => setPreset(k)} className={`cursor-pointer rounded-md px-2.5 py-1 font-mono text-[10px] ${preset === k ? "bg-brand text-white" : "bg-muted text-muted-foreground"}`}>
            {k}
          </button>
        ))}
      </div>
      <div className="rounded-lg border border-border bg-background/70 p-2 font-mono text-[10px] text-muted-foreground">
        {prompts[preset]}
      </div>
    </div>
  );
}

function AwesmosDemo() {
  const [active, setActive] = useState(0);
  const modes = ["Glass", "Minimal", "Kinetic"];
  return (
    <div className="w-full space-y-2 rounded-xl border border-border bg-card p-3.5">
      <div className="flex gap-1.5">
        {modes.map((m, i) => (
          <button key={m} type="button" onClick={() => setActive(i)} className={`flex-1 cursor-pointer rounded-lg border py-1.5 text-[11px] font-medium ${active === i ? "border-brand bg-brand/10 text-brand" : "border-border text-muted-foreground"}`}>
            {m}
          </button>
        ))}
      </div>
      <div className="rounded-lg bg-muted/40 px-3 py-2 font-mono text-[10px] text-muted-foreground">
        Awesmos Preset: {modes[active]} System
      </div>
    </div>
  );
}

/* === BeautifulUI (10/10 = 100% Live) === */
function BeautifulAuroraDemo() {
  return (
    <div className="relative flex h-[126px] w-full flex-col items-center justify-center overflow-hidden rounded-xl border border-border bg-[#0A0E17] text-white">
      <div className="pointer-events-none absolute -inset-8 animate-pulse bg-[radial-gradient(circle_at_25%_35%,rgba(37,99,235,0.5),transparent_55%),radial-gradient(circle_at_75%_65%,rgba(56,189,248,0.35),transparent_55%)] blur-xl" />
      <span className="relative z-10 text-[13px] font-semibold">Aurora Flow</span>
      <span className="relative z-10 mt-0.5 text-[11px] text-slate-300">Ambient light mesh</span>
    </div>
  );
}

function BeautifulRagCitationsDemo() {
  const [cite, setCite] = useState(1);
  const sources = [
    { id: 1, title: "Next.js 16 Static Export Docs", snippet: "Configure output: 'export' for zero-server static hosting." },
    { id: 2, title: "Tailwind v4 CSS Variables", snippet: "Semantic tokens adapt seamlessly across light & dark themes." },
  ];
  const current = sources.find((s) => s.id === cite) ?? sources[0];
  return (
    <div className="w-full space-y-2 rounded-xl border border-border bg-card p-3 text-left text-[11px]">
      <p className="leading-relaxed text-foreground">
        Static builds run cleanly on GitHub Pages{" "}
        {sources.map((s) => (
          <button key={s.id} type="button" onClick={() => setCite(s.id)} className={`mx-0.5 inline-flex h-4 w-4 cursor-pointer items-center justify-center rounded-full font-mono text-[9px] ${cite === s.id ? "bg-brand text-white" : "bg-brand/15 text-brand"}`}>
            {s.id}
          </button>
        ))}
      </p>
      <div className="rounded-lg border border-border/80 bg-muted/40 p-2">
        <div className="font-medium text-foreground">[{current.id}] {current.title}</div>
        <div className="mt-0.5 text-[10px] text-muted-foreground">{current.snippet}</div>
      </div>
    </div>
  );
}

function BeautifulHitlDemo() {
  const [status, setStatus] = useState<"pending" | "approved" | "rejected">("pending");
  return (
    <div className="w-full space-y-2.5 rounded-xl border border-border bg-card p-3 text-left">
      <div className="flex items-center justify-between">
        <span className="flex items-center gap-1.5 text-[11px] font-semibold">
          <Shield className="h-3.5 w-3.5 text-brand" /> Tool Approval (HITL)
        </span>
        <span className="font-mono text-[9px] uppercase text-muted-foreground">{status}</span>
      </div>
      <div className="rounded bg-muted/50 px-2 py-1 font-mono text-[10px] text-muted-foreground">
        deploy_production(branch=&quot;main&quot;)
      </div>
      <div className="flex gap-1.5">
        <button type="button" onClick={() => setStatus("approved")} className="inline-flex flex-1 cursor-pointer items-center justify-center gap-1 rounded-md bg-brand py-1 text-[11px] font-medium text-white">
          <Check className="h-3 w-3" /> Approve
        </button>
        <button type="button" onClick={() => setStatus("rejected")} className="inline-flex flex-1 cursor-pointer items-center justify-center gap-1 rounded-md border border-border py-1 text-[11px] text-muted-foreground hover:text-foreground">
          <X className="h-3 w-3" /> Reject
        </button>
      </div>
    </div>
  );
}

function BeautifulAgenticPromptDemo() {
  const [mode, setMode] = useState<"Reason" | "Search" | "Code">("Code");
  const [text, setText] = useState("");
  return (
    <div className="w-full space-y-2 rounded-xl border border-border bg-card p-2.5">
      <input
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Ask Agent to design a dashboard..."
        className="w-full bg-transparent px-1 text-[12px] outline-none"
      />
      <div className="flex items-center justify-between pt-1 border-t border-border/60">
        <div className="flex gap-1">
          {(["Reason", "Search", "Code"] as const).map((m) => (
            <button key={m} type="button" onClick={() => setMode(m)} className={`cursor-pointer rounded-md px-2 py-0.5 font-mono text-[10px] ${mode === m ? "bg-brand/15 text-brand" : "text-muted-foreground"}`}>
              {m}
            </button>
          ))}
        </div>
        <span className="flex h-6 w-6 items-center justify-center rounded-md bg-brand text-white">
          <Send className="h-3 w-3" />
        </span>
      </div>
    </div>
  );
}

function BeautifulGlassStatsDemo() {
  return (
    <div className="grid w-full grid-cols-2 gap-2">
      {[
        { label: "Active Agents", val: "1,284", delta: "+18%" },
        { label: "Latency p95", val: "42ms", delta: "-11%" },
      ].map((s) => (
        <div key={s.label} className="rounded-xl border border-border bg-card/80 p-3 backdrop-blur text-left">
          <div className="text-[10px] text-muted-foreground">{s.label}</div>
          <div className="mt-1 flex items-baseline justify-between">
            <span className="font-mono text-[15px] font-semibold tabular-nums">{s.val}</span>
            <span className="font-mono text-[10px] text-emerald-500">{s.delta}</span>
          </div>
        </div>
      ))}
    </div>
  );
}

function BeautifulFluidPricingDemo() {
  const [annual, setAnnual] = useState(true);
  return (
    <div className="w-full space-y-3 rounded-xl border border-border bg-card p-4">
      <div className="flex items-center justify-between">
        <span className="text-[12px] font-semibold">Fluid Pricing</span>
        <button type="button" onClick={() => setAnnual((v) => !v)} className="cursor-pointer rounded-full border border-border px-2.5 py-0.5 font-mono text-[10px] text-brand">
          {annual ? "Annual (-20%)" : "Monthly"}
        </button>
      </div>
      <div className="grid grid-cols-2 gap-2.5 text-left">
        {[
          { tier: "Starter", price: annual ? "$12" : "$15" },
          { tier: "Pro", price: annual ? "$29" : "$39", highlight: true },
        ].map((p) => (
          <div key={p.tier} className={`rounded-lg border p-3 ${p.highlight ? "border-brand bg-brand/[0.04]" : "border-border"}`}>
            <div className="text-[11px] font-medium">{p.tier}</div>
            <div className="mt-1 font-mono text-[18px] font-semibold">{p.price}<span className="text-[10px] text-muted-foreground">/mo</span></div>
          </div>
        ))}
      </div>
    </div>
  );
}

function BeautifulBentoDemo() {
  return (
    <div className="grid w-full grid-cols-3 gap-2 text-left">
      <div className="col-span-2 rounded-xl border border-border bg-card p-3">
        <Sparkles className="h-4 w-4 text-brand" />
        <div className="mt-1.5 text-[12px] font-medium">Interactive Bento Grid</div>
        <p className="text-[10px] text-muted-foreground">Fluid spatial layout with semantic contrast.</p>
      </div>
      <div className="rounded-xl border border-border bg-brand/10 p-3">
        <div className="font-mono text-[16px] font-bold text-brand">60fps</div>
        <div className="text-[10px] text-muted-foreground">GPU Motion</div>
      </div>
    </div>
  );
}

function BeautifulTestimonialSliderDemo() {
  const quotes = [
    { author: "Sarah · Design Lead", text: "Cleanest glassmorphism & agentic cards we've shipped." },
    { author: "Tom · Frontend Eng", text: "Dropped straight into Next.js 16 with zero CSS conflicts." },
  ];
  const [i, setI] = useState(0);
  return (
    <div className="w-full space-y-2 rounded-xl border border-border bg-card p-3.5 text-left">
      <p className="text-[12px] text-foreground">“{quotes[i].text}”</p>
      <div className="flex items-center justify-between pt-1">
        <span className="font-mono text-[10px] text-muted-foreground">{quotes[i].author}</span>
        <button type="button" onClick={() => setI((n) => (n + 1) % quotes.length)} className="cursor-pointer font-mono text-[10px] text-brand">
          Next →
        </button>
      </div>
    </div>
  );
}

function BeautifulAnimatedNavbarDemo() {
  const [active, setActive] = useState("Overview");
  const links = ["Overview", "Components", "Templates", "Pricing"];
  return (
    <nav className="flex w-full items-center justify-between rounded-xl border border-border bg-card px-4 py-2.5 shadow-xs">
      <span className="flex items-center gap-1.5 font-mono text-[12px] font-semibold">
        <Sparkles className="h-3.5 w-3.5 text-brand" /> BeautifulUI
      </span>
      <div className="flex items-center gap-1">
        {links.map((l) => (
          <button key={l} type="button" onClick={() => setActive(l)} className="relative cursor-pointer rounded-md px-2.5 py-1 text-[11px] font-medium">
            {active === l && (
              <motion.span layoutId="beautiful-nav-pill" className="absolute inset-0 rounded-md bg-brand/10" transition={{ type: "spring", stiffness: 380, damping: 30 }} />
            )}
            <span className={`relative z-10 ${active === l ? "text-brand" : "text-muted-foreground"}`}>{l}</span>
          </button>
        ))}
      </div>
      <span className="rounded-md bg-brand px-2.5 py-1 text-[11px] font-medium text-white">Get Started</span>
    </nav>
  );
}

function BeautifulGradientHeroDemo() {
  return (
    <div className="w-full rounded-xl border border-border bg-gradient-to-br from-brand/10 via-card to-sky-500/10 p-5 text-center">
      <span className="inline-flex items-center gap-1 rounded-full border border-brand/25 bg-brand/10 px-2.5 py-0.5 font-mono text-[10px] text-brand">
        v2.0 Release
      </span>
      <div className="mt-2 text-[16px] font-semibold tracking-tight">Design interfaces that feel alive</div>
      <div className="mt-3 flex justify-center gap-2">
        <span className="inline-flex items-center gap-1 rounded-lg bg-brand px-3 py-1.5 text-[11px] font-medium text-white">
          Explore <ArrowRight className="h-3 w-3" />
        </span>
        <span className="rounded-lg border border-border bg-card px-3 py-1.5 text-[11px] font-medium">Docs</span>
      </div>
    </div>
  );
}

/* === RareUI (12/12 = 100% Live) === */
function RareDynamicIslandDemo() {
  const [expanded, setExpanded] = useState(false);
  return (
    <div className="flex min-h-[110px] w-full items-center justify-center">
      <motion.button
        type="button"
        layout
        onClick={() => setExpanded((v) => !v)}
        transition={{ type: "spring", stiffness: 400, damping: 28 }}
        className={`cursor-pointer overflow-hidden bg-foreground text-background shadow-md ${expanded ? "w-56 rounded-2xl p-3" : "rounded-full px-4 py-1.5"}`}
      >
        <div className="flex items-center justify-between gap-2 text-[11px]">
          <span className="flex items-center gap-1.5 font-medium"><Bell className="h-3 w-3 text-emerald-400" /> Live Activity</span>
          <span className="font-mono text-[10px] opacity-70">{expanded ? "2:14" : "Tap"}</span>
        </div>
        {expanded && <div className="mt-2 text-left text-[10px] opacity-75">Build succeeded · 117 pages deployed</div>}
      </motion.button>
    </div>
  );
}

function RareElasticSwitchDemo() {
  const [on, setOn] = useState(true);
  return (
    <button type="button" onClick={() => setOn((v) => !v)} className={`flex h-8 w-16 cursor-pointer items-center rounded-full p-1 transition-colors ${on ? "bg-brand" : "bg-muted"}`}>
      <motion.span layout transition={{ type: "spring", stiffness: 520, damping: 22 }} className={`h-6 w-6 rounded-full bg-white shadow ${on ? "ml-auto" : "mr-auto"}`} />
    </button>
  );
}

function RareGlassCardDemo() {
  return (
    <div className="relative w-full overflow-hidden rounded-xl border border-white/20 bg-gradient-to-br from-brand/15 via-card/60 to-sky-500/15 p-4 text-left backdrop-blur-md">
      <div className="font-mono text-[10px] text-brand">FROSTED GLASS</div>
      <div className="mt-1 text-[13px] font-semibold">Refractive Surface</div>
      <p className="mt-0.5 text-[11px] text-muted-foreground">Layered specular rim highlight with translucent blur.</p>
    </div>
  );
}

function RareNeonButtonDemo() {
  return (
    <button type="button" className="cursor-pointer rounded-lg border border-brand bg-brand/10 px-4 py-2 font-mono text-[12px] font-medium text-brand shadow-[0_0_20px_rgba(37,99,235,0.35)] transition-all hover:bg-brand hover:text-white">
      Launch Engine ⚡
    </button>
  );
}

function RareHoloBadgeDemo() {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-brand/30 bg-gradient-to-r from-brand/15 via-sky-400/20 to-emerald-400/15 px-3.5 py-1 font-mono text-[11px] font-medium text-foreground">
      <Sparkles className="h-3 w-3 text-brand" /> Holographic Pro
    </span>
  );
}

function RareFloatingMenuDemo() {
  const [open, setOpen] = useState(true);
  return (
    <div className="flex items-center justify-center gap-2">
      <button type="button" onClick={() => setOpen((v) => !v)} className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-brand text-white shadow">
        <Plus className={`h-4 w-4 transition-transform ${open ? "rotate-45" : ""}`} />
      </button>
      <AnimatePresence>
        {open && (
          <motion.div initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -8 }} className="flex gap-1.5">
            {[FileText, Layers, Sliders].map((Icon, i) => (
              <span key={i} className="flex h-8 w-8 items-center justify-center rounded-full border border-border bg-card text-muted-foreground shadow-xs">
                <Icon className="h-3.5 w-3.5" />
              </span>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function RareMorphingCardDemo() {
  const [open, setOpen] = useState(false);
  return (
    <motion.button
      type="button"
      layout
      onClick={() => setOpen((v) => !v)}
      className="w-full cursor-pointer rounded-xl border border-border bg-card p-3.5 text-left"
    >
      <div className="flex items-center justify-between text-[12px] font-medium">
        <span>Morphing Card</span>
        <ChevronRight className={`h-3.5 w-3.5 text-muted-foreground transition-transform ${open ? "rotate-90" : ""}`} />
      </div>
      {open && <p className="mt-2 text-[11px] text-muted-foreground">Layout-animated expansion with zero height jank.</p>}
    </motion.button>
  );
}

function RareAmbientLightDemo() {
  return (
    <div className="relative flex h-[112px] w-full items-center justify-center overflow-hidden rounded-xl border border-border bg-[#090B10] text-white">
      <div className="h-24 w-24 animate-pulse rounded-full bg-brand/50 blur-2xl" />
      <span className="absolute font-mono text-[11px] tracking-widest">AMBIENT ORB</span>
    </div>
  );
}

function RareSoundWaveDemo() {
  const heights = [18, 36, 26, 44, 30, 48, 22, 38, 20];
  return (
    <div className="flex h-16 items-center justify-center gap-1.5">
      <Volume2 className="mr-1 h-4 w-4 text-brand" />
      {heights.map((h, i) => (
        <motion.span
          key={i}
          animate={{ height: [h * 0.4, h, h * 0.5] }}
          transition={{ repeat: Infinity, duration: 1.1, delay: i * 0.08 }}
          className="w-1.5 rounded-full bg-brand"
        />
      ))}
    </div>
  );
}

function RareRadarScanDemo() {
  return (
    <div className="relative flex h-24 w-24 items-center justify-center rounded-full border border-brand/30 bg-brand/[0.04]">
      <div className="h-14 w-14 rounded-full border border-brand/25" />
      <div className="absolute inset-0 animate-spin rounded-full bg-[conic-gradient(from_0deg,rgba(37,99,235,0.45)_0deg,transparent_80deg)] [animation-duration:2.5s]" />
      <Radar className="relative z-10 h-4 w-4 text-brand" />
    </div>
  );
}

function RareParticlePortalDemo() {
  return (
    <div className="relative flex h-24 w-24 items-center justify-center rounded-full border border-brand/40 bg-[#0A0C10]">
      <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 6, ease: "linear" }} className="h-16 w-16 rounded-full border border-dashed border-sky-400/70" />
      <Globe className="absolute h-5 w-5 text-brand" />
    </div>
  );
}

function RareRippleTouchDemo() {
  const [pulse, setPulse] = useState(0);
  return (
    <button
      type="button"
      onClick={() => setPulse((p) => p + 1)}
      className="relative flex h-12 w-36 cursor-pointer items-center justify-center overflow-hidden rounded-xl border border-brand/30 bg-card text-[12px] font-medium text-brand"
    >
      <motion.span
        key={pulse}
        initial={{ scale: 0, opacity: 0.6 }}
        animate={{ scale: 2.8, opacity: 0 }}
        transition={{ duration: 0.6 }}
        className="pointer-events-none absolute h-12 w-12 rounded-full bg-brand/30"
      />
      <span className="relative z-10">Tap Ripple</span>
    </button>
  );
}

/* === Transitions.dev (12/12 = 100% Live) === */
function TransitionsMorphBadgeDemo() {
  const states = [
    { label: "Idle", color: "bg-muted text-muted-foreground" },
    { label: "Deploying...", color: "bg-brand/15 text-brand" },
    { label: "Live ✓", color: "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400" },
  ];
  const [i, setI] = useState(1);
  return (
    <motion.button
      type="button"
      layout
      onClick={() => setI((n) => (n + 1) % states.length)}
      className={`cursor-pointer rounded-full px-3.5 py-1.5 font-mono text-[11px] font-medium ${states[i].color}`}
    >
      {states[i].label}
    </motion.button>
  );
}

function TransitionsStaggerListDemo() {
  const [key, setKey] = useState(0);
  const items = ["Design Tokens", "Live Previews", "AI Prompt Export"];
  return (
    <div className="w-full space-y-1.5">
      <div className="flex justify-end">
        <button type="button" onClick={() => setKey((k) => k + 1)} className="cursor-pointer font-mono text-[10px] text-brand">
          Replay Stagger
        </button>
      </div>
      <div key={key} className="space-y-1">
        {items.map((item, i) => (
          <motion.div
            key={item}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.1 }}
            className="rounded-lg border border-border bg-card px-3 py-1.5 text-[11px]"
          >
            {item}
          </motion.div>
        ))}
      </div>
    </div>
  );
}

function TransitionsSpringModalDemo() {
  const [open, setOpen] = useState(false);
  return (
    <div className="relative flex min-h-[100px] w-full items-center justify-center">
      <button type="button" onClick={() => setOpen(true)} className="cursor-pointer rounded-lg bg-brand px-3.5 py-1.5 text-[12px] font-medium text-white">
        Spring Dialog
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, scale: 0.88 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ type: "spring", stiffness: 420, damping: 24 }}
            className="absolute inset-0 z-10 flex items-center justify-between rounded-xl border border-border bg-card px-4 shadow-lg"
          >
            <span className="text-[12px] font-medium">Interruptible Spring Modal</span>
            <button type="button" onClick={() => setOpen(false)} className="cursor-pointer text-xs text-muted-foreground hover:text-foreground">✕</button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function TransitionsLayoutFadeDemo() {
  const [grid, setGrid] = useState(true);
  return (
    <div className="w-full space-y-2">
      <button type="button" onClick={() => setGrid((v) => !v)} className="cursor-pointer font-mono text-[10px] text-brand">
        Toggle Layout ({grid ? "2-Col" : "Stack"})
      </button>
      <div className={`grid gap-1.5 ${grid ? "grid-cols-2" : "grid-cols-1"}`}>
        {["Alpha", "Beta"].map((n) => (
          <motion.div key={n} layout className="rounded-lg border border-border bg-card px-3 py-2 text-[11px] font-medium">
            {n}
          </motion.div>
        ))}
      </div>
    </div>
  );
}

function TransitionsSharedCardDemo() {
  const [selected, setSelected] = useState(0);
  return (
    <div className="grid w-full grid-cols-2 gap-2">
      {["Draft", "Published"].map((label, i) => (
        <button key={label} type="button" onClick={() => setSelected(i)} className="relative cursor-pointer rounded-xl border border-border bg-card p-3 text-left text-[11px]">
          {selected === i && <motion.span layoutId="trans-shared-ring" className="absolute inset-0 rounded-xl border-2 border-brand" />}
          <span className="relative z-10 font-medium">{label}</span>
        </button>
      ))}
    </div>
  );
}

function TransitionsSlidingTabsDemo() {
  const [tab, setTab] = useState("Design");
  return (
    <div className="inline-flex rounded-lg border border-border bg-card p-1">
      {["Design", "Code", "Motion"].map((t) => (
        <button key={t} type="button" onClick={() => setTab(t)} className="relative cursor-pointer rounded-md px-3 py-1 text-[11px] font-medium">
          {tab === t && <motion.span layoutId="trans-sliding-tab" className="absolute inset-0 rounded-md bg-brand" transition={{ type: "spring", stiffness: 380, damping: 28 }} />}
          <span className={`relative z-10 ${tab === t ? "text-white" : "text-muted-foreground"}`}>{t}</span>
        </button>
      ))}
    </div>
  );
}

function TransitionsBouncyDrawerDemo() {
  const [open, setOpen] = useState(false);
  return (
    <div className="relative flex h-[108px] w-full items-center justify-center overflow-hidden rounded-xl border border-border bg-background/60">
      <button type="button" onClick={() => setOpen(true)} className="cursor-pointer rounded-lg border border-border bg-card px-3 py-1.5 text-[11px] font-medium">
        Open Bouncy Drawer
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            exit={{ y: "100%" }}
            transition={{ type: "spring", stiffness: 320, damping: 22 }}
            className="absolute inset-x-0 bottom-0 flex items-center justify-between rounded-t-xl border-t border-border bg-card px-4 py-3 shadow-lg"
          >
            <span className="text-[11px] font-medium">Spring Sheet</span>
            <button type="button" onClick={() => setOpen(false)} className="cursor-pointer font-mono text-[10px] text-brand">Close</button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function TransitionsScalePopDemo() {
  const [liked, setLiked] = useState(false);
  return (
    <motion.button
      type="button"
      whileTap={{ scale: 0.88 }}
      animate={{ scale: liked ? [1, 1.18, 1] : 1 }}
      onClick={() => setLiked((v) => !v)}
      className={`cursor-pointer rounded-full border px-4 py-1.5 text-[12px] font-medium ${liked ? "border-brand bg-brand text-white" : "border-border bg-card text-foreground"}`}
    >
      {liked ? "Saved ★" : "Pop Save ☆"}
    </motion.button>
  );
}

function TransitionsFlipNumberDemo() {
  const [num, setNum] = useState(42);
  return (
    <div className="flex items-center gap-3">
      <button type="button" onClick={() => setNum((n) => n - 1)} className="h-7 w-7 cursor-pointer rounded-md border border-border bg-card">−</button>
      <AnimatePresence mode="wait">
        <motion.span key={num} initial={{ y: 8, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -8, opacity: 0 }} className="w-10 text-center font-mono text-[18px] font-semibold tabular-nums">
          {num}
        </motion.span>
      </AnimatePresence>
      <button type="button" onClick={() => setNum((n) => n + 1)} className="h-7 w-7 cursor-pointer rounded-md border border-border bg-card">+</button>
    </div>
  );
}

function TransitionsWaveRevealDemo() {
  const text = "Fluid Motion";
  return (
    <div className="text-[15px] font-semibold tracking-tight">
      {text.split("").map((ch, i) => (
        <motion.span key={i} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.04 }} className="inline-block">
          {ch === " " ? "\u00A0" : ch}
        </motion.span>
      ))}
    </div>
  );
}

function TransitionsElasticToggleDemo() {
  const [on, setOn] = useState(false);
  return (
    <button type="button" onClick={() => setOn((v) => !v)} className={`flex h-7 w-14 cursor-pointer items-center rounded-full p-1 transition-colors ${on ? "bg-emerald-500" : "bg-muted"}`}>
      <motion.span layout transition={{ type: "spring", stiffness: 500, damping: 20 }} className={`h-5 w-5 rounded-full bg-white shadow ${on ? "ml-auto" : "mr-auto"}`} />
    </button>
  );
}

function TransitionsLiquidSwipeDemo() {
  const [slide, setSlide] = useState(0);
  const slides = ["01 · Discover", "02 · Compare", "03 · Export"];
  return (
    <div className="w-full space-y-2 rounded-xl border border-border bg-card p-3.5">
      <AnimatePresence mode="wait">
        <motion.div key={slide} initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -16 }} className="text-[13px] font-medium text-brand">
          {slides[slide]}
        </motion.div>
      </AnimatePresence>
      <div className="flex items-center justify-between pt-1">
        <div className="flex gap-1">
          {slides.map((_, i) => (
            <span key={i} className={`h-1.5 rounded-full transition-all ${slide === i ? "w-5 bg-brand" : "w-1.5 bg-muted"}`} />
          ))}
        </div>
        <button type="button" onClick={() => setSlide((s) => (s + 1) % slides.length)} className="cursor-pointer font-mono text-[10px] text-muted-foreground hover:text-foreground">
          Swipe →
        </button>
      </div>
    </div>
  );
}

export const WAVE1_PREVIEWS: Record<string, React.ComponentType> = {
  "tailadmin-react-components-demo": TailAdminDemo,
  "designengineer-index-demo": DesignEngineerDemo,
  "motionprompt-motion-prompt-demo": MotionPromptDemo,
  "awesmos-library-demo": AwesmosDemo,
  "beautifului-aurora-flow-demo": BeautifulAuroraDemo,
  "beautifului-rag-citations-demo": BeautifulRagCitationsDemo,
  "beautifului-hitl-approval-demo": BeautifulHitlDemo,
  "beautifului-agentic-prompt-demo": BeautifulAgenticPromptDemo,
  "beautifului-glassmorphic-stats-demo": BeautifulGlassStatsDemo,
  "beautifului-fluid-pricing-demo": BeautifulFluidPricingDemo,
  "beautifului-interactive-bento-demo": BeautifulBentoDemo,
  "beautifului-testimonial-slider-demo": BeautifulTestimonialSliderDemo,
  "beautifului-animated-navbar-demo": BeautifulAnimatedNavbarDemo,
  "beautifului-gradient-hero-demo": BeautifulGradientHeroDemo,
  "rareui-dynamic-island-demo": RareDynamicIslandDemo,
  "rareui-elastic-switch-demo": RareElasticSwitchDemo,
  "rareui-glass-card-demo": RareGlassCardDemo,
  "rareui-neon-button-demo": RareNeonButtonDemo,
  "rareui-holographic-badge-demo": RareHoloBadgeDemo,
  "rareui-floating-action-menu-demo": RareFloatingMenuDemo,
  "rareui-morphing-card-demo": RareMorphingCardDemo,
  "rareui-ambient-light-demo": RareAmbientLightDemo,
  "rareui-sound-wave-demo": RareSoundWaveDemo,
  "rareui-radar-scan-demo": RareRadarScanDemo,
  "rareui-particle-portal-demo": RareParticlePortalDemo,
  "rareui-ripple-touch-demo": RareRippleTouchDemo,
  "transitions-morphing-badge-demo": TransitionsMorphBadgeDemo,
  "transitions-staggered-list-demo": TransitionsStaggerListDemo,
  "transitions-spring-modal-demo": TransitionsSpringModalDemo,
  "transitions-layout-fade-demo": TransitionsLayoutFadeDemo,
  "transitions-shared-element-card-demo": TransitionsSharedCardDemo,
  "transitions-sliding-tabs-demo": TransitionsSlidingTabsDemo,
  "transitions-bouncy-drawer-demo": TransitionsBouncyDrawerDemo,
  "transitions-scale-pop-demo": TransitionsScalePopDemo,
  "transitions-flip-number-demo": TransitionsFlipNumberDemo,
  "transitions-wave-reveal-demo": TransitionsWaveRevealDemo,
  "transitions-elastic-toggle-demo": TransitionsElasticToggleDemo,
  "transitions-liquid-swipe-demo": TransitionsLiquidSwipeDemo,
};
