"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowRight,
  ChevronDown,
  ShoppingCart,
  Check,
  Search,
  Sparkles,
  Volume2,
  Layers,
  Send,
  Star,
  Cpu,
  Play,
  Mail,
} from "lucide-react";

/* === Tailark (12/12 = 100% Live) === */
function TailarkHeroMeshDemo() {
  return (
    <div className="relative w-full overflow-hidden rounded-xl border border-border bg-gradient-to-br from-brand/15 via-card to-sky-500/10 p-5 text-center">
      <span className="rounded-full border border-brand/25 bg-brand/10 px-2.5 py-0.5 font-mono text-[10px] text-brand">Tailark Blocks</span>
      <div className="mt-2 text-[16px] font-semibold tracking-tight">Modern Marketing Blocks for shadcn/ui</div>
      <p className="mx-auto mt-1 max-w-md text-[11px] text-muted-foreground">Clean, responsive sections built on Tailwind v4 tokens.</p>
      <div className="mt-3 flex justify-center gap-2">
        <span className="rounded-lg bg-brand px-3 py-1.5 text-[11px] font-medium text-white">Start Building</span>
        <span className="rounded-lg border border-border bg-card px-3 py-1.5 text-[11px]">Live Demo</span>
      </div>
    </div>
  );
}

function TailarkFeatureBentoDemo() {
  return (
    <div className="grid w-full grid-cols-3 gap-2.5 text-left">
      <div className="col-span-2 rounded-xl border border-border bg-card p-3.5">
        <div className="text-[12px] font-semibold">Composable Architecture</div>
        <p className="mt-1 text-[11px] text-muted-foreground">Drop-in marketing blocks with zero external runtime overhead.</p>
      </div>
      <div className="rounded-xl border border-border bg-brand/10 p-3.5">
        <div className="font-mono text-[16px] font-bold text-brand">12+</div>
        <div className="text-[10px] text-muted-foreground">Categories</div>
      </div>
    </div>
  );
}

