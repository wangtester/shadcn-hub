"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  ChevronDown,
  ChevronRight,
  AlertCircle,
  Loader2,
  Check,
  Code2,
  Folder,
  Lock,
  Play,
  Plus,
  BookOpen,
} from "lucide-react";

/* === MasterUI (16/16 = 100% Live) === */
function MasterAccordionDemo() {
  const [open, setOpen] = useState(true);
  return (
    <div className="w-full rounded-xl border border-border bg-card p-3 text-left text-[11px]">
      <button type="button" onClick={() => setOpen((v) => !v)} className="flex w-full cursor-pointer items-center justify-between font-medium">
        <span>Master Accordion</span>
        <ChevronDown className={`h-3.5 w-3.5 transition-transform ${open ? "rotate-180" : ""}`} />
      </button>
      {open && <p className="mt-1 text-muted-foreground">Lightweight expandable disclosure panel.</p>}
    </div>
  );
}

function MasterAlertDemo() {
  return (
    <div className="flex w-full items-center gap-2 rounded-xl border border-brand/25 bg-brand/[0.06] p-3 text-[11px] text-brand">
      <AlertCircle className="h-4 w-4 shrink-0" /> System tokens synchronized.
    </div>
  );
}

function MasterGridDemo({ cols }: { cols: number }) {
  return (
    <div className={`grid w-full gap-1.5 ${cols === 3 ? "grid-cols-3" : "grid-cols-2"}`}>
      {Array.from({ length: cols }, (_, i) => (
        <div key={i} className="rounded-lg border border-border bg-card py-3 text-center font-mono text-[10px] text-muted-foreground">
          Item 0{i + 1}
        </div>
      ))}
    </div>
  );
}

function MasterAvatarDemo() {
  return (
    <div className="flex items-center justify-center gap-2">
      <span className="flex h-9 w-9 items-center justify-center rounded-full bg-brand font-mono text-[11px] font-semibold text-white">MU</span>
      <span className="flex h-9 w-9 items-center justify-center rounded-full border border-border bg-card font-mono text-[11px]">UI</span>
    </div>
  );
}

function MasterBadgeDemo() {
  return (
    <div className="flex gap-1.5">
      <span className="rounded-full bg-brand px-2.5 py-0.5 text-[10px] font-medium text-white">Primary</span>
      <span className="rounded-full border border-border px-2.5 py-0.5 text-[10px]">Neutral</span>
    </div>
  );
}

function MasterBannerDemo() {
  return (
    <div className="flex w-full items-center justify-between rounded-xl border border-border bg-card px-3 py-2 text-[11px]">
      <span>Master UI v3 Released</span>
      <span className="font-mono text-[10px] text-brand">Changelog →</span>
    </div>
  );
}

function MasterBreadcrumbDemo() {
  return (
    <div className="flex items-center gap-1.5 font-mono text-[11px] text-muted-foreground">
      <span>Docs</span><ChevronRight className="h-3 w-3" /><span>Layout</span><ChevronRight className="h-3 w-3" /><span className="text-foreground">Grid</span>
    </div>
  );
}

function MasterBreakdownDemo() {
  return (
    <div className="w-full space-y-1.5 rounded-xl border border-border bg-card p-3">
      <div className="flex h-2.5 w-full overflow-hidden rounded-full">
        <div className="w-1/2 bg-brand" /><div className="w-1/3 bg-sky-400" /><div className="flex-1 bg-emerald-500" />
      </div>
      <div className="flex justify-between font-mono text-[9px] text-muted-foreground"><span>TS 50%</span><span>CSS 33%</span><span>MD 17%</span></div>
    </div>
  );
}

function MasterBulletsDemo() {
  return (
    <ul className="w-full space-y-1 text-left text-[11px] text-muted-foreground">
      <li className="flex items-center gap-2"><span className="h-1.5 w-1.5 rounded-full bg-brand" /> Zero runtime CSS-in-JS</li>
      <li className="flex items-center gap-2"><span className="h-1.5 w-1.5 rounded-full bg-brand" /> Full dark mode parity</li>
    </ul>
  );
}

