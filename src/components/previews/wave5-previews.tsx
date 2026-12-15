"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  Shield,
  Inbox,
  Play,
  Sparkles,
  Key,
  CreditCard,
  Sidebar,
  ShoppingCart,
  Check,
  Copy,
  Upload,
  Search,
  Calendar,
  Bell,
  Send,
  GitBranch,
  Paperclip,
  MessageSquare,
} from "lucide-react";

/* === CraftUI (16/16 = 100% Live) === */
function CraftApprovalDemo() {
  const [ok, setOk] = useState(false);
  return (
    <div className="w-full space-y-2 rounded-xl border border-border bg-card p-3 text-left text-[11px]">
      <div className="flex items-center justify-between font-medium"><span className="flex items-center gap-1.5"><Shield className="h-3.5 w-3.5 text-brand" /> Agent Approval</span><span className="font-mono text-[9px] text-brand">{ok ? "Approved" : "Pending"}</span></div>
      <button type="button" onClick={() => setOk((v) => !v)} className="w-full cursor-pointer rounded-md bg-brand py-1 text-[11px] font-medium text-white">{ok ? "Revoke" : "Approve Action"}</button>
    </div>
  );
}

function CraftInboxDemo() {
  const [sel, setSel] = useState(0);
  return (
    <div className="w-full divide-y divide-border rounded-xl border border-border bg-card text-left text-[11px]">
      {["PR #142 Review Ready", "Deploy Staging Passed"].map((t, i) => (
        <button key={t} type="button" onClick={() => setSel(i)} className={`flex w-full cursor-pointer items-center gap-2 px-3 py-2 ${sel === i ? "bg-brand/[0.06] text-brand" : ""}`}>
          <Inbox className="h-3.5 w-3.5 shrink-0" /><span className="truncate">{t}</span>
        </button>
      ))}
    </div>
  );
}

function CraftAgentRunDemo() {
  return (
    <div className="w-full space-y-1.5 rounded-xl border border-border bg-card p-3 text-left font-mono text-[10px]">
      <div className="flex items-center justify-between"><span className="flex items-center gap-1.5 text-foreground"><Play className="h-3 w-3 text-emerald-500" /> Run #482</span><span className="text-emerald-500">1.2s</span></div>
      <div className="text-muted-foreground">3 tool calls · 0 errors</div>
    </div>
  );
}

function CraftAiAnalystDemo() {
  return (
    <div className="w-full rounded-xl border border-border bg-card p-3 text-left text-[11px]">
      <div className="flex items-center gap-1.5 font-medium text-brand"><Sparkles className="h-3.5 w-3.5" /> AI Analyst Summary</div>
      <p className="mt-1 text-muted-foreground">MRR grew +18.4% QoQ driven by self-serve Pro upgrades.</p>
    </div>
  );
}

function CraftAiChatDemo() {
  return (
    <div className="w-full space-y-1.5 text-[11px]">
      <div className="ml-auto w-fit rounded-xl bg-brand px-2.5 py-1 text-white">Audit conversion funnel</div>
      <div className="w-fit rounded-xl border border-border bg-card px-2.5 py-1">Step 2 drop-off is 14% — recommending inline OTP.</div>
    </div>
  );
}

function CraftApiKeysDemo() {
  const [copied, setCopied] = useState(false);
  return (
    <div className="flex w-full items-center justify-between rounded-xl border border-border bg-card px-3 py-2 font-mono text-[10px]">
      <span className="flex items-center gap-1.5"><Key className="h-3.5 w-3.5 text-brand" /> sk_live_••••94a2</span>
      <button type="button" onClick={() => { setCopied(true); setTimeout(() => setCopied(false), 1200); }} className="cursor-pointer text-brand">{copied ? "Copied" : "Copy"}</button>
    </div>
  );
}

function CraftArcCarouselDemo() {
  const [i, setI] = useState(1);
  return (
    <div className="flex items-center justify-center gap-2">
      {["01", "02", "03"].map((n, idx) => (
        <button key={n} type="button" onClick={() => setI(idx)} className={`flex h-12 w-14 cursor-pointer items-center justify-center rounded-xl border font-mono text-[11px] transition-all ${i === idx ? "-translate-y-1.5 border-brand bg-brand/10 text-brand shadow-sm" : "border-border bg-card opacity-65"}`}>
          {n}
        </button>
      ))}
    </div>
  );
}

