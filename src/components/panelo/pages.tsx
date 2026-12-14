"use client";

import React, { useMemo, useState } from "react";
import { cn } from "@/lib/utils";
import {
  Mini,
  Seg,
  Spark,
  MultiLine,
  HeatGrid,
  Ring,
  Stat,
  Avatar,
  Delta,
  HUE,
} from "./kit";
import {
  ArrowDownToLine,
  ArrowUpFromLine,
  ArrowUpDown,
  Check,
  ChevronDown,
  ChevronUp,
  Download,
  Heart,
  Plus,
  Search,
  Star,
  Users,
} from "lucide-react";

/* ------------------------------------------------------------------ */
/* Analytics pages                                                     */
/* ------------------------------------------------------------------ */

const CHANNELS = [
  { name: "Instagram", hue: HUE.rose, value: "82.4k", delta: 4.2, series: [12, 15, 14, 18, 21, 19, 24, 27] },
  { name: "YouTube", hue: HUE.rose, value: "41.9k", delta: -1.8, series: [18, 17, 19, 16, 15, 17, 14, 13] },
  { name: "LinkedIn", hue: HUE.blue, value: "23.1k", delta: 9.6, series: [8, 9, 11, 10, 13, 15, 16, 19] },
];

export function PaneloSocialOverview() {
  const [activeChannel, setActiveChannel] = useState(0);
  const [range, setRange] = useState<"7D" | "30D">("30D");
  const channel = CHANNELS[activeChannel];
  const series = range === "30D" ? channel.series : channel.series.slice(-4);

  return (
    <Mini
      title="Social Overview"
      meta="Week-on-week change per channel"
      right={<Seg value={range} onChange={setRange} options={[{ id: "7D", label: "7D" }, { id: "30D", label: "30D" }]} />}
    >
      <div className="grid grid-cols-3 gap-1.5">
        {CHANNELS.map((item, index) => (
          <button
            key={item.name}
            type="button"
            onClick={() => setActiveChannel(index)}
            className={cn(
              "rounded-lg border px-1.5 py-1 text-left transition-colors cursor-pointer",
              activeChannel === index ? "border-primary/40 bg-primary/5" : "bg-background/60 hover:bg-muted/40"
            )}
          >
            <p className="text-[8px] text-muted-foreground truncate">{item.name}</p>
            <p className="font-mono text-[11px] font-bold tabular-nums">{item.value}</p>
            <Delta value={item.delta} />
          </button>
        ))}
      </div>
      <div className="mt-2">
        <Spark data={series} hue={channel.hue} height={46} />
      </div>
      <div className="mt-1.5 space-y-1">
        {[
          { label: "18–24", value: 46 },
          { label: "25–34", value: 32 },
          { label: "35–44", value: 14 },
        ].map((row) => (
          <div key={row.label} className="flex items-center gap-2 text-[9px] font-mono">
            <span className="w-8 text-muted-foreground">{row.label}</span>
            <span className="h-1.5 flex-1 rounded-full bg-muted overflow-hidden">
              <span
                className="block h-full rounded-full transition-all"
                style={{ width: `${row.value}%`, background: `hsl(${channel.hue} 66% 56%)` }}
              />
            </span>
            <span className="w-6 text-right tabular-nums text-muted-foreground">{row.value}%</span>
          </div>
        ))}
      </div>
    </Mini>
  );
}

const SEGMENTS = [
  { label: "Instagram", value: 40, hue: HUE.rose },
  { label: "YouTube", value: 28, hue: HUE.violet },
  { label: "LinkedIn", value: 20, hue: HUE.blue },
  { label: "Newsletter", value: 12, hue: HUE.emerald },
];
const ENGAGE = Array.from({ length: 6 }, (_, row) => Array.from({ length: 8 }, (_, col) => (row * 7 + col * 5) % 10));

export function PaneloDashboardOverview() {
  const [goal, setGoal] = useState(68);
  const [seg, setSeg] = useState<number | null>(null);

  return (
    <Mini title="Dashboard Overview" meta="Goal · channels · engagement">
      <div className="flex items-center gap-3">
        <div className="relative">
          <Ring value={goal} hue={HUE.emerald} />
          <span className="absolute inset-x-0 -bottom-0.5 text-center text-[7px] font-mono text-muted-foreground">goal %</span>
        </div>
        <div className="flex-1 space-y-1">
          {SEGMENTS.map((slice, index) => (
            <button
              key={slice.label}
              type="button"
              onMouseEnter={() => setSeg(index)}
              onMouseLeave={() => setSeg(null)}
              onClick={() => setGoal((value) => Math.min(100, value + 4))}
              className={cn(
                "w-full flex items-center justify-between rounded px-1 py-0.5 text-[9px] font-mono cursor-pointer transition-colors",
                seg === index ? "bg-muted/70" : "hover:bg-muted/40"
              )}
            >
              <span className="flex items-center gap-1 text-muted-foreground">
                <span className="h-1.5 w-1.5 rounded-full" style={{ background: `hsl(${slice.hue} 68% 55%)` }} />
                {slice.label}
              </span>
              <span className="tabular-nums text-foreground font-semibold">{slice.value}%</span>
            </button>
          ))}
        </div>
      </div>
      <div className="mt-2 rounded-lg border bg-muted/10 p-1.5">
        <HeatGrid values={ENGAGE} hue={HUE.blue} rowLabels={["Mo", "We", "Fr"]} />
      </div>
      <p className="mt-1.5 text-[8px] text-muted-foreground font-mono">Peak: Fri 6pm · click a channel to raise the goal</p>
    </Mini>
  );
}

