"use client";

import React, { useState } from "react";
import {
  Check,
  ChevronDown,
  ChevronRight,
  Globe,
  Terminal,
  Sparkles,
  MessageSquare,
  Bell,
  AlertTriangle,
  Laptop,
  Tablet,
  Compass,
  Sliders,
  ArrowUpRight,
  ToggleLeft,
  ToggleRight,
} from "lucide-react";

/* ── Eldora UI Reusable Interactive Specimens ── */
function EldoraTextFx({ label, effect }: { label: string; effect: string }) {
  const [replay, setReplay] = useState(0);
  return (
    <div className="w-full max-w-[360px] rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-4 text-center space-y-2">
      <p
        key={replay}
        className="text-lg font-extrabold tracking-tight text-zinc-900 dark:text-zinc-100 transition-all duration-300"
      >
        {label}
      </p>
      <div className="flex items-center justify-center gap-2">
        <span className="text-[10px] font-mono text-zinc-500">{effect}</span>
        <button
          type="button"
          onClick={() => setReplay((r) => r + 1)}
          className="text-[10px] px-2 py-0.5 rounded bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-300 hover:bg-blue-600 hover:text-white transition-colors"
        >
          Replay
        </button>
      </div>
    </div>
  );
}

function EldoraFlipCard() {
  const [flipped, setFlipped] = useState(false);
  return (
    <button
      type="button"
      onClick={() => setFlipped((f) => !f)}
      className="w-full max-w-[300px] h-28 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-gradient-to-br from-white to-zinc-50 dark:from-zinc-900 dark:to-zinc-950 p-4 text-left transition-all hover:shadow-md"
    >
      {flipped ? (
        <div className="space-y-1">
          <span className="text-[10px] font-mono text-blue-600">BACK FACE</span>
          <p className="text-xs font-semibold text-zinc-900 dark:text-zinc-100">3D Perspective Reveal</p>
          <p className="text-[11px] text-zinc-500">Click again to flip back to front.</p>
        </div>
      ) : (
        <div className="space-y-1">
          <span className="text-[10px] font-mono text-zinc-400">FRONT FACE</span>
          <p className="text-xs font-semibold text-zinc-900 dark:text-zinc-100">Card Flip Hover</p>
          <p className="text-[11px] text-zinc-500">Click to inspect reverse side →</p>
        </div>
      )}
    </button>
  );
}

function EldoraClerkOtp() {
  const [digits, setDigits] = useState(["4", "8", "2", "9", "1", "6"]);
  return (
    <div className="w-full max-w-[320px] rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-3.5 text-center space-y-2.5">
      <p className="text-xs font-semibold text-zinc-900 dark:text-zinc-100">Verify 6-digit code</p>
      <div className="flex justify-center gap-1.5">
        {digits.map((d, i) => (
          <input
            key={i}
            maxLength={1}
            value={d}
            onChange={(e) => {
              const next = [...digits];
              next[i] = e.target.value.slice(-1);
              setDigits(next);
            }}
            className="w-8 h-9 text-center font-mono text-sm font-bold rounded-lg border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-900 focus:border-blue-500 outline-none"
          />
        ))}
      </div>
    </div>
  );
}

function EldoraGithubComments() {
  const [resolved, setResolved] = useState(false);
  return (
    <div className="w-full max-w-[360px] rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 overflow-hidden text-xs">
      <div className="px-3 py-1.5 bg-emerald-500/10 font-mono text-[10px] text-emerald-700 dark:text-emerald-300 border-b border-zinc-200 dark:border-zinc-800">
        + const cache = new Map&lt;string, UI&gt;();
      </div>
      <div className="p-3 flex items-start justify-between gap-2">
        <div className="flex items-start gap-2">
          <MessageSquare className="w-3.5 h-3.5 text-blue-500 mt-0.5" />
          <div>
            <p className="font-semibold text-zinc-900 dark:text-zinc-100">@maya-dev</p>
            <p className="text-[11px] text-zinc-500">Great memoization improvement!</p>
          </div>
        </div>
        <button
          type="button"
          onClick={() => setResolved((r) => !r)}
          className={`text-[10px] px-2 py-0.5 rounded border ${resolved ? "bg-emerald-600 text-white border-emerald-600" : "border-zinc-200 dark:border-zinc-700 text-zinc-600 dark:text-zinc-300"}`}
        >
          {resolved ? "Resolved" : "Resolve"}
        </button>
      </div>
    </div>
  );
}

