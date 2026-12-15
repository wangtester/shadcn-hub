"use client";

import React, { useState } from "react";
import {
  ChevronDown,
  ChevronRight,
  AlertCircle,
  Paperclip,
  Check,
  Calendar,
  Search,
  Home,
  Settings,
  Users,
  FileText,
  Sparkles,
  Bold,
  Italic,
  Underline,
  Bell,
  Loader2,
  Inbox,
  Send,
  MoreHorizontal,
  Copy,
  Trash2,
} from "lucide-react";

function AccordionDemo() {
  const [open, setOpen] = useState(0);
  const rows = [
    { q: "Is it accessible?", a: "Yes. Follows WAI-ARIA design patterns with full keyboard support." },
    { q: "Is it styled?", a: "Built with Tailwind CSS v4 semantic tokens for light & dark parity." },
  ];
  return (
    <div className="w-full divide-y divide-border rounded-xl border border-border bg-card px-3">
      {rows.map((r, i) => (
        <div key={r.q} className="py-2.5">
          <button
            type="button"
            onClick={() => setOpen(open === i ? -1 : i)}
            className="flex w-full cursor-pointer items-center justify-between text-left text-[12px] font-medium"
          >
            <span>{r.q}</span>
            <ChevronDown className={`h-3.5 w-3.5 text-muted-foreground transition-transform ${open === i ? "rotate-180" : ""}`} />
          </button>
          {open === i && <p className="mt-1.5 text-[11px] text-muted-foreground">{r.a}</p>}
        </div>
      ))}
    </div>
  );
}

function AlertDemo() {
  return (
    <div className="w-full rounded-xl border border-brand/25 bg-brand/[0.05] p-3 text-left">
      <div className="flex items-start gap-2.5">
        <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-brand" />
        <div>
          <div className="text-[12px] font-medium text-foreground">Deployment Ready</div>
          <p className="mt-0.5 text-[11px] text-muted-foreground">
            Your static export built 117 routes with zero TypeScript errors.
          </p>
        </div>
      </div>
    </div>
  );
}

function AttachmentDemo() {
  const [removed, setRemoved] = useState(false);
  return (
    <div className="w-full rounded-xl border border-border bg-card p-3">
      {removed ? (
        <button type="button" onClick={() => setRemoved(false)} className="cursor-pointer text-[11px] text-brand">
          Restore UI-SPEC.md attachment
        </button>
      ) : (
        <div className="flex items-center justify-between gap-2">
          <div className="flex min-w-0 items-center gap-2">
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-brand/10 text-brand">
              <Paperclip className="h-4 w-4" />
            </span>
            <div className="min-w-0">
              <div className="truncate text-[12px] font-medium">UI-SPEC.md</div>
              <div className="font-mono text-[10px] text-muted-foreground">14.2 KB · Markdown</div>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setRemoved(true)}
            className="cursor-pointer rounded px-1.5 py-0.5 text-[11px] text-muted-foreground hover:bg-muted hover:text-foreground"
          >
            ✕
          </button>
        </div>
      )}
    </div>
  );
}

function AvatarDemo() {
  const users = [
    { init: "AL", bg: "bg-brand text-white" },
    { init: "MK", bg: "bg-emerald-600 text-white" },
    { init: "SR", bg: "bg-amber-600 text-white" },
    { init: "+5", bg: "bg-muted text-foreground" },
  ];
  return (
    <div className="flex items-center justify-center -space-x-2">
      {users.map((u) => (
        <span
          key={u.init}
          className={`flex h-9 w-9 items-center justify-center rounded-full border-2 border-card font-mono text-[11px] font-semibold ${u.bg}`}
        >
          {u.init}
        </span>
      ))}
    </div>
  );
}

function BadgeDemo() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-1.5">
      <span className="rounded-full bg-brand px-2.5 py-0.5 text-[11px] font-medium text-white">Default</span>
      <span className="rounded-full bg-secondary px-2.5 py-0.5 text-[11px] font-medium text-secondary-foreground">Secondary</span>
      <span className="rounded-full border border-border px-2.5 py-0.5 text-[11px] font-medium text-foreground">Outline</span>
      <span className="rounded-full bg-destructive/15 px-2.5 py-0.5 text-[11px] font-medium text-destructive">Alert</span>
    </div>
  );
}

function BreadcrumbDemo() {
  const [active, setActive] = useState("Breadcrumb");
  const trail = ["Home", "Components", "Breadcrumb"];
  return (
    <nav className="flex flex-wrap items-center justify-center gap-1.5 rounded-xl border border-border bg-card px-3 py-2.5 text-[12px]">
      {trail.map((step, i) => (
        <React.Fragment key={step}>
          {i > 0 && <ChevronRight className="h-3 w-3 text-muted-foreground/50" />}
          <button
            type="button"
            onClick={() => setActive(step)}
            className={`cursor-pointer transition-colors ${active === step ? "font-medium text-foreground" : "text-muted-foreground hover:text-foreground"}`}
          >
            {step}
          </button>
        </React.Fragment>
      ))}
    </nav>
  );
}

