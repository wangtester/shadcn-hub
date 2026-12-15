import type { RegistryItem } from "@/data/components-registry";
import { hasRealLivePreview, isBespokeLivePreview } from "@/data/live-preview-keys";
import { getAiRelevanceScore } from "@/lib/ai-prompt";

export type TaxonomyId =
  | "navigation"
  | "ai"
  | "buttons"
  | "forms"
  | "auth"
  | "cards"
  | "charts"
  | "tables-boards"
  | "overlay"
  | "hero"
  | "commerce"
  | "text-fx"
  | "backgrounds"
  | "media-device"
  | "templates";

export interface TaxonomySubType {
  id: string;
  label: string;
  labelEn: string;
  match: (item: RegistryItem) => boolean;
}

export interface TaxonomyCategory {
  id: TaxonomyId;
  label: string;
  labelEn: string;
  desc: string;
  descEn: string;
  examples: string[];
  subTypes?: TaxonomySubType[];
  match: (item: RegistryItem) => boolean;
  rank?: (item: RegistryItem) => number;
}

function idNameText(item: RegistryItem): string {
  return `${item.id} ${item.name}`.toLowerCase();
}

function idNameCnText(item: RegistryItem): string {
  return `${item.id} ${item.name} ${item.nameCn}`.toLowerCase();
}

/**
 * Explicit manual verification map for genuine interactive components whose names
 * could otherwise be ambiguous across regexes. Guarantees 100% accurate placement.
 */
const VERIFIED_CATEGORY_OVERRIDE: Record<string, TaxonomyId> = {
  // Navigation & Menus (strictly verified)
  "shadcn-io-admin-navbar": "navigation",
  "mynaui-segmented-nav": "navigation",
  "panelo-sidebars-3": "navigation",
  "panelo-sidebars-4": "navigation",
  "magicui-dock": "navigation",
  "21st-dock-capsule": "navigation",
  "bencho-morph-dock": "navigation",
  "shadcn-tabs": "navigation",
  "coss-segmented-control": "navigation",
  "motion-animated-bg": "navigation",
  "shadcn-command": "navigation",
  "shadcn-io-command-accounts": "navigation",
  "beui-command-palette": "navigation",
  "coss-command-menu": "navigation",
  "bencho-radial-menu": "navigation",
  "coss-dropdown-atomic": "navigation",
  "kokonut-profile-dropdown": "navigation",

  // AI & Agent UI (strictly verified)
  "kokonut-ai-prompt-input": "ai",
  "beui-voice-orb": "ai",
  "beui-agent-approval-card": "ai",
  "uiarc-agent-console": "ai",
  "panelo-elements-1": "ai",
  "panelo-elements-2": "ai",
  "shadcn-io-checker": "ai",

  // Non-navigation items explicitly pinned to their true categories
  "aceternity-lamp": "backgrounds",
  "aceternity-lamp-effect": "backgrounds",
  "aceternity-tracing-beam": "backgrounds",
  "beui-dynamic-island": "media-device",
  "bencho-dynamic-island": "media-device",
  "bencho-flight-island": "media-device",
  "bencho-music-island": "media-device",
  "bencho-call-island": "media-device",
  "beui-adaptive-stepper": "forms",
  "coss-stepper": "forms",
  "shadcnblocks-faq-accordion": "commerce",
  "eldora-dock-text": "text-fx",
  "magicui-scroll-progress": "backgrounds",
  "magicui-file-tree": "media-device",
  "magicui-terminal": "media-device",
  "magicui-code-comparison": "media-device",
  "magicui-tweet-card": "cards",
  "magicui-hero-video-dialog": "hero",
  "magicui-animated-theme-toggler": "buttons",
  "magicui-cool-mode": "backgrounds",
  "magicui-pointer": "media-device",
  "magicui-smooth-cursor": "media-device",
  "magicui-progressive-blur": "backgrounds",
  "magicui-backlight": "backgrounds",
  "magicui-blur-fade": "text-fx",
  "magicui-scroll-based-velocity": "text-fx",
  "magicui-animated-list": "cards",
  "magicui-animated-circular-progress-bar": "charts",
  "magicui-dotted-map": "charts",
  "magicui-avatar-circles": "media-device",
  "magicui-icon-cloud": "backgrounds",
  "magicui-glare-hover": "cards",
  "beui-action-swap": "buttons",
  "uiarc-action-group": "buttons",
  "coss-filter-pills": "forms",
  "uiarc-triage-flow": "templates",
  "shadcnstore-saas-onboarding": "templates",
  "refero-linear": "templates",
  "refero-geist": "templates",
  "bencho-pro-workspace": "templates",
  "panelo-settings-1": "templates",
};

