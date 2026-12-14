"use client";

import React, { useMemo, useState } from "react";
import { cn } from "@/lib/utils";
import { Mini, Seg, Spark, MultiLine, StackBars, Donut, HeatGrid, Legend, HUE, Delta } from "./kit";
import { MoveRight } from "lucide-react";

/* Panelo UI · 8 free charts — in-situ interactive previews */

const MONTHS = ["JAN", "FEB", "MAR", "APR", "MAY", "JUN", "JUL", "AUG", "SEP", "OCT", "NOV", "DEC"];

/* 1. Sales Trend — pixel mosaic stacked chart ------------------------------ */

const SALES_NEW = [22, 26, 19, 31, 28, 34, 30, 38, 33, 41, 36, 44];
const SALES_OLD = [14, 12, 17, 13, 15, 12, 18, 14, 16, 13, 19, 15];

export function PaneloSalesTrend() {
  const [range, setRange] = useState<"weekly" | "monthly" | "yearly">("monthly");
  const [hover, setHover] = useState<number | null>(null);

  const columns = useMemo(() => {
    if (range === "weekly") return SALES_NEW.slice(-4).map((value, index) => [value, SALES_OLD[index + 8] ?? 12]);
    if (range === "yearly") return [SALES_NEW.reduce((a, b) => a + b, 0), SALES_OLD.reduce((a, b) => a + b, 0)].map((v) => [v / 3, v / 4]);
    return SALES_NEW.map((value, index) => [value, SALES_OLD[index]]);
  }, [range]);

  const active = hover ?? columns.length - 1;
  const newValue = Math.round(columns[active][0] * 1.02 * 1000);
  const oldValue = Math.round(columns[active][1] * 1.02 * 1000);
  const max = Math.max(...columns.map((column) => column[0] + column[1]));

  return (
    <Mini
      title="Sales Trend"
      meta={`Total Revenue · $${((newValue + oldValue) / 1000).toFixed(1)}k`}
      right={<Seg value={range} onChange={setRange} options={[{ id: "weekly", label: "W" }, { id: "monthly", label: "M" }, { id: "yearly", label: "Y" }]} />}
    >
      <div className="flex items-end gap-1 h-[84px]" onMouseLeave={() => setHover(null)}>
        {columns.map((column, index) => {
          const total = column[0] + column[1];
          const cells = Math.max(1, Math.round((total / max) * 10));
          return (
            <button
              key={index}
              type="button"
              onMouseEnter={() => setHover(index)}
              onFocus={() => setHover(index)}
              className="flex-1 h-full flex flex-col justify-end gap-[1px] cursor-pointer group"
              aria-label={`${range} ${index + 1}: $${(total * 1020).toFixed(0)}`}
            >
              {Array.from({ length: 10 }).map((_, cell) => {
                const fromTop = 10 - cell;
                const filled = fromTop <= cells;
                const isNew = fromTop > Math.round((column[1] / total) * cells);
                return (
                  <span
                    key={cell}
                    className={cn("w-full flex-1 rounded-[1px] transition-colors", !filled && "bg-muted/40")}
                    style={{
                      background: filled
                        ? `hsl(${isNew ? HUE.blue : HUE.indigo} 70% ${hover === index ? 48 : 60}%)`
                        : undefined,
                    }}
                  />
                );
              })}
            </button>
          );
        })}
      </div>
      <div className="mt-2 flex items-center justify-between">
        <Legend
          items={[
            { label: "New", hue: HUE.blue, value: `$${newValue.toLocaleString()}` },
            { label: "Existing", hue: HUE.indigo, value: `$${oldValue.toLocaleString()}` },
          ]}
        />
        <span className="text-[9px] font-mono text-muted-foreground">{MONTHS[Math.min(active, 11)]}</span>
      </div>
    </Mini>
  );
}

/* 2. Revenue Lines — keyboard navigable dual line -------------------------- */

const REV_A = [18, 24, 21, 30, 27, 35, 32, 41, 38, 44, 40, 48, 45, 52];
const REV_B = [12, 14, 18, 16, 22, 20, 26, 24, 29, 27, 33, 31, 36, 34];

