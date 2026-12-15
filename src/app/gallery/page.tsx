"use client";

import React, { useState, useMemo, useEffect, useRef } from "react";
import { REGISTRY_DATA, SITES_METADATA } from "@/data/components-registry";
import { hasRealLivePreview, REAL_LIVE_PREVIEW_KEYS } from "@/data/live-preview-keys";
import { RegistryLivePreview } from "@/components/registry-live-preview";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Search,
  ExternalLink,
  RotateCcw,
  ArrowUpRight,
  Star,
  Copy,
  Check,
  Sparkles,
  Download,
  Share2,
  Layers,
  RotateCw,
  Palette,
} from "lucide-react";
import { useI18n } from "@/context/i18n-context";
import { useQueryString, setQuery } from "@/lib/query-state";
import { useFavorites } from "@/lib/favorites";
import {
  AI_DESIGN_STYLES,
  buildItemAiPrompt,
  buildUiSpecMarkdown,
  cleanCnSubtitle,
  copyToClipboard,
  downloadMarkdownFile,
  getAiRelevanceScore,
  isAiAgentItem,
  isWidePreviewItem,
  STARTER_RECIPES,
  type DesignStyleId,
} from "@/lib/ai-prompt";

const PAGE_SIZE = 72;

const LIVE_ACCENTS = [
  { id: "cobalt", label: "Cobalt", color: "#2563EB" },
  { id: "vermilion", label: "Vermilion", color: "#E54D2E" },
  { id: "emerald", label: "Emerald", color: "#10B981" },
  { id: "indigo", label: "Indigo", color: "#4F46E5" },
  { id: "amber", label: "Amber", color: "#D97706" },
  { id: "ink", label: "Mono", color: "#18181B" },
] as const;

const LIVE_RADII = [
  { id: "0", label: "0px", value: "0rem" },
  { id: "6", label: "6px", value: "0.375rem" },
  { id: "10", label: "10px", value: "0.625rem" },
  { id: "16", label: "16px", value: "1rem" },
] as const;

type StageMode = "dots" | "clean" | "dark";