function BubbleDemo() {
  return (
    <div className="w-full space-y-2 text-[11px]">
      <div className="ml-auto w-fit max-w-[82%] rounded-2xl rounded-br-sm bg-brand px-3 py-1.5 text-white">
        Generate a Linear-style navbar.
      </div>
      <div className="w-fit max-w-[85%] rounded-2xl rounded-bl-sm border border-border bg-card px-3 py-1.5 text-foreground">
        Ready — using 1px hairlines &amp; ⌘K trigger.
      </div>
    </div>
  );
}

function ButtonGroupDemo() {
  const [view, setView] = useState<"day" | "week" | "month">("week");
  return (
    <div className="inline-flex overflow-hidden rounded-lg border border-border bg-card">
      {(["day", "week", "month"] as const).map((v) => (
        <button
          key={v}
          type="button"
          onClick={() => setView(v)}
          className={`cursor-pointer border-r border-border px-3 py-1.5 text-[12px] capitalize last:border-r-0 ${
            view === v ? "bg-brand text-white" : "text-muted-foreground hover:bg-muted hover:text-foreground"
          }`}
        >
          {v}
        </button>
      ))}
    </div>
  );
}

function CardDemo() {
  return (
    <div className="w-full rounded-xl border border-border bg-card p-3.5 text-left">
      <div className="text-[13px] font-medium">Create project</div>
      <p className="mt-0.5 text-[11px] text-muted-foreground">Deploy your new app in one click.</p>
      <div className="mt-3 flex justify-end gap-2">
        <span className="rounded-md border border-border px-2.5 py-1 text-[11px] text-muted-foreground">Cancel</span>
        <span className="rounded-md bg-brand px-2.5 py-1 text-[11px] font-medium text-white">Deploy</span>
      </div>
    </div>
  );
}

function ChartMiniDemo() {
  const bars = [42, 68, 54, 86, 62, 94];
  return (
    <div className="flex h-[108px] w-full items-end gap-2 rounded-xl border border-border bg-card p-3">
      {bars.map((h, i) => (
        <div key={i} className="flex flex-1 flex-col items-center gap-1">
          <div className="w-full rounded-t bg-brand/80 transition-all hover:bg-brand" style={{ height: `${h}%` }} />
        </div>
      ))}
    </div>
  );
}

function CheckboxDemo() {
  const [checked, setChecked] = useState(true);
  return (
    <button
      type="button"
      onClick={() => setChecked((v) => !v)}
      className="flex cursor-pointer items-center gap-2.5 rounded-xl border border-border bg-card px-3.5 py-2.5 text-left"
    >
      <span className={`flex h-4 w-4 items-center justify-center rounded border ${checked ? "border-brand bg-brand text-white" : "border-input"}`}>
        {checked && <Check className="h-3 w-3" />}
      </span>
      <span className="text-[12px] font-medium">Accept terms and conditions</span>
    </button>
  );
}

function CollapsibleDemo() {
  const [open, setOpen] = useState(true);
  return (
    <div className="w-full space-y-1.5 rounded-xl border border-border bg-card p-3 text-[11px]">
      <div className="flex items-center justify-between">
        <span className="font-medium">@shadcn/ui starred 3 repos</span>
        <button type="button" onClick={() => setOpen((v) => !v)} className="cursor-pointer rounded border border-border px-1.5 py-0.5 text-[10px] text-muted-foreground">
          {open ? "Hide" : "Show"}
        </button>
      </div>
      <div className="rounded-md border border-border px-2.5 py-1.5 font-mono text-[10px]">@base-ui/react</div>
      {open && <div className="rounded-md border border-border px-2.5 py-1.5 font-mono text-[10px]">tailwindcss-v4</div>}
    </div>
  );
}

function ContextMenuDemo() {
  const [last, setLast] = useState<string | null>(null);
  return (
    <div className="w-full rounded-xl border border-border bg-card p-2 text-[11px]">
      <div className="mb-1 flex items-center justify-between px-2 py-0.5 font-mono text-[10px] text-muted-foreground">
        <span>Context Menu</span>
        {last && <span className="text-brand">{last}</span>}
      </div>
      {[
        { label: "Copy Link", kbd: "⌘C", icon: Copy },
        { label: "Duplicate", kbd: "⌘D", icon: FileText },
        { label: "Delete", kbd: "⌫", icon: Trash2 },
      ].map((item) => (
        <button
          key={item.label}
          type="button"
          onClick={() => setLast(item.label)}
          className="flex w-full cursor-pointer items-center justify-between rounded-md px-2 py-1.5 text-left hover:bg-muted"
        >
          <span className="flex items-center gap-2">
            <item.icon className="h-3 w-3 text-muted-foreground" />
            <span>{item.label}</span>
          </span>
          <span className="font-mono text-[10px] text-muted-foreground">{item.kbd}</span>
        </button>
      ))}
    </div>
  );
}

