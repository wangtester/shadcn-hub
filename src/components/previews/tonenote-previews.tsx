"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  Check,
  Sparkles,
  Send,
  Sliders,
  Shield,
  ChevronRight,
  Cpu,
  Layers,
  Terminal,
  GitBranch,
  Home,
  Search,
  User,
  Bell,
  Copy,
  FileCode,
  ArrowRight,
} from "lucide-react";

function TnSlideConfirmDemo() {
  const [confirmed, setConfirmed] = useState(false);
  return (
    <button
      type="button"
      onClick={() => setConfirmed((v) => !v)}
      className={`relative flex h-10 w-full max-w-[240px] cursor-pointer items-center rounded-full border p-1 transition-colors ${confirmed ? "border-emerald-500/40 bg-emerald-500/15" : "border-border bg-muted/60"}`}
    >
      <motion.span
        layout
        transition={{ type: "spring", stiffness: 420, damping: 28 }}
        className={`flex h-8 w-8 items-center justify-center rounded-full text-white shadow ${confirmed ? "ml-auto bg-emerald-500" : "mr-auto bg-brand"}`}
      >
        {confirmed ? <Check className="h-4 w-4" /> : <ArrowRight className="h-4 w-4" />}
      </motion.span>
      <span className="pointer-events-none absolute inset-0 flex items-center justify-center font-mono text-[11px] font-medium">
        {confirmed ? "Confirmed ✓" : "Slide to confirm"}
      </span>
    </button>
  );
}

function TnStatefulButtonDemo() {
  const [state, setState] = useState<"idle" | "loading" | "done">("idle");
  const trigger = () => {
    setState("loading");
    setTimeout(() => setState("done"), 650);
    setTimeout(() => setState("idle"), 2000);
  };
  return (
    <button
      type="button"
      onClick={trigger}
      className={`inline-flex h-9 cursor-pointer items-center gap-2 rounded-lg px-4 text-[12px] font-medium text-white transition-all ${state === "done" ? "bg-emerald-600" : "bg-brand"}`}
    >
      {state === "loading" && <span className="h-3.5 w-3.5 animate-spin rounded-full border-2 border-white/30 border-t-white" />}
      {state === "done" && <Check className="h-3.5 w-3.5" />}
      <span>{state === "idle" ? "Deploy Release" : state === "loading" ? "Deploying..." : "Deployed"}</span>
    </button>
  );
}

function TnArcSliderDemo() {
  const [val, setVal] = useState(72);
  return (
    <div className="flex w-full flex-col items-center gap-1.5">
      <svg viewBox="0 0 120 68" className="h-16 w-28">
        <path d="M 14 58 A 46 46 0 0 1 106 58" fill="none" stroke="currentColor" strokeOpacity={0.14} strokeWidth={8} strokeLinecap="round" />
        <path d="M 14 58 A 46 46 0 0 1 106 58" fill="none" stroke="#2563EB" strokeWidth={8} strokeLinecap="round" strokeDasharray="145" strokeDashoffset={145 - (145 * val) / 100} />
        <text x="60" y="54" textAnchor="middle" className="fill-foreground font-mono text-[14px] font-semibold">{val}%</text>
      </svg>
      <input type="range" min={0} max={100} value={val} onChange={(e) => setVal(Number(e.target.value))} className="w-32 cursor-pointer accent-brand" />
    </div>
  );
}

function TnGlassPillDemo() {
  return (
    <div className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-card/65 px-4 py-1.5 text-[12px] font-medium shadow-sm backdrop-blur-md">
      <Sparkles className="h-3.5 w-3.5 text-brand" />
      <span>Pure CSS Refined Glass</span>
    </div>
  );
}

