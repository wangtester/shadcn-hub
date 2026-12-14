"use client";

import React, { useState } from "react";
import { cn } from "@/lib/utils";
import { Mini, Seg, Avatar, HUE } from "./kit";
import {
  ChevronDown,
  ChevronRight,
  Folder,
  Inbox,
  LayoutGrid,
  Pin,
  Plus,
  Search,
  Settings,
} from "lucide-react";

/* ------------------------------------------------------------------ */
/* Calendars                                                           */
/* ------------------------------------------------------------------ */

const CAREGIVERS = [
  { name: "Marisol Quintanar", hours: "7.6h", hue: HUE.rose },
  { name: "Ignotus Re", hours: "4.8h", hue: HUE.blue },
  { name: "Clarence U", hours: "5.1h", hue: HUE.emerald },
];

const VISITS: { caregiver: number; start: number; span: number; client: string; status: "Confirmed" | "In progress" | "At risk" }[] = [
  { caregiver: 0, start: 1, span: 2, client: "Thelma R.", status: "Confirmed" },
  { caregiver: 0, start: 4, span: 2, client: "Marguerite H.", status: "In progress" },
  { caregiver: 1, start: 0, span: 1, client: "Clarence U.", status: "Confirmed" },
  { caregiver: 1, start: 3, span: 2, client: "Noemi S.", status: "Confirmed" },
  { caregiver: 2, start: 2, span: 1, client: "Hiroko K.", status: "At risk" },
];

export function PaneloHomeCareSchedule() {
  const [view, setView] = useState<"Day" | "Week">("Day");
  const [area, setArea] = useState<"All" | "Wauwatosa">("All");
  const [visits, setVisits] = useState(VISITS);
  const [picked, setPicked] = useState(1);
  const nowHour = 2 + 0.4;

  const addVisit = () => {
    const next = visits.length + (area === "Wauwatosa" ? 1 : 1);
    setVisits((prev) => [
      ...prev,
      { caregiver: next % 3, start: next % 5, span: 1, client: "New visit", status: "Confirmed" },
    ]);
  };

  return (
    <Mini
      title="Schedule"
      meta="Mon, Oct 5 · 48 visits · 13 caregivers"
      right={
        <div className="flex items-center gap-1">
          <Seg value={view} onChange={setView} options={[{ id: "Day", label: "Day" }, { id: "Week", label: "Week" }]} />
          <button
            type="button"
            onClick={addVisit}
            className="rounded-md border px-1 py-0.5 text-[8px] font-mono hover:bg-muted cursor-pointer inline-flex items-center gap-0.5"
          >
            <Plus className="h-2 w-2" /> visit
          </button>
        </div>
      }
    >
      <div className="flex items-center justify-between text-[8px] font-mono text-muted-foreground mb-1">
        <span className="flex items-center gap-1">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" /> {visits.length} covered
        </span>
        <button
          type="button"
          onClick={() => setArea(area === "All" ? "Wauwatosa" : "All")}
          className="rounded-full border px-1.5 py-0.5 cursor-pointer hover:bg-muted"
        >
          {area === "All" ? "All service areas" : "Wauwatosa"}
        </button>
      </div>

      <div className="relative rounded-lg border bg-muted/10 p-1">
        <div className="grid grid-cols-[54px_1fr] gap-1">
          <div className="space-y-1">
            {CAREGIVERS.map((caregiver) => (
              <div key={caregiver.name} className="flex items-center gap-1 h-6">
                <Avatar name={caregiver.name} hue={caregiver.hue} size={14} />
                <span className="text-[7px] leading-tight truncate text-muted-foreground">
                  {caregiver.name.split(" ")[0]}
                  <br />
                  {caregiver.hours}
                </span>
              </div>
            ))}
          </div>

          <div className="relative space-y-1">
            {CAREGIVERS.map((caregiver, row) => (
              <div key={caregiver.name} className="relative h-6 rounded bg-background/70 border border-dashed border-border/60">
                <div className="absolute inset-0 flex">
                  {Array.from({ length: 6 }).map((_, cell) => (
                    <span key={cell} className="flex-1 border-r border-border/30 last:border-0" />
                  ))}
                </div>
                {visits
                  .filter((visit) => view === "Day" && visit.caregiver === row)
                  .map((visit, index) => (
                    <button
                      key={`${row}-${index}`}
                      type="button"
                      onClick={() => setPicked(visit.start)}
                      className={cn(
                        "absolute top-0 h-6 rounded px-1 text-[7px] font-medium text-white truncate cursor-pointer transition-all",
                        picked === visit.start && "ring-2 ring-foreground/30"
                      )}
                      style={{
                        left: `${(visit.start / 6) * 100}%`,
                        width: `${(visit.span / 6) * 100}%`,
                        background:
                          visit.status === "At risk"
                            ? "hsl(4 72% 56%)"
                            : visit.status === "In progress"
                            ? "hsl(38 84% 52%)"
                            : "hsl(214 62% 52%)",
                      }}
                      title={`${visit.client} · ${visit.status}`}
                    >
                      {visit.client}
                    </button>
                  ))}
              </div>
            ))}
            <div
              className="pointer-events-none absolute top-0 bottom-0 w-px bg-rose-500/70"
              style={{ left: `${(nowHour / 6) * 100}%` }}
            >
              <span className="absolute -top-1 -left-1 h-1.5 w-1.5 rounded-full bg-rose-500" />
            </div>
          </div>
        </div>
      </div>

      <div className="mt-1.5 flex items-center justify-between text-[8px] font-mono text-muted-foreground">
        <span>Nothing needs cover · next gap 8:52 AM</span>
        <span className="text-foreground">{view === "Week" ? "week grid" : "now 13:38"}</span>
      </div>
    </Mini>
  );
}

