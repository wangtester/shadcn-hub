"use client";

import React, { useState, useMemo, useEffect, useRef } from "react";
import Link from "next/link";
import {
  REGISTRY_DATA,
  SITES_METADATA,
  ResourceCategory,
  RegistryItem,
} from "@/data/components-registry";
import { RegistryLivePreview } from "@/components/registry-live-preview";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Search,
  ExternalLink,
  Layers,
  Sparkles,
  Box,
  Layout,
  RotateCcw,
  Compass,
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
        const matchTags = item.tags.some((t) => t.toLowerCase().includes(q));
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

  return (
    <div className="container mx-auto px-4 md:px-8 py-8 md:py-12 max-w-7xl space-y-8 max-w-full overflow-x-clip">
      {/* 顶部标题区 */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-center gap-2">
          <Badge className="bg-primary/10 text-primary border-primary/20 text-xs font-mono font-medium">
            {t("gallery.badge")}
          </Badge>
          <span className="text-xs text-muted-foreground font-mono">
            {t("gallery.sub")}
          </span>
        </div>

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <h1 className="text-3xl md:text-4xl font-black tracking-tight text-foreground">
              {t("gallery.title")}
            </h1>
            <p className="text-sm text-muted-foreground mt-1.5 max-w-3xl leading-relaxed">
              {t("gallery.desc")}
            </p>
          </div>

          <div className="flex items-center gap-2 text-xs font-mono text-muted-foreground shrink-0 bg-muted/40 p-2 rounded-xl border">
            <div className="text-center px-3 border-r">
              <div className="text-base font-bold text-foreground">{SITES_METADATA.length}</div>
              <div className="text-[10px]">{isEn ? "Sources" : "来源站点"}</div>
            </div>
            <div className="text-center px-3 border-r">
              <div className="text-base font-bold text-primary">{REGISTRY_DATA.length}</div>
              <div className="text-[10px]">{isEn ? "Live Sandbox" : "原地收录"}</div>
            </div>
            <div className="text-center px-3">
              <div className="text-base font-bold text-emerald-500">100%</div>
              <div className="text-[10px]">{isEn ? "Official Links" : "直达外链"}</div>
            </div>
          </div>
        </div>
      </section>

      {/* 综合筛选与搜索控制栏 */}
      <section className="p-4 md:p-6 rounded-2xl border bg-card/60 backdrop-blur-md space-y-4 shadow-xs">
        {/* 第一行：搜索框与分类标签 */}
        <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3">
          <div className="relative flex-1 max-w-md">
            <Search className="h-4 w-4 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
            <Input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={t("gallery.searchPlaceholder")}
              className="pl-9 h-9 text-xs bg-background"
            />
            {search && (
              <button
                onClick={() => setSearch("")}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-xs text-muted-foreground hover:text-foreground p-1 cursor-pointer"
              >
                ✕
              </button>
            )}
          </div>

          {/* 类别切换胶囊 */}
          <div className="flex items-center gap-1 p-1 rounded-xl bg-muted/50 border text-xs overflow-x-auto scrollbar-none max-w-full">
            {[
              { id: "all", label: isEn ? "All" : "全部形态", count: categoryStats.all, icon: <Layers className="h-3 w-3" /> },
              { id: "component", label: isEn ? "Components" : "原子组件", count: categoryStats.component, icon: <Box className="h-3 w-3 text-blue-500" /> },
              { id: "block", label: isEn ? "Blocks" : "复合区块", count: categoryStats.block, icon: <Layout className="h-3 w-3 text-indigo-500" /> },
              { id: "template", label: isEn ? "Templates" : "页面模板", count: categoryStats.template, icon: <Sparkles className="h-3 w-3 text-purple-500" /> },
            ].map((tab) => {
              const active = selectedCategory === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setSelectedCategory(tab.id)}
                  className={`px-3 py-1.5 rounded-lg font-medium transition-all cursor-pointer flex items-center gap-1.5 shrink-0 whitespace-nowrap ${
                    active
                      ? "bg-blue-500/10 text-blue-600 dark:text-blue-400 font-semibold border border-blue-500/20 shadow-2xs"
                      : "text-muted-foreground hover:text-foreground border border-transparent"
                  }`}
                >
                  {tab.icon}
                  <span>{tab.label}</span>
                  <span className={`text-[10px] px-1 py-0.2 rounded-full ${active ? "bg-blue-500/15 text-blue-600 dark:text-blue-400 font-mono font-semibold" : "text-muted-foreground/60"}`}>
                    {tab.count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* 第二行：28 大源站横向平铺筛选 */}
        <div className="space-y-2 pt-2 border-t border-border/40">
          <div className="flex items-center justify-between text-xs text-muted-foreground">
            <span className="flex items-center gap-1.5 font-medium">
              <Compass className="h-3.5 w-3.5 text-primary" />
              <span>{isEn ? `Filter by Source (${SITES_METADATA.length} Target Sources):` : `按来源站点筛选 (${SITES_METADATA.length} 个源站)：`}</span>
            </span>
            {(selectedSite !== "all" || selectedCategory !== "all" || search) && (
              <button
                onClick={resetFilters}
                className="text-xs text-primary hover:underline flex items-center gap-1 cursor-pointer font-mono"
              >
                <RotateCcw className="h-3 w-3" /> {t("gallery.reset")}
              </button>
            )}
          </div>

          <div className="flex items-center gap-1.5 overflow-x-auto pb-1.5 scrollbar-thin">
            <button
              onClick={() => setSelectedSite("all")}
              className={`px-2.5 py-1 rounded-lg text-xs font-mono shrink-0 transition-all cursor-pointer ${
                selectedSite === "all"
                  ? "bg-blue-500/12 text-blue-600 dark:text-blue-400 font-semibold border border-blue-500/25 shadow-2xs"
                  : "bg-muted/50 hover:bg-muted text-muted-foreground hover:text-foreground border border-transparent"
              }`}
            >
              {isEn ? `All Sources (${REGISTRY_DATA.length})` : `全部站点 (${REGISTRY_DATA.length})`}
            </button>

            {SITES_METADATA.map((site) => {
              const isSelected = selectedSite === site.id;
              const count = REGISTRY_DATA.filter((i) => i.siteId === site.id).length;
              return (
                <button
                  key={site.id}
                  onClick={() => setSelectedSite(site.id)}
                  className={`px-2.5 py-1 rounded-lg text-xs font-mono shrink-0 transition-all cursor-pointer flex items-center gap-1 ${
                    isSelected
                      ? "bg-blue-500/12 text-blue-600 dark:text-blue-400 font-semibold border border-blue-500/25 shadow-2xs"
                      : "bg-muted/40 hover:bg-muted text-muted-foreground hover:text-foreground border border-transparent hover:border-border"
                  }`}
                >
                  <span>{site.name}</span>
                  <span className={`text-[10px] px-1 rounded-full ${isSelected ? "bg-blue-500/15 text-blue-600 dark:text-blue-400 font-semibold" : "text-muted-foreground/60"}`}>
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* 结果计数条 */}
      <div className="flex items-center justify-between text-xs text-muted-foreground px-1">
        <div>
          {isEn ? (
            <>
              Found <span className="font-mono font-bold text-foreground">{filteredItems.length}</span> live interactive items
              {selectedSite !== "all" && (
                <span> · Site: <code className="text-primary font-mono">{selectedSite}</code></span>
              )}
              {selectedCategory !== "all" && (
                <span> · Category: <code className="text-primary font-mono">{selectedCategory}</code></span>
              )}
            </>
          ) : (
            <>
              找到 <span className="font-mono font-bold text-foreground">{filteredItems.length}</span> 个原地可交互组件与区块
              {selectedSite !== "all" && (
                <span> · 站点: <code className="text-primary font-mono">{selectedSite}</code></span>
              )}
              {selectedCategory !== "all" && (
                <span> · 类型: <code className="text-primary font-mono">{selectedCategory}</code></span>
              )}
            </>
          )}
        </div>
        <span className="font-mono text-[11px] text-emerald-500 font-medium">100% Live In-Place</span>
      </div>

      {/* 原地渲染卡片网格 */}
      {filteredItems.length === 0 ? (
        <div className="text-center py-16 border rounded-2xl bg-card/40 space-y-3">
          <p className="text-sm font-semibold text-foreground">{t("gallery.emptyTitle")}</p>
          <p className="text-xs text-muted-foreground">{t("gallery.emptyDesc")}</p>
          <Button size="sm" variant="outline" onClick={resetFilters} className="text-xs">
            {t("gallery.emptyClear")}
          </Button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {visibleItems.map((item) => (
            <div
              key={item.id}
              className="group flex flex-col justify-between rounded-2xl border bg-card/60 hover:bg-card hover:border-primary/40 hover:shadow-lg transition-all duration-200 overflow-hidden"
            >
              {/* 卡片头部：站点 Badge + 类别 Badge + 原站外链直达 */}
              <div className="p-4 border-b bg-muted/20 space-y-2.5">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-1.5 flex-wrap">
                    {/* 来源平台标识 */}
                    <Badge variant="secondary" className="text-[10px] font-mono font-medium px-2 py-0.5 bg-background shadow-xs">
                      {item.siteName}
                    </Badge>

                    {/* 资源分类标识 */}
                    <Badge
                      variant="outline"
                      className={`text-[10px] font-mono px-1.5 py-0.2 ${
                        item.category === "component"
                          ? "text-blue-500 border-blue-500/30 bg-blue-500/5"
                          : item.category === "block"
                          ? "text-indigo-500 border-indigo-500/30 bg-indigo-500/5"
                          : "text-purple-500 border-purple-500/30 bg-purple-500/5"
                      }`}
                    >
                      {item.category === "component" ? "Component" : item.category === "block" ? "Block" : "Template"}
                    </Badge>
                  </div>

                  {/* 核心规范：可直接点击在新标签页打开的原站具体组件详情页 URL */}
                  <a
                    href={item.originUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    title={isEn ? `View ${item.name} on source site (${item.originUrl})` : `在原站查看 ${item.name} (${item.originUrl})`}
                    className="flex items-center gap-1 text-[11px] font-mono text-muted-foreground hover:text-primary hover:bg-primary/10 px-2 py-1 rounded-md transition-colors border border-transparent hover:border-primary/20 shrink-0 cursor-pointer"
                  >
                    <span>{t("gallery.sourceDetails")}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>

                {/* 组件名称与说明 */}
                <div>
                  <div className="flex items-baseline gap-2">
                    <h3 className="font-bold text-sm text-foreground tracking-tight group-hover:text-primary transition-colors">
                      {item.name}
                    </h3>
                    <span className="text-[11px] text-muted-foreground font-medium">
                      {isEn ? "" : item.nameCn}
                    </span>
                  </div>
                  <p className="text-xs text-muted-foreground mt-1 leading-relaxed line-clamp-2">
                    {item.description}
                  </p>
                </div>
              </div>

              {/* 卡片主体：100% 原地真实交互式 React 组件渲染 */}
              <div className="p-4 flex-1 flex flex-col justify-center">
                <RegistryLivePreview componentKey={item.componentKey} originUrl={item.originUrl} />
              </div>

              {/* 卡片底部：技术标签与外链引导 */}
              <div className="px-4 py-2.5 bg-muted/10 border-t flex items-center justify-between text-[11px] text-muted-foreground">
                <div className="flex items-center gap-1 overflow-hidden">
                  <Tag className="h-3 w-3 shrink-0 text-muted-foreground/60" />
                  <div className="flex gap-1 overflow-hidden">
                    {item.tags.map((t) => (
                      <span key={t} className="font-mono text-[10px] text-muted-foreground/80">
                        #{t}
                      </span>
                    ))}
                  </div>
                </div>

                <a
                  href={item.originUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono text-[10px] hover:text-primary hover:underline flex items-center gap-0.5"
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
        <div className="flex flex-col items-center gap-3 pt-4">
          <div className="text-[11px] font-mono text-muted-foreground">
            {isEn
              ? `Showing ${visibleItems.length} / ${filteredItems.length}`
              : `已展示 ${visibleItems.length} / ${filteredItems.length}`}
          </div>
          {hasMore ? (
            <Button
              variant="outline"
              size="sm"
              className="text-xs font-mono"
              onClick={() => setVisibleCount((n) => n + PAGE_SIZE)}
            >
              {isEn ? `Load ${PAGE_SIZE} more` : `再加载 ${PAGE_SIZE} 个`}
            </Button>
          ) : (
            <div className="text-[11px] font-mono text-muted-foreground/70">
              {isEn ? "All items loaded" : "已加载全部条目"}
            </div>
          )}
          <div ref={sentinelRef} className="h-px w-full" aria-hidden="true" />
        </div>
      )}
    </div>
  );
}
