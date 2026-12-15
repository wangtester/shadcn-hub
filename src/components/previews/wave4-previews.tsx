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
  RadarChart,
  Radar,
  PolarGrid,
  PolarAngleAxis,
  RadialBarChart,
  RadialBar,
  ComposedChart,
  XAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import {
  Play,
  Pause,
  Search,
  Upload,
  Inbox,
  Check,
  X,
  ChevronDown,
} from "lucide-react";

const EVIL_DATA = [
  { m: "Jan", a: 140, b: 90 },
  { m: "Feb", a: 260, b: 140 },
  { m: "Mar", a: 210, b: 170 },
  { m: "Apr", a: 310, b: 220 },
  { m: "May", a: 280, b: 190 },
  { m: "Jun", a: 390, b: 260 },
];

const EVIL_PIE = [
  { name: "Direct", value: 420, color: "#2563EB" },
  { name: "Search", value: 290, color: "#0EA5E9" },
  { name: "Social", value: 180, color: "#10B981" },
  { name: "Referral", value: 110, color: "#F59E0B" },
];

const EVIL_RADAR = [
  { s: "Speed", v: 94 },
  { s: "Design", v: 90 },
  { s: "Scale", v: 85 },
  { s: "DX", v: 92 },
  { s: "A11y", v: 88 },
];

function EvilWrap({ engine, label, children }: { engine: "ECharts" | "Recharts"; label: string; children: React.ReactNode }) {
  return (
    <div className="w-full rounded-xl border border-border bg-card p-3">
      <div className="mb-1.5 flex items-center justify-between">
        <span className="text-[11px] font-medium">{label}</span>
        <span className="rounded bg-brand/10 px-1.5 py-0.5 font-mono text-[9px] text-brand">{engine}</span>
      </div>
      <div className="h-[118px] w-full">{children}</div>
    </div>
  );
}

function makeEvilArea(engine: "ECharts" | "Recharts") {
  return function EvilArea() {
    return (
      <EvilWrap engine={engine} label="Area Chart">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={EVIL_DATA} margin={{ top: 4, right: 4, left: -24, bottom: 0 }}>
            <XAxis dataKey="m" tick={{ fontSize: 10 }} axisLine={false} tickLine={false} />
            <Tooltip contentStyle={{ fontSize: 11, borderRadius: 8 }} />
            <Area type="monotone" dataKey="a" stroke="#2563EB" fill="#2563EB" fillOpacity={0.22} strokeWidth={2} />
          </AreaChart>
        </ResponsiveContainer>
      </EvilWrap>
    );
  };
}

function makeEvilBar(engine: "ECharts" | "Recharts") {
  return function EvilBar() {
    return (
      <EvilWrap engine={engine} label="Bar Chart">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={EVIL_DATA} margin={{ top: 4, right: 4, left: -24, bottom: 0 }}>
            <XAxis dataKey="m" tick={{ fontSize: 10 }} axisLine={false} tickLine={false} />
            <Tooltip contentStyle={{ fontSize: 11, borderRadius: 8 }} />
            <Bar dataKey="a" fill="#2563EB" radius={[4, 4, 0, 0]} />
            <Bar dataKey="b" fill="#38BDF8" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </EvilWrap>
    );
  };
}

function makeEvilComposed(engine: "ECharts" | "Recharts") {
  return function EvilComposed() {
    return (
      <EvilWrap engine={engine} label="Composed Chart">
        <ResponsiveContainer width="100%" height="100%">
          <ComposedChart data={EVIL_DATA} margin={{ top: 4, right: 4, left: -24, bottom: 0 }}>
            <XAxis dataKey="m" tick={{ fontSize: 10 }} axisLine={false} tickLine={false} />
            <Tooltip contentStyle={{ fontSize: 11, borderRadius: 8 }} />
            <Bar dataKey="b" fill="#2563EB" barSize={14} radius={[4, 4, 0, 0]} />
            <Line type="monotone" dataKey="a" stroke="#10B981" strokeWidth={2} dot={false} />
          </ComposedChart>
        </ResponsiveContainer>
      </EvilWrap>
    );
  };
}

