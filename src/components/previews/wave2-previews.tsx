"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search,
  Sparkles,
  Star,
  Bell,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  ArrowRightLeft,
  Check,
  GripHorizontal,
  Bold,
  Italic,
  Code,
  Loader2,
  X,
} from "lucide-react";

/* === Motion Primitives (16 remaining -> 22/22 = 100% Live) === */
function MpAnimatedGroupDemo() {
  const [k, setK] = useState(0);
  return (
    <div className="w-full space-y-2">
      <div className="flex justify-end">
        <button type="button" onClick={() => setK((v) => v + 1)} className="cursor-pointer font-mono text-[10px] text-brand">Replay</button>
      </div>
      <div key={k} className="grid grid-cols-3 gap-2">
        {["Blur", "Slide", "Spring"].map((t, i) => (
          <motion.div key={t} initial={{ opacity: 0, y: 10, filter: "blur(4px)" }} animate={{ opacity: 1, y: 0, filter: "blur(0px)" }} transition={{ delay: i * 0.1 }} className="rounded-lg border border-border bg-card py-3 text-center text-[11px] font-medium">
            {t}
          </motion.div>
        ))}
      </div>
    </div>
  );
}

function MpCarouselDemo() {
  const [idx, setIdx] = useState(0);
  const slides = ["Slide 01 · Hero", "Slide 02 · Bento", "Slide 03 · Metrics"];
  return (
    <div className="flex w-full items-center gap-2">
      <button type="button" onClick={() => setIdx((i) => (i + 2) % 3)} className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-full border border-border bg-card">
        <ChevronLeft className="h-3.5 w-3.5" />
      </button>
      <div className="flex-1 overflow-hidden rounded-xl border border-border bg-card py-5 text-center text-[12px] font-medium">
        <AnimatePresence mode="wait">
          <motion.div key={idx} initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -16 }}>
            {slides[idx]}
          </motion.div>
        </AnimatePresence>
      </div>
      <button type="button" onClick={() => setIdx((i) => (i + 1) % 3)} className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-full border border-border bg-card">
        <ChevronRight className="h-3.5 w-3.5" />
      </button>
    </div>
  );
}

function MpCursorDemo() {
  const [pos, setPos] = useState({ x: 80, y: 45 });
  return (
    <div
      onMouseMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        setPos({ x: e.clientX - r.left, y: e.clientY - r.top });
      }}
      className="relative flex h-[108px] w-full items-center justify-center overflow-hidden rounded-xl border border-border bg-card text-[11px] text-muted-foreground"
    >
      Move cursor inside
      <motion.span
        animate={{ x: pos.x - 16, y: pos.y - 12 }}
        transition={{ type: "spring", stiffness: 420, damping: 28 }}
        className="pointer-events-none absolute top-0 left-0 rounded-full bg-brand px-2 py-0.5 font-mono text-[9px] text-white shadow"
      >
        View
      </motion.span>
    </div>
  );
}

