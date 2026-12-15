import type { RegistryItem } from "@/data/components-registry";
import { hasRealLivePreview } from "@/data/live-preview-keys";
import { getAiRelevanceScore, isAiAgentItem } from "@/lib/ai-prompt";

export type TaxonomyId =
  | "navigation"
  | "ai"
  | "buttons"
  | "forms"
  | "cards"
  | "data"
  | "overlay"
  | "hero"
  | "commerce"
  | "text-fx"
  | "backgrounds"
  | "layouts";

export interface TaxonomyCategory {
  id: TaxonomyId;
  label: string;
  labelEn: string;
  desc: string;
  descEn: string;
  examples: string[];
  match: (item: RegistryItem) => boolean;
  rank?: (item: RegistryItem) => number;
}

function haystackPrimary(item: RegistryItem): string {
  return `${item.id} ${item.name} ${item.nameCn} ${item.tags.join(" ")}`.toLowerCase();
}

function haystackFull(item: RegistryItem): string {
  return `${item.id} ${item.name} ${item.nameCn} ${item.description} ${item.tags.join(" ")}`.toLowerCase();
}

export const COMPONENT_TAXONOMY: TaxonomyCategory[] = [
  {
    id: "navigation",
    label: "导航与菜单",
    labelEn: "Navigation & Menus",
    desc: "导航栏、侧边栏、页脚、Dock 坞、面包屑、标签页、分页与 ⌘K 命令面板。",
    descEn: "Navbars, sidebars, headers, footers, macOS docks, tabs, breadcrumbs, pagination, and ⌘K command menus.",
    examples: ["Navbar", "Sidebar", "Dock", "Tabs", "Command ⌘K"],
    match: (item) => {
      const idName = `${item.id} ${item.name} ${item.nameCn}`.toLowerCase();
      // Exclude non-navigation false positives (e.g. Lamp Header, Dynamic Island, FAQ Tabs, Number Stepper)
      if (/\b(lamp|dynamic[\s-]?island|faq|accordion|adaptive[\s-]?stepper|pricing|hero|spotlight|globe|meteor)\b/.test(idName)) {
        return false;
      }
      return /\b(nav|navbar|navigation|sidebar|footer|breadcrumb|menu|menubar|dock|tabs|pagination|command|dropdown[\s-]?menu|context[\s-]?menu)\b|导航|菜单|侧边栏|页脚|标签页|分页|胶囊坞/.test(
        idName
      );
    },
    rank: (item) => {
      const p = `${item.id} ${item.name}`.toLowerCase();
      if (/\b(navbar|navigation|sidebar|dock)\b/.test(p)) return 100;
      if (/\b(menubar|menu|command|breadcrumb|tabs|pagination|footer)\b/.test(p)) return 60;
      return 20;
    },
  },
  {
    id: "ai",
    label: "AI 与智能体",
    labelEn: "AI & Agent UI",
    desc: "Prompt 输入框、流式输出、思维链、引用来源、HITL 审批卡、语音球与 Token 监控。",
    descEn: "Prompt bars, streaming responses, reasoning chains, citations, HITL approvals, voice orbs, and token monitors.",
    examples: ["Prompt Input", "Streaming", "Thinking Chain", "Citations", "Voice Orb"],
    match: (item) => isAiAgentItem(item),
    rank: (item) => getAiRelevanceScore(item),
  },
  {
    id: "buttons",
    label: "按钮与开关",
    labelEn: "Buttons & Toggles",
    desc: "语义按钮、流光/磁吸/涟漪微交互按钮、按钮组、开关、切换组与徽章标签。",
    descEn: "Semantic buttons, shimmer/magnetic/ripple CTA buttons, button groups, switches, toggles, and badges.",
    examples: ["Button", "Shimmer Button", "Switch", "Toggle", "Badge"],
    match: (item) =>
      /\b(button|btn|toggle|switch|badge|chip|pill|fab|reaction)\b|按钮|开关|徽章|标签/.test(
        haystackPrimary(item)
      ),
    rank: (item) => (/\b(button|btn)\b/.test(haystackPrimary(item)) ? 100 : 50),
  },
  {
    id: "forms",
    label: "表单与认证",
    labelEn: "Forms & Auth",
    desc: "输入框、选择器、OTP 验证码、日期选择、滑块、拖拽上传与登录/注册认证区块。",
    descEn: "Inputs, selects, OTP fields, date pickers, sliders, drag-drop uploaders, comboboxes, and login/auth flows.",
    examples: ["Input", "Select", "OTP", "DatePicker", "File Upload", "Auth"],
    match: (item) =>
      /\b(input|form|select|checkbox|radio|slider|otp|upload|dropzone|date|picker|textarea|field|combobox|search|auth|login|signup|signin|2fa|password)\b|表单|输入|选择|上传|登录|认证|验证/.test(
        haystackPrimary(item)
      ),
  },
  {
    id: "cards",
    label: "卡片与 Bento 网格",
    labelEn: "Cards & Bento Grids",
    desc: "Bento 便当盒网格、光斑/3D/翻转/悬浮卡片、手风琴、轮播与可展开文件夹。",
    descEn: "Bento grids, spotlight/3D/tilt/pin cards, accordions, carousels, expandable folders, and stacks.",
    examples: ["Bento Grid", "Spotlight Card", "3D Pin", "Accordion", "Carousel"],
    match: (item) =>
      /\b(card|bento|masonry|accordion|collapsible|carousel|stack|folder|spotlight|tilt|pin|hover[\s-]?effect)\b|便当|手风琴|轮播|文件夹|图钉|卡片/.test(
        haystackPrimary(item)
      ),
    rank: (item) => (/\b(bento|spotlight|3d|pin|card)\b/.test(haystackPrimary(item)) ? 90 : 40),
  },
  {
    id: "data",
    label: "图表与数据看板",
    labelEn: "Charts & Data Display",
    desc: "折线/柱状/面积/饼图、高阶数据表格、KPI 指标卡、日历、时间轴与进度条。",
    descEn: "Area/bar/line/pie charts, data tables, KPI metrics, calendars, audit timelines, sparklines, and progress bars.",
    examples: ["Charts", "DataTable", "KPI Card", "Timeline", "Calendar"],
    match: (item) =>
      /\b(chart|graph|table|datatable|kpi|metric|stat|stats|analytics|dashboard|calendar|timeline|sparkline|progress|gauge|radar|bar[\s-]?chart|area[\s-]?chart|line[\s-]?chart|pie[\s-]?chart)\b|图表|表格|仪表盘|看板|指标|统计|日历|时间轴|进度/.test(
        haystackPrimary(item)
      ),
  },
  {
    id: "overlay",
    label: "浮层与反馈",
    labelEn: "Overlays & Feedback",
    desc: "弹窗、确认框、侧边抽屉、Popover、Tooltip、Toast 通知、告警与骨架屏。",
    descEn: "Dialogs, modals, drawers, sheets, popovers, tooltips, dropdowns, toasts, alerts, spinners, and skeletons.",
    examples: ["Dialog", "Drawer", "Popover", "Tooltip", "Toast", "Alert"],
    match: (item) =>
      /\b(dialog|modal|drawer|sheet|popover|tooltip|hover[\s-]?card|dropdown|context[\s-]?menu|alert|toast|notification|skeleton|spinner|empty|snackbar|banner)\b|弹窗|抽屉|提示|通知|告警|骨架|加载/.test(
        haystackPrimary(item)
      ),
  },
  {
    id: "hero",
    label: "首屏与营销区块",
    labelEn: "Hero & Marketing",
    desc: "高转化 Hero 首屏、合作伙伴跑马灯、特性矩阵、CTA 转化条与视频演示区块。",
    descEn: "High-conversion hero sections, marquee logo walls, feature showcases, CTA banners, and product demos.",
    examples: ["Hero", "Marquee", "Feature Matrix", "CTA", "Logo Cloud"],
    match: (item) =>
      /\b(hero|landing|cta|marquee|logo[\s-]?cloud|feature|features|showcase|partner|announcement|waitlist)\b|首屏|跑马灯|落地页|营销|特性/.test(
        haystackPrimary(item)
      ),
  },
  {
    id: "commerce",
    label: "定价与商业区块",
    labelEn: "Pricing & Commerce",
    desc: "SaaS 定价对比表、购物车抽屉、结账流程、商品展示、用户评价墙与 FAQ 问答。",
    descEn: "SaaS pricing tables, checkout flows, shopping carts, product cards, testimonials, and FAQ sections.",
    examples: ["Pricing Table", "Cart Drawer", "Checkout", "Testimonials", "FAQ"],
    match: (item) =>
      /\b(pricing|checkout|cart|product|shop|ecommerce|invoice|billing|payment|plan|testimonial|testimonials|faq|review)\b|定价|电商|购物车|支付|结账|商品|评价|问答/.test(
        haystackPrimary(item)
      ),
  },
  {
    id: "text-fx",
    label: "文本与数字动效",
    labelEn: "Text & Number Motion",
    desc: "打字机、逐字显现、文本轮转、里程表数字滚动、故障/模糊文字与排版规范。",
    descEn: "Typewriters, text reveals, word rotators, odometer number tickers, morphing text, and typography.",
    examples: ["Typewriter", "Number Ticker", "Word Rotate", "Text Reveal", "Typography"],
    match: (item) =>
      /\b(text|typewriter|typing|word|number|ticker|counter|odometer|scramble|flip|morph|glitch|typography|heading|letter|hyper[\s-]?text)\b|文本|打字机|数字|文字|排版|轮转/.test(
        haystackPrimary(item)
      ),
  },
  {
    id: "backgrounds",
    label: "背景与光效 VFX",
    labelEn: "Backgrounds & VFX",
    desc: "节点光束、流光边框、星空粒子、流星雨、极光渐变、复古网格、点阵地球与聚光神灯。",
    descEn: "Animated beams, border beams, sparkles, particles, meteors, aurora glows, retro grids, globes, and lamp spotlights.",
    examples: ["Animated Beam", "Border Beam", "Particles", "Aurora", "Globe", "Lamp"],
    match: (item) =>
      /\b(background|beam|beams|particle|particles|meteor|meteors|aurora|grid[\s-]?pattern|dot[\s-]?pattern|ripple|globe|vortex|lamp|sparkles|shader|glow|border[\s-]?beam|shine|orbit|warp|confetti|flickering)\b|背景|粒子|极光|光束|流光|星空|流星|地球|神灯/.test(
        haystackPrimary(item)
      ),
  },
  {
    id: "layouts",
    label: "整页模板与布局",
    labelEn: "Layouts & Templates",
    desc: "完整 SaaS 页面模板、可拖拽分屏面板、工作台骨架、滚动区与文档布局。",
    descEn: "Full-page templates, resizable split panels, SaaS workspaces, scroll areas, and application shells.",
    examples: ["SaaS Template", "Resizable", "Workspace", "Dashboard Shell"],
    match: (item) =>
      item.category === "template" ||
      /\b(template|layout|resizable|workspace|shell|split|scroll[\s-]?area|aspect[\s-]?ratio|separator)\b|模板|布局|分屏|工作空间/.test(
        haystackFull(item)
      ),
  },
];

export function getTaxonomyById(id: string | null): TaxonomyCategory | undefined {
  if (!id) return undefined;
  return COMPONENT_TAXONOMY.find((c) => c.id === id);
}

export function getItemsForTaxonomy(
  items: RegistryItem[],
  category: TaxonomyCategory
): RegistryItem[] {
  const matched = items.filter(category.match);
  return [...matched].sort((a, b) => {
    const liveDiff = (hasRealLivePreview(b.componentKey) ? 1 : 0) - (hasRealLivePreview(a.componentKey) ? 1 : 0);
    if (liveDiff !== 0) return liveDiff;
    if (category.rank) return category.rank(b) - category.rank(a);
    return 0;
  });
}
