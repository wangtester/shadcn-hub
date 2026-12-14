"use client";

import type { ComponentType } from "react";
import {
  PaneloSalesTrend,
  PaneloRevenueChart,
  PaneloTrendsChart,
  PaneloBalanceChart,
  PaneloActivityHeatmap,
  PaneloContributionChart,
  PaneloLinkGraph,
  PaneloRoundedPie,
} from "./charts";
import {
  PaneloSocialOverview,
  PaneloDashboardOverview,
  PaneloCryptoPortfolio,
  PaneloTaskTable,
  PaneloRecordsTable,
  PaneloMyWeek,
  PaneloCrmCompany,
  PaneloCrmContact,
  PaneloDesignerProfile,
  PaneloAppearance,
  PaneloAiWorkforce,
  PaneloAiCommand,
} from "./pages";
import {
  PaneloHomeCareSchedule,
  PaneloPlannerCalendar,
  PaneloAppointmentCalendar,
  PaneloResourceSidebar,
  PaneloWorkspaceSidebar,
  PaneloSplitLogin,
  PaneloSignUpFlow,
  PaneloPaintedLogin,
} from "./flows";

/**
 * Panelo UI 免费（MIT）条目的原地实机预览。
 * key 必须与 components-registry.ts 中的 componentKey 一致。
 * 17 个 Pro 整页未收录：其授权禁止把源码放进公共仓库。
 */
export const PANELO_PREVIEWS: Record<string, ComponentType> = {
  // Charts (8)
  "panelo-sales-trend": PaneloSalesTrend,
  "panelo-revenue-chart": PaneloRevenueChart,
  "panelo-trends-chart": PaneloTrendsChart,
  "panelo-balance-chart": PaneloBalanceChart,
  "panelo-activity-heatmap": PaneloActivityHeatmap,
  "panelo-contribution-chart": PaneloContributionChart,
  "panelo-link-graph": PaneloLinkGraph,
  "panelo-pie-chart": PaneloRoundedPie,

  // Analytics (3)
  "panelo-stats-1": PaneloSocialOverview,
  "panelo-stats-2": PaneloDashboardOverview,
  "panelo-stats-3": PaneloCryptoPortfolio,

  // Tables (2)
  "panelo-tables-1": PaneloTaskTable,
  "panelo-tables-2": PaneloRecordsTable,

  // Projects (1)
  "panelo-dashboard-pages-16": PaneloMyWeek,

  // Calendars (3)
  "panelo-dashboard-pages-13": PaneloHomeCareSchedule,
  "panelo-calendars-3": PaneloPlannerCalendar,
  "panelo-calendars-4": PaneloAppointmentCalendar,

  // Profiles (3)
  "panelo-dashboard-pages-17": PaneloCrmCompany,
  "panelo-profile-pages-3": PaneloCrmContact,
  "panelo-profile-pages-1": PaneloDesignerProfile,

  // Logins (3)
  "panelo-login-pages-1": PaneloSplitLogin,
  "panelo-login-pages-2": PaneloSignUpFlow,
  "panelo-login-pages-3": PaneloPaintedLogin,

  // Sidebars (2)
  "panelo-sidebars-3": PaneloResourceSidebar,
  "panelo-sidebars-4": PaneloWorkspaceSidebar,

  // Settings (1)
  "panelo-settings-1": PaneloAppearance,

  // Elements (2)
  "panelo-elements-1": PaneloAiWorkforce,
  "panelo-elements-2": PaneloAiCommand,
};