export function PaneloRevenueChart() {
  const [index, setIndex] = useState(13);
  const labels = ["13 Dec", "10 Dec", "7 Dec", "4 Dec", "1 Dec", "28 Nov", "25 Nov", "22 Nov", "19 Nov", "16 Nov", "13 Nov", "10 Nov", "7 Nov", "4 Nov"];

  return (
    <Mini
      title="Revenue Lines"
      meta="Dual series · ← → to scrub"
      bodyClass="p-3 pt-2"
    >
      <div
        tabIndex={0}
        role="slider"
        aria-label="Revenue scrubber"
        aria-valuemin={0}
        aria-valuemax={REV_A.length - 1}
        aria-valuenow={index}
        onKeyDown={(event) => {
          if (event.key === "ArrowRight") setIndex((value) => Math.min(REV_A.length - 1, value + 1));
          if (event.key === "ArrowLeft") setIndex((value) => Math.max(0, value - 1));
        }}
        className="rounded-lg outline-none focus-visible:ring-1 focus-visible:ring-primary/60"
      >
        <MultiLine series={[REV_A, REV_B]} hues={[HUE.blue, HUE.violet]} activeIndex={index} height={62} />
        <div className="mt-1 flex items-center justify-between text-[9px] font-mono">
          <span className="text-muted-foreground">{labels[index]}</span>
          <span className="flex items-center gap-2">
            <span className="text-foreground font-bold tabular-nums">${(REV_A[index] * 720).toLocaleString()}</span>
            <Delta value={((REV_A[index] - REV_A[index - 1] || 0) / 4) * 3} />
          </span>
        </div>
      </div>
      <div className="mt-1.5 flex items-center gap-1 overflow-hidden">
        {labels.slice(0, 6).map((label, i) => (
          <button
            key={label}
            type="button"
            onClick={() => setIndex(i * 2)}
            className="text-[8px] font-mono text-muted-foreground/70 hover:text-foreground transition-colors cursor-pointer"
          >
            {label}
          </button>
        ))}
      </div>
    </Mini>
  );
}

/* 3. Trends Chart — three series with legend filters ----------------------- */

const TREND_SETS: Record<string, { labels: string[]; series: number[][] }> = {
  "3M": { labels: ["Jun", "Jul", "Aug"], series: [[8, 12, 15], [4, 3, 6], [10, 8, 14]] },
  "6M": { labels: ["Mar", "Apr", "May", "Jun", "Jul", "Aug"], series: [[6, 9, 8, 12, 15, 17], [2, 5, 4, 4, 6, 5], [7, 6, 9, 10, 8, 14]] },
  "12M": { labels: ["S", "O", "N", "D", "J", "F", "M", "A", "M", "J", "J", "A"], series: [[3, 5, 4, 7, 6, 9, 8, 12, 15, 13, 17, 19], [1, 2, 4, 3, 5, 4, 4, 6, 5, 7, 6, 5], [5, 4, 7, 6, 9, 8, 10, 9, 8, 12, 14, 16]] },
};

export function PaneloTrendsChart() {
  const [range, setRange] = useState<"3M" | "6M" | "12M">("6M");
  const [hidden, setHidden] = useState<string[]>([]);
  const labels = ["Traffic", "ROI", "Conversions"];
  const hues = [HUE.blue, HUE.amber, HUE.emerald];
  const data = TREND_SETS[range];
  const visible = data.series.filter((_, index) => !hidden.includes(labels[index]));

  return (
    <Mini
      title="Trends"
      meta="Change vs. prior period · Aug 5"
      right={<Seg value={range} onChange={setRange} options={[{ id: "3M", label: "3M" }, { id: "6M", label: "6M" }, { id: "12M", label: "12M" }]} />}
    >
      <MultiLine series={visible.length ? visible : data.series.slice(0, 1)} hues={hues.slice(0, Math.max(1, visible.length))} height={58} />
      <div className="mt-1.5 space-y-1">
        <Legend
          hidden={hidden}
          onToggle={(label) => setHidden((prev) => (prev.includes(label) ? prev.filter((item) => item !== label) : [...prev, label]))}
          items={labels.map((label, index) => ({
            label,
            hue: hues[index],
            value: `${data.series[index][data.series[index].length - 1] > data.series[index][0] ? "+" : ""}${(
              ((data.series[index][data.series[index].length - 1] - data.series[index][0]) / data.series[index][0]) * 100
            ).toFixed(1)}%`,
          }))}
        />
        <div className="flex justify-between text-[8px] font-mono text-muted-foreground/60">
          {data.labels.map((label) => (
            <span key={label}>{label}</span>
          ))}
        </div>
      </div>
    </Mini>
  );
}

