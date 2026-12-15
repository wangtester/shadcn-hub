"use client";

import React, { useState, useEffect } from "react";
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
  ScatterChart,
  Scatter,
  XAxis,
  YAxis,
  ZAxis,
  CartesianGrid,
  Tooltip,
  ReferenceLine,
  ResponsiveContainer,
} from "recharts";

const MONTHS = [
  { m: "Jan", rev: 420, cost: 260, net: 160 },
  { m: "Feb", rev: 510, cost: 290, net: 220 },
  { m: "Mar", rev: 468, cost: 310, net: 158 },
  { m: "Apr", rev: 620, cost: 340, net: 280 },
  { m: "May", rev: 584, cost: 325, net: 259 },
  { m: "Jun", rev: 740, cost: 380, net: 360 },
];

const PIE_DATA = [
  { name: "Organic", value: 42, color: "#2563EB" },
  { name: "Direct", value: 26, color: "#10B981" },
  { name: "Referral", value: 19, color: "#F59E0B" },
  { name: "Social", value: 13, color: "#8B5CF6" },
];

const RADAR_DATA = [
  { s: "Latency", A: 92, B: 74 },
  { s: "Throughput", A: 86, B: 82 },
  { s: "Uptime", A: 99, B: 91 },
  { s: "Accuracy", A: 88, B: 79 },
  { s: "Cost", A: 84, B: 68 },
];

const SCATTER_DATA = [
  { x: 12, y: 24, z: 80 },
  { x: 25, y: 42, z: 140 },
  { x: 34, y: 38, z: 110 },
  { x: 48, y: 66, z: 190 },
  { x: 56, y: 58, z: 150 },
  { x: 72, y: 84, z: 240 },
  { x: 85, y: 78, z: 200 },
];

const TIP_STYLE = {
  backgroundColor: "rgba(15, 23, 42, 0.94)",
  border: "1px solid rgba(255,255,255,0.1)",
  borderRadius: "8px",
  fontSize: "11px",
  color: "#f8fafc",
};