function MpDialogDemo() {
  const [open, setOpen] = useState(false);
  return (
    <div className="relative flex min-h-[100px] w-full items-center justify-center">
      <button type="button" onClick={() => setOpen(true)} className="cursor-pointer rounded-lg border border-border bg-card px-3.5 py-1.5 text-[12px] font-medium hover:border-brand/40">
        Open Motion Dialog
      </button>
      <AnimatePresence>
        {open && (
          <motion.div initial={{ opacity: 0, scale: 0.94 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.94 }} className="absolute inset-0 z-10 flex items-center justify-between rounded-xl border border-border bg-card px-4 shadow-lg">
            <span className="text-[12px] font-medium">Motion Dialog Ready</span>
            <button type="button" onClick={() => setOpen(false)} className="cursor-pointer text-muted-foreground hover:text-foreground"><X className="h-3.5 w-3.5" /></button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function MpDisclosureDemo() {
  const [open, setOpen] = useState(true);
  return (
    <div className="w-full rounded-xl border border-border bg-card p-3 text-left">
      <button type="button" onClick={() => setOpen((v) => !v)} className="flex w-full cursor-pointer items-center justify-between text-[12px] font-medium">
        <span>Reveal Architecture</span>
        <ChevronDown className={`h-3.5 w-3.5 transition-transform ${open ? "rotate-180" : ""}`} />
      </button>
      {open && <p className="mt-1.5 text-[11px] text-muted-foreground">Height-animated disclosure with smooth opacity transition.</p>}
    </div>
  );
}

function MpDragDemo() {
  return (
    <div className="flex h-[104px] w-full items-center justify-center overflow-hidden rounded-xl border border-dashed border-border bg-background/60">
      <motion.div
        drag
        dragConstraints={{ left: -60, right: 60, top: -20, bottom: 20 }}
        whileDrag={{ scale: 1.06 }}
        className="flex cursor-grab items-center gap-1.5 rounded-lg border border-brand/30 bg-card px-3.5 py-2 text-[11px] font-medium shadow-sm active:cursor-grabbing"
      >
        <GripHorizontal className="h-3.5 w-3.5 text-brand" /> Drag me
      </motion.div>
    </div>
  );
}

function MpPopoverDemo() {
  const [open, setOpen] = useState(true);
  return (
    <div className="w-full space-y-1.5 text-center">
      <button type="button" onClick={() => setOpen((v) => !v)} className="cursor-pointer rounded-lg border border-border bg-card px-3 py-1 text-[11px] font-medium">
        Add Note
      </button>
      {open && (
        <motion.div initial={{ opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }} className="mx-auto max-w-[210px] rounded-lg border border-border bg-card p-2 text-left text-[11px] shadow">
          Quick popover note with spring reveal.
        </motion.div>
      )}
    </div>
  );
}

function MpProgressiveBlurDemo() {
  return (
    <div className="relative flex h-[104px] w-full items-end overflow-hidden rounded-xl border border-border bg-gradient-to-br from-brand/25 via-sky-400/15 to-card p-3">
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-background/90 to-transparent backdrop-blur-sm" />
      <span className="relative z-10 text-[12px] font-medium">Progressive Edge Blur</span>
    </div>
  );
}

function MpScrollProgressDemo() {
  const [pct, setPct] = useState(62);
  return (
    <div className="w-full space-y-2 rounded-xl border border-border bg-card p-3">
      <div className="h-1.5 w-full overflow-hidden rounded-full bg-muted">
        <motion.div animate={{ width: `${pct}%` }} className="h-full rounded-full bg-brand" />
      </div>
      <input type="range" min={5} max={100} value={pct} onChange={(e) => setPct(Number(e.target.value))} className="w-full cursor-pointer accent-brand" />
    </div>
  );
}

function MpSegmentedControlDemo() {
  const [val, setVal] = useState("Auto");
  return (
    <div className="inline-flex rounded-lg border border-border bg-card p-1">
      {["Light", "Dark", "Auto"].map((o) => (
        <button key={o} type="button" onClick={() => setVal(o)} className="relative cursor-pointer rounded-md px-3 py-1 text-[11px] font-medium">
          {val === o && <motion.span layoutId="mp-seg-pill" className="absolute inset-0 rounded-md bg-brand" transition={{ type: "spring", stiffness: 380, damping: 28 }} />}
          <span className={`relative z-10 ${val === o ? "text-white" : "text-muted-foreground"}`}>{o}</span>
        </button>
      ))}
    </div>
  );
}

function MpTextLoopDemo() {
  const words = ["Design Engineers", "AI Developers", "Product Teams"];
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((n) => (n + 1) % words.length), 1800);
    return () => clearInterval(t);
  }, []);
  return (
    <div className="text-[13px] font-medium">
      Built for{" "}
      <AnimatePresence mode="wait">
        <motion.span key={words[i]} initial={{ y: 8, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -8, opacity: 0 }} className="inline-block text-brand">
          {words[i]}
        </motion.span>
      </AnimatePresence>
    </div>
  );
}

function MpTextMorphDemo() {
  const [toggle, setToggle] = useState(false);
  return (
    <button type="button" onClick={() => setToggle((v) => !v)} className="cursor-pointer rounded-lg border border-border bg-card px-4 py-2 text-[13px] font-medium">
      <AnimatePresence mode="wait">
        <motion.span key={String(toggle)} initial={{ opacity: 0, filter: "blur(3px)" }} animate={{ opacity: 1, filter: "blur(0px)" }} exit={{ opacity: 0, filter: "blur(3px)" }}>
          {toggle ? "Copied to Clipboard" : "Copy Prompt"}
        </motion.span>
      </AnimatePresence>
    </button>
  );
}

function MpTextShufflerDemo() {
  const word = "MOTION-PRIMITIVES";
  const [out, setOut] = useState(word);
  const run = () => {
    const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
    let step = 0;
    const id = setInterval(() => {
      step++;
      setOut(word.split("").map((c, idx) => (idx < step ? c : chars[Math.floor(Math.random() * chars.length)])).join(""));
      if (step >= word.length) clearInterval(id);
    }, 30);
  };
  return (
    <button type="button" onClick={run} onMouseEnter={run} className="cursor-pointer font-mono text-[13px] font-semibold tracking-wider text-brand">
      {out}
    </button>
  );
}

function MpToolbarDemo() {
  const [active, setActive] = useState("bold");
  return (
    <div className="inline-flex items-center gap-1 rounded-xl border border-border bg-card p-1.5 shadow-sm">
      {[
        { id: "bold", icon: Bold },
        { id: "italic", icon: Italic },
        { id: "code", icon: Code },
      ].map((b) => (
        <button key={b.id} type="button" onClick={() => setActive(b.id)} className={`flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg ${active === b.id ? "bg-brand text-white" : "text-muted-foreground hover:bg-muted"}`}>
          <b.icon className="h-3.5 w-3.5" />
        </button>
      ))}
    </div>
  );
}

function MpTooltipDemo() {
  const [show, setShow] = useState(true);
  return (
    <div className="flex flex-col items-center gap-1.5">
      {show && <motion.span initial={{ opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }} className="rounded-md bg-foreground px-2.5 py-1 font-mono text-[10px] text-background">Spring Tooltip</motion.span>}
      <button type="button" onClick={() => setShow((v) => !v)} className="cursor-pointer rounded-lg border border-border bg-card px-3 py-1 text-[11px] font-medium">Toggle</button>
    </div>
  );
}

function MpTransitionPanelDemo() {
  const [step, setStep] = useState(0);
  const panels = ["Step 1 · Pick Components", "Step 2 · Choose Style", "Step 3 · Export UI-SPEC"];
  return (
    <div className="w-full space-y-2 rounded-xl border border-border bg-card p-3">
      <div className="flex gap-1">
        {panels.map((_, i) => (
          <button key={i} type="button" onClick={() => setStep(i)} className={`flex-1 cursor-pointer rounded py-1 font-mono text-[10px] ${step === i ? "bg-brand text-white" : "bg-muted text-muted-foreground"}`}>
            0{i + 1}
          </button>
        ))}
      </div>
      <AnimatePresence mode="wait">
        <motion.div key={step} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} className="py-1 text-[12px] font-medium">
          {panels[step]}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

/* === Kokonut UI (16 remaining -> 18/18 = 100% Live) === */
function KokonutAiSearchDemo() {
  const [web, setWeb] = useState(true);
  const [q, setQ] = useState("");
  return (
    <div className="w-full space-y-2 rounded-xl border border-border bg-card p-2.5">
      <div className="flex items-center gap-2">
        <Search className="h-3.5 w-3.5 text-muted-foreground" />
        <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search with AI..." className="flex-1 bg-transparent text-[12px] outline-none" />
      </div>
      <div className="flex items-center justify-between pt-1 border-t border-border/60">
        <button type="button" onClick={() => setWeb((v) => !v)} className={`cursor-pointer rounded-full px-2.5 py-0.5 font-mono text-[10px] ${web ? "bg-brand/15 text-brand" : "bg-muted text-muted-foreground"}`}>
          Web Search {web ? "ON" : "OFF"}
        </button>
        <span className="font-mono text-[10px] text-muted-foreground">Claude 4</span>
      </div>
    </div>
  );
}

function KokonutAiLoadingDemo() {
  return (
    <div className="inline-flex items-center gap-2 rounded-full border border-brand/25 bg-brand/[0.06] px-4 py-1.5 text-[12px] text-brand">
      <Loader2 className="h-3.5 w-3.5 animate-spin" />
      <span>Reasoning through layout tokens...</span>
    </div>
  );
}

function KokonutBentoProfileDemo() {
  return (
    <div className="flex w-full items-center gap-3 rounded-xl border border-border bg-card p-3.5 text-left">
      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand text-[13px] font-bold text-white">K</span>
      <div className="min-w-0 flex-1">
        <div className="text-[12px] font-semibold">Kokonut Studio</div>
        <div className="text-[10px] text-muted-foreground">Design Engineer · 18 MIT Components</div>
      </div>
      <span className="rounded-md bg-emerald-500/15 px-2 py-0.5 font-mono text-[10px] text-emerald-600 dark:text-emerald-400">Open</span>
    </div>
  );
}

function KokonutCardSwipeDemo() {
  const [i, setI] = useState(0);
  const cards = ["Swipe Card #1", "Swipe Card #2", "Swipe Card #3"];
  return (
    <button type="button" onClick={() => setI((n) => (n + 1) % cards.length)} className="w-full cursor-pointer rounded-xl border border-border bg-card p-4 text-center shadow-sm transition-transform hover:-translate-y-0.5">
      <div className="text-[13px] font-medium">{cards[i]}</div>
      <div className="mt-1 font-mono text-[10px] text-muted-foreground">Click to swipe next →</div>
    </button>
  );
}

function KokonutPricingCardsDemo() {
  return (
    <div className="grid w-full grid-cols-2 gap-2.5 text-left">
      <div className="rounded-xl border border-border bg-card p-3">
        <div className="text-[11px] text-muted-foreground">Free</div>
        <div className="mt-1 font-mono text-[18px] font-semibold">$0</div>
      </div>
      <div className="rounded-xl border border-brand bg-brand/[0.04] p-3">
        <div className="text-[11px] font-medium text-brand">Pro</div>
        <div className="mt-1 font-mono text-[18px] font-semibold">$24</div>
      </div>
    </div>
  );
}

function KokonutActionMenuDemo() {
  const [selected, setSelected] = useState("Edit");
  return (
    <div className="w-full rounded-xl border border-border bg-card p-1.5 text-[11px]">
      {["Edit", "Duplicate", "Share Link"].map((a) => (
        <button key={a} type="button" onClick={() => setSelected(a)} className="flex w-full cursor-pointer items-center justify-between rounded-md px-2.5 py-1.5 text-left hover:bg-muted">
          <span>{a}</span>
          {selected === a && <Check className="h-3 w-3 text-brand" />}
        </button>
      ))}
    </div>
  );
}

function KokonutCurrencyDemo() {
  const [usd, setUsd] = useState(100);
  return (
    <div className="flex w-full items-center gap-2 rounded-xl border border-border bg-card p-3 font-mono text-[12px]">
      <input type="number" value={usd} onChange={(e) => setUsd(Number(e.target.value) || 0)} className="w-20 rounded border border-input bg-background px-2 py-1 text-right" />
      <span className="text-[10px] text-muted-foreground">USD</span>
      <ArrowRightLeft className="h-3.5 w-3.5 text-brand" />
      <span className="font-semibold text-foreground">{(usd * 0.92).toFixed(2)}</span>
      <span className="text-[10px] text-muted-foreground">EUR</span>
    </div>
  );
}

function KokonutStatusBadgeDemo() {
  return (
    <div className="flex flex-wrap justify-center gap-2">
      <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 font-mono text-[11px] text-emerald-600 dark:text-emerald-400">
        <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-500" /> Operational
      </span>
      <span className="inline-flex items-center gap-1.5 rounded-full border border-brand/30 bg-brand/10 px-3 py-1 font-mono text-[11px] text-brand">
        <span className="h-2 w-2 rounded-full bg-brand" /> Syncing
      </span>
    </div>
  );
}

function KokonutAvatarStackDemo() {
  return (
    <div className="flex items-center justify-center -space-x-2">
      {["JD", "AK", "ML", "+9"].map((t, i) => (
        <span key={t} className={`flex h-9 w-9 items-center justify-center rounded-full border-2 border-card font-mono text-[11px] font-semibold ${i === 3 ? "bg-muted text-foreground" : "bg-brand text-white"}`}>
          {t}
        </span>
      ))}
    </div>
  );
}

function KokonutDashboardMetricDemo() {
  return (
    <div className="w-full rounded-xl border border-border bg-card p-3.5 text-left">
      <div className="text-[11px] text-muted-foreground">Monthly Recurring Revenue</div>
      <div className="mt-1 flex items-baseline justify-between">
        <span className="font-mono text-[20px] font-semibold tabular-nums">$84,920</span>
        <span className="font-mono text-[11px] text-emerald-500">+24.8%</span>
      </div>
    </div>
  );
}

function KokonutNotificationPillDemo() {
  const [unread, setUnread] = useState(3);
  return (
    <button type="button" onClick={() => setUnread((n) => (n > 0 ? n - 1 : 3))} className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-border bg-card px-3.5 py-1.5 text-[12px] shadow-xs">
      <Bell className="h-3.5 w-3.5 text-brand" />
      <span>{unread > 0 ? `${unread} new alerts` : "All caught up"}</span>
    </button>
  );
}

function KokonutFeatureSplitDemo() {
  return (
    <div className="grid w-full grid-cols-2 gap-2.5 text-left">
      <div className="rounded-xl border border-border bg-card p-3">
        <Sparkles className="h-4 w-4 text-brand" />
        <div className="mt-1.5 text-[12px] font-semibold">AI Ready</div>
        <p className="text-[10px] text-muted-foreground">Copy-paste specs for Cursor.</p>
      </div>
      <div className="rounded-xl border border-border bg-card p-3">
        <div className="font-mono text-[10px] text-emerald-500">Zero Deps</div>
        <div className="mt-1 text-[12px] font-semibold">Fast Static</div>
        <p className="text-[10px] text-muted-foreground">Tailwind v4 + Base UI.</p>
      </div>
    </div>
  );
}

function KokonutStatsGridDemo() {
  return (
    <div className="grid w-full grid-cols-3 gap-2 text-center">
      {[
        { k: "Libraries", v: "51" },
        { k: "Live", v: "358+" },
        { k: "A11y", v: "100%" },
      ].map((s) => (
        <div key={s.k} className="rounded-lg border border-border bg-card py-2.5">
          <div className="font-mono text-[14px] font-semibold">{s.v}</div>
          <div className="text-[10px] text-muted-foreground">{s.k}</div>
        </div>
      ))}
    </div>
  );
}

function KokonutTimelineStepperDemo() {
  const [step, setStep] = useState(1);
  return (
    <div className="flex w-full items-center justify-between gap-2">
      {["Plan", "Build", "Ship"].map((s, i) => (
        <button key={s} type="button" onClick={() => setStep(i)} className="flex flex-1 cursor-pointer flex-col items-center gap-1">
          <span className={`flex h-6 w-6 items-center justify-center rounded-full font-mono text-[10px] ${i <= step ? "bg-brand text-white" : "bg-muted text-muted-foreground"}`}>
            {i + 1}
          </span>
          <span className="text-[10px] text-muted-foreground">{s}</span>
        </button>
      ))}
    </div>
  );
}

function KokonutFeedbackStarsDemo() {
  const [rating, setRating] = useState(4);
  return (
    <div className="flex items-center justify-center gap-1.5">
      {[1, 2, 3, 4, 5].map((n) => (
        <button key={n} type="button" onClick={() => setRating(n)} className="cursor-pointer p-0.5">
          <Star className={`h-5 w-5 transition-colors ${n <= rating ? "fill-amber-400 text-amber-400" : "text-muted-foreground/40"}`} />
        </button>
      ))}
    </div>
  );
}

function KokonutHeroSplitDemo() {
  return (
    <div className="grid w-full grid-cols-2 items-center gap-4 rounded-xl border border-border bg-card p-4 text-left">
      <div>
        <div className="text-[14px] font-semibold leading-snug">Ship crisp UI faster</div>
        <p className="mt-1 text-[11px] text-muted-foreground">Hand-crafted React &amp; Tailwind components.</p>
        <span className="mt-2.5 inline-block rounded-md bg-brand px-2.5 py-1 text-[11px] font-medium text-white">Start Free</span>
      </div>
      <div className="h-20 rounded-lg border border-border bg-gradient-to-br from-brand/15 to-transparent" />
    </div>
  );
}

export const WAVE2_PREVIEWS: Record<string, React.ComponentType> = {
  "motion-primitives-animated-group-demo": MpAnimatedGroupDemo,
  "motion-primitives-carousel-demo": MpCarouselDemo,
  "motion-primitives-cursor-demo": MpCursorDemo,
  "motion-primitives-dialog-demo": MpDialogDemo,
  "motion-primitives-disclosure-demo": MpDisclosureDemo,
  "motion-primitives-drag-demo": MpDragDemo,
  "motion-primitives-popover-demo": MpPopoverDemo,
  "motion-primitives-progressive-blur-demo": MpProgressiveBlurDemo,
  "motion-primitives-scroll-progress-demo": MpScrollProgressDemo,
  "motion-primitives-segmented-control-demo": MpSegmentedControlDemo,
  "motion-primitives-text-loop-demo": MpTextLoopDemo,
  "motion-primitives-text-morph-demo": MpTextMorphDemo,
  "motion-primitives-text-shuffler-demo": MpTextShufflerDemo,
  "motion-primitives-toolbar-demo": MpToolbarDemo,
  "motion-primitives-tooltip-demo": MpTooltipDemo,
  "motion-primitives-transition-panel-demo": MpTransitionPanelDemo,
  "kokonut-ai-input-search-demo": KokonutAiSearchDemo,
  "kokonut-ai-loading-indicator-demo": KokonutAiLoadingDemo,
  "kokonut-bento-profile-demo": KokonutBentoProfileDemo,
  "kokonut-card-stack-swipe-demo": KokonutCardSwipeDemo,
  "kokonut-pricing-cards-demo": KokonutPricingCardsDemo,
  "kokonut-action-menu-dropdown-demo": KokonutActionMenuDemo,
  "kokonut-currency-converter-demo": KokonutCurrencyDemo,
  "kokonut-status-badge-glow-demo": KokonutStatusBadgeDemo,
  "kokonut-avatar-stack-demo": KokonutAvatarStackDemo,
  "kokonut-dashboard-metric-demo": KokonutDashboardMetricDemo,
  "kokonut-notification-pill-demo": KokonutNotificationPillDemo,
  "kokonut-feature-split-bento-demo": KokonutFeatureSplitDemo,
  "kokonut-stats-grid-demo": KokonutStatsGridDemo,
  "kokonut-timeline-stepper-demo": KokonutTimelineStepperDemo,
  "kokonut-feedback-stars-demo": KokonutFeedbackStarsDemo,
  "kokonut-modern-hero-split-demo": KokonutHeroSplitDemo,
};