const NAV_EXCLUSIONS =
  /\b(lamp|dynamic[\s-]?island|flight[\s-]?island|music[\s-]?island|call[\s-]?island|faq|accordion|adaptive[\s-]?stepper|wizard[\s-]?stepper|pricing|hero|spotlight|globe|meteor|dock[\s-]?text|command[\s-]?center|card[\s-]?headers?|section[\s-]?headers?|chat[\s-]?header)\b/;

function matchNavigationStrict(item: RegistryItem): boolean {
  if (item.siteId === "refero") return false;
  const s = idNameText(item);
  if (NAV_EXCLUSIONS.test(s)) return false;
  return /\b(navbar|navbars|nav[\s-]?bar|navigation[\s-]?menu|navigation[\s-]?pill|segmented[\s-]?nav|topbar|topbars|top[\s-]?bar|scroll[\s-]?header|app[\s-]?headers?|dashboard[\s-]?header|sidebar|sidebars|preview[\s-]?rail|nav[\s-]?rail|breadcrumb|breadcrumbs|menubar|pagination|command[\s-]?palette|command[\s-]?menu|command[\s-]?bar|dropdown|dropdown[\s-]?menu|context[\s-]?menu|radial[\s-]?menu|radial[\s-]?nav|action[\s-]?menu|profile[\s-]?dropdown|dropdown[\s-]?atomic|segmented[\s-]?control|footer|footers|dock|tabs|tab[\s-]?bar|floating[\s-]?toc|scrollspy)\b|\b(nav|command|menu)\b|^mynaui-header\b/.test(
    s
  );
}