function EldoraTerminal() {
  const [step, setStep] = useState(2);
  const lines = [
    "$ npx shadcn@latest add @eldora/terminal",
    "✔ Checking registry... 200 OK",
    "✔ Installed terminal.tsx (0 deps)",
  ];
  return (
    <div className="w-full max-w-[360px] rounded-xl border border-zinc-800 bg-zinc-950 p-3 text-zinc-100 font-mono text-[11px] space-y-1.5">
      <div className="flex items-center justify-between pb-1.5 border-b border-zinc-800">
        <div className="flex gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-rose-500" />
          <span className="w-2.5 h-2.5 rounded-full bg-amber-500" />
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
        </div>
        <button type="button" onClick={() => setStep((s) => (s + 1) % 3)} className="text-[9px] text-zinc-400 hover:text-white">
          Step
        </button>
      </div>
      {lines.slice(0, step + 1).map((l, i) => (
        <p key={i} className={i === 0 ? "text-blue-400" : "text-emerald-400"}>
          {l}
        </p>
      ))}
    </div>
  );
}

function EldoraTestimonial() {
  const [i, setI] = useState(0);
  const items = [
    ["“Cut our landing page ship time from 2 weeks to 1 afternoon.”", "Elena Vance · Design Lead"],
    ["“Best motion primitives with zero layout shift.”", "Marcus Wu · Staff Frontend"],
  ];
  return (
    <div className="w-full max-w-[360px] rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-3.5 space-y-2">
      <p className="text-xs italic text-zinc-700 dark:text-zinc-300">{items[i][0]}</p>
      <div className="flex items-center justify-between">
        <span className="text-[10px] font-semibold text-zinc-500">{items[i][1]}</span>
        <button type="button" onClick={() => setI((x) => (x + 1) % 2)} className="text-[10px] px-2 py-0.5 rounded bg-zinc-100 dark:bg-zinc-800">
          Next →
        </button>
      </div>
    </div>
  );
}

/* ── Origin UI Interactive Primitives ── */
function OriginCheckbox() {
  const [checked, setChecked] = useState([true, false]);
  const labels = ["Enable strict TypeScript", "Sync CSS tokens on save"];
  return (
    <div className="w-full max-w-[300px] space-y-2">
      {labels.map((l, i) => (
        <label key={l} onClick={() => setChecked((c) => c.map((v, idx) => (idx === i ? !v : v)))} className="flex items-center gap-2.5 cursor-pointer text-xs text-zinc-800 dark:text-zinc-200">
          <span className={`w-4 h-4 rounded border flex items-center justify-center ${checked[i] ? "bg-blue-600 border-blue-600 text-white" : "border-zinc-300 dark:border-zinc-700"}`}>
            {checked[i] && <Check className="w-3 h-3" />}
          </span>
          {l}
        </label>
      ))}
    </div>
  );
}

function OriginRadioGroup() {
  const [val, setVal] = useState("pro");
  return (
    <div className="w-full max-w-[320px] grid grid-cols-2 gap-2">
      {[
        ["starter", "Starter", "$0/mo"],
        ["pro", "Pro Team", "$29/mo"],
      ].map(([id, name, price]) => (
        <button
          key={id}
          type="button"
          onClick={() => setVal(id)}
          className={`rounded-xl border p-2.5 text-left transition-all ${val === id ? "border-blue-600 bg-blue-50/50 dark:bg-blue-950/30" : "border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950"}`}
        >
          <p className="text-xs font-semibold text-zinc-900 dark:text-zinc-100">{name}</p>
          <p className="text-[10px] text-zinc-500">{price}</p>
        </button>
      ))}
    </div>
  );
}

