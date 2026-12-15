"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Box,
  Cpu,
  Store,
  BarChart2,
  Palette,
  Wand2,
  Compass,
  Gem,
  Layers,
  Grid,
} from "lucide-react";
import { useI18n } from "@/context/i18n-context";
import { REGISTRY_DATA, SITES_METADATA } from "@/data/components-registry";

interface SiteCard {
  id: string;
  title: string;
  titleEn: string;
  category: "all" | "core" | "motion" | "system";
  categoryLabel: string;
  categoryLabelEn: string;
  url: string;
  originUrl: string;
  desc: string;
  descEn: string;
  badge: string;
  badgeEn: string;
  icon: React.ReactNode;
}

const siteList: SiteCard[] = [
  {
    id: "shadcn",
    title: "shadcn/ui 官方核心库",
    titleEn: "shadcn/ui Official Matrix",
    category: "core",
    categoryLabel: "官方组件",
    categoryLabelEn: "Official Components",
    url: "/shadcn",
    originUrl: "https://ui.shadcn.com",
    desc: "全量 64 款基础与复合组件，包含表单、布局、浮层、数据展示、导航与反馈，全部支持源码级调试与复制。",
    descEn: "Full 64 official core components across forms, layouts, overlays, data display, navigation, and feedback with source indexing.",
    badge: "64 款组件",
    badgeEn: "64 Components",
    icon: <Box className="h-4 w-4" />,
  },
  {
    id: "magicui",
    title: "Magic UI",
    titleEn: "Magic UI",
    category: "motion",
    categoryLabel: "动效组件",
    categoryLabelEn: "Motion Components",
    url: "/sites/magicui",
    originUrl: "https://magicui.design",
    desc: "专为现代前端打造的高级动效库，涵盖无缝跑马灯、Animated Beam 节点光束、流光边框与交互 Bento 网格。",
    descEn: "Advanced motion library for modern frontend: seamless marquee, animated beams, glowing borders, and Bento grids.",
    badge: "50+ 动效",
    badgeEn: "50+ Motion",
    icon: <Wand2 className="h-4 w-4" />,
  },
  {
    id: "aceternity",
    title: "Aceternity UI",
    titleEn: "Aceternity UI",
    category: "motion",
    categoryLabel: "视觉特效",
    categoryLabelEn: "Visual Aesthetics",
    url: "/sites/aceternity",
    originUrl: "https://ui.aceternity.com",
    desc: "暗黑先锋极客美学组件库，包含 Lamp Header 聚光神灯效应、星空粒子与 3D 透视图钉等前沿视觉。",
    descEn: "Dark vanguard aesthetics: Lamp header spotlight, sparkles particles, and 3D perspective pin cards.",
    badge: "特效组件",
    badgeEn: "VFX Primitives",
    icon: <Compass className="h-4 w-4" />,
  },
  {
    id: "boardui",
    title: "BoardUI",
    titleEn: "BoardUI",
    category: "system",
    categoryLabel: "仪表盘与图表",
    categoryLabelEn: "Dashboards & Charts",
    url: "/sites/boardui",
    originUrl: "https://www.boardui.com",
    desc: "面向数据密集型仪表盘与 AI 智能体，收录 19 款高密度工业图表卡片、决策流水线与核心看板基元。",
    descEn: "High-density industrial charts, AI reasoning thought chains, and core metric card primitives for data-heavy apps.",
    badge: "19 款图表",
    badgeEn: "19 Charts",
    icon: <BarChart2 className="h-4 w-4" />,
  },
  {
    id: "shadcnstore",
    title: "ShadcnStore",
    titleEn: "ShadcnStore",
    category: "system",
    categoryLabel: "营销与商业区块",
    categoryLabelEn: "Commercial Blocks",
    url: "/sites/shadcnstore",
    originUrl: "https://shadcnstore.com",
    desc: "覆盖 39 个细分业务类目的生产级区块库，涵盖现代 Bento 网格、定价对比表、增长指标与电商模块。",
    descEn: "Production-grade blocks across 39 niches: modern Bento grids, pricing tables, metric walls, and e-commerce modules.",
    badge: "39 类区块",
    badgeEn: "39 Categories",
    icon: <Store className="h-4 w-4" />,
  },
  {
    id: "refero",
    title: "Refero Styles",
    titleEn: "Refero Styles",
    category: "system",
    categoryLabel: "设计风格参考",
    categoryLabelEn: "Design Reference",
    url: "/sites/refero",
    originUrl: "https://styles.refero.design",
    desc: "顶尖产品真实风格提炼库，同屏对比 Linear、Geist、Apple、新粗野主义，支持导出 DESIGN.md 规范。",
    descEn: "Real-world design system norms: compare Linear, Geist, Apple, and Neo-Brutalism with instant DESIGN.md export.",
    badge: "9 大风格",
    badgeEn: "9 Design Styles",
    icon: <Palette className="h-4 w-4" />,
  },
  {
    id: "heroui",
    title: "HeroUI Pro",
    titleEn: "HeroUI Pro",
    category: "system",
    categoryLabel: "应用界面",
    categoryLabelEn: "Application UI",
    url: "/sites/heroui",
    originUrl: "https://heroui.pro",
    desc: "以超大圆角、柔和微光与 SaaS 团队应用为特色的界面库，提供完备的工作空间与配置面板组件。",
    descEn: "Large radiuses, soft glow, and team SaaS apps with complete workspace and configuration panels.",
    badge: "SaaS 界面",
    badgeEn: "SaaS UI",
    icon: <Cpu className="h-4 w-4" />,
  },
  {
    id: "beui",
    title: "beUI",
    titleEn: "beUI",
    category: "motion",
    categoryLabel: "微交互组件",
    categoryLabelEn: "Micro-interactions",
    url: "/sites/beui",
    originUrl: "https://beui.dev",
    desc: "基于 Motion 构建的交互组件库，提供打字机文本流、流光按钮、鼠标光斑跟随与交互式拖拽上传容器。",
    descEn: "Motion-powered micro-interactions: typewriter streams, border shine, mouse spotlights, and drag-drop upload boxes.",
    badge: "微交互",
    badgeEn: "Micro-UX",
    icon: <Wand2 className="h-4 w-4" />,
  },
  {
    id: "rareui",
    title: "RareUI",
    titleEn: "RareUI",
    category: "motion",
    categoryLabel: "创意与物理动效",
    categoryLabelEn: "Physics & Creative",
    url: "/sites/rareui",
    originUrl: "https://www.rareui.com",
    desc: "精选前沿网站中罕见的动效组件：流体光晕球、灵动控制岛、可展开文件夹与拟真物理微交互。",
    descEn: "Rare web animations: fluid glowing orbs, dynamic control islands, expandable folder cases, and physics springs.",
    badge: "物理动效",
    badgeEn: "Physics Motion",
    icon: <Compass className="h-4 w-4" />,
  },
  {
    id: "transitions",
    title: "Transitions.dev",
    titleEn: "Transitions.dev",
    category: "motion",
    categoryLabel: "视图过渡动效",
    categoryLabelEn: "View Transitions",
    url: "/sites/transitions",
    originUrl: "https://transitions.dev",
    desc: "专注于原生 View Transitions 与物理弹簧布局形变，提供丝滑的容器展开、列表入场与文本轮转。",
    descEn: "Native View Transitions and spring layout morphing for silky container expands, list entries, and text rotation.",
    badge: "视图过渡",
    badgeEn: "Transitions",
    icon: <Layers className="h-4 w-4" />,
  },
  {
    id: "beautifului",
    title: "BeautifulUI",
    titleEn: "BeautifulUI",
    category: "motion",
    categoryLabel: "精选视觉组件",
    categoryLabelEn: "Visual Components",
    url: "/sites/beautifului",
    originUrl: "https://www.beautifului.dev",
    desc: "注重高颜值与艺术质感的精选库：极光流光背景、微渐变高光徽章、磨砂拟态与 AI 协同卡片。",
    descEn: "Artistic quality components: aurora glow backgrounds, micro-gradient badges, frosted cards, and AI HITL review cards.",
    badge: "高质感",
    badgeEn: "High-End",
    icon: <Gem className="h-4 w-4" />,
  },
  {
    id: "21st",
    title: "21st.dev",
    titleEn: "21st.dev",
    category: "system",
    categoryLabel: "社区生态与模板",
    categoryLabelEn: "Community Ecosystem",
    url: "/sites/21st",
    originUrl: "https://21st.dev/community/components",
    desc: "全球设计工程师共享的现代微交互胶囊坞、合作伙伴墙与高奢毛玻璃整页模板。",
    descEn: "Modern community micro-interaction capsule dock, partner wall, and luxury glassmorphism templates.",
    badge: "社区创新",
    badgeEn: "Community",
    icon: <Layers className="h-4 w-4" />,
  },
  {
    id: "shadcnblocks",
    title: "Shadcnblocks",
    titleEn: "Shadcnblocks",
    category: "system",
    categoryLabel: "商业复合区块",
    categoryLabelEn: "Commercial Blocks",
    url: "/sites/shadcnblocks",
    originUrl: "https://www.shadcnblocks.com",
    desc: "专为 Next.js 打造的自动化补全过滤器、非对称 Hero 与整套 SaaS 页面模板。",
    descEn: "Next.js-tailored tag autocomplete filters, asymmetric hero showcases, and full SaaS landing page templates.",
    badge: "生产级区块",
    badgeEn: "Blocks",
    icon: <Store className="h-4 w-4" />,
  },
  {
    id: "shadcn-io",
    title: "shadcn.io",
    titleEn: "shadcn.io",
    category: "system",
    categoryLabel: "万能区块与安全",
    categoryLabelEn: "Universal Blocks",
    url: "/sites/shadcn-io",
    originUrl: "https://www.shadcn.io/blocks",
    desc: "收录 6000+ 生产级 UI Blocks，涵盖 2FA 安全二次验证、无障碍合规与 Solaris 纯白模板。",
    descEn: "6000+ production UI blocks including 2FA authentication, accessibility compliance, and Solaris pure-white templates.",
    badge: "6000+ Blocks",
    badgeEn: "6000+ Blocks",
    icon: <Layers className="h-4 w-4" />,
  },
  {
    id: "tailark",
    title: "Tailark",
    titleEn: "Tailark",
    category: "system",
    categoryLabel: "霓虹与科技营销",
    categoryLabelEn: "Tech Marketing",
    url: "/sites/tailark",
    originUrl: "https://tailark.com/blocks",
    desc: "拥有极高审美造诣的深色科技风营销区块，包含多层光晕 Hero 与 Bento 矩阵。",
    descEn: "Exquisite dark tech marketing blocks featuring multi-layer Gaussian blur glow heroes and Bento matrices.",
    badge: "科技营销",
    badgeEn: "Tech Marketing",
    icon: <Wand2 className="h-4 w-4" />,
  },
  {
    id: "shadcnspace",
    title: "shadcnspace",
    titleEn: "shadcnspace",
    category: "system",
    categoryLabel: "营销与看板",
    categoryLabelEn: "Marketing & Dashboards",
    url: "/sites/shadcnspace",
    originUrl: "https://shadcnspace.com",
    desc: "全景运营看板曲线与现代营销落地页复合区块套件，支持非对称 Bento 网格与深色控制台。",
    descEn: "Panoramic operations dashboard curves and marketing landing blocks with asymmetric Bento grids.",
    badge: "营销与看板",
    badgeEn: "Marketing & Dash",
    icon: <Box className="h-4 w-4" />,
  },
  {
    id: "veloraui",
    title: "Velora UI",
    titleEn: "Velora UI",
    category: "motion",
    categoryLabel: "AI 等待态交互",
    categoryLabelEn: "AI Waiting States",
    url: "/sites/veloraui",
    originUrl: "https://veloraui.vercel.app",
    desc: "为大模型等待时间设计的交互库：实时 Token/s 流速模拟与思维链展开轨迹。",
    descEn: "AI model response wait states: real-time Token stream simulations and collapsible thinking chain traces.",
    badge: "AI 交互",
    badgeEn: "AI Interaction",
    icon: <Cpu className="h-4 w-4" />,
  },
  {
    id: "motion-primitives",
    title: "Motion Primitives",
    titleEn: "Motion Primitives",
    category: "motion",
    categoryLabel: "Framer 动效基元",
    categoryLabelEn: "Framer Primitives",
    url: "/sites/motion-primitives",
    originUrl: "https://motion-primitives.com",
    desc: "基于 Framer Motion 的轻量级纯粹动效，包含字符逐字入场与连续光迹边框。",
    descEn: "Pure Framer Motion primitives: character-by-character text reveals and continuous border light trails.",
    badge: "Framer 基元",
    badgeEn: "Framer Primitives",
    icon: <Wand2 className="h-4 w-4" />,
  },
  {
    id: "skiper",
    title: "Skiper UI",
    titleEn: "Skiper UI",
    category: "motion",
    categoryLabel: "磁吸与3D陀螺仪",
    categoryLabelEn: "3D Gyroscope",
    url: "/sites/skiper",
    originUrl: "https://skiper-ui.com/components",
    desc: "注重鼠标物理互动的现代库，包含 3D 俯仰倾斜跟随与径向光斑卡片。",
    descEn: "Interactive mouse physics: 3D pitch/tilt perspective following and radial spotlight cards.",
    badge: "3D 物理",
    badgeEn: "3D Physics",
    icon: <Compass className="h-4 w-4" />,
  },
  {
    id: "eldora",
    title: "Eldora UI",
    titleEn: "Eldora UI",
    category: "system",
    categoryLabel: "真机外壳容器",
    categoryLabelEn: "Device Mockups",
    url: "/sites/eldora",
    originUrl: "https://www.eldoraui.site/docs/components",
    desc: "高拟真硬件设备外壳渲染组件，内置 Safari 浏览器与移动端高保真外框。",
    descEn: "High-fidelity hardware device containers with built-in Safari browser and mobile phone mockups.",
    badge: "设备外壳",
    badgeEn: "Device Mockup",
    icon: <Box className="h-4 w-4" />,
  },
  {
    id: "kibo",
    title: "Kibo UI",
    titleEn: "Kibo UI",
    category: "core",
    categoryLabel: "协同与生产力",
    categoryLabelEn: "Collaboration & Productivity",
    url: "/sites/kibo",
    originUrl: "https://www.kibo-ui.com/components/table",
    desc: "从协同多光标、头像堆叠到甘特图与看板的一站式团队生产力组件库。",
    descEn: "All-in-one productivity suite: multiplayer live cursors, stacked avatar groups, Gantt charts, and kanban boards.",
    badge: "协同生产力",
    badgeEn: "Productivity",
    icon: <BarChart2 className="h-4 w-4" />,
  },
  {
    id: "kokonut",
    title: "Kokonut UI",
    titleEn: "Kokonut UI",
    category: "motion",
    categoryLabel: "新质感与AI输入",
    categoryLabelEn: "AI Input & Glass",
    url: "/sites/kokonut",
    originUrl: "https://kokonutui.com",
    desc: "结合玻璃拟态、渐变光斑与现代 AI 提示词输入控制条的前沿组件套件。",
    descEn: "Glassmorphic AI prompt input bars, glowing gradient chips, and modern multi-model input controllers.",
    badge: "AI 输入条",
    badgeEn: "AI Prompt Bar",
    icon: <Gem className="h-4 w-4" />,
  },
  {
    id: "animate-ui",
    title: "Animate UI",
    titleEn: "Animate UI",
    category: "motion",
    categoryLabel: "微动效组件",
    categoryLabelEn: "Micro-motion",
    url: "/sites/animate-ui",
    originUrl: "https://animate-ui.com/docs/components",
    desc: "基于 Radix & Base UI 构建的高性能动效组件库，拥有粒子光晕与弹性交互。",
    descEn: "High-performance Radix & Base UI animation components with particle explosions and spring interactions.",
    badge: "粒子动效",
    badgeEn: "Particle Motion",
    icon: <Wand2 className="h-4 w-4" />,
  },
  {
    id: "origin-ui",
    title: "Origin UI",
    titleEn: "Origin UI",
    category: "core",
    categoryLabel: "Radix UI 工业风扩展",
    categoryLabelEn: "Radix UI Extension",
    url: "/sites/origin-ui",
    originUrl: "https://originui.com",
    desc: "基于 Radix UI 与 Tailwind CSS 打造的超高可访问性与极简工业风组件集合。",
    descEn: "Accessible minimalist industrial components built on Radix UI and Tailwind CSS.",
    badge: "Radix 扩展",
    badgeEn: "Radix UI",
    icon: <Box className="h-4 w-4" />,
  },
  {
    id: "coss",
    title: "Coss UI",
    titleEn: "Coss UI",
    category: "core",
    categoryLabel: "Base UI 官方开源架构",
    categoryLabelEn: "Base UI Design System",
    url: "/sites/coss",
    originUrl: "https://coss.com/ui",
    desc: "Cal.com 官方开源设计系统，基于 Base UI 无样式基元与 Tailwind CSS，构建三层工业架构。",
    descEn: "Cal.com open-source design system on Base UI and Tailwind CSS with 3-tier architecture.",
    badge: "Base UI 架构",
    badgeEn: "Base UI",
    icon: <Box className="h-4 w-4" />,
  },
  {
    id: "reui",
    title: "ReUI",
    titleEn: "ReUI",
    category: "system",
    categoryLabel: "企业级高阶组件",
    categoryLabelEn: "Enterprise Grid & Calendar",
    url: "/sites/reui",
    originUrl: "https://reui.io/components",
    desc: "专为企业中后台打造的高阶 Data Grid、列冻结、活动甘特图与事件日历库。",
    descEn: "High-level enterprise Data Grid, frozen columns, Gantt activity charts, and event calendar suites.",
    badge: "企业中后台",
    badgeEn: "Enterprise Grid",
    icon: <Grid className="h-4 w-4" />,
  },
  {
    id: "mynaui",
    title: "MynaUI",
    titleEn: "MynaUI",
    category: "core",
    categoryLabel: "Figma 像素级对齐",
    categoryLabelEn: "Figma Pixel-Aligned",
    url: "/sites/mynaui",
    originUrl: "https://mynaui.com",
    desc: "从 Figma 设计系统直出的高品质 Tailwind CSS/Radix UI 分段胶囊与原子基元。",
    descEn: "Figma design system direct outputs: pixel-grid aligned segmented capsule docks and atomic buttons.",
    badge: "Figma 对齐",
    badgeEn: "Figma Aligned",
    icon: <Palette className="h-4 w-4" />,
  },
  {
    id: "shadcn-charts",
    title: "shadcn/ui Charts",
    titleEn: "shadcn/ui Charts",
    category: "system",
    categoryLabel: "官方现代图表",
    categoryLabelEn: "Official Charts",
    url: "/sites/shadcn-charts",
    originUrl: "https://ui.shadcn.com/charts",
    desc: "基于 Recharts 与 Tailwind CSS 深度打磨的官方主题化现代数据可视化基元。",
    descEn: "Themed modern data visualization primitives built with Recharts and Tailwind CSS v4.",
    badge: "官方图表",
    badgeEn: "Official Charts",
    icon: <BarChart2 className="h-4 w-4" />,
  },
  {
    id: "shadcnstudio",
    title: "shadcnstudio.com",
    titleEn: "shadcnstudio.com",
    category: "system",
    categoryLabel: "深色商业套件",
    categoryLabelEn: "Dark Commercial Suite",
    url: "/sites/shadcnstudio",
    originUrl: "https://shadcnstudio.com/blocks",
    desc: "包含 1000+ 免费与 Pro 级的深色科技商业营销区块与阶梯定价对比表。",
    descEn: "1000+ free and Pro dark tech marketing blocks, social proof grids, and tiered pricing comparison tables.",
    badge: "深色商业",
    badgeEn: "Dark Suite",
    icon: <Store className="h-4 w-4" />,
  },
  {
    id: "uiarc",
    title: "Arc UI",
    titleEn: "Arc UI",
    category: "system",
    categoryLabel: "AI Agent 组件与区块",
    categoryLabelEn: "AI Agent & MCP Matrix",
    url: "/sites/uiarc",
    originUrl: "https://uiarc.dev",
    desc: "专为 Next.js 与 AI Agent (MCP) 打造的高颜值可交互动效组件与流程区块库。",
    descEn: "Next.js & AI Agent (MCP) animated components and multi-step workflow blocks.",
    badge: "AI Agent",
    badgeEn: "AI Agent",
    icon: <Cpu className="h-4 w-4" />,
  },
  {
    id: "bencho",
    title: "Bencho",
    titleEn: "Bencho",
    category: "motion",
    categoryLabel: "物理微交互试验场",
    categoryLabelEn: "Physics Micro-UX Lab",
    url: "/sites/bencho",
    originUrl: "https://bencho.dev",
    desc: "专注拟真物理动效与灵动微交互，包含 Dynamic Island 灵动胶囊与 Slosh 流体滑块。",
    descEn: "Realistic physics micro-interactions: Dynamic Island, Slosh fluid slider & magnetic selects.",
    badge: "物理动效",
    badgeEn: "Physics UX",
    icon: <Compass className="h-4 w-4" />,
  },
];

