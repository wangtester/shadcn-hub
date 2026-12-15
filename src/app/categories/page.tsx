"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { REGISTRY_DATA, SITES_METADATA } from "@/data/components-registry";
import { hasRealLivePreview } from "@/data/live-preview-keys";
import { RegistryLivePreview } from "@/components/registry-live-preview";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Compass,
  Sparkles,
  MousePointerClick,
  TextCursorInput,
  LayoutGrid,
  BarChart3,
  MessageSquare,
  Megaphone,
  CreditCard,
  Type,
  Wand2,
  PanelsTopLeft,
  Search,
  ArrowRight,
  ArrowUpRight,
  ExternalLink,
  RotateCw,
  Star,
  Copy,
  Check,
  ArrowLeft,
  ArrowUp,
  Layers,
  ShieldCheck,
  Table2,
  Smartphone,
} from "lucide-react";
import { useI18n } from "@/context/i18n-context";
import { useQueryString, setQuery } from "@/lib/query-state";
import { useFavorites } from "@/lib/favorites";
import {
  buildItemAiPrompt,
  buildUiSpecMarkdown,
  cleanCnSubtitle,
  copyToClipboard,
  isWidePreviewItem,
} from "@/lib/ai-prompt";
import {
  COMPONENT_TAXONOMY,
  getItemsForTaxonomy,
  getTaxonomyById,
  type TaxonomyId,
} from "@/lib/component-taxonomy";

const PAGE_SIZE = 48;

const TAXONOMY_ICONS: Record<TaxonomyId, React.ReactNode> = {
  navigation: <Compass className="h-4 w-4" />,
  ai: <Sparkles className="h-4 w-4" />,
  buttons: <MousePointerClick className="h-4 w-4" />,
  forms: <TextCursorInput className="h-4 w-4" />,
  auth: <ShieldCheck className="h-4 w-4" />,
  cards: <LayoutGrid className="h-4 w-4" />,
  charts: <BarChart3 className="h-4 w-4" />,
  "tables-boards": <Table2 className="h-4 w-4" />,
  overlay: <MessageSquare className="h-4 w-4" />,
  hero: <Megaphone className="h-4 w-4" />,
  commerce: <CreditCard className="h-4 w-4" />,
  "text-fx": <Type className="h-4 w-4" />,
  backgrounds: <Wand2 className="h-4 w-4" />,
  "media-device": <Smartphone className="h-4 w-4" />,
  templates: <PanelsTopLeft className="h-4 w-4" />,
};