const ASSETS = [
  { symbol: "BTC", name: "Bitcoin", price: "$68,412", change: 2.4, hue: HUE.amber, series: [52, 55, 53, 58, 61, 59, 63, 66] },
  { symbol: "ETH", name: "Ethereum", price: "$3,184", change: -0.9, hue: HUE.indigo, series: [30, 32, 29, 31, 30, 28, 29, 27] },
  { symbol: "SOL", name: "Solana", price: "$186.40", change: 6.1, hue: HUE.emerald, series: [12, 14, 13, 16, 18, 17, 21, 23] },
];

export function PaneloCryptoPortfolio() {
  const [query, setQuery] = useState("");
  const [index, setIndex] = useState(7);
  const [balance, setBalance] = useState(48250);
  const rows = ASSETS.filter((asset) => asset.name.toLowerCase().includes(query.toLowerCase()) || asset.symbol.toLowerCase().includes(query.toLowerCase()));
  const active = ASSETS[index % ASSETS.length];

  return (
    <Mini title="Crypto Portfolio" meta={`Live balance · $${balance.toLocaleString()}`}>
      <div className="flex items-center gap-1.5">
        <input
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search assets"
          className="h-6 flex-1 rounded-md border bg-background px-2 text-[9px] font-mono outline-none focus:border-primary/50"
        />
        <button
          type="button"
          onClick={() => setBalance((value) => value + 500)}
          className="h-6 px-1.5 rounded-md border bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 text-[8px] font-mono inline-flex items-center gap-0.5 cursor-pointer"
        >
          <ArrowDownToLine className="h-2.5 w-2.5" /> deposit
        </button>
        <button
          type="button"
          onClick={() => setBalance((value) => Math.max(0, value - 500))}
          className="h-6 px-1.5 rounded-md border text-[8px] font-mono inline-flex items-center gap-0.5 cursor-pointer text-muted-foreground hover:text-foreground"
        >
          <ArrowUpFromLine className="h-2.5 w-2.5" /> withdraw
        </button>
      </div>

      <div className="mt-2" onMouseLeave={() => setIndex(7)}>
        <MultiLine series={[active.series, active.series.map((value) => value * 0.94)]} hues={[active.hue, HUE.slate]} activeIndex={index} height={52} />
        <div className="flex items-center gap-2 overflow-x-auto scrollbar-none mt-1">
          {ASSETS.map((asset, assetIndex) => (
            <button
              key={asset.symbol}
              type="button"
              onMouseEnter={() => setIndex(assetIndex * 2 + 1)}
              onClick={() => setIndex(assetIndex * 2 + 1)}
              className="shrink-0 rounded-full border px-1.5 py-0.5 text-[8px] font-mono flex items-center gap-1 cursor-pointer hover:border-primary/40"
            >
              <span className="h-1.5 w-1.5 rounded-full" style={{ background: `hsl(${asset.hue} 68% 55%)` }} />
              {asset.symbol} {asset.price}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-1.5 divide-y">
        {rows.map((asset) => (
          <div key={asset.symbol} className="flex items-center justify-between py-1 text-[9px] font-mono">
            <span className="flex items-center gap-1.5">
              <span className="font-bold">{asset.symbol}</span>
              <span className="text-muted-foreground">{asset.name}</span>
            </span>
            <span className="flex items-center gap-2">
              <span className="tabular-nums text-foreground/80">{asset.price}</span>
              <Delta value={asset.change} />
            </span>
          </div>
        ))}
        {rows.length === 0 && <p className="py-2 text-center text-[9px] text-muted-foreground">No asset matches “{query}”</p>}
      </div>
    </Mini>
  );
}

/* ------------------------------------------------------------------ */
/* Tables                                                              */
/* ------------------------------------------------------------------ */

type Task = { id: string; name: string; group: string; owner: string; due: string; done: boolean };

const TASKS: Task[] = [
  { id: "TSK-1042", name: "Ship Base UI tokens", group: "Design", owner: "Mira", due: "Today", done: false },
  { id: "TSK-1043", name: "Calendar drag parity", group: "Engineering", owner: "Nizam", due: "Tomorrow", done: false },
  { id: "TSK-1044", name: "Sync agent bridge docs", group: "Docs", owner: "Ada", due: "Fri", done: true },
];

export function PaneloTaskTable() {
  const [query, setQuery] = useState("");
  const [view, setView] = useState<"List" | "Table">("List");
  const [sortDesc, setSortDesc] = useState(false);
  const [tasks, setTasks] = useState(TASKS);

  const rows = useMemo(() => {
    const filtered = tasks.filter((task) => (task.name + task.group + task.owner).toLowerCase().includes(query.toLowerCase()));
    return [...filtered].sort((a, b) => (sortDesc ? b.id.localeCompare(a.id) : a.id.localeCompare(b.id)));
  }, [tasks, query, sortDesc]);

  const toggle = (id: string) => setTasks((prev) => prev.map((task) => (task.id === id ? { ...task, done: !task.done } : task)));

  return (
    <Mini
      title="Task Table"
      meta={`${rows.filter((row) => !row.done).length} open · ${rows.length} total`}
      right={<Seg value={view} onChange={setView} options={[{ id: "List", label: "List" }, { id: "Table", label: "Table" }]} />}
    >
      <div className="relative">
        <Search className="absolute left-2 top-1/2 -translate-y-1/2 h-2.5 w-2.5 text-muted-foreground" />
        <input
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search tasks"
          className="h-6 w-full rounded-md border bg-background pl-6 pr-2 text-[9px] font-mono outline-none focus:border-primary/50"
        />
      </div>

      <button
        type="button"
        onClick={() => setSortDesc((value) => !value)}
        className="mt-1.5 flex w-full items-center gap-1 text-[8px] font-mono uppercase text-muted-foreground hover:text-foreground cursor-pointer"
      >
        ID <ArrowUpDown className="h-2.5 w-2.5" /> {sortDesc ? "desc" : "asc"}
      </button>

      <div className="mt-1 divide-y">
        {rows.map((task) => (
          <div key={task.id} className={cn("flex items-center gap-2 py-1 text-[9px]", view === "Table" && "font-mono")}>
            <button
              type="button"
              onClick={() => toggle(task.id)}
              aria-label={`toggle ${task.id}`}
              className={cn(
                "h-3 w-3 rounded-[3px] border flex items-center justify-center shrink-0 cursor-pointer transition-colors",
                task.done ? "bg-emerald-500 border-emerald-500 text-white" : "bg-background"
              )}
            >
              {task.done && <Check className="h-2 w-2" />}
            </button>
            <span className={cn("flex-1 truncate", task.done && "line-through text-muted-foreground")}>{task.name}</span>
            <span className="text-[8px] text-muted-foreground shrink-0">{task.owner}</span>
            <span className="text-[8px] font-mono text-muted-foreground/80 w-10 text-right shrink-0">{task.due}</span>
          </div>
        ))}
      </div>
    </Mini>
  );
}

const RECORDS = [
  { id: "REC-01", company: "Northwind", stage: "Active", seats: 24 },
  { id: "REC-02", company: "Lumen Labs", stage: "Trial", seats: 6 },
  { id: "REC-03", company: "Cedar Health", stage: "Active", seats: 18 },
  { id: "REC-04", company: "Pace Studio", stage: "Churn", seats: 3 },
];

export function PaneloRecordsTable() {
  const [view, setView] = useState("All");
  const [selected, setSelected] = useState<string[]>(["REC-01"]);
  const [stage, setStage] = useState("All");

  const rows = RECORDS.filter((row) => stage === "All" || row.stage === stage);
  const views = ["All", "Active", "Trial"];

  const exportCsv = () => {
    const csv = ["id,company,stage,seats", ...rows.map((row) => `${row.id},${row.company},${row.stage},${row.seats}`)].join("\n");
    const url = URL.createObjectURL(new Blob([csv], { type: "text/csv" }));
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = "records.csv";
    anchor.click();
    URL.revokeObjectURL(url);
  };

  const toggle = (id: string) => setSelected((prev) => (prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]));

  return (
    <Mini
      title="Records Table"
      meta={`${selected.length} selected · ${rows.length} rows`}
      right={
        <button
          type="button"
          onClick={exportCsv}
          className="inline-flex items-center gap-0.5 rounded-md border px-1.5 py-0.5 text-[8px] font-mono hover:bg-muted cursor-pointer"
        >
          <Download className="h-2.5 w-2.5" /> CSV
        </button>
      }
    >
      <div className="flex items-center gap-1 overflow-x-auto scrollbar-none">
        {views.map((item) => (
          <button
            key={item}
            type="button"
            onClick={() => {
              setView(item);
              setStage(item === "Trial" ? "Trial" : item === "Active" ? "Active" : "All");
            }}
            className={cn(
              "shrink-0 rounded-full px-1.5 py-0.5 text-[8px] font-mono border cursor-pointer transition-colors",
              view === item ? "bg-primary/10 border-primary/30 text-primary font-semibold" : "text-muted-foreground hover:text-foreground"
            )}
          >
            {item}
          </button>
        ))}
        <span className="ml-auto text-[8px] font-mono text-muted-foreground">{stage}</span>
      </div>

      <div className="mt-1.5 divide-y">
        {rows.map((row) => {
          const checked = selected.includes(row.id);
          return (
            <button
              key={row.id}
              type="button"
              onClick={() => toggle(row.id)}
              className="flex w-full items-center gap-2 py-1 text-[9px] text-left cursor-pointer"
            >
              <span
                className={cn(
                  "h-3 w-3 rounded-[3px] border flex items-center justify-center shrink-0",
                  checked ? "bg-primary border-primary text-primary-foreground" : "bg-background"
                )}
              >
                {checked && <Check className="h-2 w-2" />}
              </span>
              <span className="flex-1 truncate">{row.company}</span>
              <span
                className={cn(
                  "rounded-full px-1.5 text-[8px] font-mono",
                  row.stage === "Active"
                    ? "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400"
                    : row.stage === "Trial"
                    ? "bg-amber-500/10 text-amber-600 dark:text-amber-400"
                    : "bg-rose-500/10 text-rose-600 dark:text-rose-400"
                )}
              >
                {row.stage}
              </span>
              <span className="w-8 text-right font-mono tabular-nums text-muted-foreground">{row.seats}</span>
            </button>
          );
        })}
      </div>
    </Mini>
  );
}

/* ------------------------------------------------------------------ */
/* Project page                                                        */
/* ------------------------------------------------------------------ */

const WEEK_ISSUES = [
  { key: "LIN-204", title: "Base UI migration pass", status: "In Progress" },
  { key: "LIN-208", title: "Calendar drag regression", status: "Todo" },
  { key: "LIN-211", title: "Agent approval toast", status: "Done" },
];

export function PaneloMyWeek() {
  const [issues, setIssues] = useState(WEEK_ISSUES);
  const [hours, setHours] = useState(26);

  const advance = (key: string) =>
    setIssues((prev) =>
      prev.map((issue) =>
        issue.key === key
          ? { ...issue, status: issue.status === "Todo" ? "In Progress" : issue.status === "In Progress" ? "Done" : "Todo" }
          : issue
      )
    );

  return (
    <Mini title="My Week" meta="Sprint 14 · you" right={<span className="rounded border px-1 py-0.5 text-[8px] font-mono text-muted-foreground">⌘K</span>}>
      <div className="grid grid-cols-2 gap-1.5">
        <Stat label="Sprint hours" value={`${hours}h`} hint="of 32h" />
        <Stat label="Delivery" value="78%" delta={12.4} />
      </div>

      <div className="mt-2 flex items-center gap-1.5">
        <button
          type="button"
          onClick={() => setHours((value) => Math.min(32, value + 1))}
          className="h-5 flex-1 rounded border text-[8px] font-mono hover:bg-muted cursor-pointer"
        >
          + log 1h
        </button>
        <button
          type="button"
          onClick={() => setHours((value) => Math.max(0, value - 1))}
          className="h-5 flex-1 rounded border text-[8px] font-mono hover:bg-muted cursor-pointer text-muted-foreground"
        >
          − undo
        </button>
      </div>

      <div className="mt-2 space-y-1">
        {issues.map((issue) => (
          <button
            key={issue.key}
            type="button"
            onClick={() => advance(issue.key)}
            className="flex w-full items-center gap-1.5 rounded-md border bg-background/60 px-1.5 py-1 text-left text-[9px] hover:border-primary/40 cursor-pointer"
          >
            <span className="font-mono text-[8px] text-muted-foreground">{issue.key}</span>
            <span className={cn("flex-1 truncate", issue.status === "Done" && "line-through text-muted-foreground")}>{issue.title}</span>
            <span
              className={cn(
                "rounded-full px-1 text-[8px] font-mono shrink-0",
                issue.status === "Done"
                  ? "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400"
                  : issue.status === "In Progress"
                  ? "bg-blue-500/10 text-blue-600 dark:text-blue-400"
                  : "bg-muted text-muted-foreground"
              )}
            >
              {issue.status}
            </span>
          </button>
        ))}
      </div>
    </Mini>
  );
}

/* ------------------------------------------------------------------ */
/* Profile pages                                                       */
/* ------------------------------------------------------------------ */

const COMPANY_TABS = [
  { id: "timeline", label: "Timeline", count: 12 },
  { id: "meetings", label: "Meetings", count: 4 },
  { id: "files", label: "Files", count: 7 },
];

export function PaneloCrmCompany() {
  const [tab, setTab] = useState("timeline");
  const [starred, setStarred] = useState(false);
  const [detailsOpen, setDetailsOpen] = useState(false);

  return (
    <Mini title="Northwind Education" meta="CRM company record · strength 82" right={
      <button
        type="button"
        onClick={() => setStarred((value) => !value)}
        aria-label="star company"
        className="cursor-pointer"
      >
        <Star className={cn("h-3 w-3", starred ? "fill-amber-400 text-amber-400" : "text-muted-foreground")} />
      </button>
    }>
      <div className="flex items-center gap-2">
        <Avatar name="Northwind" hue={HUE.blue} size={24} />
        <div className="min-w-0">
          <p className="text-[10px] font-bold truncate">Northwind Education</p>
          <p className="text-[8px] text-muted-foreground font-mono">Last email · 2 days ago</p>
        </div>
        <Delta value={8.2} />
      </div>

      <div className="mt-2 flex gap-2 border-b">
        {COMPANY_TABS.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setTab(item.id)}
            className={cn(
              "pb-1 text-[9px] font-mono border-b-2 -mb-px cursor-pointer transition-colors",
              tab === item.id ? "border-primary text-foreground font-semibold" : "border-transparent text-muted-foreground hover:text-foreground"
            )}
          >
            {item.label} <span className="text-[8px] text-muted-foreground">{item.count}</span>
          </button>
        ))}
      </div>

      <div className="mt-1.5 space-y-1">
        {tab === "timeline" &&
          [
            { when: "Today", text: "Renewal call booked with ops" },
            { when: "Tue", text: "Proposal v3 sent" },
            { when: "Mon", text: "Security review passed" },
          ].map((row) => (
            <div key={row.text} className="flex items-start gap-1.5 text-[9px]">
              <span className="w-7 shrink-0 font-mono text-[8px] text-muted-foreground">{row.when}</span>
              <span className="flex-1 text-foreground/80">{row.text}</span>
            </div>
          ))}
        {tab === "meetings" &&
          ["Kickoff · 4 guests", "Quarterly review · 6 guests"].map((row) => (
            <div key={row} className="text-[9px] text-foreground/80 flex items-center gap-1">
              <Users className="h-2.5 w-2.5 text-muted-foreground" /> {row}
            </div>
          ))}
        {tab === "files" &&
          ["MSA-2026.pdf", "Security-annex.pdf", "Pricing-v3.xlsx"].map((row) => (
            <div key={row} className="text-[9px] text-foreground/80 font-mono truncate">{row}</div>
          ))}
      </div>

      <button
        type="button"
        onClick={() => setDetailsOpen((value) => !value)}
        className="mt-1.5 flex w-full items-center justify-between rounded-md border px-1.5 py-1 text-[8px] font-mono text-muted-foreground hover:text-foreground cursor-pointer"
      >
        Record details
        {detailsOpen ? <ChevronUp className="h-2.5 w-2.5" /> : <ChevronDown className="h-2.5 w-2.5" />}
      </button>
      {detailsOpen && (
        <div className="mt-1 grid grid-cols-2 gap-1 text-[8px] font-mono">
          <span className="text-muted-foreground">Owner</span><span>Nizam K.</span>
          <span className="text-muted-foreground">Plan</span><span>Enterprise</span>
          <span className="text-muted-foreground">ARR</span><span>$148k</span>
        </div>
      )}
    </Mini>
  );
}