function OriginSlider() {
  const [v, setV] = useState(64);
  return (
    <div className="w-full max-w-[320px] space-y-1.5">
      <div className="flex justify-between text-xs">
        <span className="font-medium text-zinc-700 dark:text-zinc-300">Border Radius</span>
        <span className="font-mono text-blue-600">{v}%</span>
      </div>
      <input type="range" min={0} max={100} value={v} onChange={(e) => setV(Number(e.target.value))} className="w-full accent-blue-600" />
    </div>
  );
}

function OriginStepper() {
  const [step, setStep] = useState(2);
  const steps = ["Account", "Workspace", "Deploy"];
  return (
    <div className="w-full max-w-[360px] space-y-2.5">
      <div className="flex items-center justify-between">
        {steps.map((s, idx) => {
          const n = idx + 1;
          const active = n <= step;
          return (
            <button key={s} type="button" onClick={() => setStep(n)} className="flex items-center gap-1.5">
              <span className={`w-6 h-6 rounded-full text-[11px] font-bold flex items-center justify-center ${active ? "bg-blue-600 text-white" : "bg-zinc-100 dark:bg-zinc-800 text-zinc-500"}`}>
                {n < step ? <Check className="w-3.5 h-3.5" /> : n}
              </span>
              <span className={`text-[11px] font-medium ${active ? "text-zinc-900 dark:text-zinc-100" : "text-zinc-400"}`}>{s}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

function OriginToggle() {
  const [on, setOn] = useState(true);
  return (
    <button
      type="button"
      onClick={() => setOn((o) => !o)}
      className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl border text-xs font-medium transition-colors ${on ? "border-blue-600 bg-blue-600 text-white" : "border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-950 text-zinc-700 dark:text-zinc-300"}`}
    >
      {on ? <ToggleRight className="w-4 h-4" /> : <ToggleLeft className="w-4 h-4" />}
      Auto-Sync {on ? "Enabled" : "Paused"}
    </button>
  );
}

function OriginProgress() {
  const [pct, setPct] = useState(72);
  return (
    <div className="w-full max-w-[320px] space-y-2">
      <div className="flex justify-between text-xs">
        <span className="font-medium text-zinc-700 dark:text-zinc-300">Uploading bundle</span>
        <span className="font-mono text-blue-600">{pct}%</span>
      </div>
      <div className="h-2 rounded-full bg-zinc-100 dark:bg-zinc-800 overflow-hidden">
        <div style={{ width: `${pct}%` }} className="h-full bg-blue-600 rounded-full transition-all" />
      </div>
      <div className="flex gap-1.5">
        {[25, 72, 100].map((p) => (
          <button key={p} type="button" onClick={() => setPct(p)} className="text-[10px] px-2 py-0.5 rounded bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-300">
            {p}%
          </button>
        ))}
      </div>
    </div>
  );
}

function OriginAccordion() {
  const [open, setOpen] = useState(0);
  return (
    <div className="w-full max-w-[340px] rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 divide-y divide-zinc-200 dark:divide-zinc-800">
      {["Copy-paste Origin UI", "Full keyboard accessibility"].map((t, i) => (
        <div key={t}>
          <button type="button" onClick={() => setOpen(open === i ? -1 : i)} className="w-full flex items-center justify-between px-3 py-2 text-xs font-medium">
            {t}
            <ChevronDown className={`w-3.5 h-3.5 transition-transform ${open === i ? "rotate-180" : ""}`} />
          </button>
          {open === i && <p className="px-3 pb-2.5 text-[11px] text-zinc-500">Zero extra runtime overhead with clean Radix primitives.</p>}
        </div>
      ))}
    </div>
  );
}

function OriginSelect() {
  const [v, setV] = useState("Next.js 16");
  return (
    <div className="w-full max-w-[260px] space-y-1">
      <label className="text-[10px] font-medium text-zinc-500">Framework</label>
      <select
        value={v}
        onChange={(e) => setV(e.target.value)}
        className="w-full rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-2.5 py-1.5 text-xs outline-none focus:border-blue-500"
      >
        <option>Next.js 16</option>
        <option>Vite + React 19</option>
        <option>Remix / React Router</option>
      </select>
    </div>
  );
}

function OriginTabs() {
  const [t, setT] = useState("Overview");
  return (
    <div className="w-full max-w-[340px] space-y-2">
      <div className="flex gap-1 border-b border-zinc-200 dark:border-zinc-800">
        {["Overview", "Security", "Billing"].map((tab) => (
          <button
            key={tab}
            type="button"
            onClick={() => setT(tab)}
            className={`px-3 py-1.5 text-xs font-medium border-b-2 transition-colors ${t === tab ? "border-blue-600 text-blue-600" : "border-transparent text-zinc-500"}`}
          >
            {tab}
          </button>
        ))}
      </div>
      <p className="text-xs text-zinc-600 dark:text-zinc-400">Active panel: {t} configuration.</p>
    </div>
  );
}

function OriginPagination() {
  const [p, setP] = useState(1);
  return (
    <div className="flex items-center gap-1">
      {[1, 2, 3, 4].map((n) => (
        <button key={n} type="button" onClick={() => setP(n)} className={`w-7 h-7 rounded-lg text-xs font-medium ${p === n ? "bg-zinc-900 dark:bg-white text-white dark:text-zinc-900" : "border border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400"}`}>
          {n}
        </button>
      ))}
    </div>
  );
}

export const WAVE8_PREVIEWS: Record<string, () => React.ReactNode> = {
  // Eldora UI (32)
  "eldora-animated-badge-demo": () => (
    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-blue-500/30 bg-blue-500/10 text-xs font-medium text-blue-600 dark:text-blue-400">
      <Sparkles className="w-3.5 h-3.5" /> Eldora v2.4 Shipped <ArrowUpRight className="w-3 h-3" />
    </span>
  ),
  "eldora-animated-frameworks-demo": () => (
    <div className="flex items-center gap-2">
      {["Next.js", "React", "Tailwind", "Motion"].map((f) => (
        <span key={f} className="px-2.5 py-1.5 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 text-xs font-semibold">
          {f}
        </span>
      ))}
    </div>
  ),
  "eldora-animated-list-demo": () => (
    <div className="w-full max-w-[320px] space-y-1.5">
      {["Payment received · $240", "New user joined · @kyle", "Build #892 deployed"].map((e) => (
        <div key={e} className="flex items-center gap-2 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2 text-xs">
          <Bell className="w-3.5 h-3.5 text-blue-500" />
          <span>{e}</span>
        </div>
      ))}
    </div>
  ),
  "eldora-animated-shiny-button-demo": () => (
    <button type="button" className="px-4 py-2 rounded-xl bg-gradient-to-r from-zinc-900 via-blue-700 to-zinc-900 text-white text-xs font-semibold shadow hover:opacity-95">
      ✨ Shiny Action Button
    </button>
  ),
  "eldora-blur-in-text-demo": () => <EldoraTextFx label="Blur In Reveal" effect="filter: blur(8px) → 0" />,
  "eldora-card-flip-hover-demo": () => <EldoraFlipCard />,
  "eldora-clerk-otp-demo": () => <EldoraClerkOtp />,
  "eldora-cobe-globe-demo": () => (
    <div className="flex items-center gap-3 rounded-xl border border-zinc-800 bg-zinc-950 px-4 py-3 text-white">
      <Globe className="w-9 h-9 text-blue-400 animate-spin" style={{ animationDuration: "16s" }} />
      <div>
        <p className="text-xs font-semibold">Cobe WebGL Globe</p>
        <p className="text-[10px] text-zinc-400">60fps · 18 global markers</p>
      </div>
    </div>
  ),
  "eldora-dock-text-demo": () => <EldoraTextFx label="Dock Magnify Text" effect="spring scale per glyph" />,
  "eldora-fade-text-demo": () => <EldoraTextFx label="Smooth Fade Text" effect="opacity + translateY" />,
  "eldora-font-weight-text-demo": () => <EldoraTextFx label="Variable Font Weight" effect="wght 300 → 800" />,
  "eldora-github-inline-comments-demo": () => <EldoraGithubComments />,
  "eldora-gradual-spacing-text-demo": () => <EldoraTextFx label="GRADUAL SPACING" effect="letter-spacing expand" />,
  "eldora-grid-demo": () => (
    <div className="w-full max-w-[340px] h-24 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-[linear-gradient(to_right,#80808018_1px,transparent_1px),linear-gradient(to_bottom,#80808018_1px,transparent_1px)] bg-[size:18px_18px] flex items-center justify-center">
      <span className="px-2.5 py-1 rounded-md bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 text-xs font-semibold">Interactive Grid</span>
    </div>
  ),
  "eldora-hacker-background-demo": () => (
    <div className="w-full max-w-[340px] h-24 rounded-xl border border-emerald-900/60 bg-zinc-950 p-3 font-mono text-[10px] text-emerald-400/80 overflow-hidden">
      01001101 01100001 01110100 01110010 01101001 01111000<br />
      &gt; MATRIX STREAM ACTIVE · 60FPS<br />
      10110010 11001010 00110101 01011001
    </div>
  ),
  "eldora-integrations-demo": () => (
    <div className="flex items-center gap-2">
      {["GitHub", "Slack", "Linear", "Figma"].map((a) => (
        <div key={a} className="px-2.5 py-2 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 text-[11px] font-semibold">
          {a}
        </div>
      ))}
    </div>
  ),
  "eldora-ipad-demo": () => (
    <div className="w-full max-w-[300px] rounded-2xl border-4 border-zinc-800 bg-white dark:bg-zinc-950 p-3 flex items-center gap-2.5">
      <Tablet className="w-6 h-6 text-blue-600 shrink-0" />
      <div>
        <p className="text-xs font-semibold">iPad Pro Frame</p>
        <p className="text-[10px] text-zinc-500">Landscape 4:3 device mockup</p>
      </div>
    </div>
  ),
  "eldora-letter-pull-up-text-demo": () => <EldoraTextFx label="Letter Pull Up" effect="staggered glyph rise" />,
  "eldora-live-button-demo": () => (
    <button type="button" className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-emerald-500/40 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 text-xs font-semibold">
      <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" /> Live Preview Ready
    </button>
  ),
  "eldora-logo-timeline-demo": () => (
    <div className="flex items-center gap-3 text-xs font-semibold text-zinc-600 dark:text-zinc-300">
      <span>2024 · v1</span>
      <span className="h-px w-8 bg-zinc-300 dark:bg-zinc-700" />
      <span className="text-blue-600">2025 · v2</span>
      <span className="h-px w-8 bg-zinc-300 dark:bg-zinc-700" />
      <span>2026 · AI</span>
    </div>
  ),
  "eldora-macbook-pro-demo": () => (
    <div className="w-full max-w-[320px] rounded-xl border-4 border-zinc-800 bg-zinc-950 text-white p-3 flex items-center gap-3">
      <Laptop className="w-6 h-6 text-blue-400 shrink-0" />
      <div>
        <p className="text-xs font-semibold">MacBook Pro Shell</p>
        <p className="text-[10px] text-zinc-400">Retina bezel + notch mockup</p>
      </div>
    </div>
  ),
  "eldora-map-demo": () => (
    <div className="w-full max-w-[340px] h-24 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-blue-50/40 dark:bg-zinc-950 flex items-center justify-center gap-2">
      <Compass className="w-5 h-5 text-blue-600" />
      <span className="text-xs font-semibold text-zinc-800 dark:text-zinc-200">Interactive Dotted World Map</span>
    </div>
  ),
  "eldora-multi-direction-slide-text-demo": () => <EldoraTextFx label="Multi-Direction Slide" effect="opposing x-axis entrance" />,
  "eldora-novatrix-background-demo": () => (
    <div className="w-full max-w-[340px] h-24 rounded-xl bg-gradient-to-tr from-blue-600 via-indigo-600 to-cyan-500 flex items-center justify-center text-white text-xs font-bold">
      Novatrix Fluid Shader
    </div>
  ),
  "eldora-photon-beam-demo": () => (
    <div className="w-full max-w-[340px] h-20 rounded-xl border border-zinc-800 bg-zinc-950 flex items-center justify-center relative overflow-hidden">
      <div className="h-0.5 w-3/4 bg-gradient-to-r from-transparent via-blue-400 to-transparent" />
      <span className="absolute text-[11px] font-semibold text-white">Photon Beam</span>
    </div>
  ),
  "eldora-safari-browser-demo": () => (
    <div className="w-full max-w-[340px] rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 overflow-hidden">
      <div className="px-3 py-1.5 bg-zinc-100 dark:bg-zinc-900 flex items-center gap-2 text-[10px] text-zinc-500">
        <span className="w-2 h-2 rounded-full bg-rose-400" />
        <span className="w-2 h-2 rounded-full bg-amber-400" />
        <span className="w-2 h-2 rounded-full bg-emerald-400" />
        <span className="ml-2 flex-1 rounded bg-white dark:bg-zinc-800 px-2 py-0.5 text-center">eldoraui.site</span>
      </div>
      <div className="p-3 text-center text-xs font-medium text-zinc-700 dark:text-zinc-300">Safari Browser Mockup</div>
    </div>
  ),
  "eldora-scale-letter-text-demo": () => <EldoraTextFx label="Scale Letter Text" effect="per-character scale spring" />,
  "eldora-seperate-away-text-demo": () => <EldoraTextFx label="Separate Away" effect="split headline motion" />,
  "eldora-terminal-demo": () => <EldoraTerminal />,
  "eldora-testimonal-slider-demo": () => <EldoraTestimonial />,
  "eldora-wavy-text-demo": () => <EldoraTextFx label="Wavy Kinetic Text" effect="sine wave oscillation" />,
  "eldora-word-pull-up-text-demo": () => <EldoraTextFx label="Word Pull Up" effect="staggered word mask" />,

  // Origin UI (32)
  "origin-ui-accordion-demo": () => <OriginAccordion />,
  "origin-ui-alert-demo": () => (
    <div className="w-full max-w-[340px] rounded-xl border border-amber-300/60 bg-amber-50/70 dark:bg-amber-950/30 p-3 flex items-center gap-2.5 text-xs text-amber-900 dark:text-amber-200">
      <AlertTriangle className="w-4 h-4 shrink-0" />
      <span>API key expires in 3 days. Rotate now.</span>
    </div>
  ),
  "origin-ui-alert-dialog-demo": () => (
    <div className="w-full max-w-[320px] rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-3.5 space-y-2.5 shadow-sm">
      <p className="text-xs font-semibold text-zinc-900 dark:text-zinc-100">Delete workspace?</p>
      <p className="text-[11px] text-zinc-500">This action cannot be undone.</p>
      <div className="flex justify-end gap-1.5">
        <span className="px-2.5 py-1 rounded-md border border-zinc-200 dark:border-zinc-700 text-[10px]">Cancel</span>
        <span className="px-2.5 py-1 rounded-md bg-rose-600 text-white text-[10px] font-medium">Delete</span>
      </div>
    </div>
  ),
  "origin-ui-avatar-demo": () => (
    <div className="flex items-center -space-x-2">
      {["AK", "MJ", "SL", "+5"].map((t, i) => (
        <span key={t} className={`w-9 h-9 rounded-full border-2 border-white dark:border-zinc-950 flex items-center justify-center text-xs font-bold ${i === 3 ? "bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-300" : "bg-blue-600 text-white"}`}>
          {t}
        </span>
      ))}
    </div>
  ),
  "origin-ui-badge-demo": () => (
    <div className="flex flex-wrap gap-1.5">
      <span className="px-2.5 py-0.5 rounded-full bg-blue-600 text-white text-[11px] font-medium">Published</span>
      <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 text-[11px] font-medium">Verified</span>
      <span className="px-2.5 py-0.5 rounded-full border border-zinc-200 dark:border-zinc-700 text-[11px] font-medium">v2.0</span>
    </div>
  ),
  "origin-ui-breadcrumb-demo": () => (
    <nav className="flex items-center gap-1 text-xs text-zinc-500">
      <span>Home</span>
      <ChevronRight className="w-3.5 h-3.5" />
      <span>Components</span>
      <ChevronRight className="w-3.5 h-3.5" />
      <span className="font-semibold text-zinc-900 dark:text-zinc-100">Breadcrumb</span>
    </nav>
  ),
  "origin-ui-button-demo": () => (
    <div className="flex gap-2">
      <button type="button" className="px-3.5 py-1.5 rounded-lg bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 text-xs font-semibold">Primary</button>
      <button type="button" className="px-3.5 py-1.5 rounded-lg border border-zinc-200 dark:border-zinc-700 text-xs font-medium">Outline</button>
    </div>
  ),
  "origin-ui-checkbox-demo": () => <OriginCheckbox />,
  "origin-ui-collapsible-demo": () => <OriginAccordion />,
  "origin-ui-dialog-demo": () => (
    <div className="w-full max-w-[320px] rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-3.5 shadow-sm space-y-2">
      <p className="text-xs font-semibold">Invite Member</p>
      <input defaultValue="team@acme.dev" className="w-full rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 px-2.5 py-1.5 text-xs" />
    </div>
  ),
  "origin-ui-drawer-demo": () => (
    <div className="w-full max-w-[320px] rounded-t-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-3.5 space-y-2 shadow-md">
      <div className="w-10 h-1 rounded-full bg-zinc-300 dark:bg-zinc-700 mx-auto" />
      <p className="text-xs font-semibold text-center">Bottom Sheet Drawer</p>
      <p className="text-[11px] text-zinc-500 text-center">Swipe down or tap backdrop to close</p>
    </div>
  ),
  "origin-ui-dropdown-menu-demo": () => <OriginSelect />,
  "origin-ui-input-demo": () => (
    <div className="w-full max-w-[280px] space-y-1">
      <label className="text-[10px] font-medium text-zinc-500">Workspace URL</label>
      <div className="flex rounded-lg border border-zinc-200 dark:border-zinc-800 overflow-hidden">
        <span className="px-2.5 py-1.5 bg-zinc-50 dark:bg-zinc-900 text-[11px] text-zinc-500 border-r border-zinc-200 dark:border-zinc-800">https://</span>
        <input defaultValue="shadcn-hub.dev" className="flex-1 bg-white dark:bg-zinc-950 px-2.5 py-1.5 text-xs outline-none" />
      </div>
    </div>
  ),
  "origin-ui-input-otp-demo": () => <EldoraClerkOtp />,
  "origin-ui-label-demo": () => (
    <div className="w-full max-w-[280px] space-y-1">
      <label className="text-xs font-semibold text-zinc-900 dark:text-zinc-100">
        API Token <span className="text-rose-500">*</span>
      </label>
      <input defaultValue="sk_live_98a7c..." className="w-full rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-2.5 py-1.5 text-xs font-mono" />
    </div>
  ),
  "origin-ui-pagination-demo": () => <OriginPagination />,
  "origin-ui-popover-demo": () => (
    <div className="w-full max-w-[260px] rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-3 shadow-md space-y-1.5">
      <p className="text-xs font-semibold flex items-center gap-1.5"><Sliders className="w-3.5 h-3.5 text-blue-600" /> Dimensions</p>
      <div className="flex justify-between text-[11px] text-zinc-500"><span>Width</span><span className="font-mono text-zinc-900 dark:text-zinc-100">320px</span></div>
    </div>
  ),
  "origin-ui-progress-demo": () => <OriginProgress />,
  "origin-ui-radio-group-demo": () => <OriginRadioGroup />,
  "origin-ui-select-demo": () => <OriginSelect />,
  "origin-ui-separator-demo": () => (
    <div className="w-full max-w-[300px] space-y-2 text-xs">
      <p className="font-semibold">Origin UI Primitives</p>
      <div className="h-px bg-zinc-200 dark:bg-zinc-800" />
      <div className="flex items-center gap-3 text-[11px] text-zinc-500">
        <span>Docs</span><span className="h-3 w-px bg-zinc-200 dark:bg-zinc-800" /><span>Source</span><span className="h-3 w-px bg-zinc-200 dark:bg-zinc-800" /><span>CLI</span>
      </div>
    </div>
  ),
  "origin-ui-sheet-demo": () => (
    <div className="w-full max-w-[320px] rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 flex overflow-hidden h-24">
      <div className="flex-1 bg-zinc-100/70 dark:bg-zinc-900/50" />
      <div className="w-40 border-l border-zinc-200 dark:border-zinc-800 p-2.5 space-y-1">
        <p className="text-xs font-semibold">Side Sheet</p>
        <p className="text-[10px] text-zinc-500">Slide-over panel</p>
      </div>
    </div>
  ),
  "origin-ui-skeleton-demo": () => (
    <div className="w-full max-w-[300px] space-y-2">
      <div className="h-3 w-2/3 rounded bg-zinc-200 dark:bg-zinc-800 animate-pulse" />
      <div className="h-2.5 w-full rounded bg-zinc-100 dark:bg-zinc-900 animate-pulse" />
    </div>
  ),
  "origin-ui-slider-demo": () => <OriginSlider />,
  "origin-ui-table-demo": () => (
    <div className="w-full max-w-[340px] rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 overflow-hidden text-xs">
      <div className="grid grid-cols-3 px-3 py-1.5 bg-zinc-50 dark:bg-zinc-900 text-[10px] font-semibold text-zinc-500">
        <span>Package</span><span>Version</span><span className="text-right">Status</span>
      </div>
      <div className="grid grid-cols-3 px-3 py-2 border-t border-zinc-100 dark:border-zinc-900">
        <span className="font-medium">@origin/ui</span><span className="font-mono text-zinc-500">2.4.1</span><span className="text-right text-emerald-600">Stable</span>
      </div>
    </div>
  ),
  "origin-ui-tabs-demo": () => <OriginTabs />,
  "origin-ui-textarea-demo": () => (
    <div className="w-full max-w-[300px] space-y-1">
      <label className="text-[10px] font-medium text-zinc-500">Release Notes</label>
      <textarea rows={2} defaultValue="Added keyboard focus ring tokens." className="w-full rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-2 text-xs outline-none focus:border-blue-500" />
    </div>
  ),
  "origin-ui-tooltip-demo": () => (
    <div className="flex flex-col items-center gap-1.5">
      <span className="px-2 py-0.5 rounded bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-900 text-[10px]">Accessible Tooltip</span>
      <span className="px-3 py-1 rounded-lg border border-zinc-200 dark:border-zinc-800 text-xs">Hover Target</span>
    </div>
  ),
  "origin-ui-pricing-table-demo": () => (
    <div className="w-full max-w-[340px] grid grid-cols-2 gap-2">
      <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-2.5">
        <p className="text-[10px] text-zinc-500">Free</p>
        <p className="text-base font-bold">$0</p>
      </div>
      <div className="rounded-xl border border-blue-600 bg-blue-50/40 dark:bg-blue-950/30 p-2.5">
        <p className="text-[10px] text-blue-600 font-semibold">Pro</p>
        <p className="text-base font-bold">$19</p>
      </div>
    </div>
  ),
  "origin-ui-metric-card-demo": () => (
    <div className="w-full max-w-[260px] rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-3">
      <p className="text-[10px] text-zinc-500">Monthly Active Devs</p>
      <div className="flex items-baseline justify-between mt-1">
        <span className="text-xl font-bold">42,890</span>
        <span className="text-[11px] font-mono text-emerald-600">+18.4%</span>
      </div>
    </div>
  ),
  "origin-ui-stepper-demo": () => <OriginStepper />,
  "origin-ui-toggle-demo": () => <OriginToggle />,
};
