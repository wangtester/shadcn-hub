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
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const MONTHLY = [
  { m: "Jan", a: 186, b: 80, c: 120 },
  { m: "Feb", a: 305, b: 200, c: 160 },
  { m: "Mar", a: 237, b: 120, c: 190 },
  { m: "Apr", a: 173, b: 190, c: 140 },
  { m: "May", a: 269, b: 150, c: 220 },
  { m: "Jun", a: 314, b: 170, c: 250 },
];

const PIE_DATA = [
  { name: "Chrome", value: 275, color: "#2563EB" },
  { name: "Safari", value: 200, color: "#38BDF8" },
  { name: "Firefox", value: 187, color: "#10B981" },
  { name: "Edge", value: 123, color: "#6366F1" },
];

const RADAR_DATA = [
  { axis: "UI", a: 92, b: 74 },
  { axis: "Perf", a: 86, b: 81 },
  { axis: "A11y", a: 94, b: 68 },
  { axis: "DX", a: 89, b: 79 },
  { axis: "Docs", a: 84, b: 72 },
  { axis: "Tests", a: 78, b: 85 },
];

function ChartFrame({ title, badge, children }: { title: string; badge?: string; children: React.ReactNode }) {
  return (
    <div className="w-full rounded-xl border border-border bg-card p-3">
      <div className="mb-2 flex items-center justify-between gap-2">
        <span className="truncate text-[11px] font-medium text-foreground">{title}</span>
        {badge && (
          <span className="rounded bg-brand/10 px-1.5 py-0.5 font-mono text-[9px] text-brand">
            {badge}
          </span>
        )}
      </div>
      <div className="h-[126px] w-full">{children}</div>
    </div>
  );
}