export function PaneloCrmContact() {
  const [panels, setPanels] = useState(["Contact", "About"]);
  const [taskState, setTaskState] = useState<"Open" | "Done">("Open");
  const [tab, setTab] = useState("Activity");

  const move = (index: number, direction: -1 | 1) => {
    const next = [...panels];
    const target = index + direction;
    if (target < 0 || target >= next.length) return;
    [next[index], next[target]] = [next[target], next[index]];
    setPanels(next);
  };

  return (
    <Mini title="Marisol Quintanar" meta="Care coordinator · Northwind" right={
      <button
        type="button"
        onClick={() => setTaskState((value) => (value === "Open" ? "Done" : "Open"))}
        className={cn(
          "rounded-full px-1.5 py-0.5 text-[8px] font-mono cursor-pointer border",
          taskState === "Done" ? "bg-emerald-500/10 text-emerald-600 border-emerald-500/30" : "text-muted-foreground"
        )}
      >
        {taskState}
      </button>
    }>
      <div className="flex items-center gap-2">
        <Avatar name="Marisol Quintanar" hue={HUE.rose} size={26} />
        <div className="min-w-0 flex-1">
          <p className="text-[8px] text-muted-foreground font-mono truncate">marisol@northwind.edu</p>
          <p className="text-[8px] text-muted-foreground font-mono">Local 14:32 · Berlin</p>
        </div>
      </div>

      <div className="mt-1.5 space-y-1">
        {panels.map((panel, index) => (
          <div key={panel} className="rounded-md border bg-background/60 px-1.5 py-1">
            <div className="flex items-center justify-between">
              <span className="text-[9px] font-semibold">{panel}</span>
              <span className="flex items-center gap-0.5">
                <button type="button" onClick={() => move(index, -1)} aria-label={`move ${panel} up`} className="cursor-pointer text-muted-foreground hover:text-foreground">
                  <ChevronUp className="h-2.5 w-2.5" />
                </button>
                <button type="button" onClick={() => move(index, 1)} aria-label={`move ${panel} down`} className="cursor-pointer text-muted-foreground hover:text-foreground">
                  <ChevronDown className="h-2.5 w-2.5" />
                </button>
              </span>
            </div>
            <p className="text-[8px] text-muted-foreground font-mono truncate">
              {panel === "Contact" ? "+49 30 555 0192 · Wauwatosa" : "Care ops · prefers async updates"}
            </p>
          </div>
        ))}
      </div>

      <div className="mt-1.5 flex gap-2 border-b">
        {["Activity", "Tasks", "Deals"].map((item) => (
          <button
            key={item}
            type="button"
            onClick={() => setTab(item)}
            className={cn(
              "pb-1 text-[9px] font-mono border-b-2 -mb-px cursor-pointer",
              tab === item ? "border-primary text-foreground font-semibold" : "border-transparent text-muted-foreground"
            )}
          >
            {item}
          </button>
        ))}
      </div>
      <p className="mt-1 text-[8px] text-muted-foreground">
        {tab === "Activity" ? "3 calls · 6 emails this month" : tab === "Tasks" ? "2 open · 1 due today" : "Stage: Negotiation · meter 72%"}
      </p>
    </Mini>
  );
}

