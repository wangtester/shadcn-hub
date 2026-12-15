"use client";

import React, { useState, useMemo, useEffect, useRef } from "react";
import {
  REGISTRY_DATA,
  SITES_METADATA,
} from "@/data/components-registry";
import { RegistryLivePreview } from "@/components/registry-live-preview";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Search,
  ExternalLink,
  RotateCcw,
  ArrowUpRight,
  Tag,
} from "lucide-react";
import { useI18n } from "@/context/i18n-context";

const PAGE_SIZE = 72;

export default function GalleryPage() {
  const { isEn, t } = useI18n();
  const [search, setSearch] = useState("");
  const [selectedSite, setSelectedSite] = useState<string>("all");
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [selectedStatus, setSelectedStatus] = useState<string>("all");
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const sentinelRef = useRef<HTMLDivElement | null>(null);

  const filteredItems = useMemo(() => {
    return REGISTRY_DATA.filter((item) => {
      // 1. Site filter
      if (selectedSite !== "all" && item.siteId !== selectedSite) {
        return false;
      }
      // 2. Category filter
      if (selectedCategory !== "all" && item.category !== selectedCategory) {
        return false;
      }
      // 3. Status filter
      if (selectedStatus !== "all" && item.status !== selectedStatus) {
        return false;
      }
      // 4. Search query
      if (search.trim()) {
        const q = search.toLowerCase();
        const matchTitle = item.name.toLowerCase().includes(q);
        const matchCn = item.nameCn.toLowerCase().includes(q);
        const matchDesc = item.description.toLowerCase().includes(q);
        const matchSite = item.siteName.toLowerCase().includes(q);
        const matchTags = item.tags.some((tag) => tag.toLowerCase().includes(q));
        if (!matchTitle && !matchCn && !matchDesc && !matchSite && !matchTags) {
          return false;
        }
      }
      return true;
    });
  }, [search, selectedSite, selectedCategory, selectedStatus]);

  const resetFilters = () => {
    setSearch("");
    setSelectedSite("all");
    setSelectedCategory("all");
    setSelectedStatus("all");
  };

  // 筛选条件变化后回到第一批，避免用户在新结果里停在很靠后的位置
  useEffect(() => {
    setVisibleCount(PAGE_SIZE);
  }, [search, selectedSite, selectedCategory, selectedStatus]);

  const visibleItems = useMemo(
    () => filteredItems.slice(0, visibleCount),
    [filteredItems, visibleCount]
  );

  const hasMore = visibleItems.length < filteredItems.length;

  // 滚动到底部附近自动加载下一批，同时保留手动按钮兜底
  useEffect(() => {
    if (!hasMore) return;
    const el = sentinelRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setVisibleCount((n) => n + PAGE_SIZE);
        }
      },
      { rootMargin: "800px 0px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [hasMore, visibleItems.length]);

  const categoryStats = useMemo(() => {
    return {
      all: REGISTRY_DATA.length,
      component: REGISTRY_DATA.filter((i) => i.category === "component").length,
      block: REGISTRY_DATA.filter((i) => i.category === "block").length,
      template: REGISTRY_DATA.filter((i) => i.category === "template").length,
    };
  }, []);

  const categoryTabs = [
    { id: "all", label: isEn ? "All" : "全部", count: categoryStats.all },
    { id: "component", label: isEn ? "Components" : "原子组件", count: categoryStats.component },
    { id: "block", label: isEn ? "Blocks" : "复合区块", count: categoryStats.block },
    { id: "template", label: isEn ? "Templates" : "页面模板", count: categoryStats.template },
  ];

  const isFiltered = selectedSite !== "all" || selectedCategory !== "all" || !!search;

  return (
    <div className="mx-auto w-full max-w-[1280px] px-6 md:px-10">
      {/* 顶部标题区 */}
      <section className="pt-16 md:pt-20">
        <p className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[13px] text-muted-foreground">
          <span className="flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
            <span>{t("gallery.badge")}</span>
          </span>
          <span className="font-mono text-[12px] text-muted-foreground/70">{t("gallery.sub")}</span>
        </p>

        <div className="mt-6 flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="min-w-0">
            <h1 className="text-[clamp(2rem,3.2vw,2.75rem)] leading-[1.1] font-medium tracking-[-0.03em]">
              {t("gallery.title")}
            </h1>
            <p className="mt-4 max-w-2xl text-[16px] leading-[1.6] text-muted-foreground">
              {t("gallery.desc")}
            </p>
          </div>

          <dl className="grid shrink-0 grid-cols-3 gap-8 border-t border-black/[0.08] pt-5 dark:border-white/10">
            {[
              { label: isEn ? "Sources" : "来源站点", value: String(SITES_METADATA.length) },
              { label: isEn ? "Live" : "原地收录", value: REGISTRY_DATA.length.toLocaleString("en-US") },
              { label: isEn ? "Official links" : "直达外链", value: "100%" },
            ].map((fact) => (
              <div key={fact.label}>
                <dd className="font-mono text-[15px] tabular-nums">{fact.value}</dd>
                <dt className="mt-1 text-[12px] text-muted-foreground">{fact.label}</dt>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* 筛选与搜索 */}
      <section className="mt-12 border-y border-black/[0.08] py-6 dark:border-white/10">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
          <div className="relative w-full max-w-md">
            <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={t("gallery.searchPlaceholder")}
              className="h-11 rounded-lg border-black/10 bg-transparent pl-9 text-[14px] dark:border-white/15"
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

          {/* 类别切换：与首页一致的下划线式 tab */}
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            {categoryTabs.map((tab) => {
              const active = selectedCategory === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setSelectedCategory(tab.id)}
                  className={`shrink-0 border-b-2 pb-2.5 text-[13px] font-medium whitespace-nowrap transition-colors cursor-pointer ${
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
          </div>
        </div>

        {/* 源站筛选 */}
        <div className="mt-6 space-y-3 border-t border-black/[0.06] pt-5 dark:border-white/[0.08]">
          <div className="flex items-center justify-between gap-4 text-[13px] text-muted-foreground">
            <span>
              {isEn
                ? `Filter by source (${SITES_METADATA.length})`
                : `按来源站点筛选（${SITES_METADATA.length}）`}
            </span>
            {isFiltered && (
              <button
                type="button"
                onClick={resetFilters}
                className="inline-flex cursor-pointer items-center gap-1 text-[13px] text-muted-foreground transition-colors hover:text-foreground"
              >
                <RotateCcw className="h-3 w-3" />
                {t("gallery.reset")}
              </button>
            )}
          </div>

          <div className="scrollbar-thin flex items-center gap-1.5 overflow-x-auto pb-1.5">
            <button
              type="button"
              onClick={() => setSelectedSite("all")}
              className={`shrink-0 cursor-pointer rounded-md border px-2.5 py-1 font-mono text-[12px] whitespace-nowrap transition-colors ${
                selectedSite === "all"
                  ? "border-transparent bg-foreground text-background"
                  : "border-black/[0.08] text-muted-foreground hover:border-foreground/25 hover:text-foreground dark:border-white/10"
              }`}
            >
              {isEn ? `All sources (${REGISTRY_DATA.length})` : `全部站点 (${REGISTRY_DATA.length})`}
            </button>

            {SITES_METADATA.map((site) => {
              const isSelected = selectedSite === site.id;
              const count = REGISTRY_DATA.filter((i) => i.siteId === site.id).length;
              return (
                <button
                  key={site.id}
                  type="button"
                  onClick={() => setSelectedSite(site.id)}
                  className={`flex shrink-0 cursor-pointer items-center gap-1.5 rounded-md border px-2.5 py-1 font-mono text-[12px] whitespace-nowrap transition-colors ${
                    isSelected
                      ? "border-transparent bg-foreground text-background"
                      : "border-black/[0.08] text-muted-foreground hover:border-foreground/25 hover:text-foreground dark:border-white/10"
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
        </div>
      </section>

      {/* 结果计数 */}
      <div className="flex items-center justify-between gap-4 py-5 text-[13px] text-muted-foreground">
        <div className="min-w-0">
          {isEn ? (
            <>
              <span className="font-mono tabular-nums text-foreground">{filteredItems.length}</span>{" "}
              live items
              {selectedSite !== "all" && <span> · {selectedSite}</span>}
              {selectedCategory !== "all" && <span> · {selectedCategory}</span>}
            </>
          ) : (
            <>
              <span className="font-mono tabular-nums text-foreground">{filteredItems.length}</span>{" "}
              个原地可交互组件与区块
              {selectedSite !== "all" && <span> · {selectedSite}</span>}
              {selectedCategory !== "all" && <span> · {selectedCategory}</span>}
            </>
          )}
        </div>
      </div>

      {/* 原地渲染卡片网格 */}
      {filteredItems.length === 0 ? (
        <div className="border-t border-black/[0.08] py-20 text-center dark:border-white/10">
          <p className="text-[16px] font-medium">{t("gallery.emptyTitle")}</p>
          <p className="mt-2 text-[14px] text-muted-foreground">{t("gallery.emptyDesc")}</p>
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
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
          {visibleItems.map((item) => (
            <div
              key={item.id}
              className="group flex flex-col overflow-hidden rounded-xl border border-black/[0.08] transition-colors hover:border-foreground/25 dark:border-white/10"
            >
              {/* 卡片头部：来源、类别与原站直达 */}
              <div className="space-y-2.5 border-b border-black/[0.06] p-4 dark:border-white/[0.08]">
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

                  <a
                    href={item.originUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    title={
                      isEn
                        ? `View ${item.name} on ${item.originUrl}`
                        : `在原站查看 ${item.name} (${item.originUrl})`
                    }
                    className="inline-flex shrink-0 cursor-pointer items-center gap-1 font-mono text-[11px] text-muted-foreground transition-colors hover:text-foreground"
                  >
                    <span>{t("gallery.sourceDetails")}</span>
                    <ArrowUpRight className="h-3 w-3" />
                  </a>
                </div>

                <div>
                  <div className="flex items-baseline gap-2">
                    <h3 className="text-[16px] font-medium tracking-[-0.01em]">{item.name}</h3>
                    <span className="truncate text-[12px] text-muted-foreground">
                      {isEn ? "" : item.nameCn}
                    </span>
                  </div>
                  <p className="mt-1.5 line-clamp-2 text-[14px] leading-[1.55] text-muted-foreground">
                    {item.description}
                  </p>
                </div>
              </div>

              {/* 卡片主体：原地真实交互渲染 */}
              <div className="flex flex-1 flex-col justify-center p-4">
                <RegistryLivePreview componentKey={item.componentKey} originUrl={item.originUrl} />
              </div>

              {/* 卡片底部：技术标签与原站标识别 */}
              <div className="flex items-center justify-between gap-3 border-t border-black/[0.06] px-4 py-2.5 text-[11px] text-muted-foreground dark:border-white/[0.08]">
                <div className="flex min-w-0 items-center gap-1 overflow-hidden">
                  <Tag className="h-3 w-3 shrink-0 text-muted-foreground/60" />
                  <div className="flex gap-1.5 overflow-hidden font-mono text-[10px] text-muted-foreground/80">
                    {item.tags.map((tag) => (
                      <span key={tag}>#{tag}</span>
                    ))}
                  </div>
                </div>

                <a
                  href={item.originUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex shrink-0 items-center gap-0.5 font-mono text-[10px] transition-colors hover:text-foreground"
                >
                  <span>{item.siteId}</span>
                  <ExternalLink className="h-2.5 w-2.5" />
                </a>
              </div>
            </div>
          ))}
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
              onClick={() => setVisibleCount((n) => n + PAGE_SIZE)}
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
