"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Home,
  Terminal,
  Sparkles,
  Settings,
  User,
  Upload,
  CheckCircle2,
  ArrowRight,
  ChevronRight,
  Layers,
  Command,
  Shield,
  Send,
  X,
} from "lucide-react";

/* 1. Floating Navbar */
function FloatingNavbarDemo() {
  const [visible, setVisible] = useState(true);
  const [active, setActive] = useState("Home");
  return (
    <div className="relative flex min-h-[148px] w-full flex-col items-center justify-center rounded-xl border border-border bg-background/80 p-4">
      <button
        type="button"
        onClick={() => setVisible((v) => !v)}
        className="mb-4 cursor-pointer font-mono text-[10px] text-muted-foreground underline underline-offset-4 hover:text-foreground"
      >
        {visible ? "Simulate Scroll Down (Hide)" : "Simulate Scroll Up (Reveal)"}
      </button>
      <AnimatePresence>
        {visible && (
          <motion.nav
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            className="flex items-center gap-5 rounded-full border border-border bg-card/95 px-6 py-2.5 shadow-md backdrop-blur"
          >
            {["Home", "Features", "Pricing", "Docs"].map((link) => (
              <button
                key={link}
                type="button"
                onClick={() => setActive(link)}
                className={`cursor-pointer text-[12px] transition-colors ${active === link ? "font-medium text-brand" : "text-muted-foreground hover:text-foreground"}`}
              >
                {link}
              </button>
            ))}
            <span className="rounded-full border border-brand/30 bg-brand/10 px-3 py-1 text-[11px] font-medium text-brand">
              Login
            </span>
          </motion.nav>
        )}
      </AnimatePresence>
    </div>
  );
}