function TnSegmentedControlDemo() {
  const [val, setVal] = useState("L2");
  return (
    <div className="inline-flex rounded-xl border border-border bg-card p-1">
      {["L1", "L2", "L3", "L4"].map((lvl) => (
        <button key={lvl} type="button" onClick={() => setVal(lvl)} className="relative cursor-pointer rounded-lg px-3 py-1 font-mono text-[11px] font-medium">
          {val === lvl && <motion.span layoutId="tn-seg" className="absolute inset-0 rounded-lg bg-brand" transition={{ type: "spring", stiffness: 380, damping: 28 }} />}
          <span className={`relative z-10 ${val === lvl ? "text-white" : "text-muted-foreground"}`}>{lvl}</span>
        </button>
      ))}
    </div>
  );
}

function TnDynamicPillDemo() {
  const [open, setOpen] = useState(false);
  return (
    <motion.button
      type="button"
      layout
      onClick={() => setOpen((v) => !v)}
      className={`cursor-pointer border border-border bg-card text-foreground shadow-sm ${open ? "w-56 rounded-2xl p-3 text-left" : "rounded-full px-4 py-1.5 text-[11px] font-medium"}`}
    >
      <div className="flex items-center justify-between gap-2 text-[11px]">
        <span className="flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-brand" /> Tone Dynamic Pill</span>
        <span className="font-mono text-[10px] text-muted-foreground">{open ? "−" : "+"}</span>
      </div>
      {open && <p className="mt-1.5 text-[10px] text-muted-foreground">Tactile spring container built on @base-ui/react.</p>}
    </motion.button>
  );
}

function TnFluidTrayDemo() {
  const [step, setStep] = useState<"menu" | "confirm">("menu");
  return (
    <motion.div layout className="w-full rounded-xl border border-border bg-card p-3 text-left">
      {step === "menu" ? (
        <div className="flex items-center justify-between">
          <span className="text-[12px] font-medium">Fluid Tray Action</span>
          <button type="button" onClick={() => setStep("confirm")} className="cursor-pointer rounded-md bg-brand px-2.5 py-1 text-[11px] text-white">Continue</button>
        </div>
      ) : (
        <div className="flex items-center justify-between">
          <span className="text-[11px] text-muted-foreground">Confirm publish?</span>
          <button type="button" onClick={() => setStep("menu")} className="cursor-pointer rounded-md bg-emerald-600 px-2.5 py-1 text-[11px] text-white">Confirm</button>
        </div>
      )}
    </motion.div>
  );
}

function TnPromptComposerDemo() {
  const [model, setModel] = useState("Claude 4");
  const [val, setVal] = useState("");
  return (
    <div className="w-full space-y-2 rounded-xl border border-border bg-card p-3">
      <input value={val} onChange={(e) => setVal(e.target.value)} placeholder="Compose prompt with @context..." className="w-full bg-transparent text-[12px] outline-none" />
      <div className="flex items-center justify-between border-t border-border/60 pt-2">
        <button type="button" onClick={() => setModel((m) => (m === "Claude 4" ? "Gemini 4" : "Claude 4"))} className="cursor-pointer rounded-md bg-muted px-2 py-0.5 font-mono text-[10px] text-foreground">
          {model} ▾
        </button>
        <span className="inline-flex h-6 w-6 items-center justify-center rounded-md bg-brand text-white"><Send className="h-3 w-3" /></span>
      </div>
    </div>
  );
}

function TnReasoningPanelDemo() {
  const [open, setOpen] = useState(true);
  return (
    <div className="w-full rounded-xl border border-border bg-card p-3 text-left text-[11px]">
      <button type="button" onClick={() => setOpen((v) => !v)} className="flex w-full cursor-pointer items-center justify-between font-mono text-[10px] text-brand">
        <span>Reasoning · 1.4s (3 steps)</span>
        <span>{open ? "Hide" : "Show"}</span>
      </button>
      {open && (
        <div className="mt-2 space-y-1 border-l-2 border-brand/30 pl-2.5 text-[10px] text-muted-foreground">
          <div>1. Inspecting @base-ui/react primitives</div>
          <div>2. Verifying Tailwind v4 contrast tokens</div>
          <div>3. Composing responsive layout grid</div>
        </div>
      )}
    </div>
  );
}