function makeEvilHeatmap(engine: "ECharts" | "Recharts") {
  const cells = [1, 3, 2, 4, 2, 1, 3, 2, 4, 4, 3, 2, 1, 2, 3, 4, 2, 3, 1, 4, 3];
  return function EvilHeatmap() {
    return (
      <EvilWrap engine={engine} label="Heatmap Matrix">
        <div className="grid h-full grid-cols-7 gap-1.5 py-2">
          {cells.map((lvl, i) => (
            <div
              key={i}
              className="rounded-md transition-transform hover:scale-105"
              style={{
                backgroundColor:
                  lvl === 4 ? "#2563EB" : lvl === 3 ? "rgba(37,99,235,0.65)" : lvl === 2 ? "rgba(37,99,235,0.32)" : "rgba(37,99,235,0.12)",
              }}
            />
          ))}
        </div>
      </EvilWrap>
    );
  };
}

function makeEvilLine(engine: "ECharts" | "Recharts") {
  return function EvilLine() {
    return (
      <EvilWrap engine={engine} label="Line Chart">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={EVIL_DATA} margin={{ top: 4, right: 4, left: -24, bottom: 0 }}>
            <XAxis dataKey="m" tick={{ fontSize: 10 }} axisLine={false} tickLine={false} />
            <Tooltip contentStyle={{ fontSize: 11, borderRadius: 8 }} />
            <Line type="monotone" dataKey="a" stroke="#2563EB" strokeWidth={2} dot={{ r: 3 }} />
            <Line type="monotone" dataKey="b" stroke="#0EA5E9" strokeWidth={2} dot={false} />
          </LineChart>
        </ResponsiveContainer>
      </EvilWrap>
    );
  };
}

function makeEvilPie(engine: "ECharts" | "Recharts") {
  return function EvilPie() {
    return (
      <EvilWrap engine={engine} label="Pie / Donut">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Tooltip contentStyle={{ fontSize: 11, borderRadius: 8 }} />
            <Pie data={EVIL_PIE} dataKey="value" innerRadius={26} outerRadius={46} paddingAngle={3}>
              {EVIL_PIE.map((d) => <Cell key={d.name} fill={d.color} />)}
            </Pie>
          </PieChart>
        </ResponsiveContainer>
      </EvilWrap>
    );
  };
}

function makeEvilRadar(engine: "ECharts" | "Recharts") {
  return function EvilRadar() {
    return (
      <EvilWrap engine={engine} label="Radar Chart">
        <ResponsiveContainer width="100%" height="100%">
          <RadarChart data={EVIL_RADAR}>
            <PolarGrid opacity={0.25} />
            <PolarAngleAxis dataKey="s" tick={{ fontSize: 9 }} />
            <Radar dataKey="v" stroke="#2563EB" fill="#2563EB" fillOpacity={0.32} />
          </RadarChart>
        </ResponsiveContainer>
      </EvilWrap>
    );
  };
}

function makeEvilRadial(engine: "ECharts" | "Recharts") {
  return function EvilRadial() {
    const data = [{ name: "Score", value: 84, fill: "#2563EB" }];
    return (
      <EvilWrap engine={engine} label="Radial Gauge">
        <ResponsiveContainer width="100%" height="100%">
          <RadialBarChart data={data} innerRadius="55%" outerRadius="95%" startAngle={180} endAngle={0} cy="75%">
            <RadialBar dataKey="value" cornerRadius={8} background={{ fill: "rgba(148,163,184,0.18)" }} />
          </RadialBarChart>
        </ResponsiveContainer>
      </EvilWrap>
    );
  };
}

function makeEvilSankey(engine: "ECharts" | "Recharts") {
  return function EvilSankey() {
    return (
      <EvilWrap engine={engine} label="Sankey Flow">
        <svg viewBox="0 0 240 100" className="h-full w-full">
          <rect x="6" y="10" width="10" height="36" rx="3" fill="#2563EB" />
          <rect x="6" y="54" width="10" height="36" rx="3" fill="#0EA5E9" />
          <path d="M16 20 C 90 20, 140 24, 224 24" stroke="#2563EB" strokeOpacity="0.45" strokeWidth="14" fill="none" />
          <path d="M16 36 C 90 36, 140 62, 224 62" stroke="#2563EB" strokeOpacity="0.25" strokeWidth="10" fill="none" />
          <path d="M16 70 C 90 70, 140 76, 224 76" stroke="#10B981" strokeOpacity="0.45" strokeWidth="14" fill="none" />
          <rect x="224" y="12" width="10" height="30" rx="3" fill="#2563EB" />
          <rect x="224" y="50" width="10" height="40" rx="3" fill="#10B981" />
        </svg>
      </EvilWrap>
    );
  };
}