/* 2. Navbar Menu */
function NavbarMenuDemo() {
  const [open, setOpen] = useState<"Services" | "Products" | "Pricing" | null>("Products");
  const panels = {
    Services: ["Web Development", "Interface Design", "AI Engineering"],
    Products: ["shadcn-hub Workbench", "UI-SPEC Exporter", "MCP Server"],
    Pricing: ["Hobby (Free)", "Pro Studio ($19)", "Enterprise"],
  };
  return (
    <div className="flex min-h-[168px] w-full flex-col items-center justify-start rounded-xl border border-border bg-background/80 p-4">
      <div className="flex items-center gap-6 rounded-full border border-border bg-card px-6 py-2 shadow-sm">
        {(["Services", "Products", "Pricing"] as const).map((item) => (
          <button
            key={item}
            type="button"
            onMouseEnter={() => setOpen(item)}
            onClick={() => setOpen(open === item ? null : item)}
            className={`cursor-pointer text-[12px] font-medium transition-colors ${open === item ? "text-brand" : "text-foreground/80 hover:text-foreground"}`}
          >
            {item}
          </button>
        ))}
      </div>
      <AnimatePresence mode="wait">
        {open && (
          <motion.div
            key={open}
            initial={{ opacity: 0, y: 6, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 6, scale: 0.97 }}
            transition={{ duration: 0.18 }}
            className="mt-3 grid w-full max-w-md grid-cols-3 gap-2 rounded-xl border border-border bg-card p-3 shadow-lg"
          >
            {panels[open].map((entry) => (
              <div key={entry} className="rounded-lg border border-border/60 bg-background/60 p-2 text-[11px] font-medium text-foreground">
                {entry}
              </div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/* 3. Resizable Navbar */
function ResizableNavbarDemo() {
  const [compact, setCompact] = useState(false);
  return (
    <div className="flex min-h-[140px] w-full flex-col items-center justify-center gap-3 rounded-xl border border-border bg-background/80 p-4">
      <motion.nav
        layout
        transition={{ type: "spring", stiffness: 260, damping: 28 }}
        className={`flex items-center justify-between border border-border bg-card px-4 py-2 shadow-sm ${
          compact ? "w-[72%] rounded-full" : "w-full rounded-xl"
        }`}
      >
        <span className="flex items-center gap-1.5 font-mono text-[12px] font-semibold">
          <Layers className="h-3.5 w-3.5 text-brand" />
          Acme
        </span>
        <div className="flex items-center gap-4 text-[12px] text-muted-foreground">
          <span>Features</span>
          <span>Pricing</span>
          <span>Contact</span>
        </div>
        <span className="rounded-md bg-brand px-2.5 py-1 text-[11px] font-medium text-white">Book Demo</span>
      </motion.nav>
      <button
        type="button"
        onClick={() => setCompact((v) => !v)}
        className="cursor-pointer font-mono text-[10px] text-muted-foreground underline underline-offset-4 hover:text-foreground"
      >
        {compact ? "Expand to Full Width" : "Simulate Scroll (Compact Pill)"}
      </button>
    </div>
  );
}

/* 4. Floating Dock */
function FloatingDockDemo() {
  const [hovered, setHovered] = useState<number | null>(null);
  const icons = [
    { label: "Home", icon: Home },
    { label: "Terminal", icon: Terminal },
    { label: "Components", icon: Layers },
    { label: "AI", icon: Sparkles },
    { label: "Settings", icon: Settings },
  ];
  return (
    <div className="flex min-h-[120px] w-full items-end justify-center pb-2">
      <div className="flex items-end gap-2 rounded-2xl border border-border bg-card px-3 py-2 shadow-md">
        {icons.map((item, i) => {
          const dist = hovered === null ? 99 : Math.abs(hovered - i);
          const scale = dist === 0 ? 1.38 : dist === 1 ? 1.15 : 1;
          return (
            <div key={item.label} className="relative flex flex-col items-center">
              {hovered === i && (
                <span className="absolute -top-7 whitespace-nowrap rounded bg-foreground px-1.5 py-0.5 font-mono text-[9px] text-background">
                  {item.label}
                </span>
              )}
              <motion.button
                type="button"
                onMouseEnter={() => setHovered(i)}
                onMouseLeave={() => setHovered(null)}
                animate={{ scale, y: dist === 0 ? -4 : 0 }}
                transition={{ type: "spring", stiffness: 360, damping: 22 }}
                className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-xl border border-border bg-background text-foreground"
              >
                <item.icon className="h-4 w-4" />
              </motion.button>
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* 5. Aceternity Sidebar */
function AceternitySidebarDemo() {
  const [expanded, setExpanded] = useState(true);
  const [active, setActive] = useState("Dashboard");
  const links = [
    { label: "Dashboard", icon: Home },
    { label: "Profile", icon: User },
    { label: "Security", icon: Shield },
    { label: "Settings", icon: Settings },
  ];
  return (
    <div
      onMouseEnter={() => setExpanded(true)}
      onMouseLeave={() => setExpanded(false)}
      className="flex h-[156px] w-full overflow-hidden rounded-xl border border-border bg-card"
    >
      <motion.aside
        animate={{ width: expanded ? 168 : 56 }}
        transition={{ type: "spring", stiffness: 320, damping: 30 }}
        className="flex shrink-0 flex-col border-r border-border bg-muted/30 p-2"
      >
        <div className="mb-2 flex items-center gap-2 px-1.5 py-1 font-mono text-[11px] font-semibold">
          <Command className="h-4 w-4 shrink-0 text-brand" />
          {expanded && <span className="truncate">Aceternity</span>}
        </div>
        <div className="space-y-0.5">
          {links.map((l) => (
            <button
              key={l.label}
              type="button"
              onClick={() => setActive(l.label)}
              className={`flex w-full cursor-pointer items-center gap-2 rounded-lg px-2 py-1.5 text-[11px] transition-colors ${
                active === l.label ? "bg-brand/10 font-medium text-brand" : "text-muted-foreground hover:bg-muted"
              }`}
            >
              <l.icon className="h-3.5 w-3.5 shrink-0" />
              {expanded && <span className="truncate">{l.label}</span>}
            </button>
          ))}
        </div>
      </motion.aside>
      <div className="flex flex-1 flex-col justify-center p-4">
        <div className="font-mono text-[10px] text-muted-foreground">Hover sidebar to expand / collapse</div>
        <div className="mt-1 text-[14px] font-medium text-foreground">{active} Workspace</div>
      </div>
    </div>
  );
}

/* 6. Aceternity Tabs */
function AceternityTabsDemo() {
  const tabs = [
    { id: "product", label: "Product", desc: "Real-time multi-ecosystem component workbench." },
    { id: "services", label: "Services", desc: "1-click AI Prompt & UI-SPEC.md export for coding agents." },
    { id: "playground", label: "Playground", desc: "Live theme accent, radius & stage preview switcher." },
  ];
  const [active, setActive] = useState(tabs[0]);
  return (
    <div className="w-full space-y-3">
      <div className="inline-flex rounded-full border border-border bg-card p-1">
        {tabs.map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setActive(t)}
            className="relative cursor-pointer rounded-full px-3.5 py-1 text-[12px] font-medium"
          >
            {active.id === t.id && (
              <motion.span
                layoutId="aceternity-tab-pill"
                className="absolute inset-0 rounded-full bg-brand"
                transition={{ type: "spring", stiffness: 360, damping: 28 }}
              />
            )}
            <span className={`relative z-10 ${active.id === t.id ? "text-white" : "text-muted-foreground"}`}>
              {t.label}
            </span>
          </button>
        ))}
      </div>
      <motion.div
        key={active.id}
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        className="rounded-xl border border-border bg-card p-4 text-left"
      >
        <div className="text-[13px] font-medium">{active.label} Tab</div>
        <p className="mt-1 text-[12px] text-muted-foreground">{active.desc}</p>
      </motion.div>
    </div>
  );
}

/* 7. 3D Card Effect */
function Card3DEffectDemo() {
  const [rot, setRot] = useState({ x: 0, y: 0 });
  return (
    <div
      onMouseMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        const x = ((e.clientY - r.top) / r.height - 0.5) * -18;
        const y = ((e.clientX - r.left) / r.width - 0.5) * 18;
        setRot({ x, y });
      }}
      onMouseLeave={() => setRot({ x: 0, y: 0 })}
      style={{ perspective: 800 }}
      className="w-full"
    >
      <motion.div
        animate={{ rotateX: rot.x, rotateY: rot.y }}
        transition={{ type: "spring", stiffness: 260, damping: 20 }}
        className="rounded-xl border border-border bg-card p-4 shadow-sm"
      >
        <div className="text-[13px] font-semibold">Make things float in air</div>
        <p className="mt-1 text-[11px] text-muted-foreground">Hover across this card to feel 3D perspective depth.</p>
        <div className="mt-3 h-14 rounded-lg bg-gradient-to-br from-brand/20 via-sky-500/15 to-transparent border border-brand/20" />
      </motion.div>
    </div>
  );
}

/* 8. Aceternity Bento Grid */
function AceternityBentoDemo() {
  return (
    <div className="grid w-full grid-cols-3 gap-2.5 text-left">
      <div className="col-span-2 rounded-xl border border-border bg-card p-3.5">
        <div className="font-mono text-[10px] text-brand">01 · Architecture</div>
        <div className="mt-1 text-[13px] font-medium">Modular Bento Grid</div>
        <p className="mt-1 text-[11px] text-muted-foreground">Asymmetric responsive spans for high-signal feature walls.</p>
      </div>
      <div className="rounded-xl border border-border bg-card p-3.5">
        <div className="font-mono text-[10px] text-emerald-500">99.9%</div>
        <div className="mt-1 text-[12px] font-medium">Uptime</div>
      </div>
      <div className="rounded-xl border border-border bg-card p-3.5">
        <div className="font-mono text-[10px] text-muted-foreground">Edge</div>
        <div className="mt-1 text-[12px] font-medium">14ms p95</div>
      </div>
      <div className="col-span-2 rounded-xl border border-border bg-card p-3.5">
        <div className="text-[12px] font-medium">Instant AI Export</div>
        <p className="mt-0.5 text-[11px] text-muted-foreground">Copy structured UI-SPEC.md directly into Cursor or Claude Code.</p>
      </div>
    </div>
  );
}

/* 9. Card Spotlight */
function CardSpotlightDemo() {
  const [pos, setPos] = useState({ x: 120, y: 60 });
  return (
    <div
      onMouseMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        setPos({ x: e.clientX - r.left, y: e.clientY - r.top });
      }}
      className="relative w-full overflow-hidden rounded-xl border border-border bg-[#0B0E14] p-4 text-left text-white"
    >
      <div
        className="pointer-events-none absolute inset-0 transition-opacity"
        style={{
          background: `radial-gradient(160px circle at ${pos.x}px ${pos.y}px, rgba(37,99,235,0.35), transparent 80%)`,
        }}
      />
      <div className="relative z-10 text-[13px] font-semibold">Card Spotlight</div>
      <p className="relative z-10 mt-1 text-[11px] text-slate-300">Move your cursor to illuminate the radial spotlight beam.</p>
    </div>
  );
}

/* 10. Card Stack */
function CardStackDemo() {
  const cards = [
    { name: "Linus", role: "Design Engineer", text: "Cut our UI prototyping time in half with live previews." },
    { name: "Elena", role: "AI Founder", text: "Exporting UI-SPEC.md directly into Claude Code is magic." },
    { name: "Kenji", role: "Staff Frontend", text: "Zero dead placeholders — every interaction feels crisp." },
  ];
  const [idx, setIdx] = useState(0);
  return (
    <div className="w-full space-y-2">
      <button
        type="button"
        onClick={() => setIdx((i) => (i + 1) % cards.length)}
        className="relative block w-full cursor-pointer text-left"
      >
        <div className="mx-3 -mb-2 h-3 rounded-t-xl border border-b-0 border-border bg-muted/60" />
        <motion.div
          key={idx}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          className="rounded-xl border border-border bg-card p-3.5 shadow-sm"
        >
          <p className="text-[12px] text-foreground">“{cards[idx].text}”</p>
          <div className="mt-2 font-mono text-[10px] text-muted-foreground">
            {cards[idx].name} · {cards[idx].role} (click to cycle)
          </div>
        </motion.div>
      </button>
    </div>
  );
}

/* 11. Evervault Card */
function EvervaultCardDemo() {
  const [hash, setHash] = useState("9F4A·7C2E·11B8·4D0E·8A3F·C291");
  const scramble = () => {
    const chars = "ABCDEF0123456789";
    let out = "";
    for (let i = 0; i < 28; i++) out += i % 5 === 4 ? "·" : chars[Math.floor(Math.random() * chars.length)];
    setHash(out);
  };
  return (
    <div
      onMouseMove={scramble}
      className="relative flex h-[126px] w-full flex-col items-center justify-center overflow-hidden rounded-xl border border-border bg-[#0A0C10] p-3 text-center"
    >
      <div className="font-mono text-[10px] leading-5 tracking-widest text-brand/45 select-none">
        {hash}
        <br />
        {hash.split("").reverse().join("")}
      </div>
      <span className="absolute rounded-full border border-white/15 bg-black/75 px-4 py-1.5 text-[12px] font-semibold text-white backdrop-blur">
        hover
      </span>
    </div>
  );
}

/* 12. Focus Cards */
function FocusCardsDemo() {
  const [hovered, setHovered] = useState<number | null>(null);
  const items = ["Alpine", "Ocean", "Desert"];
  return (
    <div className="grid w-full grid-cols-3 gap-2">
      {items.map((label, i) => (
        <div
          key={label}
          onMouseEnter={() => setHovered(i)}
          onMouseLeave={() => setHovered(null)}
          className={`flex h-20 cursor-pointer items-end rounded-lg border border-border bg-gradient-to-br from-brand/20 to-card p-2 text-[11px] font-medium transition-all duration-200 ${
            hovered !== null && hovered !== i ? "scale-[0.97] opacity-40 blur-[1px]" : "opacity-100"
          }`}
        >
          {label}
        </div>
      ))}
    </div>
  );
}

/* 13. Glare Card */
function GlareCardDemo() {
  const [xy, setXy] = useState({ x: 50, y: 50 });
  return (
    <div
      onMouseMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        setXy({ x: ((e.clientX - r.left) / r.width) * 100, y: ((e.clientY - r.top) / r.height) * 100 });
      }}
      className="relative flex h-[124px] w-full flex-col justify-between overflow-hidden rounded-xl border border-white/10 bg-[#0D1117] p-4 text-left text-white"
    >
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background: `radial-gradient(circle at ${xy.x}% ${xy.y}%, rgba(255,255,255,0.22), transparent 55%)`,
        }}
      />
      <Sparkles className="h-4 w-4 text-sky-400" />
      <div className="text-[12px] font-medium">Iridescent Glare Foil</div>
    </div>
  );
}

/* 14. Infinite Moving Cards */
function InfiniteMovingCardsDemo() {
  const quotes = ["Blazing fast", "Zero slop UI", "Cobalt precision", "AI-ready specs", "100% live"];
  return (
    <div className="w-full overflow-hidden py-2">
      <div className="animate-marquee flex w-max gap-2.5">
        {[...quotes, ...quotes].map((q, i) => (
          <div key={i} className="shrink-0 rounded-lg border border-border bg-card px-3.5 py-2 text-[11px] font-medium">
            {q}
          </div>
        ))}
      </div>
    </div>
  );
}

/* 15. Wobble Card */
function WobbleCardDemo() {
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  return (
    <motion.div
      onMouseMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        setOffset({ x: ((e.clientX - r.left) / r.width - 0.5) * 14, y: ((e.clientY - r.top) / r.height - 0.5) * 14 });
      }}
      onMouseLeave={() => setOffset({ x: 0, y: 0 })}
      animate={{ x: offset.x, y: offset.y }}
      transition={{ type: "spring", stiffness: 280, damping: 18 }}
      className="w-full rounded-xl bg-brand p-4 text-left text-white shadow-md"
    >
      <div className="text-[13px] font-semibold">Elastic Wobble Surface</div>
      <p className="mt-1 text-[11px] text-white/80">Subtle spring translation responds to pointer inertia.</p>
    </motion.div>
  );
}