function BklitAreaChart() {
  const [stacked, setStacked] = useState(true);
  return (
    <div className="w-full max-w-[380px] rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-3">
      <div className="flex items-center justify-between mb-2">
        <div>
          <p className="text-xs font-semibold text-zinc-900 dark:text-zinc-100">Revenue Area</p>
          <p className="text-[10px] text-zinc-500">Monthly gross vs cost</p>
        </div>
        <button
          type="button"
          onClick={() => setStacked((s) => !s)}
          className="text-[10px] px-2 py-0.5 rounded-md border border-zinc-200 dark:border-zinc-700 text-zinc-600 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800"
        >
          {stacked ? "Stacked" : "Overlay"}
        </button>
      </div>
      <div className="h-[135px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={MONTHS} margin={{ top: 4, right: 6, left: -24, bottom: 0 }}>
            <defs>
              <linearGradient id="bklitAreaA" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#2563EB" stopOpacity={0.35} />
                <stop offset="95%" stopColor="#2563EB" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="bklitAreaB" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#10B981" stopOpacity={0.3} />
                <stop offset="95%" stopColor="#10B981" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" strokeOpacity={0.15} />
            <XAxis dataKey="m" tick={{ fontSize: 10 }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fontSize: 10 }} axisLine={false} tickLine={false} />
            <Tooltip contentStyle={TIP_STYLE} />
            <Area type="monotone" dataKey="rev" stackId={stacked ? "1" : undefined} stroke="#2563EB" fill="url(#bklitAreaA)" strokeWidth={2} />
            <Area type="monotone" dataKey="cost" stackId={stacked ? "1" : undefined} stroke="#10B981" fill="url(#bklitAreaB)" strokeWidth={2} />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

function BklitBarChart() {
  const [metric, setMetric] = useState<"rev" | "net">("rev");
  return (
    <div className="w-full max-w-[380px] rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-3">
      <div className="flex items-center justify-between mb-2">
        <span className="text-xs font-semibold text-zinc-900 dark:text-zinc-100">Monthly Bars</span>
        <div className="flex gap-1">
          {(["rev", "net"] as const).map((k) => (
            <button
              key={k}
              type="button"
              onClick={() => setMetric(k)}
              className={`text-[10px] px-2 py-0.5 rounded ${metric === k ? "bg-blue-600 text-white" : "bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-300"}`}
            >
              {k === "rev" ? "Revenue" : "Net"}
            </button>
          ))}
        </div>
      </div>
      <div className="h-[135px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={MONTHS} margin={{ top: 4, right: 6, left: -24, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" strokeOpacity={0.15} vertical={false} />
            <XAxis dataKey="m" tick={{ fontSize: 10 }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fontSize: 10 }} axisLine={false} tickLine={false} />
            <Tooltip contentStyle={TIP_STYLE} />
            <Bar dataKey={metric} fill="#2563EB" radius={[5, 5, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

function BklitBoxPlot() {
  const [selected, setSelected] = useState(1);
  const groups = [
    { label: "API-A", min: 18, q1: 32, med: 48, q3: 64, max: 82 },
    { label: "API-B", min: 26, q1: 42, med: 56, q3: 72, max: 90 },
    { label: "API-C", min: 14, q1: 28, med: 39, q3: 54, max: 70 },
    { label: "API-D", min: 30, q1: 48, med: 62, q3: 78, max: 94 },
  ];
  const active = groups[selected];
  return (
    <div className="w-full max-w-[380px] rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-3">
      <div className="flex items-center justify-between mb-2">
        <span className="text-xs font-semibold text-zinc-900 dark:text-zinc-100">Latency Distribution (ms)</span>
        <span className="text-[10px] font-mono text-blue-600 dark:text-blue-400">
          {active.label}: p50 {active.med}ms
        </span>
      </div>
      <svg viewBox="0 0 320 120" className="w-full h-[120px]">
        {[20, 50, 80, 105].map((y) => (
          <line key={y} x1="20" y1={y} x2="305" y2={y} stroke="currentColor" strokeOpacity="0.1" strokeDasharray="3 3" />
        ))}
        {groups.map((g, idx) => {
          const x = 58 + idx * 70;
          const yOf = (v: number) => 110 - v;
          const isSel = idx === selected;
          return (
            <g key={g.label} onClick={() => setSelected(idx)} className="cursor-pointer">
              <line x1={x} y1={yOf(g.max)} x2={x} y2={yOf(g.min)} stroke={isSel ? "#2563EB" : "#64748b"} strokeWidth="1.5" />
              <line x1={x - 9} y1={yOf(g.max)} x2={x + 9} y2={yOf(g.max)} stroke={isSel ? "#2563EB" : "#64748b"} strokeWidth="1.5" />
              <line x1={x - 9} y1={yOf(g.min)} x2={x + 9} y2={yOf(g.min)} stroke={isSel ? "#2563EB" : "#64748b"} strokeWidth="1.5" />
              <rect
                x={x - 16}
                y={yOf(g.q3)}
                width="32"
                height={yOf(g.q1) - yOf(g.q3)}
                rx="4"
                fill={isSel ? "rgba(37,99,235,0.22)" : "rgba(100,116,139,0.16)"}
                stroke={isSel ? "#2563EB" : "#64748b"}
                strokeWidth="1.5"
              />
              <line x1={x - 16} y1={yOf(g.med)} x2={x + 16} y2={yOf(g.med)} stroke={isSel ? "#2563EB" : "#0f172a"} strokeWidth="2.5" />
              <text x={x} y="118" textAnchor="middle" fontSize="9" fill="currentColor" opacity="0.65">
                {g.label}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}

function BklitCandlestick() {
  const [hoverIdx, setHoverIdx] = useState(5);
  const candles = [
    { d: "M", o: 42, c: 54, h: 60, l: 38 },
    { d: "T", o: 54, c: 48, h: 58, l: 44 },
    { d: "W", o: 48, c: 63, h: 68, l: 46 },
    { d: "T", o: 63, c: 59, h: 66, l: 55 },
    { d: "F", o: 59, c: 72, h: 78, l: 56 },
    { d: "S", o: 72, c: 81, h: 86, l: 69 },
    { d: "S", o: 81, c: 75, h: 84, l: 70 },
  ];
  const cur = candles[hoverIdx];
  return (
    <div className="w-full max-w-[380px] rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-3">
      <div className="flex items-center justify-between mb-1.5">
        <span className="text-xs font-semibold text-zinc-900 dark:text-zinc-100">NVDA · OHLC</span>
        <span className="text-[10px] font-mono text-zinc-500">
          O:{cur.o} H:{cur.h} L:{cur.l} C:{cur.c}
        </span>
      </div>
      <svg viewBox="0 0 320 118" className="w-full h-[118px]">
        {candles.map((c, i) => {
          const x = 32 + i * 42;
          const up = c.c >= c.o;
          const color = up ? "#10B981" : "#EF4444";
          const yOf = (v: number) => 106 - v;
          const top = yOf(Math.max(c.o, c.c));
          const bot = yOf(Math.min(c.o, c.c));
          return (
            <g key={i} onMouseEnter={() => setHoverIdx(i)} onClick={() => setHoverIdx(i)} className="cursor-pointer">
              {hoverIdx === i && <rect x={x - 14} y="6" width="28" height="100" rx="4" fill="currentColor" opacity="0.06" />}
              <line x1={x} y1={yOf(c.h)} x2={x} y2={yOf(c.l)} stroke={color} strokeWidth="1.5" />
              <rect x={x - 8} y={top} width="16" height={Math.max(4, bot - top)} rx="2" fill={color} />
              <text x={x} y="114" textAnchor="middle" fontSize="9" fill="currentColor" opacity="0.6">
                {c.d}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}

function BklitChoropleth() {
  const [region, setRegion] = useState("North America");
  const regions = [
    { name: "North America", val: "42%", color: "#1D4ED8", d: "M18,22 L92,16 L104,54 L66,68 L22,52 Z" },
    { name: "Europe", val: "29%", color: "#2563EB", d: "M128,18 L184,16 L192,46 L142,50 Z" },
    { name: "Asia Pacific", val: "21%", color: "#3B82F6", d: "M196,24 L274,26 L284,72 L212,68 Z" },
    { name: "LATAM", val: "8%", color: "#93C5FD", d: "M66,74 L106,72 L114,110 L76,112 Z" },
  ];
  const cur = regions.find((r) => r.name === region) || regions[0];
  return (
    <div className="w-full max-w-[380px] rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-3">
      <div className="flex items-center justify-between mb-1.5">
        <span className="text-xs font-semibold text-zinc-900 dark:text-zinc-100">Traffic Choropleth</span>
        <span className="text-[10px] font-medium text-blue-600 dark:text-blue-400">
          {cur.name} · {cur.val}
        </span>
      </div>
      <svg viewBox="0 0 300 120" className="w-full h-[116px]">
        {regions.map((r) => (
          <path
            key={r.name}
            d={r.d}
            fill={r.color}
            opacity={r.name === region ? 1 : 0.62}
            stroke={r.name === region ? "#0f172a" : "#ffffff"}
            strokeWidth={r.name === region ? 1.8 : 1}
            className="cursor-pointer transition-opacity"
            onClick={() => setRegion(r.name)}
          />
        ))}
      </svg>
    </div>
  );
}

function BklitComposedChart() {
  return (
    <div className="w-full max-w-[380px] rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-3">
      <div className="flex items-center justify-between mb-1.5">
        <span className="text-xs font-semibold text-zinc-900 dark:text-zinc-100">Revenue + Margin Composed</span>
        <span className="text-[10px] text-emerald-600 font-medium">+24.1% YoY</span>
      </div>
      <div className="h-[135px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <ComposedChart data={MONTHS} margin={{ top: 4, right: 6, left: -24, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" strokeOpacity={0.15} />
            <XAxis dataKey="m" tick={{ fontSize: 10 }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fontSize: 10 }} axisLine={false} tickLine={false} />
            <Tooltip contentStyle={TIP_STYLE} />
            <Bar dataKey="rev" fill="#93C5FD" radius={[4, 4, 0, 0]} />
            <Line type="monotone" dataKey="net" stroke="#2563EB" strokeWidth={2.2} dot={{ r: 3 }} />
          </ComposedChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

function BklitFunnelChart() {
  const [active, setActive] = useState(0);
  const steps = [
    { name: "Visitors", count: "24,800", pct: 100, color: "bg-blue-600" },
    { name: "Signups", count: "6,420", pct: 72, color: "bg-blue-500" },
    { name: "Activated", count: "3,190", pct: 48, color: "bg-indigo-500" },
    { name: "Paid Pro", count: "1,120", pct: 28, color: "bg-emerald-500" },
  ];
  return (
    <div className="w-full max-w-[380px] rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-3 space-y-2">
      <div className="flex items-center justify-between">
        <span className="text-xs font-semibold text-zinc-900 dark:text-zinc-100">Conversion Funnel</span>
        <span className="text-[10px] text-zinc-500">{steps[active].name}: {steps[active].count}</span>
      </div>
      <div className="space-y-1.5">
        {steps.map((s, idx) => (
          <button
            key={s.name}
            type="button"
            onClick={() => setActive(idx)}
            className="w-full flex items-center gap-2 text-left group"
          >
            <span className="w-16 text-[10px] text-zinc-500 shrink-0">{s.name}</span>
            <div className="flex-1 h-5 rounded-md bg-zinc-100 dark:bg-zinc-900 overflow-hidden flex items-center justify-center">
              <div
                style={{ width: `${s.pct}%` }}
                className={`h-full ${s.color} ${active === idx ? "opacity-100" : "opacity-80 group-hover:opacity-100"} rounded-md flex items-center justify-center text-[10px] font-medium text-white transition-all`}
              >
                {s.count}
              </div>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}

function BklitGanttChart() {
  const [selected, setSelected] = useState(0);
  const tasks = [
    { name: "Schema", start: 6, width: 32, color: "bg-blue-600", owner: "Alex" },
    { name: "API v2", start: 26, width: 42, color: "bg-indigo-500", owner: "Maya" },
    { name: "Charts", start: 48, width: 34, color: "bg-emerald-500", owner: "Liam" },
    { name: "QA Ship", start: 74, width: 22, color: "bg-amber-500", owner: "Sara" },
  ];
  return (
    <div className="w-full max-w-[380px] rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-3 space-y-2">
      <div className="flex items-center justify-between">
        <span className="text-xs font-semibold text-zinc-900 dark:text-zinc-100">Release Gantt</span>
        <span className="text-[10px] text-zinc-500">Owner: {tasks[selected].owner}</span>
      </div>
      <div className="space-y-1.5">
        {tasks.map((t, idx) => (
          <div key={t.name} onClick={() => setSelected(idx)} className="flex items-center gap-2 cursor-pointer">
            <span className="w-14 text-[10px] text-zinc-500 shrink-0">{t.name}</span>
            <div className="relative flex-1 h-5 rounded bg-zinc-100 dark:bg-zinc-900">
              <div
                style={{ left: `${t.start}%`, width: `${t.width}%` }}
                className={`absolute top-0.5 bottom-0.5 rounded ${t.color} ${selected === idx ? "ring-2 ring-blue-300 dark:ring-blue-700" : "opacity-85"}`}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function BklitGauge() {
  const [val, setVal] = useState(78);
  const angle = -90 + (val / 100) * 180;
  return (
    <div className="w-full max-w-[340px] rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-3 flex flex-col items-center">
      <svg viewBox="0 0 200 112" className="w-48 h-28">
        <path d="M 24 96 A 76 76 0 0 1 176 96" fill="none" stroke="currentColor" strokeOpacity="0.12" strokeWidth="14" strokeLinecap="round" />
        <path
          d="M 24 96 A 76 76 0 0 1 176 96"
          fill="none"
          stroke="#2563EB"
          strokeWidth="14"
          strokeLinecap="round"
          strokeDasharray="239"
          strokeDashoffset={239 - (239 * val) / 100}
        />
        <g transform={`translate(100,96) rotate(${angle})`}>
          <line x1="0" y1="0" x2="0" y2="-56" stroke="#0f172a" className="dark:stroke-zinc-100" strokeWidth="2.5" strokeLinecap="round" />
          <circle r="4" fill="#2563EB" />
        </g>
        <text x="100" y="84" textAnchor="middle" fontSize="18" fontWeight="700" fill="currentColor">
          {val}%
        </text>
      </svg>
      <input
        type="range"
        min={10}
        max={100}
        value={val}
        onChange={(e) => setVal(Number(e.target.value))}
        className="w-40 accent-blue-600"
      />
    </div>
  );
}

function BklitHeatmap() {
  const [cell, setCell] = useState("Wed · 14:00 (84)");
  const rows = [
    [12, 24, 48, 72, 86, 40, 22],
    [18, 35, 64, 84, 92, 54, 28],
    [10, 20, 42, 68, 76, 46, 18],
    [8, 16, 30, 52, 60, 32, 14],
  ];
  const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
  return (
    <div className="w-full max-w-[360px] rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-3">
      <div className="flex items-center justify-between mb-2">
        <span className="text-xs font-semibold text-zinc-900 dark:text-zinc-100">Activity Heatmap</span>
        <span className="text-[10px] font-mono text-blue-600 dark:text-blue-400">{cell}</span>
      </div>
      <div className="grid grid-cols-7 gap-1">
        {rows.flatMap((r, ri) =>
          r.map((v, ci) => (
            <button
              key={`${ri}-${ci}`}
              type="button"
              onClick={() => setCell(`${days[ci]} · ${9 + ri * 3}:00 (${v})`)}
              style={{ opacity: Math.max(0.18, v / 100) }}
              className="h-6 rounded bg-blue-600 hover:ring-2 hover:ring-blue-400 transition-all"
              aria-label={`${days[ci]} ${v}`}
            />
          ))
        )}
      </div>
    </div>
  );
}

function BklitLineChart() {
  return (
    <div className="w-full max-w-[380px] rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-3">
      <div className="flex items-center justify-between mb-1.5">
        <span className="text-xs font-semibold text-zinc-900 dark:text-zinc-100">Multi-Series Line</span>
        <span className="text-[10px] text-zinc-500">6M Trend</span>
      </div>
      <div className="h-[135px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={MONTHS} margin={{ top: 4, right: 6, left: -24, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" strokeOpacity={0.15} />
            <XAxis dataKey="m" tick={{ fontSize: 10 }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fontSize: 10 }} axisLine={false} tickLine={false} />
            <Tooltip contentStyle={TIP_STYLE} />
            <Line type="monotone" dataKey="rev" stroke="#2563EB" strokeWidth={2} dot={{ r: 3 }} />
            <Line type="monotone" dataKey="cost" stroke="#8B5CF6" strokeWidth={2} dot={{ r: 3 }} />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

function BklitLiveLineChart() {
  const [paused, setPaused] = useState(false);
  const [pts, setPts] = useState([
    { t: "01", v: 44 },
    { t: "02", v: 52 },
    { t: "03", v: 49 },
    { t: "04", v: 61 },
    { t: "05", v: 58 },
    { t: "06", v: 66 },
    { t: "07", v: 63 },
  ]);
  useEffect(() => {
    if (paused) return;
    const id = setInterval(() => {
      setPts((prev) => {
        const last = prev[prev.length - 1];
        const nextVal = Math.max(20, Math.min(95, last.v + Math.round((Math.random() - 0.48) * 14)));
        const nextIdx = String((Number(last.t) + 1) % 60).padStart(2, "0");
        return [...prev.slice(1), { t: nextIdx, v: nextVal }];
      });
    }, 1100);
    return () => clearInterval(id);
  }, [paused]);
  return (
    <div className="w-full max-w-[380px] rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-3">
      <div className="flex items-center justify-between mb-1.5">
        <span className="flex items-center gap-1.5 text-xs font-semibold text-zinc-900 dark:text-zinc-100">
          <span className={`w-2 h-2 rounded-full ${paused ? "bg-zinc-400" : "bg-emerald-500 animate-pulse"}`} />
          Live Telemetry · {pts[pts.length - 1].v} req/s
        </span>
        <button
          type="button"
          onClick={() => setPaused((p) => !p)}
          className="text-[10px] px-2 py-0.5 rounded border border-zinc-200 dark:border-zinc-700 text-zinc-600 dark:text-zinc-300"
        >
          {paused ? "Resume" : "Pause"}
        </button>
      </div>
      <div className="h-[125px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={pts} margin={{ top: 4, right: 6, left: -24, bottom: 0 }}>
            <XAxis dataKey="t" tick={{ fontSize: 10 }} axisLine={false} tickLine={false} />
            <YAxis domain={[0, 100]} tick={{ fontSize: 10 }} axisLine={false} tickLine={false} />
            <Line type="monotone" dataKey="v" stroke="#10B981" strokeWidth={2.2} isAnimationActive={false} dot={{ r: 2.5 }} />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

function BklitParticleLine() {
  const [pulse, setPulse] = useState(0);
  const coords = [
    [16, 84],
    [68, 62],
    [120, 70],
    [172, 34],
    [224, 46],
    [284, 22],
  ];
  const d = coords.map((p, i) => `${i === 0 ? "M" : "L"}${p[0]},${p[1]}`).join(" ");
  return (
    <div className="w-full max-w-[380px] rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-950 p-3 text-white">
      <div className="flex items-center justify-between mb-1">
        <span className="text-xs font-semibold">Particle Signal Line</span>
        <button
          type="button"
          onClick={() => setPulse((p) => (p + 1) % coords.length)}
          className="text-[10px] px-2 py-0.5 rounded bg-blue-600/20 text-blue-300 border border-blue-500/30"
        >
          Focus Node #{pulse + 1}
        </button>
      </div>
      <svg viewBox="0 0 300 104" className="w-full h-[104px]">
        <path d={d} fill="none" stroke="#3B82F6" strokeWidth="2" strokeOpacity="0.85" />
        {coords.map(([x, y], i) => (
          <g key={i} onClick={() => setPulse(i)} className="cursor-pointer">
            <circle cx={x} cy={y} r={pulse === i ? 9 : 5} fill="#3B82F6" fillOpacity="0.25" />
            <circle cx={x} cy={y} r={pulse === i ? 4 : 2.5} fill="#60A5FA" />
          </g>
        ))}
      </svg>
    </div>
  );
}

function BklitPieChart() {
  const [sel, setSel] = useState(0);
  return (
    <div className="w-full max-w-[360px] rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-3 flex items-center gap-3">
      <div className="w-[125px] h-[125px] shrink-0">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie data={PIE_DATA} dataKey="value" innerRadius={30} outerRadius={52} paddingAngle={3} onClick={(_, i) => setSel(i)}>
              {PIE_DATA.map((entry, idx) => (
                <Cell key={entry.name} fill={entry.color} opacity={sel === idx ? 1 : 0.72} />
              ))}
            </Pie>
            <Tooltip contentStyle={TIP_STYLE} />
          </PieChart>
        </ResponsiveContainer>
      </div>
      <div className="flex-1 space-y-1.5">
        {PIE_DATA.map((d, i) => (
          <button
            key={d.name}
            type="button"
            onClick={() => setSel(i)}
            className={`w-full flex items-center justify-between text-[11px] px-2 py-1 rounded ${sel === i ? "bg-zinc-100 dark:bg-zinc-800 font-semibold" : "text-zinc-500"}`}
          >
            <span className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full" style={{ backgroundColor: d.color }} />
              {d.name}
            </span>
            <span>{d.value}%</span>
          </button>
        ))}
      </div>
    </div>
  );
}

function BklitProfitLoss() {
  const data = [
    { m: "Jan", pnl: 42 },
    { m: "Feb", pnl: -18 },
    { m: "Mar", pnl: 28 },
    { m: "Apr", pnl: -12 },
    { m: "May", pnl: 64 },
    { m: "Jun", pnl: 51 },
  ];
  return (
    <div className="w-full max-w-[380px] rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-3">
      <div className="flex items-center justify-between mb-1.5">
        <span className="text-xs font-semibold text-zinc-900 dark:text-zinc-100">Profit / Loss Delta</span>
        <span className="text-[10px] font-mono text-emerald-600">+$155K Net</span>
      </div>
      <div className="h-[130px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data} margin={{ top: 6, right: 6, left: -24, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" strokeOpacity={0.15} />
            <XAxis dataKey="m" tick={{ fontSize: 10 }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fontSize: 10 }} axisLine={false} tickLine={false} />
            <ReferenceLine y={0} stroke="#64748b" strokeDasharray="3 3" />
            <Tooltip contentStyle={TIP_STYLE} />
            <Line type="monotone" dataKey="pnl" stroke="#10B981" strokeWidth={2.2} dot={{ r: 3 }} />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

function BklitRadarChart() {
  return (
    <div className="w-full max-w-[360px] rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-3">
      <p className="text-xs font-semibold text-zinc-900 dark:text-zinc-100 mb-1">Model Benchmark Radar</p>
      <div className="h-[145px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <RadarChart data={RADAR_DATA}>
            <PolarGrid strokeOpacity={0.2} />
            <PolarAngleAxis dataKey="s" tick={{ fontSize: 9 }} />
            <Radar name="v2.5" dataKey="A" stroke="#2563EB" fill="#2563EB" fillOpacity={0.28} />
            <Radar name="v2.0" dataKey="B" stroke="#10B981" fill="#10B981" fillOpacity={0.18} />
            <Tooltip contentStyle={TIP_STYLE} />
          </RadarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

function BklitRadialChart() {
  const data = [
    { name: "CPU", value: 64, fill: "#2563EB" },
    { name: "Mem", value: 78, fill: "#10B981" },
    { name: "Disk", value: 45, fill: "#F59E0B" },
  ];
  return (
    <div className="w-full max-w-[340px] rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-3 flex items-center gap-3">
      <div className="w-[130px] h-[130px]">
        <ResponsiveContainer width="100%" height="100%">
          <RadialBarChart innerRadius="30%" outerRadius="95%" data={data} startAngle={90} endAngle={-270}>
            <RadialBar dataKey="value" cornerRadius={6} />
            <Tooltip contentStyle={TIP_STYLE} />
          </RadialBarChart>
        </ResponsiveContainer>
      </div>
      <div className="space-y-1.5 text-[11px]">
        {data.map((d) => (
          <div key={d.name} className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: d.fill }} />
            <span className="text-zinc-600 dark:text-zinc-300">{d.name}</span>
            <span className="font-mono font-semibold text-zinc-900 dark:text-zinc-100">{d.value}%</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function BklitRingChart() {
  const [pct, setPct] = useState(84);
  const c = 2 * Math.PI * 40;
  return (
    <div className="w-full max-w-[320px] rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-3 flex items-center gap-4">
      <svg viewBox="0 0 100 100" className="w-24 h-24 shrink-0">
        <circle cx="50" cy="50" r="40" fill="none" stroke="currentColor" strokeOpacity="0.1" strokeWidth="9" />
        <circle
          cx="50"
          cy="50"
          r="40"
          fill="none"
          stroke="#2563EB"
          strokeWidth="9"
          strokeLinecap="round"
          strokeDasharray={c}
          strokeDashoffset={c - (c * pct) / 100}
          transform="rotate(-90 50 50)"
        />
        <text x="50" y="54" textAnchor="middle" fontSize="16" fontWeight="700" fill="currentColor">
          {pct}%
        </text>
      </svg>
      <div className="space-y-1.5">
        <p className="text-xs font-semibold text-zinc-900 dark:text-zinc-100">Goal Ring</p>
        <div className="flex gap-1">
          {[42, 68, 84, 96].map((v) => (
            <button
              key={v}
              type="button"
              onClick={() => setPct(v)}
              className={`text-[10px] px-1.5 py-0.5 rounded ${pct === v ? "bg-blue-600 text-white" : "bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-300"}`}
            >
              {v}%
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

function BklitSankeyChart() {
  const [hl, setHl] = useState(0);
  const flows = [
    { label: "Search → Docs", d: "M48,26 C120,26 150,24 232,24", w: 12, color: "#2563EB" },
    { label: "Search → Pricing", d: "M48,44 C120,44 150,64 232,64", w: 8, color: "#3B82F6" },
    { label: "Social → Signup", d: "M48,84 C120,84 150,92 232,92", w: 10, color: "#10B981" },
  ];
  return (
    <div className="w-full max-w-[380px] rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-3">
      <div className="flex items-center justify-between mb-1">
        <span className="text-xs font-semibold text-zinc-900 dark:text-zinc-100">User Flow Sankey</span>
        <span className="text-[10px] text-blue-600 dark:text-blue-400">{flows[hl].label}</span>
      </div>
      <svg viewBox="0 0 280 112" className="w-full h-[112px]">
        <rect x="28" y="14" width="20" height="44" rx="4" fill="#2563EB" />
        <rect x="28" y="68" width="20" height="34" rx="4" fill="#10B981" />
        <rect x="232" y="12" width="20" height="28" rx="4" fill="#1E40AF" />
        <rect x="232" y="50" width="20" height="26" rx="4" fill="#3B82F6" />
        <rect x="232" y="82" width="20" height="22" rx="4" fill="#059669" />
        {flows.map((f, i) => (
          <path
            key={f.label}
            d={f.d}
            fill="none"
            stroke={f.color}
            strokeWidth={f.w}
            strokeOpacity={hl === i ? 0.65 : 0.25}
            className="cursor-pointer transition-opacity"
            onClick={() => setHl(i)}
          />
        ))}
      </svg>
    </div>
  );
}

function BklitScatterChart() {
  return (
    <div className="w-full max-w-[380px] rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-3">
      <p className="text-xs font-semibold text-zinc-900 dark:text-zinc-100 mb-1">Latency vs Cost Scatter</p>
      <div className="h-[135px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <ScatterChart margin={{ top: 6, right: 8, left: -24, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" strokeOpacity={0.15} />
            <XAxis type="number" dataKey="x" tick={{ fontSize: 10 }} axisLine={false} tickLine={false} />
            <YAxis type="number" dataKey="y" tick={{ fontSize: 10 }} axisLine={false} tickLine={false} />
            <ZAxis type="number" dataKey="z" range={[40, 220]} />
            <Tooltip contentStyle={TIP_STYLE} />
            <Scatter data={SCATTER_DATA} fill="#2563EB" fillOpacity={0.8} />
          </ScatterChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

function BklitSparkline() {
  const rows = [
    { name: "MRR", val: "$48.2K", delta: "+12.4%", color: "#10B981", pts: [22, 26, 25, 32, 30, 38, 44] },
    { name: "Churn", val: "1.42%", delta: "-0.3%", color: "#2563EB", pts: [38, 34, 35, 28, 26, 22, 19] },
  ];
  return (
    <div className="w-full max-w-[360px] space-y-2">
      {rows.map((r) => (
        <div key={r.name} className="flex items-center justify-between rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2">
          <div>
            <p className="text-[10px] text-zinc-500">{r.name}</p>
            <p className="text-sm font-bold text-zinc-900 dark:text-zinc-100">{r.val}</p>
          </div>
          <svg viewBox="0 0 100 32" className="w-24 h-8">
            <polyline
              fill="none"
              stroke={r.color}
              strokeWidth="2"
              points={r.pts.map((p, i) => `${i * 16},${32 - p * 0.65}`).join(" ")}
            />
          </svg>
          <span className="text-[11px] font-mono text-emerald-600">{r.delta}</span>
        </div>
      ))}
    </div>
  );
}

function BklitSunburst() {
  const [seg, setSeg] = useState("Cloud · 48%");
  return (
    <div className="w-full max-w-[340px] rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-3 flex items-center gap-3">
      <svg viewBox="0 0 120 120" className="w-28 h-28 shrink-0">
        <circle cx="60" cy="60" r="22" fill="#2563EB" className="cursor-pointer" onClick={() => setSeg("Cloud · 48%")} />
        <path d="M60,14 A46,46 0 0,1 106,60 L86,60 A26,26 0 0,0 60,34 Z" fill="#3B82F6" className="cursor-pointer" onClick={() => setSeg("Compute · 26%")} />
        <path d="M106,60 A46,46 0 0,1 60,106 L60,86 A26,26 0 0,0 86,60 Z" fill="#10B981" className="cursor-pointer" onClick={() => setSeg("Storage · 22%")} />
        <path d="M60,106 A46,46 0 0,1 14,60 L34,60 A26,26 0 0,0 60,86 Z" fill="#8B5CF6" className="cursor-pointer" onClick={() => setSeg("Edge · 18%")} />
        <path d="M14,60 A46,46 0 0,1 60,14 L60,34 A26,26 0 0,0 34,60 Z" fill="#F59E0B" className="cursor-pointer" onClick={() => setSeg("AI GPU · 34%")} />
        <circle cx="60" cy="60" r="14" className="fill-white dark:fill-zinc-950" />
      </svg>
      <div>
        <p className="text-xs font-semibold text-zinc-900 dark:text-zinc-100">Spend Sunburst</p>
        <p className="text-[11px] font-mono text-blue-600 dark:text-blue-400 mt-1">{seg}</p>
        <p className="text-[10px] text-zinc-500 mt-1">Click rings to inspect</p>
      </div>
    </div>
  );
}

function BklitWaterfall() {
  const bars = [
    { label: "Start", base: 0, h: 46, color: "bg-zinc-400" },
    { label: "New", base: 46, h: 28, color: "bg-emerald-500" },
    { label: "Expand", base: 74, h: 16, color: "bg-emerald-400" },
    { label: "Churn", base: 78, h: 12, color: "bg-rose-500" },
    { label: "End", base: 0, h: 78, color: "bg-blue-600" },
  ];
  return (
    <div className="w-full max-w-[380px] rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-3">
      <div className="flex items-center justify-between mb-2">
        <span className="text-xs font-semibold text-zinc-900 dark:text-zinc-100">MRR Waterfall</span>
        <span className="text-[10px] font-mono text-emerald-600">+$32K Net</span>
      </div>
      <div className="h-[115px] flex items-end justify-between gap-2 px-2">
        {bars.map((b) => (
          <div key={b.label} className="flex-1 flex flex-col items-center h-full justify-end">
            <div className="relative w-full h-[94px]">
              <div
                style={{ bottom: `${b.base}%`, height: `${b.h}%` }}
                className={`absolute left-1 right-1 rounded ${b.color}`}
              />
            </div>
            <span className="text-[9px] text-zinc-500 mt-1">{b.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function BklitBlocks() {
  const [range, setRange] = useState<"7D" | "30D" | "90D">("30D");
  return (
    <div className="w-full max-w-[420px] rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-3 space-y-2.5">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-xs font-semibold text-zinc-900 dark:text-zinc-100">Analytics KPI Block</p>
          <p className="text-[10px] text-zinc-500">Executive summary card</p>
        </div>
        <div className="flex gap-1">
          {(["7D", "30D", "90D"] as const).map((r) => (
            <button
              key={r}
              type="button"
              onClick={() => setRange(r)}
              className={`text-[10px] px-2 py-0.5 rounded ${range === r ? "bg-blue-600 text-white" : "bg-zinc-100 dark:bg-zinc-800 text-zinc-500"}`}
            >
              {r}
            </button>
          ))}
        </div>
      </div>
      <div className="grid grid-cols-3 gap-2">
        {[
          { k: "Active", v: range === "7D" ? "12.4K" : range === "30D" ? "48.9K" : "139K" },
          { k: "Conv.", v: range === "7D" ? "4.8%" : range === "30D" ? "5.2%" : "5.6%" },
          { k: "ARPU", v: range === "7D" ? "$62" : range === "30D" ? "$68" : "$74" },
        ].map((m) => (
          <div key={m.k} className="rounded-lg bg-zinc-50 dark:bg-zinc-900 p-2 border border-zinc-100 dark:border-zinc-800">
            <p className="text-[10px] text-zinc-500">{m.k}</p>
            <p className="text-sm font-bold text-zinc-900 dark:text-zinc-100">{m.v}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

function BklitRecipes() {
  const [theme, setTheme] = useState<"cobalt" | "emerald" | "amber">("cobalt");
  const colors = { cobalt: "#2563EB", emerald: "#10B981", amber: "#F59E0B" };
  return (
    <div className="w-full max-w-[380px] rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-3">
      <div className="flex items-center justify-between mb-2">
        <span className="text-xs font-semibold text-zinc-900 dark:text-zinc-100">Chart Style Recipe</span>
        <div className="flex gap-1.5">
          {(["cobalt", "emerald", "amber"] as const).map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setTheme(c)}
              style={{ backgroundColor: colors[c] }}
              className={`w-4 h-4 rounded-full ${theme === c ? "ring-2 ring-offset-2 ring-zinc-400" : "opacity-60"}`}
              aria-label={c}
            />
          ))}
        </div>
      </div>
      <div className="h-[110px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={MONTHS} margin={{ top: 4, right: 6, left: -24, bottom: 0 }}>
            <Area type="monotone" dataKey="rev" stroke={colors[theme]} fill={colors[theme]} fillOpacity={0.2} strokeWidth={2} />
            <Tooltip contentStyle={TIP_STYLE} />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

export const BKLIT_PREVIEWS: Record<string, () => React.ReactNode> = {
  "bklit-area-chart-demo": () => <BklitAreaChart />,
  "bklit-bar-chart-demo": () => <BklitBarChart />,
  "bklit-box-plot-chart-demo": () => <BklitBoxPlot />,
  "bklit-candlestick-chart-demo": () => <BklitCandlestick />,
  "bklit-choropleth-chart-demo": () => <BklitChoropleth />,
  "bklit-composed-chart-demo": () => <BklitComposedChart />,
  "bklit-funnel-chart-demo": () => <BklitFunnelChart />,
  "bklit-gantt-chart-demo": () => <BklitGanttChart />,
  "bklit-gauge-chart-demo": () => <BklitGauge />,
  "bklit-heatmap-chart-demo": () => <BklitHeatmap />,
  "bklit-line-chart-demo": () => <BklitLineChart />,
  "bklit-live-line-chart-demo": () => <BklitLiveLineChart />,
  "bklit-particle-line-demo": () => <BklitParticleLine />,
  "bklit-pie-chart-demo": () => <BklitPieChart />,
  "bklit-profit-loss-line-demo": () => <BklitProfitLoss />,
  "bklit-radar-chart-demo": () => <BklitRadarChart />,
  "bklit-radial-chart-demo": () => <BklitRadialChart />,
  "bklit-ring-chart-demo": () => <BklitRingChart />,
  "bklit-sankey-chart-demo": () => <BklitSankeyChart />,
  "bklit-scatter-chart-demo": () => <BklitScatterChart />,
  "bklit-sparkline-demo": () => <BklitSparkline />,
  "bklit-sunburst-chart-demo": () => <BklitSunburst />,
  "bklit-waterfall-chart-demo": () => <BklitWaterfall />,
  "bklit-blocks-demo": () => <BklitBlocks />,
  "bklit-recipes-demo": () => <BklitRecipes />,
};