/* === Kibo UI (26 remaining -> 33/33 = 100% Live) === */
function KiboTableDemo() {
  return (
    <div className="w-full overflow-hidden rounded-xl border border-border bg-card text-[11px]">
      <div className="grid grid-cols-3 border-b border-border bg-muted/40 px-3 py-1.5 font-mono text-[10px] text-muted-foreground">
        <span>Component</span><span>Status</span><span className="text-right">Bundle</span>
      </div>
      {[["Kibo Table", "Stable", "4.2KB"], ["Kibo Gantt", "Stable", "6.8KB"]].map(([a, b, c]) => (
        <div key={a} className="grid grid-cols-3 border-b border-border/60 px-3 py-1.5 last:border-b-0">
          <span className="font-medium">{a}</span>
          <span className="text-emerald-600 dark:text-emerald-400">{b}</span>
          <span className="text-right font-mono">{c}</span>
        </div>
      ))}
    </div>
  );
}

function KiboCalendarDemo() {
  const [day, setDay] = useState(15);
  return (
    <div className="grid w-full grid-cols-7 gap-1 rounded-xl border border-border bg-card p-2.5 text-center font-mono text-[10px]">
      {Array.from({ length: 14 }, (_, i) => i + 10).map((d) => (
        <button key={d} type="button" onClick={() => setDay(d)} className={`cursor-pointer rounded py-1 ${day === d ? "bg-brand text-white" : "hover:bg-muted"}`}>
          {d}
        </button>
      ))}
    </div>
  );
}