/* 16. Compare Slider */
function CompareDemo() {
  const [pct, setPct] = useState(52);
  return (
    <div className="w-full space-y-2">
      <div className="relative h-[108px] w-full overflow-hidden rounded-xl border border-border bg-card">
        <div className="absolute inset-0 flex items-center justify-end bg-[#0B0E14] pr-4 font-mono text-[11px] text-sky-400">
          After · Cobalt
        </div>
        <div
          className="absolute inset-y-0 left-0 flex items-center bg-muted pl-4 font-mono text-[11px] text-muted-foreground"
          style={{ width: `${pct}%` }}
        >
          Before
        </div>
        <div className="pointer-events-none absolute inset-y-0 w-0.5 bg-brand" style={{ left: `${pct}%` }} />
      </div>
      <input
        type="range"
        min={10}
        max={90}
        value={pct}
        onChange={(e) => setPct(Number(e.target.value))}
        className="w-full cursor-pointer accent-brand"
      />
    </div>
  );
}

/* 17. Placeholders & Vanish Input */
function PlaceholdersVanishInputDemo() {
  const placeholders = ["Build a Linear sidebar...", "Generate pricing table...", "Export UI-SPEC.md..."];
  const [pIdx, setPIdx] = useState(0);
  const [val, setVal] = useState("");
  const [sent, setSent] = useState(false);

  useEffect(() => {
    const t = setInterval(() => setPIdx((i) => (i + 1) % placeholders.length), 2400);
    return () => clearInterval(t);
  }, []);

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        if (!val.trim()) return;
        setSent(true);
        setVal("");
        setTimeout(() => setSent(false), 900);
      }}
      className="flex w-full items-center gap-1.5 rounded-full border border-border bg-card px-3 py-1.5 shadow-xs"
    >
      <input
        value={val}
        onChange={(e) => setVal(e.target.value)}
        placeholder={sent ? "Vanished ✨" : placeholders[pIdx]}
        className="flex-1 bg-transparent text-[12px] outline-none"
      />
      <button type="submit" className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-full bg-brand text-white">
        <Send className="h-3 w-3" />
      </button>
    </form>
  );
}