function DatePickerDemo() {
  const [date, setDate] = useState("Dec 15, 2026");
  const options = ["Dec 15, 2026", "Dec 20, 2026", "Jan 01, 2027"];
  return (
    <div className="w-full space-y-2">
      <div className="flex items-center gap-2 rounded-lg border border-border bg-card px-3 py-2 text-[12px]">
        <Calendar className="h-3.5 w-3.5 text-brand" />
        <span>{date}</span>
      </div>
      <div className="flex gap-1.5">
        {options.map((o) => (
          <button
            key={o}
            type="button"
            onClick={() => setDate(o)}
            className={`flex-1 cursor-pointer rounded-md border px-1.5 py-1 font-mono text-[10px] ${date === o ? "border-brand bg-brand/10 text-brand" : "border-border bg-card text-muted-foreground"}`}
          >
            {o.slice(0, 6)}
          </button>
        ))}
      </div>
    </div>
  );
}

function DirectionDemo() {
  const [dir, setDir] = useState<"ltr" | "rtl">("ltr");
  return (
    <div dir={dir} className="w-full space-y-2 rounded-xl border border-border bg-card p-3">
      <div className="flex items-center justify-between">
        <span className="text-[11px] font-medium">Bi-Directional Layout</span>
        <button
          type="button"
          onClick={() => setDir((d) => (d === "ltr" ? "rtl" : "ltr"))}
          className="cursor-pointer rounded bg-brand/10 px-2 py-0.5 font-mono text-[10px] uppercase text-brand"
        >
          {dir}
        </button>
      </div>
      <p className="text-[11px] text-muted-foreground">Logical start/end spacing adapts automatically.</p>
    </div>
  );
}