const WEEK_DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri"];

export function PaneloPlannerCalendar() {
  const [month, setMonth] = useState("December 2026");
  const [events, setEvents] = useState<{ day: number; hour: number; title: string }[]>([
    { day: 0, hour: 2, title: "Standup" },
    { day: 2, hour: 4, title: "Design review" },
    { day: 4, hour: 1, title: "1:1 Nizam" },
  ]);
  const [folding, setFolding] = useState(false);

  const addEvent = (day: number, hour: number) => {
    setEvents((prev) => [...prev, { day, hour, title: "New event" }]);
  };

  return (
    <Mini
      title="Planner"
      meta={`${month} · click a slot to add`}
      right={
        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => setMonth(month === "December 2026" ? "January 2027" : "December 2026")}
            className="rounded border px-1 py-0.5 text-[8px] font-mono hover:bg-muted cursor-pointer"
          >
            month
          </button>
          <button
            type="button"
            onClick={() => setFolding((value) => !value)}
            className="rounded border px-1 py-0.5 text-[8px] font-mono hover:bg-muted cursor-pointer"
          >
            {folding ? "show todo" : "fold"}
          </button>
        </div>
      }
    >
      <div className="flex gap-1.5">
        {!folding && (
          <div className="w-[46px] shrink-0 space-y-1">
            <p className="text-[7px] font-mono text-muted-foreground">TO-DO</p>
            {["Send recap", "Book venue"].map((todo) => (
              <div key={todo} className="rounded border bg-background/60 px-1 py-0.5 text-[7px] leading-tight">
                {todo}
              </div>
            ))}
          </div>
        )}

        <div className="flex-1">
          <div className="grid grid-cols-[16px_repeat(5,1fr)] gap-[2px] text-[7px] font-mono text-muted-foreground mb-0.5">
            <span />
            {WEEK_DAYS.map((day) => (
              <span key={day} className="text-center">
                {day}
              </span>
            ))}
          </div>
          <div className="grid grid-cols-[16px_repeat(5,1fr)] gap-[2px]">
            <div className="flex flex-col justify-between text-[6px] font-mono text-muted-foreground/70">
              {["9a", "11a", "1p", "3p", "5p"].map((hour) => (
                <span key={hour}>{hour}</span>
              ))}
            </div>
            {WEEK_DAYS.map((day, dayIndex) => (
              <div key={day} className="space-y-[2px]">
                {[0, 1, 2, 3, 4].map((hour) => {
                  const cellEvents = events.filter((event) => event.day === dayIndex && event.hour === hour);
                  return (
                    <button
                      key={hour}
                      type="button"
                      onClick={() => addEvent(dayIndex, hour)}
                      className={cn(
                        "h-[13px] w-full rounded-[2px] border border-border/50 text-[6px] leading-none truncate px-0.5 text-left transition-colors cursor-pointer",
                        cellEvents.length ? "bg-primary/15 border-primary/30 text-primary font-semibold" : "bg-background/60 hover:bg-muted/50"
                      )}
                    >
                      {cellEvents[0]?.title ?? ""}
                    </button>
                  );
                })}
              </div>
            ))}
          </div>
          <p className="mt-1 text-[7px] font-mono text-muted-foreground">
            <span className="text-rose-500">▍</span> now line · {events.length} events
          </p>
        </div>
      </div>
    </Mini>
  );
}