function TnToolTraceDemo() {
  return (
    <div className="w-full space-y-1.5 rounded-xl border border-border bg-card p-3 text-left font-mono text-[10px]">
      <div className="flex items-center justify-between text-foreground">
        <span className="flex items-center gap-1.5"><Terminal className="h-3 w-3 text-brand" /> search_components(&quot;navbar&quot;)</span>
        <span className="text-emerald-500">18ms</span>
      </div>
      <div className="rounded bg-muted/50 px-2 py-1 text-muted-foreground">Returned 17 verified navigation primitives</div>
    </div>
  );
}

function TnApprovalCardDemo() {
  const [state, setState] = useState<"pending" | "approved">("pending");
  return (
    <div className="w-full space-y-2 rounded-xl border border-border bg-card p-3 text-left">
      <div className="flex items-center justify-between text-[11px] font-medium">
        <span className="flex items-center gap-1.5"><Shield className="h-3.5 w-3.5 text-brand" /> Agent Approval</span>
        <span className="font-mono text-[9px] text-muted-foreground">{state}</span>
      </div>
      <div className="flex gap-1.5">
        <button type="button" onClick={() => setState("approved")} className="flex-1 cursor-pointer rounded-md bg-brand py-1 text-[11px] font-medium text-white">Allow Once</button>
        <button type="button" onClick={() => setState("pending")} className="flex-1 cursor-pointer rounded-md border border-border py-1 text-[11px] text-muted-foreground">Reset</button>
      </div>
    </div>
  );
}

function TnDiffViewerDemo() {
  return (
    <div className="w-full overflow-hidden rounded-xl border border-border bg-card font-mono text-[10px] text-left">
      <div className="border-b border-border bg-muted/40 px-2.5 py-1 text-muted-foreground">globals.css</div>
      <div className="bg-red-500/10 px-2.5 py-1 text-red-600 dark:text-red-400">- --brand: oklch(0.5 0 0);</div>
      <div className="bg-emerald-500/10 px-2.5 py-1 text-emerald-600 dark:text-emerald-400">+ --brand: oklch(0.546 0.215 262.88);</div>
    </div>
  );
}

function TnTokenMeterDemo() {
  return (
    <div className="w-full space-y-1.5 rounded-xl border border-border bg-card p-3 text-left">
      <div className="flex justify-between font-mono text-[10px]">
        <span className="text-muted-foreground">Context Window</span>
        <span className="text-foreground">42.8k / 128k</span>
      </div>
      <div className="h-2 w-full overflow-hidden rounded-full bg-muted">
        <div className="h-full w-1/3 rounded-full bg-brand" />
      </div>
    </div>
  );
}

function TnSourcesBarDemo() {
  return (
    <div className="flex w-full flex-wrap items-center gap-1.5">
      {["ui.shadcn.com", "base-ui.com", "tonenote.dev"].map((s, i) => (
        <span key={s} className="inline-flex items-center gap-1 rounded-full border border-border bg-card px-2.5 py-1 font-mono text-[10px]">
          <span className="text-brand">[{i + 1}]</span> {s}
        </span>
      ))}
    </div>
  );
}

function TnModelSwitcherDemo() {
  const [m, setM] = useState("Gemini 4");
  return (
    <div className="inline-flex rounded-lg border border-border bg-card p-1 font-mono text-[11px]">
      {["Gemini 4", "Claude 4", "GPT-5"].map((x) => (
        <button key={x} type="button" onClick={() => setM(x)} className={`cursor-pointer rounded-md px-2.5 py-1 ${m === x ? "bg-brand text-white" : "text-muted-foreground"}`}>
          {x}
        </button>
      ))}
    </div>
  );
}