function CraftBillingDemo() {
  return (
    <div className="flex w-full items-center justify-between rounded-xl border border-border bg-card p-3 text-[11px]">
      <span className="flex items-center gap-2"><CreditCard className="h-4 w-4 text-brand" /> Visa •••• 4242</span>
      <span className="font-mono text-[10px] text-emerald-500">Active</span>
    </div>
  );
}

function CraftCitedAnswerDemo() {
  return (
    <div className="w-full rounded-xl border border-border bg-card p-3 text-left text-[11px]">
      <span>Base UI provides unstyled accessible primitives </span>
      <span className="rounded bg-brand/15 px-1 font-mono text-[9px] text-brand">[1]</span>
      <span> with Tailwind v4 styling.</span>
    </div>
  );
}

function makeCraftSidebar(variant: string) {
  return function CraftSidebarDemo() {
    const [active, setActive] = useState("Home");
    return (
      <div className="flex h-24 w-full overflow-hidden rounded-xl border border-border bg-card text-[11px]">
        <div className="w-28 border-r border-border bg-muted/30 p-1.5 space-y-0.5">
          <div className="flex items-center gap-1 px-1.5 py-0.5 font-mono text-[9px] text-muted-foreground"><Sidebar className="h-3 w-3" /> {variant}</div>
          {["Home", "Projects"].map((x) => (
            <button key={x} type="button" onClick={() => setActive(x)} className={`block w-full cursor-pointer rounded px-2 py-0.5 text-left ${active === x ? "bg-brand/10 font-medium text-brand" : "text-muted-foreground"}`}>{x}</button>
          ))}
        </div>
        <div className="flex flex-1 items-center justify-center font-medium">{active}</div>
      </div>
    );
  };
}

function CraftImageSphereDemo() {
  return (
    <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 12, ease: "linear" }} className="flex h-20 w-20 items-center justify-center rounded-full border border-dashed border-brand/50 bg-brand/[0.06] font-mono text-[10px] text-brand">
      3D Sphere
    </motion.div>
  );
}

function CraftMosaicCardDemo() {
  return (
    <div className="grid w-full grid-cols-3 gap-1.5 rounded-xl border border-border bg-card p-2">
      <div className="col-span-2 h-14 rounded-lg bg-brand/15" />
      <div className="h-14 rounded-lg bg-sky-500/20" />
    </div>
  );
}

function CraftMrrMovementsDemo() {
  return (
    <div className="grid w-full grid-cols-3 gap-1.5 text-center font-mono text-[10px]">
      <div className="rounded-lg border border-border bg-card p-2"><div className="text-emerald-500">+$12.4k</div><div className="text-[9px] text-muted-foreground">New</div></div>
      <div className="rounded-lg border border-border bg-card p-2"><div className="text-brand">+$4.2k</div><div className="text-[9px] text-muted-foreground">Expand</div></div>
      <div className="rounded-lg border border-border bg-card p-2"><div className="text-destructive">-$1.1k</div><div className="text-[9px] text-muted-foreground">Churn</div></div>
    </div>
  );
}

/* === PrestigeUI (16/16 = 100% Live) === */
function PrestigeAddCartDemo() {
  const [n, setN] = useState(0);
  return (
    <button type="button" onClick={() => setN((v) => v + 1)} className="inline-flex cursor-pointer items-center gap-2 rounded-lg bg-brand px-4 py-2 text-[12px] font-medium text-white">
      <ShoppingCart className="h-3.5 w-3.5" /> Add to Cart {n > 0 ? `(${n})` : ""}
    </button>
  );
}

function PrestigeAgentBuildDemo() {
  return (
    <div className="w-full rounded-xl border border-border bg-card p-3 text-left font-mono text-[10px]">
      <div className="text-brand">Agent Build · v1.4</div>
      <div className="mt-1 text-muted-foreground">✓ Parsed 12 tokens · ✓ Compiled TSX</div>
    </div>
  );
}