function MasterBusyDemo() {
  return (
    <div className="inline-flex items-center gap-2 rounded-lg border border-border bg-card px-3.5 py-2 text-[11px]">
      <Loader2 className="h-3.5 w-3.5 animate-spin text-brand" /> Processing...
    </div>
  );
}

function MasterButtonDemo() {
  return (
    <div className="flex gap-2">
      <span className="rounded-lg bg-brand px-3.5 py-1.5 text-[11px] font-medium text-white">Action</span>
      <span className="rounded-lg border border-border bg-card px-3.5 py-1.5 text-[11px]">Cancel</span>
    </div>
  );
}

function MasterCalendarDemo() {
  const [d, setD] = useState(15);
  return (
    <div className="grid w-full grid-cols-7 gap-1 rounded-xl border border-border bg-card p-2 text-center font-mono text-[10px]">
      {[12, 13, 14, 15, 16, 17, 18].map((n) => (
        <button key={n} type="button" onClick={() => setD(n)} className={`cursor-pointer rounded py-1 ${d === n ? "bg-brand text-white" : "hover:bg-muted"}`}>{n}</button>
      ))}
    </div>
  );
}

function MasterCardDemo() {
  return (
    <div className="w-full rounded-xl border border-border bg-card p-3.5 text-left">
      <div className="text-[12px] font-semibold">Master Surface Card</div>
      <p className="mt-0.5 text-[10px] text-muted-foreground">Clean hairline container with balanced spacing.</p>
    </div>
  );
}

/* === Mintlify (16/16 = 100% Live) === */
function MintApiFieldDemo() {
  return (
    <div className="w-full rounded-xl border border-border bg-card p-3 text-left font-mono text-[10px]">
      <div className="flex items-center gap-2">
        <span className="font-semibold text-brand">api_key</span>
        <span className="rounded bg-muted px-1.5 py-0.5 text-[9px] text-muted-foreground">string</span>
        <span className="text-rose-500">required</span>
      </div>
      <p className="mt-1 font-sans text-[11px] text-muted-foreground">Bearer token for authenticating requests.</p>
    </div>
  );
}

function MintChangelogDemo() {
  return (
    <div className="w-full space-y-1 rounded-xl border border-border bg-card p-3 text-left">
      <span className="rounded bg-brand/10 px-2 py-0.5 font-mono text-[9px] text-brand">Dec 2026</span>
      <div className="text-[12px] font-medium">Added MCP &amp; llms.txt Endpoints</div>
    </div>
  );
}

function MintCheckboxDemo() {
  const [on, setOn] = useState(true);
  return (
    <button type="button" onClick={() => setOn((v) => !v)} className="flex cursor-pointer items-center gap-2 text-[12px]">
      <span className={`flex h-4 w-4 items-center justify-center rounded border ${on ? "border-brand bg-brand text-white" : "border-input"}`}>{on && <Check className="h-3 w-3" />}</span>
      <span>Enable API Webhook</span>
    </button>
  );
}

function MintCodeBlockDemo() {
  return (
    <div className="w-full rounded-xl border border-border bg-[#0B0E14] p-3 text-left font-mono text-[10px] text-sky-300">
      <div className="mb-1 flex items-center gap-1 text-[9px] text-slate-400"><Code2 className="h-3 w-3" /> curl</div>
      curl https://api.mintlify.com/v1/docs
    </div>
  );
}

function MintColorPaletteDemo() {
  const swatches = ["#2563EB", "#38BDF8", "#10B981", "#6366F1", "#0F172A"];
  return (
    <div className="flex w-full gap-1.5">
      {swatches.map((c) => <div key={c} className="h-10 flex-1 rounded-lg border border-black/10" style={{ backgroundColor: c }} title={c} />)}
    </div>
  );
}

function MintColorPickerDemo() {
  const [color, setColor] = useState("#2563EB");
  return (
    <div className="flex items-center gap-2 rounded-xl border border-border bg-card px-3 py-2 font-mono text-[11px]">
      <input type="color" value={color} onChange={(e) => setColor(e.target.value)} className="h-6 w-6 cursor-pointer rounded border-0 bg-transparent" />
      <span>{color.toUpperCase()}</span>
    </div>
  );
}