function DropdownMenuDemo() {
  const [open, setOpen] = useState(true);
  const [picked, setPicked] = useState("Profile");
  return (
    <div className="w-full space-y-1.5">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-border bg-card px-3 py-1.5 text-[12px] font-medium"
      >
        <span>{picked}</span>
        <ChevronDown className="h-3.5 w-3.5 text-muted-foreground" />
      </button>
      {open && (
        <div className="rounded-lg border border-border bg-card p-1 text-[11px] shadow-sm">
          {["Profile", "Billing", "Team Settings"].map((x) => (
            <button
              key={x}
              type="button"
              onClick={() => {
                setPicked(x);
                setOpen(false);
              }}
              className="flex w-full cursor-pointer items-center justify-between rounded px-2 py-1 text-left hover:bg-muted"
            >
              <span>{x}</span>
              {picked === x && <Check className="h-3 w-3 text-brand" />}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

function EmptyDemo() {
  return (
    <div className="flex w-full flex-col items-center justify-center rounded-xl border border-dashed border-border bg-card/60 py-5 text-center">
      <Inbox className="h-5 w-5 text-muted-foreground/70" />
      <div className="mt-1.5 text-[12px] font-medium">No deployments yet</div>
      <p className="mt-0.5 text-[10px] text-muted-foreground">Push a commit to trigger your first build.</p>
    </div>
  );
}

function FieldDemo() {
  const [val, setVal] = useState("acme-studio");
  return (
    <div className="w-full space-y-1 text-left">
      <label className="text-[11px] font-medium">Workspace Slug</label>
      <input
        value={val}
        onChange={(e) => setVal(e.target.value)}
        className="h-8 w-full rounded-lg border border-input bg-card px-2.5 font-mono text-[12px] outline-none focus:border-brand"
      />
      <p className="text-[10px] text-muted-foreground">https://app.acme.dev/{val || "slug"}</p>
    </div>
  );
}

function HoverCardDemo() {
  const [hover, setHover] = useState(true);
  return (
    <div className="w-full space-y-1.5 text-left">
      <button
        type="button"
        onClick={() => setHover((v) => !v)}
        className="cursor-pointer font-mono text-[12px] font-medium text-brand underline underline-offset-4"
      >
        @shadcn
      </button>
      {hover && (
        <div className="rounded-xl border border-border bg-card p-2.5 text-[11px] shadow-sm">
          <div className="font-medium">shadcn/ui</div>
          <p className="mt-0.5 text-muted-foreground">Accessible components you can copy and paste.</p>
        </div>
      )}
    </div>
  );
}

function InputGroupDemo() {
  const [q, setQ] = useState("");
  return (
    <div className="flex h-9 w-full items-center overflow-hidden rounded-lg border border-input bg-card">
      <span className="border-r border-border bg-muted/50 px-2.5 font-mono text-[11px] text-muted-foreground">https://</span>
      <input
        value={q}
        onChange={(e) => setQ(e.target.value)}
        placeholder="shadcn-hub.dev"
        className="h-full flex-1 bg-transparent px-2.5 text-[12px] outline-none"
      />
    </div>
  );
}

function InputOtpDemo() {
  const [code, setCode] = useState(["4", "8", "2", "9"]);
  return (
    <div className="flex items-center justify-center gap-2">
      {code.map((digit, i) => (
        <input
          key={i}
          value={digit}
          maxLength={1}
          onChange={(e) => {
            const next = [...code];
            next[i] = e.target.value.slice(-1);
            setCode(next);
          }}
          className="h-10 w-9 rounded-lg border border-input bg-card text-center font-mono text-[15px] font-semibold outline-none focus:border-brand"
        />
      ))}
    </div>
  );
}

function InputDemo() {
  const [val, setVal] = useState("");
  return (
    <div className="relative w-full">
      <Search className="pointer-events-none absolute top-1/2 left-2.5 h-3.5 w-3.5 -translate-y-1/2 text-muted-foreground" />
      <input
        value={val}
        onChange={(e) => setVal(e.target.value)}
        placeholder="Search 3,064 components..."
        className="h-9 w-full rounded-lg border border-input bg-card pl-8 pr-3 text-[12px] outline-none focus:border-brand"
      />
    </div>
  );
}

function ItemDemo() {
  return (
    <div className="flex w-full items-center justify-between rounded-xl border border-border bg-card px-3 py-2.5">
      <div className="flex items-center gap-2.5">
        <Sparkles className="h-4 w-4 text-brand" />
        <div>
          <div className="text-[12px] font-medium">Two-factor Auth</div>
          <div className="text-[10px] text-muted-foreground">Enabled via Authenticator App</div>
        </div>
      </div>
      <span className="rounded-full bg-emerald-500/15 px-2 py-0.5 font-mono text-[10px] text-emerald-600 dark:text-emerald-400">Active</span>
    </div>
  );
}

function KbdDemo() {
  return (
    <div className="flex items-center justify-center gap-2 text-[12px] text-muted-foreground">
      <span>Quick Search</span>
      <kbd className="rounded-md border border-border bg-card px-2 py-0.5 font-mono text-[11px] font-medium text-foreground shadow-xs">⌘</kbd>
      <kbd className="rounded-md border border-border bg-card px-2 py-0.5 font-mono text-[11px] font-medium text-foreground shadow-xs">K</kbd>
    </div>
  );
}

function LabelDemo() {
  return (
    <div className="w-full space-y-1.5 text-left">
      <label className="text-[12px] font-medium text-foreground">
        Email address <span className="text-destructive">*</span>
      </label>
      <input placeholder="designer@studio.com" className="h-8 w-full rounded-lg border border-input bg-card px-2.5 text-[12px]" />
    </div>
  );
}

function MarkerDemo() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-3 text-[11px]">
      <span className="inline-flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-emerald-500" />Online</span>
      <span className="inline-flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-amber-500" />Building</span>
      <span className="inline-flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-brand" />Synced</span>
    </div>
  );
}

function MenubarDemo() {
  const [active, setActive] = useState("File");
  const menus = ["File", "Edit", "View", "Profiles"];
  return (
    <div className="w-full space-y-1.5">
      <div className="inline-flex w-full items-center gap-1 rounded-lg border border-border bg-card p-1 text-[12px]">
        {menus.map((m) => (
          <button
            key={m}
            type="button"
            onClick={() => setActive(m)}
            className={`cursor-pointer rounded-md px-2.5 py-1 transition-colors ${active === m ? "bg-brand/10 font-medium text-brand" : "text-muted-foreground hover:bg-muted hover:text-foreground"}`}
          >
            {m}
          </button>
        ))}
      </div>
      <div className="rounded-lg border border-border bg-card px-3 py-1.5 font-mono text-[10px] text-muted-foreground">
        {active} → New Window (⌘N) · Save (⌘S)
      </div>
    </div>
  );
}

function MessageScrollerDemo() {
  return (
    <div className="h-[108px] w-full space-y-1.5 overflow-y-auto rounded-xl border border-border bg-card p-2.5 text-[11px]">
      <div className="rounded-lg bg-muted/60 px-2.5 py-1.5">1. Indexed 51 shadcn ecosystem libraries.</div>
      <div className="rounded-lg bg-muted/60 px-2.5 py-1.5">2. Verified 259+ live interactive previews.</div>
      <div className="rounded-lg bg-brand/10 px-2.5 py-1.5 text-brand">3. Ready to export UI-SPEC.md.</div>
    </div>
  );
}

function MessageDemo() {
  return (
    <div className="flex w-full items-start gap-2.5 rounded-xl border border-border bg-card p-3 text-left">
      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-brand text-[11px] font-bold text-white">AI</span>
      <div className="min-w-0 text-[11px]">
        <div className="font-medium">Assistant</div>
        <p className="mt-0.5 text-muted-foreground">I updated the color tokens to Cobalt #2563EB.</p>
      </div>
    </div>
  );
}

function NativeSelectDemo() {
  const [fw, setFw] = useState("next");
  return (
    <select
      value={fw}
      onChange={(e) => setFw(e.target.value)}
      className="h-9 w-full rounded-lg border border-input bg-card px-3 text-[12px] outline-none focus:border-brand"
    >
      <option value="next">Next.js 16 (App Router)</option>
      <option value="vite">Vite + React 19</option>
      <option value="astro">Astro 5</option>
    </select>
  );
}

function NavigationMenuDemo() {
  const [active, setActive] = useState("Components");
  const links = ["Getting Started", "Components", "Blocks", "Themes"];
  return (
    <nav className="flex w-full flex-wrap items-center justify-center gap-1 rounded-xl border border-border bg-card p-1.5 text-[11px]">
      {links.map((l) => (
        <button
          key={l}
          type="button"
          onClick={() => setActive(l)}
          className={`cursor-pointer rounded-md px-2.5 py-1 font-medium transition-colors ${active === l ? "bg-brand text-white" : "text-muted-foreground hover:bg-muted hover:text-foreground"}`}
        >
          {l}
        </button>
      ))}
    </nav>
  );
}

function PaginationDemo() {
  const [page, setPage] = useState(2);
  return (
    <div className="flex items-center justify-center gap-1 font-mono text-[11px]">
      <button
        type="button"
        onClick={() => setPage((p) => Math.max(1, p - 1))}
        className="cursor-pointer rounded-md border border-border bg-card px-2 py-1 text-muted-foreground hover:text-foreground"
      >
        Prev
      </button>
      {[1, 2, 3, 4].map((n) => (
        <button
          key={n}
          type="button"
          onClick={() => setPage(n)}
          className={`h-7 w-7 cursor-pointer rounded-md border ${page === n ? "border-transparent bg-brand text-white" : "border-border bg-card text-muted-foreground hover:text-foreground"}`}
        >
          {n}
        </button>
      ))}
      <button
        type="button"
        onClick={() => setPage((p) => Math.min(4, p + 1))}
        className="cursor-pointer rounded-md border border-border bg-card px-2 py-1 text-muted-foreground hover:text-foreground"
      >
        Next
      </button>
    </div>
  );
}

function PopoverDemo() {
  const [open, setOpen] = useState(true);
  return (
    <div className="w-full space-y-1.5 text-center">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="cursor-pointer rounded-lg border border-border bg-card px-3 py-1.5 text-[12px] font-medium"
      >
        Dimensions
      </button>
      {open && (
        <div className="mx-auto grid max-w-[200px] grid-cols-2 gap-1.5 rounded-lg border border-border bg-card p-2 text-[11px] shadow-sm">
          <span className="text-muted-foreground">Width</span>
          <span className="font-mono text-right">1280px</span>
          <span className="text-muted-foreground">Radius</span>
          <span className="font-mono text-right">10px</span>
        </div>
      )}
    </div>
  );
}

function ProgressDemo() {
  const [pct, setPct] = useState(68);
  return (
    <div className="w-full space-y-2">
      <div className="flex items-center justify-between font-mono text-[11px]">
        <span className="text-muted-foreground">Indexing registry</span>
        <button type="button" onClick={() => setPct((p) => (p >= 100 ? 35 : p + 15))} className="cursor-pointer text-brand">
          {pct}%
        </button>
      </div>
      <div className="h-2 w-full overflow-hidden rounded-full bg-muted">
        <div className="h-full rounded-full bg-brand transition-all duration-300" style={{ width: `${pct}%` }} />
      </div>
    </div>
  );
}

function QuestionnaireDemo() {
  const [choice, setChoice] = useState("Cursor");
  return (
    <div className="w-full space-y-2 rounded-xl border border-border bg-card p-3 text-left">
      <div className="text-[11px] font-medium">Primary AI Coding IDE?</div>
      <div className="flex flex-wrap gap-1.5">
        {["Cursor", "Claude Code", "Windsurf"].map((opt) => (
          <button
            key={opt}
            type="button"
            onClick={() => setChoice(opt)}
            className={`cursor-pointer rounded-md border px-2.5 py-1 text-[11px] ${choice === opt ? "border-brand bg-brand/10 font-medium text-brand" : "border-border text-muted-foreground"}`}
          >
            {opt}
          </button>
        ))}
      </div>
    </div>
  );
}

function RadioGroupDemo() {
  const [val, setVal] = useState("comfortable");
  return (
    <div className="w-full space-y-1.5 rounded-xl border border-border bg-card p-3">
      {["default", "comfortable", "compact"].map((opt) => (
        <button
          key={opt}
          type="button"
          onClick={() => setVal(opt)}
          className="flex w-full cursor-pointer items-center gap-2 text-[12px] capitalize"
        >
          <span className={`flex h-4 w-4 items-center justify-center rounded-full border ${val === opt ? "border-brand" : "border-input"}`}>
            {val === opt && <span className="h-2 w-2 rounded-full bg-brand" />}
          </span>
          <span>{opt}</span>
        </button>
      ))}
    </div>
  );
}

function ResizableDemo() {
  const [split, setSplit] = useState(40);
  return (
    <div className="flex h-[92px] w-full overflow-hidden rounded-xl border border-border bg-card font-mono text-[11px]">
      <div style={{ width: `${split}%` }} className="flex items-center justify-center bg-muted/40 transition-all">
        Sidebar {split}%
      </div>
      <button
        type="button"
        onClick={() => setSplit((s) => (s === 40 ? 60 : 40))}
        title="Toggle split"
        className="w-2 cursor-col-resize bg-border transition-colors hover:bg-brand"
      />
      <div className="flex flex-1 items-center justify-center">Content {100 - split}%</div>
    </div>
  );
}

function ScrollAreaDemo() {
  return (
    <div className="h-[104px] w-full space-y-1 overflow-y-auto rounded-xl border border-border bg-card p-2.5 font-mono text-[11px]">
      {["v4.0.0 — Tailwind CSS v4", "v3.9.0 — Base UI Nova", "v3.8.0 — Charts Pack", "v3.7.0 — Sidebar Layout", "v3.6.0 — Command Palette"].map((t) => (
        <div key={t} className="border-b border-border/60 py-1 last:border-b-0 text-muted-foreground">
          {t}
        </div>
      ))}
    </div>
  );
}

function SelectDemo() {
  const [theme, setTheme] = useState("Cobalt");
  return (
    <div className="w-full space-y-1.5">
      <div className="flex items-center justify-between rounded-lg border border-input bg-card px-3 py-2 text-[12px]">
        <span>Theme: {theme}</span>
        <ChevronDown className="h-3.5 w-3.5 text-muted-foreground" />
      </div>
      <div className="flex gap-1">
        {["Cobalt", "Linear", "Geist"].map((t) => (
          <button
            key={t}
            type="button"
            onClick={() => setTheme(t)}
            className={`flex-1 cursor-pointer rounded border py-1 text-[10px] ${theme === t ? "border-brand bg-brand/10 text-brand" : "border-border text-muted-foreground"}`}
          >
            {t}
          </button>
        ))}
      </div>
    </div>
  );
}

function SeparatorDemo() {
  return (
    <div className="w-full rounded-xl border border-border bg-card p-3 text-left">
      <div className="text-[12px] font-medium">shadcn/ui</div>
      <div className="my-2 h-px w-full bg-border" />
      <div className="flex items-center gap-3 text-[11px] text-muted-foreground">
        <span>Docs</span>
        <span className="h-3 w-px bg-border" />
        <span>Source</span>
        <span className="h-3 w-px bg-border" />
        <span>MIT</span>
      </div>
    </div>
  );
}

function SidebarDemo() {
  const [active, setActive] = useState("Overview");
  const nav = [
    { label: "Overview", icon: Home },
    { label: "Team", icon: Users },
    { label: "Settings", icon: Settings },
  ];
  return (
    <div className="flex h-[112px] w-full overflow-hidden rounded-xl border border-border bg-card text-[11px]">
      <div className="w-28 border-r border-border bg-muted/30 p-1.5 space-y-0.5">
        {nav.map((n) => (
          <button
            key={n.label}
            type="button"
            onClick={() => setActive(n.label)}
            className={`flex w-full cursor-pointer items-center gap-1.5 rounded-md px-2 py-1 text-left ${active === n.label ? "bg-brand/10 font-medium text-brand" : "text-muted-foreground hover:text-foreground"}`}
          >
            <n.icon className="h-3 w-3" />
            <span>{n.label}</span>
          </button>
        ))}
      </div>
      <div className="flex flex-1 flex-col justify-center px-3">
        <div className="font-mono text-[10px] text-muted-foreground">Active Route</div>
        <div className="text-[13px] font-medium">{active}</div>
      </div>
    </div>
  );
}

function SkeletonDemo() {
  return (
    <div className="flex w-full items-center gap-3 rounded-xl border border-border bg-card p-3">
      <div className="h-9 w-9 shrink-0 animate-pulse rounded-full bg-muted" />
      <div className="flex-1 space-y-2">
        <div className="h-2.5 w-3/4 animate-pulse rounded bg-muted" />
        <div className="h-2.5 w-1/2 animate-pulse rounded bg-muted" />
      </div>
    </div>
  );
}

function SliderDemo() {
  const [val, setVal] = useState(64);
  return (
    <div className="w-full space-y-2 rounded-xl border border-border bg-card p-3">
      <div className="flex justify-between font-mono text-[11px]">
        <span className="text-muted-foreground">Opacity</span>
        <span className="text-foreground">{val}%</span>
      </div>
      <input
        type="range"
        min={0}
        max={100}
        value={val}
        onChange={(e) => setVal(Number(e.target.value))}
        className="w-full accent-brand cursor-pointer"
      />
    </div>
  );
}

function SonnerDemo() {
  const [shown, setShown] = useState(true);
  return (
    <div className="w-full space-y-2 text-center">
      <button
        type="button"
        onClick={() => setShown(true)}
        className="cursor-pointer rounded-lg border border-border bg-card px-3 py-1 text-[11px] font-medium hover:border-brand/40"
      >
        Trigger Toast
      </button>
      {shown && (
        <div className="flex items-center justify-between rounded-lg border border-border bg-card px-3 py-2 text-left text-[11px] shadow-sm">
          <span>Event has been created</span>
          <button type="button" onClick={() => setShown(false)} className="cursor-pointer font-mono text-[10px] text-brand">
            Undo
          </button>
        </div>
      )}
    </div>
  );
}

function SpinnerDemo() {
  return (
    <div className="flex items-center justify-center gap-2.5 text-[12px] text-muted-foreground">
      <Loader2 className="h-4 w-4 animate-spin text-brand" />
      <span>Compiling 117 routes...</span>
    </div>
  );
}

function SwitchDemo() {
  const [on, setOn] = useState(true);
  return (
    <button
      type="button"
      onClick={() => setOn((v) => !v)}
      className="flex cursor-pointer items-center gap-3 rounded-xl border border-border bg-card px-3.5 py-2.5"
    >
      <span className={`flex h-5 w-9 items-center rounded-full p-0.5 transition-colors ${on ? "bg-brand" : "bg-muted"}`}>
        <span className={`h-4 w-4 rounded-full bg-white shadow transition-transform ${on ? "translate-x-4" : "translate-x-0"}`} />
      </span>
      <span className="text-[12px] font-medium">Airplane Mode</span>
    </button>
  );
}

function TableDemo() {
  return (
    <div className="w-full overflow-hidden rounded-xl border border-border bg-card text-[11px]">
      <div className="grid grid-cols-3 border-b border-border bg-muted/40 px-3 py-1.5 font-mono text-[10px] text-muted-foreground">
        <span>Invoice</span>
        <span>Status</span>
        <span className="text-right">Amount</span>
      </div>
      {[
        { id: "INV001", status: "Paid", amt: "$250.00" },
        { id: "INV002", status: "Pending", amt: "$150.00" },
      ].map((r) => (
        <div key={r.id} className="grid grid-cols-3 border-b border-border/60 px-3 py-1.5 last:border-b-0">
          <span className="font-mono">{r.id}</span>
          <span className="text-muted-foreground">{r.status}</span>
          <span className="text-right font-mono tabular-nums">{r.amt}</span>
        </div>
      ))}
    </div>
  );
}

function TextareaDemo() {
  const [msg, setMsg] = useState("");
  return (
    <div className="w-full space-y-1.5">
      <textarea
        rows={2}
        value={msg}
        onChange={(e) => setMsg(e.target.value)}
        placeholder="Describe your UI specification..."
        className="w-full resize-none rounded-lg border border-input bg-card p-2 text-[12px] outline-none focus:border-brand"
      />
      <div className="flex justify-end">
        <span className="inline-flex items-center gap-1 rounded-md bg-brand px-2.5 py-1 text-[11px] font-medium text-white">
          <Send className="h-3 w-3" /> Send
        </span>
      </div>
    </div>
  );
}

function ToastDemo() {
  return (
    <div className="flex w-full items-center justify-between gap-2 rounded-xl border border-border bg-card px-3 py-2.5 shadow-sm">
      <div className="flex items-center gap-2 text-[11px]">
        <Bell className="h-3.5 w-3.5 text-brand" />
        <span>Scheduled: Catch up at 10:00 AM</span>
      </div>
      <MoreHorizontal className="h-3.5 w-3.5 text-muted-foreground" />
    </div>
  );
}

function ToggleDemo() {
  const [active, setActive] = useState<string[]>(["bold"]);
  const flip = (k: string) =>
    setActive((cur) => (cur.includes(k) ? cur.filter((x) => x !== k) : [...cur, k]));
  return (
    <div className="inline-flex items-center gap-1 rounded-lg border border-border bg-card p-1">
      {[
        { id: "bold", icon: Bold },
        { id: "italic", icon: Italic },
        { id: "underline", icon: Underline },
      ].map((t) => (
        <button
          key={t.id}
          type="button"
          onClick={() => flip(t.id)}
          className={`flex h-7 w-7 cursor-pointer items-center justify-center rounded-md transition-colors ${active.includes(t.id) ? "bg-brand/15 text-brand" : "text-muted-foreground hover:bg-muted"}`}
        >
          <t.icon className="h-3.5 w-3.5" />
        </button>
      ))}
    </div>
  );
}

function TooltipDemo() {
  const [show, setShow] = useState(true);
  return (
    <div className="flex flex-col items-center gap-1.5">
      {show && (
        <span className="rounded-md bg-foreground px-2.5 py-1 font-mono text-[10px] text-background shadow">
          Add to library (⌘S)
        </span>
      )}
      <button
        type="button"
        onClick={() => setShow((v) => !v)}
        className="cursor-pointer rounded-lg border border-border bg-card px-3 py-1.5 text-[12px] font-medium"
      >
        Hover / Click
      </button>
    </div>
  );
}

export const SHADCN_CORE_PREVIEWS: Record<string, React.ComponentType> = {
  "shadcn-accordion-demo": AccordionDemo,
  "shadcn-alert-demo": AlertDemo,
  "shadcn-attachment-demo": AttachmentDemo,
  "shadcn-avatar-demo": AvatarDemo,
  "shadcn-badge-demo": BadgeDemo,
  "shadcn-breadcrumb-demo": BreadcrumbDemo,
  "shadcn-bubble-demo": BubbleDemo,
  "shadcn-button-group-demo": ButtonGroupDemo,
  "shadcn-card-demo": CardDemo,
  "shadcn-chart-demo": ChartMiniDemo,
  "shadcn-checkbox-demo": CheckboxDemo,
  "shadcn-collapsible-demo": CollapsibleDemo,
  "shadcn-context-menu-demo": ContextMenuDemo,
  "shadcn-date-picker-demo": DatePickerDemo,
  "shadcn-direction-demo": DirectionDemo,
  "shadcn-dropdown-menu-demo": DropdownMenuDemo,
  "shadcn-empty-demo": EmptyDemo,
  "shadcn-field-demo": FieldDemo,
  "shadcn-hover-card-demo": HoverCardDemo,
  "shadcn-input-group-demo": InputGroupDemo,
  "shadcn-input-otp-demo": InputOtpDemo,
  "shadcn-input-demo": InputDemo,
  "shadcn-item-demo": ItemDemo,
  "shadcn-kbd-demo": KbdDemo,
  "shadcn-label-demo": LabelDemo,
  "shadcn-marker-demo": MarkerDemo,
  "shadcn-menubar-demo": MenubarDemo,
  "shadcn-message-scroller-demo": MessageScrollerDemo,
  "shadcn-message-demo": MessageDemo,
  "shadcn-native-select-demo": NativeSelectDemo,
  "shadcn-navigation-menu-demo": NavigationMenuDemo,
  "shadcn-pagination-demo": PaginationDemo,
  "shadcn-popover-demo": PopoverDemo,
  "shadcn-progress-demo": ProgressDemo,
  "shadcn-questionnaire-demo": QuestionnaireDemo,
  "shadcn-radio-group-demo": RadioGroupDemo,
  "shadcn-resizable-demo": ResizableDemo,
  "shadcn-scroll-area-demo": ScrollAreaDemo,
  "shadcn-select-demo": SelectDemo,
  "shadcn-separator-demo": SeparatorDemo,
  "shadcn-sidebar-demo": SidebarDemo,
  "shadcn-skeleton-demo": SkeletonDemo,
  "shadcn-slider-demo": SliderDemo,
  "shadcn-sonner-demo": SonnerDemo,
  "shadcn-spinner-demo": SpinnerDemo,
  "shadcn-switch-demo": SwitchDemo,
  "shadcn-table-demo": TableDemo,
  "shadcn-textarea-demo": TextareaDemo,
  "shadcn-toast-demo": ToastDemo,
  "shadcn-toggle-demo": ToggleDemo,
  "shadcn-tooltip-demo": TooltipDemo,
};
