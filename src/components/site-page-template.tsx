"use client";

import React, { useState, useMemo, useEffect } from "react";
import Link from "next/link";
import {
  SITES_METADATA,
  REGISTRY_DATA,
  RegistryItem,
  ResourceCategory,
} from "@/data/components-registry";
import { hasRealLivePreview } from "@/data/live-preview-keys";
import { RegistryLivePreview } from "@/components/registry-live-preview";
import { Button, buttonVariants } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  ArrowUpRight,
  Search,
  Copy,
  Check,
  Star,
  RotateCw,
} from "lucide-react";
import { useI18n } from "@/context/i18n-context";
import { useFavorites } from "@/lib/favorites";
import { buildItemAiPrompt, cleanCnSubtitle, copyToClipboard, isWidePreviewItem } from "@/lib/ai-prompt";

import { useSidebarContext } from "@/components/sidebar-layout";
import { cn } from "@/lib/utils";

interface SitePageTemplateProps {
  siteId: string;
  customTitle?: string;
  customDesc?: string;
  children?: React.ReactNode;
}

export function SitePageTemplate({
  siteId,
  customTitle,
  customDesc,
  children,
}: SitePageTemplateProps) {
  const inSidebar = useSidebarContext();
  const { isEn, t } = useI18n();
  const site = SITES_METADATA.find((s) => s.id === siteId);
  const items = useMemo(() => {
    return REGISTRY_DATA.filter((i) => i.siteId === siteId);
  }, [siteId]);

  const [categoryFilter, setCategoryFilter] = useState<string>("all");
  const [search, setSearch] = useState("");
  const [liveOnly, setLiveOnly] = useState(false);
  const [layoutMode, setLayoutMode] = useState<"auto" | "single" | "grid">("auto");
  const [visibleCount, setVisibleCount] = useState(72);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [replayCounts, setReplayCounts] = useState<Record<string, number>>({});
  const favorites = useFavorites();

  const liveCountInSite = useMemo(
    () => items.filter((i) => hasRealLivePreview(i.componentKey)).length,
    [items]
  );

  const replayCard = (id: string) => {
    setReplayCounts((prev) => ({ ...prev, [id]: (prev[id] ?? 0) + 1 }));
  };

  const handleCopyPrompt = async (item: RegistryItem) => {
    const ok = await copyToClipboard(buildItemAiPrompt(item));
    if (ok) {
      setCopiedId(item.id);
      window.setTimeout(() => setCopiedId((cur) => (cur === item.id ? null : cur)), 1600);
    }
  };

  const filteredItems = useMemo(() => {
    const matched = items.filter((item) => {
      if (liveOnly && !hasRealLivePreview(item.componentKey)) {
        return false;
      }
      if (categoryFilter !== "all" && item.category !== categoryFilter) {
        return false;
      }
      if (search.trim()) {
        const q = search.toLowerCase();
        const matchName = item.name.toLowerCase().includes(q);
        const matchCn = item.nameCn.toLowerCase().includes(q);
        const matchDesc = item.description.toLowerCase().includes(q);
        const matchTag = item.tags.some((t) => t.toLowerCase().includes(q));
        if (!matchName && !matchCn && !matchDesc && !matchTag) return false;
      }
      return true;
    });
    return [...matched].sort(
      (a, b) =>
        (hasRealLivePreview(b.componentKey) ? 1 : 0) -
        (hasRealLivePreview(a.componentKey) ? 1 : 0)
    );
  }, [items, categoryFilter, search, liveOnly]);

  // 筛选变化后回到第一批，避免停在空白的尾部
  useEffect(() => {
    setVisibleCount(72);
  }, [siteId, categoryFilter, search]);

  if (!site) {
    return (
      <div className="container mx-auto px-4 py-16 text-center space-y-4">
        <Link href="/gallery" className={buttonVariants({ variant: "outline" })}>
          {t("template.back")}
        </Link>
      </div>
    );
  }

  const categoryCounts = {
    all: items.length,
    component: items.filter((i) => i.category === "component").length,
    block: items.filter((i) => i.category === "block").length,
    template: items.filter((i) => i.category === "template").length,
  };

  return (
    <div
      className={cn(
        "w-full space-y-10",
        inSidebar
          ? "py-2 md:py-4"
          : "mx-auto max-w-[1280px] px-6 py-12 md:px-10 md:py-16"
      )}
    >
      {/* 面包屑与原站外链 */}
      <div className="flex items-center justify-between gap-4 border-b border-black/[0.08] pb-4 dark:border-white/10">
        <div className="flex min-w-0 items-center gap-2 font-mono text-[12px] text-muted-foreground">
          <Link href="/" className="transition-colors hover:text-foreground">
            {t("template.breadcrumbHome")}
          </Link>
          <span aria-hidden className="text-muted-foreground/30">
            /
          </span>
          <Link href="/gallery" className="transition-colors hover:text-foreground">
            {t("template.breadcrumbGallery")}
          </Link>
          <span aria-hidden className="text-muted-foreground/30">
            /
          </span>
          <span className="truncate text-foreground">{site.name}</span>
        </div>

        <a
          href={site.url}
          target="_blank"
          rel="noopener noreferrer"
          className="group inline-flex shrink-0 items-center gap-1 font-mono text-[12px] text-muted-foreground transition-colors hover:text-foreground"
        >
          <span>{t("template.visitOfficial")}</span>
          <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </a>
      </div>

      {/* 站点标头 */}
      <div>
        <p className="flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-[12px] text-muted-foreground">
          <span className="flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-brand" />
            <span className="text-foreground">{site.badge}</span>
          </span>
          <span aria-hidden className="text-muted-foreground/30">
            ·
          </span>
          <span>
            {isEn ? `${items.length} live items` : `${items.length} 个实机资源`}
          </span>
          <span aria-hidden className="text-muted-foreground/30">
            ·
          </span>
          <a href={site.url} target="_blank" rel="noreferrer" className="hover:text-foreground">
            {site.url.replace(/^https?:\/\//, "")}
          </a>
        </p>

        <h1 className="mt-5 max-w-4xl text-[clamp(1.75rem,2.8vw,2.5rem)] leading-[1.12] font-medium tracking-[-0.03em] text-balance text-foreground">
          {customTitle || (isEn ? `${site.name} components & blocks` : `${site.name} 组件与区块`)}
        </h1>

        <p className="mt-4 max-w-2xl text-[16px] leading-[1.6] text-muted-foreground">
          {customDesc || (isEn ? `Everything collected from ${site.name}, adapted with source code and rendered live inside each card.` : `${site.desc} · 全部收录资源已完成代码适配，支持卡片内原地实时交互渲染。`)}
        </p>
      </div>

      {/* 自定义扩展插槽内容 (如有) */}
      {children}

      {/* 筛选与搜索 */}
      <div className="border-y border-black/[0.08] py-5 dark:border-white/10">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="relative w-full max-w-sm">
            <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={isEn ? `Search ${site.name}...` : `在 ${site.name} 中搜索…`}
              className="h-10 rounded-lg border-black/10 bg-transparent pl-9 text-[14px] dark:border-white/15"
            />
            {search && (
              <button
                type="button"
                onClick={() => setSearch("")}
                aria-label="clear"
                className="absolute top-1/2 right-2.5 -translate-y-1/2 cursor-pointer p-1 text-[13px] text-muted-foreground hover:text-foreground"
              >
                ✕
              </button>
            )}
          </div>

          <div className="scrollbar-none flex items-center gap-x-5 overflow-x-auto">
            {[
              { id: "all", label: isEn ? "All" : "全部", count: categoryCounts.all },
              { id: "component", label: isEn ? "Components" : "组件", count: categoryCounts.component },
              { id: "block", label: isEn ? "Blocks" : "区块", count: categoryCounts.block },
              { id: "template", label: isEn ? "Templates" : "模板", count: categoryCounts.template },
            ].map((tab) => {
              const active = categoryFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setCategoryFilter(tab.id)}
                  className={`shrink-0 cursor-pointer border-b-2 pb-2.5 text-[13px] font-medium whitespace-nowrap transition-colors ${
                    active
                      ? "border-foreground text-foreground"
                      : "border-transparent text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {tab.label}
                  <span className="ml-1.5 font-mono text-[12px] tabular-nums text-muted-foreground">
                    {tab.count}
                  </span>
                </button>
              );
            })}
            {liveCountInSite > 0 && liveCountInSite < items.length && (
              <button
                type="button"
                aria-pressed={liveOnly}
                onClick={() => setLiveOnly((v) => !v)}
                className={`mb-1.5 inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-[11px] whitespace-nowrap transition-colors ${
                  liveOnly
                    ? "border-transparent bg-brand text-white"
                    : "border-border bg-card text-muted-foreground hover:border-brand/40 hover:text-foreground"
                }`}
              >
                <span className={`h-1.5 w-1.5 rounded-full ${liveOnly ? "bg-white" : "bg-emerald-500"}`} />
                <span>{isEn ? "Live only" : "仅看实机"}</span>
                <span className="opacity-75">{liveCountInSite}</span>
              </button>
            )}
            <div className="mb-1.5 inline-flex shrink-0 items-center gap-0.5 rounded-lg border border-border bg-card p-0.5 font-mono text-[10px]">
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
                  className={`cursor-pointer rounded px-2 py-0.5 transition-colors ${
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
      </div>

      {/* 原地实机交互预览网格 */}
      {filteredItems.length === 0 ? (
        <div className="border-t border-black/[0.08] py-16 text-center dark:border-white/10">
          <p className="text-[14px] text-muted-foreground">{t("template.empty")}</p>
          <Button
            size="sm"
            variant="outline"
            className="mt-5 h-9 rounded-lg px-4 text-[13px]"
            onClick={() => {
              setSearch("");
              setCategoryFilter("all");
            }}
          >
            {t("template.clear")}
          </Button>
        </div>
      ) : (
        <div className={`grid grid-cols-1 gap-6 ${layoutMode === "single" ? "" : "md:grid-cols-2 xl:grid-cols-3"}`}>
          {filteredItems.slice(0, visibleCount).map((item) => {
            const replayKey = replayCounts[item.id] ?? 0;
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
              {/* 卡片头部 */}
              <div className="space-y-2.5 border-b border-border/70 p-4">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex min-w-0 items-center gap-2 font-mono text-[11px] text-muted-foreground">
                    <span
                      title={
                        hasRealLivePreview(item.componentKey)
                          ? isEn
                            ? "Real interactive preview"
                            : "实机交互组件"
                          : isEn
                            ? "External live demo"
                            : "原站实机演示"
                      }
                      className={`h-1.5 w-1.5 shrink-0 rounded-full ${
                        hasRealLivePreview(item.componentKey)
                          ? "bg-emerald-500"
                          : "bg-muted-foreground/35"
                      }`}
                    />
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
                  <button
                    type="button"
                    aria-label={isEn ? "Replay animation" : "重播动效"}
                    title={isEn ? "Replay preview" : "重播动效"}
                    onClick={() => replayCard(item.id)}
                    className="cursor-pointer p-1 text-muted-foreground transition-colors hover:text-brand"
                  >
                    <RotateCw className="h-3.5 w-3.5" />
                  </button>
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
              <div className="stage-dots flex flex-1 flex-col justify-center bg-background/60 p-4">
                <RegistryLivePreview
                  key={`${item.id}-${replayKey}`}
                  componentKey={item.componentKey}
                  originUrl={item.originUrl}
                />
              </div>

              {/* 卡片底部 */}
              <div className="flex items-center justify-between gap-3 border-t border-border/70 px-4 py-2.5 text-[11px] text-muted-foreground">
                <div className="flex min-w-0 items-center gap-2 overflow-hidden font-mono text-[10px] text-muted-foreground/80">
                  {item.tags.slice(0, 3).map((tag) => (
                    <span key={tag} className="truncate">
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="flex shrink-0 items-center gap-2">
                  <button
                    type="button"
                    aria-pressed={favorites.has(item.id)}
                    aria-label={isEn ? "Save to shortlist" : "加入收藏"}
                    onClick={() => favorites.toggle(item.id)}
                    className="cursor-pointer p-0.5 text-muted-foreground transition-colors hover:text-foreground"
                  >
                    <Star
                      className={`h-3 w-3 ${favorites.has(item.id) ? "fill-brand text-brand" : ""}`}
                    />
                  </button>
                  <button
                    type="button"
                    onClick={() => handleCopyPrompt(item)}
                    title={
                      isEn
                        ? "Copy structured AI prompt for Cursor / Claude Code / v0"
                        : "复制结构化 AI Prompt"
                    }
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
                    title={isEn ? `View ${item.name} on ${item.originUrl}` : `在原站查看 ${item.name} (${item.originUrl})`}
                    className="inline-flex shrink-0 items-center gap-1 font-mono text-[10px] text-muted-foreground transition-colors hover:text-foreground"
                  >
                    <span>{t("template.sourceDetails")}</span>
                    <ArrowUpRight className="h-3 w-3" />
                  </a>
                </div>
              </div>
            </div>
            );
          })}
        </div>
      )}

      {filteredItems.length > visibleCount && (
        <div className="flex flex-col items-center gap-4 py-10">
          <div className="font-mono text-[12px] text-muted-foreground">
            {isEn
              ? `Showing ${Math.min(visibleCount, filteredItems.length)} / ${filteredItems.length}`
              : `已展示 ${Math.min(visibleCount, filteredItems.length)} / ${filteredItems.length}`}
          </div>
          <Button
            variant="outline"
            size="sm"
            className="h-10 rounded-lg px-4 text-[13px] font-normal"
            onClick={() => setVisibleCount((n) => n + 72)}
          >
            {isEn ? "Load 72 more" : "再加载 72 个"}
          </Button>
        </div>
      )}
    </div>
  );
}