function PrestigeMiniBars({ label, color }: { label: string; color: string }) {
  const heights = [38, 62, 48, 84, 70, 92];
  return (
    <div className="w-full rounded-xl border border-border bg-card p-3">
      <div className="mb-2 flex justify-between font-mono text-[10px]"><span>{label}</span><span className="text-emerald-500">+14%</span></div>
      <div className="flex h-16 items-end gap-1.5">
        {heights.map((h, i) => <div key={i} className="flex-1 rounded-t" style={{ height: `${h}%`, backgroundColor: color }} />)}
      </div>
    </div>
  );
}

function PrestigeArticleCardDemo() {
  return (
    <div className="w-full rounded-xl border border-border bg-card p-3 text-left">
      <span className="font-mono text-[9px] text-brand">EDITORIAL</span>
      <div className="mt-1 text-[12px] font-semibold">Crafted Micro-Interactions in 2026</div>
      <p className="mt-0.5 text-[10px] text-muted-foreground">4 min read · Design Systems</p>
    </div>
  );
}

function PrestigeAsyncBtnDemo() {
  const [loading, setLoading] = useState(false);
  return (
    <button type="button" onClick={() => { setLoading(true); setTimeout(() => setLoading(false), 800); }} className="inline-flex cursor-pointer items-center gap-2 rounded-lg bg-brand px-4 py-2 text-[12px] font-medium text-white">
      {loading && <span className="h-3 w-3 animate-spin rounded-full border-2 border-white/30 border-t-white" />}
      {loading ? "Saving..." : "Save Changes"}
    </button>
  );
}

function PrestigeAvatarCropDemo() {
  const [zoom, setZoom] = useState(1.1);
  return (
    <div className="flex w-full items-center gap-3 rounded-xl border border-border bg-card p-3">
      <div className="flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-full border-2 border-brand bg-brand/15 font-mono text-[12px] font-bold text-brand" style={{ transform: `scale(${zoom})` }}>
        PR
      </div>
      <input type="range" min={0.9} max={1.3} step={0.05} value={zoom} onChange={(e) => setZoom(Number(e.target.value))} className="flex-1 cursor-pointer accent-brand" />
    </div>
  );
}

function PrestigeButtonsDemo() {
  return (
    <div className="flex flex-wrap justify-center gap-2">
      <span className="rounded-lg bg-brand px-3 py-1.5 text-[11px] font-medium text-white">Primary</span>
      <span className="rounded-lg border border-border bg-card px-3 py-1.5 text-[11px]">Outline</span>
      <span className="rounded-lg bg-muted px-3 py-1.5 text-[11px]">Soft</span>
    </div>
  );
}

function PrestigeCalHeatmapDemo() {
  return (
    <div className="grid w-full grid-cols-7 gap-1 rounded-xl border border-border bg-card p-2.5">
      {[1, 2, 4, 3, 2, 1, 3, 4, 2, 1, 3, 4, 2, 3].map((v, i) => (
        <span key={i} className="h-4 rounded-xs" style={{ backgroundColor: `rgba(37,99,235,${v * 0.22})` }} />
      ))}
    </div>
  );
}

function PrestigeCandlestickDemo() {
  const candles = [
    { h: 52, y: 12, up: true },
    { h: 36, y: 24, up: false },
    { h: 60, y: 8, up: true },
    { h: 42, y: 18, up: true },
    { h: 30, y: 28, up: false },
  ];
  return (
    <div className="flex h-24 w-full items-end justify-around rounded-xl border border-border bg-card p-3">
      {candles.map((c, i) => (
        <div key={i} className="flex flex-col items-center">
          <span className={`w-2.5 rounded-xs ${c.up ? "bg-emerald-500" : "bg-rose-500"}`} style={{ height: c.h }} />
        </div>
      ))}
    </div>
  );
}

function PrestigeCardsDemo() {
  return (
    <div className="grid w-full grid-cols-2 gap-2 text-left">
      <div className="rounded-xl border border-border bg-card p-3"><div className="text-[11px] font-medium">Card A</div><div className="text-[10px] text-muted-foreground">Elevated</div></div>
      <div className="rounded-xl border border-brand/30 bg-brand/[0.04] p-3"><div className="text-[11px] font-medium text-brand">Card B</div><div className="text-[10px] text-muted-foreground">Accent</div></div>
    </div>
  );
}