const CASES = [
  { title: "Care dispatch board", skill: "Product" },
  { title: "Billing rewrite", skill: "Engineering" },
  { title: "Design tokens kit", skill: "Design" },
];

export function PaneloDesignerProfile() {
  const [following, setFollowing] = useState(false);
  const [skill, setSkill] = useState("All");
  const [saved, setSaved] = useState(false);
  const skills = ["All", "Product", "Engineering", "Design"];
  const cases = CASES.filter((item) => skill === "All" || item.skill === skill);

  return (
    <Mini title="Marisol Quintanar" meta="Product designer · verified" right={
      <button
        type="button"
        onClick={() => setSaved((value) => !value)}
        aria-label="save profile"
        className="cursor-pointer"
      >
        <Star className={cn("h-3 w-3", saved ? "fill-amber-400 text-amber-400" : "text-muted-foreground")} />
      </button>
    }>
      <div className="flex items-center gap-2">
        <Avatar name="Marisol Quintanar" hue={HUE.violet} size={28} />
        <div className="flex-1">
          <p className="text-[10px] font-bold">Marisol Quintanar</p>
          <p className="text-[8px] text-muted-foreground font-mono">Snapshot · snapcn, Ruixen</p>
        </div>
      </div>

      <div className="mt-1.5 flex gap-1.5">
        <button
          type="button"
          onClick={() => setFollowing((value) => !value)}
          className={cn(
            "flex-1 h-5 rounded-md text-[8px] font-mono cursor-pointer transition-colors",
            following ? "border text-muted-foreground" : "bg-primary text-primary-foreground"
          )}
        >
          {following ? "Following ✓" : "Follow"}
        </button>
        <button
          type="button"
          onClick={() => setSaved(true)}
          className="flex-1 h-5 rounded-md border text-[8px] font-mono cursor-pointer hover:bg-muted inline-flex items-center justify-center gap-1"
        >
          <Heart className="h-2.5 w-2.5" /> Hire request
        </button>
      </div>

      <div className="mt-1.5 flex gap-1 overflow-x-auto scrollbar-none">
        {skills.map((item) => (
          <button
            key={item}
            type="button"
            onClick={() => setSkill(item)}
            className={cn(
              "shrink-0 rounded-full border px-1.5 py-0.5 text-[8px] font-mono cursor-pointer",
              skill === item ? "bg-violet-500/10 border-violet-500/30 text-violet-600 dark:text-violet-400" : "text-muted-foreground"
            )}
          >
            {item}
          </button>
        ))}
      </div>

      <div className="mt-1.5 space-y-1">
        {cases.map((item) => (
          <div key={item.title} className="flex items-center justify-between rounded-md border bg-background/60 px-1.5 py-1 text-[9px]">
            <span className="truncate">{item.title}</span>
            <span className="text-[8px] font-mono text-muted-foreground">{item.skill}</span>
          </div>
        ))}
      </div>
    </Mini>
  );
}