const STAFF = ["Studio A", "Studio B", "Clinic"];
const SLOTS = [1, 2, 3, 4];

export function PaneloAppointmentCalendar() {
  const [bookings, setBookings] = useState<{ staff: number; slot: number; client: string; status: "Booked" | "Waitlist" }[]>([
    { staff: 0, slot: 0, client: "Ava M.", status: "Booked" },
    { staff: 1, slot: 1, client: "Leo P.", status: "Booked" },
    { staff: 2, slot: 2, client: "Nora S.", status: "Waitlist" },
  ]);
  const [status, setStatus] = useState<"All" | "Booked" | "Waitlist">("All");
  const [undo, setUndo] = useState<string | null>(null);

  const isTaken = (staff: number, slot: number) =>
    bookings.some((booking) => booking.staff === staff && booking.slot === slot);

  const book = (staff: number, slot: number) => {
    if (isTaken(staff, slot)) return;
    const client = `Visit ${bookings.length + 1}`;
    setBookings((prev) => [...prev, { staff, slot, client, status: "Booked" }]);
    setUndo(client);
  };

  const fillWaitlist = () => {
    const waiting = bookings.find((booking) => booking.status === "Waitlist");
    if (!waiting) return;
    setBookings((prev) =>
      prev.map((booking) => (booking === waiting ? { ...booking, status: "Booked", client: `${booking.client} ✓` } : booking))
    );
    setUndo("waitlist auto-filled");
  };

  const visible = bookings.filter((booking) => status === "All" || booking.status === status);

  return (
    <Mini
      title="Appointment Calendar"
      meta="Day view · 3 staff · click a slot"
      right={
        <Seg
          value={status}
          onChange={setStatus}
          options={[{ id: "All", label: "All" }, { id: "Booked", label: "Booked" }, { id: "Waitlist", label: "Wait" }]}
        />
      }
    >
      <div className="grid grid-cols-[38px_repeat(3,1fr)] gap-[2px] text-[7px] font-mono">
        <span />
        {STAFF.map((staff) => (
          <span key={staff} className="text-center text-muted-foreground truncate">
            {staff}
          </span>
        ))}
        {SLOTS.map((slot) => (
          <React.Fragment key={slot}>
            <span className="text-muted-foreground/70 flex items-center">{9 + slot}:00</span>
            {STAFF.map((staff, staffIndex) => {
              const booking = visible.find((item) => item.staff === staffIndex && item.slot === slot);
              return (
                <button
                  key={`${staff}-${slot}`}
                  type="button"
                  onClick={() => book(staffIndex, slot)}
                  className={cn(
                    "h-[18px] rounded-[3px] border text-[7px] truncate px-0.5 transition-colors cursor-pointer",
                    booking
                      ? booking.status === "Waitlist"
                        ? "bg-amber-500/15 border-amber-500/30 text-amber-700 dark:text-amber-400"
                        : "bg-blue-500/15 border-blue-500/30 text-blue-700 dark:text-blue-300"
                      : "bg-background/60 hover:bg-muted/50 text-muted-foreground"
                  )}
                >
                  {booking?.client ?? "+"}
                </button>
              );
            })}
          </React.Fragment>
        ))}
      </div>

      <div className="mt-1.5 flex items-center justify-between text-[8px] font-mono">
        <span className="text-muted-foreground">{bookings.filter((booking) => booking.status === "Waitlist").length} on waitlist</span>
        <button
          type="button"
          onClick={fillWaitlist}
          className="rounded border px-1 py-0.5 hover:bg-muted cursor-pointer text-muted-foreground hover:text-foreground"
        >
          auto-fill ↩
        </button>
      </div>
      {undo && <p className="mt-0.5 text-[7px] font-mono text-emerald-600 dark:text-emerald-400">toast: {undo} · undo</p>}
    </Mini>
  );
}