function AreaStepDemo() {
  return (
    <ChartFrame title="Area · Step" badge="step">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={MONTHLY} margin={{ top: 4, right: 4, left: -24, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" opacity={0.18} />
          <XAxis dataKey="m" tick={{ fontSize: 10 }} axisLine={false} tickLine={false} />
          <YAxis tick={{ fontSize: 9 }} axisLine={false} tickLine={false} />
          <Tooltip contentStyle={{ fontSize: 11, borderRadius: 8 }} />
          <Area type="step" dataKey="a" stroke="#2563EB" fill="#2563EB" fillOpacity={0.2} strokeWidth={2} />
        </AreaChart>
      </ResponsiveContainer>
    </ChartFrame>
  );
}

function AreaGradientDemo() {
  return (
    <ChartFrame title="Area · Gradient" badge="dual">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={MONTHLY} margin={{ top: 4, right: 4, left: -24, bottom: 0 }}>
          <defs>
            <linearGradient id="scGradA" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#2563EB" stopOpacity={0.45} />
              <stop offset="95%" stopColor="#2563EB" stopOpacity={0.02} />
            </linearGradient>
            <linearGradient id="scGradB" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#10B981" stopOpacity={0.35} />
              <stop offset="95%" stopColor="#10B981" stopOpacity={0.02} />
            </linearGradient>
          </defs>
          <XAxis dataKey="m" tick={{ fontSize: 10 }} axisLine={false} tickLine={false} />
          <Tooltip contentStyle={{ fontSize: 11, borderRadius: 8 }} />
          <Area type="monotone" dataKey="a" stroke="#2563EB" fill="url(#scGradA)" strokeWidth={2} />
          <Area type="monotone" dataKey="b" stroke="#10B981" fill="url(#scGradB)" strokeWidth={2} />
        </AreaChart>
      </ResponsiveContainer>
    </ChartFrame>
  );
}

function BarStackedDemo() {
  return (
    <ChartFrame title="Bar · Stacked" badge="stackId">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={MONTHLY} margin={{ top: 4, right: 4, left: -24, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" opacity={0.15} vertical={false} />
          <XAxis dataKey="m" tick={{ fontSize: 10 }} axisLine={false} tickLine={false} />
          <Tooltip contentStyle={{ fontSize: 11, borderRadius: 8 }} />
          <Bar dataKey="a" stackId="s" fill="#2563EB" radius={[0, 0, 3, 3]} />
          <Bar dataKey="b" stackId="s" fill="#38BDF8" radius={[3, 3, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </ChartFrame>
  );
}

function BarMixedDemo() {
  return (
    <ChartFrame title="Bar · Mixed Colors" badge="category">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={PIE_DATA} margin={{ top: 4, right: 4, left: -20, bottom: 0 }}>
          <XAxis dataKey="name" tick={{ fontSize: 10 }} axisLine={false} tickLine={false} />
          <Tooltip contentStyle={{ fontSize: 11, borderRadius: 8 }} />
          <Bar dataKey="value" radius={[5, 5, 0, 0]}>
            {PIE_DATA.map((d) => (
              <Cell key={d.name} fill={d.color} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </ChartFrame>
  );
}

function BarHorizontalDemo() {
  return (
    <ChartFrame title="Bar · Horizontal" badge="vertical">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={PIE_DATA} layout="vertical" margin={{ top: 2, right: 8, left: 6, bottom: 0 }}>
          <XAxis type="number" hide />
          <YAxis dataKey="name" type="category" tick={{ fontSize: 10 }} axisLine={false} tickLine={false} width={48} />
          <Tooltip contentStyle={{ fontSize: 11, borderRadius: 8 }} />
          <Bar dataKey="value" fill="#2563EB" radius={[0, 5, 5, 0]} barSize={14} />
        </BarChart>
      </ResponsiveContainer>
    </ChartFrame>
  );
}

function LineMultipleDemo() {
  return (
    <ChartFrame title="Line · Multiple Series" badge="3 lines">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={MONTHLY} margin={{ top: 4, right: 6, left: -24, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" opacity={0.15} />
          <XAxis dataKey="m" tick={{ fontSize: 10 }} axisLine={false} tickLine={false} />
          <Tooltip contentStyle={{ fontSize: 11, borderRadius: 8 }} />
          <Line type="monotone" dataKey="a" stroke="#2563EB" strokeWidth={2} dot={false} />
          <Line type="monotone" dataKey="b" stroke="#10B981" strokeWidth={2} dot={false} />
          <Line type="monotone" dataKey="c" stroke="#6366F1" strokeWidth={2} dot={false} />
        </LineChart>
      </ResponsiveContainer>
    </ChartFrame>
  );
}

function LineDotsDemo() {
  return (
    <ChartFrame title="Line · Active Dots" badge="dots">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={MONTHLY} margin={{ top: 6, right: 8, left: -24, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" opacity={0.15} vertical={false} />
          <XAxis dataKey="m" tick={{ fontSize: 10 }} axisLine={false} tickLine={false} />
          <Tooltip contentStyle={{ fontSize: 11, borderRadius: 8 }} />
          <Line
            type="natural"
            dataKey="a"
            stroke="#2563EB"
            strokeWidth={2}
            dot={{ r: 3.5, fill: "#2563EB", strokeWidth: 0 }}
            activeDot={{ r: 5.5 }}
          />
        </LineChart>
      </ResponsiveContainer>
    </ChartFrame>
  );
}

function LineStepDemo() {
  return (
    <ChartFrame title="Line · Step After" badge="stepAfter">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={MONTHLY} margin={{ top: 6, right: 8, left: -24, bottom: 0 }}>
          <XAxis dataKey="m" tick={{ fontSize: 10 }} axisLine={false} tickLine={false} />
          <Tooltip contentStyle={{ fontSize: 11, borderRadius: 8 }} />
          <Line type="stepAfter" dataKey="a" stroke="#2563EB" strokeWidth={2} dot={false} />
          <Line type="stepAfter" dataKey="b" stroke="#38BDF8" strokeWidth={1.75} strokeDasharray="4 2" dot={false} />
        </LineChart>
      </ResponsiveContainer>
    </ChartFrame>
  );
}

function PieDonutDemo() {
  return (
    <ChartFrame title="Pie · Donut with Total" badge="785">
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Tooltip contentStyle={{ fontSize: 11, borderRadius: 8 }} />
          <Pie data={PIE_DATA} dataKey="value" nameKey="name" innerRadius={32} outerRadius={52} paddingAngle={2}>
            {PIE_DATA.map((d) => (
              <Cell key={d.name} fill={d.color} />
            ))}
          </Pie>
        </PieChart>
      </ResponsiveContainer>
    </ChartFrame>
  );
}

function PieSeparatedDemo() {
  return (
    <ChartFrame title="Pie · Separated Slices" badge="padAngle">
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Tooltip contentStyle={{ fontSize: 11, borderRadius: 8 }} />
          <Pie data={PIE_DATA} dataKey="value" nameKey="name" innerRadius={18} outerRadius={52} paddingAngle={6} cornerRadius={4}>
            {PIE_DATA.map((d) => (
              <Cell key={d.name} fill={d.color} />
            ))}
          </Pie>
        </PieChart>
      </ResponsiveContainer>
    </ChartFrame>
  );
}

function RadarGridDemo() {
  return (
    <ChartFrame title="Radar · Polygon Grid" badge="multi">
      <ResponsiveContainer width="100%" height="100%">
        <RadarChart data={RADAR_DATA}>
          <PolarGrid opacity={0.25} />
          <PolarAngleAxis dataKey="axis" tick={{ fontSize: 9 }} />
          <Radar dataKey="a" stroke="#2563EB" fill="#2563EB" fillOpacity={0.35} />
          <Radar dataKey="b" stroke="#10B981" fill="#10B981" fillOpacity={0.2} />
        </RadarChart>
      </ResponsiveContainer>
    </ChartFrame>
  );
}

function RadarDotsDemo() {
  return (
    <ChartFrame title="Radar · Highlighted Dots" badge="dots">
      <ResponsiveContainer width="100%" height="100%">
        <RadarChart data={RADAR_DATA}>
          <PolarGrid gridType="circle" opacity={0.25} />
          <PolarAngleAxis dataKey="axis" tick={{ fontSize: 9 }} />
          <Radar dataKey="a" stroke="#2563EB" fill="#2563EB" fillOpacity={0.25} dot={{ r: 3, fill: "#2563EB" }} />
        </RadarChart>
      </ResponsiveContainer>
    </ChartFrame>
  );
}

function RadialHalfDemo() {
  const data = [{ name: "Goal", value: 78, fill: "#2563EB" }];
  return (
    <ChartFrame title="Radial · Semi-Circle Gauge" badge="78%">
      <ResponsiveContainer width="100%" height="100%">
        <RadialBarChart data={data} startAngle={180} endAngle={0} innerRadius="65%" outerRadius="100%" cy="78%">
          <RadialBar dataKey="value" cornerRadius={8} background={{ fill: "rgba(148,163,184,0.18)" }} />
          <Tooltip contentStyle={{ fontSize: 11, borderRadius: 8 }} />
        </RadialBarChart>
      </ResponsiveContainer>
    </ChartFrame>
  );
}

function RadialStackedDemo() {
  const data = [
    { name: "Mobile", value: 64, fill: "#38BDF8" },
    { name: "Desktop", value: 88, fill: "#2563EB" },
  ];
  return (
    <ChartFrame title="Radial · Concentric Rings" badge="2 rings">
      <ResponsiveContainer width="100%" height="100%">
        <RadialBarChart data={data} innerRadius="35%" outerRadius="95%" startAngle={90} endAngle={-270}>
          <RadialBar dataKey="value" cornerRadius={6} background={{ fill: "rgba(148,163,184,0.15)" }} />
          <Tooltip contentStyle={{ fontSize: 11, borderRadius: 8 }} />
        </RadialBarChart>
      </ResponsiveContainer>
    </ChartFrame>
  );
}

function TooltipCustomDemo() {
  return (
    <ChartFrame title="Chart · Custom Tooltip" badge="hover">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={MONTHLY} margin={{ top: 4, right: 4, left: -24, bottom: 0 }}>
          <XAxis dataKey="m" tick={{ fontSize: 10 }} axisLine={false} tickLine={false} />
          <Tooltip
            cursor={{ fill: "rgba(37,99,235,0.08)" }}
            content={({ active, payload, label }) =>
              active && payload?.length ? (
                <div className="rounded-lg border border-border bg-popover px-2.5 py-1.5 text-[10px] shadow-md">
                  <div className="font-mono font-semibold text-foreground">{label}</div>
                  <div className="text-brand">Visits: {payload[0].value}k</div>
                </div>
              ) : null
            }
          />
          <Bar dataKey="a" fill="#2563EB" radius={[4, 4, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </ChartFrame>
  );
}

function InteractiveLegendDemo() {
  const [showA, setShowA] = useState(true);
  const [showB, setShowB] = useState(true);
  return (
    <div className="w-full rounded-xl border border-border bg-card p-3">
      <div className="mb-2 flex items-center justify-between gap-2">
        <span className="text-[11px] font-medium">Interactive Legend</span>
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setShowA((v) => !v)}
            className={`cursor-pointer rounded px-1.5 py-0.5 font-mono text-[9px] transition-opacity ${showA ? "bg-[#2563EB]/15 text-[#2563EB]" : "bg-muted text-muted-foreground opacity-50"}`}
          >
            Desktop
          </button>
          <button
            type="button"
            onClick={() => setShowB((v) => !v)}
            className={`cursor-pointer rounded px-1.5 py-0.5 font-mono text-[9px] transition-opacity ${showB ? "bg-[#10B981]/15 text-[#10B981]" : "bg-muted text-muted-foreground opacity-50"}`}
          >
            Mobile
          </button>
        </div>
      </div>
      <div className="h-[118px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={MONTHLY} margin={{ top: 4, right: 4, left: -24, bottom: 0 }}>
            <XAxis dataKey="m" tick={{ fontSize: 10 }} axisLine={false} tickLine={false} />
            <Tooltip contentStyle={{ fontSize: 11, borderRadius: 8 }} />
            {showA && <Line type="monotone" dataKey="a" stroke="#2563EB" strokeWidth={2} dot={false} />}
            {showB && <Line type="monotone" dataKey="b" stroke="#10B981" strokeWidth={2} dot={false} />}
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

function BrushZoomDemo() {
  const [range, setRange] = useState<"all" | "q1" | "q2">("all");
  const data = range === "q1" ? MONTHLY.slice(0, 3) : range === "q2" ? MONTHLY.slice(3) : MONTHLY;
  return (
    <div className="w-full rounded-xl border border-border bg-card p-3">
      <div className="mb-2 flex items-center justify-between gap-2">
        <span className="text-[11px] font-medium">Range Zoom</span>
        <div className="flex items-center gap-1 font-mono text-[9px]">
          {(["all", "q1", "q2"] as const).map((r) => (
            <button
              key={r}
              type="button"
              onClick={() => setRange(r)}
              className={`cursor-pointer rounded px-1.5 py-0.5 uppercase ${range === r ? "bg-brand text-white" : "bg-muted text-muted-foreground"}`}
            >
              {r}
            </button>
          ))}
        </div>
      </div>
      <div className="h-[118px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ top: 4, right: 4, left: -24, bottom: 0 }}>
            <XAxis dataKey="m" tick={{ fontSize: 10 }} axisLine={false} tickLine={false} />
            <Tooltip contentStyle={{ fontSize: 11, borderRadius: 8 }} />
            <Area type="monotone" dataKey="a" stroke="#2563EB" fill="#2563EB" fillOpacity={0.2} strokeWidth={2} />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

function ComposedAreaBarDemo() {
  return (
    <ChartFrame title="Composed · Area + Bar" badge="hybrid">
      <ResponsiveContainer width="100%" height="100%">
        <ComposedChart data={MONTHLY} margin={{ top: 4, right: 4, left: -24, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" opacity={0.15} vertical={false} />
          <XAxis dataKey="m" tick={{ fontSize: 10 }} axisLine={false} tickLine={false} />
          <Tooltip contentStyle={{ fontSize: 11, borderRadius: 8 }} />
          <Area type="monotone" dataKey="c" stroke="#38BDF8" fill="#38BDF8" fillOpacity={0.18} />
          <Bar dataKey="b" fill="#2563EB" barSize={14} radius={[4, 4, 0, 0]} />
          <Line type="monotone" dataKey="a" stroke="#10B981" strokeWidth={2} dot={false} />
        </ComposedChart>
      </ResponsiveContainer>
    </ChartFrame>
  );
}

export const SHADCN_CHARTS_PREVIEWS: Record<string, React.ComponentType> = {
  "shadcn-charts-area-step-demo": AreaStepDemo,
  "shadcn-charts-area-gradient-demo": AreaGradientDemo,
  "shadcn-charts-bar-stacked-demo": BarStackedDemo,
  "shadcn-charts-bar-mixed-demo": BarMixedDemo,
  "shadcn-charts-bar-horizontal-demo": BarHorizontalDemo,
  "shadcn-charts-line-multiple-demo": LineMultipleDemo,
  "shadcn-charts-line-dots-demo": LineDotsDemo,
  "shadcn-charts-line-step-demo": LineStepDemo,
  "shadcn-charts-pie-donut-demo": PieDonutDemo,
  "shadcn-charts-pie-separated-demo": PieSeparatedDemo,
  "shadcn-charts-radar-grid-demo": RadarGridDemo,
  "shadcn-charts-radar-dots-demo": RadarDotsDemo,
  "shadcn-charts-radial-half-demo": RadialHalfDemo,
  "shadcn-charts-radial-stacked-demo": RadialStackedDemo,
  "shadcn-charts-tooltip-custom-demo": TooltipCustomDemo,
  "shadcn-charts-chart-legend-interactive-demo": InteractiveLegendDemo,
  "shadcn-charts-brush-zoom-chart-demo": BrushZoomDemo,
  "shadcn-charts-composed-area-bar-demo": ComposedAreaBarDemo,
};