function TailarkPricingMatrixDemo() {
  const [yearly, setYearly] = useState(true);
  return (
    <div className="w-full space-y-2.5 rounded-xl border border-border bg-card p-3.5">
      <div className="flex items-center justify-between">
        <span className="text-[12px] font-semibold">Tailark Plans</span>
        <button type="button" onClick={() => setYearly((v) => !v)} className="cursor-pointer rounded-full border border-border px-2 py-0.5 font-mono text-[10px] text-brand">
          {yearly ? "Yearly" : "Monthly"}
        </button>
      </div>
      <div className="grid grid-cols-3 gap-2 text-left">
        {[
          { n: "Free", p: "$0" },
          { n: "Pro", p: yearly ? "$19" : "$25", hi: true },
          { n: "Team", p: yearly ? "$49" : "$59" },
        ].map((t) => (
          <div key={t.n} className={`rounded-lg border p-2.5 ${t.hi ? "border-brand bg-brand/[0.04]" : "border-border"}`}>
            <div className="text-[10px] text-muted-foreground">{t.n}</div>
            <div className="mt-0.5 font-mono text-[15px] font-semibold">{t.p}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

function TailarkStatsDemo() {
  return (
    <div className="grid w-full grid-cols-3 gap-2 text-center">
      {[
        { v: "99.98%", l: "Uptime" },
        { v: "42ms", l: "Global p95" },
        { v: "180K+", l: "Installs" },
      ].map((s) => (
        <div key={s.l} className="rounded-xl border border-border bg-card p-3">
          <div className="font-mono text-[15px] font-semibold text-foreground">{s.v}</div>
          <div className="mt-0.5 text-[10px] text-muted-foreground">{s.l}</div>
        </div>
      ))}
    </div>
  );
}

function TailarkTestimonialsDemo() {
  return (
    <div className="w-full rounded-xl border border-border bg-card p-4 text-left">
      <p className="text-[12px] leading-relaxed text-foreground">“Tailark gave our SaaS launch page an immediate Figma-grade polish in under an hour.”</p>
      <div className="mt-2 font-mono text-[10px] text-muted-foreground">David K. · Staff Design Engineer</div>
    </div>
  );
}

function TailarkCtaBannerDemo() {
  return (
    <div className="flex w-full flex-wrap items-center justify-between gap-3 rounded-xl bg-brand px-4 py-3.5 text-white">
      <div className="text-left">
        <div className="text-[13px] font-semibold">Ready to launch faster?</div>
        <div className="text-[11px] text-white/80">Copy any block directly into your Next.js app.</div>
      </div>
      <span className="inline-flex items-center gap-1 rounded-lg bg-white px-3 py-1.5 text-[11px] font-semibold text-brand">
        Get Access <ArrowRight className="h-3 w-3" />
      </span>
    </div>
  );
}

function TailarkFaqDemo() {
  const [open, setOpen] = useState(0);
  const qas = [
    { q: "Does it support Tailwind v4?", a: "Yes, all tokens use semantic CSS variables." },
    { q: "Is dark mode included?", a: "Every block has full light & dark parity." },
  ];
  return (
    <div className="w-full divide-y divide-border rounded-xl border border-border bg-card px-3 text-left">
      {qas.map((qa, i) => (
        <div key={qa.q} className="py-2">
          <button type="button" onClick={() => setOpen(open === i ? -1 : i)} className="flex w-full cursor-pointer items-center justify-between text-[11px] font-medium">
            <span>{qa.q}</span>
            <ChevronDown className={`h-3.5 w-3.5 transition-transform ${open === i ? "rotate-180" : ""}`} />
          </button>
          {open === i && <p className="mt-1 text-[10px] text-muted-foreground">{qa.a}</p>}
        </div>
      ))}
    </div>
  );
}

function TailarkFooterDemo() {
  const [email, setEmail] = useState("");
  return (
    <footer className="flex w-full flex-wrap items-center justify-between gap-3 rounded-xl border border-border bg-card px-4 py-3 text-[11px]">
      <span className="font-mono font-semibold">Tailark © 2026</span>
      <div className="flex items-center gap-1.5">
        <input value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@company.com" className="h-7 rounded-md border border-input bg-background px-2 text-[11px]" />
        <span className="rounded-md bg-brand px-2.5 py-1 text-[10px] font-medium text-white">Subscribe</span>
      </div>
    </footer>
  );
}

function TailarkTeamDemo() {
  return (
    <div className="grid w-full grid-cols-3 gap-2 text-center">
      {[
        { n: "Maya", r: "Design" },
        { n: "Liam", r: "Frontend" },
        { n: "Aria", r: "AI" },
      ].map((m) => (
        <div key={m.n} className="rounded-xl border border-border bg-card p-2.5">
          <div className="mx-auto flex h-8 w-8 items-center justify-center rounded-full bg-brand/15 font-mono text-[11px] font-semibold text-brand">{m.n[0]}</div>
          <div className="mt-1.5 text-[11px] font-medium">{m.n}</div>
          <div className="text-[9px] text-muted-foreground">{m.r}</div>
        </div>
      ))}
    </div>
  );
}

function TailarkLogoCloudsDemo() {
  return (
    <div className="flex w-full flex-wrap items-center justify-around gap-3 rounded-xl border border-border bg-card px-4 py-3 font-mono text-[11px] font-semibold text-muted-foreground">
      {["Vercel", "Linear", "Raycast", "Stripe", "Supabase"].map((b) => (
        <span key={b}>{b}</span>
      ))}
    </div>
  );
}

function TailarkAppShellDemo() {
  const [page, setPage] = useState("Overview");
  return (
    <div className="flex h-[108px] w-full overflow-hidden rounded-xl border border-border bg-card text-[11px]">
      <div className="w-24 border-r border-border bg-muted/30 p-2 space-y-1">
        {["Overview", "Analytics", "Billing"].map((p) => (
          <button key={p} type="button" onClick={() => setPage(p)} className={`block w-full cursor-pointer rounded px-2 py-1 text-left ${page === p ? "bg-brand/10 font-medium text-brand" : "text-muted-foreground"}`}>
            {p}
          </button>
        ))}
      </div>
      <div className="flex flex-1 items-center justify-center font-medium">{page} Shell</div>
    </div>
  );
}

function TailarkBlogCardsDemo() {
  return (
    <div className="grid w-full grid-cols-2 gap-2.5 text-left">
      {["Tailwind v4 Migration Guide", "Designing AI-Native UIs"].map((title) => (
        <div key={title} className="rounded-xl border border-border bg-card p-3">
          <span className="font-mono text-[9px] text-brand">Engineering</span>
          <div className="mt-1 text-[11px] font-medium leading-snug">{title}</div>
        </div>
      ))}
    </div>
  );
}

/* === Skiper UI (14/14 = 100% Live) === */
function Skiper3dHoverDemo() {
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  return (
    <motion.div
      onMouseMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        setTilt({ x: ((e.clientY - r.top) / r.height - 0.5) * -14, y: ((e.clientX - r.left) / r.width - 0.5) * 14 });
      }}
      onMouseLeave={() => setTilt({ x: 0, y: 0 })}
      animate={{ rotateX: tilt.x, rotateY: tilt.y }}
      className="w-full rounded-xl border border-border bg-card p-4 text-left shadow-xs"
    >
      <div className="text-[12px] font-semibold">3D Hover Card</div>
      <p className="mt-0.5 text-[11px] text-muted-foreground">Smooth spring tilt on pointer movement.</p>
    </motion.div>
  );
}

function SkiperFluidTabsDemo() {
  const [tab, setTab] = useState("Motion");
  return (
    <div className="inline-flex rounded-full border border-border bg-card p-1">
      {["Motion", "Layout", "Spring"].map((t) => (
        <button key={t} type="button" onClick={() => setTab(t)} className="relative cursor-pointer rounded-full px-3 py-1 text-[11px] font-medium">
          {tab === t && <motion.span layoutId="skiper-tab" className="absolute inset-0 rounded-full bg-brand" />}
          <span className={`relative z-10 ${tab === t ? "text-white" : "text-muted-foreground"}`}>{t}</span>
        </button>
      ))}
    </div>
  );
}

function SkiperMorphSearchDemo() {
  const [open, setOpen] = useState(false);
  return (
    <div className="flex justify-center">
      <motion.div layout className={`flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1.5 ${open ? "w-56" : "w-28"}`}>
        <Search className="h-3.5 w-3.5 shrink-0 text-brand" />
        <input onFocus={() => setOpen(true)} onBlur={() => setOpen(false)} placeholder="Search..." className="w-full bg-transparent text-[11px] outline-none" />
      </motion.div>
    </div>
  );
}

function SkiperInfiniteSliderDemo() {
  return (
    <div className="w-full overflow-hidden py-1">
      <div className="animate-marquee flex w-max gap-2">
        {["Skiper 01", "Skiper 02", "Skiper 03", "Skiper 04", "Skiper 01", "Skiper 02"].map((x, i) => (
          <span key={i} className="rounded-lg border border-border bg-card px-3 py-1.5 font-mono text-[11px]">{x}</span>
        ))}
      </div>
    </div>
  );
}

function SkiperGlowingBadgeDemo() {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-brand/40 bg-brand/10 px-3 py-1 font-mono text-[11px] text-brand shadow-[0_0_16px_rgba(37,99,235,0.25)]">
      <Sparkles className="h-3 w-3" /> Skiper Pro
    </span>
  );
}

function SkiperTiltBoxDemo() {
  return (
    <motion.div whileHover={{ scale: 1.04, rotate: -1.5 }} className="w-full cursor-pointer rounded-xl border border-brand/30 bg-gradient-to-br from-brand/10 to-card p-4 text-center text-[12px] font-medium">
      Hover Tilt Box
    </motion.div>
  );
}

function SkiperParticleBurstDemo() {
  const [burst, setBurst] = useState(0);
  return (
    <button type="button" onClick={() => setBurst((b) => b + 1)} className="relative cursor-pointer rounded-lg bg-brand px-4 py-2 text-[12px] font-medium text-white">
      Burst ✨ ({burst})
    </button>
  );
}

function SkiperStepperDemo() {
  const [s, setS] = useState(2);
  return (
    <div className="flex items-center gap-2">
      {[1, 2, 3, 4].map((n) => (
        <button key={n} type="button" onClick={() => setS(n)} className={`h-7 w-7 cursor-pointer rounded-full font-mono text-[11px] ${n <= s ? "bg-brand text-white" : "border border-border bg-card text-muted-foreground"}`}>
          {n}
        </button>
      ))}
    </div>
  );
}

function SkiperAudioDemo() {
  return (
    <div className="flex h-12 items-center justify-center gap-1">
      <Volume2 className="mr-1 h-4 w-4 text-brand" />
      {[12, 28, 18, 36, 22, 32, 14].map((h, i) => (
        <motion.span key={i} animate={{ height: [h * 0.4, h, h * 0.5] }} transition={{ repeat: Infinity, duration: 0.9, delay: i * 0.07 }} className="w-1 rounded-full bg-brand" />
      ))}
    </div>
  );
}

function SkiperFloatingPillDemo() {
  return (
    <motion.div animate={{ y: [0, -4, 0] }} transition={{ repeat: Infinity, duration: 2.2 }} className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-1.5 text-[11px] font-medium shadow-md">
      <span className="h-2 w-2 rounded-full bg-emerald-500" /> Floating Status Pill
    </motion.div>
  );
}

function SkiperGlitchTextDemo() {
  return (
    <span className="font-mono text-[16px] font-bold tracking-widest text-foreground drop-shadow-[2px_0_0_rgba(37,99,235,0.65)]">
      GLITCH_UI
    </span>
  );
}

function SkiperMeshGradientDemo() {
  return (
    <div className="flex h-[108px] w-full items-center justify-center rounded-xl bg-[radial-gradient(at_15%_20%,#2563EB_0px,transparent_55%),radial-gradient(at_85%_80%,#10B981_0px,transparent_55%),#0B0E14] text-[12px] font-semibold text-white">
      Mesh Gradient Canvas
    </div>
  );
}

function SkiperCounterDemo() {
  const [n, setN] = useState(1280);
  return (
    <div className="flex items-center gap-3">
      <span className="font-mono text-[20px] font-semibold tabular-nums">{n.toLocaleString()}</span>
      <button type="button" onClick={() => setN((v) => v + 120)} className="cursor-pointer rounded-md bg-brand/10 px-2.5 py-1 font-mono text-[11px] text-brand">+120</button>
    </div>
  );
}

function SkiperSpotlightDemo() {
  return (
    <div className="relative flex h-[108px] w-full items-center justify-center overflow-hidden rounded-xl bg-[#0A0C10] text-[12px] font-medium text-white">
      <div className="pointer-events-none absolute -top-10 h-32 w-32 rounded-full bg-brand/45 blur-2xl" />
      <span className="relative z-10">Spotlight Beam</span>
    </div>
  );
}

/* === ShadcnStore (16/16 = 100% Live) === */
function StoreMarketingDemo() {
  return (
    <div className="w-full rounded-xl border border-border bg-card p-4 text-left">
      <span className="font-mono text-[10px] text-brand">MARKETING KIT</span>
      <div className="mt-1 text-[14px] font-semibold">Conversion-first SaaS Sections</div>
      <p className="mt-0.5 text-[11px] text-muted-foreground">Hero, Bento, Pricing &amp; Social Proof.</p>
    </div>
  );
}

function StoreEcommerceDemo() {
  return (
    <div className="flex w-full items-center justify-between rounded-xl border border-border bg-card p-3.5">
      <div className="text-left">
        <div className="text-[12px] font-semibold">Minimal Desk Lamp</div>
        <div className="font-mono text-[11px] text-muted-foreground">$129.00 · In Stock</div>
      </div>
      <span className="inline-flex items-center gap-1 rounded-lg bg-brand px-3 py-1.5 text-[11px] font-medium text-white">
        <ShoppingCart className="h-3 w-3" /> Add
      </span>
    </div>
  );
}

function StoreNavbarsDemo() {
  const [active, setActive] = useState("Shop");
  return (
    <nav className="flex w-full items-center justify-between rounded-xl border border-border bg-card px-4 py-2.5 text-[12px]">
      <span className="font-mono font-semibold">ShadcnStore</span>
      <div className="flex items-center gap-4">
        {["Shop", "New", "Blocks", "Pricing"].map((x) => (
          <button key={x} type="button" onClick={() => setActive(x)} className={`cursor-pointer ${active === x ? "font-medium text-brand" : "text-muted-foreground"}`}>{x}</button>
        ))}
      </div>
      <span className="inline-flex items-center gap-1 rounded-md border border-border px-2 py-1 font-mono text-[10px]">
        <ShoppingCart className="h-3 w-3" /> 2
      </span>
    </nav>
  );
}

function StoreHeroDemo() {
  return (
    <div className="w-full rounded-xl border border-border bg-gradient-to-r from-brand/10 to-card p-4 text-left">
      <div className="text-[15px] font-semibold">Autumn Studio Collection</div>
      <p className="mt-1 text-[11px] text-muted-foreground">Tactile workspace hardware crafted for focus.</p>
      <span className="mt-2.5 inline-block rounded-md bg-brand px-3 py-1 text-[11px] font-medium text-white">Shop Now →</span>
    </div>
  );
}

function StoreProductCardsDemo() {
  return (
    <div className="grid w-full grid-cols-2 gap-2.5 text-left">
      {[
        { name: "Mechanical Keycap", price: "$68" },
        { name: "Aluminum Stand", price: "$94" },
      ].map((p) => (
        <div key={p.name} className="rounded-xl border border-border bg-card p-3">
          <div className="h-10 rounded-lg bg-muted/60" />
          <div className="mt-2 text-[11px] font-medium">{p.name}</div>
          <div className="font-mono text-[11px] text-brand">{p.price}</div>
        </div>
      ))}
    </div>
  );
}

function StoreCartFlyoutDemo() {
  const [qty, setQty] = useState(1);
  return (
    <div className="w-full space-y-2 rounded-xl border border-border bg-card p-3 text-left text-[11px]">
      <div className="flex items-center justify-between font-medium">
        <span>Cart Flyout</span>
        <span className="font-mono text-brand">${qty * 49}.00</span>
      </div>
      <div className="flex items-center justify-between">
        <span className="text-muted-foreground">UI Kit License × {qty}</span>
        <button type="button" onClick={() => setQty((q) => q + 1)} className="cursor-pointer rounded border border-border px-2 py-0.5 font-mono text-[10px]">+1</button>
      </div>
    </div>
  );
}

function StoreCheckoutFormDemo() {
  return (
    <div className="w-full space-y-2 rounded-xl border border-border bg-card p-3 text-left">
      <div className="text-[11px] font-semibold">Express Checkout</div>
      <input placeholder="Card number · 4242 ••••" className="h-8 w-full rounded-md border border-input bg-background px-2.5 font-mono text-[11px]" />
      <span className="block w-full rounded-md bg-brand py-1.5 text-center text-[11px] font-medium text-white">Pay $49.00</span>
    </div>
  );
}

function StoreOrderConfirmDemo() {
  return (
    <div className="flex w-full items-center gap-3 rounded-xl border border-emerald-500/30 bg-emerald-500/[0.06] p-3.5 text-left">
      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-emerald-500 text-white"><Check className="h-4 w-4" /></span>
      <div>
        <div className="text-[12px] font-semibold">Order #SH-9042 Confirmed</div>
        <div className="text-[10px] text-muted-foreground">Receipt sent to your inbox.</div>
      </div>
    </div>
  );
}

function StorePricingMatrixDemo() {
  return <TailarkPricingMatrixDemo />;
}

function StoreFeatureBentoDemo() {
  return <TailarkFeatureBentoDemo />;
}

function StoreTestimonialsDemo() {
  return (
    <div className="w-full rounded-xl border border-border bg-card p-3.5 text-left">
      <div className="flex gap-0.5 text-amber-400">
        {[1, 2, 3, 4, 5].map((i) => <Star key={i} className="h-3 w-3 fill-amber-400" />)}
      </div>
      <p className="mt-1.5 text-[11px] text-foreground">“Cleanest e-commerce blocks for Next.js App Router.”</p>
    </div>
  );
}

function StoreFaqDemo() {
  return <TailarkFaqDemo />;
}

function StoreTeamDemo() {
  return <TailarkTeamDemo />;
}

function StoreBlogGridDemo() {
  return <TailarkBlogCardsDemo />;
}

function StoreContactDemo() {
  return (
    <div className="flex w-full items-center gap-2 rounded-xl border border-border bg-card p-3">
      <Mail className="h-4 w-4 text-brand" />
      <input placeholder="Send us a message..." className="flex-1 bg-transparent text-[11px] outline-none" />
      <span className="rounded-md bg-brand px-2.5 py-1 text-[10px] font-medium text-white">Send</span>
    </div>
  );
}

function StoreStatsBannerDemo() {
  return <TailarkStatsDemo />;
}

/* === Cult UI (16/16 = 100% Live) === */
function CultAgentSuggestDemo() {
  const [pick, setPick] = useState("Refactor Hero");
  return (
    <div className="w-full space-y-1.5 text-left">
      <div className="font-mono text-[10px] text-muted-foreground">Agent Suggestions · Active: {pick}</div>
      <div className="flex flex-wrap gap-1.5">
        {["Refactor Hero", "Add Dark Mode", "Export UI-SPEC"].map((s) => (
          <button key={s} type="button" onClick={() => setPick(s)} className={`cursor-pointer rounded-lg border px-2.5 py-1 text-[11px] ${pick === s ? "border-brand bg-brand/10 text-brand" : "border-border bg-card"}`}>
            {s}
          </button>
        ))}
      </div>
    </div>
  );
}

function CultAiBlobWarpDemo() {
  return (
    <div className="relative flex h-24 w-full items-center justify-center overflow-hidden rounded-xl bg-[#0A0C10]">
      <motion.div animate={{ scale: [1, 1.25, 1], rotate: [0, 90, 0] }} transition={{ repeat: Infinity, duration: 4 }} className="h-16 w-16 rounded-[40%_60%_55%_45%] bg-gradient-to-tr from-brand to-sky-400 blur-md" />
      <span className="relative z-10 font-mono text-[11px] text-white">AI Blob Warp</span>
    </div>
  );
}

function CultAiInstructionsDemo() {
  return (
    <div className="w-full rounded-xl border border-border bg-card p-3 text-left font-mono text-[10px] leading-relaxed text-muted-foreground">
      <div className="text-foreground">system_prompt:</div>
      <div>- Use Tailwind v4 semantic tokens</div>
      <div>- Zero generic purple gradients</div>
    </div>
  );
}

function CultAnalyticsChartDemo() {
  const bars = [35, 55, 48, 72, 66, 92];
  return (
    <div className="flex h-24 w-full items-end gap-1.5 rounded-xl border border-border bg-card p-3">
      {bars.map((h, i) => (
        <div key={i} className="flex-1 rounded-t bg-brand/80" style={{ height: `${h}%` }} />
      ))}
    </div>
  );
}

function CultIphoneDemo() {
  return (
    <div className="mx-auto flex h-28 w-16 flex-col items-center justify-between rounded-2xl border-2 border-foreground/70 bg-card p-1.5 shadow-sm">
      <span className="h-1.5 w-6 rounded-full bg-foreground/80" />
      <span className="font-mono text-[8px] text-brand">iOS 19</span>
      <span className="h-0.5 w-6 rounded-full bg-muted-foreground/40" />
    </div>
  );
}

function CultKeyboardDemo() {
  const keys = ["⌘", "⇧", "K", "P", "⏎"];
  const [pressed, setPressed] = useState("K");
  return (
    <div className="flex items-center justify-center gap-1.5">
      {keys.map((k) => (
        <button key={k} type="button" onClick={() => setPressed(k)} className={`flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border font-mono text-[12px] shadow-xs transition-transform active:translate-y-0.5 ${pressed === k ? "border-brand bg-brand/10 text-brand" : "border-border bg-card"}`}>
          {k}
        </button>
      ))}
    </div>
  );
}

function CultDisplayXdrDemo() {
  return (
    <div className="mx-auto flex w-44 flex-col items-center">
      <div className="flex h-20 w-full items-center justify-center rounded-lg border-2 border-foreground/70 bg-[#0A0C10] font-mono text-[10px] text-sky-400">
        Pro Display XDR
      </div>
      <div className="h-4 w-3 bg-muted-foreground/40" />
      <div className="h-1 w-14 rounded-full bg-muted-foreground/50" />
    </div>
  );
}

function CultWatchUltraDemo() {
  return (
    <div className="mx-auto flex h-20 w-16 flex-col items-center justify-center rounded-2xl border-2 border-amber-500/70 bg-[#0A0C10] font-mono text-white">
      <span className="text-[13px] font-bold">10:09</span>
      <span className="text-[8px] text-amber-400">ULTRA</span>
    </div>
  );
}

function CultBgAnimateBtnDemo() {
  return (
    <button type="button" className="cursor-pointer rounded-xl bg-gradient-to-r from-brand via-sky-500 to-brand bg-[length:200%_100%] px-4 py-2 text-[12px] font-medium text-white animate-shine">
      Animated Button
    </button>
  );
}

function CultFractalGridDemo() {
  return (
    <div className="flex h-24 w-full items-center justify-center rounded-xl border border-border bg-[radial-gradient(circle,rgba(37,99,235,0.22)_1px,transparent_1px)] [background-size:12px_12px] font-mono text-[11px] text-foreground">
      Fractal Grid
    </div>
  );
}

function CultImageTextureDemo() {
  return (
    <div className="flex h-24 w-full items-center justify-center rounded-xl border border-border bg-muted/50 font-mono text-[11px] text-muted-foreground">
      Film Grain Texture Surface
    </div>
  );
}

function CultBgMediaDemo() {
  return (
    <div className="flex h-24 w-full items-center justify-center gap-2 rounded-xl border border-border bg-[#0B0E14] text-[11px] text-white">
      <Play className="h-4 w-4 text-brand" /> Ambient Video Loop
    </div>
  );
}

function CultBorderBeamBtnDemo() {
  return (
    <span className="relative inline-flex overflow-hidden rounded-lg p-[1.5px]">
      <span className="absolute inset-[-100%] animate-spin bg-[conic-gradient(from_90deg,#2563EB,transparent_50%,#38BDF8)] [animation-duration:3s]" />
      <span className="relative rounded-[7px] bg-card px-4 py-1.5 text-[12px] font-medium">Border Beam Button</span>
    </span>
  );
}

function CultBorderBeamCardDemo() {
  return (
    <div className="relative w-full overflow-hidden rounded-xl p-[1.5px]">
      <span className="absolute inset-[-100%] animate-spin bg-[conic-gradient(from_90deg,#2563EB,transparent_50%,#38BDF8)] [animation-duration:4s]" />
      <div className="relative rounded-[11px] bg-card p-3.5 text-left">
        <div className="text-[12px] font-semibold">Border Beam Card</div>
        <div className="text-[10px] text-muted-foreground">Conic animated highlight edge.</div>
      </div>
    </div>
  );
}

function CultBorderBeamInputDemo() {
  return (
    <div className="relative w-full overflow-hidden rounded-lg p-[1.5px]">
      <span className="absolute inset-[-100%] animate-spin bg-[conic-gradient(from_90deg,#2563EB,transparent_50%,#38BDF8)] [animation-duration:3.5s]" />
      <input placeholder="Prompt with beam border..." className="relative h-8 w-full rounded-[7px] bg-card px-3 text-[11px] outline-none" />
    </div>
  );
}

function CultCanvasFractalDemo() {
  return (
    <div className="flex h-24 w-full items-center justify-center gap-1.5 rounded-xl border border-border bg-[#0A0C10] font-mono text-[11px] text-sky-400">
      <Cpu className="h-4 w-4" /> Canvas Fractal Field
    </div>
  );
}

export const WAVE3_PREVIEWS: Record<string, React.ComponentType> = {
  "tailark-hero-glowing-mesh-demo": TailarkHeroMeshDemo,
  "tailark-feature-grid-bento-demo": TailarkFeatureBentoDemo,
  "tailark-pricing-matrix-demo": TailarkPricingMatrixDemo,
  "tailark-stats-milestones-demo": TailarkStatsDemo,
  "tailark-testimonials-quote-demo": TailarkTestimonialsDemo,
  "tailark-cta-gradient-banner-demo": TailarkCtaBannerDemo,
  "tailark-faq-collapsible-demo": TailarkFaqDemo,
  "tailark-footer-newsletter-demo": TailarkFooterDemo,
  "tailark-team-member-cards-demo": TailarkTeamDemo,
  "tailark-logo-clouds-demo": TailarkLogoCloudsDemo,
  "tailark-application-shell-demo": TailarkAppShellDemo,
  "tailark-blog-cards-demo": TailarkBlogCardsDemo,
  "skiper-3d-hover-card-demo": Skiper3dHoverDemo,
  "skiper-fluid-tabs-demo": SkiperFluidTabsDemo,
  "skiper-morphing-search-demo": SkiperMorphSearchDemo,
  "skiper-infinite-slider-demo": SkiperInfiniteSliderDemo,
  "skiper-glowing-badge-demo": SkiperGlowingBadgeDemo,
  "skiper-tilt-box-demo": SkiperTiltBoxDemo,
  "skiper-particle-burst-demo": SkiperParticleBurstDemo,
  "skiper-interactive-stepper-demo": SkiperStepperDemo,
  "skiper-audio-visualizer-demo": SkiperAudioDemo,
  "skiper-floating-pill-demo": SkiperFloatingPillDemo,
  "skiper-glitch-text-demo": SkiperGlitchTextDemo,
  "skiper-mesh-gradient-demo": SkiperMeshGradientDemo,
  "skiper-animated-counter-demo": SkiperCounterDemo,
  "skiper-spotlight-beam-demo": SkiperSpotlightDemo,
  "shadcnstore-marketing-demo": StoreMarketingDemo,
  "shadcnstore-e-commerce-demo": StoreEcommerceDemo,
  "shadcnstore-navbars-demo": StoreNavbarsDemo,
  "shadcnstore-storefront-hero-demo": StoreHeroDemo,
  "shadcnstore-product-cards-demo": StoreProductCardsDemo,
  "shadcnstore-cart-flyout-demo": StoreCartFlyoutDemo,
  "shadcnstore-checkout-form-demo": StoreCheckoutFormDemo,
  "shadcnstore-order-confirmation-demo": StoreOrderConfirmDemo,
  "shadcnstore-saas-pricing-matrix-demo": StorePricingMatrixDemo,
  "shadcnstore-feature-bento-demo": StoreFeatureBentoDemo,
  "shadcnstore-testimonial-carousel-demo": StoreTestimonialsDemo,
  "shadcnstore-faq-accordion-demo": StoreFaqDemo,
  "shadcnstore-team-showcase-demo": StoreTeamDemo,
  "shadcnstore-blog-grid-demo": StoreBlogGridDemo,
  "shadcnstore-contact-section-demo": StoreContactDemo,
  "shadcnstore-stats-banner-demo": StoreStatsBannerDemo,
  "cultui-agent-suggest-card-stack-demo": CultAgentSuggestDemo,
  "cultui-ai-blob-warp-demo": CultAiBlobWarpDemo,
  "cultui-ai-instructions-demo": CultAiInstructionsDemo,
  "cultui-analytics-chart-demo": CultAnalyticsChartDemo,
  "cultui-apple-iphone-17-pro-demo": CultIphoneDemo,
  "cultui-apple-keyboard-demo": CultKeyboardDemo,
  "cultui-apple-pro-display-xdr-demo": CultDisplayXdrDemo,
  "cultui-apple-watch-ultra-demo": CultWatchUltraDemo,
  "cultui-bg-animate-button-demo": CultBgAnimateBtnDemo,
  "cultui-bg-animated-fractal-grid-demo": CultFractalGridDemo,
  "cultui-bg-image-texture-demo": CultImageTextureDemo,
  "cultui-bg-media-demo": CultBgMediaDemo,
  "cultui-border-beam-button-demo": CultBorderBeamBtnDemo,
  "cultui-border-beam-card-demo": CultBorderBeamCardDemo,
  "cultui-border-beam-input-demo": CultBorderBeamInputDemo,
  "cultui-canvas-fractal-grid-demo": CultCanvasFractalDemo,
};