/* ------------------------------------------------------------------ */
/* Sidebars                                                            */
/* ------------------------------------------------------------------ */

const RAIL = [
  { icon: LayoutGrid, label: "Home" },
  { icon: Folder, label: "Collections" },
  { icon: Inbox, label: "Inbox" },
  { icon: Settings, label: "Settings" },
];
const COLLECTIONS = ["Emoji starters", "Gradients", "Product shots", "Moodboard"];

export function PaneloResourceSidebar() {
  const [active, setActive] = useState(1);
  const [openCollection, setOpenCollection] = useState<string | null>("Gradients");
  const [pinned, setPinned] = useState("Gradients");
  const [more, setMore] = useState(false);

  return (
    <Mini title="Resource Sidebar" meta="Icon rail + resource panel" bodyClass="p-0">
      <div className="flex h-[168px]">
        <div className="w-9 border-r bg-muted/20 py-1.5 flex flex-col items-center gap-1.5">
          {RAIL.map((item, index) => {
            const Icon = item.icon;
            return (
              <button
                key={item.label}
                type="button"
                aria-label={item.label}
                onClick={() => setActive(index)}
                className={cn(
                  "h-5 w-5 rounded-md flex items-center justify-center transition-colors cursor-pointer",
                  active === index ? "bg-primary/15 text-primary" : "text-muted-foreground hover:text-foreground hover:bg-muted"
                )}
              >
                <Icon className="h-3 w-3" />
              </button>
            );
          })}
          <div className="relative mt-auto">
            <button
              type="button"
              onClick={() => setMore((value) => !value)}
              aria-label="more"
              className="h-5 w-5 rounded-md flex items-center justify-center text-muted-foreground hover:bg-muted cursor-pointer"
            >
              <span className="text-[10px] leading-none">⋯</span>
            </button>
            {more && (
              <div className="absolute bottom-6 left-0 z-10 w-[64px] rounded-md border bg-popover shadow-lg p-0.5 text-[8px]">
                {["Duplicate", "Rename", "Archive"].map((item) => (
                  <button
                    key={item}
                    type="button"
                    onClick={() => setMore(false)}
                    className="w-full rounded px-1 py-0.5 text-left hover:bg-muted cursor-pointer"
                  >
                    {item}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        <div className="flex-1 p-1.5 space-y-1 overflow-hidden">
          <div className="flex items-center justify-between">
            <span className="text-[8px] font-mono text-muted-foreground">COLLECTIONS</span>
            <button
              type="button"
              onClick={() => setPinned("Imported")}
              className="text-[8px] font-mono text-primary inline-flex items-center gap-0.5 cursor-pointer"
            >
              <Pin className="h-2 w-2" /> {pinned}
            </button>
          </div>
          {COLLECTIONS.map((collection) => (
            <div key={collection} className="rounded border bg-background/60">
              <button
                type="button"
                onClick={() => setOpenCollection(openCollection === collection ? null : collection)}
                className="flex w-full items-center gap-1 px-1 py-0.5 text-[8px] cursor-pointer"
              >
                {openCollection === collection ? <ChevronDown className="h-2 w-2" /> : <ChevronRight className="h-2 w-2" />}
                <span className="truncate">{collection}</span>
              </button>
              {openCollection === collection && (
                <div className="px-2 pb-1 space-y-0.5">
                  {["item-01", "item-02"].map((item) => (
                    <p key={item} className="text-[7px] font-mono text-muted-foreground truncate">
                      {item}
                    </p>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </Mini>
  );
}

const SPACES = ["Design system", "Marketing site", "Care ops"];

export function PaneloWorkspaceSidebar() {
  const [workspace, setWorkspace] = useState("Northwind");
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState<string[]>(["Design system"]);
  const [extra, setExtra] = useState<string[]>([]);

  const spaces = [...SPACES, ...extra].filter((space) => space.toLowerCase().includes(query.toLowerCase()));

  return (
    <Mini
      title="Workspace Sidebar"
      meta="Press / to filter · inline create"
      right={<span className="text-[8px] font-mono text-muted-foreground">⌘1</span>}
      bodyClass="p-0"
    >
      <div className="p-1.5 space-y-1">
        <button
          type="button"
          onClick={() => setWorkspace(workspace === "Northwind" ? "Panelo" : "Northwind")}
          className="flex w-full items-center gap-1 rounded border bg-background/70 px-1 py-0.5 text-[8px] cursor-pointer hover:bg-muted/50"
        >
          <span className="h-3 w-3 rounded bg-primary/20 text-primary flex items-center justify-center text-[6px] font-bold">
            {workspace[0]}
          </span>
          <span className="flex-1 text-left font-semibold truncate">{workspace}</span>
          <ChevronDown className="h-2 w-2 text-muted-foreground" />
        </button>

        <div className="relative">
          <Search className="h-2 w-2 absolute left-1 top-1/2 -translate-y-1/2 text-muted-foreground" />
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search spaces  /"
            className="h-5 w-full rounded border bg-background pl-3.5 pr-1 text-[8px] font-mono outline-none focus:border-primary/50"
          />
        </div>

        <div className="space-y-0.5">
          {spaces.map((space) => {
            const expanded = open.includes(space);
            return (
              <div key={space}>
                <button
                  type="button"
                  onClick={() => setOpen((prev) => (prev.includes(space) ? prev.filter((item) => item !== space) : [...prev, space]))}
                  className="flex w-full items-center gap-1 rounded px-0.5 py-0.5 text-[8px] hover:bg-muted/50 cursor-pointer"
                >
                  {expanded ? <ChevronDown className="h-2 w-2" /> : <ChevronRight className="h-2 w-2" />}
                  <Folder className="h-2.5 w-2.5 text-muted-foreground" />
                  <span className="truncate">{space}</span>
                </button>
                {expanded && (
                  <div className="ml-3 space-y-0.5">
                    {["Overview", "Components"].map((page) => (
                      <p key={page} className="text-[7px] font-mono text-muted-foreground truncate">
                        · {page}
                      </p>
                    ))}
                    <button
                      type="button"
                      onClick={() => {
                        setExtra((prev) => [...prev, `New space ${prev.length + 1}`]);
                        setOpen((prev) => [...prev, `New space ${extra.length + 1}`]);
                      }}
                      className="text-[7px] font-mono text-primary inline-flex items-center gap-0.5 cursor-pointer"
                    >
                      <Plus className="h-2 w-2" /> create
                    </button>
                  </div>
                )}
              </div>
            );
          })}
          {spaces.length === 0 && <p className="py-1 text-center text-[7px] text-muted-foreground">no space matches</p>}
        </div>

        <div className="rounded border bg-gradient-to-r from-primary/10 to-transparent px-1 py-0.5 text-[7px]">
          Trial ends in 6 days · upgrade
        </div>
      </div>
    </Mini>
  );
}

/* ------------------------------------------------------------------ */
/* Logins                                                              */
/* ------------------------------------------------------------------ */

export function PaneloSplitLogin() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const valid = /.+@.+\..+/.test(email) && password.length >= 6;

  return (
    <Mini title="Split Login" meta="Email · password · social" bodyClass="p-0">
      <div className="grid grid-cols-2 h-[168px]">
        <div className="p-2.5 flex flex-col justify-center gap-1.5">
          <p className="text-[9px] font-bold">Sign in to Panelo</p>
          <input
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder="you@company.com"
            className={cn(
              "h-5 rounded border bg-background px-1 text-[8px] font-mono outline-none",
              email && !/.+@.+\..+/.test(email) ? "border-rose-400" : "focus:border-primary/60"
            )}
          />
          <input
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            type="password"
            placeholder="••••••"
            className="h-5 rounded border bg-background px-1 text-[8px] font-mono outline-none focus:border-primary/60"
          />
          <button
            type="button"
            disabled={!valid}
            onClick={() => setSubmitted(true)}
            className={cn(
              "h-5 rounded text-[8px] font-semibold transition-colors",
              valid ? "bg-primary text-primary-foreground cursor-pointer" : "bg-muted text-muted-foreground cursor-not-allowed"
            )}
          >
            {submitted ? "Signed in ✓" : "Continue"}
          </button>
          <p className="text-center text-[7px] text-muted-foreground">or</p>
          <div className="flex gap-1">
            {["GitHub", "Google"].map((provider) => (
              <button
                key={provider}
                type="button"
                onClick={() => setSubmitted(true)}
                className="flex-1 h-4 rounded border text-[7px] font-mono hover:bg-muted cursor-pointer"
              >
                {provider}
              </button>
            ))}
          </div>
        </div>

        <div className="relative overflow-hidden bg-[#0d0f16] flex items-center justify-center">
          <div className="absolute h-16 w-16 rounded-full border border-white/15 animate-[spin_14s_linear_infinite]">
            {["P", "B", "S", "R"].map((letter, index) => (
              <span
                key={letter}
                className="absolute h-3.5 w-3.5 -translate-x-1/2 -translate-y-1/2 rounded-md bg-white/10 text-white text-[6px] font-bold flex items-center justify-center"
                style={{
                  left: `${50 + 50 * Math.cos((index * Math.PI) / 2)}%`,
                  top: `${50 + 50 * Math.sin((index * Math.PI) / 2)}%`,
                }}
              >
                {letter}
              </span>
            ))}
          </div>
          <span className="absolute h-5 w-5 rounded-full bg-white text-[8px] font-bold text-[#0d0f16] flex items-center justify-center">
            P
          </span>
          <p className="absolute bottom-2 text-[7px] font-mono text-white/50">apps orbit your login</p>
        </div>
      </div>
    </Mini>
  );
}

export function PaneloSignUpFlow() {
  const [step, setStep] = useState(1);
  const [email, setEmail] = useState("");
  const [workspace, setWorkspace] = useState("");
  const [name, setName] = useState("");
  const canNext = step === 1 ? /.+@.+\..+/.test(email) : step === 2 ? workspace.trim().length > 1 : name.trim().length > 1;
  const slug = workspace.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

  return (
    <Mini title="Sign Up Flow" meta={`Step ${step} of 3`} bodyClass="p-0">
      <div className="grid grid-cols-2 h-[164px]">
        <div className="p-2.5 flex flex-col gap-1.5">
          <div className="flex gap-0.5">
            {[1, 2, 3].map((item) => (
              <span
                key={item}
                className={cn("h-0.5 flex-1 rounded-full transition-colors", item <= step ? "bg-primary" : "bg-muted")}
              />
            ))}
          </div>
          {step === 1 && (
            <>
              <p className="text-[8px] font-semibold">Create account</p>
              <input
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder="work email"
                className="h-5 rounded border bg-background px-1 text-[8px] font-mono outline-none focus:border-primary/60"
              />
              <p className="text-[7px] text-muted-foreground">{/.+@.+\..+/.test(email) ? "✓ valid email" : "use a company email"}</p>
            </>
          )}
          {step === 2 && (
            <>
              <p className="text-[8px] font-semibold">Name your workspace</p>
              <input
                value={workspace}
                onChange={(event) => setWorkspace(event.target.value)}
                placeholder="Northwind"
                className="h-5 rounded border bg-background px-1 text-[8px] font-mono outline-none focus:border-primary/60"
              />
              <p className="text-[7px] font-mono text-muted-foreground truncate">{slug ? `${slug}.paneloui.com` : "your URL appears here"}</p>
            </>
          )}
          {step === 3 && (
            <>
              <p className="text-[8px] font-semibold">Your profile</p>
              <input
                value={name}
                onChange={(event) => setName(event.target.value)}
                placeholder="Full name"
                className="h-5 rounded border bg-background px-1 text-[8px] font-mono outline-none focus:border-primary/60"
              />
              <p className="text-[7px] text-muted-foreground truncate">{email || "no email yet"} · {slug || "no workspace"}</p>
            </>
          )}
          <div className="mt-auto flex gap-1">
            {step > 1 && (
              <button
                type="button"
                onClick={() => setStep(step - 1)}
                className="h-5 flex-1 rounded border text-[8px] font-mono text-muted-foreground hover:bg-muted cursor-pointer"
              >
                Back
              </button>
            )}
            <button
              type="button"
              disabled={!canNext}
              onClick={() => setStep(step === 3 ? 3 : step + 1)}
              className={cn(
                "h-5 flex-1 rounded text-[8px] font-semibold transition-colors",
                canNext ? "bg-primary text-primary-foreground cursor-pointer" : "bg-muted text-muted-foreground cursor-not-allowed"
              )}
            >
              {step === 3 ? "Finish ✓" : "Next"}
            </button>
          </div>
        </div>

        <div className="relative bg-gradient-to-br from-violet-500 via-violet-600 to-indigo-700 p-2 flex flex-col justify-end">
          <div className="absolute inset-0 opacity-25" style={{ backgroundImage: "radial-gradient(circle at 30% 20%, #fff 0, transparent 45%)" }} />
          <p className="relative text-[8px] font-bold text-white leading-tight">Start in three steps</p>
          <p className="relative text-[7px] text-white/70">Account → workspace → profile</p>
        </div>
      </div>
    </Mini>
  );
}

export function PaneloPaintedLogin() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [painted, setPainted] = useState(false);
  const valid = /.+@.+\..+/.test(email) && password.length > 0;

  return (
    <Mini title="Painted Login" meta="Editorial card over a generated painting" bodyClass="p-0">
      <div className="relative h-[166px] overflow-hidden">
        <div className="absolute inset-0 bg-[#f4efe4] dark:bg-[#1b1813]" />
        <div
          className={cn("absolute inset-0 transition-opacity duration-700", painted ? "opacity-100" : "opacity-60")}
          style={{
            backgroundImage:
              "radial-gradient(circle at 18% 24%, rgba(180,90,60,0.55) 1.5px, transparent 2px), radial-gradient(circle at 68% 42%, rgba(60,90,150,0.5) 1.5px, transparent 2px), radial-gradient(circle at 38% 74%, rgba(70,120,90,0.45) 1.5px, transparent 2px), radial-gradient(circle at 84% 78%, rgba(190,150,60,0.5) 1.5px, transparent 2px)",
            backgroundSize: painted ? "18px 18px" : "34px 34px",
          }}
        />
        <div className="relative h-full p-2 flex items-center justify-center">
          <div
            className="w-[128px] rounded-sm bg-[#fffdf7] dark:bg-[#2a251c] p-2 shadow-lg space-y-1"
            style={{ fontFamily: "Georgia, serif" }}
          >
            <p className="text-[10px] font-bold text-[#2b2318] dark:text-[#f2ead9] leading-tight">Welcome back</p>
            <p className="text-[7px] text-[#7a6a55] dark:text-[#b3a68f]">A quiet sign in.</p>
            <input
              value={email}
              onChange={(event) => {
                setEmail(event.target.value);
                setPainted(true);
              }}
              placeholder="email"
              className="h-4 w-full rounded-sm border border-[#d9cfbc] dark:border-[#4a4234] bg-transparent px-1 text-[7px] outline-none"
            />
            <input
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              type="password"
              placeholder="password"
              className="h-4 w-full rounded-sm border border-[#d9cfbc] dark:border-[#4a4234] bg-transparent px-1 text-[7px] outline-none"
            />
            <button
              type="button"
              disabled={!valid}
              onClick={() => setPainted(true)}
              className={cn(
                "h-4 w-full rounded-sm text-[7px] transition-all",
                valid ? "bg-[#2b2318] text-[#fffdf7] opacity-100 cursor-pointer" : "bg-transparent text-transparent border border-dashed border-[#d9cfbc]"
              )}
            >
              {valid ? "Enter →" : "fill both fields"}
            </button>
          </div>
        </div>
        <p className="absolute bottom-0.5 right-1 text-[6px] font-mono text-[#7a6a55]/70">
          {painted ? "painting · 3,204 dots" : "painting · idle"}
        </p>
      </div>
    </Mini>
  );
}