function KiboVideoDemo() {
  const [playing, setPlaying] = useState(false);
  return (
    <div className="flex h-24 w-full flex-col items-center justify-center gap-2 rounded-xl border border-border bg-[#0A0C10] text-white">
      <button type="button" onClick={() => setPlaying((v) => !v)} className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-brand text-white">
        {playing ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
      </button>
      <span className="font-mono text-[10px] text-slate-300">{playing ? "Playing · 00:14" : "Kibo Video Player"}</span>
    </div>
  );
}

function KiboCommandDemo() {
  const [q, setQ] = useState("");
  const cmds = ["Create Project", "Switch Workspace", "Export UI-SPEC"].filter((c) => c.toLowerCase().includes(q.toLowerCase()));
  return (
    <div className="w-full rounded-xl border border-border bg-card p-2 text-[11px]">
      <div className="flex items-center gap-1.5 border-b border-border pb-1.5">
        <Search className="h-3.5 w-3.5 text-muted-foreground" />
        <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Type a command..." className="flex-1 bg-transparent outline-none" />
      </div>
      <div className="mt-1 space-y-0.5">
        {cmds.map((c) => <div key={c} className="rounded px-2 py-1 hover:bg-muted">{c}</div>)}
      </div>
    </div>
  );
}

function KiboComboboxDemo() {
  const [val, setVal] = useState("Next.js");
  return (
    <div className="w-full space-y-1.5">
      <div className="flex items-center justify-between rounded-lg border border-input bg-card px-3 py-1.5 text-[12px]">
        <span>{val}</span><ChevronDown className="h-3.5 w-3.5 text-muted-foreground" />
      </div>
      <div className="flex gap-1">
        {["Next.js", "Remix", "Astro"].map((x) => (
          <button key={x} type="button" onClick={() => setVal(x)} className={`flex-1 cursor-pointer rounded border py-1 text-[10px] ${val === x ? "border-brand bg-brand/10 text-brand" : "border-border"}`}>{x}</button>
        ))}
      </div>
    </div>
  );
}

function KiboDialogDemo() {
  const [open, setOpen] = useState(false);
  return (
    <div className="relative flex min-h-[96px] w-full items-center justify-center">
      <button type="button" onClick={() => setOpen(true)} className="cursor-pointer rounded-lg bg-brand px-3.5 py-1.5 text-[11px] font-medium text-white">Open Kibo Dialog</button>
      {open && (
        <div className="absolute inset-0 z-10 flex items-center justify-between rounded-xl border border-border bg-card px-4 shadow-md">
          <span className="text-[12px] font-medium">Confirm changes?</span>
          <button type="button" onClick={() => setOpen(false)} className="cursor-pointer text-muted-foreground hover:text-foreground"><X className="h-3.5 w-3.5" /></button>
        </div>
      )}
    </div>
  );
}

function KiboDrawerDemo() {
  const [open, setOpen] = useState(false);
  return (
    <div className="relative flex h-24 w-full items-center justify-center overflow-hidden rounded-xl border border-border bg-background/60">
      <button type="button" onClick={() => setOpen(true)} className="cursor-pointer rounded-lg border border-border bg-card px-3 py-1.5 text-[11px]">Open Drawer</button>
      {open && (
        <div className="absolute inset-x-0 bottom-0 flex items-center justify-between border-t border-border bg-card px-3 py-2.5 text-[11px] shadow">
          <span>Bottom Drawer</span>
          <button type="button" onClick={() => setOpen(false)} className="cursor-pointer text-brand">Done</button>
        </div>
      )}
    </div>
  );
}

function KiboEmptyDemo() {
  return (
    <div className="flex w-full flex-col items-center rounded-xl border border-dashed border-border bg-card/60 py-4 text-center">
      <Inbox className="h-4 w-4 text-muted-foreground" />
      <div className="mt-1 text-[11px] font-medium">No items found</div>
    </div>
  );
}

function KiboUploadDemo() {
  const [count, setCount] = useState(1);
  return (
    <button type="button" onClick={() => setCount((c) => c + 1)} className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl border border-dashed border-border bg-card py-4 text-[11px] text-muted-foreground hover:border-brand/40 hover:text-foreground">
      <Upload className="h-4 w-4 text-brand" /> Drop files ({count} queued)
    </button>
  );
}

function KiboOtpDemo() {
  return (
    <div className="flex justify-center gap-1.5 font-mono text-[14px] font-semibold">
      {["2", "0", "2", "6"].map((d, i) => (
        <span key={i} className="flex h-9 w-8 items-center justify-center rounded-lg border border-border bg-card">{d}</span>
      ))}
    </div>
  );
}

function KiboMarqueeDemo() {
  return (
    <div className="w-full overflow-hidden py-1">
      <div className="animate-marquee flex w-max gap-2 font-mono text-[11px]">
        {["Kibo Gantt", "Kibo Kanban", "Kibo Table", "Kibo Calendar", "Kibo Gantt", "Kibo Kanban"].map((x, i) => (
          <span key={i} className="rounded-md border border-border bg-card px-3 py-1">{x}</span>
        ))}
      </div>
    </div>
  );
}

function KiboMetricDemo() {
  return (
    <div className="w-full rounded-xl border border-border bg-card p-3.5 text-left">
      <div className="text-[10px] text-muted-foreground">Conversion Rate</div>
      <div className="mt-1 flex items-baseline justify-between font-mono">
        <span className="text-[18px] font-semibold">4.82%</span>
        <span className="text-[10px] text-emerald-500">+0.6%</span>
      </div>
    </div>
  );
}

function KiboPaginationDemo() {
  const [p, setP] = useState(2);
  return (
    <div className="flex items-center justify-center gap-1 font-mono text-[11px]">
      {[1, 2, 3, 4].map((n) => (
        <button key={n} type="button" onClick={() => setP(n)} className={`h-7 w-7 cursor-pointer rounded-md border ${p === n ? "border-transparent bg-brand text-white" : "border-border bg-card"}`}>{n}</button>
      ))}
    </div>
  );
}

function KiboProgressDemo() {
  return (
    <div className="w-full space-y-1.5">
      <div className="flex justify-between font-mono text-[10px]"><span>Uploading</span><span className="text-brand">76%</span></div>
      <div className="h-2 w-full overflow-hidden rounded-full bg-muted"><div className="h-full w-3/4 rounded-full bg-brand" /></div>
    </div>
  );
}

function KiboResizableDemo() {
  const [w, setW] = useState(45);
  return (
    <div className="flex h-20 w-full overflow-hidden rounded-xl border border-border bg-card font-mono text-[10px]">
      <div style={{ width: `${w}%` }} className="flex items-center justify-center bg-muted/40">Left {w}%</div>
      <button type="button" onClick={() => setW((v) => (v === 45 ? 60 : 45))} className="w-1.5 cursor-col-resize bg-border hover:bg-brand" />
      <div className="flex flex-1 items-center justify-center">Right</div>
    </div>
  );
}

function KiboScrollAreaDemo() {
  return (
    <div className="h-24 w-full space-y-1 overflow-y-auto rounded-xl border border-border bg-card p-2.5 font-mono text-[10px] text-muted-foreground">
      {["Release v2.4", "Release v2.3", "Release v2.2", "Release v2.1"].map((r) => (
        <div key={r} className="border-b border-border/60 py-1 last:border-b-0">{r}</div>
      ))}
    </div>
  );
}

function KiboSelectDemo() {
  return <KiboComboboxDemo />;
}

function KiboSheetDemo() {
  const [open, setOpen] = useState(false);
  return (
    <div className="relative flex h-24 w-full items-center justify-center overflow-hidden rounded-xl border border-border bg-background/60">
      <button type="button" onClick={() => setOpen(true)} className="cursor-pointer rounded-lg border border-border bg-card px-3 py-1.5 text-[11px]">Open Side Sheet</button>
      {open && (
        <div className="absolute inset-y-0 right-0 flex w-36 flex-col justify-between border-l border-border bg-card p-2.5 text-[11px] shadow">
          <span className="font-medium">Inspector</span>
          <button type="button" onClick={() => setOpen(false)} className="cursor-pointer text-left font-mono text-[10px] text-brand">Close →</button>
        </div>
      )}
    </div>
  );
}

function KiboSkeletonDemo() {
  return (
    <div className="w-full space-y-2 rounded-xl border border-border bg-card p-3">
      <div className="h-2.5 w-2/3 animate-pulse rounded bg-muted" />
      <div className="h-2.5 w-1/2 animate-pulse rounded bg-muted" />
    </div>
  );
}

function KiboSliderDemo() {
  const [v, setV] = useState(50);
  return (
    <div className="w-full space-y-1 rounded-xl border border-border bg-card p-3">
      <div className="flex justify-between font-mono text-[10px]"><span>Scale</span><span>{v}%</span></div>
      <input type="range" min={0} max={100} value={v} onChange={(e) => setV(Number(e.target.value))} className="w-full cursor-pointer accent-brand" />
    </div>
  );
}

function KiboStatDemo() {
  return <KiboMetricDemo />;
}

function KiboStepsDemo() {
  const [s, setS] = useState(1);
  return (
    <div className="flex w-full items-center justify-between gap-2 text-[10px]">
      {["Connect", "Configure", "Deploy"].map((label, i) => (
        <button key={label} type="button" onClick={() => setS(i)} className="flex flex-1 cursor-pointer items-center gap-1.5">
          <span className={`flex h-5 w-5 items-center justify-center rounded-full font-mono ${i <= s ? "bg-brand text-white" : "bg-muted text-muted-foreground"}`}>{i < s ? <Check className="h-3 w-3" /> : i + 1}</span>
          <span>{label}</span>
        </button>
      ))}
    </div>
  );
}

function KiboSwitchDemo() {
  const [on, setOn] = useState(true);
  return (
    <button type="button" onClick={() => setOn((v) => !v)} className="flex cursor-pointer items-center gap-2.5 rounded-xl border border-border bg-card px-3.5 py-2 text-[12px]">
      <span className={`flex h-5 w-9 items-center rounded-full p-0.5 transition-colors ${on ? "bg-brand" : "bg-muted"}`}>
        <span className={`h-4 w-4 rounded-full bg-white shadow transition-transform ${on ? "translate-x-4" : ""}`} />
      </span>
      <span>Auto Sync</span>
    </button>
  );
}

function KiboTabsDemo() {
  const [tab, setTab] = useState("Preview");
  return (
    <div className="inline-flex rounded-lg border border-border bg-card p-1 text-[11px]">
      {["Preview", "Code", "Specs"].map((t) => (
        <button key={t} type="button" onClick={() => setTab(t)} className={`cursor-pointer rounded-md px-3 py-1 ${tab === t ? "bg-brand text-white" : "text-muted-foreground"}`}>{t}</button>
      ))}
    </div>
  );
}

function KiboTagDemo() {
  const [tags, setTags] = useState(["React 19", "Base UI", "MIT"]);
  return (
    <div className="flex flex-wrap justify-center gap-1.5">
      {tags.map((t) => (
        <span key={t} className="inline-flex items-center gap-1 rounded-full border border-border bg-card px-2.5 py-0.5 font-mono text-[10px]">
          {t}
          <button type="button" onClick={() => setTags((cur) => cur.length > 1 ? cur.filter((x) => x !== t) : cur)} className="cursor-pointer text-muted-foreground hover:text-foreground">×</button>
        </span>
      ))}
    </div>
  );
}

function KiboTooltipDemo() {
  return (
    <div className="flex flex-col items-center gap-1.5">
      <span className="rounded-md bg-foreground px-2.5 py-1 font-mono text-[10px] text-background">Kibo Tooltip</span>
      <span className="rounded-lg border border-border bg-card px-3 py-1 text-[11px]">Target</span>
    </div>
  );
}

export const WAVE4_PREVIEWS: Record<string, React.ComponentType> = {
  "evilcharts-echarts-area-chart-demo": makeEvilArea("ECharts"),
  "evilcharts-echarts-bar-chart-demo": makeEvilBar("ECharts"),
  "evilcharts-echarts-composed-chart-demo": makeEvilComposed("ECharts"),
  "evilcharts-echarts-heatmap-chart-demo": makeEvilHeatmap("ECharts"),
  "evilcharts-echarts-line-chart-demo": makeEvilLine("ECharts"),
  "evilcharts-echarts-pie-chart-demo": makeEvilPie("ECharts"),
  "evilcharts-echarts-radar-chart-demo": makeEvilRadar("ECharts"),
  "evilcharts-echarts-radial-chart-demo": makeEvilRadial("ECharts"),
  "evilcharts-echarts-sankey-chart-demo": makeEvilSankey("ECharts"),
  "evilcharts-recharts-area-chart-demo": makeEvilArea("Recharts"),
  "evilcharts-recharts-bar-chart-demo": makeEvilBar("Recharts"),
  "evilcharts-recharts-composed-chart-demo": makeEvilComposed("Recharts"),
  "evilcharts-recharts-heatmap-chart-demo": makeEvilHeatmap("Recharts"),
  "evilcharts-recharts-line-chart-demo": makeEvilLine("Recharts"),
  "evilcharts-recharts-pie-chart-demo": makeEvilPie("Recharts"),
  "evilcharts-recharts-radar-chart-demo": makeEvilRadar("Recharts"),
  "evilcharts-recharts-radial-chart-demo": makeEvilRadial("Recharts"),
  "evilcharts-recharts-sankey-chart-demo": makeEvilSankey("Recharts"),
  "kibo-table-demo": KiboTableDemo,
  "kibo-calendar-demo": KiboCalendarDemo,
  "kibo-video-demo": KiboVideoDemo,
  "kibo-command-demo": KiboCommandDemo,
  "kibo-combobox-demo": KiboComboboxDemo,
  "kibo-dialog-demo": KiboDialogDemo,
  "kibo-drawer-demo": KiboDrawerDemo,
  "kibo-empty-state-demo": KiboEmptyDemo,
  "kibo-file-upload-demo": KiboUploadDemo,
  "kibo-input-otp-demo": KiboOtpDemo,
  "kibo-marquee-demo": KiboMarqueeDemo,
  "kibo-metric-demo": KiboMetricDemo,
  "kibo-pagination-demo": KiboPaginationDemo,
  "kibo-progress-demo": KiboProgressDemo,
  "kibo-resizable-demo": KiboResizableDemo,
  "kibo-scroll-area-demo": KiboScrollAreaDemo,
  "kibo-select-demo": KiboSelectDemo,
  "kibo-sheet-demo": KiboSheetDemo,
  "kibo-skeleton-demo": KiboSkeletonDemo,
  "kibo-slider-demo": KiboSliderDemo,
  "kibo-stat-demo": KiboStatDemo,
  "kibo-steps-demo": KiboStepsDemo,
  "kibo-switch-demo": KiboSwitchDemo,
  "kibo-tabs-demo": KiboTabsDemo,
  "kibo-tag-demo": KiboTagDemo,
  "kibo-tooltip-demo": KiboTooltipDemo,
};