/* ------------------------------------------------------------------ */
/* Settings + elements                                                 */
/* ------------------------------------------------------------------ */

export function PaneloAppearance() {
  const [hue, setHue] = useState(250);
  const [density, setDensity] = useState<"Comfortable" | "Compact">("Comfortable");
  const [dirty, setDirty] = useState(false);
  const swatches = [
    { hue: HUE.blue, label: "Blue" },
    { hue: HUE.violet, label: "Violet" },
    { hue: HUE.emerald, label: "Emerald" },
    { hue: HUE.amber, label: "Amber" },
    { hue: HUE.rose, label: "Rose" },
  ];

  return (
    <Mini title="Appearance Settings" meta={dirty ? "Unsaved changes" : "All changes saved"}>
      <div className="space-y-2">
        <div>
          <p className="text-[8px] font-mono text-muted-foreground mb-1">BRAND COLOUR</p>
          <div className="flex items-center gap-1.5">
            {swatches.map((item) => (
              <button
                key={item.label}
                type="button"
                aria-label={item.label}
                onClick={() => {
                  setHue(item.hue);
                  setDirty(true);
                }}
                className={cn(
                  "h-5 w-5 rounded-full cursor-pointer transition-transform",
                  hue === item.hue && "ring-2 ring-offset-2 ring-offset-background"
                )}
                style={{ background: `hsl(${item.hue} 66% 54%)` }}
              />
            ))}
            <span className="ml-auto text-[8px] font-mono text-muted-foreground">hsl({hue})</span>
          </div>
        </div>

        <div>
          <p className="text-[8px] font-mono text-muted-foreground mb-1">TABLE DENSITY</p>
          <div className="grid grid-cols-2 gap-1.5">
            {(["Comfortable", "Compact"] as const).map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => {
                  setDensity(item);
                  setDirty(true);
                }}
                className={cn(
                  "rounded-md border px-1.5 py-1 text-[8px] font-mono cursor-pointer transition-colors",
                  density === item ? "border-primary/50 bg-primary/5 text-foreground" : "text-muted-foreground"
                )}
              >
                {item}
              </button>
            ))}
          </div>
        </div>

        <div className="rounded-md border p-1.5" style={{ background: `hsl(${hue} 40% 97%)` }}>
          <div className="rounded border bg-white px-1.5 py-1 text-[8px]" style={{ color: `hsl(${hue} 45% 30%)` }}>
            <div className="flex items-center justify-between">
              <span className="font-semibold">Preview row</span>
              <span style={{ color: `hsl(${hue} 60% 45%)` }}>live tint</span>
            </div>
            <div className={cn("text-[7px] text-neutral-500", density === "Compact" ? "mt-0" : "mt-1")}>tokens follow the brand swatch</div>
          </div>
        </div>

        <div className="flex gap-1.5">
          <button
            type="button"
            onClick={() => setDirty(false)}
            className="flex-1 h-5 rounded-md text-[8px] font-mono cursor-pointer"
            style={{ background: `hsl(${hue} 60% 48%)`, color: "#fff" }}
          >
            Save
          </button>
          <button
            type="button"
            onClick={() => {
              setHue(250);
              setDensity("Comfortable");
              setDirty(false);
            }}
            className="flex-1 h-5 rounded-md border text-[8px] font-mono text-muted-foreground cursor-pointer hover:bg-muted"
          >
            Cancel
          </button>
        </div>
      </div>
    </Mini>
  );
}