/* === UseLayouts (16/16 = 100% Live) === */
function Ul3dBookDemo() {
  return (
    <motion.div whileHover={{ rotateY: -18 }} className="mx-auto flex h-24 w-20 cursor-pointer flex-col justify-between rounded-r-lg border-l-4 border-brand bg-card p-2.5 text-left shadow-md">
      <BookOpen className="h-4 w-4 text-brand" />
      <div className="text-[10px] font-semibold leading-tight">UI Craft</div>
    </motion.div>
  );
}

function UlAnalogStickDemo() {
  return (
    <div className="flex h-20 w-20 items-center justify-center rounded-full border border-border bg-muted/40">
      <motion.div drag dragConstraints={{ left: -16, right: 16, top: -16, bottom: 16 }} dragElastic={0.2} className="h-9 w-9 cursor-grab rounded-full bg-brand shadow active:cursor-grabbing" />
    </div>
  );
}

function UlBookshelfDemo() {
  return (
    <div className="flex h-20 items-end justify-center gap-1.5 border-b-2 border-border px-4">
      {["#2563EB", "#0EA5E9", "#10B981", "#6366F1"].map((c, i) => (
        <motion.div key={c} whileHover={{ y: -6 }} className="w-5 cursor-pointer rounded-t-sm" style={{ height: 48 + i * 6, backgroundColor: c }} />
      ))}
    </div>
  );
}

function UlBottomMenuDemo() {
  const [active, setActive] = useState("Home");
  return (
    <div className="inline-flex items-center gap-1 rounded-full border border-border bg-card p-1 shadow-sm text-[11px]">
      {["Home", "Explore", "Create"].map((x) => (
        <button key={x} type="button" onClick={() => setActive(x)} className={`cursor-pointer rounded-full px-3 py-1 ${active === x ? "bg-brand text-white" : "text-muted-foreground"}`}>{x}</button>
      ))}
    </div>
  );
}

function UlBucketDemo() {
  const [n, setN] = useState(3);
  return (
    <button type="button" onClick={() => setN((v) => v + 1)} className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-border bg-card px-4 py-2 text-[11px] font-medium">
      <Folder className="h-4 w-4 text-brand" /> Asset Bucket ({n})
    </button>
  );
}

function UlCardFolderDemo({ locked }: { locked?: boolean }) {
  const [open, setOpen] = useState(false);
  return (
    <button type="button" onClick={() => setOpen((v) => !v)} className="w-full cursor-pointer rounded-xl border border-border bg-card p-3 text-left">
      <div className="flex items-center justify-between text-[11px] font-medium">
        <span className="flex items-center gap-1.5">{locked ? <Lock className="h-3.5 w-3.5 text-amber-500" /> : <Folder className="h-3.5 w-3.5 text-brand" />} {locked ? "Confidential" : "Project Folder"}</span>
        <span className="font-mono text-[10px] text-muted-foreground">{open ? "Open" : "Closed"}</span>
      </div>
      {open && <div className="mt-2 rounded bg-muted/50 px-2 py-1 font-mono text-[10px] text-muted-foreground">3 items inside</div>}
    </button>
  );
}

function UlCornerVideoDemo() {
  return (
    <div className="flex h-20 w-36 items-center justify-center gap-1.5 rounded-xl border border-border bg-[#0B0E14] text-[10px] text-white shadow-md">
      <Play className="h-3.5 w-3.5 text-brand" /> PiP Preview
    </div>
  );
}

function UlCoverflowDemo() {
  const [i, setI] = useState(1);
  return (
    <div className="flex items-center justify-center gap-1.5">
      {[0, 1, 2].map((n) => (
        <button key={n} type="button" onClick={() => setI(n)} className={`h-14 w-12 cursor-pointer rounded-lg border transition-all ${i === n ? "scale-110 border-brand bg-brand/15" : "scale-95 border-border bg-card opacity-60"}`} />
      ))}
    </div>
  );
}

function UlCreateMenuDemo() {
  const [open, setOpen] = useState(true);
  return (
    <div className="flex items-center gap-2">
      <button type="button" onClick={() => setOpen((v) => !v)} className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-brand text-white"><Plus className="h-4 w-4" /></button>
      {open && <span className="rounded-lg border border-border bg-card px-3 py-1 text-[11px]">New Doc · Board · Task</span>}
    </div>
  );
}

