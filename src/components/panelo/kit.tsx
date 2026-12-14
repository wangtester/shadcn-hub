"use client";

import React, { useId, useMemo } from "react";
import { cn } from "@/lib/utils";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";

/* ------------------------------------------------------------------ */
/* Shared primitives for the Panelo UI previews                        */
/* ------------------------------------------------------------------ */

export function Mini({
  title,
  meta,
  right,
  children,
  className,
  bodyClass,
}: {
  title?: string;
  meta?: string;
  right?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
  bodyClass?: string;
}) {
  return (
    <div className={cn("rounded-xl border bg-card text-xs overflow-hidden", className)}>
      {(title || right) && (
        <div className="flex items-center justify-between gap-2 px-3 py-2 border-b bg-muted/20">
          <div className="min-w-0">
            {title && (
              <p className="font-semibold text-[11px] text-foreground truncate tracking-tight">{title}</p>
            )}
            {meta && <p className="text-[9px] text-muted-foreground font-mono truncate">{meta}</p>}
          </div>
          {right}
        </div>
      )}
      <div className={cn("p-3", bodyClass)}>{children}</div>
    </div>
  );
}

export function Seg<T extends string>({
  value,
  options,
  onChange,
  className,
}: {
  value: T;
  options: { id: T; label: string }[];
  onChange: (next: T) => void;
  className?: string;
}) {
  return (
    <div className={cn("inline-flex items-center gap-0.5 rounded-md bg-muted/60 p-0.5 border", className)}>
      {options.map((option) => (
        <button
          key={option.id}
          type="button"
          onClick={() => onChange(option.id)}
          aria-pressed={value === option.id}
          className={cn(
            "px-1.5 py-0.5 rounded text-[9px] font-mono transition-colors cursor-pointer",
            value === option.id
              ? "bg-background text-foreground shadow-2xs font-semibold"
              : "text-muted-foreground hover:text-foreground"
          )}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
}

export function Delta({ value, suffix = "" }: { value: number; suffix?: string }) {
  const up = value >= 0;
  return (
    <span
      className={cn(
        "inline-flex items-center gap-0.5 font-mono text-[10px] font-semibold",
        up ? "text-emerald-600 dark:text-emerald-400" : "text-rose-600 dark:text-rose-400"
      )}
    >
      {up ? <ArrowUpRight className="h-2.5 w-2.5" /> : <ArrowDownRight className="h-2.5 w-2.5" />}
      {up ? "+" : ""}
      {value.toFixed(1)}%{suffix}
    </span>
  );
}

export function Stat({
  label,
  value,
  delta,
  hint,
}: {
  label: string;
  value: string;
  delta?: number;
  hint?: string;
}) {
  return (
    <div className="rounded-lg border bg-background/60 px-2.5 py-2 space-y-0.5">
      <p className="text-[9px] text-muted-foreground truncate">{label}</p>
      <p className="font-mono text-sm font-bold text-foreground tabular-nums leading-none">{value}</p>
      <div className="flex items-center gap-1">
        {typeof delta === "number" && <Delta value={delta} />}
        {hint && <span className="text-[9px] text-muted-foreground/70 font-mono">{hint}</span>}
      </div>
    </div>
  );
}

export function Avatar({ name, hue = 220, size = 22 }: { name: string; hue?: number; size?: number }) {
  const initials = name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
  return (
    <span
      className="inline-flex items-center justify-center rounded-full font-bold shrink-0"
      style={{
        width: size,
        height: size,
        fontSize: size * 0.38,
        background: `hsl(${hue} 70% 92%)`,
        color: `hsl(${hue} 55% 32%)`,
      }}
    >
      {initials}
    </span>
  );
}

function buildLine(values: number[], width: number, height: number, pad = 2) {
  const max = Math.max(...values);
  const min = Math.min(...values);
  const span = max - min || 1;
  return values.map((value, index) => {
    const x = pad + (index * (width - pad * 2)) / Math.max(1, values.length - 1);
    const y = pad + (1 - (value - min) / span) * (height - pad * 2);
    return [x, y] as const;
  });
}

export function Spark({
  data,
  hue = 220,
  height = 52,
  showDot = false,
  activeIndex,
}: {
  data: number[];
  hue?: number;
  height?: number;
  showDot?: boolean;
  activeIndex?: number | null;
}) {
  const id = useId().replace(/[:]/g, "");
  const width = 240;
  const points = useMemo(() => buildLine(data, width, height, 4), [data, height]);
  const line = points.map(([x, y], index) => `${index === 0 ? "M" : "L"}${x.toFixed(1)},${y.toFixed(1)}`).join(" ");
  const area = `${line} L${width - 4},${height} L4,${height} Z`;
  const dot = activeIndex != null ? points[Math.min(activeIndex, points.length - 1)] : null;

  return (
    <svg viewBox={`0 0 ${width} ${height}`} preserveAspectRatio="none" className="w-full" style={{ height }} aria-hidden>
      <defs>
        <linearGradient id={`spark-${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={`hsl(${hue} 78% 58%)`} stopOpacity="0.28" />
          <stop offset="100%" stopColor={`hsl(${hue} 78% 58%)`} stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d={area} fill={`url(#spark-${id})`} />
      <path d={line} fill="none" stroke={`hsl(${hue} 72% 52%)`} strokeWidth="1.6" strokeLinejoin="round" />
      {showDot && dot && (
        <>
          <line x1={dot[0]} y1={0} x2={dot[0]} y2={height} stroke={`hsl(${hue} 60% 60%)`} strokeDasharray="2 2" strokeWidth="1" />
          <circle cx={dot[0]} cy={dot[1]} r="2.6" fill={`hsl(${hue} 72% 48%)`} stroke="#fff" strokeWidth="1" />
        </>
      )}
    </svg>
  );
}

export function MultiLine({
  series,
  hues,
  height = 64,
  activeIndex,
}: {
  series: number[][];
  hues: number[];
  height?: number;
  activeIndex?: number | null;
}) {
  const width = 240;
  return (
    <svg viewBox={`0 0 ${width} ${height}`} preserveAspectRatio="none" className="w-full" style={{ height }} aria-hidden>
      {series.map((values, index) => {
        const points = buildLine(values, width, height, 5);
        const line = points.map(([x, y], i) => `${i === 0 ? "M" : "L"}${x.toFixed(1)},${y.toFixed(1)}`).join(" ");
        const dot = activeIndex != null ? points[Math.min(activeIndex, points.length - 1)] : null;
        return (
          <g key={index}>
            <path d={line} fill="none" stroke={`hsl(${hues[index]} 70% 52%)`} strokeWidth="1.5" strokeLinecap="round" />
            {dot && <circle cx={dot[0]} cy={dot[1]} r="2.4" fill={`hsl(${hues[index]} 70% 48%)`} />}
          </g>
        );
      })}
      {activeIndex != null && (
        <line
          x1={5 + (activeIndex * (width - 10)) / Math.max(1, (series[0]?.length ?? 1) - 1)}
          y1={0}
          x2={5 + (activeIndex * (width - 10)) / Math.max(1, (series[0]?.length ?? 1) - 1)}
          y2={height}
          stroke="hsl(var(--border))"
          strokeDasharray="2 2"
        />
      )}
    </svg>
  );
}

export function StackBars({
  columns,
  hues,
  height = 64,
  activeIndex,
}: {
  columns: number[][];
  hues: number[];
  height?: number;
  activeIndex?: number | null;
}) {
  const max = Math.max(...columns.map((column) => column.reduce((sum, value) => sum + value, 0)));
  return (
    <div className="flex items-end gap-[3px] w-full" style={{ height }}>
      {columns.map((column, columnIndex) => {
        const total = column.reduce((sum, value) => sum + value, 0);
        return (
          <div key={columnIndex} className="flex-1 flex flex-col justify-end gap-px h-full">
            {column.map((value, sliceIndex) => (
              <div
                key={sliceIndex}
                className="w-full rounded-[1px] transition-opacity"
                style={{
                  height: `${(value / max) * 100}%`,
                  background: `hsl(${hues[sliceIndex] ?? 220} 68% 56%)`,
                  opacity: activeIndex == null || activeIndex === columnIndex ? 1 : 0.35,
                }}
                title={`${value}`}
              />
            ))}
            <span className="sr-only">{total}</span>
          </div>
        );
      })}
    </div>
  );
}

export function Donut({
  segments,
  size = 92,
  activeIndex,
  onPick,
}: {
  segments: { label: string; value: number; hue: number }[];
  size?: number;
  activeIndex?: number | null;
  onPick?: (index: number) => void;
}) {
  const total = segments.reduce((sum, segment) => sum + segment.value, 0) || 1;
  const radius = 34;
  const circumference = 2 * Math.PI * radius;
  const lengths = segments.map((segment) => (segment.value / total) * circumference);
  const offsets = lengths.map((_, index) => lengths.slice(0, index).reduce((sum, length) => sum + length, 0));
  return (
    <svg viewBox="0 0 96 96" style={{ width: size, height: size }} role="img" aria-label="share breakdown">
      <g transform="translate(48 48) rotate(-90)">
        {segments.map((segment, index) => {
          const length = lengths[index];
          const dash = `${Math.max(0, length - 3)} ${circumference - Math.max(0, length - 3)}`;
          return (
            <circle
              key={segment.label}
              r={radius}
              fill="none"
              stroke={`hsl(${segment.hue} 68% 56%)`}
              strokeWidth={activeIndex === index ? 15 : 11}
              strokeDasharray={dash}
              strokeDashoffset={-offsets[index]}
              strokeLinecap="round"
              className="transition-all cursor-pointer"
              onClick={() => onPick?.(index)}
            />
          );
        })}
      </g>
    </svg>
  );
}

export function HeatGrid({
  values,
  hue = 205,
  active,
  forecastFrom,
  onPick,
  rowLabels,
  colLabels,
}: {
  values: number[][];
  hue?: number;
  active?: { row: number; col: number } | null;
  forecastFrom?: number;
  onPick?: (row: number, col: number) => void;
  rowLabels?: string[];
  colLabels?: string[];
}) {
  const max = Math.max(...values.flat(), 1);
  return (
    <div className="space-y-0.5">
      <div className="flex gap-[2px]">
        {rowLabels && <div className="w-4 shrink-0" />}
        {colLabels?.map((label, index) => (
          <div key={`c-${index}`} className="flex-1 text-center text-[7px] font-mono text-muted-foreground/70">
            {label}
          </div>
        ))}
      </div>
      {values.map((row, rowIndex) => (
        <div key={`r-${rowIndex}`} className="flex gap-[2px] items-center">
          {rowLabels && (
            <span className="w-4 shrink-0 text-[7px] font-mono text-muted-foreground/70">{rowLabels[rowIndex]}</span>
          )}
          {row.map((value, colIndex) => {
            const forecast = forecastFrom != null && rowIndex * row.length + colIndex >= forecastFrom;
            const isActive = active?.row === rowIndex && active?.col === colIndex;
            const lightness = 95 - (value / max) * 45;
            return (
              <button
                key={`cell-${rowIndex}-${colIndex}`}
                type="button"
                onClick={() => onPick?.(rowIndex, colIndex)}
                title={`${colLabels?.[colIndex] ?? colIndex} · ${value}`}
                className={cn(
                  "flex-1 aspect-square rounded-[2px] transition-all cursor-pointer",
                  isActive && "ring-1 ring-foreground/60 scale-105"
                )}
                style={{
                  background: forecast ? "hsl(var(--muted))" : `hsl(${hue} 62% ${lightness}%)`,
                  opacity: forecast ? 0.55 : 1,
                }}
              />
            );
          })}
        </div>
      ))}
    </div>
  );
}

export function Ring({ value, size = 78, hue = 160 }: { value: number; size?: number; hue?: number }) {
  const circumference = 2 * Math.PI * 30;
  const filled = (Math.min(100, Math.max(0, value)) / 100) * circumference;
  return (
    <svg viewBox="0 0 72 72" style={{ width: size, height: size }} role="img" aria-label={`goal ${value}%`}>
      <circle cx="36" cy="36" r="30" fill="none" stroke="hsl(var(--muted))" strokeWidth="7" />
      <circle
        cx="36"
        cy="36"
        r="30"
        fill="none"
        stroke={`hsl(${hue} 64% 46%)`}
        strokeWidth="7"
        strokeLinecap="round"
        strokeDasharray={`${filled} ${circumference - filled}`}
        transform="rotate(-90 36 36)"
        className="transition-all duration-300"
      />
      <text x="36" y="40" textAnchor="middle" className="fill-foreground font-mono" style={{ fontSize: 17, fontWeight: 700 }}>
        {Math.round(value)}
      </text>
    </svg>
  );
}

export function Legend({
  items,
  onToggle,
  hidden = [],
}: {
  items: { label: string; hue: number; value?: string }[];
  onToggle?: (label: string) => void;
  hidden?: string[];
}) {
  return (
    <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
      {items.map((item) => {
        const off = hidden.includes(item.label);
        return (
          <button
            key={item.label}
            type="button"
            onClick={() => onToggle?.(item.label)}
            className={cn(
              "flex items-center gap-1 text-[9px] font-mono transition-opacity",
              off ? "opacity-35 line-through" : "opacity-100",
              onToggle && "cursor-pointer"
            )}
          >
            <span className="h-1.5 w-1.5 rounded-full" style={{ background: `hsl(${item.hue} 68% 55%)` }} />
            <span className="text-muted-foreground">{item.label}</span>
            {item.value && <span className="text-foreground font-semibold">{item.value}</span>}
          </button>
        );
      })}
    </div>
  );
}

export const HUE = {
  blue: 214,
  indigo: 245,
  violet: 270,
  emerald: 160,
  amber: 38,
  rose: 344,
  cyan: 190,
  slate: 220,
};