/**
 * 人工精修过的卡片（title/desc/icon 更有主张）。
 * 其余站点自动从 SITES_METADATA 补齐，避免新增源站后首页展示过期。
 */
const curatedSites: SiteCard[] = siteList;

const curatedIds = new Set(curatedSites.map((s) => s.id));

const autoSites: SiteCard[] = SITES_METADATA.filter((s) => !curatedIds.has(s.id)).map((s) => ({
  id: s.id,
  title: s.name,
  titleEn: s.name,
  category: s.category === "motion" ? "motion" : s.category === "core" ? "core" : "system",
  categoryLabel: s.badge,
  categoryLabelEn: s.badge,
  url: `/sites/${s.id}`,
  originUrl: s.url,
  desc: s.desc,
  descEn: s.desc,
  badge: `${s.itemsCount} 款`,
  badgeEn: `${s.itemsCount} items`,
  icon: <Layers className="h-4 w-4" />,
}));

const allSites: SiteCard[] = [...curatedSites, ...autoSites];

const TOTAL_ITEMS = REGISTRY_DATA.length;
const TOTAL_SITES = allSites.length;

// 行尾的计数标签若与分类文案重复（如「Motion Components / 50+ Motion」），就不再重复显示
function badgeAddsInfo(category: string, badge: string) {
  const cat = category.toLowerCase();
  return !badge
    .toLowerCase()
    .split(/[^a-z0-9+]+/)
    .filter((word) => word.length > 3)
    .some((word) => cat.includes(word));
}