function TnArtifactCanvasDemo() {
  const [mode, setMode] = useState<"Preview" | "Code">("Preview");
  return (
    <div className="w-full overflow-hidden rounded-xl border border-border bg-card">
      <div className="flex items-center justify-between border-b border-border bg-muted/40 px-3 py-1.5 text-[10px]">
        <span className="flex items-center gap-1 font-mono"><FileCode className="h-3 w-3 text-brand" /> Navbar.tsx</span>
        <div className="flex gap-1 font-mono">
          {(["Preview", "Code"] as const).map((t) => (
            <button key={t} type="button" onClick={() => setMode(t)} className={`cursor-pointer rounded px-1.5 py-0.5 ${mode === t ? "bg-brand text-white" : "text-muted-foreground"}`}>{t}</button>
          ))}
        </div>
      </div>
      <div className="p-3 font-mono text-[10px] text-muted-foreground">
        {mode === "Preview" ? "Live Artifact Stage · Interactive" : "export function Navbar() { return <nav /> }"}
      </div>
    </div>
  );
}

function TnAgentGraphDemo() {
  return (
    <div className="flex w-full items-center justify-center gap-2 font-mono text-[10px]">
      <span className="rounded-lg border border-brand/40 bg-brand/10 px-2.5 py-1 text-brand">Planner</span>
      <ChevronRight className="h-3.5 w-3.5 text-muted-foreground" />
      <span className="rounded-lg border border-border bg-card px-2.5 py-1">Coder</span>
      <ChevronRight className="h-3.5 w-3.5 text-muted-foreground" />
      <span className="rounded-lg border border-emerald-500/40 bg-emerald-500/10 px-2.5 py-1 text-emerald-600 dark:text-emerald-400">Verifier</span>
    </div>
  );
}

function TnScrollHeaderDemo() {
  const [scrolled, setScrolled] = useState(true);
  return (
    <div className="w-full space-y-2">
      <header className={`flex w-full items-center justify-between rounded-xl border px-4 py-2 text-[12px] transition-all ${scrolled ? "border-border bg-card/85 shadow-sm backdrop-blur-md" : "border-transparent bg-transparent"}`}>
        <span className="font-mono font-semibold">Tone UI</span>
        <div className="flex gap-4 text-[11px] text-muted-foreground"><span>Docs</span><span>Components</span><span>Blocks</span></div>
        <button type="button" onClick={() => setScrolled((v) => !v)} className="cursor-pointer rounded bg-brand/10 px-2 py-0.5 font-mono text-[10px] text-brand">
          {scrolled ? "Glass" : "Flat"}
        </button>
      </header>
    </div>
  );
}

function TnSidebarNavDemo() {
  const [active, setActive] = useState("Primitives");
  return (
    <div className="flex h-28 w-full overflow-hidden rounded-xl border border-border bg-card text-[11px]">
      <div className="w-32 border-r border-border bg-muted/30 p-2 space-y-0.5">
        {["Primitives", "Navigation", "AI & Agent"].map((x) => (
          <button key={x} type="button" onClick={() => setActive(x)} className={`block w-full cursor-pointer rounded-md px-2 py-1 text-left ${active === x ? "bg-brand/10 font-medium text-brand" : "text-muted-foreground"}`}>{x}</button>
        ))}
      </div>
      <div className="flex flex-1 items-center justify-center font-medium">{active} Section</div>
    </div>
  );
}

function TnBottomTabBarDemo() {
  const [tab, setTab] = useState("Home");
  const tabs = [
    { label: "Home", icon: Home },
    { label: "Search", icon: Search },
    { label: "Alerts", icon: Bell },
    { label: "Profile", icon: User },
  ];
  return (
    <div className="mx-auto flex w-full max-w-[260px] items-center justify-around rounded-2xl border border-border bg-card py-2 shadow-sm">
      {tabs.map((t) => (
        <button key={t.label} type="button" onClick={() => setTab(t.label)} className={`flex cursor-pointer flex-col items-center gap-0.5 text-[9px] ${tab === t.label ? "font-medium text-brand" : "text-muted-foreground"}`}>
          <t.icon className="h-4 w-4" />
          <span>{t.label}</span>
        </button>
      ))}
    </div>
  );
}