export const COMPONENT_TAXONOMY: TaxonomyCategory[] = [
  {
    id: "navigation",
    label: "导航与菜单",
    labelEn: "Navigation & Menus",
    desc: "顶部导航栏、侧边栏、Dock 交互坞、标签页、⌘K 命令面板、下拉/右键菜单、面包屑与分页。",
    descEn: "Navbars, sidebars, macOS docks, segmented tabs, ⌘K command palettes, dropdown/context menus, breadcrumbs, and footers.",
    examples: ["Navbar", "Sidebar", "Dock", "Tabs", "Command ⌘K", "Breadcrumb"],
    subTypes: [
      {
        id: "navbar",
        label: "顶部导航栏",
        labelEn: "Navbar",
        match: (i) =>
          /\b(navbar|navbars|nav[\s-]?bar|navigation[\s-]?menu|navigation[\s-]?pill|segmented[\s-]?nav|radial[\s-]?nav|topbar|topbars|top[\s-]?bar|scroll[\s-]?header|app[\s-]?headers?|dashboard[\s-]?header)\b|^mynaui-header\b/.test(
            idNameText(i)
          ),
      },
      {
        id: "sidebar",
        label: "侧边栏",
        labelEn: "Sidebar",
        match: (i) => /\b(sidebar|sidebars|preview[\s-]?rail|nav[\s-]?rail|floating[\s-]?toc|scrollspy)\b/.test(idNameText(i)),
      },
      {
        id: "dock",
        label: "Dock 坞",
        labelEn: "Dock",
        match: (i) => /\bdock\b/.test(idNameText(i)) && !/dock[\s-]?text/.test(idNameText(i)),
      },
      {
        id: "tabs",
        label: "标签页 Tabs",
        labelEn: "Tabs",
        match: (i) => /\b(tabs|tab[\s-]?bar|segmented[\s-]?control|animated[\s-]?bg)\b/.test(idNameText(i)),
      },
      {
        id: "command",
        label: "命令面板 ⌘K",
        labelEn: "Command ⌘K",
        match: (i) => /\bcommand\b/.test(idNameText(i)),
      },
      {
        id: "menu",
        label: "下拉与菜单",
        labelEn: "Menus",
        match: (i) => /\b(menubar|dropdown|context[\s-]?menu|radial[\s-]?menu|bloom[\s-]?menu|action[\s-]?menu|base[\s-]?menu)\b/.test(idNameText(i)),
      },
      {
        id: "breadcrumb-pagination",
        label: "面包屑 & 分页",
        labelEn: "Breadcrumb & Pagination",
        match: (i) => /\b(breadcrumb|pagination)\b/.test(idNameText(i)),
      },
      {
        id: "footer",
        label: "页脚 Footer",
        labelEn: "Footer",
        match: (i) => /\bfooter\b/.test(idNameText(i)),
      },
    ],
    match: (item) => {
      if (VERIFIED_CATEGORY_OVERRIDE[item.id]) return VERIFIED_CATEGORY_OVERRIDE[item.id] === "navigation";
      return matchNavigationStrict(item);
    },
    rank: (item) => {
      const p = idNameText(item);
      if (/\b(navbar|navbars|navigation|topbar|topbars|scroll[\s-]?header|app[\s-]?headers?|dashboard[\s-]?header|sidebar|sidebars)\b|^mynaui-header\b/.test(p)) return 100;
      if (/\b(dock|tabs|tab[\s-]?bar|segmented|floating[\s-]?toc|scrollspy|preview[\s-]?rail)\b/.test(p)) return 80;
      if (/\b(command|menubar|dropdown|menu)\b/.test(p)) return 60;
      return 30;
    },
  },
  {
    id: "ai",
    label: "AI 与智能体",
    labelEn: "AI & Agent UI",
    desc: "AI 提示词输入框、流式输出、思维链、引用来源、人机协同审批卡、语音球与 Agent 控制台。",
    descEn: "AI prompt inputs, streaming responses, thinking chains, citations, HITL approval cards, voice orbs, and agent consoles.",
    examples: ["Prompt Input", "Streaming", "Thinking Chain", "HITL Card", "Voice Orb"],
    match: (item) => {
      if (VERIFIED_CATEGORY_OVERRIDE[item.id]) return VERIFIED_CATEGORY_OVERRIDE[item.id] === "ai";
      const s = idNameText(item);
      return /\b(ai|agent|agentic|prompt|prompts|composer|chat|chatbot|thinking|reasoning|thought[\s-]?chain|hitl|citation|citations|streaming|stream|voice|speech|orb|token|tokens|copilot|assistant|llm|rag|bubble|message|messages|tool[\s-]?(approval|call|result|use)|model[\s-]?(picker|selector|switcher)|approval|artifact|artifacts|context[\s-]?window|memory|mcp|workflow|branch[\s-]?switcher)\b/.test(
        s
      );
    },
    rank: (item) => getAiRelevanceScore(item),
  },
  {
    id: "buttons",
    label: "按钮与开关",
    labelEn: "Buttons & Toggles",
    desc: "语义按钮、流光/彩虹/涟漪/弹性微交互按钮、动作组、开关、主题切换与状态徽章。",
    descEn: "Semantic buttons, shimmer/rainbow/ripple/elastic CTA buttons, action groups, switches, theme togglers, and status badges.",
    examples: ["Button", "Shimmer Button", "Liquid Toggle", "Switch", "Status Badge"],
    match: (item) => {
      if (VERIFIED_CATEGORY_OVERRIDE[item.id]) return VERIFIED_CATEGORY_OVERRIDE[item.id] === "buttons";
      const s = idNameText(item);
      if (/\b(navbar|sidebar|footer)\b/.test(s)) return false;
      return /\b(button|buttons|btn|toggle|toggles|toggler|switch|switches|badge|badges|pill|pills|chip|chips|kbd|shortcut|action[\s-]?group|action[\s-]?swap|action[\s-]?bar|hold[\s-]?to|slide[\s-]?to|copy|share|like|bookmark|reaction|reactions|fab)\b/.test(
        s
      );
    },
    rank: (item) => (/\b(button|btn)\b/.test(idNameText(item)) ? 100 : 50),
  },
  {
    id: "forms",
    label: "表单与选择器",
    labelEn: "Forms & Inputs",
    desc: "输入框、自动补全、搜索条、富文本、选择器、滑块、OTP 验证码、日期/颜色选择器与文件上传。",
    descEn: "Inputs, autocomplete, search bars, rich textareas, selects, sliders, OTP inputs, date/color pickers, and file uploaders.",
    examples: ["Input", "Autocomplete", "Slider", "OTP Input", "Date Picker", "File Upload"],
    match: (item) => {
      if (VERIFIED_CATEGORY_OVERRIDE[item.id]) return VERIFIED_CATEGORY_OVERRIDE[item.id] === "forms";
      const s = idNameText(item);
      if (/\b(navbar|sidebar|footer)\b/.test(s)) return false;
      return /\b(input|inputs|form|forms|select|selects|checkbox|checkboxes|radio|radios|slider|sliders|otp|pin[\s-]?input|upload|dropzone|picker|pickers|date|time[\s-]?picker|color[\s-]?selector|textarea|field|fields|combobox|search|autocomplete|stepper|filter|filters|rating|ratings|stars|mention|attachment|attachments|number[\s-]?field|currency|phone|signature|label|csv[\s-]?import|questionnaire|survey)\b/.test(
        s
      );
    },
  },
  {
    id: "auth",
    label: "登录与安全认证",
    labelEn: "Auth & Security",
    desc: "登录页、注册流程、2FA 二次验证、密码强度检测、API Token 管理与 RBAC 权限矩阵。",
    descEn: "Login & sign-up flows, 2FA security, locked account states, password strength meters, API tokens, and RBAC matrices.",
    examples: ["Login", "Sign Up", "2FA Security", "Password Strength", "RBAC"],
    match: (item) => {
      if (VERIFIED_CATEGORY_OVERRIDE[item.id]) return VERIFIED_CATEGORY_OVERRIDE[item.id] === "auth";
      const s = idNameText(item);
      return /\b(auth|login|signin|sign[\s-]?in|signup|sign[\s-]?up|register|registration|forgot[\s-]?password|reset[\s-]?password|2fa|mfa|sso|oauth|passkey|password|verify|verification|access[\s-]?tokens|api[\s-]?keys?|rbac|permission|permissions|security|session|sessions|locked|invite)\b/.test(
        s
      );
    },
  },
  {
    id: "cards",
    label: "卡片与 Bento 网格",
    labelEn: "Cards & Bento",
    desc: "Bento 便当盒、3D 翻转/磁吸/光斑/霓虹卡片、手风琴、轮播、可拖拽堆叠与拟物文件夹。",
    descEn: "Bento grids, 3D pin/tilt/wobbly/magic/neon cards, accordions, carousels, sortable stacks, and project folders.",
    examples: ["Bento Grid", "Magic Card", "3D Pin", "Tilt Card", "Accordion", "Carousel"],
    match: (item) => {
      if (VERIFIED_CATEGORY_OVERRIDE[item.id]) return VERIFIED_CATEGORY_OVERRIDE[item.id] === "cards";
      const s = idNameText(item);
      if (/\b(pricing|faq|auth|metric|approval|hover[\s-]?card|card[\s-]?nav|credit[\s-]?card)\b/.test(s)) return false;
      return /\b(bento|card|cards|3dpin|3d[\s-]?pin|accordion|accordions|collapsible|carousel|carousels|sortable[\s-]?stack|stack|deck|masonry|folder|spotlight|tilt|wobbly|glare[\s-]?hover|animated[\s-]?list|list|lists|panel|panels|resizable|scroll[\s-]?area|separator|divider|book|flip|expandable|disclosure|gallery|item)\b/.test(
        s
      );
    },
    rank: (item) => (/\b(bento|magic[\s-]?card|3dpin|tilt|wobbly|neon)\b/.test(idNameText(item)) ? 90 : 40),
  },
  {
    id: "charts",
    label: "数据图表",
    labelEn: "Charts & Graphs",
    desc: "面积图、柱状图、折线图、饼图/环形图、雷达图、热力图、贡献图、迷你趋势线与仪表盘。",
    descEn: "Area, bar, line, pie, donut, radar, radial gauge, heatmap, contribution graph, and sparkline charts.",
    examples: ["Area Chart", "Bar Chart", "Line Chart", "Pie / Donut", "Radar", "Heatmap"],
    match: (item) => {
      if (VERIFIED_CATEGORY_OVERRIDE[item.id]) return VERIFIED_CATEGORY_OVERRIDE[item.id] === "charts";
      const s = idNameText(item);
      if (/\b(radial[\s-]?(menu|nav))\b/.test(s)) return false;
      return /\b(chart|charts|graph|heatmap|sparkline|donut|radar|radial|gauge|gauges|meter|meters|funnel|sankey|sunburst|waterfall|candlestick|box[\s-]?plot|choropleth|scatter|treemap|world[\s-]?map|dotted[\s-]?map|map|sales[\s-]?trend|revenue[\s-]?chart|trends[\s-]?chart|balance[\s-]?chart|circular[\s-]?progress|activity[\s-]?grid|contribution)\b/.test(
        s
      );
    },
  },
  {
    id: "tables-boards",
    label: "表格、看板与日程",
    labelEn: "Tables, Kanban & Calendar",
    desc: "企业级 DataTable / DataGrid、Kanban 任务看板、甘特图、日历排班、审计时间轴与 KPI 指标卡。",
    descEn: "Data tables, pinned grids, Kanban boards, Gantt roadmaps, calendars, booking schedulers, timelines, and KPI stat cards.",
    examples: ["DataTable", "Kanban", "Gantt", "Calendar", "Timeline", "KPI Stats"],
    match: (item) => {
      if (VERIFIED_CATEGORY_OVERRIDE[item.id]) return VERIFIED_CATEGORY_OVERRIDE[item.id] === "tables-boards";
      const s = idNameText(item);
      if (/\bpricing\b/.test(s)) return false;
      return /\b(datatable|data[\s-]?grid|table|tables|kanban|board|boards|gantt|calendar|calendars|agenda|schedule|scheduler|timeline|roadmap|changelog|changelogs|activity[\s-]?log|audit[\s-]?logs?|logs|metric|metrics|stats|stat|kpi|kpis|leaderboard|matrix|tree|todo|todos|task|tasks|checklist|ab[\s-]?testing)\b/.test(
        s
      );
    },
  },
  {
    id: "overlay",
    label: "浮层与通知反馈",
    labelEn: "Overlays & Feedback",
    desc: "模态弹窗、确认对话框、侧滑抽屉、Popover、富文本 Tooltip、Toast 堆叠、告警条与空状态。",
    descEn: "Dialogs, modals, alert dialogs, sheets, drawers, popovers, rich tooltips, toast stacks, alerts, and empty states.",
    examples: ["Dialog", "Sheet / Drawer", "Tooltip", "Toast Stack", "Alert Banner", "Empty State"],
    match: (item) => {
      if (VERIFIED_CATEGORY_OVERRIDE[item.id]) return VERIFIED_CATEGORY_OVERRIDE[item.id] === "overlay";
      const s = idNameText(item);
      return /\b(dialog|dialogs|modal|modals|drawer|drawers|sheet|sheets|popover|popovers|tooltip|tooltips|hover[\s-]?card|link[\s-]?preview|alert|alerts|toast|toasts|sonner|notification|notifications|banner|banners|announcement|announcements|callout|callouts|skeleton|spinner|loader|loaders|loading|progress|pull[\s-]?to[\s-]?refresh|empty|status|feedback|achievement|confirm|confirmation|snackbar|error|404|not[\s-]?found|cookie)\b/.test(
        s
      );
    },
  },
  {
    id: "hero",
    label: "首屏与营销区块",
    labelEn: "Hero & Marketing",
    desc: "高转化 Hero 首屏、分栏首屏、无限跑马灯、客户 Logo 墙、产品特性网格与 CTA 转化横幅。",
    descEn: "High-conversion hero sections, split heroes, infinite marquees, client logo walls, feature grids, and CTA banners.",
    examples: ["Hero Section", "Marquee", "Client Wall", "CTA Banner", "Feature Grid"],
    match: (item) => {
      if (VERIFIED_CATEGORY_OVERRIDE[item.id]) return VERIFIED_CATEGORY_OVERRIDE[item.id] === "hero";
      const s = idNameText(item);
      return /\b(hero|heroes|marquee|infinite[\s-]?slider|client[\s-]?wall|logo[\s-]?(cloud|wall|timeline)|logos|cta|marketing|feature|features|integrations?|social[\s-]?proof|brands|partners|awards|waitlist|newsletter|contact|about|team|blog|articles|portfolio|how[\s-]?it[\s-]?works)\b/.test(
        s
      );
    },
  },
  {
    id: "commerce",
    label: "定价、电商与评价",
    labelEn: "Pricing & Commerce",
    desc: "SaaS 定价对比表、购物车与结账摘要、账单提醒、用户评价墙与企业级 FAQ 问答。",
    descEn: "SaaS pricing matrices, checkout summaries, shopping carts, billing alerts, customer testimonials, and FAQ sections.",
    examples: ["Pricing Table", "Checkout", "Billing Alert", "Testimonials", "FAQ"],
    match: (item) => {
      if (VERIFIED_CATEGORY_OVERRIDE[item.id]) return VERIFIED_CATEGORY_OVERRIDE[item.id] === "commerce";
      const s = idNameText(item);
      if (/\b(navbar|sidebar|footer)\b/.test(s)) return false;
      return /\b(pricing|checkout|cart|billing|payment|payments|invoice|invoices|order|orders|subscription|subscriptions|credit[\s-]?card|wallet|ecommerce|e[\s-]?commerce|shop|store|storefront|product|products|plan|plans|testimonial|testimonials|review|reviews|faq|faqs|coupon)\b/.test(
        s
      );
    },
  },
  {
    id: "text-fx",
    label: "文本与数字动效",
    labelEn: "Text & Number Motion",
    desc: "打字机、逐字显现、文本轮转/形变、荧光笔高亮、里程表数字滚动与艺术字体动效。",
    descEn: "Typewriters, text reveals, word rotators, morphing/hyper/kinetic text, highlighters, and odometer number counters.",
    examples: ["Typewriter", "Word Rotate", "Morphing Text", "Number Ticker", "Highlighter"],
    match: (item) => {
      if (VERIFIED_CATEGORY_OVERRIDE[item.id]) return VERIFIED_CATEGORY_OVERRIDE[item.id] === "text-fx";
      const s = idNameText(item);
      if (/\b(textarea|context[\s-]?menu)\b/.test(s)) return false;
      return /\b(text|typewriter|typing|word|words|letter|letters|font|heading|headline|number|numbers|number[\s-]?ticker|smooth[\s-]?counter|counter|countdown|clock|timer|odometer|highlighter|typography|glyph|scramble|decrypt|encrypt|glitch|wavy|shimmer|kinetic|dock[\s-]?text)\b/.test(
        s
      );
    },
  },
  {
    id: "backgrounds",
    label: "背景与光效 VFX",
    labelEn: "Backgrounds & VFX",
    desc: "节点光束、流光边框、星空粒子、流星雨、聚光神灯、点阵/网格/六边形底纹、地球与五彩纸屑。",
    descEn: "Animated beams, border beams, sparkles, particles, meteors, lamp glows, grid/dot patterns, globes, ripples, and confetti.",
    examples: ["Animated Beam", "Border Beam", "Particles", "Lamp Glow", "Globe", "Retro Grid"],
    match: (item) => {
      if (VERIFIED_CATEGORY_OVERRIDE[item.id]) return VERIFIED_CATEGORY_OVERRIDE[item.id] === "backgrounds";
      const s = idNameText(item);
      return /\b(background|backgrounds|bg|beam|beams|border[\s-]?trail|shine[\s-]?border|border|borders|particle|particles|meteor|meteors|aurora|shader|shaders|gradient|gradients|mesh|grid[\s-]?pattern|dot[\s-]?pattern|dot[\s-]?matrix|grid|dots|hexagon|striped|retro[\s-]?grid|flickering|ripple|globe|lamp|sparkles|light[\s-]?rays|noise|grain|warp|confetti|orbiting|orbit|vortex|waves|wave|fireworks|blob|blobs|liquid|prism|hologram|hacker|photon|effect|effects|parallax|scroll|morph|morphing|transition|transitions|trail|trails|3d|cube|sphere|rings|canvas)\b/.test(
        s
      );
    },
  },
  {
    id: "media-device",
    label: "设备样机、代码与媒体",
    labelEn: "Devices, Code & Media",
    desc: "iPhone/Android/Safari 设备框、终端与代码对比、文件树、音频播放器、图片对比、灵动岛与协作光标。",
    descEn: "iPhone/Android/Safari mockups, terminals, code blocks, file trees, audio players, image compare, dynamic islands, and live cursors.",
    examples: ["iPhone / Safari", "Terminal", "Code Block", "Dynamic Island", "Audio Player"],
    match: (item) => {
      if (VERIFIED_CATEGORY_OVERRIDE[item.id]) return VERIFIED_CATEGORY_OVERRIDE[item.id] === "media-device";
      const s = idNameText(item);
      return /\b(iphone|ipad|macbook|watch|keyboard|display|android|safari|browser|window|mockup|device|terminal|console|cli|code|diff|snippet|editor|file[\s-]?tree|file|files|audio|music|waveform|visualizer|video|videos|player|image|images|photo|compare|lightbox|zoom|crop|cropper|lens|aspect[\s-]?ratio|avatar|avatars|cursor|cursors|pointer|dynamic[\s-]?island|island|qr)\b/.test(
        s
      );
    },
  },
  {
    id: "templates",
    label: "整页模板与工作台",
    labelEn: "Templates & Dashboards",
    desc: "完整 SaaS 落地页、企业仪表盘、CRM 页面、个人资料页、设置中心、设计流派基准与引导流程。",
    descEn: "Full SaaS landing templates, enterprise dashboards, CRM pages, profile pages, settings, onboarding flows, and workspaces.",
    examples: ["SaaS Template", "Dashboard", "CRM Page", "Onboarding", "Settings"],
    match: (item) => {
      if (VERIFIED_CATEGORY_OVERRIDE[item.id]) return VERIFIED_CATEGORY_OVERRIDE[item.id] === "templates";
      if (item.siteId === "refero") return true;
      const s = idNameCnText(item);
      return (
        item.category === "template" ||
        /\b(template|templates|dashboard|dashboards|workspace|onboarding|settings|profile[\s-]?pages?|application|applications|app|apps|crm|admin|saas|landing|portal|inbox|mail|layout|layouts|account)\b/.test(
          s
        )
      );
    },
  },
];

export function getTaxonomyById(id: string | null): TaxonomyCategory | undefined {
  if (!id) return undefined;
  return COMPONENT_TAXONOMY.find((c) => c.id === id);
}

export function getItemsForTaxonomy(
  items: RegistryItem[],
  category: TaxonomyCategory,
  subTypeId?: string | null
): RegistryItem[] {
  let matched = items.filter(category.match);
  if (subTypeId && category.subTypes) {
    const sub = category.subTypes.find((s) => s.id === subTypeId);
    if (sub) {
      matched = matched.filter(sub.match);
    }
  }
  return [...matched].sort((a, b) => {
    const bespokeDiff =
      (isBespokeLivePreview(b.componentKey) ? 1 : 0) -
      (isBespokeLivePreview(a.componentKey) ? 1 : 0);
    if (bespokeDiff !== 0) return bespokeDiff;
    const liveDiff =
      (hasRealLivePreview(b.componentKey) ? 1 : 0) -
      (hasRealLivePreview(a.componentKey) ? 1 : 0);
    if (liveDiff !== 0) return liveDiff;
    if (category.rank) return category.rank(b) - category.rank(a);
    return 0;
  });
}