/* 18. File Upload */
function AceternityFileUploadDemo() {
  const [files, setFiles] = useState<string[]>(["design-tokens.json"]);
  return (
    <div className="w-full space-y-2 rounded-xl border border-dashed border-border bg-card p-3.5 text-center">
      <button
        type="button"
        onClick={() => setFiles((f) => [...f, `component-${f.length + 1}.tsx`])}
        className="mx-auto flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-border bg-background text-brand shadow-xs transition-transform hover:-translate-y-0.5"
      >
        <Upload className="h-4 w-4" />
      </button>
      <div className="text-[11px] text-muted-foreground">Click icon to simulate upload</div>
      <div className="flex flex-wrap justify-center gap-1">
        {files.slice(-3).map((f) => (
          <span key={f} className="rounded bg-muted px-2 py-0.5 font-mono text-[10px]">
            {f}
          </span>
        ))}
      </div>
    </div>
  );
}

/* 19. Signup Form */
function AceternitySignupFormDemo() {
  return (
    <div className="w-full space-y-2 rounded-xl border border-border bg-card p-3.5 text-left">
      <div className="text-[12px] font-semibold">Welcome to Aceternity</div>
      <input placeholder="you@studio.dev" className="h-8 w-full rounded-lg border border-input bg-background px-2.5 text-[11px] outline-none focus:border-brand" />
      <button type="button" className="group relative h-8 w-full cursor-pointer overflow-hidden rounded-lg bg-foreground text-[11px] font-medium text-background">
        Sign up →
        <span className="absolute inset-x-4 bottom-0 h-px bg-gradient-to-r from-transparent via-brand to-transparent" />
      </button>
    </div>
  );
}

