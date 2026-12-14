"use client";

import { SitePageTemplate } from "@/components/site-page-template";

/**
 * Panelo UI 展厅
 * 只收录 28 个免费（MIT）条目；17 个 Pro 整页因授权禁止进入公共仓库而未收录。
 */
export default function PaneloSitePage() {
  return (
    <SitePageTemplate
      siteId="panelo"
      customTitle="Panelo UI 整页仪表盘展厅"
      customDesc="整页级 shadcn / Base UI 仪表盘库：分析页、表格、日历排班、档案、登录与 8 款图表。此处收录 28 个免费（MIT）条目并全部卡片内原地交互；17 个 Pro 整页（@panelo-pro）需付费授权且禁止公开分发，故不在本仓复刻。"
    />
  );
}