export default function GalleryPage() {
  const { isEn, t } = useI18n();
  const queryString = useQueryString();
  const params = useMemo(() => new URLSearchParams(queryString), [queryString]);
  const favorites = useFavorites();

  const search = params.get("q") ?? "";
  const selectedSite = params.get("site") ?? "all";
  const selectedCategory = params.get("cat") ?? "all";
  const favoritesOnly = params.get("fav") === "1";
  const aiSceneOnly = params.get("scene") === "ai";
  const liveOnly = params.get("live") === "1";
  const stackParam = params.get("stack") ?? "";
  const stackIds = useMemo(
    () =>
      stackParam
        .split(",")
        .map((id) => id.trim())
        .filter(Boolean),
    [stackParam]
  );
  const stackSet = useMemo(() => new Set(stackIds), [stackIds]);
  const isStackView = stackIds.length > 0;
  const selectedStyle = (params.get("style") as DesignStyleId) || "none";

  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [listCopied, setListCopied] = useState(false);
  const [shareCopied, setShareCopied] = useState(false);
  const [accentId, setAccentId] = useState<string>("cobalt");
  const [radiusId, setRadiusId] = useState<string>("10");
  const [stageMode, setStageMode] = useState<StageMode>("dots");
  const [layoutMode, setLayoutMode] = useState<"auto" | "single" | "grid">("auto");
  const [replayCounts, setReplayCounts] = useState<Record<string, number>>({});

  const activeAccent = LIVE_ACCENTS.find((a) => a.id === accentId) ?? LIVE_ACCENTS[0];
  const activeRadius = LIVE_RADII.find((r) => r.id === radiusId) ?? LIVE_RADII[2];

  const replayCard = (id: string) => {
    setReplayCounts((prev) => ({ ...prev, [id]: (prev[id] ?? 0) + 1 }));
  };

  const aiCount = useMemo(
    () => REGISTRY_DATA.filter((item) => isAiAgentItem(item)).length,
    []
  );

  const filteredItems = useMemo(() => {
    const matched = REGISTRY_DATA.filter((item) => {
      if (isStackView && !stackSet.has(item.id)) return false;
      if (liveOnly && !hasRealLivePreview(item.componentKey)) return false;
      if (favoritesOnly && !favorites.set.has(item.id)) return false;
      if (aiSceneOnly && !isAiAgentItem(item)) return false;
      if (selectedSite !== "all" && item.siteId !== selectedSite) return false;
      if (selectedCategory !== "all" && item.category !== selectedCategory) return false;
      if (search.trim()) {
        const q = search.toLowerCase();
        const haystack = `${item.name} ${item.nameCn} ${item.description} ${item.siteName} ${item.tags.join(" ")}`;
        if (!haystack.toLowerCase().includes(q)) return false;
      }
      return true;
    });
    if (isStackView) {
      const order = new Map(stackIds.map((id, i) => [id, i]));
      return [...matched].sort((a, b) => (order.get(a.id) ?? 999) - (order.get(b.id) ?? 999));
    }
    if (aiSceneOnly) {
      return [...matched].sort((a, b) => {
        const liveDiff = (hasRealLivePreview(b.componentKey) ? 1 : 0) - (hasRealLivePreview(a.componentKey) ? 1 : 0);
        if (liveDiff !== 0) return liveDiff;
        return getAiRelevanceScore(b) - getAiRelevanceScore(a);
      });
    }
    return [...matched].sort(
      (a, b) => (hasRealLivePreview(b.componentKey) ? 1 : 0) - (hasRealLivePreview(a.componentKey) ? 1 : 0)
    );
  }, [search, selectedSite, selectedCategory, favoritesOnly, aiSceneOnly, liveOnly, isStackView, stackSet, stackIds, favorites.set]);

  const filterKey = `${search}|${selectedSite}|${selectedCategory}|${favoritesOnly}|${aiSceneOnly}|${liveOnly}|${stackParam}`;
  const [visible, setVisible] = useState({ key: filterKey, count: PAGE_SIZE });
  const visibleCount = visible.key === filterKey ? visible.count : PAGE_SIZE;
  const visibleItems = filteredItems.slice(0, visibleCount);
  const hasMore = visibleItems.length < filteredItems.length;

  const loadMore = () =>
    setVisible({ key: filterKey, count: Math.min(visibleCount + PAGE_SIZE, filteredItems.length) });

  const sentinelRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!hasMore) return;
    const el = sentinelRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setVisible((prev) => {
            const base = prev.key === filterKey ? prev.count : PAGE_SIZE;
            return { key: filterKey, count: base + PAGE_SIZE };
          });
        }
      },
      { rootMargin: "800px 0px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [hasMore, filterKey, visibleItems.length]);

  const resetFilters = () => {
    setQuery({ q: null, site: null, cat: null, fav: null, scene: null, stack: null, live: null });
  };

  const categoryStats = useMemo(
    () => ({
      all: REGISTRY_DATA.length,
      component: REGISTRY_DATA.filter((i) => i.category === "component").length,
      block: REGISTRY_DATA.filter((i) => i.category === "block").length,
      template: REGISTRY_DATA.filter((i) => i.category === "template").length,
    }),
    []
  );

  const categoryTabs = [
    { id: "all", label: isEn ? "All" : "全部", count: categoryStats.all },
    { id: "component", label: isEn ? "Components" : "原子组件", count: categoryStats.component },
    { id: "block", label: isEn ? "Blocks" : "复合区块", count: categoryStats.block },
    { id: "template", label: isEn ? "Templates" : "页面模板", count: categoryStats.template },
  ];

  const isFiltered =
    selectedSite !== "all" ||
    selectedCategory !== "all" ||
    !!search ||
    favoritesOnly ||
    aiSceneOnly ||
    liveOnly ||
    isStackView;

  const flashCopy = (id: string) => {
    setCopiedId(id);
    window.setTimeout(() => setCopiedId((current) => (current === id ? null : current)), 1600);
  };

  const copyItemPrompt = async (item: (typeof REGISTRY_DATA)[number]) => {
    const prompt = buildItemAiPrompt(item, selectedStyle);
    const ok = await copyToClipboard(prompt);
    if (ok) flashCopy(item.id);
  };

  const getExportSource = () => {
    if (isStackView) return filteredItems;
    return favorites.ids.length
      ? REGISTRY_DATA.filter((item) => favorites.set.has(item.id))
      : filteredItems.slice(0, 20);
  };

  const copyUiSpec = async () => {
    const source = getExportSource();
    const spec = buildUiSpecMarkdown(source, { styleId: selectedStyle });
    const ok = await copyToClipboard(spec);
    if (ok) {
      setListCopied(true);
      window.setTimeout(() => setListCopied(false), 1800);
    }
  };

  const downloadUiSpec = () => {
    const source = getExportSource();
    const spec = buildUiSpecMarkdown(source, { styleId: selectedStyle });
    downloadMarkdownFile("UI-SPEC.md", spec);
  };

  const shareStackUrl = async () => {
    const source = getExportSource().slice(0, 24);
    const next = new URLSearchParams();
    if (source.length > 0) {
      next.set("stack", source.map((i) => i.id).join(","));
    }
    if (selectedStyle !== "none") {
      next.set("style", selectedStyle);
    }
    const url = `${window.location.origin}${window.location.pathname}?${next.toString()}`;
    const ok = await copyToClipboard(url);
    if (ok) {
      setShareCopied(true);
      window.setTimeout(() => setShareCopied(false), 1800);
    }
  };

  return (
    <div className="mx-auto w-full max-w-[1280px] px-6 md:px-10">
      {/* 顶部标题区（紧凑首屏，保证第一排实机组件预览首屏可见） */}
      <section className="pt-6 md:pt-8">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div className="min-w-0">
            <p className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[12px] text-muted-foreground">
              <span className="flex items-center gap-1.5">
                <span className="h-1.5 w-1.5 rounded-full bg-brand" />
                <span>{t("gallery.badge")}</span>
              </span>
              <span className="font-mono text-[11px] text-muted-foreground/70">{t("gallery.sub")}</span>
            </p>
            <h1 className="mt-2 text-[clamp(1.625rem,2.4vw,2.125rem)] leading-[1.15] font-medium tracking-[-0.03em]">
              {t("gallery.title")}
            </h1>
          </div>

          <dl className="flex shrink-0 items-center gap-6 text-[12px] text-muted-foreground">
            {[
              { label: isEn ? "Sources" : "来源站点", value: String(SITES_METADATA.length) },
              { label: isEn ? "Live" : "原地收录", value: REGISTRY_DATA.length.toLocaleString("en-US") },
              { label: isEn ? "Shortlisted" : "已收藏", value: String(favorites.ids.length) },
            ].map((fact) => (
              <div key={fact.label} className="flex items-baseline gap-1.5">
                <dd className="font-mono text-[14px] font-medium tabular-nums text-foreground">
                  {fact.value}
                </dd>
                <dt>{fact.label}</dt>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* 筛选与搜索（紧凑单屏控制区） */}
      <section className="mt-5 border-y border-border py-3.5">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div className="relative w-full lg:max-w-xs xl:max-w-sm">
            <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              value={search}
              onChange={(e) => setQuery({ q: e.target.value || null })}
              placeholder={t("gallery.searchPlaceholder")}
              className="h-9 rounded-lg border-border bg-card pl-9 text-[13px]"
            />
            {search && (
              <button
                type="button"
                onClick={() => setQuery({ q: null })}
                aria-label="clear"
                className="absolute top-1/2 right-2.5 -translate-y-1/2 cursor-pointer p-1 text-[12px] text-muted-foreground hover:text-foreground"
              >
                ✕
              </button>
            )}
          </div>

          {/* 类别切换 + AI / Agent 专区（同行不孤立换行） */}
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 xl:gap-x-5">
            {categoryTabs.map((tab) => {
              const active = selectedCategory === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setQuery({ cat: tab.id })}
                  className={`shrink-0 cursor-pointer border-b-2 pb-1.5 text-[13px] font-medium whitespace-nowrap transition-colors ${
                    active
                      ? "border-foreground text-foreground"
                      : "border-transparent text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {tab.label}
                  <span className="ml-1 font-mono text-[11px] tabular-nums text-muted-foreground">
                    {tab.count}
                  </span>
                </button>
              );
            })}

            <button
              type="button"
              aria-pressed={aiSceneOnly}
              onClick={() => setQuery({ scene: aiSceneOnly ? null : "ai" })}
              className={`mb-1 inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-[11px] whitespace-nowrap transition-colors ${
                aiSceneOnly
                  ? "border-transparent bg-brand text-white"
                  : "border-brand/25 bg-brand/[0.06] text-brand hover:bg-brand/15"
              }`}
            >
              <Sparkles className="h-3 w-3" />
              <span>{isEn ? "AI & Agent" : "AI 专区"}</span>
              <span className={aiSceneOnly ? "text-white/80" : "text-brand/70"}>
                {aiCount}
              </span>
            </button>
          </div>
        </div>

        {/* 源站筛选（隐藏原生滚动条 + 右侧渐隐遮罩） */}
        <div className="mt-3 flex items-center gap-2 border-t border-border/60 pt-3">
          <div className="relative min-w-0 flex-1">
            <div className="no-scrollbar flex items-center gap-1.5 overflow-x-auto pr-8">
              <button
                type="button"
                onClick={() => setQuery({ site: null })}
                className={`shrink-0 cursor-pointer rounded-md border px-2.5 py-1 font-mono text-[11px] whitespace-nowrap transition-colors ${
                  selectedSite === "all"
                    ? "border-transparent bg-foreground text-background"
                    : "border-border bg-card text-muted-foreground hover:border-foreground/25 hover:text-foreground"
                }`}
              >
                {isEn ? `All (${REGISTRY_DATA.length})` : `全部站点 (${REGISTRY_DATA.length})`}
              </button>

              {SITES_METADATA.map((site) => {
                const isSelected = selectedSite === site.id;
                const count = REGISTRY_DATA.filter((i) => i.siteId === site.id).length;
                return (
                  <button
                    key={site.id}
                    type="button"
                    onClick={() => setQuery({ site: site.id })}
                    className={`flex shrink-0 cursor-pointer items-center gap-1.5 rounded-md border px-2.5 py-1 font-mono text-[11px] whitespace-nowrap transition-colors ${
                      isSelected
                        ? "border-transparent bg-foreground text-background"
                        : "border-border bg-card text-muted-foreground hover:border-foreground/25 hover:text-foreground"
                    }`}
                  >
                    <span>{site.name}</span>
                    <span className={isSelected ? "text-background/60" : "text-muted-foreground/60"}>
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>
            <div
              aria-hidden
              className="pointer-events-none absolute top-0 right-0 bottom-0 w-10 bg-gradient-to-l from-background to-transparent"
            />
          </div>

          {isFiltered && (
            <button
              type="button"
              onClick={resetFilters}
              className="inline-flex shrink-0 cursor-pointer items-center gap-1 font-mono text-[11px] text-muted-foreground transition-colors hover:text-foreground"
            >
              <RotateCcw className="h-3 w-3" />
              {t("gallery.reset")}
            </button>
          )}
        </div>

        {/* 开箱 AI 配方快选 + 设计师实时试穿控制条 */}
        <div className="mt-3 flex flex-col gap-2.5 border-t border-border/60 pt-3 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-muted-foreground">
                <Layers className="h-3.5 w-3.5 text-brand" />
                {isEn ? "Starter Stacks:" : "开箱配方:"}
              </span>
              {STARTER_RECIPES.map((recipe) => {
                const active = stackParam === recipe.itemIds.join(",");
                return (
                  <button
                    key={recipe.id}
                    type="button"
                    onClick={() =>
                      setQuery({
                        stack: active ? null : recipe.itemIds.join(","),
                        style: active ? null : recipe.styleId,
                        fav: null,
                        site: null,
                        cat: null,
                        scene: null,
                        q: null,
                      })
                    }
                    className={`cursor-pointer rounded-md border px-2.5 py-1 font-mono text-[11px] transition-colors ${
                      active
                        ? "border-transparent bg-brand text-white"
                        : "border-border bg-card text-muted-foreground hover:border-brand/40 hover:text-foreground"
                    }`}
                  >
                    {isEn ? recipe.label : recipe.labelZh}
                  </button>
                );
              })}
            </div>

            {/* Live Theme Playground Bar */}
            <div className="flex flex-wrap items-center gap-3">
              <div className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-card px-2.5 py-1">
                <Palette className="h-3.5 w-3.5 text-muted-foreground" />
                <div className="flex items-center gap-1">
                  {LIVE_ACCENTS.map((a) => (
                    <button
                      key={a.id}
                      type="button"
                      title={a.label}
                      aria-label={`Accent ${a.label}`}
                      aria-pressed={accentId === a.id}
                      onClick={() => setAccentId(a.id)}
                      className={`h-4 w-4 cursor-pointer rounded-full transition-transform ${
                        accentId === a.id
                          ? "scale-110 ring-2 ring-foreground ring-offset-2 ring-offset-card"
                          : "opacity-75 hover:opacity-100"
                      }`}
                      style={{ backgroundColor: a.color }}
                    />
                  ))}
                </div>
              </div>

              <div className="inline-flex items-center gap-0.5 rounded-lg border border-border bg-card p-0.5 font-mono text-[11px]">
                {LIVE_RADII.map((r) => (
                  <button
                    key={r.id}
                    type="button"
                    aria-pressed={radiusId === r.id}
                    onClick={() => setRadiusId(r.id)}
                    className={`cursor-pointer rounded-md px-2 py-0.5 transition-colors ${
                      radiusId === r.id
                        ? "bg-foreground text-background"
                        : "text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    {r.label}
                  </button>
                ))}
              </div>

              <div className="inline-flex items-center gap-0.5 rounded-lg border border-border bg-card p-0.5 font-mono text-[11px]">
                {(
                  [
                    { id: "dots", label: isEn ? "Dots" : "点阵" },
                    { id: "clean", label: isEn ? "Clean" : "纯色" },
                    { id: "dark", label: isEn ? "Dark" : "暗台" },
                  ] as const
                ).map((mode) => (
                  <button
                    key={mode.id}
                    type="button"
                    aria-pressed={stageMode === mode.id}
                    onClick={() => setStageMode(mode.id)}
                    className={`cursor-pointer rounded-md px-2 py-0.5 transition-colors ${
                      stageMode === mode.id
                        ? "bg-foreground text-background"
                        : "text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    {mode.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
      </section>

      {/* 分享配方提示条 */}
      {isStackView && (
        <div className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-black/[0.08] bg-muted/30 px-4 py-3 text-[13px] dark:border-white/10">
          <div className="flex items-center gap-2 text-foreground">
            <Layers className="h-4 w-4 text-muted-foreground" />
            <span>
              {isEn
                ? `Viewing shared UI Stack (${filteredItems.length} items)`
                : `正在查看 UI 配方组合（共 ${filteredItems.length} 个组件）`}
            </span>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => favorites.addMany(filteredItems.map((i) => i.id))}
              className="inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-lg border border-black/[0.08] bg-background px-3 font-mono text-[11px] text-foreground transition-colors hover:border-foreground/30 dark:border-white/10"
            >
              <Star className="h-3 w-3" />
              {isEn ? "Save all to Shortlist" : "全部加入收藏"}
            </button>
            <button
              type="button"
              onClick={() => setQuery({ stack: null })}
              className="inline-flex h-8 cursor-pointer items-center rounded-lg px-2.5 font-mono text-[11px] text-muted-foreground transition-colors hover:text-foreground"
            >
              {isEn ? "Exit stack" : "退出配方"}
            </button>
          </div>
        </div>
      )}

      {/* 结果工具条：计数 · 收藏 · 设计风格 · 导出 UI-SPEC.md · 分享配方 */}
      <div className="flex flex-wrap items-center justify-between gap-3 py-3.5">
        <div className="min-w-0 text-[13px] text-muted-foreground">
          <span className="font-mono tabular-nums text-foreground">{filteredItems.length}</span>{" "}
          {isEn ? "live items" : "个原地可交互组件与区块"}
          {aiSceneOnly && <span className="font-mono"> · AI &amp; Agent</span>}
          {selectedSite !== "all" && <span className="font-mono"> · {selectedSite}</span>}
          {selectedCategory !== "all" && <span className="font-mono"> · {selectedCategory}</span>}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            aria-pressed={liveOnly}
            onClick={() => setQuery({ live: liveOnly ? null : "1" })}
            className={`inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-lg border px-3 font-mono text-[12px] transition-colors ${
              liveOnly
                ? "border-transparent bg-brand text-white"
                : "border-black/[0.08] text-muted-foreground hover:border-foreground/25 hover:text-foreground dark:border-white/10"
            }`}
          >
            <span className={`h-1.5 w-1.5 rounded-full ${liveOnly ? "bg-white" : "bg-emerald-500"}`} />
            {isEn ? "Live only" : "仅看实机"}
            <span className="tabular-nums opacity-75">{REAL_LIVE_PREVIEW_KEYS.size}</span>
          </button>

          <button
            type="button"
            aria-pressed={favoritesOnly}
            onClick={() => setQuery({ fav: favoritesOnly ? null : "1" })}
            className={`inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-lg border px-3 font-mono text-[12px] transition-colors ${
              favoritesOnly
                ? "border-transparent bg-foreground text-background"
                : "border-black/[0.08] text-muted-foreground hover:border-foreground/25 hover:text-foreground dark:border-white/10"
            }`}
          >
            <Star
              className={`h-3.5 w-3.5 ${favorites.ids.length ? "fill-emerald-500 text-emerald-500" : ""}`}
            />
            {isEn ? "Shortlist" : "收藏"}
            <span className="tabular-nums">{favorites.ids.length}</span>
          </button>

          <label className="sr-only" htmlFor="ai-style-select">
            {isEn ? "Design style for AI export" : "AI 导出视觉风格"}
          </label>
          <select
            id="ai-style-select"
            value={selectedStyle}
            onChange={(e) =>
              setQuery({ style: e.target.value === "none" ? null : e.target.value })
            }
            title={
              isEn
                ? "Attach a design system style to AI Prompt & UI-SPEC.md exports"
                : "为 AI Prompt 与 UI-SPEC.md 导出附加视觉风格规范"
            }
            className="h-9 cursor-pointer rounded-lg border border-black/[0.08] bg-background px-2.5 font-mono text-[12px] text-muted-foreground transition-colors hover:border-foreground/25 hover:text-foreground focus:outline-none dark:border-white/10"
          >
            {AI_DESIGN_STYLES.map((style) => (
              <option key={style.id} value={style.id}>
                {isEn ? `Style: ${style.label}` : `风格: ${style.labelZh}`}
              </option>
            ))}
          </select>

          <div className="inline-flex items-center overflow-hidden rounded-lg border border-black/[0.08] dark:border-white/10">
            <button
              type="button"
              onClick={copyUiSpec}
              title={
                isEn
                  ? "Copy UI-SPEC.md for Cursor / Claude Code / v0"
                  : "复制可直接发给 Cursor / Claude Code / v0 的 UI-SPEC.md"
              }
              className="inline-flex h-9 cursor-pointer items-center gap-1.5 px-3 font-mono text-[12px] text-muted-foreground transition-colors hover:bg-muted/60 hover:text-foreground"
            >
              {listCopied ? (
                <Check className="h-3.5 w-3.5 text-emerald-500" />
              ) : (
                <Sparkles className="h-3.5 w-3.5" />
              )}
              {listCopied
                ? isEn
                  ? "UI-SPEC Copied"
                  : "已复制 UI-SPEC"
                : isEn
                  ? "Copy UI-SPEC.md"
                  : "复制 UI-SPEC.md"}
            </button>
            <button
              type="button"
              onClick={downloadUiSpec}
              aria-label={isEn ? "Download UI-SPEC.md" : "下载 UI-SPEC.md"}
              title={isEn ? "Download UI-SPEC.md" : "下载 UI-SPEC.md"}
              className="inline-flex h-9 cursor-pointer items-center border-l border-black/[0.08] px-2.5 text-muted-foreground transition-colors hover:bg-muted/60 hover:text-foreground dark:border-white/10"
            >
              <Download className="h-3.5 w-3.5" />
            </button>
          </div>

            <button
              type="button"
              onClick={shareStackUrl}
              title={
                isEn
                  ? "Copy a shareable URL for your current shortlist + design style"
                  : "复制可分享的配方链接（包含当前收藏与设计风格）"
              }
              className="inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-lg border border-black/[0.08] px-3 font-mono text-[12px] text-muted-foreground transition-colors hover:border-foreground/25 hover:text-foreground dark:border-white/10"
            >
              {shareCopied ? (
                <Check className="h-3.5 w-3.5 text-emerald-500" />
              ) : (
                <Share2 className="h-3.5 w-3.5" />
              )}
              {shareCopied
                ? isEn
                  ? "Link Copied"
                  : "链接已复制"
                : isEn
                  ? "Share Stack"
                  : "分享配方"}
            </button>

            <div className="inline-flex h-9 items-center gap-0.5 rounded-lg border border-border bg-card p-0.5 font-mono text-[11px]">
              {(
                [
                  { id: "auto", label: isEn ? "Smart" : "智能宽幅" },
                  { id: "single", label: isEn ? "1-Col" : "单列大图" },
                  { id: "grid", label: isEn ? "Grid" : "3列网格" },
                ] as const
              ).map((m) => (
                <button
                  key={m.id}
                  type="button"
                  aria-pressed={layoutMode === m.id}
                  onClick={() => setLayoutMode(m.id)}
                  className={`h-full cursor-pointer rounded-md px-2 transition-colors ${
                    layoutMode === m.id
                      ? "bg-foreground text-background"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {m.label}
                </button>
              ))}
            </div>
        </div>
      </div>

      {/* 原地渲染卡片网格 */}
      {filteredItems.length === 0 ? (
        <div className="border-t border-black/[0.08] py-20 text-center dark:border-white/10">
          <p className="text-[16px] font-medium">
            {favoritesOnly && !favorites.ids.length
              ? isEn
                ? "Your shortlist is empty"
                : "收藏夹还是空的"
              : t("gallery.emptyTitle")}
          </p>
          <p className="mt-2 text-[14px] text-muted-foreground">
            {favoritesOnly && !favorites.ids.length
              ? isEn
                ? "Star any card to keep it here — the list survives a reload."
                : "点卡片上的星标就能收进来，刷新也不会丢。"
              : t("gallery.emptyDesc")}
          </p>
          <Button
            size="sm"
            variant="outline"
            onClick={resetFilters}
            className="mt-6 h-9 rounded-lg px-4 text-[13px]"
          >
            {t("gallery.emptyClear")}
          </Button>
        </div>
      ) : (
        <div
          className={`grid grid-cols-1 gap-6 ${layoutMode === "single" ? "" : "md:grid-cols-2 xl:grid-cols-3"}`}
          style={
            {
              "--primary": activeAccent.color,
              "--brand": activeAccent.color,
              "--ring": activeAccent.color,
              "--radius": activeRadius.value,
            } as React.CSSProperties
          }
        >
          {visibleItems.map((item) => {
            const saved = favorites.has(item.id);
            const replayKey = replayCounts[item.id] ?? 0;
            const spanWide =
              layoutMode === "single" ||
              (layoutMode === "auto" &&
                hasRealLivePreview(item.componentKey) &&
                isWidePreviewItem(item));
            return (
              <div
                key={item.id}
                className={`group flex flex-col overflow-hidden rounded-xl border border-border bg-card shadow-[0_1px_2px_rgba(15,23,42,0.03)] transition-all hover:border-brand/40 hover:shadow-[0_4px_16px_rgba(37,99,235,0.06)] dark:shadow-none ${
                  spanWide ? "md:col-span-2 xl:col-span-3" : ""
                }`}
              >
                {/* 卡片头部 */}
                <div className="space-y-2.5 border-b border-border/70 p-4">
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex min-w-0 items-center gap-2 font-mono text-[11px] text-muted-foreground">
                      <span className="truncate">{item.siteName}</span>
                      <span aria-hidden className="text-muted-foreground/30">
                        /
                      </span>
                      <span className="shrink-0">
                        {item.category === "component"
                          ? "Component"
                          : item.category === "block"
                            ? "Block"
                            : "Template"}
                      </span>
                    </div>

                    <div className="flex shrink-0 items-center gap-1.5">
                      <button
                        type="button"
                        aria-label={isEn ? "Replay animation" : "重播动效"}
                        title={isEn ? "Replay preview" : "重播动效"}
                        onClick={() => replayCard(item.id)}
                        className="cursor-pointer p-1 text-muted-foreground transition-colors hover:text-brand"
                      >
                        <RotateCw className="h-3.5 w-3.5" />
                      </button>
                      <button
                        type="button"
                        aria-pressed={saved}
                        aria-label={isEn ? "Save to shortlist" : "加入收藏"}
                        onClick={() => favorites.toggle(item.id)}
                        className="cursor-pointer p-1 text-muted-foreground transition-colors hover:text-foreground"
                      >
                        <Star
                          className={`h-3.5 w-3.5 ${saved ? "fill-brand text-brand" : ""}`}
                        />
                      </button>
                      <a
                        href={item.originUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        title={
                          isEn
                            ? `View ${item.name} on ${item.originUrl}`
                            : `在原站查看 ${item.name} (${item.originUrl})`
                        }
                        className="inline-flex cursor-pointer items-center gap-1 font-mono text-[11px] text-muted-foreground transition-colors hover:text-foreground"
                      >
                        <span className="hidden sm:inline">{t("gallery.sourceDetails")}</span>
                        <ArrowUpRight className="h-3 w-3" />
                      </a>
                    </div>
                  </div>

                  <div>
                    <div className="flex items-baseline gap-2">
                      <h3 className="text-[16px] font-medium tracking-[-0.01em]">{item.name}</h3>
                      {!isEn && cleanCnSubtitle(item.name, item.nameCn) && (
                        <span className="truncate text-[12px] text-muted-foreground">
                          {cleanCnSubtitle(item.name, item.nameCn)}
                        </span>
                      )}
                    </div>
                    <p className="mt-1.5 line-clamp-2 text-[14px] leading-[1.55] text-muted-foreground">
                      {item.description}
                    </p>
                  </div>
                </div>

                {/* 卡片主体：Figma 点阵展台 + 原地真实交互渲染 */}
                <div
                  className={`flex flex-1 flex-col justify-center p-4 transition-colors ${
                    stageMode === "dark"
                      ? "dark stage-dots bg-[#0B0E14] text-[#F3F6FA]"
                      : stageMode === "dots"
                        ? "stage-dots bg-background/60"
                        : "bg-card"
                  }`}
                >
                  <RegistryLivePreview
                    key={`${item.id}-${replayKey}`}
                    componentKey={item.componentKey}
                    originUrl={item.originUrl}
                  />
                </div>

                {/* 卡片底部 */}
                <div className="flex items-center justify-between gap-3 border-t border-black/[0.06] px-4 py-2.5 text-[11px] text-muted-foreground dark:border-white/[0.08]">
                  <div className="flex min-w-0 items-center gap-1.5 overflow-hidden font-mono text-[10px] text-muted-foreground/80">
                    {item.tags.slice(0, 3).map((tag) => (
                      <span key={tag} className="truncate">
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="flex shrink-0 items-center gap-2">
                    <button
                      type="button"
                      onClick={() => copyItemPrompt(item)}
                      title={
                        isEn
                          ? "Copy structured AI prompt for Cursor / Claude Code / v0"
                          : "一键复制结构化 AI Prompt（Cursor / Claude Code / v0 可直接粘贴）"
                      }
                      className="inline-flex cursor-pointer items-center gap-1 rounded-md border border-black/[0.08] px-2 py-0.5 font-mono text-[10px] text-muted-foreground transition-colors hover:border-foreground/30 hover:text-foreground dark:border-white/10"
                    >
                      {copiedId === item.id ? (
                        <>
                          <Check className="h-2.5 w-2.5 text-emerald-500" />
                          <span className="text-foreground">{isEn ? "Copied" : "已复制"}</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-2.5 w-2.5" />
                          <span>AI Prompt</span>
                        </>
                      )}
                    </button>
                    <a
                      href={item.originUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-0.5 font-mono text-[10px] transition-colors hover:text-foreground"
                    >
                      <span>{item.siteId}</span>
                      <ExternalLink className="h-2.5 w-2.5" />
                    </a>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {filteredItems.length > 0 && (
        <div className="flex flex-col items-center gap-4 py-12">
          <div className="font-mono text-[12px] text-muted-foreground">
            {isEn
              ? `Showing ${visibleItems.length} / ${filteredItems.length}`
              : `已展示 ${visibleItems.length} / ${filteredItems.length}`}
          </div>
          {hasMore ? (
            <Button
              variant="outline"
              size="sm"
              className="h-10 rounded-lg px-4 text-[13px] font-normal"
              onClick={loadMore}
            >
              {isEn ? `Load ${PAGE_SIZE} more` : `再加载 ${PAGE_SIZE} 个`}
            </Button>
          ) : (
            <div className="font-mono text-[12px] text-muted-foreground/70">
              {isEn ? "All items loaded" : "已加载全部条目"}
            </div>
          )}
          <div ref={sentinelRef} className="h-px w-full" aria-hidden="true" />
        </div>
      )}
    </div>
  );
}