const SPECIMEN_BARS = [38, 54, 44, 66, 58, 78, 62, 90, 72];

function Specimen() {
  return (
    <div className="flex flex-col overflow-hidden rounded-2xl border border-black/[0.08] bg-card dark:border-white/10">
      <div className="flex items-center justify-between border-b border-black/[0.08] px-4 py-2.5 dark:border-white/10">
        <span className="font-mono text-[12px] text-muted-foreground">specimen.html</span>
        <span className="flex items-center gap-1.5 text-[12px] text-muted-foreground">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
          live
        </span>
      </div>

      <div className="grid grid-cols-2 gap-px bg-black/[0.08] dark:bg-white/10">
        {/* Buttons */}
        <div className="flex flex-col gap-4 bg-card p-6">
          <span className="text-[12px] text-muted-foreground">Buttons</span>
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex h-8 items-center rounded-lg bg-foreground px-3 text-[13px] font-medium text-background">
              Install
            </span>
            <span className="inline-flex h-8 items-center rounded-lg border border-black/10 px-3 text-[13px] font-medium dark:border-white/15">
              Copy
            </span>
            <span className="inline-flex h-8 items-center gap-1 px-1 text-[13px] font-medium text-muted-foreground">
              Docs
              <ArrowUpRight className="h-3.5 w-3.5" />
            </span>
          </div>
        </div>

        {/* Field */}
        <div className="flex flex-col gap-4 bg-card p-6">
          <span className="text-[12px] text-muted-foreground">Field</span>
          <div className="flex h-9 items-center justify-between rounded-lg border border-black/10 px-3 dark:border-white/15">
            <span className="truncate font-mono text-[12px] text-muted-foreground">acme/dashboard</span>
            <span className="ml-2 shrink-0 rounded border border-black/10 px-1 font-mono text-[11px] text-muted-foreground dark:border-white/15">
              ⌘K
            </span>
          </div>
          <div className="flex items-center justify-between text-[12px] text-muted-foreground">
            <span>Type any component</span>
            <span className="flex h-4 w-7 items-center rounded-full bg-foreground/15 p-0.5">
              <span className="ml-auto h-3 w-3 rounded-full bg-foreground" />
            </span>
          </div>
        </div>

        {/* Chart */}
        <div className="flex flex-col gap-4 bg-card p-6">
          <div className="flex items-baseline justify-between">
            <span className="text-[12px] text-muted-foreground">Renders / day</span>
            <span className="font-mono text-[13px] tabular-nums">12,480</span>
          </div>
          <div className="flex h-[120px] items-end gap-1.5">
            {SPECIMEN_BARS.map((h, i) => (
              <span
                key={i}
                style={{ height: `${h}%` }}
                className="w-full rounded-sm bg-foreground/80 last:bg-foreground"
              />
            ))}
          </div>
        </div>

        {/* Counts */}
        <div className="flex flex-col gap-4 bg-card p-6">
          <span className="text-[12px] text-muted-foreground">Index</span>
          <dl className="space-y-2">
            <div className="flex items-baseline justify-between border-b border-black/[0.06] pb-1.5 dark:border-white/10">
              <dt className="text-[12px] text-muted-foreground">Libraries</dt>
              <dd className="font-mono text-[13px] tabular-nums">{TOTAL_SITES}</dd>
            </div>
            <div className="flex items-baseline justify-between border-b border-black/[0.06] pb-1.5 dark:border-white/10">
              <dt className="text-[12px] text-muted-foreground">Components</dt>
              <dd className="font-mono text-[13px] tabular-nums">
                {TOTAL_ITEMS.toLocaleString("en-US")}
              </dd>
            </div>
            <div className="flex items-baseline justify-between">
              <dt className="text-[12px] text-muted-foreground">Page jumps</dt>
              <dd className="font-mono text-[13px] tabular-nums">0</dd>
            </div>
          </dl>
        </div>
      </div>
    </div>
  );
}