/* 20. Animated Modal */
function AnimatedModalDemo() {
  const [open, setOpen] = useState(false);
  return (
    <div className="relative flex min-h-[112px] w-full items-center justify-center">
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-brand px-3.5 py-2 text-[12px] font-medium text-white shadow-sm"
      >
        <span>Open 3D Modal</span>
        <ArrowRight className="h-3.5 w-3.5" />
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9, rotateX: 18 }}
            animate={{ opacity: 1, scale: 1, rotateX: 0 }}
            exit={{ opacity: 0, scale: 0.92 }}
            className="absolute inset-1 z-10 flex flex-col justify-between rounded-xl border border-border bg-card p-3 shadow-lg"
          >
            <div className="flex items-center justify-between text-[12px] font-medium">
              <span>Spring Modal</span>
              <button type="button" onClick={() => setOpen(false)} className="cursor-pointer text-muted-foreground hover:text-foreground">
                <X className="h-3.5 w-3.5" />
              </button>
            </div>
            <p className="text-[11px] text-muted-foreground">3D spring entrance modal with zero layout shift.</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/* 21. Animated Tooltip */
function AnimatedTooltipDemo() {
  const [hovered, setHovered] = useState<number | null>(1);
  const team = [
    { name: "Alex", role: "Design" },
    { name: "Maya", role: "Frontend" },
    { name: "Noah", role: "AI Eng" },
  ];
  return (
    <div className="flex min-h-[96px] items-end justify-center gap-2 pb-1">
      {team.map((t, i) => (
        <div key={t.name} className="relative">
          {hovered === i && (
            <motion.div
              initial={{ opacity: 0, y: 6, rotate: -6 }}
              animate={{ opacity: 1, y: 0, rotate: 0 }}
              className="absolute -top-11 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-lg bg-foreground px-2.5 py-1 text-center text-[10px] text-background shadow"
            >
              <div className="font-semibold">{t.name}</div>
              <div className="text-[9px] opacity-75">{t.role}</div>
            </motion.div>
          )}
          <button
            type="button"
            onMouseEnter={() => setHovered(i)}
            className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border-2 border-card bg-brand/15 font-mono text-[11px] font-semibold text-brand"
          >
            {t.name[0]}
          </button>
        </div>
      ))}
    </div>
  );
}