function TnFloatingDockDemo() {
  return (
    <div className="flex items-center justify-center gap-2 rounded-2xl border border-border bg-card/90 px-3 py-2 shadow-md backdrop-blur">
      {[Home, Layers, Cpu, GitBranch, Sliders].map((Icon, i) => (
        <motion.span key={i} whileHover={{ scale: 1.25, y: -3 }} className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-xl border border-border bg-background text-foreground">
          <Icon className="h-3.5 w-3.5" />
        </motion.span>
      ))}
    </div>
  );
}

function TnRollingNumberDemo() {
  const [val, setVal] = useState(188);
  return (
    <div className="flex items-center gap-3">
      <span className="font-mono text-[22px] font-semibold tabular-nums">{val}</span>
      <button type="button" onClick={() => setVal((v) => v + 12)} className="cursor-pointer rounded-md bg-brand/10 px-2.5 py-1 font-mono text-[11px] text-brand">+12</button>
    </div>
  );
}

function TnCopyButtonDemo() {
  const [copied, setCopied] = useState(false);
  return (
    <button
      type="button"
      onClick={() => {
        setCopied(true);
        setTimeout(() => setCopied(false), 1200);
      }}
      className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-border bg-card px-3 py-1.5 font-mono text-[11px]"
    >
      {copied ? <Check className="h-3.5 w-3.5 text-emerald-500" /> : <Copy className="h-3.5 w-3.5 text-brand" />}
      <span>{copied ? "Copied!" : "npx shadcn add @tone/button"}</span>
    </button>
  );
}

function TnAiWorkspaceBlockDemo() {
  return (
    <div className="grid w-full grid-cols-3 gap-2.5 rounded-xl border border-border bg-card p-3 text-left text-[11px]">
      <div className="rounded-lg bg-muted/40 p-2.5">
        <div className="font-mono text-[9px] text-muted-foreground">THREADS</div>
        <div className="mt-1 font-medium">UI System Audit</div>
      </div>
      <div className="col-span-2 rounded-lg border border-border bg-background/70 p-2.5">
        <div className="font-mono text-[9px] text-brand">TONE AI WORKSPACE</div>
        <div className="mt-1 text-muted-foreground">Streaming reasoning + inline diff canvas.</div>
      </div>
    </div>
  );
}

export const TONENOTE_PREVIEWS: Record<string, React.ComponentType> = {
  "tonenote-slide-to-confirm-demo": TnSlideConfirmDemo,
  "tonenote-stateful-button-demo": TnStatefulButtonDemo,
  "tonenote-arc-slider-demo": TnArcSliderDemo,
  "tonenote-glass-pill-demo": TnGlassPillDemo,
  "tonenote-segmented-control-demo": TnSegmentedControlDemo,
  "tonenote-dynamic-pill-demo": TnDynamicPillDemo,
  "tonenote-fluid-tray-demo": TnFluidTrayDemo,
  "tonenote-prompt-composer-demo": TnPromptComposerDemo,
  "tonenote-reasoning-panel-demo": TnReasoningPanelDemo,
  "tonenote-tool-trace-demo": TnToolTraceDemo,
  "tonenote-approval-card-demo": TnApprovalCardDemo,
  "tonenote-diff-viewer-demo": TnDiffViewerDemo,
  "tonenote-token-meter-demo": TnTokenMeterDemo,
  "tonenote-sources-bar-demo": TnSourcesBarDemo,
  "tonenote-model-switcher-demo": TnModelSwitcherDemo,
  "tonenote-artifact-canvas-demo": TnArtifactCanvasDemo,
  "tonenote-agent-graph-demo": TnAgentGraphDemo,
  "tonenote-scroll-header-demo": TnScrollHeaderDemo,
  "tonenote-sidebar-nav-demo": TnSidebarNavDemo,
  "tonenote-bottom-tab-bar-demo": TnBottomTabBarDemo,
  "tonenote-floating-dock-demo": TnFloatingDockDemo,
  "tonenote-rolling-number-demo": TnRollingNumberDemo,
  "tonenote-copy-button-demo": TnCopyButtonDemo,
  "tonenote-ai-workspace-block-demo": TnAiWorkspaceBlockDemo,
};