function UlCurveDrawerDemo() {
  const [open, setOpen] = useState(false);
  return (
    <div className="relative flex h-24 w-full items-center justify-center overflow-hidden rounded-xl border border-border bg-background/60">
      <button type="button" onClick={() => setOpen(true)} className="cursor-pointer rounded-lg border border-border bg-card px-3 py-1 text-[11px]">Curve Drawer</button>
      {open && (
        <div className="absolute inset-x-0 bottom-0 flex items-center justify-between rounded-t-2xl border-t border-border bg-card px-4 py-2.5 text-[11px] shadow">
          <span>Curved Sheet</span>
          <button type="button" onClick={() => setOpen(false)} className="cursor-pointer text-brand">Done</button>
        </div>
      )}
    </div>
  );
}

export const WAVE6_PREVIEWS: Record<string, React.ComponentType> = {
  "masterui-accordion-demo": MasterAccordionDemo,
  "masterui-alert-demo": MasterAlertDemo,
  "masterui-arrangements-demo": () => <MasterGridDemo cols={3} />,
  "masterui-auto-grid-demo": () => <MasterGridDemo cols={3} />,
  "masterui-avatar-demo": MasterAvatarDemo,
  "masterui-badge-demo": MasterBadgeDemo,
  "masterui-banner-demo": MasterBannerDemo,
  "masterui-bento-demo": () => <MasterGridDemo cols={2} />,
  "masterui-breadcrumb-demo": MasterBreadcrumbDemo,
  "masterui-breakdown-demo": MasterBreakdownDemo,
  "masterui-breakout-demo": () => <MasterGridDemo cols={2} />,
  "masterui-bullets-demo": MasterBulletsDemo,
  "masterui-busy-demo": MasterBusyDemo,
  "masterui-button-demo": MasterButtonDemo,
  "masterui-calendar-demo": MasterCalendarDemo,
  "masterui-card-demo": MasterCardDemo,
  "mintlify-accordion-demo": MasterAccordionDemo,
  "mintlify-alert-demo": MasterAlertDemo,
  "mintlify-alert-dialog-demo": MasterAlertDemo,
  "mintlify-api-field-demo": MintApiFieldDemo,
  "mintlify-avatar-demo": MasterAvatarDemo,
  "mintlify-badge-demo": MasterBadgeDemo,
  "mintlify-button-demo": MasterButtonDemo,
  "mintlify-button-group-demo": MasterButtonDemo,
  "mintlify-card-demo": MasterCardDemo,
  "mintlify-changelog-demo": MintChangelogDemo,
  "mintlify-chart-demo": MasterBreakdownDemo,
  "mintlify-checkbox-demo": MintCheckboxDemo,
  "mintlify-code-block-demo": MintCodeBlockDemo,
  "mintlify-collapsible-demo": MasterAccordionDemo,
  "mintlify-color-palette-demo": MintColorPaletteDemo,
  "mintlify-color-picker-demo": MintColorPickerDemo,
  "uselayouts-3d-book-demo": Ul3dBookDemo,
  "uselayouts-accessible-action-demo": MasterButtonDemo,
  "uselayouts-accordionos-demo": MasterAccordionDemo,
  "uselayouts-analog-stick-demo": UlAnalogStickDemo,
  "uselayouts-animated-collection-demo": () => <MasterGridDemo cols={3} />,
  "uselayouts-bento-card-demo": () => <MasterGridDemo cols={2} />,
  "uselayouts-bookshelf-demo": UlBookshelfDemo,
  "uselayouts-bottom-menu-demo": UlBottomMenuDemo,
  "uselayouts-bucket-demo": UlBucketDemo,
  "uselayouts-card-folder-demo": () => <UlCardFolderDemo />,
  "uselayouts-client-card-demo": MasterCardDemo,
  "uselayouts-confidential-folder-demo": () => <UlCardFolderDemo locked />,
  "uselayouts-corner-video-demo": UlCornerVideoDemo,
  "uselayouts-coverflow-drag-demo": UlCoverflowDemo,
  "uselayouts-create-menu-demo": UlCreateMenuDemo,
  "uselayouts-curve-drawer-demo": UlCurveDrawerDemo,
};