function PrestigeCompareCardDemo() {
  return (
    <div className="grid w-full grid-cols-2 gap-2 text-left text-[11px]">
      <div className="rounded-lg border border-border bg-card p-2.5"><div className="font-mono text-[10px] text-muted-foreground">Starter</div><div className="font-semibold">$19</div></div>
      <div className="rounded-lg border border-brand bg-brand/[0.04] p-2.5"><div className="font-mono text-[10px] text-brand">Scale</div><div className="font-semibold">$79</div></div>
    </div>
  );
}

function PrestigeContactCardDemo() {
  return (
    <div className="flex w-full items-center gap-3 rounded-xl border border-border bg-card p-3 text-left">
      <span className="flex h-9 w-9 items-center justify-center rounded-full bg-brand/15 font-mono text-[11px] font-semibold text-brand">CL</span>
      <div><div className="text-[12px] font-medium">Claire Lin</div><div className="text-[10px] text-muted-foreground">claire@prestigeui.com</div></div>
    </div>
  );
}

function PrestigeCopyBtnDemo() {
  const [ok, setOk] = useState(false);
  return (
    <button type="button" onClick={() => { setOk(true); setTimeout(() => setOk(false), 1200); }} className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-border bg-card px-3 py-1.5 font-mono text-[11px]">
      {ok ? <Check className="h-3.5 w-3.5 text-emerald-500" /> : <Copy className="h-3.5 w-3.5 text-brand" />}
      {ok ? "Copied" : "Copy Snippet"}
    </button>
  );
}

function PrestigeCsvImportDemo() {
  const [rows, setRows] = useState(128);
  return (
    <button type="button" onClick={() => setRows((r) => r + 64)} className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl border border-dashed border-border bg-card py-4 text-[11px]">
      <Upload className="h-4 w-4 text-brand" /> Import CSV ({rows} rows parsed)
    </button>
  );
}

/* === DesignMe (16/16 = 100% Live) === */
function DesignMeActionCardsDemo() {
  return (
    <div className="grid w-full grid-cols-2 gap-2 text-left text-[11px]">
      <div className="rounded-xl border border-border bg-card p-3 hover:border-brand/40"><div className="font-medium">New Prompt</div><div className="text-[10px] text-muted-foreground">Start blank</div></div>
      <div className="rounded-xl border border-border bg-card p-3 hover:border-brand/40"><div className="font-medium">Import Repo</div><div className="text-[10px] text-muted-foreground">GitHub URL</div></div>
    </div>
  );
}

function DesignMeAgentTimelineDemo() {
  return (
    <div className="w-full space-y-1.5 border-l-2 border-brand/30 pl-3 text-left text-[11px]">
      <div><span className="font-mono text-[9px] text-brand">00:01</span> Planned 4 components</div>
      <div><span className="font-mono text-[9px] text-emerald-500">00:03</span> Verified TypeScript</div>
    </div>
  );
}

function DesignMeAnswerBarDemo() {
  const [liked, setLiked] = useState(true);
  return (
    <div className="inline-flex items-center gap-2 rounded-lg border border-border bg-card px-3 py-1.5 text-[11px]">
      <button type="button" onClick={() => setLiked((v) => !v)} className={`cursor-pointer ${liked ? "text-brand font-medium" : "text-muted-foreground"}`}>Helpful ✓</button>
      <span className="text-border">|</span>
      <span className="text-muted-foreground">Copy</span>
      <span className="text-border">|</span>
      <span className="text-muted-foreground">Retry</span>
    </div>
  );
}

function DesignMeApprovalQueueDemo() {
  const [left, setLeft] = useState(2);
  return (
    <div className="flex w-full items-center justify-between rounded-xl border border-border bg-card px-3 py-2.5 text-[11px]">
      <span>{left} pending approvals</span>
      <button type="button" onClick={() => setLeft((n) => (n > 0 ? n - 1 : 2))} className="cursor-pointer rounded bg-brand px-2.5 py-1 text-[10px] font-medium text-white">Approve Next</button>
    </div>
  );
}

function DesignMeAttachmentTrayDemo() {
  return (
    <div className="flex w-full flex-wrap gap-1.5">
      {["spec.md", "tokens.css", "wireframe.png"].map((f) => (
        <span key={f} className="inline-flex items-center gap-1 rounded-md border border-border bg-card px-2 py-1 font-mono text-[10px]">
          <Paperclip className="h-3 w-3 text-brand" /> {f}
        </span>
      ))}
    </div>
  );
}