const AGENTS = [
  { name: "Support router", role: "Triage incoming tickets", hue: HUE.blue },
  { name: "Lead scorer", role: "Ranks inbound leads", hue: HUE.violet },
  { name: "Brand monitor", role: "Watches mentions hourly", hue: HUE.emerald },
];

export function PaneloAiWorkforce() {
  const [agents, setAgents] = useState(AGENTS);
  const [active, setActive] = useState(0);

  return (
    <Mini title="AI Workforce" meta="Agent strip · click to inspect" bodyClass="p-3 space-y-2">
      <div className="flex items-center justify-center gap-1">
        <span className="h-1 w-1 rounded-full bg-muted-foreground/40" />
        <span className="h-1 w-1 rounded-full bg-muted-foreground/40" />
        <span className="h-1 w-1 rounded-full bg-muted-foreground/40" />
      </div>
      <div className="text-center space-y-0.5">
        <p className="text-[11px] font-bold tracking-tight">Hire an AI workforce</p>
        <p className="text-[8px] text-muted-foreground">Agents that read the page and act on your parts</p>
      </div>

      <div className="flex gap-1 overflow-x-auto scrollbar-none pb-0.5">
        {agents.map((agent, index) => (
          <button
            key={agent.name}
            type="button"
            onClick={() => setActive(index)}
            className={cn(
              "shrink-0 w-[76px] rounded-lg border p-1.5 text-left transition-colors cursor-pointer",
              active === index ? "border-primary/40 bg-primary/5" : "bg-background/60 hover:bg-muted/40"
            )}
          >
            <span
              className="mb-1 flex h-4 w-4 items-center justify-center rounded-md text-[8px] font-bold text-white"
              style={{ background: `hsl(${agent.hue} 62% 52%)` }}
            >
              {agent.name[0]}
            </span>
            <p className="text-[8px] font-semibold truncate">{agent.name}</p>
            <p className="text-[7px] text-muted-foreground leading-tight line-clamp-2">{agent.role}</p>
          </button>
        ))}
        <button
          type="button"
          onClick={() => setAgents((prev) => [...prev, { name: `Agent ${prev.length + 1}`, role: "Newly hired", hue: HUE.amber }])}
          className="shrink-0 w-[52px] rounded-lg border border-dashed text-[8px] font-mono text-muted-foreground hover:text-foreground inline-flex flex-col items-center justify-center gap-0.5 cursor-pointer"
        >
          <Plus className="h-2.5 w-2.5" />
          add
        </button>
      </div>

      <div className="rounded-md border bg-muted/20 px-1.5 py-1 text-[8px] font-mono flex items-center justify-between">
        <span className="text-muted-foreground">snapshot()</span>
        <span className="text-foreground truncate ml-2">{agents[active]?.name} · ready</span>
      </div>
    </Mini>
  );
}