/* 4. Balance Chart — stacked bars + table view ----------------------------- */

const BALANCE = [
  [42, 18, 9],
  [48, 21, 10],
  [45, 24, 8],
  [52, 26, 12],
  [58, 22, 11],
  [61, 28, 13],
  [57, 31, 12],
];
const BALANCE_LABELS = ["Merchandise", "Recurrings", "Savings"];
const BALANCE_HUES = [HUE.indigo, HUE.cyan, HUE.emerald];

export function PaneloBalanceChart() {
  const [view, setView] = useState<"chart" | "table">("chart");
  const [active, setActive] = useState<number | null>(6);
  const column = BALANCE[active ?? 6];
  const total = column.reduce((sum, value) => sum + value, 0);

  return (
    <Mini
      title="Current Balance"
      meta="As of November 2027"
      right={<Seg value={view} onChange={setView} options={[{ id: "chart", label: "Chart" }, { id: "table", label: "Table" }]} />}
    >
      <div className="flex items-baseline justify-between">
        <span className="font-mono text-base font-bold tabular-nums">${(total * 1000).toLocaleString()}</span>
        <Delta value={3.4} />
      </div>

      {view === "chart" ? (
        <div className="mt-2" onMouseLeave={() => setActive(null)}>
          <div className="flex items-end gap-1.5 h-[62px]">
            {BALANCE.map((values, index) => (
              <button
                key={index}
                type="button"
                onMouseEnter={() => setActive(index)}
                onFocus={() => setActive(index)}
                className="flex-1 h-full flex flex-col justify-end cursor-pointer"
                aria-label={`Month ${index + 1} balance`}
              >
                <StackBars columns={[values]} hues={BALANCE_HUES} height={62} activeIndex={active === index ? 0 : null} />
              </button>
            ))}
          </div>
          <div className="mt-1.5 space-y-0.5">
            {BALANCE_LABELS.map((label, index) => (
              <div key={label} className="flex items-center justify-between text-[9px] font-mono">
                <span className="flex items-center gap-1 text-muted-foreground">
                  <span className="h-1.5 w-1.5 rounded-full" style={{ background: `hsl(${BALANCE_HUES[index]} 68% 55%)` }} />
                  {label}
                </span>
                <span className="text-foreground tabular-nums">${(column[index] * 1000).toLocaleString()}</span>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <table className="mt-2 w-full text-[9px] font-mono">
          <thead>
            <tr className="text-muted-foreground">
              <th className="text-left font-medium">M</th>
              {BALANCE_LABELS.map((label) => (
                <th key={label} className="text-right font-medium">
                  {label.slice(0, 4)}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {BALANCE.map((values, index) => (
              <tr key={index} className="border-t border-border/50">
                <td className="text-muted-foreground">{index + 1}</td>
                {values.map((value, slice) => (
                  <td key={slice} className="text-right tabular-nums text-foreground/80">
                    {value}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </Mini>
  );
}

/* 5. Activity Heatmap — hour x day with forecast --------------------------- */

const HOURS = ["9a", "11a", "1p", "3p", "5p", "7p", "9p"];
const DAYS = ["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"];
const ACTIVITY = [
  [12, 30, 45, 38, 52, 24, 8],
  [18, 42, 58, 51, 61, 30, 11],
  [15, 36, 49, 57, 48, 22, 9],
  [22, 48, 63, 60, 70, 34, 14],
  [26, 52, 68, 64, 74, 38, 16],
  [0, 0, 0, 0, 0, 0, 0],
  [0, 0, 0, 0, 0, 0, 0],
];
const VIEWS: Record<string, { cols: number; rows: number; data: number[][] }> = {
  Day: { cols: 7, rows: 5, data: ACTIVITY.slice(0, 5).map((row) => row.slice(0, 7)) },
  Week: { cols: 7, rows: 7, data: ACTIVITY },
  Month: { cols: 7, rows: 7, data: ACTIVITY.map((row) => row.map((value) => Math.round(value * 1.25))) },
};

export function PaneloActivityHeatmap() {
  const [view, setView] = useState<"Day" | "Week" | "Month">("Week");
  const [cell, setCell] = useState<{ row: number; col: number } | null>({ row: 4, col: 4 });
  const data = VIEWS[view].data;
  const value = cell ? ACTIVITY[cell.row][cell.col] || 0 : 0;

  return (
    <Mini
      title="Visits by hour"
      meta={cell ? `${DAYS[cell.row]} · ${HOURS[cell.col]} → ${value} visits` : "02 – 15 Dec, 24"}
      right={<Seg value={view} onChange={setView} options={[{ id: "Day", label: "D" }, { id: "Week", label: "W" }, { id: "Month", label: "M" }]} />}
    >
      <HeatGrid
        values={data}
        hue={HUE.cyan}
        rowLabels={DAYS.slice(0, data.length)}
        colLabels={HOURS.slice(0, data[0].length)}
        active={cell}
        onPick={(row, col) => setCell({ row, col })}
        forecastFrom={35}
      />
      <div className="mt-1.5 flex items-center justify-between text-[8px] font-mono text-muted-foreground/70">
        <span>Grey = forecast</span>
        <span className="flex items-center gap-1">
          low
          <span className="h-1.5 w-6 rounded-full bg-gradient-to-r from-cyan-100 to-cyan-500 dark:from-cyan-900 dark:to-cyan-400" />
          high
        </span>
      </div>
    </Mini>
  );
}

/* 6. Contribution Chart — calendar / 3D ------------------------------------ */

const WEEKS = 18;
const CONTRIB = Array.from({ length: 7 }, (_, row) =>
  Array.from({ length: WEEKS }, (_, col) => ((row * 7 + col * 3) % 11 === 0 ? 0 : ((row * 5 + col * 7) % 9) + 1))
);

export function PaneloContributionChart() {
  const [mode, setMode] = useState<"Calendar" | "3D">("Calendar");
  const [cell, setCell] = useState<{ row: number; col: number } | null>(null);
  const total = CONTRIB.flat().reduce((sum, value) => sum + value, 0) * 3;

  return (
    <Mini
      title="1,036 contributions"
      meta="Nov 16, 2025 — Nov 20, 2026"
      right={<Seg value={mode} onChange={setMode} options={[{ id: "Calendar", label: "Cal" }, { id: "3D", label: "3D" }]} />}
    >
      {mode === "Calendar" ? (
        <HeatGrid
          values={CONTRIB}
          hue={HUE.emerald}
          active={cell}
          onPick={(row, col) => setCell({ row, col })}
          rowLabels={["M", "W", "F"]}
        />
      ) : (
        <div className="flex items-end gap-[2px] h-[74px] [transform:perspective(320px)_rotateX(24deg)]">
          {Array.from({ length: WEEKS }).map((_, col) => {
            const height = CONTRIB.reduce((sum, row) => sum + row[col], 0);
            return (
              <div
                key={col}
                onClick={() => setCell({ row: 3, col })}
                className="flex-1 rounded-t-[1px] cursor-pointer transition-colors"
                style={{
                  height: `${(height / 70) * 100}%`,
                  background: `hsl(${HUE.emerald} 62% ${72 - (height / 70) * 32}%)`,
                  outline: cell?.col === col ? "1px solid hsl(var(--foreground))" : undefined,
                }}
              />
            );
          })}
        </div>
      )}
      <div className="mt-2 grid grid-cols-3 gap-1 text-center">
        {[
          { label: "Total", value: total.toLocaleString() },
          { label: "Busiest", value: "45 · Jan 16" },
          { label: "Streak", value: "16 days" },
        ].map((item) => (
          <div key={item.label} className="rounded-md border bg-muted/20 px-1 py-1">
            <p className="text-[8px] text-muted-foreground">{item.label}</p>
            <p className="font-mono text-[9px] font-bold">{item.value}</p>
          </div>
        ))}
      </div>
    </Mini>
  );
}

/* 7. Link Graph — network with filters ------------------------------------- */

const NODES = [
  { id: "wikipedia.org", hue: HUE.slate, r: 11, x: 60, y: 48, type: "Wiki" },
  { id: "citylab.org", hue: HUE.blue, r: 8, x: 118, y: 34, type: "Blog" },
  { id: "medium.com", hue: HUE.violet, r: 9, x: 152, y: 62, type: "Blog" },
  { id: "linkedin.com", hue: HUE.indigo, r: 7, x: 106, y: 92, type: "Social" },
  { id: "city.gov", hue: HUE.emerald, r: 6, x: 46, y: 88, type: "Service" },
  { id: "openedu.academy", hue: HUE.amber, r: 6, x: 24, y: 62, type: "Education" },
  { id: "campus.news", hue: HUE.rose, r: 5, x: 84, y: 18, type: "News" },
];

export function PaneloLinkGraph() {
  const [filter, setFilter] = useState<string>("All");
  const [hover, setHover] = useState<string | null>("wikipedia.org");
  const types = ["All", "Blog", "Wiki", "News"];
  const visible = NODES.filter((node) => filter === "All" || node.type === filter);

  return (
    <Mini
      title="Link map"
      meta="Who mentions, links to and is cited by northwind.edu"
      right={<Seg value={filter} onChange={setFilter} options={types.map((type) => ({ id: type, label: type }))} />}
    >
      <div className="relative rounded-lg border bg-muted/10 overflow-hidden">
        <svg viewBox="0 0 176 110" className="w-full" style={{ height: 104 }}>
          {visible
            .filter((node) => node.id !== "wikipedia.org")
            .map((node) => (
              <line
                key={`edge-${node.id}`}
                x1={60}
                y1={48}
                x2={node.x}
                y2={node.y}
                stroke={hover === node.id || hover === "wikipedia.org" ? `hsl(${node.hue} 60% 55%)` : "hsl(var(--border))"}
                strokeWidth={hover === node.id ? 1.4 : 0.8}
              />
            ))}
          {visible.map((node) => (
            <g
              key={node.id}
              onMouseEnter={() => setHover(node.id)}
              className="cursor-pointer"
            >
              <circle
                cx={node.x}
                cy={node.y}
                r={node.r}
                fill={`hsl(${node.hue} 62% 62%)`}
                fillOpacity={hover === node.id ? 0.95 : 0.55}
                stroke={`hsl(${node.hue} 60% 46%)`}
                strokeWidth="0.8"
              />
              <text x={node.x} y={node.y + 2} textAnchor="middle" style={{ fontSize: 3.4 }} className="fill-white font-bold">
                {node.type.slice(0, 2)}
              </text>
            </g>
          ))}
        </svg>
        <div className="absolute bottom-1 left-2 text-[8px] font-mono text-muted-foreground">
          {hover ?? "—"} · {NODES.find((node) => node.id === hover)?.type ?? "hub"}
        </div>
      </div>
      <div className="mt-1.5 flex items-center justify-between text-[9px] font-mono text-muted-foreground">
        <span>{visible.length} / {NODES.length} sites</span>
        <button
          type="button"
          onClick={() => setHover("wikipedia.org")}
          className="inline-flex items-center gap-0.5 text-foreground/70 hover:text-foreground cursor-pointer"
        >
          reset <MoveRight className="h-2.5 w-2.5" />
        </button>
      </div>
    </Mini>
  );
}

/* 8. Rounded Pie ----------------------------------------------------------- */

const PIE = [
  { label: "Direct", value: 56, hue: HUE.blue },
  { label: "Organic", value: 24, hue: HUE.indigo },
  { label: "Referral", value: 13, hue: HUE.violet },
  { label: "Social", value: 6, hue: HUE.amber },
];

export function PaneloRoundedPie() {
  const [active, setActive] = useState<number | null>(null);
  const picked = active == null ? PIE[0] : PIE[active];

  return (
    <Mini title="Traffic sources" meta="Last 28 days">
      <div className="flex items-center gap-3">
        <Donut segments={PIE} activeIndex={active} onPick={setActive} />
        <div className="flex-1 space-y-1">
          {PIE.map((slice, index) => (
            <button
              key={slice.label}
              type="button"
              onMouseEnter={() => setActive(index)}
              onMouseLeave={() => setActive(null)}
              className={cn(
                "w-full flex items-center justify-between rounded px-1 py-0.5 text-[9px] font-mono cursor-pointer transition-colors",
                active === index ? "bg-muted/70" : "hover:bg-muted/40"
              )}
            >
              <span className="flex items-center gap-1 text-muted-foreground">
                <span className="h-1.5 w-1.5 rounded-full" style={{ background: `hsl(${slice.hue} 68% 55%)` }} />
                {slice.label}
              </span>
              <span className="font-bold text-foreground tabular-nums">{slice.value}%</span>
            </button>
          ))}
        </div>
      </div>
      <p className="mt-2 text-[9px] text-muted-foreground">
        {picked.label} drives <span className="font-bold text-foreground">{picked.value}%</span> of sessions
      </p>
    </Mini>
  );
}