/* 22. Multi Step Loader */
function MultiStepLoaderDemo() {
  const steps = ["Fetching registry JSON", "Resolving Tailwind v4 tokens", "Generating UI-SPEC.md"];
  const [step, setStep] = useState(1);
  return (
    <div className="w-full space-y-1.5 rounded-xl border border-border bg-card p-3 text-left text-[11px]">
      {steps.map((s, i) => (
        <button
          key={s}
          type="button"
          onClick={() => setStep(i)}
          className={`flex w-full cursor-pointer items-center gap-2 ${i <= step ? "text-foreground" : "text-muted-foreground/50"}`}
        >
          <CheckCircle2 className={`h-3.5 w-3.5 ${i <= step ? "text-brand" : "text-muted-foreground/40"}`} />
          <span>{s}</span>
        </button>
      ))}
    </div>
  );
}

/* 23. Flip Words */
function FlipWordsDemo() {
  const words = ["modern", "cobalt", "interactive", "AI-ready"];
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((n) => (n + 1) % words.length), 1800);
    return () => clearInterval(t);
  }, []);
  return (
    <div className="text-center text-[15px] font-medium">
      Build{" "}
      <AnimatePresence mode="wait">
        <motion.span
          key={words[i]}
          initial={{ opacity: 0, y: 8, filter: "blur(4px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          exit={{ opacity: 0, y: -8, filter: "blur(4px)" }}
          className="inline-block font-semibold text-brand"
        >
          {words[i]}
        </motion.span>
      </AnimatePresence>{" "}
      websites
    </div>
  );
}

/* 24. Text Generate Effect */
function TextGenerateEffectDemo() {
  const words = ["Craft", "crisp", "interfaces", "with", "real", "motion."];
  return (
    <div className="flex flex-wrap justify-center gap-1.5 text-[14px] font-medium">
      {words.map((w, i) => (
        <motion.span
          key={w}
          initial={{ opacity: 0, filter: "blur(6px)" }}
          animate={{ opacity: 1, filter: "blur(0px)" }}
          transition={{ delay: i * 0.12, duration: 0.4 }}
        >
          {w}
        </motion.span>
      ))}
    </div>
  );
}

/* 25. Colourful Text */
function ColourfulTextDemo() {
  const colors = ["#2563EB", "#0EA5E9", "#10B981", "#6366F1", "#E54D2E"];
  const text = "Colourful";
  return (
    <div className="text-[18px] font-bold tracking-tight">
      {text.split("").map((ch, i) => (
        <motion.span
          key={i}
          animate={{ y: [0, -3, 0] }}
          transition={{ repeat: Infinity, duration: 2, delay: i * 0.08 }}
          style={{ color: colors[i % colors.length] }}
          className="inline-block"
        >
          {ch}
        </motion.span>
      ))}
    </div>
  );
}

/* 26. Encrypted Text */
function EncryptedTextDemo() {
  const target = "SHADCN-HUB";
  const [display, setDisplay] = useState(target);
  const trigger = () => {
    const pool = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
    let step = 0;
    const id = setInterval(() => {
      step++;
      setDisplay(
        target
          .split("")
          .map((ch, idx) => (idx < step ? ch : pool[Math.floor(Math.random() * pool.length)]))
          .join("")
      );
      if (step >= target.length) clearInterval(id);
    }, 40);
  };
  return (
    <button
      type="button"
      onMouseEnter={trigger}
      onClick={trigger}
      className="cursor-pointer rounded-lg border border-border bg-card px-4 py-2 font-mono text-[14px] font-semibold tracking-widest text-brand"
    >
      {display}
    </button>
  );
}

/* 27. Aurora Background */
function AuroraBackgroundDemo() {
  return (
    <div className="relative flex h-[126px] w-full flex-col items-center justify-center overflow-hidden rounded-xl border border-border bg-[#0B0E14] text-white">
      <div className="pointer-events-none absolute -inset-10 animate-pulse bg-[radial-gradient(ellipse_at_20%_30%,rgba(37,99,235,0.45),transparent_55%),radial-gradient(ellipse_at_80%_70%,rgba(16,185,129,0.3),transparent_55%)] blur-xl" />
      <div className="relative z-10 text-[14px] font-semibold">Aurora Ambient</div>
      <div className="relative z-10 mt-1 text-[11px] text-slate-300">Subtle atmospheric mesh backdrop</div>
    </div>
  );
}

/* 28. Spotlight */
function SpotlightDemo() {
  return (
    <div className="relative flex h-[126px] w-full flex-col items-center justify-center overflow-hidden rounded-xl border border-white/10 bg-[#07090E] text-white">
      <div className="pointer-events-none absolute -top-12 left-1/4 h-44 w-44 rotate-45 bg-gradient-to-b from-white/30 via-brand/20 to-transparent blur-2xl" />
      <div className="relative z-10 text-[14px] font-semibold">Spotlight Beam</div>
      <div className="relative z-10 mt-1 text-[11px] text-slate-400">Volumetric hero focus light</div>
    </div>
  );
}

/* 29. Moving Border */
function MovingBorderDemo() {
  return (
    <div className="relative inline-flex overflow-hidden rounded-full p-[1.5px]">
      <span className="absolute inset-[-100%] animate-spin bg-[conic-gradient(from_90deg_at_50%_50%,#2563EB_0%,#38BDF8_25%,transparent_50%,#2563EB_100%)] [animation-duration:3s]" />
      <span className="relative inline-flex items-center gap-1.5 rounded-full bg-card px-4 py-2 text-[12px] font-medium text-foreground">
        Moving Border
        <ChevronRight className="h-3.5 w-3.5 text-brand" />
      </span>
    </div>
  );
}

/* 30. Timeline */
function AceternityTimelineDemo() {
  const milestones = [
    { year: "2026", title: "MCP & AI Prompt Export", desc: "Zero-dependency MCP server + UI-SPEC.md." },
    { year: "2025", title: "51 Ecosystem Hub", desc: "Unified workbench across shadcn libraries." },
  ];
  return (
    <div className="w-full space-y-2.5 border-l-2 border-brand/30 pl-3.5 text-left">
      {milestones.map((m) => (
        <div key={m.year} className="relative">
          <span className="absolute -left-[21px] top-1 h-2.5 w-2.5 rounded-full border-2 border-brand bg-card" />
          <div className="font-mono text-[10px] text-brand">{m.year}</div>
          <div className="text-[12px] font-medium">{m.title}</div>
          <p className="text-[11px] text-muted-foreground">{m.desc}</p>
        </div>
      ))}
    </div>
  );
}

export const ACETERNITY_PREVIEWS: Record<string, React.ComponentType> = {
  "aceternity-floating-navbar-demo": FloatingNavbarDemo,
  "aceternity-navbar-menu-demo": NavbarMenuDemo,
  "aceternity-resizable-navbar-demo": ResizableNavbarDemo,
  "aceternity-floating-dock-demo": FloatingDockDemo,
  "aceternity-sidebar-demo": AceternitySidebarDemo,
  "aceternity-tabs-demo": AceternityTabsDemo,
  "aceternity-3d-card-effect-demo": Card3DEffectDemo,
  "aceternity-bento-grid-demo": AceternityBentoDemo,
  "aceternity-card-spotlight-demo": CardSpotlightDemo,
  "aceternity-card-stack-demo": CardStackDemo,
  "aceternity-evervault-card-demo": EvervaultCardDemo,
  "aceternity-focus-cards-demo": FocusCardsDemo,
  "aceternity-glare-card-demo": GlareCardDemo,
  "aceternity-infinite-moving-cards-demo": InfiniteMovingCardsDemo,
  "aceternity-wobble-card-demo": WobbleCardDemo,
  "aceternity-compare-demo": CompareDemo,
  "aceternity-placeholders-and-vanish-input-demo": PlaceholdersVanishInputDemo,
  "aceternity-file-upload-demo": AceternityFileUploadDemo,
  "aceternity-signup-form-demo": AceternitySignupFormDemo,
  "aceternity-animated-modal-demo": AnimatedModalDemo,
  "aceternity-animated-tooltip-demo": AnimatedTooltipDemo,
  "aceternity-multi-step-loader-demo": MultiStepLoaderDemo,
  "aceternity-flip-words-demo": FlipWordsDemo,
  "aceternity-text-generate-effect-demo": TextGenerateEffectDemo,
  "aceternity-colourful-text-demo": ColourfulTextDemo,
  "aceternity-encrypted-text-demo": EncryptedTextDemo,
  "aceternity-aurora-background-demo": AuroraBackgroundDemo,
  "aceternity-spotlight-demo": SpotlightDemo,
  "aceternity-moving-border-demo": MovingBorderDemo,
  "aceternity-timeline-demo": AceternityTimelineDemo,
};