export default function CategoriesPage() {
  const { isEn } = useI18n();
  const queryString = useQueryString();
  const params = useMemo(() => new URLSearchParams(queryString), [queryString]);
  const favorites = useFavorites();

  const activeTypeId = params.get("type");
  const activeSubType = params.get("sub") ?? "";
  const activeSite = params.get("site") ?? "all";
  const search = params.get("q") ?? "";
  const liveOnly = params.get("live") === "1";

  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [specCopied, setSpecCopied] = useState(false);
  const [layoutMode, setLayoutMode] = useState<"auto" | "single" | "grid">("auto");
  const [replayCounts, setReplayCounts] = useState<Record<string, number>>({});
  const [visibleState, setVisibleState] = useState({ key: "", count: PAGE_SIZE });
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setShowBackToTop(window.scrollY > 360);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Precompute items and source counts per taxonomy category once
  const taxonomyBuckets = useMemo(() => {
    const map = new Map<
      TaxonomyId,
      { items: typeof REGISTRY_DATA; siteCount: number }
    >();
    for (const cat of COMPONENT_TAXONOMY) {
      const items = getItemsForTaxonomy(REGISTRY_DATA, cat);
      const siteCount = new Set(items.map((i) => i.siteId)).size;
      map.set(cat.id, { items, siteCount });
    }
    return map;
  }, []);

  const activeCategory = getTaxonomyById(activeTypeId);
  const activeBucket = activeCategory ? taxonomyBuckets.get(activeCategory.id) : undefined;

  const sitesInCategory = useMemo(() => {
    if (!activeBucket) return [];
    const counts = new Map<string, number>();
    for (const item of activeBucket.items) {
      counts.set(item.siteId, (counts.get(item.siteId) ?? 0) + 1);
    }
    return SITES_METADATA.filter((s) => counts.has(s.id))
      .map((s) => ({ ...s, count: counts.get(s.id) ?? 0 }))
      .sort((a, b) => b.count - a.count);
  }, [activeBucket]);

  const subFilteredItems = useMemo(() => {
    if (!activeCategory || !activeBucket) return [];
    if (!activeSubType) return activeBucket.items;
    return getItemsForTaxonomy(REGISTRY_DATA, activeCategory, activeSubType);
  }, [activeCategory, activeBucket, activeSubType]);

  const liveCountInCategory = useMemo(() => {
    return subFilteredItems.filter((i) => hasRealLivePreview(i.componentKey)).length;
  }, [subFilteredItems]);

  const filteredItems = useMemo(() => {
    return subFilteredItems.filter((item) => {
      if (liveOnly && !hasRealLivePreview(item.componentKey)) return false;
      if (activeSite !== "all" && item.siteId !== activeSite) return false;
      if (search.trim()) {
        const q = search.toLowerCase();
        const hay = `${item.name} ${item.nameCn} ${item.description} ${item.siteName} ${item.tags.join(" ")}`;
        if (!hay.toLowerCase().includes(q)) return false;
      }
      return true;
    });
  }, [subFilteredItems, liveOnly, activeSite, search]);

  const viewKey = `${activeTypeId ?? "overview"}|${activeSubType}|${liveOnly}|${activeSite}|${search}`;
  const visibleCount = visibleState.key === viewKey ? visibleState.count : PAGE_SIZE;
  const visibleItems = filteredItems.slice(0, visibleCount);
  const hasMore = visibleItems.length < filteredItems.length;

  const selectType = (id: TaxonomyId | null) => {
    setQuery({ type: id, sub: null, site: null, q: null });
    if (typeof window !== "undefined") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const handleCopyPrompt = async (item: (typeof REGISTRY_DATA)[number]) => {
    const ok = await copyToClipboard(buildItemAiPrompt(item));
    if (ok) {
      setCopiedId(item.id);
      window.setTimeout(() => setCopiedId((cur) => (cur === item.id ? null : cur)), 1600);
    }
  };

  const handleCopyCategorySpec = async () => {
    if (!activeCategory) return;
    const spec = buildUiSpecMarkdown(filteredItems.slice(0, 16), {
      title: `UI-SPEC.md — ${activeCategory.labelEn} (${filteredItems.length} options)`,
    });
    const ok = await copyToClipboard(spec);
    if (ok) {
      setSpecCopied(true);
      window.setTimeout(() => setSpecCopied(false), 1800);
    }
  };

  const replayCard = (id: string) => {
    setReplayCounts((prev) => ({ ...prev, [id]: (prev[id] ?? 0) + 1 }));
  };

  return (
    <div className="mx-auto w-full max-w-[1360px] px-5 py-6 md:px-8 md:py-8">
      <div className="flex flex-col gap-8 lg:flex-row lg:items-start">
        {/* 左侧粘性类型导航（桌面端固定跟随，小屏视口内可独立滚动） */}
        <aside className="hidden w-60 shrink-0 lg:sticky lg:top-[76px] lg:block lg:max-h-[calc(100vh-96px)] lg:overflow-y-auto lg:pr-0.5">
          <div className="rounded-xl border border-border bg-card p-3 shadow-[0_1px_3px_rgba(15,23,42,0.04)] dark:shadow-none">
            <div className="mb-2 flex items-center justify-between px-2 py-1">
              <span className="font-mono text-[11px] font-medium uppercase tracking-wider text-muted-foreground">
                {isEn ? "Component Types" : "组件功能分类"}
              </span>
              <span className="font-mono text-[11px] text-muted-foreground">
                {COMPONENT_TAXONOMY.length}
              </span>
            </div>

            <nav className="space-y-0.5">
              <button
                type="button"
                onClick={() => selectType(null)}
                className={`flex w-full cursor-pointer items-center justify-between rounded-lg px-2.5 py-2 text-left text-[13px] transition-colors ${
                  !activeCategory
                    ? "bg-brand/[0.08] font-medium text-brand"
                    : "text-muted-foreground hover:bg-muted hover:text-foreground"
                }`}
              >
                <span className="flex items-center gap-2 truncate">
                  <Layers className="h-4 w-4 shrink-0" />
                  <span className="truncate">{isEn ? "All Categories" : "全部分类总览"}</span>
                </span>
                <span className="font-mono text-[11px] tabular-nums opacity-75">
                  {COMPONENT_TAXONOMY.length}
                </span>
              </button>

              <div className="my-2 border-t border-border/70" />

              {COMPONENT_TAXONOMY.map((cat) => {
                const bucket = taxonomyBuckets.get(cat.id);
                const active = activeCategory?.id === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => selectType(cat.id)}
                    className={`flex w-full cursor-pointer items-center justify-between rounded-lg px-2.5 py-2 text-left text-[13px] transition-colors ${
                      active
                        ? "bg-brand/[0.08] font-medium text-brand"
                        : "text-muted-foreground hover:bg-muted hover:text-foreground"
                    }`}
                  >
                    <span className="flex min-w-0 items-center gap-2">
                      <span className="shrink-0">{TAXONOMY_ICONS[cat.id]}</span>
                      <span className="truncate">{isEn ? cat.labelEn : cat.label}</span>
                    </span>
                    <span className="ml-2 shrink-0 font-mono text-[11px] tabular-nums opacity-75">
                      {bucket?.items.length ?? 0}
                    </span>
                  </button>
                );
              })}
            </nav>
          </div>
        </aside>

        {/* 移动端横向粘性类型切换条 */}
        <div className="sticky top-[57px] z-20 -mx-5 border-b border-border/60 bg-background/92 px-5 py-2.5 backdrop-blur-md md:-mx-8 md:px-8 lg:hidden">
          <div className="no-scrollbar flex items-center gap-1.5 overflow-x-auto pb-1">
            <button
              type="button"
              onClick={() => selectType(null)}
              className={`shrink-0 cursor-pointer rounded-lg border px-3 py-1.5 font-mono text-[12px] transition-colors ${
                !activeCategory
                  ? "border-transparent bg-brand text-white"
                  : "border-border bg-card text-muted-foreground"
              }`}
            >
              {isEn ? `Overview (${COMPONENT_TAXONOMY.length})` : `总览 (${COMPONENT_TAXONOMY.length})`}
            </button>
            {COMPONENT_TAXONOMY.map((cat) => {
              const bucket = taxonomyBuckets.get(cat.id);
              const active = activeCategory?.id === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => selectType(cat.id)}
                  className={`flex shrink-0 cursor-pointer items-center gap-1.5 rounded-lg border px-3 py-1.5 font-mono text-[12px] whitespace-nowrap transition-colors ${
                    active
                      ? "border-transparent bg-brand text-white"
                      : "border-border bg-card text-muted-foreground"
                  }`}
                >
                  <span>{isEn ? cat.labelEn : cat.label}</span>
                  <span className="opacity-70">{bucket?.items.length ?? 0}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* 右侧主内容区 */}
        <div className="min-w-0 flex-1">
          {!activeCategory ? (
            /* 12 大功能类型全景矩阵 */
            <div>
              <div className="flex flex-col gap-3 border-b border-border pb-6 md:flex-row md:items-end md:justify-between">
                <div>
                  <p className="flex items-center gap-2 text-[12px] text-muted-foreground">
                    <span className="h-1.5 w-1.5 rounded-full bg-brand" />
                    <span>
                      {isEn
                        ? "Cross-Ecosystem Component Taxonomy"
                        : "跨 51 个生态库 · 按组件功能类型聚合"}
                    </span>
                  </p>
                  <h1 className="mt-2 text-[clamp(1.65rem,2.6vw,2.25rem)] leading-[1.15] font-medium tracking-[-0.03em]">
                    {isEn ? "Browse by Component Type" : "按组件类型横向对比选型"}
                  </h1>
                  <p className="mt-2 max-w-2xl text-[14px] leading-[1.6] text-muted-foreground">
                    {isEn
                      ? "Looking for a Navbar, AI Prompt Bar, Pricing Table, or Bento Grid? Compare every implementation across all 51 shadcn ecosystem libraries side-by-side."
                      : "想找导航栏、AI 对话框、定价表还是 Bento 网格？直接按功能类型聚合全网 51 个生态库的同类实现，同屏对比交互并一键复制 AI Prompt。"}
                  </p>
                </div>

                <Link
                  href="/gallery"
                  className="inline-flex shrink-0 items-center gap-1.5 font-mono text-[12px] text-brand transition-opacity hover:opacity-80"
                >
                  <span>{isEn ? "Open full gallery" : "查看全景画廊"}</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>

              <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
                {COMPONENT_TAXONOMY.map((cat) => {
                  const bucket = taxonomyBuckets.get(cat.id);
                  const count = bucket?.items.length ?? 0;
                  const siteCount = bucket?.siteCount ?? 0;
                  return (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => selectType(cat.id)}
                      className="group flex cursor-pointer flex-col rounded-xl border border-border bg-card p-5 text-left shadow-[0_1px_2px_rgba(15,23,42,0.03)] transition-all hover:border-brand/45 hover:shadow-[0_4px_16px_rgba(37,99,235,0.06)] dark:shadow-none"
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-background text-brand transition-colors group-hover:border-brand/30 group-hover:bg-brand/[0.08]">
                          {TAXONOMY_ICONS[cat.id]}
                        </div>
                        <div className="text-right font-mono">
                          <div className="text-[15px] font-medium tabular-nums text-foreground">
                            {count}
                          </div>
                          <div className="text-[11px] text-muted-foreground">
                            {isEn ? `${siteCount} libraries` : `${siteCount} 个生态库`}
                          </div>
                        </div>
                      </div>

                      <h2 className="mt-4 flex items-center justify-between text-[16px] font-medium tracking-[-0.01em] text-foreground">
                        <span>{isEn ? cat.labelEn : cat.label}</span>
                        <ArrowRight className="h-4 w-4 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:text-brand" />
                      </h2>

                      <p className="mt-1.5 line-clamp-2 text-[13px] leading-[1.55] text-muted-foreground">
                        {isEn ? cat.descEn : cat.desc}
                      </p>

                      <div className="mt-4 flex flex-wrap gap-1.5 pt-3 border-t border-border/60">
                        {cat.examples.map((ex) => (
                          <span
                            key={ex}
                            className="rounded-md border border-border/80 bg-background px-2 py-0.5 font-mono text-[10px] text-muted-foreground"
                          >
                            {ex}
                          </span>
                        ))}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          ) : (
            /* 选中某一功能类型后的跨库实机预览网格 */
            <div>
              <div className="flex flex-col gap-4 border-b border-border pb-5">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => selectType(null)}
                    className="inline-flex cursor-pointer items-center gap-1.5 font-mono text-[12px] text-muted-foreground transition-colors hover:text-foreground"
                  >
                    <ArrowLeft className="h-3.5 w-3.5" />
                    <span>{isEn ? "All component types" : "返回全部分类"}</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleCopyCategorySpec}
                    className="inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-lg border border-border bg-card px-3 font-mono text-[11px] text-muted-foreground transition-colors hover:border-brand/40 hover:text-foreground"
                  >
                    {specCopied ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-brand" />
                        <span>{isEn ? "UI-SPEC Copied" : "已复制 UI-SPEC"}</span>
                      </>
                    ) : (
                      <>
                        <Sparkles className="h-3.5 w-3.5 text-brand" />
                        <span>{isEn ? "Copy UI-SPEC.md" : "复制本类 UI-SPEC.md"}</span>
                      </>
                    )}
                  </button>
                </div>

                <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
                  <div>
                    <div className="flex items-center gap-2.5">
                      <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-brand/25 bg-brand/[0.08] text-brand">
                        {TAXONOMY_ICONS[activeCategory.id]}
                      </span>
                      <h1 className="text-[clamp(1.5rem,2.4vw,2rem)] leading-[1.15] font-medium tracking-[-0.03em]">
                        {isEn ? activeCategory.labelEn : activeCategory.label}
                      </h1>
                    </div>
                    <p className="mt-2 max-w-2xl text-[14px] leading-[1.6] text-muted-foreground">
                      {isEn ? activeCategory.descEn : activeCategory.desc}
                    </p>
                  </div>

                  <div className="flex flex-wrap shrink-0 items-center gap-2 font-mono text-[12px] text-muted-foreground">
                    <button
                      type="button"
                      aria-pressed={liveOnly}
                      onClick={() => setQuery({ live: liveOnly ? null : "1" })}
                      className={`inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-lg border px-2.5 text-[11px] transition-colors ${
                        liveOnly
                          ? "border-transparent bg-brand text-white"
                          : "border-border bg-card text-muted-foreground hover:border-brand/40 hover:text-foreground"
                      }`}
                    >
                      <span
                        className={`h-1.5 w-1.5 rounded-full ${liveOnly ? "bg-white" : "bg-emerald-500"}`}
                      />
                      <span>{isEn ? "Live interactive" : "仅看实机预览"}</span>
                      <span className="opacity-75">{liveCountInCategory}</span>
                    </button>
                    <div className="inline-flex h-8 items-center gap-0.5 rounded-lg border border-border bg-card p-0.5 text-[10px]">
                      {(
                        [
                          { id: "auto", label: isEn ? "Smart" : "智能" },
                          { id: "single", label: isEn ? "1-Col" : "单列" },
                          { id: "grid", label: isEn ? "Grid" : "3列" },
                        ] as const
                      ).map((m) => (
                        <button
                          key={m.id}
                          type="button"
                          aria-pressed={layoutMode === m.id}
                          onClick={() => setLayoutMode(m.id)}
                          className={`h-full cursor-pointer rounded px-2 transition-colors ${
                            layoutMode === m.id
                              ? "bg-foreground text-background"
                              : "text-muted-foreground hover:text-foreground"
                          }`}
                        >
                          {m.label}
                        </button>
                      ))}
                    </div>
                    <span>
                      <strong className="text-foreground">{filteredItems.length}</strong>{" "}
                      {isEn ? "items" : "个条目"}
                    </span>
                  </div>
                </div>

                {/* 细分类型标签（如导航栏 -> 顶部导航栏 / 侧边栏 / Dock / Tabs / 命令面板 / 菜单等） */}
                {activeCategory.subTypes && activeCategory.subTypes.length > 0 && (
                  <div className="no-scrollbar flex items-center gap-1.5 overflow-x-auto pt-1">
                    <button
                      type="button"
                      onClick={() => setQuery({ sub: null })}
                      className={`shrink-0 cursor-pointer rounded-full border px-3 py-1 font-mono text-[11px] transition-colors ${
                        !activeSubType
                          ? "border-transparent bg-brand text-white"
                          : "border-border bg-card text-muted-foreground hover:border-brand/40 hover:text-foreground"
                      }`}
                    >
                      {isEn ? "All" : "全部细分"} ({activeBucket?.items.length ?? 0})
                    </button>
                    {activeCategory.subTypes.map((sub) => {
                      const subCount = (activeBucket?.items ?? []).filter(sub.match).length;
                      if (subCount === 0) return null;
                      const isSubActive = activeSubType === sub.id;
                      return (
                        <button
                          key={sub.id}
                          type="button"
                          onClick={() => setQuery({ sub: isSubActive ? null : sub.id })}
                          className={`shrink-0 cursor-pointer rounded-full border px-3 py-1 font-mono text-[11px] whitespace-nowrap transition-colors ${
                            isSubActive
                              ? "border-transparent bg-brand text-white"
                              : "border-border bg-card text-muted-foreground hover:border-brand/40 hover:text-foreground"
                          }`}
                        >
                          {isEn ? sub.labelEn : sub.label} ({subCount})
                        </button>
                      );
                    })}
                  </div>
                )}

                {/* 类内搜索 + 按源站细分 */}
                <div className="flex flex-col gap-3 pt-1 md:flex-row md:items-center">
                  <div className="relative w-full md:w-64 shrink-0">
                    <Search className="pointer-events-none absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 text-muted-foreground" />
                    <Input
                      value={search}
                      onChange={(e) => setQuery({ q: e.target.value || null })}
                      placeholder={
                        isEn
                          ? `Filter in ${activeCategory.labelEn}...`
                          : `在「${activeCategory.label}」内搜索…`
                      }
                      className="h-9 rounded-lg border-border bg-card pl-8 text-[13px]"
                    />
                  </div>

                  <div className="relative min-w-0 flex-1">
                    <div className="no-scrollbar flex items-center gap-1.5 overflow-x-auto pr-8">
                      <button
                        type="button"
                        onClick={() => setQuery({ site: null })}
                        className={`shrink-0 cursor-pointer rounded-md border px-2.5 py-1 font-mono text-[11px] whitespace-nowrap transition-colors ${
                          activeSite === "all"
                            ? "border-transparent bg-foreground text-background"
                            : "border-border bg-card text-muted-foreground hover:text-foreground"
                        }`}
                      >
                        {isEn
                          ? `All (${activeBucket?.items.length ?? 0})`
                          : `全部来源 (${activeBucket?.items.length ?? 0})`}
                      </button>
                      {sitesInCategory.map((site) => {
                        const selected = activeSite === site.id;
                        return (
                          <button
                            key={site.id}
                            type="button"
                            onClick={() => setQuery({ site: selected ? null : site.id })}
                            className={`flex shrink-0 cursor-pointer items-center gap-1.5 rounded-md border px-2.5 py-1 font-mono text-[11px] whitespace-nowrap transition-colors ${
                              selected
                                ? "border-transparent bg-foreground text-background"
                                : "border-border bg-card text-muted-foreground hover:text-foreground"
                            }`}
                          >
                            <span>{site.name}</span>
                            <span className="opacity-65">{site.count}</span>
                          </button>
                        );
                      })}
                    </div>
                    <div
                      aria-hidden
                      className="pointer-events-none absolute top-0 right-0 bottom-0 w-10 bg-gradient-to-l from-background to-transparent"
                    />
                  </div>
                </div>
              </div>

              {/* 实时交互卡片网格 */}
              {filteredItems.length === 0 ? (
                <div className="py-16 text-center">
                  <p className="text-[14px] text-muted-foreground">
                    {isEn ? "No matching components in this category." : "当前分类下没有匹配的组件。"}
                  </p>
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => setQuery({ q: null, site: null })}
                    className="mt-4 h-9 rounded-lg px-4 text-[13px]"
                  >
                    {isEn ? "Clear filter" : "清空筛选"}
                  </Button>
                </div>
              ) : (
                <>
                  <div
                    className={`mt-5 grid grid-cols-1 gap-5 ${layoutMode === "single" ? "" : "md:grid-cols-2 xl:grid-cols-3"}`}
                  >
                    {visibleItems.map((item) => {
                      const saved = favorites.has(item.id);
                      const replayKey = replayCounts[item.id] ?? 0;
                      const subtitle = cleanCnSubtitle(item.name, item.nameCn);
                      const spanWide =
                        layoutMode === "single" ||
                        (layoutMode === "auto" &&
                          hasRealLivePreview(item.componentKey) &&
                          isWidePreviewItem(item));
                      return (
                        <div
                          key={item.id}
                          className={`group flex flex-col overflow-hidden rounded-xl border border-border bg-card shadow-[0_1px_2px_rgba(15,23,42,0.03)] transition-all hover:border-brand/40 dark:shadow-none ${
                            spanWide ? "md:col-span-2 xl:col-span-3" : ""
                          }`}
                        >
                          <div className="space-y-2 border-b border-border/70 p-4">
                            <div className="flex items-center justify-between gap-2">
                              <div className="flex min-w-0 items-center gap-1.5 font-mono text-[11px] text-muted-foreground">
                                <span
                                  title={
                                    hasRealLivePreview(item.componentKey)
                                      ? isEn
                                        ? "Real interactive preview"
                                        : "实机交互组件"
                                      : isEn
                                        ? "External source index"
                                        : "原站外链索引"
                                  }
                                  className={`h-1.5 w-1.5 shrink-0 rounded-full ${
                                    hasRealLivePreview(item.componentKey)
                                      ? "bg-emerald-500"
                                      : "bg-muted-foreground/35"
                                  }`}
                                />
                                <span className="truncate">{item.siteName}</span>
                                <span aria-hidden className="text-muted-foreground/30">/</span>
                                <span className="shrink-0 capitalize">{item.category}</span>
                              </div>
                              <div className="flex shrink-0 items-center gap-1">
                                <button
                                  type="button"
                                  onClick={() => replayCard(item.id)}
                                  title={isEn ? "Replay preview" : "重播动效"}
                                  aria-label={isEn ? "Replay preview" : "重播动效"}
                                  className="cursor-pointer p-1 text-muted-foreground transition-colors hover:text-brand"
                                >
                                  <RotateCw className="h-3.5 w-3.5" />
                                </button>
                                <button
                                  type="button"
                                  aria-pressed={saved}
                                  onClick={() => favorites.toggle(item.id)}
                                  aria-label={isEn ? "Save to shortlist" : "加入收藏"}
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
                                  className="inline-flex p-1 text-muted-foreground transition-colors hover:text-foreground"
                                  title={item.originUrl}
                                >
                                  <ArrowUpRight className="h-3.5 w-3.5" />
                                </a>
                              </div>
                            </div>

                            <div>
                              <div className="flex items-baseline gap-2">
                                <h3 className="truncate text-[15px] font-medium tracking-[-0.01em]">
                                  {item.name}
                                </h3>
                                {!isEn && subtitle && (
                                  <span className="truncate text-[12px] text-muted-foreground">
                                    {subtitle}
                                  </span>
                                )}
                              </div>
                              <p className="mt-1 line-clamp-2 text-[13px] leading-[1.55] text-muted-foreground">
                                {item.description}
                              </p>
                            </div>
                          </div>

                          <div className="stage-dots flex flex-1 flex-col justify-center bg-background/60 p-4">
                            <RegistryLivePreview
                              key={`${item.id}-${replayKey}`}
                              componentKey={item.componentKey}
                              originUrl={item.originUrl}
                            />
                          </div>

                          <div className="flex items-center justify-between gap-2 border-t border-border/70 px-4 py-2.5 text-[11px] text-muted-foreground">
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
                                onClick={() => handleCopyPrompt(item)}
                                className="inline-flex cursor-pointer items-center gap-1 rounded-md border border-border px-2 py-0.5 font-mono text-[10px] text-muted-foreground transition-colors hover:border-brand/40 hover:text-foreground"
                              >
                                {copiedId === item.id ? (
                                  <>
                                    <Check className="h-2.5 w-2.5 text-brand" />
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
                                title={
                                  isEn
                                    ? `Open ${item.name} directly: ${item.originUrl}`
                                    : `直达原站组件页：${item.originUrl}`
                                }
                                className="flex items-center gap-0.5 font-mono text-[10px] transition-colors hover:text-foreground"
                              >
                                <span>{isEn ? "Source" : "原站组件页"}</span>
                                <ExternalLink className="h-2.5 w-2.5" />
                              </a>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  {hasMore && (
                    <div className="flex flex-col items-center gap-3 py-10">
                      <div className="font-mono text-[12px] text-muted-foreground">
                        {isEn
                          ? `Showing ${visibleItems.length} / ${filteredItems.length}`
                          : `已展示 ${visibleItems.length} / ${filteredItems.length}`}
                      </div>
                      <Button
                        variant="outline"
                        size="sm"
                        className="h-9 rounded-lg px-4 text-[13px]"
                        onClick={() =>
                          setVisibleState({
                            key: viewKey,
                            count: Math.min(visibleCount + PAGE_SIZE, filteredItems.length),
                          })
                        }
                      >
                        {isEn ? `Load ${PAGE_SIZE} more` : `再加载 ${PAGE_SIZE} 个`}
                      </Button>
                    </div>
                  )}
                </>
              )}
            </div>
          )}
        </div>
      </div>

      {/* 滚动后浮现的回到顶部按钮 */}
      <button
        type="button"
        onClick={scrollToTop}
        aria-label={isEn ? "Back to top" : "回到顶部"}
        title={isEn ? "Back to top" : "回到顶部"}
        className={`fixed right-6 bottom-6 z-40 inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-border bg-card/95 px-3.5 py-2.5 text-[12px] font-medium text-foreground shadow-lg backdrop-blur-md transition-all duration-200 hover:border-brand/50 hover:text-brand ${
          showBackToTop
            ? "translate-y-0 opacity-100 pointer-events-auto"
            : "translate-y-3 opacity-0 pointer-events-none"
        }`}
      >
        <ArrowUp className="h-4 w-4" />
        <span className="hidden sm:inline">{isEn ? "Top" : "回到顶部"}</span>
      </button>
    </div>
  );
}