function DesignMeBannerDemo() {
  return (
    <div className="flex w-full items-center justify-between rounded-xl border border-brand/25 bg-brand/[0.06] px-3 py-2 text-[11px]">
      <span className="flex items-center gap-1.5 font-medium text-brand"><Bell className="h-3.5 w-3.5" /> DesignMe v2 is live</span>
      <span className="font-mono text-[10px] text-brand">Explore →</span>
    </div>
  );
}

function DesignMeCitationHoverDemo() {
  return (
    <div className="w-full rounded-xl border border-border bg-card p-3 text-left text-[11px]">
      <div className="font-mono text-[10px] text-brand">[Source 1] designme.dev</div>
      <p className="mt-0.5 text-muted-foreground">Verified reference excerpt on hover.</p>
    </div>
  );
}

function DesignMeCommandDemo() {
  return (
    <div className="flex w-full items-center justify-between rounded-xl border border-border bg-card px-3 py-2 text-[11px] text-muted-foreground">
      <span className="flex items-center gap-1.5"><Search className="h-3.5 w-3.5" /> Jump to action...</span>
      <kbd className="rounded border border-border px-1.5 font-mono text-[10px]">⌘K</kbd>
    </div>
  );
}

function DesignMeCommentsDemo() {
  return (
    <div className="flex w-full items-start gap-2 rounded-xl border border-border bg-card p-3 text-left text-[11px]">
      <MessageSquare className="mt-0.5 h-3.5 w-3.5 shrink-0 text-brand" />
      <div><span className="font-medium">Nina:</span> Tightened padding to 12px on mobile.</div>
    </div>
  );
}

function DesignMeComposerDemo() {
  return (
    <div className="flex w-full items-center gap-2 rounded-xl border border-border bg-card px-3 py-2">
      <input placeholder="Write to agent..." className="flex-1 bg-transparent text-[11px] outline-none" />
      <span className="flex h-6 w-6 items-center justify-center rounded-md bg-brand text-white"><Send className="h-3 w-3" /></span>
    </div>
  );
}

function DesignMeContextMenuDemo() {
  return (
    <div className="w-full rounded-xl border border-border bg-card p-1.5 text-left text-[11px]">
      <div className="rounded px-2 py-1 hover:bg-muted">Inspect Tokens</div>
      <div className="rounded px-2 py-1 hover:bg-muted">Copy AI Prompt</div>
    </div>
  );
}

function DesignMeContextMeterDemo() {
  return (
    <div className="w-full space-y-1.5 rounded-xl border border-border bg-card p-3">
      <div className="flex justify-between font-mono text-[10px]"><span>Context</span><span>64%</span></div>
      <div className="h-2 w-full overflow-hidden rounded-full bg-muted"><div className="h-full w-2/3 rounded-full bg-brand" /></div>
    </div>
  );
}

function DesignMeDatePickerDemo() {
  return (
    <div className="inline-flex items-center gap-2 rounded-lg border border-border bg-card px-3 py-2 font-mono text-[11px]">
      <Calendar className="h-3.5 w-3.5 text-brand" /> 2026-12-15
    </div>
  );
}

function DesignMeDecisionPromptDemo() {
  const [pick, setPick] = useState("Option A");
  return (
    <div className="w-full space-y-2 rounded-xl border border-border bg-card p-3 text-left text-[11px]">
      <div className="font-medium">Choose layout strategy:</div>
      <div className="flex gap-1.5">
        {["Option A", "Option B"].map((o) => (
          <button key={o} type="button" onClick={() => setPick(o)} className={`flex-1 cursor-pointer rounded border py-1 ${pick === o ? "border-brand bg-brand/10 text-brand" : "border-border"}`}>{o}</button>
        ))}
      </div>
    </div>
  );
}

function DesignMeDelegationTreeDemo() {
  return (
    <div className="flex w-full items-center justify-center gap-2 font-mono text-[10px]">
      <GitBranch className="h-3.5 w-3.5 text-brand" />
      <span className="rounded border border-border bg-card px-2 py-1">Root Agent</span>
      <span>→</span>
      <span className="rounded border border-brand/30 bg-brand/10 px-2 py-1 text-brand">UI Worker</span>
    </div>
  );
}