export default function HomeHubPage() {
  const { isEn, t } = useI18n();
  const [filter, setFilter] = useState<"all" | "motion" | "system" | "core">("all");

  const filteredSites = allSites.filter((site) => {
    if (filter === "all") return true;
    return site.category === filter;
  });

  const tabs = [
    { key: "all" as const, label: t("home.tabAll"), count: allSites.length },
    { key: "motion" as const, label: t("home.tabMotion"), count: allSites.filter((s) => s.category === "motion").length },
    { key: "system" as const, label: t("home.tabSystem"), count: allSites.filter((s) => s.category === "system").length },
    { key: "core" as const, label: t("home.tabCore"), count: allSites.filter((s) => s.category === "core").length },
  ];

  return (
    <div className="w-full">
      {/* Hero */}
      <section className="border-b border-black/[0.07] dark:border-white/10">
        <div className="mx-auto w-full max-w-[1280px] px-6 md:px-10">
          <div className="grid min-h-[calc(100svh_-_57px)] grid-cols-1 items-center gap-12 py-14 md:min-h-0 md:py-20 lg:min-h-[calc(100svh_-_57px)] lg:grid-cols-12 lg:gap-12 lg:py-16">
            <div className="flex flex-col justify-center lg:col-span-6">
              <p className="m-enter flex items-center gap-2 text-[13px] text-muted-foreground">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                {t("home.badge")}
              </p>

              <h1 className="m-enter mt-6 text-[clamp(2.25rem,3.4vw,3.75rem)] leading-[1.04] font-medium tracking-[-0.04em] text-balance [animation-delay:60ms]">
                {t("home.title")}
              </h1>

              <p className="m-enter mt-6 max-w-[46ch] text-[17px] leading-[1.7] text-muted-foreground [animation-delay:120ms]">
                {t("home.desc")}
              </p>

              <div className="m-enter mt-9 flex flex-col gap-3 sm:flex-row sm:items-center [animation-delay:180ms]">
                <Link
                  href="/gallery"
                  className="group inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-foreground px-5 text-[15px] font-medium text-background transition-colors hover:bg-foreground/90 active:translate-y-px"
                >
                  <span>{t("home.ctaGallery")}</span>
                  <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                </Link>
                <Link
                  href="/shadcn"
                  className="inline-flex h-11 items-center justify-center gap-2 rounded-lg border border-black/10 px-5 text-[15px] font-medium transition-colors hover:border-black/25 hover:bg-muted/60 active:translate-y-px dark:border-white/15 dark:hover:border-white/30"
                >
                  <Box className="h-4 w-4" />
                  <span>{t("home.ctaOfficial")}</span>
                </Link>
              </div>

              <dl className="m-enter mt-14 grid max-w-md grid-cols-3 gap-6 border-t border-black/[0.08] pt-6 [animation-delay:240ms] dark:border-white/10">
                {[
                  { label: t("home.factLibraries"), value: String(TOTAL_SITES) },
                  { label: t("home.factItems"), value: TOTAL_ITEMS.toLocaleString("en-US") },
                  { label: t("home.factLive"), value: t("home.factLiveValue") },
                ].map((fact) => (
                  <div key={fact.label}>
                    <dd className="font-mono text-[15px] tabular-nums">{fact.value}</dd>
                    <dt className="mt-1 text-[13px] text-muted-foreground">{fact.label}</dt>
                  </div>
                ))}
              </dl>
            </div>

            <div className="m-enter hidden w-full items-center lg:col-span-6 lg:flex [animation-delay:120ms]">
              <div className="w-full">
                <Specimen />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Directory */}
      <section id="directory" className="mx-auto w-full max-w-[1280px] px-6 md:px-10">
        <div className="flex flex-col gap-6 pt-16 lg:flex-row lg:items-end lg:justify-between md:pt-20">
          <div>
            <p className="text-[13px] text-muted-foreground">{t("home.directoryLabel")}</p>
            <h2 className="mt-2 text-[clamp(1.75rem,3vw,2.75rem)] leading-[1.1] font-medium tracking-[-0.03em]">
              {t("home.directoryTitle")}
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pb-px">
            {tabs.map((tab) => {
              const active = filter === tab.key;
              return (
                <button
                  key={tab.key}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setFilter(tab.key)}
                  className={`relative -mb-px shrink-0 border-b-2 pb-3 text-[13px] font-medium whitespace-nowrap transition-colors ${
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

        <div className="mt-10 grid grid-cols-1 gap-x-10 sm:grid-cols-2 xl:grid-cols-3">
          {filteredSites.map((site) => {
            const categoryLabel = isEn ? site.categoryLabelEn : site.categoryLabel;
            const badgeLabel = isEn ? site.badgeEn : site.badge;
            return (
            <div
              key={site.id}
              className="group relative flex flex-col border-t border-black/[0.08] py-7 transition-colors hover:border-foreground/25 dark:border-white/10"
            >
              <div className="flex items-start gap-2.5">
                <span className="mt-1 shrink-0 text-muted-foreground/70 transition-colors group-hover:text-foreground">
                  {site.icon}
                </span>
                <h3 className="text-[17px] leading-[1.35] font-medium tracking-[-0.01em] text-pretty">
                  <Link
                    href={site.url}
                    className="outline-none after:absolute after:inset-0 after:content-[''] focus-visible:underline focus-visible:decoration-2 focus-visible:underline-offset-4 group-hover:underline group-hover:decoration-1 group-hover:underline-offset-4"
                  >
                    {isEn ? site.titleEn : site.title}
                  </Link>
                </h3>
              </div>

              <p className="mt-3 line-clamp-2 text-[16px] leading-[1.6] text-muted-foreground">
                {isEn ? site.descEn : site.desc}
              </p>

              <div className="mt-auto flex items-center justify-between gap-3 pt-5">
                <span className="flex min-w-0 items-center gap-2 text-[13px] text-muted-foreground/80">
                  <span className="truncate">{categoryLabel}</span>
                  {badgeAddsInfo(categoryLabel, badgeLabel) && (
                    <>
                      <span aria-hidden className="text-muted-foreground/30">
                        /
                      </span>
                      <span className="shrink-0 font-mono text-[12px] tabular-nums">
                        {badgeLabel}
                      </span>
                    </>
                  )}
                </span>
                <a
                  href={site.originUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="relative z-10 inline-flex items-center gap-1 text-[13px] text-muted-foreground transition-colors hover:text-foreground"
                >
                  <span>{t("home.officialSite")}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
            );
          })}
        </div>

        <div className="mt-4 flex items-center justify-between border-t border-black/[0.08] py-6 text-[13px] text-muted-foreground dark:border-white/10">
          <span className="font-mono tabular-nums">
            {t("home.showing").replace("{count}", String(filteredSites.length))}
          </span>
          <Link href="/gallery" className="group inline-flex items-center gap-1 hover:text-foreground">
            <span>{t("home.ctaGallery")}</span>
            <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
          </Link>
        </div>
      </section>

      <div className="h-16 md:h-24" />
    </div>
  );
}