const COMMANDS = [
  { id: "pause", label: "Pause workflows", hint: "3 active", hue: HUE.blue },
  { id: "filter", label: "Change filters", hint: "range 3M", hue: HUE.violet },
  { id: "delete", label: "Delete workflow", hint: "confirm required", hue: HUE.rose },
  { id: "invite", label: "Invite teammate", hint: "email", hue: HUE.emerald },
];

export function PaneloAiCommand() {
  const [query, setQuery] = useState("");
  const [index, setIndex] = useState(0);
  const [log, setLog] = useState("Idle — type to search agents & actions");
  const rows = COMMANDS.filter((command) => command.label.toLowerCase().includes(query.toLowerCase()));

  const run = (label: string, hint: string) => setLog(`${label} · ${hint}`);

  return (
    <Mini title="Agent command" meta="Command palette over the same parts">
      <input
        autoFocus={false}
        value={query}
        onChange={(event) => {
          setQuery(event.target.value);
          setIndex(0);
        }}
        onKeyDown={(event) => {
          if (event.key === "ArrowDown") {
            event.preventDefault();
            setIndex((value) => Math.min(rows.length - 1, value + 1));
          }
          if (event.key === "ArrowUp") {
            event.preventDefault();
            setIndex((value) => Math.max(0, value - 1));
          }
          if (event.key === "Enter" && rows[index]) {
            run(rows[index].label, rows[index].hint);
          }
        }}
        placeholder="Search agents and actions…"
        className="h-6 w-full rounded-md border bg-background px-2 text-[9px] font-mono outline-none focus:border-primary/50"
      />
      <div className="mt-1 space-y-0.5">
        {rows.map((command, rowIndex) => (
          <button
            key={command.id}
            type="button"
            onMouseEnter={() => setIndex(rowIndex)}
            onClick={() => run(command.label, command.hint)}
            className={cn(
              "flex w-full items-center gap-1.5 rounded px-1.5 py-1 text-[9px] text-left cursor-pointer transition-colors",
              index === rowIndex ? "bg-primary/10" : "hover:bg-muted/40"
            )}
          >
            <span className="h-1.5 w-1.5 rounded-full shrink-0" style={{ background: `hsl(${command.hue} 66% 54%)` }} />
            <span className="flex-1 truncate">{command.label}</span>
            <span className="text-[8px] font-mono text-muted-foreground shrink-0">{command.hint}</span>
          </button>
        ))}
        {rows.length === 0 && <p className="py-2 text-center text-[9px] text-muted-foreground">No action matches “{query}”</p>}
      </div>
      <p className="mt-1.5 rounded bg-muted/40 px-1.5 py-1 text-[8px] font-mono text-muted-foreground truncate">↑↓ move · ⏎ run → {log}</p>
    </Mini>
  );
}