function DesignMeEventCalDemo() {
  return (
    <div className="w-full space-y-1 rounded-xl border border-border bg-card p-3 text-left text-[11px]">
      <div className="font-mono text-[10px] text-brand">10:30 AM · Design Critique</div>
      <div className="text-muted-foreground">Review Cobalt theme tokens</div>
    </div>
  );
}

export const WAVE5_PREVIEWS: Record<string, React.ComponentType> = {
  "craftui-agent-approval-demo": CraftApprovalDemo,
  "craftui-agent-inbox-demo": CraftInboxDemo,
  "craftui-agent-run-demo": CraftAgentRunDemo,
  "craftui-ai-analyst-demo": CraftAiAnalystDemo,
  "craftui-ai-chat-demo": CraftAiChatDemo,
  "craftui-api-keys-demo": CraftApiKeysDemo,
  "craftui-arc-carousel-demo": CraftArcCarouselDemo,
  "craftui-billing-settings-demo": CraftBillingDemo,
  "craftui-cited-answer-demo": CraftCitedAnswerDemo,
  "craftui-collapsible-sidebar-demo": makeCraftSidebar("Collapsible"),
  "craftui-drill-sidebar-demo": makeCraftSidebar("Drill"),
  "craftui-flat-sidebar-demo": makeCraftSidebar("Flat"),
  "craftui-image-sphere-demo": CraftImageSphereDemo,
  "craftui-inset-sidebar-demo": makeCraftSidebar("Inset"),
  "craftui-mosaic-card-demo": CraftMosaicCardDemo,
  "craftui-mrr-movements-demo": CraftMrrMovementsDemo,
  "prestigeui-add-to-cart-demo": PrestigeAddCartDemo,
  "prestigeui-agent-build-demo": PrestigeAgentBuildDemo,
  "prestigeui-area-chart-demo": () => <PrestigeMiniBars label="Area Series" color="#2563EB" />,
  "prestigeui-article-card-demo": PrestigeArticleCardDemo,
  "prestigeui-async-button-demo": PrestigeAsyncBtnDemo,
  "prestigeui-avatar-cropper-demo": PrestigeAvatarCropDemo,
  "prestigeui-bar-chart-demo": () => <PrestigeMiniBars label="Bar Series" color="#0EA5E9" />,
  "prestigeui-buttons-demo": PrestigeButtonsDemo,
  "prestigeui-calendar-heatmap-demo": PrestigeCalHeatmapDemo,
  "prestigeui-candlestick-chart-demo": PrestigeCandlestickDemo,
  "prestigeui-cards-demo": PrestigeCardsDemo,
  "prestigeui-charts-demo": () => <PrestigeMiniBars label="Analytics" color="#10B981" />,
  "prestigeui-compare-card-demo": PrestigeCompareCardDemo,
  "prestigeui-contact-card-demo": PrestigeContactCardDemo,
  "prestigeui-copy-button-demo": PrestigeCopyBtnDemo,
  "prestigeui-csv-import-demo": PrestigeCsvImportDemo,
  "designme-action-cards-demo": DesignMeActionCardsDemo,
  "designme-agent-run-timeline-demo": DesignMeAgentTimelineDemo,
  "designme-answer-action-bar-demo": DesignMeAnswerBarDemo,
  "designme-approval-queue-demo": DesignMeApprovalQueueDemo,
  "designme-attachment-tray-demo": DesignMeAttachmentTrayDemo,
  "designme-banner-demo": DesignMeBannerDemo,
  "designme-citation-hover-card-demo": DesignMeCitationHoverDemo,
  "designme-command-palette-demo": DesignMeCommandDemo,
  "designme-comments-demo": DesignMeCommentsDemo,
  "designme-composer-demo": DesignMeComposerDemo,
  "designme-context-menu-demo": DesignMeContextMenuDemo,
  "designme-context-meter-demo": DesignMeContextMeterDemo,
  "designme-date-picker-demo": DesignMeDatePickerDemo,
  "designme-decision-prompt-demo": DesignMeDecisionPromptDemo,
  "designme-delegation-tree-demo": DesignMeDelegationTreeDemo,
  "designme-event-calendar-demo": DesignMeEventCalDemo,
};
