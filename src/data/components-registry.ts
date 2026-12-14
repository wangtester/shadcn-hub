export type ResourceCategory = "component" | "block" | "template";
export type CollectionStatus = "collected" | "pending";

export interface RegistryItem {
  id: string;
  name: string;
  nameCn: string;
  category: ResourceCategory;
  siteId: string;
  siteName: string;
  siteUrl: string;
  originUrl: string;
  status: CollectionStatus;
  description: string;
  tags: string[];
  componentKey: string;
}

export interface SiteMetadata {
  id: string;
  name: string;
  url: string;
  category: "core" | "motion" | "system" | "community";
  badge: string;
  desc: string;
  itemsCount: number;
}

export const SITES_METADATA: SiteMetadata[] = [
  {
    "id": "shadcn",
    "name": "ui.shadcn.com",
    "url": "https://ui.shadcn.com",
    "category": "core",
    "badge": "官方核心",
    "desc": "全量 64 款基础与复合组件，包含表单、布局、浮层、数据展示、导航与反馈。",
    "itemsCount": 64
  },
  {
    "id": "magicui",
    "name": "magicui.design",
    "url": "https://magicui.design/docs/components",
    "category": "motion",
    "badge": "动效基元",
    "desc": "现代前端高级动效库，涵盖跑马灯、Animated Beam 节点光束与交互 Bento 网格。",
    "itemsCount": 77
  },
  {
    "id": "aceternity",
    "name": "ui.aceternity.com",
    "url": "https://ui.aceternity.com",
    "category": "motion",
    "badge": "极客美学",
    "desc": "暗黑先锋视觉特效库，包含 Lamp Header 神灯效应、星空粒子与 3D 透视图钉。",
    "itemsCount": 113
  },
  {
    "id": "boardui",
    "name": "boardui.com",
    "url": "https://www.boardui.com",
    "category": "system",
    "badge": "图表与Agent",
    "desc": "工业级高密度图表卡片、决策流水线与 AI 智能体思维链展示基元。",
    "itemsCount": 97
  },
  {
    "id": "shadcnstore",
    "name": "shadcnstore.com",
    "url": "https://shadcnstore.com/blocks",
    "category": "system",
    "badge": "商业区块",
    "desc": "覆盖 39 个细分业务类目的生产级商业区块库，涵盖 Bento 网格、定价表与电商模块。",
    "itemsCount": 20
  },
  {
    "id": "refero",
    "name": "styles.refero.design",
    "url": "https://styles.refero.design",
    "category": "system",
    "badge": "设计流派",
    "desc": "顶尖产品真实风格提炼库，对比 Linear、Geist、Apple、新野兽派并导出规范。",
    "itemsCount": 31
  },
  {
    "id": "heroui",
    "name": "heroui.pro",
    "url": "https://heroui.pro/docs/react/components",
    "category": "system",
    "badge": "SaaS应用",
    "desc": "以超大圆角与 SaaS 团队应用为特色的界面库，提供工作空间与配置面板组件。",
    "itemsCount": 65
  },
  {
    "id": "shadcnspace",
    "name": "shadcnspace.com",
    "url": "https://shadcnspace.com",
    "category": "system",
    "badge": "营销与看板",
    "desc": "现代 Dashboard 看板与营销落地页复合区块套件。",
    "itemsCount": 22
  },
  {
    "id": "beui",
    "name": "beui.dev",
    "url": "https://beui.dev",
    "category": "motion",
    "badge": "微交互",
    "desc": "打字机文本流、流光按钮、鼠标光斑跟随与拖拽上传容器。",
    "itemsCount": 89
  },
  {
    "id": "rareui",
    "name": "rareui.com",
    "url": "https://www.rareui.com/components",
    "category": "motion",
    "badge": "物理动效",
    "desc": "流体光晕球、灵动控制岛、可展开文件夹与拟真物理微交互。",
    "itemsCount": 12
  },
  {
    "id": "transitions",
    "name": "transitions.dev",
    "url": "https://transitions.dev/library.html",
    "category": "motion",
    "badge": "视图过渡",
    "desc": "原生 View Transitions 与物理弹簧布局形变，提供容器展开与文本轮转。",
    "itemsCount": 12
  },
  {
    "id": "beautifului",
    "name": "beautifului.dev",
    "url": "https://www.beautifului.dev",
    "category": "motion",
    "badge": "高质感视觉",
    "desc": "极光流光背景、微渐变高光徽章、磨砂拟态与 AI 协同卡片。",
    "itemsCount": 10
  },
  {
    "id": "21st",
    "name": "21st.dev",
    "url": "https://21st.dev/community/components",
    "category": "community",
    "badge": "社区创新库",
    "desc": "全球设计师与前端开发者共建的现代化 UI 组件与高奢 Landing Page 模板平台。",
    "itemsCount": 30
  },
  {
    "id": "shadcnblocks",
    "name": "Shadcnblocks",
    "url": "https://www.shadcnblocks.com",
    "category": "community",
    "badge": "复合区块库",
    "desc": "专为 Next.js 与 Tailwind 打造的优质商业区块与整页模板资源库。",
    "itemsCount": 51
  },
  {
    "id": "shadcn-io",
    "name": "shadcn.io",
    "url": "https://www.shadcn.io/blocks",
    "category": "community",
    "badge": "万能区块库",
    "desc": "收录 6000+ 生产级 React UI Blocks、无障碍合规模块与完整页面模板。",
    "itemsCount": 84
  },
  {
    "id": "tailark",
    "name": "Tailark",
    "url": "https://tailark.com/blocks",
    "category": "community",
    "badge": "渐变与科技区块",
    "desc": "拥有极高审美造诣的深色科技风落地页区块库，专注于高转化营销组件。",
    "itemsCount": 12
  },
  {
    "id": "veloraui",
    "name": "velora.colorlib.com",
    "url": "https://velora.colorlib.com",
    "category": "motion",
    "badge": "免费全量版",
    "desc": "Velora UI 的 MIT 免费完整版：100+ 动效 shadcn/ui 组件与 5 套 SaaS 落地页模板，基于 Next.js 16 + Tailwind 4 + Motion。",
    "itemsCount": 16
  },
  {
    "id": "motion-primitives",
    "name": "Motion Primitives",
    "url": "https://motion-primitives.com",
    "category": "motion",
    "badge": "Framer动效基元",
    "desc": "基于 Motion 构建的轻量纯粹动效基元库，支持文本交错、光迹边框与物理形变。",
    "itemsCount": 22
  },
  {
    "id": "skiper",
    "name": "Skiper UI",
    "url": "https://skiper-ui.com/components",
    "category": "motion",
    "badge": "磁吸与聚光",
    "desc": "注重鼠标物理互动体验的现代化动效库，包含 3D 陀螺仪倾斜与磁吸跟随。",
    "itemsCount": 14
  },
  {
    "id": "eldora",
    "name": "Eldora UI",
    "url": "https://www.eldoraui.site/docs/components",
    "category": "system",
    "badge": "真机外壳Mockup",
    "desc": "高拟真硬件设备外壳渲染组件，内置 Safari、iPhone 17 Pro、MacBook Pro 容器。",
    "itemsCount": 34
  },
  {
    "id": "kibo",
    "name": "Kibo UI",
    "url": "https://www.kibo-ui.com/components/table",
    "category": "community",
    "badge": "协作与生产力",
    "desc": "从协同多光标、头像堆叠到甘特图与看板的一站式团队生产力组件库。",
    "itemsCount": 33
  },
  {
    "id": "kokonut",
    "name": "Kokonut UI",
    "url": "https://kokonutui.com",
    "category": "motion",
    "badge": "新质感组件",
    "desc": "结合玻璃拟态、渐变光斑与现代 AI 提示词输入框的前沿组件套件。",
    "itemsCount": 18
  },
  {
    "id": "animate-ui",
    "name": "Animate UI",
    "url": "https://animate-ui.com/docs/components",
    "category": "motion",
    "badge": "微动效组件",
    "desc": "基于 Radix & Base UI 构建的高性能动效组件库，拥有粒子光晕与弹性浮层。",
    "itemsCount": 52
  },
  {
    "id": "origin-ui",
    "name": "Origin UI",
    "url": "https://originui.com",
    "category": "core",
    "badge": "Radix演进版",
    "desc": "基于 Radix UI 与 Tailwind CSS 打造的超高可访问性与极简工业风组件集合。",
    "itemsCount": 33
  },
  {
    "id": "reui",
    "name": "ReUI",
    "url": "https://reui.io/components",
    "category": "system",
    "badge": "企业级高阶组件",
    "desc": "专为企业中后台打造的高阶 Data Grid、列冻结、活动甘特图与事件日历库。",
    "itemsCount": 83
  },
  {
    "id": "mynaui",
    "name": "MynaUI",
    "url": "https://mynaui.com",
    "category": "system",
    "badge": "Figma一致性",
    "desc": "从 Figma 设计系统直出的高品质 Tailwind CSS/Radix UI 基础组件集合。",
    "itemsCount": 69
  },
  {
    "id": "shadcn-charts",
    "name": "shadcn/ui Charts",
    "url": "https://ui.shadcn.com/charts",
    "category": "system",
    "badge": "官方现代图表",
    "desc": "基于 Recharts 与 Tailwind CSS 深度打磨的官方主题化现代数据可视化基元。",
    "itemsCount": 24
  },
  {
    "id": "shadcnstudio",
    "name": "shadcnstudio.com",
    "url": "https://shadcnstudio.com/blocks",
    "category": "system",
    "badge": "深色商业套件",
    "desc": "包含 1000+ 免费与 Pro 级的深色科技商业营销区块，支持即插即用复制渲染。",
    "itemsCount": 50
  },
  {
    "id": "coss",
    "name": "Coss UI",
    "url": "https://coss.com/ui",
    "category": "core",
    "badge": "Base UI架构",
    "desc": "Cal.com 官方开源设计系统，基于 Base UI 无样式基元与 Tailwind CSS，分为 Primitives、Particles 与 Atoms 三层架构。",
    "itemsCount": 16
  },
  {
    "id": "uiarc",
    "name": "Arc UI",
    "url": "https://uiarc.dev",
    "category": "motion",
    "badge": "AI Agent组件库",
    "desc": "专为 Next.js 与 AI Agent (MCP) 打造的高颜值可交互动效组件与流程区块库，支持即插即用与 shadcn CLI 安装。",
    "itemsCount": 16
  },
  {
    "id": "bencho",
    "name": "Bencho",
    "url": "https://bencho.dev",
    "category": "motion",
    "badge": "物理微交互",
    "desc": "专注拟真物理动效与灵动微交互，包含 Dynamic Island 灵动胶囊、Slosh/Wake 物理流体滑块与磁吸选择器。",
    "itemsCount": 16
  },
  {
    "id": "craftui",
    "name": "craftui.space",
    "url": "https://www.craftui.space",
    "category": "community",
    "badge": "AI 界面区块",
    "desc": "面向 AI Agent 产品的一站式 shadcn 区块库，覆盖审批流、对话、计费、密钥管理等真实后台场景。",
    "itemsCount": 16
  },
  {
    "id": "prestigeui",
    "name": "prestigeui.com",
    "url": "https://prestigeui.com",
    "category": "motion",
    "badge": "高级动效",
    "desc": "强调「贵感」的动画组件库，含 8 种 Navbar、磁吸按钮、跑马灯、文字动效与图表组件。",
    "itemsCount": 16
  },
  {
    "id": "designme",
    "name": "designme.dev",
    "url": "https://designme.dev",
    "category": "system",
    "badge": "Agent 对话 UI",
    "desc": "专为 AI Agent 产品设计的组件集，涵盖思考过程、推理链路、模型选择与多智能体并行等界面。",
    "itemsCount": 16
  },
  {
    "id": "masterui",
    "name": "ui.master.co",
    "url": "https://ui.master.co",
    "category": "system",
    "badge": "原生 CSS 组件",
    "desc": "基于 Master CSS tokens 的原生 HTML/CSS 组件与区块库，无框架依赖、体积极小。",
    "itemsCount": 16
  },
  {
    "id": "mintlify",
    "name": "mintlify.design",
    "url": "https://www.mintlify.design",
    "category": "system",
    "badge": "文档级组件",
    "desc": "Mintlify 出品的文档与 API 界面组件体系，适合开发者文档、API 参考与更新日志页面。",
    "itemsCount": 16
  },
  {
    "id": "cultui",
    "name": "cult-ui.com",
    "url": "https://www.cult-ui.com",
    "category": "motion",
    "badge": "实验组件",
    "desc": "高产实验型 shadcn 扩展库，包含 Apple 设备拟真、AI Blob、3D 书本等强视觉组件。",
    "itemsCount": 16
  },
  {
    "id": "uselayouts",
    "name": "uselayouts.com",
    "url": "https://uselayouts.com",
    "category": "motion",
    "badge": "布局动效",
    "desc": "聚焦滚动与布局动画的组件库，每个动画组件都可直接在卡片内悬停预览。",
    "itemsCount": 16
  },
  {
    "id": "tailadmin",
    "name": "tailadmin.com",
    "url": "https://tailadmin.com",
    "category": "system",
    "badge": "后台模板",
    "desc": "老牌 Tailwind 后台模板体系，提供 500+ 可直接复用的 Dashboard 组件与 9 套 SaaS 后台模板。",
    "itemsCount": 1
  },
  {
    "id": "designengineer",
    "name": "designengineer.tools",
    "url": "https://designengineer.tools",
    "category": "community",
    "badge": "工具导航",
    "desc": "Design Engineer 工具导航站，聚合设计工程方向常用的组件、动效与 AI 工具。",
    "itemsCount": 1
  },
  {
    "id": "motionprompt",
    "name": "showheyohtaki.github.io",
    "url": "https://showheyohtaki.github.io/motion-prompt",
    "category": "community",
    "badge": "动效提示词",
    "desc": "把动效描述成提示词的轻量工具，让你用自然语言向 AI 描述并生成 Motion 动效。",
    "itemsCount": 1
  },
  {
    "id": "kobra",
    "name": "kobra.systems",
    "url": "https://kobra.systems",
    "category": "motion",
    "badge": "shadcn 动效件",
    "desc": "120+ 基于 Base UI 与 Tailwind 的 shadcn/ui 组件，内置动效、音效、键盘操作与 RTL 适配。",
    "itemsCount": 16
  },
  {
    "id": "evilcharts",
    "name": "evilcharts.com",
    "url": "https://evilcharts.com",
    "category": "system",
    "badge": "动效图表",
    "desc": "基于 Recharts 与 Apache ECharts 的开源动画图表组件，按 shadcn/ui 方式复制即用。",
    "itemsCount": 16
  },
  {
    "id": "affectui",
    "name": "affectui.com",
    "url": "https://www.affectui.com",
    "category": "system",
    "badge": "AI 产品界面",
    "desc": "面向 AI 产品与 SaaS 的 React 组件、screen 与 block，单文件零依赖，可直接交给编码 Agent 落地。",
    "itemsCount": 16
  },
  {
    "id": "orbui",
    "name": "orbui.dev",
    "url": "https://orbui.dev",
    "category": "motion",
    "badge": "AI 对话动效",
    "desc": "专攻 AI 界面的 React 动效组件：流式文本、思考态、工具调用、Agent 步骤、语音球与图像生成。",
    "itemsCount": 16
  },
  {
    "id": "originkit",
    "name": "originkit.dev",
    "url": "https://www.originkit.dev",
    "category": "motion",
    "badge": "免费动效库",
    "desc": "收录八百多个免费动效组件的开源库，支持复制代码、Framer 与 MCP 三种接入方式。",
    "itemsCount": 16
  },
  {
    "id": "motionbrew",
    "name": "motion-brew.com",
    "url": "https://motion-brew.com",
    "category": "motion",
    "badge": "动效配方",
    "desc": "101 个免费动效 React 组件，以 Motion 与 GSAP 实现，单文件代码可直接由 Claude Code、Cursor 通过 MCP 安装。",
    "itemsCount": 16
  },
  {
    "id": "awesmos",
    "name": "awesmos.com",
    "url": "https://awesmos.com",
    "category": "community",
    "badge": "动效画廊",
    "desc": "150 个动效组件、15 个 block 与 42 个 hero 的付费画廊，全部附源码与 AI 提示词，可经 MCP 安装。",
    "itemsCount": 1
  },
];

export const REGISTRY_DATA: RegistryItem[] = [
  {
    "id": "shadcn-button",
    "name": "Button & ButtonGroup",
    "nameCn": "按钮与按钮编组",
    "category": "component",
    "siteId": "shadcn",
    "siteName": "ui.shadcn.com",
    "siteUrl": "https://ui.shadcn.com",
    "originUrl": "https://ui.shadcn.com/docs/components/button",
    "status": "collected",
    "description": "具备 default、destructive、outline、secondary、ghost 等多种语义变体与尺寸。",
    "tags": [
      "Form",
      "Action",
      "Base"
    ],
    "componentKey": "shadcn-button"
  },
  {
    "id": "shadcn-datatable",
    "name": "DataTable",
    "nameCn": "现代化高阶数据表格",
    "category": "block",
    "siteId": "shadcn",
    "siteName": "ui.shadcn.com",
    "siteUrl": "https://ui.shadcn.com",
    "originUrl": "https://ui.shadcn.com/docs/components/data-table",
    "status": "collected",
    "description": "具备行勾选、全局关键词过滤、列排序与分页器的生产级数据表格。",
    "tags": [
      "Data",
      "Table",
      "TanStack"
    ],
    "componentKey": "shadcn-datatable"
  },
  {
    "id": "shadcn-dialog",
    "name": "Dialog & Sheet",
    "nameCn": "模态弹窗与滑动抽屉",
    "category": "component",
    "siteId": "shadcn",
    "siteName": "ui.shadcn.com",
    "siteUrl": "https://ui.shadcn.com",
    "originUrl": "https://ui.shadcn.com/docs/components/dialog",
    "status": "collected",
    "description": "高可访问性浮层组件，提供平滑出入场动画与全键盘 Esc / 聚焦陷阱支持。",
    "tags": [
      "Overlay",
      "Modal",
      "Drawer"
    ],
    "componentKey": "shadcn-dialog"
  },
  {
    "id": "shadcn-calendar",
    "name": "Calendar Picker",
    "nameCn": "单日与区间日历选择器",
    "category": "component",
    "siteId": "shadcn",
    "siteName": "ui.shadcn.com",
    "siteUrl": "https://ui.shadcn.com",
    "originUrl": "https://ui.shadcn.com/docs/components/calendar",
    "status": "collected",
    "description": "基于 react-day-picker 的键盘可访问无障碍日历选择器。",
    "tags": [
      "Form",
      "Calendar",
      "Date"
    ],
    "componentKey": "shadcn-calendar"
  },
  {
    "id": "magicui-dock",
    "name": "Dock",
    "nameCn": "拟真弹性交互坞",
    "category": "component",
    "siteId": "magicui",
    "siteName": "magicui.design",
    "siteUrl": "https://magicui.design",
    "originUrl": "https://magicui.design/docs/components/dock",
    "status": "collected",
    "description": "macOS 拟真弹性 Dock 交互栏，鼠标悬浮时产生平滑物理缩放波形。",
    "tags": [
      "Motion",
      "Navigation",
      "macOS"
    ],
    "componentKey": "magicui-dock"
  },
  {
    "id": "magicui-marquee",
    "name": "Marquee",
    "nameCn": "双向无缝跑马灯",
    "category": "component",
    "siteId": "magicui",
    "siteName": "magicui.design",
    "siteUrl": "https://magicui.design",
    "originUrl": "https://magicui.design/docs/components/marquee",
    "status": "collected",
    "description": "硬件加速的双向无缝滚动流，支持悬停自动平滑暂停与动态插槽内容。",
    "tags": [
      "Motion",
      "Marquee",
      "Showcase"
    ],
    "componentKey": "magicui-marquee"
  },
  {
    "id": "aceternity-lamp",
    "name": "Lamp Header",
    "nameCn": "聚光神灯顶栏",
    "category": "component",
    "siteId": "aceternity",
    "siteName": "ui.aceternity.com",
    "siteUrl": "https://ui.aceternity.com",
    "originUrl": "https://ui.aceternity.com/components/lamp",
    "status": "collected",
    "description": "对称梯形锥形光束投影效果，形成强烈的极客视觉聚焦感。",
    "tags": [
      "Motion",
      "Visual",
      "Lamp"
    ],
    "componentKey": "aceternity-lamp"
  },
  {
    "id": "aceternity-3dpin",
    "name": "3D Pin Container",
    "nameCn": "3D 透视引力图钉",
    "category": "component",
    "siteId": "aceternity",
    "siteName": "ui.aceternity.com",
    "siteUrl": "https://ui.aceternity.com",
    "originUrl": "https://ui.aceternity.com/components/3d-pin",
    "status": "collected",
    "description": "卡片在悬浮时沿三维空间仰角倾斜，投射出带有动态光晕的定位引力射线。",
    "tags": [
      "Motion",
      "3D",
      "Pin"
    ],
    "componentKey": "aceternity-3dpin"
  },
  {
    "id": "aceternity-sparkles",
    "name": "Sparkles Core",
    "nameCn": "星空粒子沉浸背景",
    "category": "component",
    "siteId": "aceternity",
    "siteName": "ui.aceternity.com",
    "siteUrl": "https://ui.aceternity.com",
    "originUrl": "https://ui.aceternity.com/components/sparkles",
    "status": "collected",
    "description": "数千颗微粒子在黑洞引力场中悬浮游移，赋予暗黑界面极佳的星际质感。",
    "tags": [
      "Visual",
      "Particles",
      "Background"
    ],
    "componentKey": "aceternity-sparkles"
  },
  {
    "id": "shadcnstore-pricing",
    "name": "SaaS Pricing Tier Matrix",
    "nameCn": "SaaS 阶梯定价对比表",
    "category": "block",
    "siteId": "shadcnstore",
    "siteName": "shadcnstore.com",
    "siteUrl": "https://shadcnstore.com/blocks",
    "originUrl": "https://shadcnstore.com/blocks/marketing/pricing",
    "status": "collected",
    "description": "支持月付/年付平滑折算、主推版本光环聚焦与细分功能横向清单。",
    "tags": [
      "Block",
      "Pricing",
      "Conversion"
    ],
    "componentKey": "shadcnstore-pricing"
  },
  {
    "id": "shadcnstore-hero",
    "name": "High-Conversion SaaS Hero",
    "nameCn": "高转化 SaaS 营销 Hero 区块",
    "category": "block",
    "siteId": "shadcnstore",
    "siteName": "shadcnstore.com",
    "siteUrl": "https://shadcnstore.com/blocks",
    "originUrl": "https://shadcnstore.com/blocks/marketing/hero-sections",
    "status": "collected",
    "description": "包含动态背书评分、双按钮转化与立体产品控制台预览的英雄区块。",
    "tags": [
      "Block",
      "Hero",
      "Marketing"
    ],
    "componentKey": "shadcnstore-hero"
  },
  {
    "id": "refero-linear",
    "name": "Linear Dark Minimal Style",
    "nameCn": "Linear 极简灰阶风格",
    "category": "block",
    "siteId": "refero",
    "siteName": "styles.refero.design",
    "siteUrl": "https://styles.refero.design",
    "originUrl": "https://styles.refero.design/style/linear",
    "status": "collected",
    "description": "超细单像素线条、冷灰阶基调与微距键盘快捷键构成的工匠级美学。",
    "tags": [
      "Style",
      "Linear",
      "DesignSystem"
    ],
    "componentKey": "refero-linear"
  },
  {
    "id": "refero-geist",
    "name": "Vercel Geist Minimalist",
    "nameCn": "Vercel Geist 黑白纯粹风格",
    "category": "block",
    "siteId": "refero",
    "siteName": "styles.refero.design",
    "siteUrl": "https://styles.refero.design",
    "originUrl": "https://styles.refero.design/style/geist",
    "status": "collected",
    "description": "极致纯黑纯白对比，搭配等宽字体代码段与严苛网格排版。",
    "tags": [
      "Style",
      "Geist",
      "Vercel"
    ],
    "componentKey": "refero-geist"
  },
  {
    "id": "shadcnspace-dashboard",
    "name": "Unified Dashboard Block",
    "nameCn": "全景仪表盘复合区块",
    "category": "block",
    "siteId": "shadcnspace",
    "siteName": "shadcnspace.com",
    "siteUrl": "https://shadcnspace.com",
    "originUrl": "https://shadcnspace.com/blocks/dashboard-ui/dashboard-shell",
    "status": "collected",
    "description": "包含实时营收曲线、客户转化率漏斗与近期操作审计日志的综合看板区块。",
    "tags": [
      "Dashboard",
      "Analytics",
      "Block"
    ],
    "componentKey": "shadcnspace-dashboard"
  },
  {
    "id": "shadcnspace-marketing",
    "name": "Marketing Spotlight Section",
    "nameCn": "营销聚光产品卖点区块",
    "category": "block",
    "siteId": "shadcnspace",
    "siteName": "shadcnspace.com",
    "siteUrl": "https://shadcnspace.com",
    "originUrl": "https://shadcnspace.com/blocks/marketing/hero-section",
    "status": "collected",
    "description": "非对称排版配合高斯模糊光晕的高阶企业级落地页区块。",
    "tags": [
      "Marketing",
      "Landing",
      "Block"
    ],
    "componentKey": "shadcnspace-marketing"
  },
  {
    "id": "21st-dock-capsule",
    "name": "Dynamic Dock Capsule",
    "nameCn": "21st 动感悬浮胶囊坞",
    "category": "component",
    "siteId": "21st",
    "siteName": "21st.dev",
    "siteUrl": "https://21st.dev/community/components",
    "originUrl": "https://21st.dev/community/components/s/dock",
    "status": "collected",
    "description": "由社区创作者提交的高精度微交互坞，内置动态提示词与弹性气泡反馈。",
    "tags": [
      "Component",
      "Dock",
      "Community"
    ],
    "componentKey": "twentyfirst-dock"
  },
  {
    "id": "21st-client-wall",
    "name": "Infinite Client Logo Wall",
    "nameCn": "21st 商业信任合作伙伴墙",
    "category": "block",
    "siteId": "21st",
    "siteName": "21st.dev",
    "siteUrl": "https://21st.dev/community/components",
    "originUrl": "https://21st.dev/community/components/s/clients",
    "status": "collected",
    "description": "双向渐变遮罩跑马灯，收录主流科技企业与开源组织黑白高保真徽标。",
    "tags": [
      "Block",
      "Logos",
      "SocialProof"
    ],
    "componentKey": "twentyfirst-clients"
  },
  {
    "id": "21st-glass-portfolio",
    "name": "Glass Portfolio Template",
    "nameCn": "21st 磨砂高奢作品集模板",
    "category": "template",
    "siteId": "21st",
    "siteName": "21st.dev",
    "siteUrl": "https://21st.dev/community/templates",
    "originUrl": "https://21st.dev/community/templates/portfolio",
    "status": "collected",
    "description": "面向高端独立设计师与创作者的全屏响应式毛玻璃作品集整页模板。",
    "tags": [
      "Template",
      "Portfolio",
      "Glassmorphism"
    ],
    "componentKey": "twentyfirst-portfolio-template"
  },
  {
    "id": "shadcnblocks-autocomplete",
    "name": "Interactive Autocomplete Filter",
    "nameCn": "带标签的高级自动补全组件",
    "category": "component",
    "siteId": "shadcnblocks",
    "siteName": "Shadcnblocks",
    "siteUrl": "https://www.shadcnblocks.com",
    "originUrl": "https://www.shadcnblocks.com/components/autocomplete",
    "status": "collected",
    "description": "支持键盘导航、拼音/英文字段模糊匹配与可删除 Chips 的输入选择器。",
    "tags": [
      "Component",
      "Filter",
      "Autocomplete"
    ],
    "componentKey": "shadcnblocks-autocomplete"
  },
  {
    "id": "shadcnblocks-hero-split",
    "name": "Modern Hero Split Section",
    "nameCn": "现代非对称 Hero 分割区块",
    "category": "block",
    "siteId": "shadcnblocks",
    "siteName": "Shadcnblocks",
    "siteUrl": "https://www.shadcnblocks.com/blocks",
    "originUrl": "https://www.shadcnblocks.com/blocks/hero",
    "status": "collected",
    "description": "左侧文案主张与双行动 CTA，右侧沉浸式动态指标卡，适配各类 SaaS 落地页。",
    "tags": [
      "Block",
      "Hero",
      "Landing"
    ],
    "componentKey": "shadcnblocks-hero"
  },
  {
    "id": "shadcnblocks-saas-template",
    "name": "Modern SaaS Landing Template",
    "nameCn": "Shadcnblocks SaaS 完整落地页模板",
    "category": "template",
    "siteId": "shadcnblocks",
    "siteName": "Shadcnblocks",
    "siteUrl": "https://www.shadcnblocks.com/templates",
    "originUrl": "https://www.shadcnblocks.com/templates/saas",
    "status": "collected",
    "description": "包含 Header、Hero、Bento、Pricing、Testimonials 到 Footer 的整套 SaaS 页面模板。",
    "tags": [
      "Template",
      "SaaS",
      "FullPage"
    ],
    "componentKey": "shadcnblocks-saas-template"
  },
  {
    "id": "shadcn-io-2fa",
    "name": "Account 2FA Security Block",
    "nameCn": "账户二次验证与安全区块",
    "category": "block",
    "siteId": "shadcn-io",
    "siteName": "shadcn.io",
    "siteUrl": "https://www.shadcn.io/blocks",
    "originUrl": "https://www.shadcn.io/blocks/account-2fa",
    "status": "collected",
    "description": "集成 TOTP 六位验证码输入、恢复密钥动态生成与防暴力破解状态锁定。",
    "tags": [
      "Security",
      "Auth",
      "2FA"
    ],
    "componentKey": "shadcnio-2fa"
  },
  {
    "id": "shadcn-io-access-tokens",
    "name": "Settings API Access Tokens",
    "nameCn": "API 密钥与访问令牌配置面板",
    "category": "block",
    "siteId": "shadcn-io",
    "siteName": "shadcn.io",
    "siteUrl": "https://www.shadcn.io/blocks",
    "originUrl": "https://www.shadcn.io/blocks/settings-access-tokens",
    "status": "collected",
    "description": "支持令牌即时生成、复制、只读权限切换与到期时间设定的开发者安全中心。",
    "tags": [
      "API",
      "Security",
      "Tokens"
    ],
    "componentKey": "shadcnio-access-tokens"
  },
  {
    "id": "shadcn-io-checker",
    "name": "AI Accessibility Checker",
    "nameCn": "AI 无障碍合规性自动扫描器",
    "category": "block",
    "siteId": "shadcn-io",
    "siteName": "shadcn.io",
    "siteUrl": "https://www.shadcn.io/blocks",
    "originUrl": "https://www.shadcn.io/blocks/ai-accessibility-checker",
    "status": "collected",
    "description": "实时检测页面色彩对比度、ARIA 属性缺失与键盘导航陷阱的诊断面板。",
    "tags": [
      "A11y",
      "Accessibility",
      "Checker"
    ],
    "componentKey": "shadcnio-checker"
  },
  {
    "id": "shadcn-io-kanban",
    "name": "Kanban Agent Tasks Board",
    "nameCn": "智能体协作看板任务拖拽流",
    "category": "block",
    "siteId": "shadcn-io",
    "siteName": "shadcn.io",
    "siteUrl": "https://www.shadcn.io/blocks",
    "originUrl": "https://www.shadcn.io/blocks/kanban-agent-tasks",
    "status": "collected",
    "description": "管理待办、运行中与已完成任务流，自带智能体分配标识与优先级微标签。",
    "tags": [
      "Kanban",
      "Tasks",
      "Agent"
    ],
    "componentKey": "shadcnio-kanban"
  },
  {
    "id": "shadcn-io-stats-streak",
    "name": "Stats Activity Streak Counter",
    "nameCn": "连续活跃打卡与贡献热度指标",
    "category": "block",
    "siteId": "shadcn-io",
    "siteName": "shadcn.io",
    "siteUrl": "https://www.shadcn.io/blocks",
    "originUrl": "https://www.shadcn.io/blocks/stats-activity-streak",
    "status": "collected",
    "description": "呈现类似 GitHub 贡献热力格、当前连续打卡天数与历史最高纪录的激励指标卡。",
    "tags": [
      "Stats",
      "Streak",
      "Gamification"
    ],
    "componentKey": "shadcnio-stats-streak"
  },
  {
    "id": "shadcn-io-achievement",
    "name": "Dialog Achievement Unlock Modal",
    "nameCn": "成就达成与解锁奖励勋章弹窗",
    "category": "block",
    "siteId": "shadcn-io",
    "siteName": "shadcn.io",
    "siteUrl": "https://www.shadcn.io/blocks",
    "originUrl": "https://www.shadcn.io/blocks/dialog-achievement-unlock",
    "status": "collected",
    "description": "带有金色光晕粒子动效、勋章等级展示与一键分享成果的礼花弹窗。",
    "tags": [
      "Modal",
      "Achievement",
      "Rewards"
    ],
    "componentKey": "shadcnio-achievement"
  },
  {
    "id": "shadcn-io-crud-rbac",
    "name": "CRUD Access Control Matrix",
    "nameCn": "RBAC 角色权限与访问控制矩阵",
    "category": "block",
    "siteId": "shadcn-io",
    "siteName": "shadcn.io",
    "siteUrl": "https://www.shadcn.io/blocks",
    "originUrl": "https://www.shadcn.io/blocks/crud-access-control",
    "status": "collected",
    "description": "细粒度控制 Owner、Admin、Editor、Viewer 在各模块中的读写删改权限。",
    "tags": [
      "RBAC",
      "Security",
      "Admin"
    ],
    "componentKey": "shadcnio-crud-rbac"
  },
  {
    "id": "shadcn-io-agenda",
    "name": "Calendar Agenda List",
    "nameCn": "日程安排与会议时间线",
    "category": "block",
    "siteId": "shadcn-io",
    "siteName": "shadcn.io",
    "siteUrl": "https://www.shadcn.io/blocks",
    "originUrl": "https://www.shadcn.io/blocks/calendar-agenda-list",
    "status": "collected",
    "description": "按小时线性排列的团队会议与发布日程，支持快速加入视频会议与状态标记。",
    "tags": [
      "Calendar",
      "Agenda",
      "Productivity"
    ],
    "componentKey": "shadcnio-agenda"
  },
  {
    "id": "shadcn-io-empty-tools",
    "name": "Empty State Connect Tools",
    "nameCn": "无数据引导连接第三方集成空状态",
    "category": "block",
    "siteId": "shadcn-io",
    "siteName": "shadcn.io",
    "siteUrl": "https://www.shadcn.io/blocks",
    "originUrl": "https://www.shadcn.io/blocks/empty-state-connect-tools",
    "status": "collected",
    "description": "在没有数据时友好提示用户连接 Slack、GitHub、Figma 或 Stripe 进行数据同步。",
    "tags": [
      "EmptyState",
      "Integration",
      "Onboarding"
    ],
    "componentKey": "shadcnio-empty-tools"
  },
  {
    "id": "shadcn-io-upload-3d",
    "name": "File Upload 3D Model Dropzone",
    "nameCn": "3D 模型与资产专属拖拽解析盒",
    "category": "component",
    "siteId": "shadcn-io",
    "siteName": "shadcn.io",
    "siteUrl": "https://www.shadcn.io/blocks",
    "originUrl": "https://www.shadcn.io/blocks/file-upload-3d-model",
    "status": "collected",
    "description": "支持 GLTF、OBJ、FBX 模型自动预检、多面体三角形数与贴图尺寸分析。",
    "tags": [
      "Upload",
      "3D",
      "Assets"
    ],
    "componentKey": "shadcnio-upload-3d"
  },
  {
    "id": "shadcn-io-command-accounts",
    "name": "Command Menu Accounts Switcher",
    "nameCn": "快捷键多工作空间与账户切换器",
    "category": "component",
    "siteId": "shadcn-io",
    "siteName": "shadcn.io",
    "siteUrl": "https://www.shadcn.io/blocks",
    "originUrl": "https://www.shadcn.io/blocks/command-menu-accounts",
    "status": "collected",
    "description": "通过 ⌘K 呼出的极速切换菜单，支持跨租户组织与个人账户平滑漫游。",
    "tags": [
      "Command",
      "Navigation",
      "Account"
    ],
    "componentKey": "shadcnio-command-accounts"
  },
  {
    "id": "shadcn-io-ab-testing",
    "name": "Dashboard A/B Testing Analytics",
    "nameCn": "A/B 实验流与转化率对比看板",
    "category": "block",
    "siteId": "shadcn-io",
    "siteName": "shadcn.io",
    "siteUrl": "https://www.shadcn.io/blocks",
    "originUrl": "https://www.shadcn.io/blocks/dashboard-ab-testing",
    "status": "collected",
    "description": "对比对照组 (A) 与实验组 (B) 的胜出概率、p-value 显著性与转化增益。",
    "tags": [
      "Analytics",
      "ABTesting",
      "Dashboard"
    ],
    "componentKey": "shadcnio-ab-testing"
  },
  {
    "id": "shadcn-io-billing-alert",
    "name": "Billing Abandoned Checkout Alert",
    "nameCn": "待结账与支付挽留召回横幅",
    "category": "block",
    "siteId": "shadcn-io",
    "siteName": "shadcn.io",
    "siteUrl": "https://www.shadcn.io/blocks",
    "originUrl": "https://www.shadcn.io/blocks/billing-abandoned-checkout-alert",
    "status": "collected",
    "description": "在用户即将放弃购物车时弹出限时 10% 折扣挽留提醒与倒计时时钟。",
    "tags": [
      "Billing",
      "Conversion",
      "Alert"
    ],
    "componentKey": "shadcnio-billing-alert"
  },
  {
    "id": "shadcn-io-admin-navbar",
    "name": "Navbar Admin Panel Header",
    "nameCn": "企业管理中台全功能导航顶栏",
    "category": "block",
    "siteId": "shadcn-io",
    "siteName": "shadcn.io",
    "siteUrl": "https://www.shadcn.io/blocks",
    "originUrl": "https://www.shadcn.io/blocks/navbar-admin-panel",
    "status": "collected",
    "description": "包含环境指示芯片 (Production/Staging)、未读通知徽标与全局审计快捷按钮。",
    "tags": [
      "Navbar",
      "Admin",
      "Header"
    ],
    "componentKey": "shadcnio-admin-navbar"
  },
  {
    "id": "shadcn-io-locked-login",
    "name": "Login Account Locked Security",
    "nameCn": "账户风控冻结与邮件解锁申诉卡",
    "category": "block",
    "siteId": "shadcn-io",
    "siteName": "shadcn.io",
    "siteUrl": "https://www.shadcn.io/blocks",
    "originUrl": "https://www.shadcn.io/blocks/login-account-locked",
    "status": "collected",
    "description": "在检测到异常异地登录或多次密码错误时激活的防护卡，支持向预留邮箱派发一次性解锁链接。",
    "tags": [
      "Security",
      "Login",
      "AccountLocked"
    ],
    "componentKey": "shadcnio-locked-login"
  },
  {
    "id": "shadcn-io-solaris-template",
    "name": "Solaris Clean Landing Template",
    "nameCn": "Solaris 纯白科技落地页模板",
    "category": "template",
    "siteId": "shadcn-io",
    "siteName": "shadcn.io",
    "siteUrl": "https://www.shadcn.io/template",
    "originUrl": "https://www.shadcn.io/template/solaris",
    "status": "collected",
    "description": "以极致白灰留白与优雅微动效著称的企业级官方产品介绍模板。",
    "tags": [
      "Template",
      "Solaris",
      "Landing"
    ],
    "componentKey": "shadcnio-solaris-template"
  },
  {
    "id": "shadcn-io-reframe-template",
    "name": "Reframe Enterprise Dashboard Template",
    "nameCn": "Reframe 企业级管理中台整页模板",
    "category": "template",
    "siteId": "shadcn-io",
    "siteName": "shadcn.io",
    "siteUrl": "https://www.shadcn.io/template",
    "originUrl": "https://www.shadcn.io/template/reframe",
    "status": "collected",
    "description": "覆盖多维度数据过滤、图表分析与组织权限的现代响应式中后台完整模板。",
    "tags": [
      "Template",
      "Reframe",
      "Dashboard"
    ],
    "componentKey": "shadcnio-reframe-template"
  },
  {
    "id": "motion-text-effect",
    "name": "Text Effect Staggered Reveal",
    "nameCn": "字符/分词逐字进入动效",
    "category": "component",
    "siteId": "motion-primitives",
    "siteName": "Motion Primitives",
    "siteUrl": "https://motion-primitives.com",
    "originUrl": "https://motion-primitives.com/docs/text-effect",
    "status": "collected",
    "description": "利用 Framer Motion 实现字符或分词级别的弹簧渐入、模糊消除与重新播放控制。",
    "tags": [
      "Motion",
      "Typography",
      "Animation"
    ],
    "componentKey": "motion-text-effect"
  },
  {
    "id": "motion-border-trail",
    "name": "Border Trail Flowing Light",
    "nameCn": "无限轨迹流光跑马边框",
    "category": "component",
    "siteId": "motion-primitives",
    "siteName": "Motion Primitives",
    "siteUrl": "https://motion-primitives.com",
    "originUrl": "https://motion-primitives.com/docs/border-trail",
    "status": "collected",
    "description": "沿矩形边框连续循环运转的无形光束粒子，大幅提升核心卖点卡片点击率。",
    "tags": [
      "Motion",
      "Border",
      "Trail"
    ],
    "componentKey": "motion-border-trail"
  },
  {
    "id": "motion-animated-bg",
    "name": "Animated Background Pill",
    "nameCn": "平滑滑块背景跟随药丸",
    "category": "component",
    "siteId": "motion-primitives",
    "siteName": "Motion Primitives",
    "siteUrl": "https://motion-primitives.com",
    "originUrl": "https://motion-primitives.com/docs/animated-background",
    "status": "collected",
    "description": "利用 Framer Motion layoutId 在多个选项卡之间丝滑平移的激活背景。",
    "tags": [
      "Motion",
      "LayoutId",
      "Tabs"
    ],
    "componentKey": "motion-animated-bg"
  },
  {
    "id": "eldora-device-mockups",
    "name": "Responsive Device Browser Mockup",
    "nameCn": "拟真 macOS Safari 浏览器外壳",
    "category": "component",
    "siteId": "eldora",
    "siteName": "Eldora UI",
    "siteUrl": "https://www.eldoraui.site/docs/components",
    "originUrl": "https://www.eldoraui.site/docs/components/browser",
    "status": "collected",
    "description": "自带交通灯窗口按钮、安全协议锁与地址栏的高保真外壳，内嵌真实可交互网页组件。",
    "tags": [
      "Component",
      "Mockup",
      "Safari",
      "Container"
    ],
    "componentKey": "eldora-browser-mockup"
  },
  {
    "id": "eldora-phone-mockup",
    "name": "iPhone 17 Pro Device Shell",
    "nameCn": "iPhone 17 Pro 高保真设备外壳",
    "category": "component",
    "siteId": "eldora",
    "siteName": "Eldora UI",
    "siteUrl": "https://www.eldoraui.site/docs/components",
    "originUrl": "https://www.eldoraui.site/docs/components/iphone-17-pro",
    "status": "collected",
    "description": "带灵动岛黑色打孔与超细钛金属边框的拟真移动端演示容器。",
    "tags": [
      "Component",
      "Mockup",
      "Mobile"
    ],
    "componentKey": "eldora-phone-mockup"
  },
  {
    "id": "kibo-avatar-stack",
    "name": "Avatar Stack Overlap",
    "nameCn": "多人协作堆叠头像组",
    "category": "component",
    "siteId": "kibo",
    "siteName": "Kibo UI",
    "siteUrl": "https://www.kibo-ui.com/components/table",
    "originUrl": "https://www.kibo-ui.com/components/avatar-stack",
    "status": "collected",
    "description": "带有悬停层级抬升、在线状态指示绿点与溢出用户数折叠面板的协同基元。",
    "tags": [
      "Component",
      "Collaboration",
      "Avatar"
    ],
    "componentKey": "kibo-avatar-stack"
  },
  {
    "id": "kibo-multi-cursor",
    "name": "Multi-user Live Cursor Canvas",
    "nameCn": "实时协同多光标演练场",
    "category": "component",
    "siteId": "kibo",
    "siteName": "Kibo UI",
    "siteUrl": "https://www.kibo-ui.com/components/table",
    "originUrl": "https://www.kibo-ui.com/components/cursor",
    "status": "collected",
    "description": "模拟 Figma/Notion 多人协同在线编辑时各自带颜色与姓名标签的光标跟随动画。",
    "tags": [
      "Component",
      "Collaboration",
      "Cursor",
      "Canvas"
    ],
    "componentKey": "kibo-multi-cursor"
  },
  {
    "id": "kibo-gantt-bar",
    "name": "Gantt Roadmap Milestone Bar",
    "nameCn": "甘特图与里程碑任务条",
    "category": "component",
    "siteId": "kibo",
    "siteName": "Kibo UI",
    "siteUrl": "https://www.kibo-ui.com/components/table",
    "originUrl": "https://www.kibo-ui.com/components/gantt",
    "status": "collected",
    "description": "项目管理核心组件：任务起止区间条、进度百分比填充与敏捷冲刺状态芯片。",
    "tags": [
      "Component",
      "ProjectManagement",
      "Gantt"
    ],
    "componentKey": "kibo-gantt-bar"
  },
  {
    "id": "kibo-code-snippet",
    "name": "Interactive Code Sandbox Snippet",
    "nameCn": "带高亮与沙盒代码容器",
    "category": "component",
    "siteId": "kibo",
    "siteName": "Kibo UI",
    "siteUrl": "https://www.kibo-ui.com/components/table",
    "originUrl": "https://www.kibo-ui.com/components/code-block",
    "status": "collected",
    "description": "支持一键复制、行号标注与多语言 Tab 切换的高保真开发者代码块。",
    "tags": [
      "Code",
      "Snippet",
      "Kibo"
    ],
    "componentKey": "kibo-code-snippet"
  },
  {
    "id": "reui-data-grid",
    "name": "Enterprise Data Grid with Pinning",
    "nameCn": "支持列冻结的企业级表格",
    "category": "component",
    "siteId": "reui",
    "siteName": "ReUI",
    "siteUrl": "https://reui.io/components",
    "originUrl": "https://reui.io/components/data-grid",
    "status": "collected",
    "description": "支持左侧首列冻结、单据状态实时修改与列宽拖拽调整的高阶中后台数据表格。",
    "tags": [
      "Component",
      "Enterprise",
      "DataGrid",
      "ReUI"
    ],
    "componentKey": "reui-data-grid"
  },
  {
    "id": "reui-file-upload",
    "name": "Batch Upload with Progress Bars",
    "nameCn": "带实时进度条的多文件上传容器",
    "category": "component",
    "siteId": "reui",
    "siteName": "ReUI",
    "siteUrl": "https://reui.io/components",
    "originUrl": "https://reui.io/components/file-upload",
    "status": "collected",
    "description": "展示单文件上传百分比、即时取消按键与成功校验标志。",
    "tags": [
      "Upload",
      "Progress",
      "ReUI"
    ],
    "componentKey": "reui-file-upload"
  },
  {
    "id": "mynaui-segmented-nav",
    "name": "Myna Segmented Navigation Pill",
    "nameCn": "分段吸附胶囊导航器",
    "category": "component",
    "siteId": "mynaui",
    "siteName": "MynaUI",
    "siteUrl": "https://mynaui.com",
    "originUrl": "https://mynaui.com/components/button-groups",
    "status": "collected",
    "description": "严密依照 Figma 像素网格对齐，带有小巧微徽标与数字计数器的分段式切换导航栏。",
    "tags": [
      "Component",
      "Navigation",
      "Segmented",
      "Figma"
    ],
    "componentKey": "mynaui-segmented-nav"
  },
  {
    "id": "mynaui-pill-badges",
    "name": "Status Dot Metric Badges",
    "nameCn": "带状态光点的圆角微徽标编组",
    "category": "component",
    "siteId": "mynaui",
    "siteName": "MynaUI",
    "siteUrl": "https://mynaui.com",
    "originUrl": "https://mynaui.com/components/badge",
    "status": "collected",
    "description": "包含实时运行、已构建、告警等多种微状态指示的精细徽标套件。",
    "tags": [
      "Badge",
      "MynaUI",
      "Figma"
    ],
    "componentKey": "mynaui-pill-badges"
  },
  {
    "id": "shadcn-charts-area",
    "name": "Interactive Gradient Area Chart",
    "nameCn": "双色平滑渐变面积图",
    "category": "component",
    "siteId": "shadcn-charts",
    "siteName": "shadcn/ui Charts",
    "siteUrl": "https://ui.shadcn.com/charts",
    "originUrl": "https://ui.shadcn.com/charts/area",
    "status": "collected",
    "description": "官方最新推出的无障碍高保真图表，具备自适应暗黑流光渐变填充与微互动数据 Tooltip。",
    "tags": [
      "Chart",
      "Recharts",
      "Shadcn",
      "Area"
    ],
    "componentKey": "shadcn-charts-area"
  },
  {
    "id": "shadcn-charts-bar",
    "name": "Stacked Activity Bar Chart",
    "nameCn": "带高亮交互的圆角多柱图",
    "category": "component",
    "siteId": "shadcn-charts",
    "siteName": "shadcn/ui Charts",
    "siteUrl": "https://ui.shadcn.com/charts",
    "originUrl": "https://ui.shadcn.com/charts/bar",
    "status": "collected",
    "description": "支持双维度数据堆叠对比、圆角倒角与活跃柱体高亮聚焦。",
    "tags": [
      "Chart",
      "Bar",
      "Shadcn"
    ],
    "componentKey": "shadcn-charts-bar"
  },
  {
    "id": "shadcn-command",
    "name": "Command Palette ⌘K Quick Search",
    "nameCn": "全局快捷搜索与命令选单",
    "category": "component",
    "siteId": "shadcn",
    "siteName": "ui.shadcn.com",
    "siteUrl": "https://ui.shadcn.com",
    "originUrl": "https://ui.shadcn.com/docs/components/command",
    "status": "collected",
    "description": "支持键盘导航、拼音/英文字符即时模糊检索与多分组操作选单。",
    "tags": [
      "Command",
      "Search",
      "Navigation"
    ],
    "componentKey": "shadcn-command-demo"
  },
  {
    "id": "shadcn-tabs",
    "name": "Segmented Tabs Switcher",
    "nameCn": "平滑滑动分段选项卡",
    "category": "component",
    "siteId": "shadcn",
    "siteName": "ui.shadcn.com",
    "siteUrl": "https://ui.shadcn.com",
    "originUrl": "https://ui.shadcn.com/docs/components/tabs",
    "status": "collected",
    "description": "无缝切换不同面板视图，支持键盘左右快捷导航与背景滑块动画。",
    "tags": [
      "Tabs",
      "Navigation",
      "Layout"
    ],
    "componentKey": "shadcn-tabs-demo"
  },
  {
    "id": "shadcn-carousel",
    "name": "Embla-powered Media Carousel",
    "nameCn": "流式媒体与卡片轮播走马灯",
    "category": "component",
    "siteId": "shadcn",
    "siteName": "ui.shadcn.com",
    "siteUrl": "https://ui.shadcn.com",
    "originUrl": "https://ui.shadcn.com/docs/components/carousel",
    "status": "collected",
    "description": "支持手势滑动手感、上一张/下一张切换控制与当前索引指示点。",
    "tags": [
      "Carousel",
      "Media",
      "Display"
    ],
    "componentKey": "shadcn-carousel-demo"
  },
  {
    "id": "shadcn-sheet",
    "name": "Slide-over Drawer / Sheet",
    "nameCn": "侧边滑出式抽屉面板",
    "category": "component",
    "siteId": "shadcn",
    "siteName": "ui.shadcn.com",
    "siteUrl": "https://ui.shadcn.com",
    "originUrl": "https://ui.shadcn.com/docs/components/sheet",
    "status": "collected",
    "description": "用于在不跳出当前主工作流的情况下进行表单填写、过滤器配置或详情审查。",
    "tags": [
      "Sheet",
      "Drawer",
      "Overlay"
    ],
    "componentKey": "shadcn-sheet-demo"
  },
  {
    "id": "shadcn-combobox",
    "name": "Searchable Combobox with Popover",
    "nameCn": "带搜索与标签过滤的组合下拉框",
    "category": "component",
    "siteId": "shadcn",
    "siteName": "ui.shadcn.com",
    "siteUrl": "https://ui.shadcn.com",
    "originUrl": "https://ui.shadcn.com/docs/components/combobox",
    "status": "collected",
    "description": "轻量级 Popover 下拉，支持即时输入关键词高亮过滤与单选/多选标签。",
    "tags": [
      "Combobox",
      "Select",
      "Form"
    ],
    "componentKey": "shadcn-combobox-demo"
  },
  {
    "id": "shadcn-drawer",
    "name": "Bottom Slide Drawer for Mobile & Web",
    "nameCn": "自适应底部上拉弹窗抽屉",
    "category": "component",
    "siteId": "shadcn",
    "siteName": "ui.shadcn.com",
    "siteUrl": "https://ui.shadcn.com",
    "originUrl": "https://ui.shadcn.com/docs/components/drawer",
    "status": "collected",
    "description": "具有仿 iOS 原生阻尼手感的手势拖拽抽屉，专为触控与移动端优化。",
    "tags": [
      "Drawer",
      "Mobile",
      "Overlay"
    ],
    "componentKey": "shadcn-drawer-demo"
  },
  {
    "id": "shadcn-toggle-group",
    "name": "Multi-state Toggle Button Group",
    "nameCn": "富文本多状态切换开关按钮组",
    "category": "component",
    "siteId": "shadcn",
    "siteName": "ui.shadcn.com",
    "siteUrl": "https://ui.shadcn.com",
    "originUrl": "https://ui.shadcn.com/docs/components/toggle-group",
    "status": "collected",
    "description": "用于排版控制、视图模式（列表/网格/紧凑）或文字加粗/斜体选定。",
    "tags": [
      "Toggle",
      "Button",
      "Form"
    ],
    "componentKey": "shadcn-toggle-group-demo"
  },
  {
    "id": "shadcn-alert-dialog",
    "name": "Destructive Action Confirm Modal",
    "nameCn": "危险操作高危确认模态对话框",
    "category": "component",
    "siteId": "shadcn",
    "siteName": "ui.shadcn.com",
    "siteUrl": "https://ui.shadcn.com",
    "originUrl": "https://ui.shadcn.com/docs/components/alert-dialog",
    "status": "collected",
    "description": "阻断式弹出层，强制用户二次确认删除项目、重置凭证等不可逆操作。",
    "tags": [
      "Dialog",
      "Alert",
      "Overlay"
    ],
    "componentKey": "shadcn-alert-dialog-demo"
  },
  {
    "id": "shadcn-aspect-ratio",
    "name": "Responsive Aspect Ratio Media Box",
    "nameCn": "固定宽高比响应式容器",
    "category": "component",
    "siteId": "shadcn",
    "siteName": "ui.shadcn.com",
    "siteUrl": "https://ui.shadcn.com",
    "originUrl": "https://ui.shadcn.com/docs/components/aspect-ratio",
    "status": "collected",
    "description": "严格按照 16:9 / 4:3 / 1:1 保持容器比例，彻底避免图片或视频抖动与破位。",
    "tags": [
      "AspectRatio",
      "Media",
      "Layout"
    ],
    "componentKey": "shadcn-aspect-ratio-demo"
  },
  {
    "id": "magicui-bento-grid",
    "name": "Bento Grid",
    "nameCn": "Bento 便当盒现代化视觉网格",
    "category": "block",
    "siteId": "magicui",
    "siteName": "magicui.design",
    "siteUrl": "https://magicui.design",
    "originUrl": "https://magicui.design/docs/components/bento-grid",
    "status": "collected",
    "description": "苹果风格非对称卡片矩阵，集成微动效背景、渐变图标与悬浮深度投影。",
    "tags": [
      "Bento",
      "Grid",
      "Marketing"
    ],
    "componentKey": "magicui-bento-grid-demo"
  },
  {
    "id": "magicui-animated-beam",
    "name": "Animated Beam",
    "nameCn": "双向光束能量传导路径动画",
    "category": "component",
    "siteId": "magicui",
    "siteName": "magicui.design",
    "siteUrl": "https://magicui.design",
    "originUrl": "https://magicui.design/docs/components/animated-beam",
    "status": "collected",
    "description": "SVG 贝塞尔曲线光脉冲流动，用于直观展示云端数据同步与微服务通信。",
    "tags": [
      "AnimatedBeam",
      "SVG",
      "Motion"
    ],
    "componentKey": "magicui-animated-beam-demo"
  },
  {
    "id": "magicui-particles",
    "name": "Particles",
    "nameCn": "交互式轻量粒子星空画布",
    "category": "component",
    "siteId": "magicui",
    "siteName": "magicui.design",
    "siteUrl": "https://magicui.design",
    "originUrl": "https://magicui.design/docs/components/particles",
    "status": "collected",
    "description": "纯原生 Canvas 高性能粒子悬浮，支持鼠标指针斥力与粒子连接线。",
    "tags": [
      "Particles",
      "Canvas",
      "Background"
    ],
    "componentKey": "magicui-particles-demo"
  },
  {
    "id": "magicui-border-beam",
    "name": "Border Beam",
    "nameCn": "卡片边框高光流转环绕激光",
    "category": "component",
    "siteId": "magicui",
    "siteName": "magicui.design",
    "siteUrl": "https://magicui.design",
    "originUrl": "https://magicui.design/docs/components/border-beam",
    "status": "collected",
    "description": "通过 CSS 关键帧驱动高亮渐变色块在卡片四边无缝循环循环巡航。",
    "tags": [
      "BorderBeam",
      "Animation",
      "Card"
    ],
    "componentKey": "magicui-border-beam-demo"
  },
  {
    "id": "magicui-shine-border",
    "name": "Shine Border",
    "nameCn": "动态金属高光发光边框",
    "category": "component",
    "siteId": "magicui",
    "siteName": "magicui.design",
    "siteUrl": "https://magicui.design",
    "originUrl": "https://magicui.design/docs/components/shine-border",
    "status": "collected",
    "description": "多色谱动态渐变边缘环绕，为重点 CTA 卡片赋予奢华科技质感。",
    "tags": [
      "ShineBorder",
      "Border",
      "Effect"
    ],
    "componentKey": "magicui-shine-border-demo"
  },
  {
    "id": "magicui-number-ticker",
    "name": "Number Ticker",
    "nameCn": "弹簧阻尼数字极速滚动计数器",
    "category": "component",
    "siteId": "magicui",
    "siteName": "magicui.design",
    "siteUrl": "https://magicui.design",
    "originUrl": "https://magicui.design/docs/components/number-ticker",
    "status": "collected",
    "description": "通过滚动视图触发平滑阻尼数字自增，完美呈现 ARR、用户量与性能提升比。",
    "tags": [
      "NumberTicker",
      "Stats",
      "Motion"
    ],
    "componentKey": "magicui-number-ticker-demo"
  },
  {
    "id": "magicui-word-rotate",
    "name": "Word Rotate",
    "nameCn": "关键词翻转滚动文字动效",
    "category": "component",
    "siteId": "magicui",
    "siteName": "magicui.design",
    "siteUrl": "https://magicui.design",
    "originUrl": "https://magicui.design/docs/components/word-rotate",
    "status": "collected",
    "description": "在 Hero 标语中定时垂直翻滚替换核心关键词，极具吸引力。",
    "tags": [
      "Typography",
      "Text",
      "Hero"
    ],
    "componentKey": "magicui-word-rotate-demo"
  },
  {
    "id": "magicui-confetti",
    "name": "Confetti",
    "nameCn": "礼花喷射庆典交互特效",
    "category": "component",
    "siteId": "magicui",
    "siteName": "magicui.design",
    "siteUrl": "https://magicui.design",
    "originUrl": "https://magicui.design/docs/components/confetti",
    "status": "collected",
    "description": "点击支付成功或达成目标时触发五彩缤纷的纸屑礼花飞溅动效。",
    "tags": [
      "Confetti",
      "Celebration",
      "Interaction"
    ],
    "componentKey": "magicui-confetti-demo"
  },
  {
    "id": "aceternity-lamp-effect",
    "name": "Lamp Header Glow with Volumetric Light",
    "nameCn": "聚光灯顶部神圣光锥照亮区块",
    "category": "block",
    "siteId": "aceternity",
    "siteName": "Aceternity UI",
    "siteUrl": "https://ui.aceternity.com",
    "originUrl": "https://ui.aceternity.com/components/lamp-effect",
    "status": "collected",
    "description": "具有电影级漫射光照的顶部聚光灯区块，聚焦产品核心 Slogan。",
    "tags": [
      "Lamp",
      "Hero",
      "Light"
    ],
    "componentKey": "aceternity-lamp-effect-demo"
  },
  {
    "id": "aceternity-background-beams",
    "name": "Background Beams Dynamic Light Paths",
    "nameCn": "背景多维流动光径与交织光栅",
    "category": "block",
    "siteId": "aceternity",
    "siteName": "Aceternity UI",
    "siteUrl": "https://ui.aceternity.com",
    "originUrl": "https://ui.aceternity.com/components/background-beams",
    "status": "collected",
    "description": "复杂的 SVG 射线交汇与光晕渐隐，构建深邃的夜间模式科技背景。",
    "tags": [
      "BackgroundBeams",
      "Hero",
      "Darkmode"
    ],
    "componentKey": "aceternity-background-beams-demo"
  },
  {
    "id": "aceternity-wobbly-card",
    "name": "Wobbly Spring Interactive Physics Card",
    "nameCn": "物理果冻阻尼弹性悬浮卡片",
    "category": "component",
    "siteId": "aceternity",
    "siteName": "Aceternity UI",
    "siteUrl": "https://ui.aceternity.com",
    "originUrl": "https://ui.aceternity.com/components/wobbly-card",
    "status": "collected",
    "description": "基于弹簧物理学，跟随鼠标悬停加速度产生生动果冻形变响应。",
    "tags": [
      "WobblyCard",
      "Physics",
      "Card"
    ],
    "componentKey": "aceternity-wobbly-card-demo"
  },
  {
    "id": "aceternity-hero-highlight",
    "name": "Hero Highlight Animated Highlighter Stroke",
    "nameCn": "荧光笔刷动态高亮划线标语",
    "category": "component",
    "siteId": "aceternity",
    "siteName": "Aceternity UI",
    "siteUrl": "https://ui.aceternity.com",
    "originUrl": "https://ui.aceternity.com/components/hero-highlight",
    "status": "collected",
    "description": "模拟真实荧光手绘笔触从左至右划过核心词汇的动态墨水蔓延效果。",
    "tags": [
      "Highlighter",
      "Text",
      "Hero"
    ],
    "componentKey": "aceternity-hero-highlight-demo"
  },
  {
    "id": "aceternity-typewriter",
    "name": "Typewriter Effect with Blinking Cursor",
    "nameCn": "真实打字机字母逐字浮现特效",
    "category": "component",
    "siteId": "aceternity",
    "siteName": "Aceternity UI",
    "siteUrl": "https://ui.aceternity.com",
    "originUrl": "https://ui.aceternity.com/components/typewriter-effect",
    "status": "collected",
    "description": "带闪烁光标与智能停顿节奏的代码/语句逐字输入动效。",
    "tags": [
      "Typewriter",
      "Text",
      "Animation"
    ],
    "componentKey": "aceternity-typewriter-demo"
  },
  {
    "id": "aceternity-card-hover",
    "name": "Card Hover Radial Spotlight Effect",
    "nameCn": "径向聚光灯探照跟随卡片阵列",
    "category": "block",
    "siteId": "aceternity",
    "siteName": "Aceternity UI",
    "siteUrl": "https://ui.aceternity.com",
    "originUrl": "https://ui.aceternity.com/components/card-hover-effect",
    "status": "collected",
    "description": "鼠标划过卡片时，背景出现柔和的探照灯高光并跟随光标流动。",
    "tags": [
      "Spotlight",
      "Card",
      "Grid"
    ],
    "componentKey": "aceternity-card-hover-demo"
  },
  {
    "id": "aceternity-tracing-beam",
    "name": "Tracing Beam Scroll Progress Indicator",
    "nameCn": "页面阅读长文描边寻迹光线",
    "category": "component",
    "siteId": "aceternity",
    "siteName": "Aceternity UI",
    "siteUrl": "https://ui.aceternity.com",
    "originUrl": "https://ui.aceternity.com/components/tracing-beam",
    "status": "collected",
    "description": "垂直左侧导轨跟随滚动位置逐步绘制点亮的光轨与发光节点。",
    "tags": [
      "TracingBeam",
      "Scroll",
      "Progress"
    ],
    "componentKey": "aceternity-tracing-beam-demo"
  },
  {
    "id": "shadcnblocks-pricing-comparison",
    "name": "Feature Matrix & Tier Comparison",
    "nameCn": "企业版功能对比与多档定价表格",
    "category": "block",
    "siteId": "shadcnblocks",
    "siteName": "Shadcnblocks",
    "siteUrl": "https://www.shadcnblocks.com",
    "originUrl": "https://www.shadcnblocks.com/blocks/pricing",
    "status": "collected",
    "description": "支持按月/按年 20% 折扣即时切换，清晰比对 Free、Pro 与 Enterprise 权限。",
    "tags": [
      "Pricing",
      "Matrix",
      "SaaS"
    ],
    "componentKey": "shadcnblocks-pricing-demo"
  },
  {
    "id": "shadcnblocks-testimonials-carousel",
    "name": "Verified Customer Reviews Wall",
    "nameCn": "带星级评分与社交验证的客户赞誉墙",
    "category": "block",
    "siteId": "shadcnblocks",
    "siteName": "Shadcnblocks",
    "siteUrl": "https://www.shadcnblocks.com",
    "originUrl": "https://www.shadcnblocks.com/blocks/testimonial",
    "status": "collected",
    "description": "真实头像、公司 Logo、五星好评与推特实名推介引言流式排版。",
    "tags": [
      "Testimonials",
      "SocialProof",
      "Marketing"
    ],
    "componentKey": "shadcnblocks-testimonials-demo"
  },
  {
    "id": "shadcnblocks-feature-grid-bento",
    "name": "Multi-column Bento Product Features",
    "nameCn": "三列交互式核心特性亮点方阵",
    "category": "block",
    "siteId": "shadcnblocks",
    "siteName": "Shadcnblocks",
    "siteUrl": "https://www.shadcnblocks.com",
    "originUrl": "https://www.shadcnblocks.com/blocks/feature",
    "status": "collected",
    "description": "图文结合、带悬浮高亮边框与标签的高转化特性展示网格。",
    "tags": [
      "Features",
      "Grid",
      "Product"
    ],
    "componentKey": "shadcnblocks-feature-demo"
  },
  {
    "id": "shadcnblocks-stats-counter",
    "name": "Metric Milestones & Impact Numbers",
    "nameCn": "量化业务指标与里程碑数据看板",
    "category": "block",
    "siteId": "shadcnblocks",
    "siteName": "Shadcnblocks",
    "siteUrl": "https://www.shadcnblocks.com",
    "originUrl": "https://www.shadcnblocks.com/blocks/stats",
    "status": "collected",
    "description": "大号数字加粗排版、环比增幅百分比徽章与权威信赖背书。",
    "tags": [
      "Stats",
      "Metrics",
      "Numbers"
    ],
    "componentKey": "shadcnblocks-stats-demo"
  },
  {
    "id": "shadcnblocks-faq-accordion",
    "name": "Enterprise Support FAQ with Category Tabs",
    "nameCn": "带分类搜索的常见问题折叠问答",
    "category": "block",
    "siteId": "shadcnblocks",
    "siteName": "Shadcnblocks",
    "siteUrl": "https://www.shadcnblocks.com",
    "originUrl": "https://www.shadcnblocks.com/blocks/faq",
    "status": "collected",
    "description": "覆盖计费、数据合规、部署集成的平滑折叠手风琴面板。",
    "tags": [
      "FAQ",
      "Accordion",
      "Support"
    ],
    "componentKey": "shadcnblocks-faq-demo"
  },
  {
    "id": "shadcnblocks-cta-banner",
    "name": "High Conversion Gradient Call-to-Action",
    "nameCn": "渐变高光行动召集令横幅 (CTA)",
    "category": "block",
    "siteId": "shadcnblocks",
    "siteName": "Shadcnblocks",
    "siteUrl": "https://www.shadcnblocks.com",
    "originUrl": "https://www.shadcnblocks.com/blocks/cta",
    "status": "collected",
    "description": "内置邮箱快速提交、14天免费试用免绑卡承诺与双主按钮引导。",
    "tags": [
      "CTA",
      "Banner",
      "Conversion"
    ],
    "componentKey": "shadcnblocks-cta-demo"
  },
  {
    "id": "shadcn-charts-line",
    "name": "Bi-weekly Revenue Trend Line Chart",
    "nameCn": "双周营收平滑渐变曲线图",
    "category": "component",
    "siteId": "shadcn-charts",
    "siteName": "shadcn/ui Charts",
    "siteUrl": "https://ui.shadcn.com/charts",
    "originUrl": "https://ui.shadcn.com/charts/line",
    "status": "collected",
    "description": "高保真贝塞尔曲线，带数据点高亮圈和网格参考线。",
    "tags": [
      "LineChart",
      "Charts",
      "Analytics"
    ],
    "componentKey": "shadcn-charts-line-demo"
  },
  {
    "id": "shadcn-charts-pie",
    "name": "Donut Segmented Traffic Distribution Pie",
    "nameCn": "甜甜圈环形流量来源占比饼图",
    "category": "component",
    "siteId": "shadcn-charts",
    "siteName": "shadcn/ui Charts",
    "siteUrl": "https://ui.shadcn.com/charts",
    "originUrl": "https://ui.shadcn.com/charts/pie",
    "status": "collected",
    "description": "清晰展示直接访问、自然搜索与社交媒体来源的环形数据分布。",
    "tags": [
      "PieChart",
      "Donut",
      "Traffic"
    ],
    "componentKey": "shadcn-charts-pie-demo"
  },
  {
    "id": "shadcn-charts-radar",
    "name": "Multi-axis Performance Skill Radar",
    "nameCn": "多维能力与指标蜘蛛网雷达图",
    "category": "component",
    "siteId": "shadcn-charts",
    "siteName": "shadcn/ui Charts",
    "siteUrl": "https://ui.shadcn.com/charts",
    "originUrl": "https://ui.shadcn.com/charts/radar",
    "status": "collected",
    "description": "用于算法吞吐量、响应延迟、稳定性与并发能力的综合性评定雷达。",
    "tags": [
      "RadarChart",
      "Metrics",
      "Charts"
    ],
    "componentKey": "shadcn-charts-radar-demo"
  },
  {
    "id": "shadcn-charts-radial",
    "name": "Goal Completion Radial Gauge Bar",
    "nameCn": "环形进度仪表盘与达成率统计",
    "category": "component",
    "siteId": "shadcn-charts",
    "siteName": "shadcn/ui Charts",
    "siteUrl": "https://ui.shadcn.com/charts",
    "originUrl": "https://ui.shadcn.com/charts/radial",
    "status": "collected",
    "description": "类似 Apple Watch 健身圆环的多层嵌套环形进度统计。",
    "tags": [
      "RadialBar",
      "Progress",
      "Gauge"
    ],
    "componentKey": "shadcn-charts-radial-demo"
  },
  {
    "id": "motion-morphing-dialog",
    "name": "Expanding Morphing Card to Dialog Modal",
    "nameCn": "卡片无缝平滑放大变形为弹窗",
    "category": "component",
    "siteId": "motion-primitives",
    "siteName": "Motion Primitives",
    "siteUrl": "https://motion-primitives.com",
    "originUrl": "https://motion-primitives.com/docs/morphing-dialog",
    "status": "collected",
    "description": "利用 layoutId 共享元素形变，点击卡片直接原地展开为全功能详情对话框。",
    "tags": [
      "Morphing",
      "Dialog",
      "SharedLayout"
    ],
    "componentKey": "motion-morphing-dialog-demo"
  },
  {
    "id": "motion-infinite-slider",
    "name": "Continuous Smooth Velocity Marquee Slider",
    "nameCn": "无缝恒速无跳动无限循环滑块",
    "category": "component",
    "siteId": "motion-primitives",
    "siteName": "Motion Primitives",
    "siteUrl": "https://motion-primitives.com",
    "originUrl": "https://motion-primitives.com/docs/infinite-slider",
    "status": "collected",
    "description": "基于 Framer Motion useAnimationFrame 的平滑跑马灯，鼠标悬停时柔和减速停靠。",
    "tags": [
      "Slider",
      "Marquee",
      "Infinite"
    ],
    "componentKey": "motion-infinite-slider-demo"
  },
  {
    "id": "motion-accordion-spring",
    "name": "Physics Spring Collapsible Accordion",
    "nameCn": "弹性物理阻尼折叠手风琴",
    "category": "component",
    "siteId": "motion-primitives",
    "siteName": "Motion Primitives",
    "siteUrl": "https://motion-primitives.com",
    "originUrl": "https://motion-primitives.com/docs/accordion",
    "status": "collected",
    "description": "高度自适应展开与折叠，带有自然的反弹余震感与内容淡入。",
    "tags": [
      "Accordion",
      "Spring",
      "Motion"
    ],
    "componentKey": "motion-accordion-demo"
  },
  {
    "id": "kibo-kanban-board",
    "name": "Columnar Kanban Board with Drag States",
    "nameCn": "极简多泳道敏捷任务看板",
    "category": "block",
    "siteId": "kibo",
    "siteName": "Kibo UI",
    "siteUrl": "https://www.kibo-ui.com",
    "originUrl": "https://www.kibo-ui.com/components/kanban",
    "status": "collected",
    "description": "支持待办(To Do)、处理中(In Progress)与已完成(Done)卡片快速状态变更与标签管理。",
    "tags": [
      "Kanban",
      "Board",
      "Agile"
    ],
    "componentKey": "kibo-kanban-demo"
  },
  {
    "id": "kibo-timeline-audit",
    "name": "Event Stream Timeline with Status Badges",
    "nameCn": "实时事件流与系统操作审计时间线",
    "category": "block",
    "siteId": "kibo",
    "siteName": "Kibo UI",
    "siteUrl": "https://www.kibo-ui.com",
    "originUrl": "https://www.kibo-ui.com/components/timeline",
    "status": "collected",
    "description": "垂直时间轴线串联 Git 提交、部署构建与安全报警通知节点。",
    "tags": [
      "Timeline",
      "Audit",
      "Logs"
    ],
    "componentKey": "kibo-timeline-demo"
  },
  {
    "id": "kibo-audio-player",
    "name": "Waveform Audio Scrubbing Player",
    "nameCn": "带音频声波图与进度拖拽播放器",
    "category": "component",
    "siteId": "kibo",
    "siteName": "Kibo UI",
    "siteUrl": "https://www.kibo-ui.com",
    "originUrl": "https://www.kibo-ui.com/components/audio",
    "status": "collected",
    "description": "可视化波形柱跳动、播放/暂停切换、音量控制与时间步长跳转。",
    "tags": [
      "Audio",
      "Waveform",
      "Media"
    ],
    "componentKey": "kibo-audio-demo"
  },
  {
    "id": "kokonut-ai-prompt-input",
    "name": "Auto-expanding AI Prompt Bar with Model Picker",
    "nameCn": "带模型选择器的自适应展开 AI 对话输入框",
    "category": "component",
    "siteId": "kokonut",
    "siteName": "Kokonut UI",
    "siteUrl": "https://kokonutui.com",
    "originUrl": "https://kokonutui.com/components/ai-input",
    "status": "collected",
    "description": "自适应高度多行输入，支持切换 GPT-4o / Claude 3.5 / DeepSeek 及附带快捷指令胶囊。",
    "tags": [
      "AIInput",
      "Prompt",
      "Chat"
    ],
    "componentKey": "kokonut-ai-prompt-demo"
  },
  {
    "id": "kokonut-profile-dropdown",
    "name": "Multi-account Avatar Switcher & Status Menu",
    "nameCn": "多租户个人档案弹窗与在线状态切换",
    "category": "component",
    "siteId": "kokonut",
    "siteName": "Kokonut UI",
    "siteUrl": "https://kokonutui.com",
    "originUrl": "https://kokonutui.com/components/profile-01",
    "status": "collected",
    "description": "集成了在线/离开状态圆点、存储用量进度条与多团队切换的精致头像菜单。",
    "tags": [
      "Profile",
      "Avatar",
      "Dropdown"
    ],
    "componentKey": "kokonut-profile-demo"
  },
  {
    "id": "shadcnstore-checkout-summary",
    "name": "Multi-item Shopping Cart & Order Summary",
    "nameCn": "电商结账总计卡与优惠券减免卡",
    "category": "block",
    "siteId": "shadcnstore",
    "siteName": "shadcnstore.com",
    "siteUrl": "https://shadcnstore.com",
    "originUrl": "https://shadcnstore.com/blocks/e-commerce/checkout-forms",
    "status": "collected",
    "description": "包含动态增减件数、小计税费自动核算与优惠券代码即时抵扣。",
    "tags": [
      "Checkout",
      "Ecommerce",
      "Cart"
    ],
    "componentKey": "shadcnstore-checkout-demo"
  },
  {
    "id": "shadcnstore-saas-onboarding",
    "name": "Multi-step Wizard Onboarding Checklist",
    "nameCn": "SaaS 新用户激活步骤进度卡",
    "category": "block",
    "siteId": "shadcnstore",
    "siteName": "shadcnstore.com",
    "siteUrl": "https://shadcnstore.com",
    "originUrl": "https://shadcnstore.com/blocks/application/app-shells",
    "status": "collected",
    "description": "清晰引导用户完成团队邀请、域名解析、API 绑定的渐进式任务卡。",
    "tags": [
      "Onboarding",
      "Checklist",
      "SaaS"
    ],
    "componentKey": "shadcnstore-onboarding-demo"
  },
  {
    "id": "beui-arc-picker",
    "name": "Arc Picker Radial Dial",
    "nameCn": "弧形圆环角度与档位旋转拾取器",
    "category": "component",
    "siteId": "beui",
    "siteName": "beui.dev",
    "siteUrl": "https://beui.dev",
    "originUrl": "https://beui.dev/components/motion/arc-picker",
    "status": "collected",
    "description": "具有自然角度惯性阻尼的圆弧交互转盘，用于温度、音量或多档位精密选择。",
    "tags": [
      "ArcPicker",
      "Radial",
      "Motion"
    ],
    "componentKey": "beui-arc-picker-demo"
  },
  {
    "id": "beui-sortable-stack",
    "name": "Sortable Stack Drag Reorder",
    "nameCn": "卡片堆叠拖拽与动态重排序",
    "category": "component",
    "siteId": "beui",
    "siteName": "beui.dev",
    "siteUrl": "https://beui.dev",
    "originUrl": "https://beui.dev/components/motion/sortable-stack",
    "status": "collected",
    "description": "类似物理卡牌抽出的堆叠动画，支持上下滑动切换焦点与层级穿透。",
    "tags": [
      "Sortable",
      "Stack",
      "Cards"
    ],
    "componentKey": "beui-sortable-stack-demo"
  },
  {
    "id": "beui-color-selector",
    "name": "Animated Color Selector Swatches",
    "nameCn": "动态调色板展开与色块脉冲选择器",
    "category": "component",
    "siteId": "beui",
    "siteName": "beui.dev",
    "siteUrl": "https://beui.dev",
    "originUrl": "https://beui.dev/components/motion/color-selector",
    "status": "collected",
    "description": "点击色环扇形放射展开全部主题色，选中色块伴随流体波纹形变效果。",
    "tags": [
      "ColorPicker",
      "Palette",
      "Motion"
    ],
    "componentKey": "beui-color-selector-demo"
  },
  {
    "id": "beui-tilt-card",
    "name": "Tilt Card 3D Perspective Hover",
    "nameCn": "3D 视差倾斜与深度光影悬浮卡片",
    "category": "component",
    "siteId": "beui",
    "siteName": "beui.dev",
    "siteUrl": "https://beui.dev",
    "originUrl": "https://beui.dev/components/motion/tilt-card",
    "status": "collected",
    "description": "高灵敏度响应光标相对坐标，实时计算 pitch/roll 旋转并投射高光反光层。",
    "tags": [
      "Tilt",
      "3D",
      "Card"
    ],
    "componentKey": "beui-tilt-card-demo"
  },
  {
    "id": "beui-expanding-arrow-button",
    "name": "Expanding Arrow CTA Button",
    "nameCn": "箭头位移展开与弹性微动效主按钮",
    "category": "component",
    "siteId": "beui",
    "siteName": "beui.dev",
    "siteUrl": "https://beui.dev",
    "originUrl": "https://beui.dev/components/motion/expanding-arrow-button",
    "status": "collected",
    "description": "悬停时图标右滑破界而出并带动容器胶囊宽度平滑延展，极具点击驱动力。",
    "tags": [
      "Button",
      "Arrow",
      "CTA"
    ],
    "componentKey": "beui-arrow-button-demo"
  },
  {
    "id": "beui-adaptive-stepper",
    "name": "Adaptive Stepper Number Control",
    "nameCn": "自适应手势滑动步进器",
    "category": "component",
    "siteId": "beui",
    "siteName": "beui.dev",
    "siteUrl": "https://beui.dev",
    "originUrl": "https://beui.dev/components/motion/adaptive-stepper",
    "status": "collected",
    "description": "支持左右拖拽手势快速调值与长按连续加速，数字平滑翻牌过渡。",
    "tags": [
      "Stepper",
      "Control",
      "Input"
    ],
    "componentKey": "beui-adaptive-stepper-demo"
  },
  {
    "id": "beui-wheel-picker",
    "name": "Wheel Picker Inertial Scroll",
    "nameCn": "仿 iOS 滚轮式时间与参数滚动选择器",
    "category": "component",
    "siteId": "beui",
    "siteName": "beui.dev",
    "siteUrl": "https://beui.dev",
    "originUrl": "https://beui.dev/components/motion/wheel-picker",
    "status": "collected",
    "description": "仿机械滚轮透视滚动，中央聚光区域自动对齐刻度并产生触感反馈。",
    "tags": [
      "Wheel",
      "Picker",
      "Date"
    ],
    "componentKey": "beui-wheel-picker-demo"
  },
  {
    "id": "beui-animated-toast-stack",
    "name": "Animated Toast Stack Queue",
    "nameCn": "堆叠层叠通知卡片流",
    "category": "component",
    "siteId": "beui",
    "siteName": "beui.dev",
    "siteUrl": "https://beui.dev",
    "originUrl": "https://beui.dev/components/motion/animated-toast-stack",
    "status": "collected",
    "description": "后置通知自动按阶梯缩小并带有半透明景深感，点击悬停时展开列表。",
    "tags": [
      "Toast",
      "Notification",
      "Motion"
    ],
    "componentKey": "beui-toast-stack-demo"
  },
  {
    "id": "beui-action-swap",
    "name": "Action Swap State Morph",
    "nameCn": "双态操作互换与形变动效按钮",
    "category": "component",
    "siteId": "beui",
    "siteName": "beui.dev",
    "siteUrl": "https://beui.dev",
    "originUrl": "https://beui.dev/components/motion/action-swap",
    "status": "collected",
    "description": "从“下载”平滑形变为“进度环”再形变为“打开文件”，全流程一体化无刷新。",
    "tags": [
      "ActionSwap",
      "Morph",
      "Button"
    ],
    "componentKey": "beui-action-swap-demo"
  },
  {
    "id": "beui-dynamic-island",
    "name": "Dynamic Island Capsule Header",
    "nameCn": "灵动岛多模态交互胶囊浮窗",
    "category": "block",
    "siteId": "beui",
    "siteName": "beui.dev",
    "siteUrl": "https://beui.dev",
    "originUrl": "https://beui.dev/components/blocks/dynamic-island",
    "status": "collected",
    "description": "支持在通话、音乐播放、计时器与系统告警间无缝拉伸与形态突变。",
    "tags": [
      "DynamicIsland",
      "Capsule",
      "Header"
    ],
    "componentKey": "beui-dynamic-island-demo"
  },
  {
    "id": "beui-command-palette",
    "name": "Command Palette Fuzzy Quick Launcher",
    "nameCn": "沉浸式全局指令检索中心",
    "category": "block",
    "siteId": "beui",
    "siteName": "beui.dev",
    "siteUrl": "https://beui.dev",
    "originUrl": "https://beui.dev/components/blocks/command-palette",
    "status": "collected",
    "description": "带分组图标、键盘热键绑定与最近操作记录的快捷呼出面板。",
    "tags": [
      "Command",
      "Palette",
      "Search"
    ],
    "componentKey": "beui-command-palette-demo"
  },
  {
    "id": "beui-morphing-search",
    "name": "Morphing Search Expandable Bar",
    "nameCn": "从图标形变展开的流式搜索条",
    "category": "block",
    "siteId": "beui",
    "siteName": "beui.dev",
    "siteUrl": "https://beui.dev",
    "originUrl": "https://beui.dev/components/blocks/morphing-search",
    "status": "collected",
    "description": "静止状态为一个轻量搜索图标，点击后向两侧延展并弹出快捷推荐标签。",
    "tags": [
      "Search",
      "Morphing",
      "Input"
    ],
    "componentKey": "beui-morphing-search-demo"
  },
  {
    "id": "beui-notification-stack",
    "name": "Notification Stack Drawer",
    "nameCn": "多源通知聚合与折叠收纳抽屉",
    "category": "block",
    "siteId": "beui",
    "siteName": "beui.dev",
    "siteUrl": "https://beui.dev",
    "originUrl": "https://beui.dev/components/blocks/notification-stack",
    "status": "collected",
    "description": "将来自 Slack、GitHub、系统邮件的多条警报折叠为整洁卡片，支持一键清空。",
    "tags": [
      "Notification",
      "Stack",
      "Drawer"
    ],
    "componentKey": "beui-notification-stack-demo"
  },
  {
    "id": "beui-availability-scheduler",
    "name": "Availability Scheduler Matrix",
    "nameCn": "每周空闲会议档期滑动预约器",
    "category": "block",
    "siteId": "beui",
    "siteName": "beui.dev",
    "siteUrl": "https://beui.dev",
    "originUrl": "https://beui.dev/components/blocks/availability-scheduler",
    "status": "collected",
    "description": "支持框选周一至周五的可用时间段，自动识别时区冲突并生成预约日历。",
    "tags": [
      "Scheduler",
      "Calendar",
      "Booking"
    ],
    "componentKey": "beui-scheduler-demo"
  },
  {
    "id": "beui-project-folder",
    "name": "Project Folder Skeuomorphic Binder",
    "nameCn": "拟物化项目文件折叠夹与标签卡",
    "category": "block",
    "siteId": "beui",
    "siteName": "beui.dev",
    "siteUrl": "https://beui.dev",
    "originUrl": "https://beui.dev/components/blocks/project-folder",
    "status": "collected",
    "description": "双层文件夹视觉，点击文件夹标签即可上浮出内部包含的设计稿与文档列表。",
    "tags": [
      "Folder",
      "Design",
      "Block"
    ],
    "componentKey": "beui-project-folder-demo"
  },
  {
    "id": "beui-otp-input",
    "name": "OTP Input Segmented Security Code",
    "nameCn": "6格独立聚焦一次性安全验证码",
    "category": "block",
    "siteId": "beui",
    "siteName": "beui.dev",
    "siteUrl": "https://beui.dev",
    "originUrl": "https://beui.dev/components/blocks/otp-input",
    "status": "collected",
    "description": "自动跳转下一格、支持粘贴完整串自动分段分配，并配有校验通过动效。",
    "tags": [
      "OTP",
      "Security",
      "Input"
    ],
    "componentKey": "beui-otp-demo"
  },
  {
    "id": "beui-feedback-widget",
    "name": "Feedback Widget Mood & Comment Box",
    "nameCn": "表情心情评分与轻量反馈悬浮挂件",
    "category": "block",
    "siteId": "beui",
    "siteName": "beui.dev",
    "siteUrl": "https://beui.dev",
    "originUrl": "https://beui.dev/components/blocks/feedback-widget",
    "status": "collected",
    "description": "集成 5 档生动 Emoji 表情选择与单行意见提交，完成后展示感谢动效。",
    "tags": [
      "Feedback",
      "Widget",
      "Rating"
    ],
    "componentKey": "beui-feedback-demo"
  },
  {
    "id": "beui-voice-orb",
    "name": "Voice Orb Real-time Audio Visualizer",
    "nameCn": "AI 实时语音交谈波形流动能量球",
    "category": "component",
    "siteId": "beui",
    "siteName": "beui.dev",
    "siteUrl": "https://beui.dev",
    "originUrl": "https://beui.dev/components/agents/voice-orb",
    "status": "collected",
    "description": "仿 Siri / Gemini Live 的多层彩色流体能量球，随麦克风音量动态波荡起伏。",
    "tags": [
      "VoiceOrb",
      "AI",
      "Audio"
    ],
    "componentKey": "beui-voice-orb-demo"
  },
  {
    "id": "beui-agent-approval-card",
    "name": "Tool Approval Human-in-the-Loop Card",
    "nameCn": "智能体高危工具调用人工审批卡",
    "category": "block",
    "siteId": "beui",
    "siteName": "beui.dev",
    "siteUrl": "https://beui.dev",
    "originUrl": "https://beui.dev/components/agents/approval-card",
    "status": "collected",
    "description": "展示 Agent 计划调用的 Bash 命令行与文件修改 Diff，由工程师授权或驳回。",
    "tags": [
      "Agent",
      "Approval",
      "HITL"
    ],
    "componentKey": "beui-approval-demo"
  },
  {
    "id": "beui-agents-agent-activity",
    "name": "beUI Agent Activity",
    "nameCn": "beUI Agent Activity 动效交互组件",
    "category": "component",
    "siteId": "beui",
    "siteName": "beui.dev",
    "siteUrl": "https://beui.dev",
    "originUrl": "https://beui.dev/components/agents/agent-activity",
    "status": "collected",
    "description": "源自 beui.dev 的高性能 交互基元，支持真实状态响应与微动效。",
    "tags": [
      "beUI",
      "Agent",
      "Motion"
    ],
    "componentKey": "beui-agents-agent-activity-demo"
  },
  {
    "id": "beui-agents-ai-sidebar",
    "name": "beUI Ai Sidebar",
    "nameCn": "beUI Ai Sidebar 动效交互组件",
    "category": "block",
    "siteId": "beui",
    "siteName": "beui.dev",
    "siteUrl": "https://beui.dev",
    "originUrl": "https://beui.dev/components/agents/ai-sidebar",
    "status": "collected",
    "description": "源自 beui.dev 的高性能 复合业务区块，支持真实状态响应与微动效。",
    "tags": [
      "beUI",
      "Ai",
      "Block"
    ],
    "componentKey": "beui-agents-ai-sidebar-demo"
  },
  {
    "id": "beui-agents-chat-app",
    "name": "beUI Chat App",
    "nameCn": "beUI Chat App 动效交互组件",
    "category": "block",
    "siteId": "beui",
    "siteName": "beui.dev",
    "siteUrl": "https://beui.dev",
    "originUrl": "https://beui.dev/components/agents/chat-app",
    "status": "collected",
    "description": "源自 beui.dev 的高性能 复合业务区块，支持真实状态响应与微动效。",
    "tags": [
      "beUI",
      "Chat",
      "Block"
    ],
    "componentKey": "beui-agents-chat-app-demo"
  },
  {
    "id": "beui-agents-citations",
    "name": "beUI Citations",
    "nameCn": "beUI Citations 动效交互组件",
    "category": "component",
    "siteId": "beui",
    "siteName": "beui.dev",
    "siteUrl": "https://beui.dev",
    "originUrl": "https://beui.dev/components/agents/citations",
    "status": "collected",
    "description": "源自 beui.dev 的高性能 交互基元，支持真实状态响应与微动效。",
    "tags": [
      "beUI",
      "Citations",
      "Motion"
    ],
    "componentKey": "beui-agents-citations-demo"
  },
  {
    "id": "beui-agents-code-block",
    "name": "beUI Code Block",
    "nameCn": "beUI Code Block 动效交互组件",
    "category": "component",
    "siteId": "beui",
    "siteName": "beui.dev",
    "siteUrl": "https://beui.dev",
    "originUrl": "https://beui.dev/components/agents/code-block",
    "status": "collected",
    "description": "源自 beui.dev 的高性能 交互基元，支持真实状态响应与微动效。",
    "tags": [
      "beUI",
      "Code",
      "Motion"
    ],
    "componentKey": "beui-agents-code-block-demo"
  },
  {
    "id": "beui-agents-file-diff",
    "name": "beUI File Diff",
    "nameCn": "beUI File Diff 动效交互组件",
    "category": "component",
    "siteId": "beui",
    "siteName": "beui.dev",
    "siteUrl": "https://beui.dev",
    "originUrl": "https://beui.dev/components/agents/file-diff",
    "status": "collected",
    "description": "源自 beui.dev 的高性能 交互基元，支持真实状态响应与微动效。",
    "tags": [
      "beUI",
      "File",
      "Motion"
    ],
    "componentKey": "beui-agents-file-diff-demo"
  },
  {
    "id": "beui-agents-image-generation",
    "name": "beUI Image Generation",
    "nameCn": "beUI Image Generation 动效交互组件",
    "category": "component",
    "siteId": "beui",
    "siteName": "beui.dev",
    "siteUrl": "https://beui.dev",
    "originUrl": "https://beui.dev/components/agents/image-generation",
    "status": "collected",
    "description": "源自 beui.dev 的高性能 交互基元，支持真实状态响应与微动效。",
    "tags": [
      "beUI",
      "Image",
      "Motion"
    ],
    "componentKey": "beui-agents-image-generation-demo"
  },
  {
    "id": "beui-agents-loading-states",
    "name": "beUI Loading States",
    "nameCn": "beUI Loading States 动效交互组件",
    "category": "component",
    "siteId": "beui",
    "siteName": "beui.dev",
    "siteUrl": "https://beui.dev",
    "originUrl": "https://beui.dev/components/agents/loading-states",
    "status": "collected",
    "description": "源自 beui.dev 的高性能 交互基元，支持真实状态响应与微动效。",
    "tags": [
      "beUI",
      "Loading",
      "Motion"
    ],
    "componentKey": "beui-agents-loading-states-demo"
  },
  {
    "id": "beui-agents-message",
    "name": "beUI Message",
    "nameCn": "beUI Message 动效交互组件",
    "category": "component",
    "siteId": "beui",
    "siteName": "beui.dev",
    "siteUrl": "https://beui.dev",
    "originUrl": "https://beui.dev/components/agents/message",
    "status": "collected",
    "description": "源自 beui.dev 的高性能 交互基元，支持真实状态响应与微动效。",
    "tags": [
      "beUI",
      "Message",
      "Motion"
    ],
    "componentKey": "beui-agents-message-demo"
  },
  {
    "id": "beui-agents-message-bubble",
    "name": "beUI Message Bubble",
    "nameCn": "beUI Message Bubble 动效交互组件",
    "category": "component",
    "siteId": "beui",
    "siteName": "beui.dev",
    "siteUrl": "https://beui.dev",
    "originUrl": "https://beui.dev/components/agents/message-bubble",
    "status": "collected",
    "description": "源自 beui.dev 的高性能 交互基元，支持真实状态响应与微动效。",
    "tags": [
      "beUI",
      "Message",
      "Motion"
    ],
    "componentKey": "beui-agents-message-bubble-demo"
  },
  {
    "id": "beui-agents-message-scroller",
    "name": "beUI Message Scroller",
    "nameCn": "beUI Message Scroller 动效交互组件",
    "category": "component",
    "siteId": "beui",
    "siteName": "beui.dev",
    "siteUrl": "https://beui.dev",
    "originUrl": "https://beui.dev/components/agents/message-scroller",
    "status": "collected",
    "description": "源自 beui.dev 的高性能 交互基元，支持真实状态响应与微动效。",
    "tags": [
      "beUI",
      "Message",
      "Motion"
    ],
    "componentKey": "beui-agents-message-scroller-demo"
  },
  {
    "id": "beui-agents-prompt-input",
    "name": "beUI Prompt Input",
    "nameCn": "beUI Prompt Input 动效交互组件",
    "category": "component",
    "siteId": "beui",
    "siteName": "beui.dev",
    "siteUrl": "https://beui.dev",
    "originUrl": "https://beui.dev/components/agents/prompt-input",
    "status": "collected",
    "description": "源自 beui.dev 的高性能 交互基元，支持真实状态响应与微动效。",
    "tags": [
      "beUI",
      "Prompt",
      "Motion"
    ],
    "componentKey": "beui-agents-prompt-input-demo"
  },
  {
    "id": "beui-agents-streaming-response",
    "name": "beUI Streaming Response",
    "nameCn": "beUI Streaming Response 动效交互组件",
    "category": "component",
    "siteId": "beui",
    "siteName": "beui.dev",
    "siteUrl": "https://beui.dev",
    "originUrl": "https://beui.dev/components/agents/streaming-response",
    "status": "collected",
    "description": "源自 beui.dev 的高性能 交互基元，支持真实状态响应与微动效。",
    "tags": [
      "beUI",
      "Streaming",
      "Motion"
    ],
    "componentKey": "beui-agents-streaming-response-demo"
  },
  {
    "id": "beui-agents-todo-list",
    "name": "beUI Todo List",
    "nameCn": "beUI Todo List 动效交互组件",
    "category": "component",
    "siteId": "beui",
    "siteName": "beui.dev",
    "siteUrl": "https://beui.dev",
    "originUrl": "https://beui.dev/components/agents/todo-list",
    "status": "collected",
    "description": "源自 beui.dev 的高性能 交互基元，支持真实状态响应与微动效。",
    "tags": [
      "beUI",
      "Todo",
      "Motion"
    ],
    "componentKey": "beui-agents-todo-list-demo"
  },
  {
    "id": "beui-agents-tool-approval",
    "name": "beUI Tool Approval",
    "nameCn": "beUI Tool Approval 动效交互组件",
    "category": "block",
    "siteId": "beui",
    "siteName": "beui.dev",
    "siteUrl": "https://beui.dev",
    "originUrl": "https://beui.dev/components/agents/tool-approval",
    "status": "collected",
    "description": "源自 beui.dev 的高性能 复合业务区块，支持真实状态响应与微动效。",
    "tags": [
      "beUI",
      "Tool",
      "Block"
    ],
    "componentKey": "beui-agents-tool-approval-demo"
  },
  {
    "id": "beui-agents-tool-result",
    "name": "beUI Tool Result",
    "nameCn": "beUI Tool Result 动效交互组件",
    "category": "component",
    "siteId": "beui",
    "siteName": "beui.dev",
    "siteUrl": "https://beui.dev",
    "originUrl": "https://beui.dev/components/agents/tool-result",
    "status": "collected",
    "description": "源自 beui.dev 的高性能 交互基元，支持真实状态响应与微动效。",
    "tags": [
      "beUI",
      "Tool",
      "Motion"
    ],
    "componentKey": "beui-agents-tool-result-demo"
  },
  {
    "id": "beui-blocks-bloom-menu",
    "name": "beUI Bloom Menu",
    "nameCn": "beUI Bloom Menu 动效交互组件",
    "category": "block",
    "siteId": "beui",
    "siteName": "beui.dev",
    "siteUrl": "https://beui.dev",
    "originUrl": "https://beui.dev/components/blocks/bloom-menu",
    "status": "collected",
    "description": "源自 beui.dev 的高性能 复合业务区块，支持真实状态响应与微动效。",
    "tags": [
      "beUI",
      "Bloom",
      "Block"
    ],
    "componentKey": "beui-blocks-bloom-menu-demo"
  },
  {
    "id": "beui-blocks-card-folder",
    "name": "beUI Card Folder",
    "nameCn": "beUI Card Folder 动效交互组件",
    "category": "block",
    "siteId": "beui",
    "siteName": "beui.dev",
    "siteUrl": "https://beui.dev",
    "originUrl": "https://beui.dev/components/blocks/card-folder",
    "status": "collected",
    "description": "源自 beui.dev 的高性能 复合业务区块，支持真实状态响应与微动效。",
    "tags": [
      "beUI",
      "Card",
      "Block"
    ],
    "componentKey": "beui-blocks-card-folder-demo"
  },
  {
    "id": "beui-blocks-expandable-action-bar",
    "name": "beUI Expandable Action Bar",
    "nameCn": "beUI Expandable Action Bar 动效交互组件",
    "category": "block",
    "siteId": "beui",
    "siteName": "beui.dev",
    "siteUrl": "https://beui.dev",
    "originUrl": "https://beui.dev/components/blocks/expandable-action-bar",
    "status": "collected",
    "description": "源自 beui.dev 的高性能 复合业务区块，支持真实状态响应与微动效。",
    "tags": [
      "beUI",
      "Expandable",
      "Block"
    ],
    "componentKey": "beui-blocks-expandable-action-bar-demo"
  },
  {
    "id": "beui-blocks-expandable-tabs",
    "name": "beUI Expandable Tabs",
    "nameCn": "beUI Expandable Tabs 动效交互组件",
    "category": "block",
    "siteId": "beui",
    "siteName": "beui.dev",
    "siteUrl": "https://beui.dev",
    "originUrl": "https://beui.dev/components/blocks/expandable-tabs",
    "status": "collected",
    "description": "源自 beui.dev 的高性能 复合业务区块，支持真实状态响应与微动效。",
    "tags": [
      "beUI",
      "Expandable",
      "Block"
    ],
    "componentKey": "beui-blocks-expandable-tabs-demo"
  },
  {
    "id": "beui-blocks-file-upload",
    "name": "beUI File Upload",
    "nameCn": "beUI File Upload 动效交互组件",
    "category": "block",
    "siteId": "beui",
    "siteName": "beui.dev",
    "siteUrl": "https://beui.dev",
    "originUrl": "https://beui.dev/components/blocks/file-upload",
    "status": "collected",
    "description": "源自 beui.dev 的高性能 复合业务区块，支持真实状态响应与微动效。",
    "tags": [
      "beUI",
      "File",
      "Block"
    ],
    "componentKey": "beui-blocks-file-upload-demo"
  },
  {
    "id": "beui-blocks-infinite-masonry",
    "name": "beUI Infinite Masonry",
    "nameCn": "beUI Infinite Masonry 动效交互组件",
    "category": "block",
    "siteId": "beui",
    "siteName": "beui.dev",
    "siteUrl": "https://beui.dev",
    "originUrl": "https://beui.dev/components/blocks/infinite-masonry",
    "status": "collected",
    "description": "源自 beui.dev 的高性能 复合业务区块，支持真实状态响应与微动效。",
    "tags": [
      "beUI",
      "Infinite",
      "Block"
    ],
    "componentKey": "beui-blocks-infinite-masonry-demo"
  },
  {
    "id": "beui-blocks-knockout-bracket",
    "name": "beUI Knockout Bracket",
    "nameCn": "beUI Knockout Bracket 动效交互组件",
    "category": "block",
    "siteId": "beui",
    "siteName": "beui.dev",
    "siteUrl": "https://beui.dev",
    "originUrl": "https://beui.dev/components/blocks/knockout-bracket",
    "status": "collected",
    "description": "源自 beui.dev 的高性能 复合业务区块，支持真实状态响应与微动效。",
    "tags": [
      "beUI",
      "Knockout",
      "Block"
    ],
    "componentKey": "beui-blocks-knockout-bracket-demo"
  },
  {
    "id": "beui-blocks-morphing-tabs",
    "name": "beUI Morphing Tabs",
    "nameCn": "beUI Morphing Tabs 动效交互组件",
    "category": "block",
    "siteId": "beui",
    "siteName": "beui.dev",
    "siteUrl": "https://beui.dev",
    "originUrl": "https://beui.dev/components/blocks/morphing-tabs",
    "status": "collected",
    "description": "源自 beui.dev 的高性能 复合业务区块，支持真实状态响应与微动效。",
    "tags": [
      "beUI",
      "Morphing",
      "Block"
    ],
    "componentKey": "beui-blocks-morphing-tabs-demo"
  },
  {
    "id": "beui-blocks-not-found",
    "name": "beUI Not Found",
    "nameCn": "beUI Not Found 动效交互组件",
    "category": "block",
    "siteId": "beui",
    "siteName": "beui.dev",
    "siteUrl": "https://beui.dev",
    "originUrl": "https://beui.dev/components/blocks/not-found",
    "status": "collected",
    "description": "源自 beui.dev 的高性能 复合业务区块，支持真实状态响应与微动效。",
    "tags": [
      "beUI",
      "Not",
      "Block"
    ],
    "componentKey": "beui-blocks-not-found-demo"
  },
  {
    "id": "beui-blocks-overflow-actions",
    "name": "beUI Overflow Actions",
    "nameCn": "beUI Overflow Actions 动效交互组件",
    "category": "block",
    "siteId": "beui",
    "siteName": "beui.dev",
    "siteUrl": "https://beui.dev",
    "originUrl": "https://beui.dev/components/blocks/overflow-actions",
    "status": "collected",
    "description": "源自 beui.dev 的高性能 复合业务区块，支持真实状态响应与微动效。",
    "tags": [
      "beUI",
      "Overflow",
      "Block"
    ],
    "componentKey": "beui-blocks-overflow-actions-demo"
  },
  {
    "id": "beui-blocks-prediction-market",
    "name": "beUI Prediction Market",
    "nameCn": "beUI Prediction Market 动效交互组件",
    "category": "block",
    "siteId": "beui",
    "siteName": "beui.dev",
    "siteUrl": "https://beui.dev",
    "originUrl": "https://beui.dev/components/blocks/prediction-market",
    "status": "collected",
    "description": "源自 beui.dev 的高性能 复合业务区块，支持真实状态响应与微动效。",
    "tags": [
      "beUI",
      "Prediction",
      "Block"
    ],
    "componentKey": "beui-blocks-prediction-market-demo"
  },
  {
    "id": "beui-blocks-signup-form",
    "name": "beUI Signup Form",
    "nameCn": "beUI Signup Form 动效交互组件",
    "category": "block",
    "siteId": "beui",
    "siteName": "beui.dev",
    "siteUrl": "https://beui.dev",
    "originUrl": "https://beui.dev/components/blocks/signup-form",
    "status": "collected",
    "description": "源自 beui.dev 的高性能 复合业务区块，支持真实状态响应与微动效。",
    "tags": [
      "beUI",
      "Signup",
      "Block"
    ],
    "componentKey": "beui-blocks-signup-form-demo"
  },
  {
    "id": "beui-blocks-swap",
    "name": "beUI Swap",
    "nameCn": "beUI Swap 动效交互组件",
    "category": "block",
    "siteId": "beui",
    "siteName": "beui.dev",
    "siteUrl": "https://beui.dev",
    "originUrl": "https://beui.dev/components/blocks/swap",
    "status": "collected",
    "description": "源自 beui.dev 的高性能 复合业务区块，支持真实状态响应与微动效。",
    "tags": [
      "beUI",
      "Swap",
      "Block"
    ],
    "componentKey": "beui-blocks-swap-demo"
  },
  {
    "id": "beui-blocks-swipeable-list",
    "name": "beUI Swipeable List",
    "nameCn": "beUI Swipeable List 动效交互组件",
    "category": "block",
    "siteId": "beui",
    "siteName": "beui.dev",
    "siteUrl": "https://beui.dev",
    "originUrl": "https://beui.dev/components/blocks/swipeable-list",
    "status": "collected",
    "description": "源自 beui.dev 的高性能 复合业务区块，支持真实状态响应与微动效。",
    "tags": [
      "beUI",
      "Swipeable",
      "Block"
    ],
    "componentKey": "beui-blocks-swipeable-list-demo"
  },
  {
    "id": "beui-blocks-wallet-card",
    "name": "beUI Wallet Card",
    "nameCn": "beUI Wallet Card 动效交互组件",
    "category": "block",
    "siteId": "beui",
    "siteName": "beui.dev",
    "siteUrl": "https://beui.dev",
    "originUrl": "https://beui.dev/components/blocks/wallet-card",
    "status": "collected",
    "description": "源自 beui.dev 的高性能 复合业务区块，支持真实状态响应与微动效。",
    "tags": [
      "beUI",
      "Wallet",
      "Block"
    ],
    "componentKey": "beui-blocks-wallet-card-demo"
  },
  {
    "id": "beui-motion-animated-badge",
    "name": "beUI Animated Badge",
    "nameCn": "beUI Animated Badge 动效交互组件",
    "category": "component",
    "siteId": "beui",
    "siteName": "beui.dev",
    "siteUrl": "https://beui.dev",
    "originUrl": "https://beui.dev/components/motion/animated-badge",
    "status": "collected",
    "description": "源自 beui.dev 的高性能 交互基元，支持真实状态响应与微动效。",
    "tags": [
      "beUI",
      "Animated",
      "Motion"
    ],
    "componentKey": "beui-motion-animated-badge-demo"
  },
  {
    "id": "beui-motion-animated-sidebar",
    "name": "beUI Animated Sidebar",
    "nameCn": "beUI Animated Sidebar 动效交互组件",
    "category": "component",
    "siteId": "beui",
    "siteName": "beui.dev",
    "siteUrl": "https://beui.dev",
    "originUrl": "https://beui.dev/components/motion/animated-sidebar",
    "status": "collected",
    "description": "源自 beui.dev 的高性能 交互基元，支持真实状态响应与微动效。",
    "tags": [
      "beUI",
      "Animated",
      "Motion"
    ],
    "componentKey": "beui-motion-animated-sidebar-demo"
  },
  {
    "id": "beui-motion-bottom-sheet",
    "name": "beUI Bottom Sheet",
    "nameCn": "beUI Bottom Sheet 动效交互组件",
    "category": "component",
    "siteId": "beui",
    "siteName": "beui.dev",
    "siteUrl": "https://beui.dev",
    "originUrl": "https://beui.dev/components/motion/bottom-sheet",
    "status": "collected",
    "description": "源自 beui.dev 的高性能 交互基元，支持真实状态响应与微动效。",
    "tags": [
      "beUI",
      "Bottom",
      "Motion"
    ],
    "componentKey": "beui-motion-bottom-sheet-demo"
  },
  {
    "id": "beui-motion-bounce-sidebar",
    "name": "beUI Bounce Sidebar",
    "nameCn": "beUI Bounce Sidebar 动效交互组件",
    "category": "component",
    "siteId": "beui",
    "siteName": "beui.dev",
    "siteUrl": "https://beui.dev",
    "originUrl": "https://beui.dev/components/motion/bounce-sidebar",
    "status": "collected",
    "description": "源自 beui.dev 的高性能 交互基元，支持真实状态响应与微动效。",
    "tags": [
      "beUI",
      "Bounce",
      "Motion"
    ],
    "componentKey": "beui-motion-bounce-sidebar-demo"
  },
  {
    "id": "beui-motion-bouncy-accordion",
    "name": "beUI Bouncy Accordion",
    "nameCn": "beUI Bouncy Accordion 动效交互组件",
    "category": "component",
    "siteId": "beui",
    "siteName": "beui.dev",
    "siteUrl": "https://beui.dev",
    "originUrl": "https://beui.dev/components/motion/bouncy-accordion",
    "status": "collected",
    "description": "源自 beui.dev 的高性能 交互基元，支持真实状态响应与微动效。",
    "tags": [
      "beUI",
      "Bouncy",
      "Motion"
    ],
    "componentKey": "beui-motion-bouncy-accordion-demo"
  },
  {
    "id": "beui-motion-breadcrumb",
    "name": "beUI Breadcrumb",
    "nameCn": "beUI Breadcrumb 动效交互组件",
    "category": "component",
    "siteId": "beui",
    "siteName": "beui.dev",
    "siteUrl": "https://beui.dev",
    "originUrl": "https://beui.dev/components/motion/breadcrumb",
    "status": "collected",
    "description": "源自 beui.dev 的高性能 交互基元，支持真实状态响应与微动效。",
    "tags": [
      "beUI",
      "Breadcrumb",
      "Motion"
    ],
    "componentKey": "beui-motion-breadcrumb-demo"
  },
  {
    "id": "beui-motion-button",
    "name": "beUI Button",
    "nameCn": "beUI Button 动效交互组件",
    "category": "component",
    "siteId": "beui",
    "siteName": "beui.dev",
    "siteUrl": "https://beui.dev",
    "originUrl": "https://beui.dev/components/motion/button",
    "status": "collected",
    "description": "源自 beui.dev 的高性能 交互基元，支持真实状态响应与微动效。",
    "tags": [
      "beUI",
      "Button",
      "Motion"
    ],
    "componentKey": "beui-motion-button-demo"
  },
  {
    "id": "beui-motion-center-morph-modal",
    "name": "beUI Center Morph Modal",
    "nameCn": "beUI Center Morph Modal 动效交互组件",
    "category": "component",
    "siteId": "beui",
    "siteName": "beui.dev",
    "siteUrl": "https://beui.dev",
    "originUrl": "https://beui.dev/components/motion/center-morph-modal",
    "status": "collected",
    "description": "源自 beui.dev 的高性能 交互基元，支持真实状态响应与微动效。",
    "tags": [
      "beUI",
      "Center",
      "Motion"
    ],
    "componentKey": "beui-motion-center-morph-modal-demo"
  },
  {
    "id": "beui-motion-checkbox",
    "name": "beUI Checkbox",
    "nameCn": "beUI Checkbox 动效交互组件",
    "category": "component",
    "siteId": "beui",
    "siteName": "beui.dev",
    "siteUrl": "https://beui.dev",
    "originUrl": "https://beui.dev/components/motion/checkbox",
    "status": "collected",
    "description": "源自 beui.dev 的高性能 交互基元，支持真实状态响应与微动效。",
    "tags": [
      "beUI",
      "Checkbox",
      "Motion"
    ],
    "componentKey": "beui-motion-checkbox-demo"
  },
  {
    "id": "beui-motion-combobox",
    "name": "beUI Combobox",
    "nameCn": "beUI Combobox 动效交互组件",
    "category": "component",
    "siteId": "beui",
    "siteName": "beui.dev",
    "siteUrl": "https://beui.dev",
    "originUrl": "https://beui.dev/components/motion/combobox",
    "status": "collected",
    "description": "源自 beui.dev 的高性能 交互基元，支持真实状态响应与微动效。",
    "tags": [
      "beUI",
      "Combobox",
      "Motion"
    ],
    "componentKey": "beui-motion-combobox-demo"
  },
  {
    "id": "beui-motion-context-menu",
    "name": "beUI Context Menu",
    "nameCn": "beUI Context Menu 动效交互组件",
    "category": "component",
    "siteId": "beui",
    "siteName": "beui.dev",
    "siteUrl": "https://beui.dev",
    "originUrl": "https://beui.dev/components/motion/context-menu",
    "status": "collected",
    "description": "源自 beui.dev 的高性能 交互基元，支持真实状态响应与微动效。",
    "tags": [
      "beUI",
      "Context",
      "Motion"
    ],
    "componentKey": "beui-motion-context-menu-demo"
  },
  {
    "id": "beui-motion-cylinder-carousel",
    "name": "beUI Cylinder Carousel",
    "nameCn": "beUI Cylinder Carousel 动效交互组件",
    "category": "component",
    "siteId": "beui",
    "siteName": "beui.dev",
    "siteUrl": "https://beui.dev",
    "originUrl": "https://beui.dev/components/motion/cylinder-carousel",
    "status": "collected",
    "description": "源自 beui.dev 的高性能 交互基元，支持真实状态响应与微动效。",
    "tags": [
      "beUI",
      "Cylinder",
      "Motion"
    ],
    "componentKey": "beui-motion-cylinder-carousel-demo"
  },
  {
    "id": "beui-motion-date-range-picker",
    "name": "beUI Date Range Picker",
    "nameCn": "beUI Date Range Picker 动效交互组件",
    "category": "component",
    "siteId": "beui",
    "siteName": "beui.dev",
    "siteUrl": "https://beui.dev",
    "originUrl": "https://beui.dev/components/motion/date-range-picker",
    "status": "collected",
    "description": "源自 beui.dev 的高性能 交互基元，支持真实状态响应与微动效。",
    "tags": [
      "beUI",
      "Date",
      "Motion"
    ],
    "componentKey": "beui-motion-date-range-picker-demo"
  },
  {
    "id": "beui-motion-dock",
    "name": "beUI Dock",
    "nameCn": "beUI Dock 动效交互组件",
    "category": "component",
    "siteId": "beui",
    "siteName": "beui.dev",
    "siteUrl": "https://beui.dev",
    "originUrl": "https://beui.dev/components/motion/dock",
    "status": "collected",
    "description": "源自 beui.dev 的高性能 交互基元，支持真实状态响应与微动效。",
    "tags": [
      "beUI",
      "Dock",
      "Motion"
    ],
    "componentKey": "beui-motion-dock-demo"
  },
  {
    "id": "beui-motion-drawer",
    "name": "beUI Drawer",
    "nameCn": "beUI Drawer 动效交互组件",
    "category": "component",
    "siteId": "beui",
    "siteName": "beui.dev",
    "siteUrl": "https://beui.dev",
    "originUrl": "https://beui.dev/components/motion/drawer",
    "status": "collected",
    "description": "源自 beui.dev 的高性能 交互基元，支持真实状态响应与微动效。",
    "tags": [
      "beUI",
      "Drawer",
      "Motion"
    ],
    "componentKey": "beui-motion-drawer-demo"
  },
  {
    "id": "beui-motion-expandable-control",
    "name": "beUI Expandable Control",
    "nameCn": "beUI Expandable Control 动效交互组件",
    "category": "component",
    "siteId": "beui",
    "siteName": "beui.dev",
    "siteUrl": "https://beui.dev",
    "originUrl": "https://beui.dev/components/motion/expandable-control",
    "status": "collected",
    "description": "源自 beui.dev 的高性能 交互基元，支持真实状态响应与微动效。",
    "tags": [
      "beUI",
      "Expandable",
      "Motion"
    ],
    "componentKey": "beui-motion-expandable-control-demo"
  },
  {
    "id": "beui-motion-file-tree",
    "name": "beUI File Tree",
    "nameCn": "beUI File Tree 动效交互组件",
    "category": "component",
    "siteId": "beui",
    "siteName": "beui.dev",
    "siteUrl": "https://beui.dev",
    "originUrl": "https://beui.dev/components/motion/file-tree",
    "status": "collected",
    "description": "源自 beui.dev 的高性能 交互基元，支持真实状态响应与微动效。",
    "tags": [
      "beUI",
      "File",
      "Motion"
    ],
    "componentKey": "beui-motion-file-tree-demo"
  },
  {
    "id": "beui-motion-image-viewer",
    "name": "beUI Image Viewer",
    "nameCn": "beUI Image Viewer 动效交互组件",
    "category": "component",
    "siteId": "beui",
    "siteName": "beui.dev",
    "siteUrl": "https://beui.dev",
    "originUrl": "https://beui.dev/components/motion/image-viewer",
    "status": "collected",
    "description": "源自 beui.dev 的高性能 交互基元，支持真实状态响应与微动效。",
    "tags": [
      "beUI",
      "Image",
      "Motion"
    ],
    "componentKey": "beui-motion-image-viewer-demo"
  },
  {
    "id": "beui-motion-input",
    "name": "beUI Input",
    "nameCn": "beUI Input 动效交互组件",
    "category": "component",
    "siteId": "beui",
    "siteName": "beui.dev",
    "siteUrl": "https://beui.dev",
    "originUrl": "https://beui.dev/components/motion/input",
    "status": "collected",
    "description": "源自 beui.dev 的高性能 交互基元，支持真实状态响应与微动效。",
    "tags": [
      "beUI",
      "Input",
      "Motion"
    ],
    "componentKey": "beui-motion-input-demo"
  },
  {
    "id": "beui-motion-loader",
    "name": "beUI Loader",
    "nameCn": "beUI Loader 动效交互组件",
    "category": "component",
    "siteId": "beui",
    "siteName": "beui.dev",
    "siteUrl": "https://beui.dev",
    "originUrl": "https://beui.dev/components/motion/loader",
    "status": "collected",
    "description": "源自 beui.dev 的高性能 交互基元，支持真实状态响应与微动效。",
    "tags": [
      "beUI",
      "Loader",
      "Motion"
    ],
    "componentKey": "beui-motion-loader-demo"
  },
  {
    "id": "beui-motion-marquee",
    "name": "beUI Marquee",
    "nameCn": "beUI Marquee 动效交互组件",
    "category": "component",
    "siteId": "beui",
    "siteName": "beui.dev",
    "siteUrl": "https://beui.dev",
    "originUrl": "https://beui.dev/components/motion/marquee",
    "status": "collected",
    "description": "源自 beui.dev 的高性能 交互基元，支持真实状态响应与微动效。",
    "tags": [
      "beUI",
      "Marquee",
      "Motion"
    ],
    "componentKey": "beui-motion-marquee-demo"
  },
  {
    "id": "beui-motion-morphing-modal",
    "name": "beUI Morphing Modal",
    "nameCn": "beUI Morphing Modal 动效交互组件",
    "category": "component",
    "siteId": "beui",
    "siteName": "beui.dev",
    "siteUrl": "https://beui.dev",
    "originUrl": "https://beui.dev/components/motion/morphing-modal",
    "status": "collected",
    "description": "源自 beui.dev 的高性能 交互基元，支持真实状态响应与微动效。",
    "tags": [
      "beUI",
      "Morphing",
      "Motion"
    ],
    "componentKey": "beui-motion-morphing-modal-demo"
  },
  {
    "id": "beui-motion-multi-select",
    "name": "beUI Multi Select",
    "nameCn": "beUI Multi Select 动效交互组件",
    "category": "component",
    "siteId": "beui",
    "siteName": "beui.dev",
    "siteUrl": "https://beui.dev",
    "originUrl": "https://beui.dev/components/motion/multi-select",
    "status": "collected",
    "description": "源自 beui.dev 的高性能 交互基元，支持真实状态响应与微动效。",
    "tags": [
      "beUI",
      "Multi",
      "Motion"
    ],
    "componentKey": "beui-motion-multi-select-demo"
  },
  {
    "id": "beui-motion-number",
    "name": "beUI Number",
    "nameCn": "beUI Number 动效交互组件",
    "category": "component",
    "siteId": "beui",
    "siteName": "beui.dev",
    "siteUrl": "https://beui.dev",
    "originUrl": "https://beui.dev/components/motion/number",
    "status": "collected",
    "description": "源自 beui.dev 的高性能 交互基元，支持真实状态响应与微动效。",
    "tags": [
      "beUI",
      "Number",
      "Motion"
    ],
    "componentKey": "beui-motion-number-demo"
  },
  {
    "id": "beui-motion-popover",
    "name": "beUI Popover",
    "nameCn": "beUI Popover 动效交互组件",
    "category": "component",
    "siteId": "beui",
    "siteName": "beui.dev",
    "siteUrl": "https://beui.dev",
    "originUrl": "https://beui.dev/components/motion/popover",
    "status": "collected",
    "description": "源自 beui.dev 的高性能 交互基元，支持真实状态响应与微动效。",
    "tags": [
      "beUI",
      "Popover",
      "Motion"
    ],
    "componentKey": "beui-motion-popover-demo"
  },
  {
    "id": "beui-motion-preview-rail",
    "name": "beUI Preview Rail",
    "nameCn": "beUI Preview Rail 动效交互组件",
    "category": "component",
    "siteId": "beui",
    "siteName": "beui.dev",
    "siteUrl": "https://beui.dev",
    "originUrl": "https://beui.dev/components/motion/preview-rail",
    "status": "collected",
    "description": "源自 beui.dev 的高性能 交互基元，支持真实状态响应与微动效。",
    "tags": [
      "beUI",
      "Preview",
      "Motion"
    ],
    "componentKey": "beui-motion-preview-rail-demo"
  },
  {
    "id": "beui-motion-pull-to-refresh",
    "name": "beUI Pull To Refresh",
    "nameCn": "beUI Pull To Refresh 动效交互组件",
    "category": "component",
    "siteId": "beui",
    "siteName": "beui.dev",
    "siteUrl": "https://beui.dev",
    "originUrl": "https://beui.dev/components/motion/pull-to-refresh",
    "status": "collected",
    "description": "源自 beui.dev 的高性能 交互基元，支持真实状态响应与微动效。",
    "tags": [
      "beUI",
      "Pull",
      "Motion"
    ],
    "componentKey": "beui-motion-pull-to-refresh-demo"
  },
  {
    "id": "beui-motion-radio",
    "name": "beUI Radio",
    "nameCn": "beUI Radio 动效交互组件",
    "category": "component",
    "siteId": "beui",
    "siteName": "beui.dev",
    "siteUrl": "https://beui.dev",
    "originUrl": "https://beui.dev/components/motion/radio",
    "status": "collected",
    "description": "源自 beui.dev 的高性能 交互基元，支持真实状态响应与微动效。",
    "tags": [
      "beUI",
      "Radio",
      "Motion"
    ],
    "componentKey": "beui-motion-radio-demo"
  },
  {
    "id": "beui-motion-range-slider",
    "name": "beUI Range Slider",
    "nameCn": "beUI Range Slider 动效交互组件",
    "category": "component",
    "siteId": "beui",
    "siteName": "beui.dev",
    "siteUrl": "https://beui.dev",
    "originUrl": "https://beui.dev/components/motion/range-slider",
    "status": "collected",
    "description": "源自 beui.dev 的高性能 交互基元，支持真实状态响应与微动效。",
    "tags": [
      "beUI",
      "Range",
      "Motion"
    ],
    "componentKey": "beui-motion-range-slider-demo"
  },
  {
    "id": "beui-motion-scroll-animation",
    "name": "beUI Scroll Animation",
    "nameCn": "beUI Scroll Animation 动效交互组件",
    "category": "component",
    "siteId": "beui",
    "siteName": "beui.dev",
    "siteUrl": "https://beui.dev",
    "originUrl": "https://beui.dev/components/motion/scroll-animation",
    "status": "collected",
    "description": "源自 beui.dev 的高性能 交互基元，支持真实状态响应与微动效。",
    "tags": [
      "beUI",
      "Scroll",
      "Motion"
    ],
    "componentKey": "beui-motion-scroll-animation-demo"
  },
  {
    "id": "beui-motion-select",
    "name": "beUI Select",
    "nameCn": "beUI Select 动效交互组件",
    "category": "component",
    "siteId": "beui",
    "siteName": "beui.dev",
    "siteUrl": "https://beui.dev",
    "originUrl": "https://beui.dev/components/motion/select",
    "status": "collected",
    "description": "源自 beui.dev 的高性能 交互基元，支持真实状态响应与微动效。",
    "tags": [
      "beUI",
      "Select",
      "Motion"
    ],
    "componentKey": "beui-motion-select-demo"
  },
  {
    "id": "beui-motion-shader-background",
    "name": "beUI Shader Background",
    "nameCn": "beUI Shader Background 动效交互组件",
    "category": "component",
    "siteId": "beui",
    "siteName": "beui.dev",
    "siteUrl": "https://beui.dev",
    "originUrl": "https://beui.dev/components/motion/shader-background",
    "status": "collected",
    "description": "源自 beui.dev 的高性能 交互基元，支持真实状态响应与微动效。",
    "tags": [
      "beUI",
      "Shader",
      "Motion"
    ],
    "componentKey": "beui-motion-shader-background-demo"
  },
  {
    "id": "beui-motion-shared-layout-bg",
    "name": "beUI Shared Layout Bg",
    "nameCn": "beUI Shared Layout Bg 动效交互组件",
    "category": "component",
    "siteId": "beui",
    "siteName": "beui.dev",
    "siteUrl": "https://beui.dev",
    "originUrl": "https://beui.dev/components/motion/shared-layout-bg",
    "status": "collected",
    "description": "源自 beui.dev 的高性能 交互基元，支持真实状态响应与微动效。",
    "tags": [
      "beUI",
      "Shared",
      "Motion"
    ],
    "componentKey": "beui-motion-shared-layout-bg-demo"
  },
  {
    "id": "beui-motion-switch",
    "name": "beUI Switch",
    "nameCn": "beUI Switch 动效交互组件",
    "category": "component",
    "siteId": "beui",
    "siteName": "beui.dev",
    "siteUrl": "https://beui.dev",
    "originUrl": "https://beui.dev/components/motion/switch",
    "status": "collected",
    "description": "源自 beui.dev 的高性能 交互基元，支持真实状态响应与微动效。",
    "tags": [
      "beUI",
      "Switch",
      "Motion"
    ],
    "componentKey": "beui-motion-switch-demo"
  },
  {
    "id": "beui-motion-table",
    "name": "beUI Table",
    "nameCn": "beUI Table 动效交互组件",
    "category": "component",
    "siteId": "beui",
    "siteName": "beui.dev",
    "siteUrl": "https://beui.dev",
    "originUrl": "https://beui.dev/components/motion/table",
    "status": "collected",
    "description": "源自 beui.dev 的高性能 交互基元，支持真实状态响应与微动效。",
    "tags": [
      "beUI",
      "Table",
      "Motion"
    ],
    "componentKey": "beui-motion-table-demo"
  },
  {
    "id": "beui-motion-tabs",
    "name": "beUI Tabs",
    "nameCn": "beUI Tabs 动效交互组件",
    "category": "component",
    "siteId": "beui",
    "siteName": "beui.dev",
    "siteUrl": "https://beui.dev",
    "originUrl": "https://beui.dev/components/motion/tabs",
    "status": "collected",
    "description": "源自 beui.dev 的高性能 交互基元，支持真实状态响应与微动效。",
    "tags": [
      "beUI",
      "Tabs",
      "Motion"
    ],
    "componentKey": "beui-motion-tabs-demo"
  },
  {
    "id": "beui-motion-text-animation",
    "name": "beUI Text Animation",
    "nameCn": "beUI Text Animation 动效交互组件",
    "category": "component",
    "siteId": "beui",
    "siteName": "beui.dev",
    "siteUrl": "https://beui.dev",
    "originUrl": "https://beui.dev/components/motion/text-animation",
    "status": "collected",
    "description": "源自 beui.dev 的高性能 交互基元，支持真实状态响应与微动效。",
    "tags": [
      "beUI",
      "Text",
      "Motion"
    ],
    "componentKey": "beui-motion-text-animation-demo"
  },
  {
    "id": "beui-motion-theme-toggle",
    "name": "beUI Theme Toggle",
    "nameCn": "beUI Theme Toggle 动效交互组件",
    "category": "component",
    "siteId": "beui",
    "siteName": "beui.dev",
    "siteUrl": "https://beui.dev",
    "originUrl": "https://beui.dev/components/motion/theme-toggle",
    "status": "collected",
    "description": "源自 beui.dev 的高性能 交互基元，支持真实状态响应与微动效。",
    "tags": [
      "beUI",
      "Theme",
      "Motion"
    ],
    "componentKey": "beui-motion-theme-toggle-demo"
  },
  {
    "id": "beui-motion-tooltip",
    "name": "beUI Tooltip",
    "nameCn": "beUI Tooltip 动效交互组件",
    "category": "component",
    "siteId": "beui",
    "siteName": "beui.dev",
    "siteUrl": "https://beui.dev",
    "originUrl": "https://beui.dev/components/motion/tooltip",
    "status": "collected",
    "description": "源自 beui.dev 的高性能 交互基元，支持真实状态响应与微动效。",
    "tags": [
      "beUI",
      "Tooltip",
      "Motion"
    ],
    "componentKey": "beui-motion-tooltip-demo"
  },
  {
    "id": "aceternity-3d-card-effect",
    "name": "Aceternity 3d Card Effect",
    "nameCn": "Aceternity 3d Card Effect 潮流视觉动效",
    "category": "component",
    "siteId": "aceternity",
    "siteName": "Aceternity UI",
    "siteUrl": "https://ui.aceternity.com",
    "originUrl": "https://ui.aceternity.com/components/3d-card-effect",
    "status": "collected",
    "description": "源自 ui.aceternity.com 的现代高保真 动效基元，内置高精度视差、物理与光影计算。",
    "tags": [
      "Aceternity",
      "3d",
      "Motion"
    ],
    "componentKey": "aceternity-3d-card-effect-demo"
  },
  {
    "id": "aceternity-3d-globe",
    "name": "Aceternity 3d Globe",
    "nameCn": "Aceternity 3d Globe 潮流视觉动效",
    "category": "component",
    "siteId": "aceternity",
    "siteName": "Aceternity UI",
    "siteUrl": "https://ui.aceternity.com",
    "originUrl": "https://ui.aceternity.com/components/3d-globe",
    "status": "collected",
    "description": "源自 ui.aceternity.com 的现代高保真 动效基元，内置高精度视差、物理与光影计算。",
    "tags": [
      "Aceternity",
      "3d",
      "Motion"
    ],
    "componentKey": "aceternity-3d-globe-demo"
  },
  {
    "id": "aceternity-3d-marquee",
    "name": "Aceternity 3d Marquee",
    "nameCn": "Aceternity 3d Marquee 潮流视觉动效",
    "category": "component",
    "siteId": "aceternity",
    "siteName": "Aceternity UI",
    "siteUrl": "https://ui.aceternity.com",
    "originUrl": "https://ui.aceternity.com/components/3d-marquee",
    "status": "collected",
    "description": "源自 ui.aceternity.com 的现代高保真 动效基元，内置高精度视差、物理与光影计算。",
    "tags": [
      "Aceternity",
      "3d",
      "Motion"
    ],
    "componentKey": "aceternity-3d-marquee-demo"
  },
  {
    "id": "aceternity-animated-modal",
    "name": "Aceternity Animated Modal",
    "nameCn": "Aceternity Animated Modal 潮流视觉动效",
    "category": "component",
    "siteId": "aceternity",
    "siteName": "Aceternity UI",
    "siteUrl": "https://ui.aceternity.com",
    "originUrl": "https://ui.aceternity.com/components/animated-modal",
    "status": "collected",
    "description": "源自 ui.aceternity.com 的现代高保真 动效基元，内置高精度视差、物理与光影计算。",
    "tags": [
      "Aceternity",
      "Animated",
      "Motion"
    ],
    "componentKey": "aceternity-animated-modal-demo"
  },
  {
    "id": "aceternity-animated-testimonials",
    "name": "Aceternity Animated Testimonials",
    "nameCn": "Aceternity Animated Testimonials 潮流视觉动效",
    "category": "component",
    "siteId": "aceternity",
    "siteName": "Aceternity UI",
    "siteUrl": "https://ui.aceternity.com",
    "originUrl": "https://ui.aceternity.com/components/animated-testimonials",
    "status": "collected",
    "description": "源自 ui.aceternity.com 的现代高保真 动效基元，内置高精度视差、物理与光影计算。",
    "tags": [
      "Aceternity",
      "Animated",
      "Motion"
    ],
    "componentKey": "aceternity-animated-testimonials-demo"
  },
  {
    "id": "aceternity-animated-tooltip",
    "name": "Aceternity Animated Tooltip",
    "nameCn": "Aceternity Animated Tooltip 潮流视觉动效",
    "category": "component",
    "siteId": "aceternity",
    "siteName": "Aceternity UI",
    "siteUrl": "https://ui.aceternity.com",
    "originUrl": "https://ui.aceternity.com/components/animated-tooltip",
    "status": "collected",
    "description": "源自 ui.aceternity.com 的现代高保真 动效基元，内置高精度视差、物理与光影计算。",
    "tags": [
      "Aceternity",
      "Animated",
      "Motion"
    ],
    "componentKey": "aceternity-animated-tooltip-demo"
  },
  {
    "id": "aceternity-apple-cards-carousel",
    "name": "Aceternity Apple Cards Carousel",
    "nameCn": "Aceternity Apple Cards Carousel 潮流视觉动效",
    "category": "component",
    "siteId": "aceternity",
    "siteName": "Aceternity UI",
    "siteUrl": "https://ui.aceternity.com",
    "originUrl": "https://ui.aceternity.com/components/apple-cards-carousel",
    "status": "collected",
    "description": "源自 ui.aceternity.com 的现代高保真 动效基元，内置高精度视差、物理与光影计算。",
    "tags": [
      "Aceternity",
      "Apple",
      "Motion"
    ],
    "componentKey": "aceternity-apple-cards-carousel-demo"
  },
  {
    "id": "aceternity-ascii-art",
    "name": "Aceternity Ascii Art",
    "nameCn": "Aceternity Ascii Art 潮流视觉动效",
    "category": "component",
    "siteId": "aceternity",
    "siteName": "Aceternity UI",
    "siteUrl": "https://ui.aceternity.com",
    "originUrl": "https://ui.aceternity.com/components/ascii-art",
    "status": "collected",
    "description": "源自 ui.aceternity.com 的现代高保真 动效基元，内置高精度视差、物理与光影计算。",
    "tags": [
      "Aceternity",
      "Ascii",
      "Motion"
    ],
    "componentKey": "aceternity-ascii-art-demo"
  },
  {
    "id": "aceternity-aurora-background",
    "name": "Aceternity Aurora Background",
    "nameCn": "Aceternity Aurora Background 潮流视觉动效",
    "category": "block",
    "siteId": "aceternity",
    "siteName": "Aceternity UI",
    "siteUrl": "https://ui.aceternity.com",
    "originUrl": "https://ui.aceternity.com/components/aurora-background",
    "status": "collected",
    "description": "源自 ui.aceternity.com 的现代高保真 视觉区块，内置高精度视差、物理与光影计算。",
    "tags": [
      "Aceternity",
      "Aurora",
      "Block"
    ],
    "componentKey": "aceternity-aurora-background-demo"
  },
  {
    "id": "aceternity-background-beams-with-collision",
    "name": "Aceternity Background Beams With Collision",
    "nameCn": "Aceternity Background Beams With Collision 潮流视觉动效",
    "category": "block",
    "siteId": "aceternity",
    "siteName": "Aceternity UI",
    "siteUrl": "https://ui.aceternity.com",
    "originUrl": "https://ui.aceternity.com/components/background-beams-with-collision",
    "status": "collected",
    "description": "源自 ui.aceternity.com 的现代高保真 视觉区块，内置高精度视差、物理与光影计算。",
    "tags": [
      "Aceternity",
      "Background",
      "Block"
    ],
    "componentKey": "aceternity-background-beams-with-collision-demo"
  },
  {
    "id": "aceternity-background-boxes",
    "name": "Aceternity Background Boxes",
    "nameCn": "Aceternity Background Boxes 潮流视觉动效",
    "category": "block",
    "siteId": "aceternity",
    "siteName": "Aceternity UI",
    "siteUrl": "https://ui.aceternity.com",
    "originUrl": "https://ui.aceternity.com/components/background-boxes",
    "status": "collected",
    "description": "源自 ui.aceternity.com 的现代高保真 视觉区块，内置高精度视差、物理与光影计算。",
    "tags": [
      "Aceternity",
      "Background",
      "Block"
    ],
    "componentKey": "aceternity-background-boxes-demo"
  },
  {
    "id": "aceternity-background-gradient",
    "name": "Aceternity Background Gradient",
    "nameCn": "Aceternity Background Gradient 潮流视觉动效",
    "category": "block",
    "siteId": "aceternity",
    "siteName": "Aceternity UI",
    "siteUrl": "https://ui.aceternity.com",
    "originUrl": "https://ui.aceternity.com/components/background-gradient",
    "status": "collected",
    "description": "源自 ui.aceternity.com 的现代高保真 视觉区块，内置高精度视差、物理与光影计算。",
    "tags": [
      "Aceternity",
      "Background",
      "Block"
    ],
    "componentKey": "aceternity-background-gradient-demo"
  },
  {
    "id": "aceternity-background-gradient-animation",
    "name": "Aceternity Background Gradient Animation",
    "nameCn": "Aceternity Background Gradient Animation 潮流视觉动效",
    "category": "block",
    "siteId": "aceternity",
    "siteName": "Aceternity UI",
    "siteUrl": "https://ui.aceternity.com",
    "originUrl": "https://ui.aceternity.com/components/background-gradient-animation",
    "status": "collected",
    "description": "源自 ui.aceternity.com 的现代高保真 视觉区块，内置高精度视差、物理与光影计算。",
    "tags": [
      "Aceternity",
      "Background",
      "Block"
    ],
    "componentKey": "aceternity-background-gradient-animation-demo"
  },
  {
    "id": "aceternity-background-lines",
    "name": "Aceternity Background Lines",
    "nameCn": "Aceternity Background Lines 潮流视觉动效",
    "category": "block",
    "siteId": "aceternity",
    "siteName": "Aceternity UI",
    "siteUrl": "https://ui.aceternity.com",
    "originUrl": "https://ui.aceternity.com/components/background-lines",
    "status": "collected",
    "description": "源自 ui.aceternity.com 的现代高保真 视觉区块，内置高精度视差、物理与光影计算。",
    "tags": [
      "Aceternity",
      "Background",
      "Block"
    ],
    "componentKey": "aceternity-background-lines-demo"
  },
  {
    "id": "aceternity-background-ripple-effect",
    "name": "Aceternity Background Ripple Effect",
    "nameCn": "Aceternity Background Ripple Effect 潮流视觉动效",
    "category": "block",
    "siteId": "aceternity",
    "siteName": "Aceternity UI",
    "siteUrl": "https://ui.aceternity.com",
    "originUrl": "https://ui.aceternity.com/components/background-ripple-effect",
    "status": "collected",
    "description": "源自 ui.aceternity.com 的现代高保真 视觉区块，内置高精度视差、物理与光影计算。",
    "tags": [
      "Aceternity",
      "Background",
      "Block"
    ],
    "componentKey": "aceternity-background-ripple-effect-demo"
  },
  {
    "id": "aceternity-bento-grid",
    "name": "Aceternity Bento Grid",
    "nameCn": "Aceternity Bento Grid 潮流视觉动效",
    "category": "block",
    "siteId": "aceternity",
    "siteName": "Aceternity UI",
    "siteUrl": "https://ui.aceternity.com",
    "originUrl": "https://ui.aceternity.com/components/bento-grid",
    "status": "collected",
    "description": "源自 ui.aceternity.com 的现代高保真 视觉区块，内置高精度视差、物理与光影计算。",
    "tags": [
      "Aceternity",
      "Bento",
      "Block"
    ],
    "componentKey": "aceternity-bento-grid-demo"
  },
  {
    "id": "aceternity-canvas-reveal-effect",
    "name": "Aceternity Canvas Reveal Effect",
    "nameCn": "Aceternity Canvas Reveal Effect 潮流视觉动效",
    "category": "component",
    "siteId": "aceternity",
    "siteName": "Aceternity UI",
    "siteUrl": "https://ui.aceternity.com",
    "originUrl": "https://ui.aceternity.com/components/canvas-reveal-effect",
    "status": "collected",
    "description": "源自 ui.aceternity.com 的现代高保真 动效基元，内置高精度视差、物理与光影计算。",
    "tags": [
      "Aceternity",
      "Canvas",
      "Motion"
    ],
    "componentKey": "aceternity-canvas-reveal-effect-demo"
  },
  {
    "id": "aceternity-canvas-text",
    "name": "Aceternity Canvas Text",
    "nameCn": "Aceternity Canvas Text 潮流视觉动效",
    "category": "component",
    "siteId": "aceternity",
    "siteName": "Aceternity UI",
    "siteUrl": "https://ui.aceternity.com",
    "originUrl": "https://ui.aceternity.com/components/canvas-text",
    "status": "collected",
    "description": "源自 ui.aceternity.com 的现代高保真 动效基元，内置高精度视差、物理与光影计算。",
    "tags": [
      "Aceternity",
      "Canvas",
      "Motion"
    ],
    "componentKey": "aceternity-canvas-text-demo"
  },
  {
    "id": "aceternity-card-spotlight",
    "name": "Aceternity Card Spotlight",
    "nameCn": "Aceternity Card Spotlight 潮流视觉动效",
    "category": "component",
    "siteId": "aceternity",
    "siteName": "Aceternity UI",
    "siteUrl": "https://ui.aceternity.com",
    "originUrl": "https://ui.aceternity.com/components/card-spotlight",
    "status": "collected",
    "description": "源自 ui.aceternity.com 的现代高保真 动效基元，内置高精度视差、物理与光影计算。",
    "tags": [
      "Aceternity",
      "Card",
      "Motion"
    ],
    "componentKey": "aceternity-card-spotlight-demo"
  },
  {
    "id": "aceternity-card-stack",
    "name": "Aceternity Card Stack",
    "nameCn": "Aceternity Card Stack 潮流视觉动效",
    "category": "component",
    "siteId": "aceternity",
    "siteName": "Aceternity UI",
    "siteUrl": "https://ui.aceternity.com",
    "originUrl": "https://ui.aceternity.com/components/card-stack",
    "status": "collected",
    "description": "源自 ui.aceternity.com 的现代高保真 动效基元，内置高精度视差、物理与光影计算。",
    "tags": [
      "Aceternity",
      "Card",
      "Motion"
    ],
    "componentKey": "aceternity-card-stack-demo"
  },
  {
    "id": "aceternity-cards-free",
    "name": "Aceternity Cards Free",
    "nameCn": "Aceternity Cards Free 潮流视觉动效",
    "category": "component",
    "siteId": "aceternity",
    "siteName": "Aceternity UI",
    "siteUrl": "https://ui.aceternity.com",
    "originUrl": "https://ui.aceternity.com/components/cards-free",
    "status": "collected",
    "description": "源自 ui.aceternity.com 的现代高保真 动效基元，内置高精度视差、物理与光影计算。",
    "tags": [
      "Aceternity",
      "Cards",
      "Motion"
    ],
    "componentKey": "aceternity-cards-free-demo"
  },
  {
    "id": "aceternity-carousel",
    "name": "Aceternity Carousel",
    "nameCn": "Aceternity Carousel 潮流视觉动效",
    "category": "component",
    "siteId": "aceternity",
    "siteName": "Aceternity UI",
    "siteUrl": "https://ui.aceternity.com",
    "originUrl": "https://ui.aceternity.com/components/carousel",
    "status": "collected",
    "description": "源自 ui.aceternity.com 的现代高保真 动效基元，内置高精度视差、物理与光影计算。",
    "tags": [
      "Aceternity",
      "Carousel",
      "Motion"
    ],
    "componentKey": "aceternity-carousel-demo"
  },
  {
    "id": "aceternity-chromatic-image",
    "name": "Aceternity Chromatic Image",
    "nameCn": "Aceternity Chromatic Image 潮流视觉动效",
    "category": "component",
    "siteId": "aceternity",
    "siteName": "Aceternity UI",
    "siteUrl": "https://ui.aceternity.com",
    "originUrl": "https://ui.aceternity.com/components/chromatic-image",
    "status": "collected",
    "description": "源自 ui.aceternity.com 的现代高保真 动效基元，内置高精度视差、物理与光影计算。",
    "tags": [
      "Aceternity",
      "Chromatic",
      "Motion"
    ],
    "componentKey": "aceternity-chromatic-image-demo"
  },
  {
    "id": "aceternity-cloud-shader",
    "name": "Aceternity Cloud Shader",
    "nameCn": "Aceternity Cloud Shader 潮流视觉动效",
    "category": "component",
    "siteId": "aceternity",
    "siteName": "Aceternity UI",
    "siteUrl": "https://ui.aceternity.com",
    "originUrl": "https://ui.aceternity.com/components/cloud-shader",
    "status": "collected",
    "description": "源自 ui.aceternity.com 的现代高保真 动效基元，内置高精度视差、物理与光影计算。",
    "tags": [
      "Aceternity",
      "Cloud",
      "Motion"
    ],
    "componentKey": "aceternity-cloud-shader-demo"
  },
  {
    "id": "aceternity-code-block",
    "name": "Aceternity Code Block",
    "nameCn": "Aceternity Code Block 潮流视觉动效",
    "category": "component",
    "siteId": "aceternity",
    "siteName": "Aceternity UI",
    "siteUrl": "https://ui.aceternity.com",
    "originUrl": "https://ui.aceternity.com/components/code-block",
    "status": "collected",
    "description": "源自 ui.aceternity.com 的现代高保真 动效基元，内置高精度视差、物理与光影计算。",
    "tags": [
      "Aceternity",
      "Code",
      "Motion"
    ],
    "componentKey": "aceternity-code-block-demo"
  },
  {
    "id": "aceternity-colourful-text",
    "name": "Aceternity Colourful Text",
    "nameCn": "Aceternity Colourful Text 潮流视觉动效",
    "category": "component",
    "siteId": "aceternity",
    "siteName": "Aceternity UI",
    "siteUrl": "https://ui.aceternity.com",
    "originUrl": "https://ui.aceternity.com/components/colourful-text",
    "status": "collected",
    "description": "源自 ui.aceternity.com 的现代高保真 动效基元，内置高精度视差、物理与光影计算。",
    "tags": [
      "Aceternity",
      "Colourful",
      "Motion"
    ],
    "componentKey": "aceternity-colourful-text-demo"
  },
  {
    "id": "aceternity-comet-card",
    "name": "Aceternity Comet Card",
    "nameCn": "Aceternity Comet Card 潮流视觉动效",
    "category": "component",
    "siteId": "aceternity",
    "siteName": "Aceternity UI",
    "siteUrl": "https://ui.aceternity.com",
    "originUrl": "https://ui.aceternity.com/components/comet-card",
    "status": "collected",
    "description": "源自 ui.aceternity.com 的现代高保真 动效基元，内置高精度视差、物理与光影计算。",
    "tags": [
      "Aceternity",
      "Comet",
      "Motion"
    ],
    "componentKey": "aceternity-comet-card-demo"
  },
  {
    "id": "aceternity-compare",
    "name": "Aceternity Compare",
    "nameCn": "Aceternity Compare 潮流视觉动效",
    "category": "component",
    "siteId": "aceternity",
    "siteName": "Aceternity UI",
    "siteUrl": "https://ui.aceternity.com",
    "originUrl": "https://ui.aceternity.com/components/compare",
    "status": "collected",
    "description": "源自 ui.aceternity.com 的现代高保真 动效基元，内置高精度视差、物理与光影计算。",
    "tags": [
      "Aceternity",
      "Compare",
      "Motion"
    ],
    "componentKey": "aceternity-compare-demo"
  },
  {
    "id": "aceternity-container-cover",
    "name": "Aceternity Container Cover",
    "nameCn": "Aceternity Container Cover 潮流视觉动效",
    "category": "component",
    "siteId": "aceternity",
    "siteName": "Aceternity UI",
    "siteUrl": "https://ui.aceternity.com",
    "originUrl": "https://ui.aceternity.com/components/container-cover",
    "status": "collected",
    "description": "源自 ui.aceternity.com 的现代高保真 动效基元，内置高精度视差、物理与光影计算。",
    "tags": [
      "Aceternity",
      "Container",
      "Motion"
    ],
    "componentKey": "aceternity-container-cover-demo"
  },
  {
    "id": "aceternity-container-scroll-animation",
    "name": "Aceternity Container Scroll Animation",
    "nameCn": "Aceternity Container Scroll Animation 潮流视觉动效",
    "category": "component",
    "siteId": "aceternity",
    "siteName": "Aceternity UI",
    "siteUrl": "https://ui.aceternity.com",
    "originUrl": "https://ui.aceternity.com/components/container-scroll-animation",
    "status": "collected",
    "description": "源自 ui.aceternity.com 的现代高保真 动效基元，内置高精度视差、物理与光影计算。",
    "tags": [
      "Aceternity",
      "Container",
      "Motion"
    ],
    "componentKey": "aceternity-container-scroll-animation-demo"
  },
  {
    "id": "aceternity-container-text-flip",
    "name": "Aceternity Container Text Flip",
    "nameCn": "Aceternity Container Text Flip 潮流视觉动效",
    "category": "component",
    "siteId": "aceternity",
    "siteName": "Aceternity UI",
    "siteUrl": "https://ui.aceternity.com",
    "originUrl": "https://ui.aceternity.com/components/container-text-flip",
    "status": "collected",
    "description": "源自 ui.aceternity.com 的现代高保真 动效基元，内置高精度视差、物理与光影计算。",
    "tags": [
      "Aceternity",
      "Container",
      "Motion"
    ],
    "componentKey": "aceternity-container-text-flip-demo"
  },
  {
    "id": "aceternity-direction-aware-hover",
    "name": "Aceternity Direction Aware Hover",
    "nameCn": "Aceternity Direction Aware Hover 潮流视觉动效",
    "category": "component",
    "siteId": "aceternity",
    "siteName": "Aceternity UI",
    "siteUrl": "https://ui.aceternity.com",
    "originUrl": "https://ui.aceternity.com/components/direction-aware-hover",
    "status": "collected",
    "description": "源自 ui.aceternity.com 的现代高保真 动效基元，内置高精度视差、物理与光影计算。",
    "tags": [
      "Aceternity",
      "Direction",
      "Motion"
    ],
    "componentKey": "aceternity-direction-aware-hover-demo"
  },
  {
    "id": "aceternity-dither-shader",
    "name": "Aceternity Dither Shader",
    "nameCn": "Aceternity Dither Shader 潮流视觉动效",
    "category": "component",
    "siteId": "aceternity",
    "siteName": "Aceternity UI",
    "siteUrl": "https://ui.aceternity.com",
    "originUrl": "https://ui.aceternity.com/components/dither-shader",
    "status": "collected",
    "description": "源自 ui.aceternity.com 的现代高保真 动效基元，内置高精度视差、物理与光影计算。",
    "tags": [
      "Aceternity",
      "Dither",
      "Motion"
    ],
    "componentKey": "aceternity-dither-shader-demo"
  },
  {
    "id": "aceternity-dotted-glow-background",
    "name": "Aceternity Dotted Glow Background",
    "nameCn": "Aceternity Dotted Glow Background 潮流视觉动效",
    "category": "block",
    "siteId": "aceternity",
    "siteName": "Aceternity UI",
    "siteUrl": "https://ui.aceternity.com",
    "originUrl": "https://ui.aceternity.com/components/dotted-glow-background",
    "status": "collected",
    "description": "源自 ui.aceternity.com 的现代高保真 视觉区块，内置高精度视差、物理与光影计算。",
    "tags": [
      "Aceternity",
      "Dotted",
      "Block"
    ],
    "componentKey": "aceternity-dotted-glow-background-demo"
  },
  {
    "id": "aceternity-draggable-card",
    "name": "Aceternity Draggable Card",
    "nameCn": "Aceternity Draggable Card 潮流视觉动效",
    "category": "component",
    "siteId": "aceternity",
    "siteName": "Aceternity UI",
    "siteUrl": "https://ui.aceternity.com",
    "originUrl": "https://ui.aceternity.com/components/draggable-card",
    "status": "collected",
    "description": "源自 ui.aceternity.com 的现代高保真 动效基元，内置高精度视差、物理与光影计算。",
    "tags": [
      "Aceternity",
      "Draggable",
      "Motion"
    ],
    "componentKey": "aceternity-draggable-card-demo"
  },
  {
    "id": "aceternity-encrypted-text",
    "name": "Aceternity Encrypted Text",
    "nameCn": "Aceternity Encrypted Text 潮流视觉动效",
    "category": "component",
    "siteId": "aceternity",
    "siteName": "Aceternity UI",
    "siteUrl": "https://ui.aceternity.com",
    "originUrl": "https://ui.aceternity.com/components/encrypted-text",
    "status": "collected",
    "description": "源自 ui.aceternity.com 的现代高保真 动效基元，内置高精度视差、物理与光影计算。",
    "tags": [
      "Aceternity",
      "Encrypted",
      "Motion"
    ],
    "componentKey": "aceternity-encrypted-text-demo"
  },
  {
    "id": "aceternity-evervault-card",
    "name": "Aceternity Evervault Card",
    "nameCn": "Aceternity Evervault Card 潮流视觉动效",
    "category": "component",
    "siteId": "aceternity",
    "siteName": "Aceternity UI",
    "siteUrl": "https://ui.aceternity.com",
    "originUrl": "https://ui.aceternity.com/components/evervault-card",
    "status": "collected",
    "description": "源自 ui.aceternity.com 的现代高保真 动效基元，内置高精度视差、物理与光影计算。",
    "tags": [
      "Aceternity",
      "Evervault",
      "Motion"
    ],
    "componentKey": "aceternity-evervault-card-demo"
  },
  {
    "id": "aceternity-expandable-card",
    "name": "Aceternity Expandable Card",
    "nameCn": "Aceternity Expandable Card 潮流视觉动效",
    "category": "component",
    "siteId": "aceternity",
    "siteName": "Aceternity UI",
    "siteUrl": "https://ui.aceternity.com",
    "originUrl": "https://ui.aceternity.com/components/expandable-card",
    "status": "collected",
    "description": "源自 ui.aceternity.com 的现代高保真 动效基元，内置高精度视差、物理与光影计算。",
    "tags": [
      "Aceternity",
      "Expandable",
      "Motion"
    ],
    "componentKey": "aceternity-expandable-card-demo"
  },
  {
    "id": "aceternity-feature-sections-free",
    "name": "Aceternity Feature Sections Free",
    "nameCn": "Aceternity Feature Sections Free 潮流视觉动效",
    "category": "block",
    "siteId": "aceternity",
    "siteName": "Aceternity UI",
    "siteUrl": "https://ui.aceternity.com",
    "originUrl": "https://ui.aceternity.com/components/feature-sections-free",
    "status": "collected",
    "description": "源自 ui.aceternity.com 的现代高保真 视觉区块，内置高精度视差、物理与光影计算。",
    "tags": [
      "Aceternity",
      "Feature",
      "Block"
    ],
    "componentKey": "aceternity-feature-sections-free-demo"
  },
  {
    "id": "aceternity-file-upload",
    "name": "Aceternity File Upload",
    "nameCn": "Aceternity File Upload 潮流视觉动效",
    "category": "component",
    "siteId": "aceternity",
    "siteName": "Aceternity UI",
    "siteUrl": "https://ui.aceternity.com",
    "originUrl": "https://ui.aceternity.com/components/file-upload",
    "status": "collected",
    "description": "源自 ui.aceternity.com 的现代高保真 动效基元，内置高精度视差、物理与光影计算。",
    "tags": [
      "Aceternity",
      "File",
      "Motion"
    ],
    "componentKey": "aceternity-file-upload-demo"
  },
  {
    "id": "aceternity-flip-words",
    "name": "Aceternity Flip Words",
    "nameCn": "Aceternity Flip Words 潮流视觉动效",
    "category": "component",
    "siteId": "aceternity",
    "siteName": "Aceternity UI",
    "siteUrl": "https://ui.aceternity.com",
    "originUrl": "https://ui.aceternity.com/components/flip-words",
    "status": "collected",
    "description": "源自 ui.aceternity.com 的现代高保真 动效基元，内置高精度视差、物理与光影计算。",
    "tags": [
      "Aceternity",
      "Flip",
      "Motion"
    ],
    "componentKey": "aceternity-flip-words-demo"
  },
  {
    "id": "aceternity-floating-dock",
    "name": "Aceternity Floating Dock",
    "nameCn": "Aceternity Floating Dock 潮流视觉动效",
    "category": "component",
    "siteId": "aceternity",
    "siteName": "Aceternity UI",
    "siteUrl": "https://ui.aceternity.com",
    "originUrl": "https://ui.aceternity.com/components/floating-dock",
    "status": "collected",
    "description": "源自 ui.aceternity.com 的现代高保真 动效基元，内置高精度视差、物理与光影计算。",
    "tags": [
      "Aceternity",
      "Floating",
      "Motion"
    ],
    "componentKey": "aceternity-floating-dock-demo"
  },
  {
    "id": "aceternity-floating-navbar",
    "name": "Aceternity Floating Navbar",
    "nameCn": "Aceternity Floating Navbar 潮流视觉动效",
    "category": "block",
    "siteId": "aceternity",
    "siteName": "Aceternity UI",
    "siteUrl": "https://ui.aceternity.com",
    "originUrl": "https://ui.aceternity.com/components/floating-navbar",
    "status": "collected",
    "description": "源自 ui.aceternity.com 的现代高保真 视觉区块，内置高精度视差、物理与光影计算。",
    "tags": [
      "Aceternity",
      "Floating",
      "Block"
    ],
    "componentKey": "aceternity-floating-navbar-demo"
  },
  {
    "id": "aceternity-focus-cards",
    "name": "Aceternity Focus Cards",
    "nameCn": "Aceternity Focus Cards 潮流视觉动效",
    "category": "component",
    "siteId": "aceternity",
    "siteName": "Aceternity UI",
    "siteUrl": "https://ui.aceternity.com",
    "originUrl": "https://ui.aceternity.com/components/focus-cards",
    "status": "collected",
    "description": "源自 ui.aceternity.com 的现代高保真 动效基元，内置高精度视差、物理与光影计算。",
    "tags": [
      "Aceternity",
      "Focus",
      "Motion"
    ],
    "componentKey": "aceternity-focus-cards-demo"
  },
  {
    "id": "aceternity-following-pointer",
    "name": "Aceternity Following Pointer",
    "nameCn": "Aceternity Following Pointer 潮流视觉动效",
    "category": "component",
    "siteId": "aceternity",
    "siteName": "Aceternity UI",
    "siteUrl": "https://ui.aceternity.com",
    "originUrl": "https://ui.aceternity.com/components/following-pointer",
    "status": "collected",
    "description": "源自 ui.aceternity.com 的现代高保真 动效基元，内置高精度视差、物理与光影计算。",
    "tags": [
      "Aceternity",
      "Following",
      "Motion"
    ],
    "componentKey": "aceternity-following-pointer-demo"
  },
  {
    "id": "aceternity-github-globe",
    "name": "Aceternity Github Globe",
    "nameCn": "Aceternity Github Globe 潮流视觉动效",
    "category": "component",
    "siteId": "aceternity",
    "siteName": "Aceternity UI",
    "siteUrl": "https://ui.aceternity.com",
    "originUrl": "https://ui.aceternity.com/components/github-globe",
    "status": "collected",
    "description": "源自 ui.aceternity.com 的现代高保真 动效基元，内置高精度视差、物理与光影计算。",
    "tags": [
      "Aceternity",
      "Github",
      "Motion"
    ],
    "componentKey": "aceternity-github-globe-demo"
  },
  {
    "id": "aceternity-glare-card",
    "name": "Aceternity Glare Card",
    "nameCn": "Aceternity Glare Card 潮流视觉动效",
    "category": "component",
    "siteId": "aceternity",
    "siteName": "Aceternity UI",
    "siteUrl": "https://ui.aceternity.com",
    "originUrl": "https://ui.aceternity.com/components/glare-card",
    "status": "collected",
    "description": "源自 ui.aceternity.com 的现代高保真 动效基元，内置高精度视差、物理与光影计算。",
    "tags": [
      "Aceternity",
      "Glare",
      "Motion"
    ],
    "componentKey": "aceternity-glare-card-demo"
  },
  {
    "id": "aceternity-glowing-effect",
    "name": "Aceternity Glowing Effect",
    "nameCn": "Aceternity Glowing Effect 潮流视觉动效",
    "category": "component",
    "siteId": "aceternity",
    "siteName": "Aceternity UI",
    "siteUrl": "https://ui.aceternity.com",
    "originUrl": "https://ui.aceternity.com/components/glowing-effect",
    "status": "collected",
    "description": "源自 ui.aceternity.com 的现代高保真 动效基元，内置高精度视差、物理与光影计算。",
    "tags": [
      "Aceternity",
      "Glowing",
      "Motion"
    ],
    "componentKey": "aceternity-glowing-effect-demo"
  },
  {
    "id": "aceternity-glowing-stars-effect",
    "name": "Aceternity Glowing Stars Effect",
    "nameCn": "Aceternity Glowing Stars Effect 潮流视觉动效",
    "category": "component",
    "siteId": "aceternity",
    "siteName": "Aceternity UI",
    "siteUrl": "https://ui.aceternity.com",
    "originUrl": "https://ui.aceternity.com/components/glowing-stars-effect",
    "status": "collected",
    "description": "源自 ui.aceternity.com 的现代高保真 动效基元，内置高精度视差、物理与光影计算。",
    "tags": [
      "Aceternity",
      "Glowing",
      "Motion"
    ],
    "componentKey": "aceternity-glowing-stars-effect-demo"
  },
  {
    "id": "aceternity-gooey-input",
    "name": "Aceternity Gooey Input",
    "nameCn": "Aceternity Gooey Input 潮流视觉动效",
    "category": "component",
    "siteId": "aceternity",
    "siteName": "Aceternity UI",
    "siteUrl": "https://ui.aceternity.com",
    "originUrl": "https://ui.aceternity.com/components/gooey-input",
    "status": "collected",
    "description": "源自 ui.aceternity.com 的现代高保真 动效基元，内置高精度视差、物理与光影计算。",
    "tags": [
      "Aceternity",
      "Gooey",
      "Motion"
    ],
    "componentKey": "aceternity-gooey-input-demo"
  },
  {
    "id": "aceternity-google-gemini-effect",
    "name": "Aceternity Google Gemini Effect",
    "nameCn": "Aceternity Google Gemini Effect 潮流视觉动效",
    "category": "component",
    "siteId": "aceternity",
    "siteName": "Aceternity UI",
    "siteUrl": "https://ui.aceternity.com",
    "originUrl": "https://ui.aceternity.com/components/google-gemini-effect",
    "status": "collected",
    "description": "源自 ui.aceternity.com 的现代高保真 动效基元，内置高精度视差、物理与光影计算。",
    "tags": [
      "Aceternity",
      "Google",
      "Motion"
    ],
    "componentKey": "aceternity-google-gemini-effect-demo"
  },
  {
    "id": "aceternity-grid-and-dot-backgrounds",
    "name": "Aceternity Grid And Dot Backgrounds",
    "nameCn": "Aceternity Grid And Dot Backgrounds 潮流视觉动效",
    "category": "block",
    "siteId": "aceternity",
    "siteName": "Aceternity UI",
    "siteUrl": "https://ui.aceternity.com",
    "originUrl": "https://ui.aceternity.com/components/grid-and-dot-backgrounds",
    "status": "collected",
    "description": "源自 ui.aceternity.com 的现代高保真 视觉区块，内置高精度视差、物理与光影计算。",
    "tags": [
      "Aceternity",
      "Grid",
      "Block"
    ],
    "componentKey": "aceternity-grid-and-dot-backgrounds-demo"
  },
  {
    "id": "aceternity-hero-parallax",
    "name": "Aceternity Hero Parallax",
    "nameCn": "Aceternity Hero Parallax 潮流视觉动效",
    "category": "block",
    "siteId": "aceternity",
    "siteName": "Aceternity UI",
    "siteUrl": "https://ui.aceternity.com",
    "originUrl": "https://ui.aceternity.com/components/hero-parallax",
    "status": "collected",
    "description": "源自 ui.aceternity.com 的现代高保真 视觉区块，内置高精度视差、物理与光影计算。",
    "tags": [
      "Aceternity",
      "Hero",
      "Block"
    ],
    "componentKey": "aceternity-hero-parallax-demo"
  },
  {
    "id": "aceternity-hero-sections-free",
    "name": "Aceternity Hero Sections Free",
    "nameCn": "Aceternity Hero Sections Free 潮流视觉动效",
    "category": "block",
    "siteId": "aceternity",
    "siteName": "Aceternity UI",
    "siteUrl": "https://ui.aceternity.com",
    "originUrl": "https://ui.aceternity.com/components/hero-sections-free",
    "status": "collected",
    "description": "源自 ui.aceternity.com 的现代高保真 视觉区块，内置高精度视差、物理与光影计算。",
    "tags": [
      "Aceternity",
      "Hero",
      "Block"
    ],
    "componentKey": "aceternity-hero-sections-free-demo"
  },
  {
    "id": "aceternity-hover-border-gradient",
    "name": "Aceternity Hover Border Gradient",
    "nameCn": "Aceternity Hover Border Gradient 潮流视觉动效",
    "category": "component",
    "siteId": "aceternity",
    "siteName": "Aceternity UI",
    "siteUrl": "https://ui.aceternity.com",
    "originUrl": "https://ui.aceternity.com/components/hover-border-gradient",
    "status": "collected",
    "description": "源自 ui.aceternity.com 的现代高保真 动效基元，内置高精度视差、物理与光影计算。",
    "tags": [
      "Aceternity",
      "Hover",
      "Motion"
    ],
    "componentKey": "aceternity-hover-border-gradient-demo"
  },
  {
    "id": "aceternity-image-generation-loader",
    "name": "Aceternity Image Generation Loader",
    "nameCn": "Aceternity Image Generation Loader 潮流视觉动效",
    "category": "component",
    "siteId": "aceternity",
    "siteName": "Aceternity UI",
    "siteUrl": "https://ui.aceternity.com",
    "originUrl": "https://ui.aceternity.com/components/image-generation-loader",
    "status": "collected",
    "description": "源自 ui.aceternity.com 的现代高保真 动效基元，内置高精度视差、物理与光影计算。",
    "tags": [
      "Aceternity",
      "Image",
      "Motion"
    ],
    "componentKey": "aceternity-image-generation-loader-demo"
  },
  {
    "id": "aceternity-images-badge",
    "name": "Aceternity Images Badge",
    "nameCn": "Aceternity Images Badge 潮流视觉动效",
    "category": "component",
    "siteId": "aceternity",
    "siteName": "Aceternity UI",
    "siteUrl": "https://ui.aceternity.com",
    "originUrl": "https://ui.aceternity.com/components/images-badge",
    "status": "collected",
    "description": "源自 ui.aceternity.com 的现代高保真 动效基元，内置高精度视差、物理与光影计算。",
    "tags": [
      "Aceternity",
      "Images",
      "Motion"
    ],
    "componentKey": "aceternity-images-badge-demo"
  },
  {
    "id": "aceternity-images-slider",
    "name": "Aceternity Images Slider",
    "nameCn": "Aceternity Images Slider 潮流视觉动效",
    "category": "component",
    "siteId": "aceternity",
    "siteName": "Aceternity UI",
    "siteUrl": "https://ui.aceternity.com",
    "originUrl": "https://ui.aceternity.com/components/images-slider",
    "status": "collected",
    "description": "源自 ui.aceternity.com 的现代高保真 动效基元，内置高精度视差、物理与光影计算。",
    "tags": [
      "Aceternity",
      "Images",
      "Motion"
    ],
    "componentKey": "aceternity-images-slider-demo"
  },
  {
    "id": "aceternity-infinite-moving-cards",
    "name": "Aceternity Infinite Moving Cards",
    "nameCn": "Aceternity Infinite Moving Cards 潮流视觉动效",
    "category": "component",
    "siteId": "aceternity",
    "siteName": "Aceternity UI",
    "siteUrl": "https://ui.aceternity.com",
    "originUrl": "https://ui.aceternity.com/components/infinite-moving-cards",
    "status": "collected",
    "description": "源自 ui.aceternity.com 的现代高保真 动效基元，内置高精度视差、物理与光影计算。",
    "tags": [
      "Aceternity",
      "Infinite",
      "Motion"
    ],
    "componentKey": "aceternity-infinite-moving-cards-demo"
  },
  {
    "id": "aceternity-keyboard",
    "name": "Aceternity Keyboard",
    "nameCn": "Aceternity Keyboard 潮流视觉动效",
    "category": "component",
    "siteId": "aceternity",
    "siteName": "Aceternity UI",
    "siteUrl": "https://ui.aceternity.com",
    "originUrl": "https://ui.aceternity.com/components/keyboard",
    "status": "collected",
    "description": "源自 ui.aceternity.com 的现代高保真 动效基元，内置高精度视差、物理与光影计算。",
    "tags": [
      "Aceternity",
      "Keyboard",
      "Motion"
    ],
    "componentKey": "aceternity-keyboard-demo"
  },
  {
    "id": "aceternity-layout-grid",
    "name": "Aceternity Layout Grid",
    "nameCn": "Aceternity Layout Grid 潮流视觉动效",
    "category": "block",
    "siteId": "aceternity",
    "siteName": "Aceternity UI",
    "siteUrl": "https://ui.aceternity.com",
    "originUrl": "https://ui.aceternity.com/components/layout-grid",
    "status": "collected",
    "description": "源自 ui.aceternity.com 的现代高保真 视觉区块，内置高精度视差、物理与光影计算。",
    "tags": [
      "Aceternity",
      "Layout",
      "Block"
    ],
    "componentKey": "aceternity-layout-grid-demo"
  },
  {
    "id": "aceternity-layout-text-flip",
    "name": "Aceternity Layout Text Flip",
    "nameCn": "Aceternity Layout Text Flip 潮流视觉动效",
    "category": "component",
    "siteId": "aceternity",
    "siteName": "Aceternity UI",
    "siteUrl": "https://ui.aceternity.com",
    "originUrl": "https://ui.aceternity.com/components/layout-text-flip",
    "status": "collected",
    "description": "源自 ui.aceternity.com 的现代高保真 动效基元，内置高精度视差、物理与光影计算。",
    "tags": [
      "Aceternity",
      "Layout",
      "Motion"
    ],
    "componentKey": "aceternity-layout-text-flip-demo"
  },
  {
    "id": "aceternity-lens",
    "name": "Aceternity Lens",
    "nameCn": "Aceternity Lens 潮流视觉动效",
    "category": "component",
    "siteId": "aceternity",
    "siteName": "Aceternity UI",
    "siteUrl": "https://ui.aceternity.com",
    "originUrl": "https://ui.aceternity.com/components/lens",
    "status": "collected",
    "description": "源自 ui.aceternity.com 的现代高保真 动效基元，内置高精度视差、物理与光影计算。",
    "tags": [
      "Aceternity",
      "Lens",
      "Motion"
    ],
    "componentKey": "aceternity-lens-demo"
  },
  {
    "id": "aceternity-link-preview",
    "name": "Aceternity Link Preview",
    "nameCn": "Aceternity Link Preview 潮流视觉动效",
    "category": "component",
    "siteId": "aceternity",
    "siteName": "Aceternity UI",
    "siteUrl": "https://ui.aceternity.com",
    "originUrl": "https://ui.aceternity.com/components/link-preview",
    "status": "collected",
    "description": "源自 ui.aceternity.com 的现代高保真 动效基元，内置高精度视差、物理与光影计算。",
    "tags": [
      "Aceternity",
      "Link",
      "Motion"
    ],
    "componentKey": "aceternity-link-preview-demo"
  },
  {
    "id": "aceternity-loader",
    "name": "Aceternity Loader",
    "nameCn": "Aceternity Loader 潮流视觉动效",
    "category": "component",
    "siteId": "aceternity",
    "siteName": "Aceternity UI",
    "siteUrl": "https://ui.aceternity.com",
    "originUrl": "https://ui.aceternity.com/components/loader",
    "status": "collected",
    "description": "源自 ui.aceternity.com 的现代高保真 动效基元，内置高精度视差、物理与光影计算。",
    "tags": [
      "Aceternity",
      "Loader",
      "Motion"
    ],
    "componentKey": "aceternity-loader-demo"
  },
  {
    "id": "aceternity-macbook-scroll",
    "name": "Aceternity Macbook Scroll",
    "nameCn": "Aceternity Macbook Scroll 潮流视觉动效",
    "category": "component",
    "siteId": "aceternity",
    "siteName": "Aceternity UI",
    "siteUrl": "https://ui.aceternity.com",
    "originUrl": "https://ui.aceternity.com/components/macbook-scroll",
    "status": "collected",
    "description": "源自 ui.aceternity.com 的现代高保真 动效基元，内置高精度视差、物理与光影计算。",
    "tags": [
      "Aceternity",
      "Macbook",
      "Motion"
    ],
    "componentKey": "aceternity-macbook-scroll-demo"
  },
  {
    "id": "aceternity-magnetic-button",
    "name": "Aceternity Magnetic Button",
    "nameCn": "Aceternity Magnetic Button 潮流视觉动效",
    "category": "component",
    "siteId": "aceternity",
    "siteName": "Aceternity UI",
    "siteUrl": "https://ui.aceternity.com",
    "originUrl": "https://ui.aceternity.com/components/magnetic-button",
    "status": "collected",
    "description": "源自 ui.aceternity.com 的现代高保真 动效基元，内置高精度视差、物理与光影计算。",
    "tags": [
      "Aceternity",
      "Magnetic",
      "Motion"
    ],
    "componentKey": "aceternity-magnetic-button-demo"
  },
  {
    "id": "aceternity-meteors",
    "name": "Aceternity Meteors",
    "nameCn": "Aceternity Meteors 潮流视觉动效",
    "category": "component",
    "siteId": "aceternity",
    "siteName": "Aceternity UI",
    "siteUrl": "https://ui.aceternity.com",
    "originUrl": "https://ui.aceternity.com/components/meteors",
    "status": "collected",
    "description": "源自 ui.aceternity.com 的现代高保真 动效基元，内置高精度视差、物理与光影计算。",
    "tags": [
      "Aceternity",
      "Meteors",
      "Motion"
    ],
    "componentKey": "aceternity-meteors-demo"
  },
  {
    "id": "aceternity-moving-border",
    "name": "Aceternity Moving Border",
    "nameCn": "Aceternity Moving Border 潮流视觉动效",
    "category": "component",
    "siteId": "aceternity",
    "siteName": "Aceternity UI",
    "siteUrl": "https://ui.aceternity.com",
    "originUrl": "https://ui.aceternity.com/components/moving-border",
    "status": "collected",
    "description": "源自 ui.aceternity.com 的现代高保真 动效基元，内置高精度视差、物理与光影计算。",
    "tags": [
      "Aceternity",
      "Moving",
      "Motion"
    ],
    "componentKey": "aceternity-moving-border-demo"
  },
  {
    "id": "aceternity-multi-step-loader",
    "name": "Aceternity Multi Step Loader",
    "nameCn": "Aceternity Multi Step Loader 潮流视觉动效",
    "category": "component",
    "siteId": "aceternity",
    "siteName": "Aceternity UI",
    "siteUrl": "https://ui.aceternity.com",
    "originUrl": "https://ui.aceternity.com/components/multi-step-loader",
    "status": "collected",
    "description": "源自 ui.aceternity.com 的现代高保真 动效基元，内置高精度视差、物理与光影计算。",
    "tags": [
      "Aceternity",
      "Multi",
      "Motion"
    ],
    "componentKey": "aceternity-multi-step-loader-demo"
  },
  {
    "id": "aceternity-navbar-menu",
    "name": "Aceternity Navbar Menu",
    "nameCn": "Aceternity Navbar Menu 潮流视觉动效",
    "category": "block",
    "siteId": "aceternity",
    "siteName": "Aceternity UI",
    "siteUrl": "https://ui.aceternity.com",
    "originUrl": "https://ui.aceternity.com/components/navbar-menu",
    "status": "collected",
    "description": "源自 ui.aceternity.com 的现代高保真 视觉区块，内置高精度视差、物理与光影计算。",
    "tags": [
      "Aceternity",
      "Navbar",
      "Block"
    ],
    "componentKey": "aceternity-navbar-menu-demo"
  },
  {
    "id": "aceternity-noise-background",
    "name": "Aceternity Noise Background",
    "nameCn": "Aceternity Noise Background 潮流视觉动效",
    "category": "block",
    "siteId": "aceternity",
    "siteName": "Aceternity UI",
    "siteUrl": "https://ui.aceternity.com",
    "originUrl": "https://ui.aceternity.com/components/noise-background",
    "status": "collected",
    "description": "源自 ui.aceternity.com 的现代高保真 视觉区块，内置高精度视差、物理与光影计算。",
    "tags": [
      "Aceternity",
      "Noise",
      "Block"
    ],
    "componentKey": "aceternity-noise-background-demo"
  },
  {
    "id": "aceternity-notch",
    "name": "Aceternity Notch",
    "nameCn": "Aceternity Notch 潮流视觉动效",
    "category": "component",
    "siteId": "aceternity",
    "siteName": "Aceternity UI",
    "siteUrl": "https://ui.aceternity.com",
    "originUrl": "https://ui.aceternity.com/components/notch",
    "status": "collected",
    "description": "源自 ui.aceternity.com 的现代高保真 动效基元，内置高精度视差、物理与光影计算。",
    "tags": [
      "Aceternity",
      "Notch",
      "Motion"
    ],
    "componentKey": "aceternity-notch-demo"
  },
  {
    "id": "aceternity-parallax-hero-images",
    "name": "Aceternity Parallax Hero Images",
    "nameCn": "Aceternity Parallax Hero Images 潮流视觉动效",
    "category": "block",
    "siteId": "aceternity",
    "siteName": "Aceternity UI",
    "siteUrl": "https://ui.aceternity.com",
    "originUrl": "https://ui.aceternity.com/components/parallax-hero-images",
    "status": "collected",
    "description": "源自 ui.aceternity.com 的现代高保真 视觉区块，内置高精度视差、物理与光影计算。",
    "tags": [
      "Aceternity",
      "Parallax",
      "Block"
    ],
    "componentKey": "aceternity-parallax-hero-images-demo"
  },
  {
    "id": "aceternity-parallax-scroll",
    "name": "Aceternity Parallax Scroll",
    "nameCn": "Aceternity Parallax Scroll 潮流视觉动效",
    "category": "component",
    "siteId": "aceternity",
    "siteName": "Aceternity UI",
    "siteUrl": "https://ui.aceternity.com",
    "originUrl": "https://ui.aceternity.com/components/parallax-scroll",
    "status": "collected",
    "description": "源自 ui.aceternity.com 的现代高保真 动效基元，内置高精度视差、物理与光影计算。",
    "tags": [
      "Aceternity",
      "Parallax",
      "Motion"
    ],
    "componentKey": "aceternity-parallax-scroll-demo"
  },
  {
    "id": "aceternity-pixelated-canvas",
    "name": "Aceternity Pixelated Canvas",
    "nameCn": "Aceternity Pixelated Canvas 潮流视觉动效",
    "category": "component",
    "siteId": "aceternity",
    "siteName": "Aceternity UI",
    "siteUrl": "https://ui.aceternity.com",
    "originUrl": "https://ui.aceternity.com/components/pixelated-canvas",
    "status": "collected",
    "description": "源自 ui.aceternity.com 的现代高保真 动效基元，内置高精度视差、物理与光影计算。",
    "tags": [
      "Aceternity",
      "Pixelated",
      "Motion"
    ],
    "componentKey": "aceternity-pixelated-canvas-demo"
  },
  {
    "id": "aceternity-placeholders-and-vanish-input",
    "name": "Aceternity Placeholders And Vanish Input",
    "nameCn": "Aceternity Placeholders And Vanish Input 潮流视觉动效",
    "category": "component",
    "siteId": "aceternity",
    "siteName": "Aceternity UI",
    "siteUrl": "https://ui.aceternity.com",
    "originUrl": "https://ui.aceternity.com/components/placeholders-and-vanish-input",
    "status": "collected",
    "description": "源自 ui.aceternity.com 的现代高保真 动效基元，内置高精度视差、物理与光影计算。",
    "tags": [
      "Aceternity",
      "Placeholders",
      "Motion"
    ],
    "componentKey": "aceternity-placeholders-and-vanish-input-demo"
  },
  {
    "id": "aceternity-pointer-highlight",
    "name": "Aceternity Pointer Highlight",
    "nameCn": "Aceternity Pointer Highlight 潮流视觉动效",
    "category": "component",
    "siteId": "aceternity",
    "siteName": "Aceternity UI",
    "siteUrl": "https://ui.aceternity.com",
    "originUrl": "https://ui.aceternity.com/components/pointer-highlight",
    "status": "collected",
    "description": "源自 ui.aceternity.com 的现代高保真 动效基元，内置高精度视差、物理与光影计算。",
    "tags": [
      "Aceternity",
      "Pointer",
      "Motion"
    ],
    "componentKey": "aceternity-pointer-highlight-demo"
  },
  {
    "id": "aceternity-resizable-navbar",
    "name": "Aceternity Resizable Navbar",
    "nameCn": "Aceternity Resizable Navbar 潮流视觉动效",
    "category": "block",
    "siteId": "aceternity",
    "siteName": "Aceternity UI",
    "siteUrl": "https://ui.aceternity.com",
    "originUrl": "https://ui.aceternity.com/components/resizable-navbar",
    "status": "collected",
    "description": "源自 ui.aceternity.com 的现代高保真 视觉区块，内置高精度视差、物理与光影计算。",
    "tags": [
      "Aceternity",
      "Resizable",
      "Block"
    ],
    "componentKey": "aceternity-resizable-navbar-demo"
  },
  {
    "id": "aceternity-scales",
    "name": "Aceternity Scales",
    "nameCn": "Aceternity Scales 潮流视觉动效",
    "category": "component",
    "siteId": "aceternity",
    "siteName": "Aceternity UI",
    "siteUrl": "https://ui.aceternity.com",
    "originUrl": "https://ui.aceternity.com/components/scales",
    "status": "collected",
    "description": "源自 ui.aceternity.com 的现代高保真 动效基元，内置高精度视差、物理与光影计算。",
    "tags": [
      "Aceternity",
      "Scales",
      "Motion"
    ],
    "componentKey": "aceternity-scales-demo"
  },
  {
    "id": "aceternity-shooting-stars-and-stars-background",
    "name": "Aceternity Shooting Stars And Stars Background",
    "nameCn": "Aceternity Shooting Stars And Stars Background 潮流视觉动效",
    "category": "block",
    "siteId": "aceternity",
    "siteName": "Aceternity UI",
    "siteUrl": "https://ui.aceternity.com",
    "originUrl": "https://ui.aceternity.com/components/shooting-stars-and-stars-background",
    "status": "collected",
    "description": "源自 ui.aceternity.com 的现代高保真 视觉区块，内置高精度视差、物理与光影计算。",
    "tags": [
      "Aceternity",
      "Shooting",
      "Block"
    ],
    "componentKey": "aceternity-shooting-stars-and-stars-background-demo"
  },
  {
    "id": "aceternity-sidebar",
    "name": "Aceternity Sidebar",
    "nameCn": "Aceternity Sidebar 潮流视觉动效",
    "category": "block",
    "siteId": "aceternity",
    "siteName": "Aceternity UI",
    "siteUrl": "https://ui.aceternity.com",
    "originUrl": "https://ui.aceternity.com/components/sidebar",
    "status": "collected",
    "description": "源自 ui.aceternity.com 的现代高保真 视觉区块，内置高精度视差、物理与光影计算。",
    "tags": [
      "Aceternity",
      "Sidebar",
      "Block"
    ],
    "componentKey": "aceternity-sidebar-demo"
  },
  {
    "id": "aceternity-signup-form",
    "name": "Aceternity Signup Form",
    "nameCn": "Aceternity Signup Form 潮流视觉动效",
    "category": "component",
    "siteId": "aceternity",
    "siteName": "Aceternity UI",
    "siteUrl": "https://ui.aceternity.com",
    "originUrl": "https://ui.aceternity.com/components/signup-form",
    "status": "collected",
    "description": "源自 ui.aceternity.com 的现代高保真 动效基元，内置高精度视差、物理与光影计算。",
    "tags": [
      "Aceternity",
      "Signup",
      "Motion"
    ],
    "componentKey": "aceternity-signup-form-demo"
  },
  {
    "id": "aceternity-spotlight",
    "name": "Aceternity Spotlight",
    "nameCn": "Aceternity Spotlight 潮流视觉动效",
    "category": "component",
    "siteId": "aceternity",
    "siteName": "Aceternity UI",
    "siteUrl": "https://ui.aceternity.com",
    "originUrl": "https://ui.aceternity.com/components/spotlight",
    "status": "collected",
    "description": "源自 ui.aceternity.com 的现代高保真 动效基元，内置高精度视差、物理与光影计算。",
    "tags": [
      "Aceternity",
      "Spotlight",
      "Motion"
    ],
    "componentKey": "aceternity-spotlight-demo"
  },
  {
    "id": "aceternity-spotlight-new",
    "name": "Aceternity Spotlight New",
    "nameCn": "Aceternity Spotlight New 潮流视觉动效",
    "category": "component",
    "siteId": "aceternity",
    "siteName": "Aceternity UI",
    "siteUrl": "https://ui.aceternity.com",
    "originUrl": "https://ui.aceternity.com/components/spotlight-new",
    "status": "collected",
    "description": "源自 ui.aceternity.com 的现代高保真 动效基元，内置高精度视差、物理与光影计算。",
    "tags": [
      "Aceternity",
      "Spotlight",
      "Motion"
    ],
    "componentKey": "aceternity-spotlight-new-demo"
  },
  {
    "id": "aceternity-squiggly-text",
    "name": "Aceternity Squiggly Text",
    "nameCn": "Aceternity Squiggly Text 潮流视觉动效",
    "category": "component",
    "siteId": "aceternity",
    "siteName": "Aceternity UI",
    "siteUrl": "https://ui.aceternity.com",
    "originUrl": "https://ui.aceternity.com/components/squiggly-text",
    "status": "collected",
    "description": "源自 ui.aceternity.com 的现代高保真 动效基元，内置高精度视差、物理与光影计算。",
    "tags": [
      "Aceternity",
      "Squiggly",
      "Motion"
    ],
    "componentKey": "aceternity-squiggly-text-demo"
  },
  {
    "id": "aceternity-stateful-button",
    "name": "Aceternity Stateful Button",
    "nameCn": "Aceternity Stateful Button 潮流视觉动效",
    "category": "component",
    "siteId": "aceternity",
    "siteName": "Aceternity UI",
    "siteUrl": "https://ui.aceternity.com",
    "originUrl": "https://ui.aceternity.com/components/stateful-button",
    "status": "collected",
    "description": "源自 ui.aceternity.com 的现代高保真 动效基元，内置高精度视差、物理与光影计算。",
    "tags": [
      "Aceternity",
      "Stateful",
      "Motion"
    ],
    "componentKey": "aceternity-stateful-button-demo"
  },
  {
    "id": "aceternity-sticky-banner",
    "name": "Aceternity Sticky Banner",
    "nameCn": "Aceternity Sticky Banner 潮流视觉动效",
    "category": "component",
    "siteId": "aceternity",
    "siteName": "Aceternity UI",
    "siteUrl": "https://ui.aceternity.com",
    "originUrl": "https://ui.aceternity.com/components/sticky-banner",
    "status": "collected",
    "description": "源自 ui.aceternity.com 的现代高保真 动效基元，内置高精度视差、物理与光影计算。",
    "tags": [
      "Aceternity",
      "Sticky",
      "Motion"
    ],
    "componentKey": "aceternity-sticky-banner-demo"
  },
  {
    "id": "aceternity-sticky-scroll-reveal",
    "name": "Aceternity Sticky Scroll Reveal",
    "nameCn": "Aceternity Sticky Scroll Reveal 潮流视觉动效",
    "category": "component",
    "siteId": "aceternity",
    "siteName": "Aceternity UI",
    "siteUrl": "https://ui.aceternity.com",
    "originUrl": "https://ui.aceternity.com/components/sticky-scroll-reveal",
    "status": "collected",
    "description": "源自 ui.aceternity.com 的现代高保真 动效基元，内置高精度视差、物理与光影计算。",
    "tags": [
      "Aceternity",
      "Sticky",
      "Motion"
    ],
    "componentKey": "aceternity-sticky-scroll-reveal-demo"
  },
  {
    "id": "aceternity-svg-mask-effect",
    "name": "Aceternity Svg Mask Effect",
    "nameCn": "Aceternity Svg Mask Effect 潮流视觉动效",
    "category": "component",
    "siteId": "aceternity",
    "siteName": "Aceternity UI",
    "siteUrl": "https://ui.aceternity.com",
    "originUrl": "https://ui.aceternity.com/components/svg-mask-effect",
    "status": "collected",
    "description": "源自 ui.aceternity.com 的现代高保真 动效基元，内置高精度视差、物理与光影计算。",
    "tags": [
      "Aceternity",
      "Svg",
      "Motion"
    ],
    "componentKey": "aceternity-svg-mask-effect-demo"
  },
  {
    "id": "aceternity-tabs",
    "name": "Aceternity Tabs",
    "nameCn": "Aceternity Tabs 潮流视觉动效",
    "category": "component",
    "siteId": "aceternity",
    "siteName": "Aceternity UI",
    "siteUrl": "https://ui.aceternity.com",
    "originUrl": "https://ui.aceternity.com/components/tabs",
    "status": "collected",
    "description": "源自 ui.aceternity.com 的现代高保真 动效基元，内置高精度视差、物理与光影计算。",
    "tags": [
      "Aceternity",
      "Tabs",
      "Motion"
    ],
    "componentKey": "aceternity-tabs-demo"
  },
  {
    "id": "aceternity-terminal",
    "name": "Aceternity Terminal",
    "nameCn": "Aceternity Terminal 潮流视觉动效",
    "category": "component",
    "siteId": "aceternity",
    "siteName": "Aceternity UI",
    "siteUrl": "https://ui.aceternity.com",
    "originUrl": "https://ui.aceternity.com/components/terminal",
    "status": "collected",
    "description": "源自 ui.aceternity.com 的现代高保真 动效基元，内置高精度视差、物理与光影计算。",
    "tags": [
      "Aceternity",
      "Terminal",
      "Motion"
    ],
    "componentKey": "aceternity-terminal-demo"
  },
  {
    "id": "aceternity-text-flipping-board",
    "name": "Aceternity Text Flipping Board",
    "nameCn": "Aceternity Text Flipping Board 潮流视觉动效",
    "category": "component",
    "siteId": "aceternity",
    "siteName": "Aceternity UI",
    "siteUrl": "https://ui.aceternity.com",
    "originUrl": "https://ui.aceternity.com/components/text-flipping-board",
    "status": "collected",
    "description": "源自 ui.aceternity.com 的现代高保真 动效基元，内置高精度视差、物理与光影计算。",
    "tags": [
      "Aceternity",
      "Text",
      "Motion"
    ],
    "componentKey": "aceternity-text-flipping-board-demo"
  },
  {
    "id": "aceternity-text-generate-effect",
    "name": "Aceternity Text Generate Effect",
    "nameCn": "Aceternity Text Generate Effect 潮流视觉动效",
    "category": "component",
    "siteId": "aceternity",
    "siteName": "Aceternity UI",
    "siteUrl": "https://ui.aceternity.com",
    "originUrl": "https://ui.aceternity.com/components/text-generate-effect",
    "status": "collected",
    "description": "源自 ui.aceternity.com 的现代高保真 动效基元，内置高精度视差、物理与光影计算。",
    "tags": [
      "Aceternity",
      "Text",
      "Motion"
    ],
    "componentKey": "aceternity-text-generate-effect-demo"
  },
  {
    "id": "aceternity-text-hover-effect",
    "name": "Aceternity Text Hover Effect",
    "nameCn": "Aceternity Text Hover Effect 潮流视觉动效",
    "category": "component",
    "siteId": "aceternity",
    "siteName": "Aceternity UI",
    "siteUrl": "https://ui.aceternity.com",
    "originUrl": "https://ui.aceternity.com/components/text-hover-effect",
    "status": "collected",
    "description": "源自 ui.aceternity.com 的现代高保真 动效基元，内置高精度视差、物理与光影计算。",
    "tags": [
      "Aceternity",
      "Text",
      "Motion"
    ],
    "componentKey": "aceternity-text-hover-effect-demo"
  },
  {
    "id": "aceternity-text-reveal-card",
    "name": "Aceternity Text Reveal Card",
    "nameCn": "Aceternity Text Reveal Card 潮流视觉动效",
    "category": "component",
    "siteId": "aceternity",
    "siteName": "Aceternity UI",
    "siteUrl": "https://ui.aceternity.com",
    "originUrl": "https://ui.aceternity.com/components/text-reveal-card",
    "status": "collected",
    "description": "源自 ui.aceternity.com 的现代高保真 动效基元，内置高精度视差、物理与光影计算。",
    "tags": [
      "Aceternity",
      "Text",
      "Motion"
    ],
    "componentKey": "aceternity-text-reveal-card-demo"
  },
  {
    "id": "aceternity-timeline",
    "name": "Aceternity Timeline",
    "nameCn": "Aceternity Timeline 潮流视觉动效",
    "category": "block",
    "siteId": "aceternity",
    "siteName": "Aceternity UI",
    "siteUrl": "https://ui.aceternity.com",
    "originUrl": "https://ui.aceternity.com/components/timeline",
    "status": "collected",
    "description": "源自 ui.aceternity.com 的现代高保真 视觉区块，内置高精度视差、物理与光影计算。",
    "tags": [
      "Aceternity",
      "Timeline",
      "Block"
    ],
    "componentKey": "aceternity-timeline-demo"
  },
  {
    "id": "aceternity-tooltip-card",
    "name": "Aceternity Tooltip Card",
    "nameCn": "Aceternity Tooltip Card 潮流视觉动效",
    "category": "component",
    "siteId": "aceternity",
    "siteName": "Aceternity UI",
    "siteUrl": "https://ui.aceternity.com",
    "originUrl": "https://ui.aceternity.com/components/tooltip-card",
    "status": "collected",
    "description": "源自 ui.aceternity.com 的现代高保真 动效基元，内置高精度视差、物理与光影计算。",
    "tags": [
      "Aceternity",
      "Tooltip",
      "Motion"
    ],
    "componentKey": "aceternity-tooltip-card-demo"
  },
  {
    "id": "aceternity-vortex",
    "name": "Aceternity Vortex",
    "nameCn": "Aceternity Vortex 潮流视觉动效",
    "category": "block",
    "siteId": "aceternity",
    "siteName": "Aceternity UI",
    "siteUrl": "https://ui.aceternity.com",
    "originUrl": "https://ui.aceternity.com/components/vortex",
    "status": "collected",
    "description": "源自 ui.aceternity.com 的现代高保真 视觉区块，内置高精度视差、物理与光影计算。",
    "tags": [
      "Aceternity",
      "Vortex",
      "Block"
    ],
    "componentKey": "aceternity-vortex-demo"
  },
  {
    "id": "aceternity-wavy-background",
    "name": "Aceternity Wavy Background",
    "nameCn": "Aceternity Wavy Background 潮流视觉动效",
    "category": "block",
    "siteId": "aceternity",
    "siteName": "Aceternity UI",
    "siteUrl": "https://ui.aceternity.com",
    "originUrl": "https://ui.aceternity.com/components/wavy-background",
    "status": "collected",
    "description": "源自 ui.aceternity.com 的现代高保真 视觉区块，内置高精度视差、物理与光影计算。",
    "tags": [
      "Aceternity",
      "Wavy",
      "Block"
    ],
    "componentKey": "aceternity-wavy-background-demo"
  },
  {
    "id": "aceternity-webcam-pixel-grid",
    "name": "Aceternity Webcam Pixel Grid",
    "nameCn": "Aceternity Webcam Pixel Grid 潮流视觉动效",
    "category": "block",
    "siteId": "aceternity",
    "siteName": "Aceternity UI",
    "siteUrl": "https://ui.aceternity.com",
    "originUrl": "https://ui.aceternity.com/components/webcam-pixel-grid",
    "status": "collected",
    "description": "源自 ui.aceternity.com 的现代高保真 视觉区块，内置高精度视差、物理与光影计算。",
    "tags": [
      "Aceternity",
      "Webcam",
      "Block"
    ],
    "componentKey": "aceternity-webcam-pixel-grid-demo"
  },
  {
    "id": "aceternity-wobble-card",
    "name": "Aceternity Wobble Card",
    "nameCn": "Aceternity Wobble Card 潮流视觉动效",
    "category": "component",
    "siteId": "aceternity",
    "siteName": "Aceternity UI",
    "siteUrl": "https://ui.aceternity.com",
    "originUrl": "https://ui.aceternity.com/components/wobble-card",
    "status": "collected",
    "description": "源自 ui.aceternity.com 的现代高保真 动效基元，内置高精度视差、物理与光影计算。",
    "tags": [
      "Aceternity",
      "Wobble",
      "Motion"
    ],
    "componentKey": "aceternity-wobble-card-demo"
  },
  {
    "id": "aceternity-world-map",
    "name": "Aceternity World Map",
    "nameCn": "Aceternity World Map 潮流视觉动效",
    "category": "component",
    "siteId": "aceternity",
    "siteName": "Aceternity UI",
    "siteUrl": "https://ui.aceternity.com",
    "originUrl": "https://ui.aceternity.com/components/world-map",
    "status": "collected",
    "description": "源自 ui.aceternity.com 的现代高保真 动效基元，内置高精度视差、物理与光影计算。",
    "tags": [
      "Aceternity",
      "World",
      "Motion"
    ],
    "componentKey": "aceternity-world-map-demo"
  },
  {
    "id": "shadcn-accordion",
    "name": "ui.shadcn.com Accordion",
    "nameCn": "ui.shadcn.com Accordion 交互式组件",
    "category": "component",
    "siteId": "shadcn",
    "siteName": "ui.shadcn.com",
    "siteUrl": "https://ui.shadcn.com",
    "originUrl": "https://ui.shadcn.com/docs/components/accordion",
    "status": "collected",
    "description": "源自 ui.shadcn.com 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "uishadcncom",
      "Accordion",
      "Component"
    ],
    "componentKey": "shadcn-accordion-demo"
  },
  {
    "id": "shadcn-alert",
    "name": "ui.shadcn.com Alert",
    "nameCn": "ui.shadcn.com Alert 交互式组件",
    "category": "component",
    "siteId": "shadcn",
    "siteName": "ui.shadcn.com",
    "siteUrl": "https://ui.shadcn.com",
    "originUrl": "https://ui.shadcn.com/docs/components/alert",
    "status": "collected",
    "description": "源自 ui.shadcn.com 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "uishadcncom",
      "Alert",
      "Component"
    ],
    "componentKey": "shadcn-alert-demo"
  },
  {
    "id": "shadcn-attachment",
    "name": "ui.shadcn.com Attachment",
    "nameCn": "ui.shadcn.com Attachment 交互式组件",
    "category": "component",
    "siteId": "shadcn",
    "siteName": "ui.shadcn.com",
    "siteUrl": "https://ui.shadcn.com",
    "originUrl": "https://ui.shadcn.com/docs/components/attachment",
    "status": "collected",
    "description": "源自 ui.shadcn.com 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "uishadcncom",
      "Attachment",
      "Component"
    ],
    "componentKey": "shadcn-attachment-demo"
  },
  {
    "id": "shadcn-avatar",
    "name": "ui.shadcn.com Avatar",
    "nameCn": "ui.shadcn.com Avatar 交互式组件",
    "category": "component",
    "siteId": "shadcn",
    "siteName": "ui.shadcn.com",
    "siteUrl": "https://ui.shadcn.com",
    "originUrl": "https://ui.shadcn.com/docs/components/avatar",
    "status": "collected",
    "description": "源自 ui.shadcn.com 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "uishadcncom",
      "Avatar",
      "Component"
    ],
    "componentKey": "shadcn-avatar-demo"
  },
  {
    "id": "shadcn-badge",
    "name": "ui.shadcn.com Badge",
    "nameCn": "ui.shadcn.com Badge 交互式组件",
    "category": "component",
    "siteId": "shadcn",
    "siteName": "ui.shadcn.com",
    "siteUrl": "https://ui.shadcn.com",
    "originUrl": "https://ui.shadcn.com/docs/components/badge",
    "status": "collected",
    "description": "源自 ui.shadcn.com 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "uishadcncom",
      "Badge",
      "Component"
    ],
    "componentKey": "shadcn-badge-demo"
  },
  {
    "id": "shadcn-breadcrumb",
    "name": "ui.shadcn.com Breadcrumb",
    "nameCn": "ui.shadcn.com Breadcrumb 交互式组件",
    "category": "component",
    "siteId": "shadcn",
    "siteName": "ui.shadcn.com",
    "siteUrl": "https://ui.shadcn.com",
    "originUrl": "https://ui.shadcn.com/docs/components/breadcrumb",
    "status": "collected",
    "description": "源自 ui.shadcn.com 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "uishadcncom",
      "Breadcrumb",
      "Component"
    ],
    "componentKey": "shadcn-breadcrumb-demo"
  },
  {
    "id": "shadcn-bubble",
    "name": "ui.shadcn.com Bubble",
    "nameCn": "ui.shadcn.com Bubble 交互式组件",
    "category": "component",
    "siteId": "shadcn",
    "siteName": "ui.shadcn.com",
    "siteUrl": "https://ui.shadcn.com",
    "originUrl": "https://ui.shadcn.com/docs/components/bubble",
    "status": "collected",
    "description": "源自 ui.shadcn.com 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "uishadcncom",
      "Bubble",
      "Component"
    ],
    "componentKey": "shadcn-bubble-demo"
  },
  {
    "id": "shadcn-button-group",
    "name": "ui.shadcn.com Button Group",
    "nameCn": "ui.shadcn.com Button Group 交互式组件",
    "category": "component",
    "siteId": "shadcn",
    "siteName": "ui.shadcn.com",
    "siteUrl": "https://ui.shadcn.com",
    "originUrl": "https://ui.shadcn.com/docs/components/button-group",
    "status": "collected",
    "description": "源自 ui.shadcn.com 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "uishadcncom",
      "Button",
      "Component"
    ],
    "componentKey": "shadcn-button-group-demo"
  },
  {
    "id": "shadcn-card",
    "name": "ui.shadcn.com Card",
    "nameCn": "ui.shadcn.com Card 交互式组件",
    "category": "component",
    "siteId": "shadcn",
    "siteName": "ui.shadcn.com",
    "siteUrl": "https://ui.shadcn.com",
    "originUrl": "https://ui.shadcn.com/docs/components/card",
    "status": "collected",
    "description": "源自 ui.shadcn.com 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "uishadcncom",
      "Card",
      "Component"
    ],
    "componentKey": "shadcn-card-demo"
  },
  {
    "id": "shadcn-chart",
    "name": "ui.shadcn.com Chart",
    "nameCn": "ui.shadcn.com Chart 交互式组件",
    "category": "component",
    "siteId": "shadcn",
    "siteName": "ui.shadcn.com",
    "siteUrl": "https://ui.shadcn.com",
    "originUrl": "https://ui.shadcn.com/docs/components/chart",
    "status": "collected",
    "description": "源自 ui.shadcn.com 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "uishadcncom",
      "Chart",
      "Component"
    ],
    "componentKey": "shadcn-chart-demo"
  },
  {
    "id": "shadcn-checkbox",
    "name": "ui.shadcn.com Checkbox",
    "nameCn": "ui.shadcn.com Checkbox 交互式组件",
    "category": "component",
    "siteId": "shadcn",
    "siteName": "ui.shadcn.com",
    "siteUrl": "https://ui.shadcn.com",
    "originUrl": "https://ui.shadcn.com/docs/components/checkbox",
    "status": "collected",
    "description": "源自 ui.shadcn.com 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "uishadcncom",
      "Checkbox",
      "Component"
    ],
    "componentKey": "shadcn-checkbox-demo"
  },
  {
    "id": "shadcn-collapsible",
    "name": "ui.shadcn.com Collapsible",
    "nameCn": "ui.shadcn.com Collapsible 交互式组件",
    "category": "component",
    "siteId": "shadcn",
    "siteName": "ui.shadcn.com",
    "siteUrl": "https://ui.shadcn.com",
    "originUrl": "https://ui.shadcn.com/docs/components/collapsible",
    "status": "collected",
    "description": "源自 ui.shadcn.com 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "uishadcncom",
      "Collapsible",
      "Component"
    ],
    "componentKey": "shadcn-collapsible-demo"
  },
  {
    "id": "shadcn-context-menu",
    "name": "ui.shadcn.com Context Menu",
    "nameCn": "ui.shadcn.com Context Menu 交互式组件",
    "category": "component",
    "siteId": "shadcn",
    "siteName": "ui.shadcn.com",
    "siteUrl": "https://ui.shadcn.com",
    "originUrl": "https://ui.shadcn.com/docs/components/context-menu",
    "status": "collected",
    "description": "源自 ui.shadcn.com 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "uishadcncom",
      "Context",
      "Component"
    ],
    "componentKey": "shadcn-context-menu-demo"
  },
  {
    "id": "shadcn-date-picker",
    "name": "ui.shadcn.com Date Picker",
    "nameCn": "ui.shadcn.com Date Picker 交互式组件",
    "category": "component",
    "siteId": "shadcn",
    "siteName": "ui.shadcn.com",
    "siteUrl": "https://ui.shadcn.com",
    "originUrl": "https://ui.shadcn.com/docs/components/date-picker",
    "status": "collected",
    "description": "源自 ui.shadcn.com 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "uishadcncom",
      "Date",
      "Component"
    ],
    "componentKey": "shadcn-date-picker-demo"
  },
  {
    "id": "shadcn-direction",
    "name": "ui.shadcn.com Direction",
    "nameCn": "ui.shadcn.com Direction 交互式组件",
    "category": "component",
    "siteId": "shadcn",
    "siteName": "ui.shadcn.com",
    "siteUrl": "https://ui.shadcn.com",
    "originUrl": "https://ui.shadcn.com/docs/components/direction",
    "status": "collected",
    "description": "源自 ui.shadcn.com 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "uishadcncom",
      "Direction",
      "Component"
    ],
    "componentKey": "shadcn-direction-demo"
  },
  {
    "id": "shadcn-dropdown-menu",
    "name": "ui.shadcn.com Dropdown Menu",
    "nameCn": "ui.shadcn.com Dropdown Menu 交互式组件",
    "category": "component",
    "siteId": "shadcn",
    "siteName": "ui.shadcn.com",
    "siteUrl": "https://ui.shadcn.com",
    "originUrl": "https://ui.shadcn.com/docs/components/dropdown-menu",
    "status": "collected",
    "description": "源自 ui.shadcn.com 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "uishadcncom",
      "Dropdown",
      "Component"
    ],
    "componentKey": "shadcn-dropdown-menu-demo"
  },
  {
    "id": "shadcn-empty",
    "name": "ui.shadcn.com Empty",
    "nameCn": "ui.shadcn.com Empty 交互式组件",
    "category": "component",
    "siteId": "shadcn",
    "siteName": "ui.shadcn.com",
    "siteUrl": "https://ui.shadcn.com",
    "originUrl": "https://ui.shadcn.com/docs/components/empty",
    "status": "collected",
    "description": "源自 ui.shadcn.com 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "uishadcncom",
      "Empty",
      "Component"
    ],
    "componentKey": "shadcn-empty-demo"
  },
  {
    "id": "shadcn-field",
    "name": "ui.shadcn.com Field",
    "nameCn": "ui.shadcn.com Field 交互式组件",
    "category": "component",
    "siteId": "shadcn",
    "siteName": "ui.shadcn.com",
    "siteUrl": "https://ui.shadcn.com",
    "originUrl": "https://ui.shadcn.com/docs/components/field",
    "status": "collected",
    "description": "源自 ui.shadcn.com 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "uishadcncom",
      "Field",
      "Component"
    ],
    "componentKey": "shadcn-field-demo"
  },
  {
    "id": "shadcn-hover-card",
    "name": "ui.shadcn.com Hover Card",
    "nameCn": "ui.shadcn.com Hover Card 交互式组件",
    "category": "component",
    "siteId": "shadcn",
    "siteName": "ui.shadcn.com",
    "siteUrl": "https://ui.shadcn.com",
    "originUrl": "https://ui.shadcn.com/docs/components/hover-card",
    "status": "collected",
    "description": "源自 ui.shadcn.com 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "uishadcncom",
      "Hover",
      "Component"
    ],
    "componentKey": "shadcn-hover-card-demo"
  },
  {
    "id": "shadcn-input-group",
    "name": "ui.shadcn.com Input Group",
    "nameCn": "ui.shadcn.com Input Group 交互式组件",
    "category": "component",
    "siteId": "shadcn",
    "siteName": "ui.shadcn.com",
    "siteUrl": "https://ui.shadcn.com",
    "originUrl": "https://ui.shadcn.com/docs/components/input-group",
    "status": "collected",
    "description": "源自 ui.shadcn.com 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "uishadcncom",
      "Input",
      "Component"
    ],
    "componentKey": "shadcn-input-group-demo"
  },
  {
    "id": "shadcn-input-otp",
    "name": "ui.shadcn.com Input Otp",
    "nameCn": "ui.shadcn.com Input Otp 交互式组件",
    "category": "component",
    "siteId": "shadcn",
    "siteName": "ui.shadcn.com",
    "siteUrl": "https://ui.shadcn.com",
    "originUrl": "https://ui.shadcn.com/docs/components/input-otp",
    "status": "collected",
    "description": "源自 ui.shadcn.com 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "uishadcncom",
      "Input",
      "Component"
    ],
    "componentKey": "shadcn-input-otp-demo"
  },
  {
    "id": "shadcn-input",
    "name": "ui.shadcn.com Input",
    "nameCn": "ui.shadcn.com Input 交互式组件",
    "category": "component",
    "siteId": "shadcn",
    "siteName": "ui.shadcn.com",
    "siteUrl": "https://ui.shadcn.com",
    "originUrl": "https://ui.shadcn.com/docs/components/input",
    "status": "collected",
    "description": "源自 ui.shadcn.com 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "uishadcncom",
      "Input",
      "Component"
    ],
    "componentKey": "shadcn-input-demo"
  },
  {
    "id": "shadcn-item",
    "name": "ui.shadcn.com Item",
    "nameCn": "ui.shadcn.com Item 交互式组件",
    "category": "component",
    "siteId": "shadcn",
    "siteName": "ui.shadcn.com",
    "siteUrl": "https://ui.shadcn.com",
    "originUrl": "https://ui.shadcn.com/docs/components/item",
    "status": "collected",
    "description": "源自 ui.shadcn.com 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "uishadcncom",
      "Item",
      "Component"
    ],
    "componentKey": "shadcn-item-demo"
  },
  {
    "id": "shadcn-kbd",
    "name": "ui.shadcn.com Kbd",
    "nameCn": "ui.shadcn.com Kbd 交互式组件",
    "category": "component",
    "siteId": "shadcn",
    "siteName": "ui.shadcn.com",
    "siteUrl": "https://ui.shadcn.com",
    "originUrl": "https://ui.shadcn.com/docs/components/kbd",
    "status": "collected",
    "description": "源自 ui.shadcn.com 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "uishadcncom",
      "Kbd",
      "Component"
    ],
    "componentKey": "shadcn-kbd-demo"
  },
  {
    "id": "shadcn-label",
    "name": "ui.shadcn.com Label",
    "nameCn": "ui.shadcn.com Label 交互式组件",
    "category": "component",
    "siteId": "shadcn",
    "siteName": "ui.shadcn.com",
    "siteUrl": "https://ui.shadcn.com",
    "originUrl": "https://ui.shadcn.com/docs/components/label",
    "status": "collected",
    "description": "源自 ui.shadcn.com 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "uishadcncom",
      "Label",
      "Component"
    ],
    "componentKey": "shadcn-label-demo"
  },
  {
    "id": "shadcn-marker",
    "name": "ui.shadcn.com Marker",
    "nameCn": "ui.shadcn.com Marker 交互式组件",
    "category": "component",
    "siteId": "shadcn",
    "siteName": "ui.shadcn.com",
    "siteUrl": "https://ui.shadcn.com",
    "originUrl": "https://ui.shadcn.com/docs/components/marker",
    "status": "collected",
    "description": "源自 ui.shadcn.com 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "uishadcncom",
      "Marker",
      "Component"
    ],
    "componentKey": "shadcn-marker-demo"
  },
  {
    "id": "shadcn-menubar",
    "name": "ui.shadcn.com Menubar",
    "nameCn": "ui.shadcn.com Menubar 交互式组件",
    "category": "component",
    "siteId": "shadcn",
    "siteName": "ui.shadcn.com",
    "siteUrl": "https://ui.shadcn.com",
    "originUrl": "https://ui.shadcn.com/docs/components/menubar",
    "status": "collected",
    "description": "源自 ui.shadcn.com 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "uishadcncom",
      "Menubar",
      "Component"
    ],
    "componentKey": "shadcn-menubar-demo"
  },
  {
    "id": "shadcn-message-scroller",
    "name": "ui.shadcn.com Message Scroller",
    "nameCn": "ui.shadcn.com Message Scroller 交互式组件",
    "category": "component",
    "siteId": "shadcn",
    "siteName": "ui.shadcn.com",
    "siteUrl": "https://ui.shadcn.com",
    "originUrl": "https://ui.shadcn.com/docs/components/message-scroller",
    "status": "collected",
    "description": "源自 ui.shadcn.com 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "uishadcncom",
      "Message",
      "Component"
    ],
    "componentKey": "shadcn-message-scroller-demo"
  },
  {
    "id": "shadcn-message",
    "name": "ui.shadcn.com Message",
    "nameCn": "ui.shadcn.com Message 交互式组件",
    "category": "component",
    "siteId": "shadcn",
    "siteName": "ui.shadcn.com",
    "siteUrl": "https://ui.shadcn.com",
    "originUrl": "https://ui.shadcn.com/docs/components/message",
    "status": "collected",
    "description": "源自 ui.shadcn.com 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "uishadcncom",
      "Message",
      "Component"
    ],
    "componentKey": "shadcn-message-demo"
  },
  {
    "id": "shadcn-native-select",
    "name": "ui.shadcn.com Native Select",
    "nameCn": "ui.shadcn.com Native Select 交互式组件",
    "category": "component",
    "siteId": "shadcn",
    "siteName": "ui.shadcn.com",
    "siteUrl": "https://ui.shadcn.com",
    "originUrl": "https://ui.shadcn.com/docs/components/native-select",
    "status": "collected",
    "description": "源自 ui.shadcn.com 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "uishadcncom",
      "Native",
      "Component"
    ],
    "componentKey": "shadcn-native-select-demo"
  },
  {
    "id": "shadcn-navigation-menu",
    "name": "ui.shadcn.com Navigation Menu",
    "nameCn": "ui.shadcn.com Navigation Menu 交互式组件",
    "category": "component",
    "siteId": "shadcn",
    "siteName": "ui.shadcn.com",
    "siteUrl": "https://ui.shadcn.com",
    "originUrl": "https://ui.shadcn.com/docs/components/navigation-menu",
    "status": "collected",
    "description": "源自 ui.shadcn.com 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "uishadcncom",
      "Navigation",
      "Component"
    ],
    "componentKey": "shadcn-navigation-menu-demo"
  },
  {
    "id": "shadcn-pagination",
    "name": "ui.shadcn.com Pagination",
    "nameCn": "ui.shadcn.com Pagination 交互式组件",
    "category": "component",
    "siteId": "shadcn",
    "siteName": "ui.shadcn.com",
    "siteUrl": "https://ui.shadcn.com",
    "originUrl": "https://ui.shadcn.com/docs/components/pagination",
    "status": "collected",
    "description": "源自 ui.shadcn.com 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "uishadcncom",
      "Pagination",
      "Component"
    ],
    "componentKey": "shadcn-pagination-demo"
  },
  {
    "id": "shadcn-popover",
    "name": "ui.shadcn.com Popover",
    "nameCn": "ui.shadcn.com Popover 交互式组件",
    "category": "component",
    "siteId": "shadcn",
    "siteName": "ui.shadcn.com",
    "siteUrl": "https://ui.shadcn.com",
    "originUrl": "https://ui.shadcn.com/docs/components/popover",
    "status": "collected",
    "description": "源自 ui.shadcn.com 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "uishadcncom",
      "Popover",
      "Component"
    ],
    "componentKey": "shadcn-popover-demo"
  },
  {
    "id": "shadcn-progress",
    "name": "ui.shadcn.com Progress",
    "nameCn": "ui.shadcn.com Progress 交互式组件",
    "category": "component",
    "siteId": "shadcn",
    "siteName": "ui.shadcn.com",
    "siteUrl": "https://ui.shadcn.com",
    "originUrl": "https://ui.shadcn.com/docs/components/progress",
    "status": "collected",
    "description": "源自 ui.shadcn.com 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "uishadcncom",
      "Progress",
      "Component"
    ],
    "componentKey": "shadcn-progress-demo"
  },
  {
    "id": "shadcn-questionnaire",
    "name": "ui.shadcn.com Questionnaire",
    "nameCn": "ui.shadcn.com Questionnaire 交互式组件",
    "category": "component",
    "siteId": "shadcn",
    "siteName": "ui.shadcn.com",
    "siteUrl": "https://ui.shadcn.com",
    "originUrl": "https://ui.shadcn.com/docs/components/questionnaire",
    "status": "collected",
    "description": "源自 ui.shadcn.com 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "uishadcncom",
      "Questionnaire",
      "Component"
    ],
    "componentKey": "shadcn-questionnaire-demo"
  },
  {
    "id": "shadcn-radio-group",
    "name": "ui.shadcn.com Radio Group",
    "nameCn": "ui.shadcn.com Radio Group 交互式组件",
    "category": "component",
    "siteId": "shadcn",
    "siteName": "ui.shadcn.com",
    "siteUrl": "https://ui.shadcn.com",
    "originUrl": "https://ui.shadcn.com/docs/components/radio-group",
    "status": "collected",
    "description": "源自 ui.shadcn.com 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "uishadcncom",
      "Radio",
      "Component"
    ],
    "componentKey": "shadcn-radio-group-demo"
  },
  {
    "id": "shadcn-resizable",
    "name": "ui.shadcn.com Resizable",
    "nameCn": "ui.shadcn.com Resizable 交互式组件",
    "category": "component",
    "siteId": "shadcn",
    "siteName": "ui.shadcn.com",
    "siteUrl": "https://ui.shadcn.com",
    "originUrl": "https://ui.shadcn.com/docs/components/resizable",
    "status": "collected",
    "description": "源自 ui.shadcn.com 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "uishadcncom",
      "Resizable",
      "Component"
    ],
    "componentKey": "shadcn-resizable-demo"
  },
  {
    "id": "shadcn-scroll-area",
    "name": "ui.shadcn.com Scroll Area",
    "nameCn": "ui.shadcn.com Scroll Area 交互式组件",
    "category": "component",
    "siteId": "shadcn",
    "siteName": "ui.shadcn.com",
    "siteUrl": "https://ui.shadcn.com",
    "originUrl": "https://ui.shadcn.com/docs/components/scroll-area",
    "status": "collected",
    "description": "源自 ui.shadcn.com 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "uishadcncom",
      "Scroll",
      "Component"
    ],
    "componentKey": "shadcn-scroll-area-demo"
  },
  {
    "id": "shadcn-select",
    "name": "ui.shadcn.com Select",
    "nameCn": "ui.shadcn.com Select 交互式组件",
    "category": "component",
    "siteId": "shadcn",
    "siteName": "ui.shadcn.com",
    "siteUrl": "https://ui.shadcn.com",
    "originUrl": "https://ui.shadcn.com/docs/components/select",
    "status": "collected",
    "description": "源自 ui.shadcn.com 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "uishadcncom",
      "Select",
      "Component"
    ],
    "componentKey": "shadcn-select-demo"
  },
  {
    "id": "shadcn-separator",
    "name": "ui.shadcn.com Separator",
    "nameCn": "ui.shadcn.com Separator 交互式组件",
    "category": "component",
    "siteId": "shadcn",
    "siteName": "ui.shadcn.com",
    "siteUrl": "https://ui.shadcn.com",
    "originUrl": "https://ui.shadcn.com/docs/components/separator",
    "status": "collected",
    "description": "源自 ui.shadcn.com 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "uishadcncom",
      "Separator",
      "Component"
    ],
    "componentKey": "shadcn-separator-demo"
  },
  {
    "id": "shadcn-sidebar",
    "name": "ui.shadcn.com Sidebar",
    "nameCn": "ui.shadcn.com Sidebar 交互式组件",
    "category": "component",
    "siteId": "shadcn",
    "siteName": "ui.shadcn.com",
    "siteUrl": "https://ui.shadcn.com",
    "originUrl": "https://ui.shadcn.com/docs/components/sidebar",
    "status": "collected",
    "description": "源自 ui.shadcn.com 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "uishadcncom",
      "Sidebar",
      "Component"
    ],
    "componentKey": "shadcn-sidebar-demo"
  },
  {
    "id": "shadcn-skeleton",
    "name": "ui.shadcn.com Skeleton",
    "nameCn": "ui.shadcn.com Skeleton 交互式组件",
    "category": "component",
    "siteId": "shadcn",
    "siteName": "ui.shadcn.com",
    "siteUrl": "https://ui.shadcn.com",
    "originUrl": "https://ui.shadcn.com/docs/components/skeleton",
    "status": "collected",
    "description": "源自 ui.shadcn.com 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "uishadcncom",
      "Skeleton",
      "Component"
    ],
    "componentKey": "shadcn-skeleton-demo"
  },
  {
    "id": "shadcn-slider",
    "name": "ui.shadcn.com Slider",
    "nameCn": "ui.shadcn.com Slider 交互式组件",
    "category": "component",
    "siteId": "shadcn",
    "siteName": "ui.shadcn.com",
    "siteUrl": "https://ui.shadcn.com",
    "originUrl": "https://ui.shadcn.com/docs/components/slider",
    "status": "collected",
    "description": "源自 ui.shadcn.com 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "uishadcncom",
      "Slider",
      "Component"
    ],
    "componentKey": "shadcn-slider-demo"
  },
  {
    "id": "shadcn-sonner",
    "name": "ui.shadcn.com Sonner",
    "nameCn": "ui.shadcn.com Sonner 交互式组件",
    "category": "component",
    "siteId": "shadcn",
    "siteName": "ui.shadcn.com",
    "siteUrl": "https://ui.shadcn.com",
    "originUrl": "https://ui.shadcn.com/docs/components/sonner",
    "status": "collected",
    "description": "源自 ui.shadcn.com 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "uishadcncom",
      "Sonner",
      "Component"
    ],
    "componentKey": "shadcn-sonner-demo"
  },
  {
    "id": "shadcn-spinner",
    "name": "ui.shadcn.com Spinner",
    "nameCn": "ui.shadcn.com Spinner 交互式组件",
    "category": "component",
    "siteId": "shadcn",
    "siteName": "ui.shadcn.com",
    "siteUrl": "https://ui.shadcn.com",
    "originUrl": "https://ui.shadcn.com/docs/components/spinner",
    "status": "collected",
    "description": "源自 ui.shadcn.com 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "uishadcncom",
      "Spinner",
      "Component"
    ],
    "componentKey": "shadcn-spinner-demo"
  },
  {
    "id": "shadcn-switch",
    "name": "ui.shadcn.com Switch",
    "nameCn": "ui.shadcn.com Switch 交互式组件",
    "category": "component",
    "siteId": "shadcn",
    "siteName": "ui.shadcn.com",
    "siteUrl": "https://ui.shadcn.com",
    "originUrl": "https://ui.shadcn.com/docs/components/switch",
    "status": "collected",
    "description": "源自 ui.shadcn.com 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "uishadcncom",
      "Switch",
      "Component"
    ],
    "componentKey": "shadcn-switch-demo"
  },
  {
    "id": "shadcn-table",
    "name": "ui.shadcn.com Table",
    "nameCn": "ui.shadcn.com Table 交互式组件",
    "category": "component",
    "siteId": "shadcn",
    "siteName": "ui.shadcn.com",
    "siteUrl": "https://ui.shadcn.com",
    "originUrl": "https://ui.shadcn.com/docs/components/table",
    "status": "collected",
    "description": "源自 ui.shadcn.com 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "uishadcncom",
      "Table",
      "Component"
    ],
    "componentKey": "shadcn-table-demo"
  },
  {
    "id": "shadcn-textarea",
    "name": "ui.shadcn.com Textarea",
    "nameCn": "ui.shadcn.com Textarea 交互式组件",
    "category": "component",
    "siteId": "shadcn",
    "siteName": "ui.shadcn.com",
    "siteUrl": "https://ui.shadcn.com",
    "originUrl": "https://ui.shadcn.com/docs/components/textarea",
    "status": "collected",
    "description": "源自 ui.shadcn.com 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "uishadcncom",
      "Textarea",
      "Component"
    ],
    "componentKey": "shadcn-textarea-demo"
  },
  {
    "id": "shadcn-toast",
    "name": "ui.shadcn.com Toast",
    "nameCn": "ui.shadcn.com Toast 交互式组件",
    "category": "component",
    "siteId": "shadcn",
    "siteName": "ui.shadcn.com",
    "siteUrl": "https://ui.shadcn.com",
    "originUrl": "https://ui.shadcn.com/docs/components/toast",
    "status": "collected",
    "description": "源自 ui.shadcn.com 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "uishadcncom",
      "Toast",
      "Component"
    ],
    "componentKey": "shadcn-toast-demo"
  },
  {
    "id": "shadcn-toggle",
    "name": "ui.shadcn.com Toggle",
    "nameCn": "ui.shadcn.com Toggle 交互式组件",
    "category": "component",
    "siteId": "shadcn",
    "siteName": "ui.shadcn.com",
    "siteUrl": "https://ui.shadcn.com",
    "originUrl": "https://ui.shadcn.com/docs/components/toggle",
    "status": "collected",
    "description": "源自 ui.shadcn.com 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "uishadcncom",
      "Toggle",
      "Component"
    ],
    "componentKey": "shadcn-toggle-demo"
  },
  {
    "id": "shadcn-tooltip",
    "name": "ui.shadcn.com Tooltip",
    "nameCn": "ui.shadcn.com Tooltip 交互式组件",
    "category": "component",
    "siteId": "shadcn",
    "siteName": "ui.shadcn.com",
    "siteUrl": "https://ui.shadcn.com",
    "originUrl": "https://ui.shadcn.com/docs/components/tooltip",
    "status": "collected",
    "description": "源自 ui.shadcn.com 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "uishadcncom",
      "Tooltip",
      "Component"
    ],
    "componentKey": "shadcn-tooltip-demo"
  },
  {
    "id": "magicui-android",
    "name": "Android",
    "nameCn": "安卓手机外壳",
    "category": "component",
    "siteId": "magicui",
    "siteName": "magicui.design",
    "siteUrl": "https://magicui.design",
    "originUrl": "https://magicui.design/docs/components/android",
    "status": "collected",
    "description": "用纯 CSS 绘制的安卓设备外壳，圆角机身、侧边按键与挖孔屏，可将任意界面内容嵌入屏幕区域。",
    "tags": [
      "Device",
      "Android",
      "Mockup"
    ],
    "componentKey": "magicui-android-demo"
  },
  {
    "id": "magicui-animated-circular-progress-bar",
    "name": "Animated Circular Progress Bar",
    "nameCn": "环形进度条数字动画",
    "category": "component",
    "siteId": "magicui",
    "siteName": "magicui.design",
    "siteUrl": "https://magicui.design",
    "originUrl": "https://magicui.design/docs/components/animated-circular-progress-bar",
    "status": "collected",
    "description": "SVG 环形进度条，进度弧与中心数字同步弹性增长，适合展示评分、使用率与任务完成度。",
    "tags": [
      "Progress",
      "SVG",
      "Counter"
    ],
    "componentKey": "magicui-animated-circular-progress-bar-demo"
  },
  {
    "id": "magicui-animated-gradient-text",
    "name": "Animated Gradient Text",
    "nameCn": "流动渐变文字",
    "category": "component",
    "siteId": "magicui",
    "siteName": "magicui.design",
    "siteUrl": "https://magicui.design",
    "originUrl": "https://magicui.design/docs/components/animated-gradient-text",
    "status": "collected",
    "description": "文字填充多色渐变并让色带持续流动，用于标题与徽标的高亮强调。",
    "tags": [
      "Text",
      "Gradient",
      "Loop"
    ],
    "componentKey": "magicui-animated-gradient-text-demo"
  },
  {
    "id": "magicui-animated-grid-pattern",
    "name": "Animated Grid Pattern",
    "nameCn": "动态网格底纹",
    "category": "component",
    "siteId": "magicui",
    "siteName": "magicui.design",
    "siteUrl": "https://magicui.design",
    "originUrl": "https://magicui.design/docs/components/animated-grid-pattern",
    "status": "collected",
    "description": "SVG 方格网格中随机方格淡入淡出，作为 Hero 与卡片的轻量科技感底纹。",
    "tags": [
      "Background",
      "Grid",
      "SVG"
    ],
    "componentKey": "magicui-animated-grid-pattern-demo"
  },
  {
    "id": "magicui-animated-list",
    "name": "Animated List",
    "nameCn": "逐条滑入通知列表",
    "category": "component",
    "siteId": "magicui",
    "siteName": "magicui.design",
    "siteUrl": "https://magicui.design",
    "originUrl": "https://magicui.design/docs/components/animated-list",
    "status": "collected",
    "description": "列表项依次从下方滑入并渐显，适合消息流、通知中心与实时事件面板。",
    "tags": [
      "List",
      "Notification",
      "Stagger"
    ],
    "componentKey": "magicui-animated-list-demo"
  },
  {
    "id": "magicui-animated-shiny-text",
    "name": "Animated Shiny Text",
    "nameCn": "金属高光扫过文字",
    "category": "component",
    "siteId": "magicui",
    "siteName": "magicui.design",
    "siteUrl": "https://magicui.design",
    "originUrl": "https://magicui.design/docs/components/animated-shiny-text",
    "status": "collected",
    "description": "文字表面有一道周期性扫过的金属高光，常用于 New、Beta 之类的小标签。",
    "tags": [
      "Text",
      "Shine",
      "Badge"
    ],
    "componentKey": "magicui-animated-shiny-text-demo"
  },
  {
    "id": "magicui-animated-theme-toggler",
    "name": "Animated Theme Toggler",
    "nameCn": "形变动效主题切换器",
    "category": "component",
    "siteId": "magicui",
    "siteName": "magicui.design",
    "siteUrl": "https://magicui.design",
    "originUrl": "https://magicui.design/docs/components/animated-theme-toggler",
    "status": "collected",
    "description": "太阳与月亮图标在切换时做圆形扩散形变，替代生硬的明暗主题跳变。",
    "tags": [
      "Theme",
      "Toggle",
      "Transition"
    ],
    "componentKey": "magicui-animated-theme-toggler-demo"
  },
  {
    "id": "magicui-aurora-text",
    "name": "Aurora Text",
    "nameCn": "极光渐层文字",
    "category": "component",
    "siteId": "magicui",
    "siteName": "magicui.design",
    "siteUrl": "https://magicui.design",
    "originUrl": "https://magicui.design/docs/components/aurora-text",
    "status": "collected",
    "description": "文字上叠加多层缓慢流动的极光色带，用来营造氛围感标题。",
    "tags": [
      "Text",
      "Aurora",
      "Gradient"
    ],
    "componentKey": "magicui-aurora-text-demo"
  },
  {
    "id": "magicui-avatar-circles",
    "name": "Avatar Circles",
    "nameCn": "重叠头像圆环",
    "category": "component",
    "siteId": "magicui",
    "siteName": "magicui.design",
    "siteUrl": "https://magicui.design",
    "originUrl": "https://magicui.design/docs/components/avatar-circles",
    "status": "collected",
    "description": "多个头像重叠排布并带 +N 计数徽标，悬停时散开展示，常用于社会认同区块。",
    "tags": [
      "Avatar",
      "Social",
      "Stack"
    ],
    "componentKey": "magicui-avatar-circles-demo"
  },
  {
    "id": "magicui-backlight",
    "name": "Backlight",
    "nameCn": "鼠标跟随背光",
    "category": "component",
    "siteId": "magicui",
    "siteName": "magicui.design",
    "siteUrl": "https://magicui.design",
    "originUrl": "https://magicui.design/docs/components/backlight",
    "status": "collected",
    "description": "卡片背后有一团跟随鼠标移动的柔和背光，用来突出产品主视觉。",
    "tags": [
      "Glow",
      "Pointer",
      "Hero"
    ],
    "componentKey": "magicui-backlight-demo"
  },
  {
    "id": "magicui-blur-fade",
    "name": "Blur Fade",
    "nameCn": "模糊渐显入场",
    "category": "component",
    "siteId": "magicui",
    "siteName": "magicui.design",
    "siteUrl": "https://magicui.design",
    "originUrl": "https://magicui.design/docs/components/blur-fade",
    "status": "collected",
    "description": "元素从模糊、位移与低透明度过渡到清晰，是滚动入场的通用包裹组件。",
    "tags": [
      "Entrance",
      "Blur",
      "Scroll"
    ],
    "componentKey": "magicui-blur-fade-demo"
  },
  {
    "id": "magicui-code-comparison",
    "name": "Code Comparison",
    "nameCn": "代码对比滑块",
    "category": "component",
    "siteId": "magicui",
    "siteName": "magicui.design",
    "siteUrl": "https://magicui.design",
    "originUrl": "https://magicui.design/docs/components/code-comparison",
    "status": "collected",
    "description": "左右两段代码通过可拖动的分隔线对比，适合展示重构前后与版本差异。",
    "tags": [
      "Code",
      "Diff",
      "Slider"
    ],
    "componentKey": "magicui-code-comparison-demo"
  },
  {
    "id": "magicui-comic-text",
    "name": "Comic Text",
    "nameCn": "漫画描边文字",
    "category": "component",
    "siteId": "magicui",
    "siteName": "magicui.design",
    "siteUrl": "https://magicui.design",
    "originUrl": "https://magicui.design/docs/components/comic-text",
    "status": "collected",
    "description": "粗描边加硬阴影的漫画风文字，配合半调网点底纹，用于趣味型标题。",
    "tags": [
      "Text",
      "Comic",
      "Outline"
    ],
    "componentKey": "magicui-comic-text-demo"
  },
  {
    "id": "magicui-cool-mode",
    "name": "Cool Mode",
    "nameCn": "点击粒子迸发",
    "category": "component",
    "siteId": "magicui",
    "siteName": "magicui.design",
    "siteUrl": "https://magicui.design",
    "originUrl": "https://magicui.design/docs/components/cool-mode",
    "status": "collected",
    "description": "点击任意位置都会在指针处迸发一串粒子或表情，为按钮与互动区增加即时反馈。",
    "tags": [
      "Particles",
      "Click",
      "Feedback"
    ],
    "componentKey": "magicui-cool-mode-demo"
  },
  {
    "id": "magicui-dia-text-reveal",
    "name": "Dia Text Reveal",
    "nameCn": "对角光带揭示文字",
    "category": "component",
    "siteId": "magicui",
    "siteName": "magicui.design",
    "siteUrl": "https://magicui.design",
    "originUrl": "https://magicui.design/docs/components/dia-text-reveal",
    "status": "collected",
    "description": "一道对角线光带扫过文字完成揭示，常用于首屏标题的入场动画。",
    "tags": [
      "Text",
      "Reveal",
      "Mask"
    ],
    "componentKey": "magicui-dia-text-reveal-demo"
  },
  {
    "id": "magicui-dot-pattern",
    "name": "Dot Pattern",
    "nameCn": "点阵底纹",
    "category": "component",
    "siteId": "magicui",
    "siteName": "magicui.design",
    "siteUrl": "https://magicui.design",
    "originUrl": "https://magicui.design/docs/components/dot-pattern",
    "status": "collected",
    "description": "用径向渐变生成的点阵背景，可叠加跟随鼠标的光斑遮罩。",
    "tags": [
      "Background",
      "Pattern",
      "Dots"
    ],
    "componentKey": "magicui-dot-pattern-demo"
  },
  {
    "id": "magicui-dotted-map",
    "name": "Dotted Map",
    "nameCn": "点阵世界地图",
    "category": "component",
    "siteId": "magicui",
    "siteName": "magicui.design",
    "siteUrl": "https://magicui.design",
    "originUrl": "https://magicui.design/docs/components/dotted-map",
    "status": "collected",
    "description": "用密集圆点勾勒世界地图轮廓，并在城市之间绘制动态连线与脉冲标记。",
    "tags": [
      "Map",
      "SVG",
      "Global"
    ],
    "componentKey": "magicui-dotted-map-demo"
  },
  {
    "id": "magicui-file-tree",
    "name": "File Tree",
    "nameCn": "可折叠文件树",
    "category": "component",
    "siteId": "magicui",
    "siteName": "magicui.design",
    "siteUrl": "https://magicui.design",
    "originUrl": "https://magicui.design/docs/components/file-tree",
    "status": "collected",
    "description": "带图标的文件夹与文件树，支持展开收起、选中高亮与节点增删。",
    "tags": [
      "Tree",
      "Files",
      "Collapsible"
    ],
    "componentKey": "magicui-file-tree-demo"
  },
  {
    "id": "magicui-flickering-grid",
    "name": "Flickering Grid",
    "nameCn": "闪烁方格网格",
    "category": "component",
    "siteId": "magicui",
    "siteName": "magicui.design",
    "siteUrl": "https://magicui.design",
    "originUrl": "https://magicui.design/docs/components/flickering-grid",
    "status": "collected",
    "description": "方格网格按随机节奏闪烁明暗，营造数据流动与算力涌动的底纹。",
    "tags": [
      "Background",
      "Grid",
      "Flicker"
    ],
    "componentKey": "magicui-flickering-grid-demo"
  },
  {
    "id": "magicui-floating-3d-particles",
    "name": "Floating 3D Particles",
    "nameCn": "3D 漂浮粒子",
    "category": "component",
    "siteId": "magicui",
    "siteName": "magicui.design",
    "siteUrl": "https://magicui.design",
    "originUrl": "https://magicui.design/docs/components/floating-3d-particles",
    "status": "collected",
    "description": "透视空间中多层漂浮的粒子，随鼠标产生视差位移，用于科技感首屏。",
    "tags": [
      "3D",
      "Particles",
      "Parallax"
    ],
    "componentKey": "magicui-floating-3d-particles-demo"
  },
  {
    "id": "magicui-glare-hover",
    "name": "Glare Hover",
    "nameCn": "悬停眩光",
    "category": "component",
    "siteId": "magicui",
    "siteName": "magicui.design",
    "siteUrl": "https://magicui.design",
    "originUrl": "https://magicui.design/docs/components/glare-hover",
    "status": "collected",
    "description": "卡片在悬停时扫过一道斜向眩光，模拟玻璃与金属表面的反光。",
    "tags": [
      "Hover",
      "Glare",
      "Card"
    ],
    "componentKey": "magicui-glare-hover-demo"
  },
  {
    "id": "magicui-globe",
    "name": "Globe",
    "nameCn": "点阵旋转地球",
    "category": "component",
    "siteId": "magicui",
    "siteName": "magicui.design",
    "siteUrl": "https://magicui.design",
    "originUrl": "https://magicui.design/docs/components/globe",
    "status": "collected",
    "description": "用点阵球面绘制的旋转地球，可标注城市节点，常用于全球化业务展示。",
    "tags": [
      "Globe",
      "Dots",
      "Rotate"
    ],
    "componentKey": "magicui-globe-demo"
  },
  {
    "id": "magicui-glyph-matrix",
    "name": "Glyph Matrix",
    "nameCn": "字符矩阵解码",
    "category": "component",
    "siteId": "magicui",
    "siteName": "magicui.design",
    "siteUrl": "https://magicui.design",
    "originUrl": "https://magicui.design/docs/components/glyph-matrix",
    "status": "collected",
    "description": "等宽字符不断跳变后逐个落定为目标文本，即经典的解码乱码效果。",
    "tags": [
      "Text",
      "Scramble",
      "Matrix"
    ],
    "componentKey": "magicui-glyph-matrix-demo"
  },
  {
    "id": "magicui-grid-pattern",
    "name": "Grid Pattern",
    "nameCn": "正交网格底纹",
    "category": "component",
    "siteId": "magicui",
    "siteName": "magicui.design",
    "siteUrl": "https://magicui.design",
    "originUrl": "https://magicui.design/docs/components/grid-pattern",
    "status": "collected",
    "description": "SVG 等距网格线背景，尺寸与线宽可调，是通用的结构感底纹。",
    "tags": [
      "Background",
      "Grid",
      "SVG"
    ],
    "componentKey": "magicui-grid-pattern-demo"
  },
  {
    "id": "magicui-hero-video-dialog",
    "name": "Hero Video Dialog",
    "nameCn": "视频弹窗播放器",
    "category": "component",
    "siteId": "magicui",
    "siteName": "magicui.design",
    "siteUrl": "https://magicui.design",
    "originUrl": "https://magicui.design/docs/components/hero-video-dialog",
    "status": "collected",
    "description": "封面加播放按钮，点击后以缩放动画展开视频弹窗，用于产品演示视频。",
    "tags": [
      "Video",
      "Dialog",
      "Hero"
    ],
    "componentKey": "magicui-hero-video-dialog-demo"
  },
  {
    "id": "magicui-hexagon-pattern",
    "name": "Hexagon Pattern",
    "nameCn": "蜂窝六边形底纹",
    "category": "component",
    "siteId": "magicui",
    "siteName": "magicui.design",
    "siteUrl": "https://magicui.design",
    "originUrl": "https://magicui.design/docs/components/hexagon-pattern",
    "status": "collected",
    "description": "SVG 六边形蜂窝图案，描边带流动的渐变光，适合科技与生物主题背景。",
    "tags": [
      "Background",
      "Hexagon",
      "SVG"
    ],
    "componentKey": "magicui-hexagon-pattern-demo"
  },
  {
    "id": "magicui-highlighter",
    "name": "Highlighter",
    "nameCn": "马克笔高亮",
    "category": "component",
    "siteId": "magicui",
    "siteName": "magicui.design",
    "siteUrl": "https://magicui.design",
    "originUrl": "https://magicui.design/docs/components/highlighter",
    "status": "collected",
    "description": "文字上扫过一条马克笔高亮色带，用于强调关键句与结论。",
    "tags": [
      "Text",
      "Highlight",
      "Marker"
    ],
    "componentKey": "magicui-highlighter-demo"
  },
  {
    "id": "magicui-hyper-text",
    "name": "Hyper Text",
    "nameCn": "乱码收敛文字",
    "category": "component",
    "siteId": "magicui",
    "siteName": "magicui.design",
    "siteUrl": "https://magicui.design",
    "originUrl": "https://magicui.design/docs/components/hyper-text",
    "status": "collected",
    "description": "文字在悬停或进入视口时逐字乱码跳动后收敛为原文，用来强化标题的科技感。",
    "tags": [
      "Text",
      "Scramble",
      "Hover"
    ],
    "componentKey": "magicui-hyper-text-demo"
  },
  {
    "id": "magicui-icon-cloud",
    "name": "Icon Cloud",
    "nameCn": "3D 图标云球",
    "category": "component",
    "siteId": "magicui",
    "siteName": "magicui.design",
    "siteUrl": "https://magicui.design",
    "originUrl": "https://magicui.design/docs/components/icon-cloud",
    "status": "collected",
    "description": "技术图标分布在 3D 球面上缓慢旋转，随鼠标视差转动，用于技术栈展示。",
    "tags": [
      "3D",
      "Icons",
      "Sphere"
    ],
    "componentKey": "magicui-icon-cloud-demo"
  },
  {
    "id": "magicui-interactive-grid-pattern",
    "name": "Interactive Grid Pattern",
    "nameCn": "可交互方格阵列",
    "category": "component",
    "siteId": "magicui",
    "siteName": "magicui.design",
    "siteUrl": "https://magicui.design",
    "originUrl": "https://magicui.design/docs/components/interactive-grid-pattern",
    "status": "collected",
    "description": "鼠标经过的方格被点亮并带动邻格渐变，适合做互动型 Hero 背景。",
    "tags": [
      "Interactive",
      "Grid",
      "Pointer"
    ],
    "componentKey": "magicui-interactive-grid-pattern-demo"
  },
  {
    "id": "magicui-interactive-hover-button",
    "name": "Interactive Hover Button",
    "nameCn": "圆形扩散悬停按钮",
    "category": "component",
    "siteId": "magicui",
    "siteName": "magicui.design",
    "siteUrl": "https://magicui.design",
    "originUrl": "https://magicui.design/docs/components/interactive-hover-button",
    "status": "collected",
    "description": "悬停时圆形色块从指针处扩散铺满按钮，文字变色并滑出箭头。",
    "tags": [
      "Button",
      "Hover",
      "Ripple"
    ],
    "componentKey": "magicui-interactive-hover-button-demo"
  },
  {
    "id": "magicui-iphone",
    "name": "iPhone",
    "nameCn": "iPhone 外壳",
    "category": "component",
    "siteId": "magicui",
    "siteName": "magicui.design",
    "siteUrl": "https://magicui.design",
    "originUrl": "https://magicui.design/docs/components/iphone",
    "status": "collected",
    "description": "用纯 CSS 绘制的 iPhone 机身，含灵动岛与侧边按键，可作为移动端界面展示框。",
    "tags": [
      "Device",
      "iPhone",
      "Mockup"
    ],
    "componentKey": "magicui-iphone-demo"
  },
  {
    "id": "magicui-kinetic-text",
    "name": "Kinetic Text",
    "nameCn": "动态跟随字体",
    "category": "component",
    "siteId": "magicui",
    "siteName": "magicui.design",
    "siteUrl": "https://magicui.design",
    "originUrl": "https://magicui.design/docs/components/kinetic-text",
    "status": "collected",
    "description": "每个字母根据鼠标横向位置产生位移与倾斜，制造动态字体排版效果。",
    "tags": [
      "Text",
      "Kinetic",
      "Pointer"
    ],
    "componentKey": "magicui-kinetic-text-demo"
  },
  {
    "id": "magicui-lens",
    "name": "Lens",
    "nameCn": "放大镜镜片",
    "category": "component",
    "siteId": "magicui",
    "siteName": "magicui.design",
    "siteUrl": "https://magicui.design",
    "originUrl": "https://magicui.design/docs/components/lens",
    "status": "collected",
    "description": "圆形镜片跟随鼠标并放大其下的内容，适合细节图与地图的局部查看。",
    "tags": [
      "Lens",
      "Zoom",
      "Pointer"
    ],
    "componentKey": "magicui-lens-demo"
  },
  {
    "id": "magicui-light-rays",
    "name": "Light Rays",
    "nameCn": "光线射线背景",
    "category": "component",
    "siteId": "magicui",
    "siteName": "magicui.design",
    "siteUrl": "https://magicui.design",
    "originUrl": "https://magicui.design/docs/components/light-rays",
    "status": "collected",
    "description": "从中心射出的多道光束缓慢摆动，为标题区提供舞台灯光感。",
    "tags": [
      "Background",
      "Rays",
      "Light"
    ],
    "componentKey": "magicui-light-rays-demo"
  },
  {
    "id": "magicui-line-shadow-text",
    "name": "Line Shadow Text",
    "nameCn": "斜向线条阴影文字",
    "category": "component",
    "siteId": "magicui",
    "siteName": "magicui.design",
    "siteUrl": "https://magicui.design",
    "originUrl": "https://magicui.design/docs/components/line-shadow-text",
    "status": "collected",
    "description": "文字带一条长长的斜向线条阴影，悬停时阴影扫过，用于极简标题。",
    "tags": [
      "Text",
      "Shadow",
      "Line"
    ],
    "componentKey": "magicui-line-shadow-text-demo"
  },
  {
    "id": "magicui-magic-card",
    "name": "Magic Card",
    "nameCn": "鼠标跟随高光卡片",
    "category": "component",
    "siteId": "magicui",
    "siteName": "magicui.design",
    "siteUrl": "https://magicui.design",
    "originUrl": "https://magicui.design/docs/components/magic-card",
    "status": "collected",
    "description": "卡片内的径向高光与边框描边跟随鼠标移动，是最常用的交互卡片样式。",
    "tags": [
      "Card",
      "Spotlight",
      "Pointer"
    ],
    "componentKey": "magicui-magic-card-demo"
  },
  {
    "id": "magicui-meteors",
    "name": "Meteors",
    "nameCn": "流星雨动效",
    "category": "component",
    "siteId": "magicui",
    "siteName": "magicui.design",
    "siteUrl": "https://magicui.design",
    "originUrl": "https://magicui.design/docs/components/meteors",
    "status": "collected",
    "description": "深色背景中多颗流星带拖尾斜向划过，用于暗色系 Hero 与营销区块。",
    "tags": [
      "Meteors",
      "Dark",
      "Hero"
    ],
    "componentKey": "magicui-meteors-demo"
  },
  {
    "id": "magicui-morphing-text",
    "name": "Morphing Text",
    "nameCn": "模糊形变文字",
    "category": "component",
    "siteId": "magicui",
    "siteName": "magicui.design",
    "siteUrl": "https://magicui.design",
    "originUrl": "https://magicui.design/docs/components/morphing-text",
    "status": "collected",
    "description": "同一位置的文字在多个词之间以模糊缩放方式形变切换，替代生硬的轮播。",
    "tags": [
      "Text",
      "Morph",
      "Loop"
    ],
    "componentKey": "magicui-morphing-text-demo"
  },
  {
    "id": "magicui-neon-gradient-card",
    "name": "Neon Gradient Card",
    "nameCn": "霓虹渐变边框卡片",
    "category": "component",
    "siteId": "magicui",
    "siteName": "magicui.design",
    "siteUrl": "https://magicui.design",
    "originUrl": "https://magicui.design/docs/components/neon-gradient-card",
    "status": "collected",
    "description": "卡片边框是一圈流动的霓虹渐变并带外发光，适合定价与技术卖点区块。",
    "tags": [
      "Card",
      "Neon",
      "Border"
    ],
    "componentKey": "magicui-neon-gradient-card-demo"
  },
  {
    "id": "magicui-noise-texture",
    "name": "Noise Texture",
    "nameCn": "噪点质感叠加层",
    "category": "component",
    "siteId": "magicui",
    "siteName": "magicui.design",
    "siteUrl": "https://magicui.design",
    "originUrl": "https://magicui.design/docs/components/noise-texture",
    "status": "collected",
    "description": "SVG 噪点纹理叠加在内容之上，消除大色块的塑料感并提升质感层次。",
    "tags": [
      "Texture",
      "Noise",
      "Overlay"
    ],
    "componentKey": "magicui-noise-texture-demo"
  },
  {
    "id": "magicui-orbiting-circles",
    "name": "Orbiting Circles",
    "nameCn": "环绕轨道图标",
    "category": "component",
    "siteId": "magicui",
    "siteName": "magicui.design",
    "siteUrl": "https://magicui.design",
    "originUrl": "https://magicui.design/docs/components/orbiting-circles",
    "status": "collected",
    "description": "多个图标沿不同半径的轨道绕中心旋转，用于生态、集成与合作伙伴展示。",
    "tags": [
      "Orbit",
      "Icons",
      "Rotate"
    ],
    "componentKey": "magicui-orbiting-circles-demo"
  },
  {
    "id": "magicui-pixel-image",
    "name": "Pixel Image",
    "nameCn": "像素拼合图像",
    "category": "component",
    "siteId": "magicui",
    "siteName": "magicui.design",
    "siteUrl": "https://magicui.design",
    "originUrl": "https://magicui.design/docs/components/pixel-image",
    "status": "collected",
    "description": "图像被切成网格方块并逐块拼合或散开，悬停时呈现马赛克效果。",
    "tags": [
      "Image",
      "Pixel",
      "Grid"
    ],
    "componentKey": "magicui-pixel-image-demo"
  },
  {
    "id": "magicui-pointer",
    "name": "Pointer",
    "nameCn": "自动演示光标",
    "category": "component",
    "siteId": "magicui",
    "siteName": "magicui.design",
    "siteUrl": "https://magicui.design",
    "originUrl": "https://magicui.design/docs/components/pointer",
    "status": "collected",
    "description": "一个 SVG 光标自动移动到目标位置并触发点击波纹，用于产品操作演示。",
    "tags": [
      "Cursor",
      "Demo",
      "Motion"
    ],
    "componentKey": "magicui-pointer-demo"
  },
  {
    "id": "magicui-progressive-blur",
    "name": "Progressive Blur",
    "nameCn": "渐进模糊遮罩",
    "category": "component",
    "siteId": "magicui",
    "siteName": "magicui.design",
    "siteUrl": "https://magicui.design",
    "originUrl": "https://magicui.design/docs/components/progressive-blur",
    "status": "collected",
    "description": "滚动容器边缘叠加强度递增的模糊遮罩，让内容自然淡出而非硬切。",
    "tags": [
      "Blur",
      "Mask",
      "Scroll"
    ],
    "componentKey": "magicui-progressive-blur-demo"
  },
  {
    "id": "magicui-pulsating-button",
    "name": "Pulsating Button",
    "nameCn": "脉冲光环按钮",
    "category": "component",
    "siteId": "magicui",
    "siteName": "magicui.design",
    "siteUrl": "https://magicui.design",
    "originUrl": "https://magicui.design/docs/components/pulsating-button",
    "status": "collected",
    "description": "按钮外圈持续扩散脉冲光环，用于强调主 CTA 与直播、录音等状态。",
    "tags": [
      "Button",
      "Pulse",
      "CTA"
    ],
    "componentKey": "magicui-pulsating-button-demo"
  },
  {
    "id": "magicui-rainbow-button",
    "name": "Rainbow Button",
    "nameCn": "彩虹渐变按钮",
    "category": "component",
    "siteId": "magicui",
    "siteName": "magicui.design",
    "siteUrl": "https://magicui.design",
    "originUrl": "https://magicui.design/docs/components/rainbow-button",
    "status": "collected",
    "description": "按钮背景是持续流动的彩虹渐变，用于品牌色活跃的主行动按钮。",
    "tags": [
      "Button",
      "Rainbow",
      "Gradient"
    ],
    "componentKey": "magicui-rainbow-button-demo"
  },
  {
    "id": "magicui-retro-grid",
    "name": "Retro Grid",
    "nameCn": "复古赛博网格",
    "category": "component",
    "siteId": "magicui",
    "siteName": "magicui.design",
    "siteUrl": "https://magicui.design",
    "originUrl": "https://magicui.design/docs/components/retro-grid",
    "status": "collected",
    "description": "透视地平线加向前滚动的地面网格与渐变落日，经典合成波视觉。",
    "tags": [
      "Retro",
      "Grid",
      "Synthwave"
    ],
    "componentKey": "magicui-retro-grid-demo"
  },
  {
    "id": "magicui-ripple-button",
    "name": "Ripple Button",
    "nameCn": "涟漪按钮",
    "category": "component",
    "siteId": "magicui",
    "siteName": "magicui.design",
    "siteUrl": "https://magicui.design",
    "originUrl": "https://magicui.design/docs/components/ripple-button",
    "status": "collected",
    "description": "点击时从指针位置扩散出同心圆涟漪，为点击行为提供明确的触觉暗示。",
    "tags": [
      "Button",
      "Ripple",
      "Click"
    ],
    "componentKey": "magicui-ripple-button-demo"
  },
  {
    "id": "magicui-ripple",
    "name": "Ripple",
    "nameCn": "水波纹涟漪",
    "category": "component",
    "siteId": "magicui",
    "siteName": "magicui.design",
    "siteUrl": "https://magicui.design",
    "originUrl": "https://magicui.design/docs/components/ripple",
    "status": "collected",
    "description": "在面板任意位置点击都会扩散多层同心水波，适合做互动型背景。",
    "tags": [
      "Ripple",
      "Click",
      "Background"
    ],
    "componentKey": "magicui-ripple-demo"
  },
  {
    "id": "magicui-safari",
    "name": "Safari",
    "nameCn": "Safari 浏览器窗口",
    "category": "component",
    "siteId": "magicui",
    "siteName": "magicui.design",
    "siteUrl": "https://magicui.design",
    "originUrl": "https://magicui.design/docs/components/safari",
    "status": "collected",
    "description": "用纯 CSS 绘制的 Safari 窗口，含交通灯按钮、地址栏与标签页，用于网站展示。",
    "tags": [
      "Browser",
      "Safari",
      "Mockup"
    ],
    "componentKey": "magicui-safari-demo"
  },
  {
    "id": "magicui-scroll-based-velocity",
    "name": "Scroll Based Velocity",
    "nameCn": "速度感知滚动文字",
    "category": "component",
    "siteId": "magicui",
    "siteName": "magicui.design",
    "siteUrl": "https://magicui.design",
    "originUrl": "https://magicui.design/docs/components/scroll-based-velocity",
    "status": "collected",
    "description": "多行文字根据滚动或指针速度改变方向与快慢，替代普通的匀速跑马灯。",
    "tags": [
      "Marquee",
      "Velocity",
      "Scroll"
    ],
    "componentKey": "magicui-scroll-based-velocity-demo"
  },
  {
    "id": "magicui-scroll-progress",
    "name": "Scroll Progress",
    "nameCn": "滚动进度条",
    "category": "component",
    "siteId": "magicui",
    "siteName": "magicui.design",
    "siteUrl": "https://magicui.design",
    "originUrl": "https://magicui.design/docs/components/scroll-progress",
    "status": "collected",
    "description": "顶部或侧边的弹簧进度条实时反映容器滚动百分比。",
    "tags": [
      "Progress",
      "Scroll",
      "Spring"
    ],
    "componentKey": "magicui-scroll-progress-demo"
  },
  {
    "id": "magicui-shimmer-button",
    "name": "Shimmer Button",
    "nameCn": "微光扫过按钮",
    "category": "component",
    "siteId": "magicui",
    "siteName": "magicui.design",
    "siteUrl": "https://magicui.design",
    "originUrl": "https://magicui.design/docs/components/shimmer-button",
    "status": "collected",
    "description": "按钮表面有一道周期性扫过的微光，用于次级但需要吸引注意的操作。",
    "tags": [
      "Button",
      "Shimmer",
      "Highlight"
    ],
    "componentKey": "magicui-shimmer-button-demo"
  },
  {
    "id": "magicui-shiny-button",
    "name": "Shiny Button",
    "nameCn": "发光线框按钮",
    "category": "component",
    "siteId": "magicui",
    "siteName": "magicui.design",
    "siteUrl": "https://magicui.design",
    "originUrl": "https://magicui.design/docs/components/shiny-button",
    "status": "collected",
    "description": "按钮带发光线框，悬停时颜色扫过填充，点击有按压反馈。",
    "tags": [
      "Button",
      "Shiny",
      "Glow"
    ],
    "componentKey": "magicui-shiny-button-demo"
  },
  {
    "id": "magicui-smooth-cursor",
    "name": "Smooth Cursor",
    "nameCn": "平滑跟随光标",
    "category": "component",
    "siteId": "magicui",
    "siteName": "magicui.design",
    "siteUrl": "https://magicui.design",
    "originUrl": "https://magicui.design/docs/components/smooth-cursor",
    "status": "collected",
    "description": "自定义光标圆点带惯性缓动跟随鼠标，悬停可交互元素时变形放大。",
    "tags": [
      "Cursor",
      "Smooth",
      "Spring"
    ],
    "componentKey": "magicui-smooth-cursor-demo"
  },
  {
    "id": "magicui-sparkles-text",
    "name": "Sparkles Text",
    "nameCn": "星点闪烁文字",
    "category": "component",
    "siteId": "magicui",
    "siteName": "magicui.design",
    "siteUrl": "https://magicui.design",
    "originUrl": "https://magicui.design/docs/components/sparkles-text",
    "status": "collected",
    "description": "文字周围持续闪烁星点，用于标题或成功状态的高光点缀。",
    "tags": [
      "Text",
      "Sparkles",
      "Twinkle"
    ],
    "componentKey": "magicui-sparkles-text-demo"
  },
  {
    "id": "magicui-spinning-text",
    "name": "Spinning Text",
    "nameCn": "环形旋转文字",
    "category": "component",
    "siteId": "magicui",
    "siteName": "magicui.design",
    "siteUrl": "https://magicui.design",
    "originUrl": "https://magicui.design/docs/components/spinning-text",
    "status": "collected",
    "description": "文字沿圆周排布并整体缓慢旋转，中间可承载图标或按钮。",
    "tags": [
      "Text",
      "Circle",
      "Rotate"
    ],
    "componentKey": "magicui-spinning-text-demo"
  },
  {
    "id": "magicui-striped-pattern",
    "name": "Striped Pattern",
    "nameCn": "斜向条纹底纹",
    "category": "component",
    "siteId": "magicui",
    "siteName": "magicui.design",
    "siteUrl": "https://magicui.design",
    "originUrl": "https://magicui.design/docs/components/striped-pattern",
    "status": "collected",
    "description": "可调角度与宽度的斜向条纹背景，用于警示、加载与装饰性区域。",
    "tags": [
      "Background",
      "Stripes",
      "Pattern"
    ],
    "componentKey": "magicui-striped-pattern-demo"
  },
  {
    "id": "magicui-terminal",
    "name": "Terminal",
    "nameCn": "终端命令行窗口",
    "category": "component",
    "siteId": "magicui",
    "siteName": "magicui.design",
    "siteUrl": "https://magicui.design",
    "originUrl": "https://magicui.design/docs/components/terminal",
    "status": "collected",
    "description": "带标题栏的等宽终端窗口，逐字打印命令与输出，可用于安装步骤演示。",
    "tags": [
      "Terminal",
      "CLI",
      "Typewriter"
    ],
    "componentKey": "magicui-terminal-demo"
  },
  {
    "id": "magicui-text-3d-flip",
    "name": "Text 3D Flip",
    "nameCn": "3D 翻转文字",
    "category": "component",
    "siteId": "magicui",
    "siteName": "magicui.design",
    "siteUrl": "https://magicui.design",
    "originUrl": "https://magicui.design/docs/components/text-3d-flip",
    "status": "collected",
    "description": "逐字符绕 X 轴翻转变换为下一个词，用于强调型标题的循环切换。",
    "tags": [
      "Text",
      "3D",
      "Flip"
    ],
    "componentKey": "magicui-text-3d-flip-demo"
  },
  {
    "id": "magicui-text-animate",
    "name": "Text Animate",
    "nameCn": "逐字入场文字",
    "category": "component",
    "siteId": "magicui",
    "siteName": "magicui.design",
    "siteUrl": "https://magicui.design",
    "originUrl": "https://magicui.design/docs/components/text-animate",
    "status": "collected",
    "description": "文字按字符或词逐个入场，内置淡入、缩放、模糊与打字等多种预设。",
    "tags": [
      "Text",
      "Entrance",
      "Presets"
    ],
    "componentKey": "magicui-text-animate-demo"
  },
  {
    "id": "magicui-text-reveal",
    "name": "Text Reveal",
    "nameCn": "遮罩揭示文字",
    "category": "component",
    "siteId": "magicui",
    "siteName": "magicui.design",
    "siteUrl": "https://magicui.design",
    "originUrl": "https://magicui.design/docs/components/text-reveal",
    "status": "collected",
    "description": "文字被移动的遮罩逐字揭示并带渐变过渡，适合长句标题的入场。",
    "tags": [
      "Text",
      "Reveal",
      "Mask"
    ],
    "componentKey": "magicui-text-reveal-demo"
  },
  {
    "id": "magicui-tweet-card",
    "name": "Tweet Card",
    "nameCn": "推文卡片",
    "category": "component",
    "siteId": "magicui",
    "siteName": "magicui.design",
    "siteUrl": "https://magicui.design",
    "originUrl": "https://magicui.design/docs/components/tweet-card",
    "status": "collected",
    "description": "还原社交平台推文卡片，含认证标识、正文与互动数据，可点击点赞。",
    "tags": [
      "Social",
      "Card",
      "Tweet"
    ],
    "componentKey": "magicui-tweet-card-demo"
  },
  {
    "id": "magicui-typing-animation",
    "name": "Typing Animation",
    "nameCn": "打字机动画",
    "category": "component",
    "siteId": "magicui",
    "siteName": "magicui.design",
    "siteUrl": "https://magicui.design",
    "originUrl": "https://magicui.design/docs/components/typing-animation",
    "status": "collected",
    "description": "逐字输入并逐字删除的循环打字机效果，带闪烁光标与可调速度。",
    "tags": [
      "Text",
      "Typewriter",
      "Loop"
    ],
    "componentKey": "magicui-typing-animation-demo"
  },
  {
    "id": "magicui-video-text",
    "name": "Video Text",
    "nameCn": "视频填充文字",
    "category": "component",
    "siteId": "magicui",
    "siteName": "magicui.design",
    "siteUrl": "https://magicui.design",
    "originUrl": "https://magicui.design/docs/components/video-text",
    "status": "collected",
    "description": "文字内部填充一段动态变化的画面，用渐变与混合模式模拟视频质感。",
    "tags": [
      "Text",
      "Video",
      "Clip"
    ],
    "componentKey": "magicui-video-text-demo"
  },
  {
    "id": "magicui-warp-background",
    "name": "Warp Background",
    "nameCn": "曲速射线背景",
    "category": "component",
    "siteId": "magicui",
    "siteName": "magicui.design",
    "siteUrl": "https://magicui.design",
    "originUrl": "https://magicui.design/docs/components/warp-background",
    "status": "collected",
    "description": "从中心向外辐射的速度线持续向前冲刺，用于高性能与速度感主题。",
    "tags": [
      "Background",
      "Warp",
      "Speed"
    ],
    "componentKey": "magicui-warp-background-demo"
  },
  {
    "id": "shadcnblocks-about",
    "name": "Shadcnblocks About",
    "nameCn": "Shadcnblocks About 复合业务区块",
    "category": "block",
    "siteId": "shadcnblocks",
    "siteName": "Shadcnblocks",
    "siteUrl": "https://www.shadcnblocks.com",
    "originUrl": "https://www.shadcnblocks.com/blocks/about",
    "status": "collected",
    "description": "源自 Shadcnblocks 的高质量 业务复合区块，已完成代码适配并支持原地交互预览。",
    "tags": [
      "Shadcnblocks",
      "About",
      "Block"
    ],
    "componentKey": "shadcnblocks-about-demo"
  },
  {
    "id": "shadcnblocks-accept-invite",
    "name": "Shadcnblocks Accept Invite",
    "nameCn": "Shadcnblocks Accept Invite 复合业务区块",
    "category": "block",
    "siteId": "shadcnblocks",
    "siteName": "Shadcnblocks",
    "siteUrl": "https://www.shadcnblocks.com",
    "originUrl": "https://www.shadcnblocks.com/blocks/accept-invite",
    "status": "collected",
    "description": "源自 Shadcnblocks 的高质量 业务复合区块，已完成代码适配并支持原地交互预览。",
    "tags": [
      "Shadcnblocks",
      "Accept",
      "Block"
    ],
    "componentKey": "shadcnblocks-accept-invite-demo"
  },
  {
    "id": "shadcnblocks-address-book",
    "name": "Shadcnblocks Address Book",
    "nameCn": "Shadcnblocks Address Book 复合业务区块",
    "category": "block",
    "siteId": "shadcnblocks",
    "siteName": "Shadcnblocks",
    "siteUrl": "https://www.shadcnblocks.com",
    "originUrl": "https://www.shadcnblocks.com/blocks/address-book",
    "status": "collected",
    "description": "源自 Shadcnblocks 的高质量 业务复合区块，已完成代码适配并支持原地交互预览。",
    "tags": [
      "Shadcnblocks",
      "Address",
      "Block"
    ],
    "componentKey": "shadcnblocks-address-book-demo"
  },
  {
    "id": "shadcnblocks-application-shell",
    "name": "Shadcnblocks Application Shell",
    "nameCn": "Shadcnblocks Application Shell 复合业务区块",
    "category": "block",
    "siteId": "shadcnblocks",
    "siteName": "Shadcnblocks",
    "siteUrl": "https://www.shadcnblocks.com",
    "originUrl": "https://www.shadcnblocks.com/blocks/application-shell",
    "status": "collected",
    "description": "源自 Shadcnblocks 的高质量 业务复合区块，已完成代码适配并支持原地交互预览。",
    "tags": [
      "Shadcnblocks",
      "Application",
      "Block"
    ],
    "componentKey": "shadcnblocks-application-shell-demo"
  },
  {
    "id": "shadcnblocks-awards",
    "name": "Shadcnblocks Awards",
    "nameCn": "Shadcnblocks Awards 复合业务区块",
    "category": "block",
    "siteId": "shadcnblocks",
    "siteName": "Shadcnblocks",
    "siteUrl": "https://www.shadcnblocks.com",
    "originUrl": "https://www.shadcnblocks.com/blocks/awards",
    "status": "collected",
    "description": "源自 Shadcnblocks 的高质量 业务复合区块，已完成代码适配并支持原地交互预览。",
    "tags": [
      "Shadcnblocks",
      "Awards",
      "Block"
    ],
    "componentKey": "shadcnblocks-awards-demo"
  },
  {
    "id": "shadcnblocks-background-pattern",
    "name": "Shadcnblocks Background Pattern",
    "nameCn": "Shadcnblocks Background Pattern 复合业务区块",
    "category": "block",
    "siteId": "shadcnblocks",
    "siteName": "Shadcnblocks",
    "siteUrl": "https://www.shadcnblocks.com",
    "originUrl": "https://www.shadcnblocks.com/blocks/background-pattern",
    "status": "collected",
    "description": "源自 Shadcnblocks 的高质量 业务复合区块，已完成代码适配并支持原地交互预览。",
    "tags": [
      "Shadcnblocks",
      "Background",
      "Block"
    ],
    "componentKey": "shadcnblocks-background-pattern-demo"
  },
  {
    "id": "shadcnblocks-banner",
    "name": "Shadcnblocks Banner",
    "nameCn": "Shadcnblocks Banner 复合业务区块",
    "category": "block",
    "siteId": "shadcnblocks",
    "siteName": "Shadcnblocks",
    "siteUrl": "https://www.shadcnblocks.com",
    "originUrl": "https://www.shadcnblocks.com/blocks/banner",
    "status": "collected",
    "description": "源自 Shadcnblocks 的高质量 业务复合区块，已完成代码适配并支持原地交互预览。",
    "tags": [
      "Shadcnblocks",
      "Banner",
      "Block"
    ],
    "componentKey": "shadcnblocks-banner-demo"
  },
  {
    "id": "shadcnblocks-bento",
    "name": "Shadcnblocks Bento",
    "nameCn": "Shadcnblocks Bento 复合业务区块",
    "category": "block",
    "siteId": "shadcnblocks",
    "siteName": "Shadcnblocks",
    "siteUrl": "https://www.shadcnblocks.com",
    "originUrl": "https://www.shadcnblocks.com/blocks/bento",
    "status": "collected",
    "description": "源自 Shadcnblocks 的高质量 业务复合区块，已完成代码适配并支持原地交互预览。",
    "tags": [
      "Shadcnblocks",
      "Bento",
      "Block"
    ],
    "componentKey": "shadcnblocks-bento-demo"
  },
  {
    "id": "shadcnblocks-blog",
    "name": "Shadcnblocks Blog",
    "nameCn": "Shadcnblocks Blog 复合业务区块",
    "category": "block",
    "siteId": "shadcnblocks",
    "siteName": "Shadcnblocks",
    "siteUrl": "https://www.shadcnblocks.com",
    "originUrl": "https://www.shadcnblocks.com/blocks/blog",
    "status": "collected",
    "description": "源自 Shadcnblocks 的高质量 业务复合区块，已完成代码适配并支持原地交互预览。",
    "tags": [
      "Shadcnblocks",
      "Blog",
      "Block"
    ],
    "componentKey": "shadcnblocks-blog-demo"
  },
  {
    "id": "shadcnblocks-blog-post",
    "name": "Shadcnblocks Blog Post",
    "nameCn": "Shadcnblocks Blog Post 复合业务区块",
    "category": "block",
    "siteId": "shadcnblocks",
    "siteName": "Shadcnblocks",
    "siteUrl": "https://www.shadcnblocks.com",
    "originUrl": "https://www.shadcnblocks.com/blocks/blog-post",
    "status": "collected",
    "description": "源自 Shadcnblocks 的高质量 业务复合区块，已完成代码适配并支持原地交互预览。",
    "tags": [
      "Shadcnblocks",
      "Blog",
      "Block"
    ],
    "componentKey": "shadcnblocks-blog-post-demo"
  },
  {
    "id": "shadcnblocks-book-a-demo",
    "name": "Shadcnblocks Book A Demo",
    "nameCn": "Shadcnblocks Book A Demo 复合业务区块",
    "category": "block",
    "siteId": "shadcnblocks",
    "siteName": "Shadcnblocks",
    "siteUrl": "https://www.shadcnblocks.com",
    "originUrl": "https://www.shadcnblocks.com/blocks/book-a-demo",
    "status": "collected",
    "description": "源自 Shadcnblocks 的高质量 业务复合区块，已完成代码适配并支持原地交互预览。",
    "tags": [
      "Shadcnblocks",
      "Book",
      "Block"
    ],
    "componentKey": "shadcnblocks-book-a-demo-demo"
  },
  {
    "id": "shadcnblocks-careers",
    "name": "Shadcnblocks Careers",
    "nameCn": "Shadcnblocks Careers 复合业务区块",
    "category": "block",
    "siteId": "shadcnblocks",
    "siteName": "Shadcnblocks",
    "siteUrl": "https://www.shadcnblocks.com",
    "originUrl": "https://www.shadcnblocks.com/blocks/careers",
    "status": "collected",
    "description": "源自 Shadcnblocks 的高质量 业务复合区块，已完成代码适配并支持原地交互预览。",
    "tags": [
      "Shadcnblocks",
      "Careers",
      "Block"
    ],
    "componentKey": "shadcnblocks-careers-demo"
  },
  {
    "id": "shadcnblocks-case-studies",
    "name": "Shadcnblocks Case Studies",
    "nameCn": "Shadcnblocks Case Studies 复合业务区块",
    "category": "block",
    "siteId": "shadcnblocks",
    "siteName": "Shadcnblocks",
    "siteUrl": "https://www.shadcnblocks.com",
    "originUrl": "https://www.shadcnblocks.com/blocks/case-studies",
    "status": "collected",
    "description": "源自 Shadcnblocks 的高质量 业务复合区块，已完成代码适配并支持原地交互预览。",
    "tags": [
      "Shadcnblocks",
      "Case",
      "Block"
    ],
    "componentKey": "shadcnblocks-case-studies-demo"
  },
  {
    "id": "shadcnblocks-case-study",
    "name": "Shadcnblocks Case Study",
    "nameCn": "Shadcnblocks Case Study 复合业务区块",
    "category": "block",
    "siteId": "shadcnblocks",
    "siteName": "Shadcnblocks",
    "siteUrl": "https://www.shadcnblocks.com",
    "originUrl": "https://www.shadcnblocks.com/blocks/case-study",
    "status": "collected",
    "description": "源自 Shadcnblocks 的高质量 业务复合区块，已完成代码适配并支持原地交互预览。",
    "tags": [
      "Shadcnblocks",
      "Case",
      "Block"
    ],
    "componentKey": "shadcnblocks-case-study-demo"
  },
  {
    "id": "shadcnblocks-changelog",
    "name": "Shadcnblocks Changelog",
    "nameCn": "Shadcnblocks Changelog 复合业务区块",
    "category": "block",
    "siteId": "shadcnblocks",
    "siteName": "Shadcnblocks",
    "siteUrl": "https://www.shadcnblocks.com",
    "originUrl": "https://www.shadcnblocks.com/blocks/changelog",
    "status": "collected",
    "description": "源自 Shadcnblocks 的高质量 业务复合区块，已完成代码适配并支持原地交互预览。",
    "tags": [
      "Shadcnblocks",
      "Changelog",
      "Block"
    ],
    "componentKey": "shadcnblocks-changelog-demo"
  },
  {
    "id": "shadcnblocks-chart-card",
    "name": "Shadcnblocks Chart Card",
    "nameCn": "Shadcnblocks Chart Card 复合业务区块",
    "category": "block",
    "siteId": "shadcnblocks",
    "siteName": "Shadcnblocks",
    "siteUrl": "https://www.shadcnblocks.com",
    "originUrl": "https://www.shadcnblocks.com/blocks/chart-card",
    "status": "collected",
    "description": "源自 Shadcnblocks 的高质量 业务复合区块，已完成代码适配并支持原地交互预览。",
    "tags": [
      "Shadcnblocks",
      "Chart",
      "Block"
    ],
    "componentKey": "shadcnblocks-chart-card-demo"
  },
  {
    "id": "shadcnblocks-chart-group",
    "name": "Shadcnblocks Chart Group",
    "nameCn": "Shadcnblocks Chart Group 复合业务区块",
    "category": "block",
    "siteId": "shadcnblocks",
    "siteName": "Shadcnblocks",
    "siteUrl": "https://www.shadcnblocks.com",
    "originUrl": "https://www.shadcnblocks.com/blocks/chart-group",
    "status": "collected",
    "description": "源自 Shadcnblocks 的高质量 业务复合区块，已完成代码适配并支持原地交互预览。",
    "tags": [
      "Shadcnblocks",
      "Chart",
      "Block"
    ],
    "componentKey": "shadcnblocks-chart-group-demo"
  },
  {
    "id": "shadcnblocks-checkout",
    "name": "Shadcnblocks Checkout",
    "nameCn": "Shadcnblocks Checkout 复合业务区块",
    "category": "block",
    "siteId": "shadcnblocks",
    "siteName": "Shadcnblocks",
    "siteUrl": "https://www.shadcnblocks.com",
    "originUrl": "https://www.shadcnblocks.com/blocks/checkout",
    "status": "collected",
    "description": "源自 Shadcnblocks 的高质量 业务复合区块，已完成代码适配并支持原地交互预览。",
    "tags": [
      "Shadcnblocks",
      "Checkout",
      "Block"
    ],
    "componentKey": "shadcnblocks-checkout-demo"
  },
  {
    "id": "shadcnblocks-code-example",
    "name": "Shadcnblocks Code Example",
    "nameCn": "Shadcnblocks Code Example 复合业务区块",
    "category": "block",
    "siteId": "shadcnblocks",
    "siteName": "Shadcnblocks",
    "siteUrl": "https://www.shadcnblocks.com",
    "originUrl": "https://www.shadcnblocks.com/blocks/code-example",
    "status": "collected",
    "description": "源自 Shadcnblocks 的高质量 业务复合区块，已完成代码适配并支持原地交互预览。",
    "tags": [
      "Shadcnblocks",
      "Code",
      "Block"
    ],
    "componentKey": "shadcnblocks-code-example-demo"
  },
  {
    "id": "shadcnblocks-community",
    "name": "Shadcnblocks Community",
    "nameCn": "Shadcnblocks Community 复合业务区块",
    "category": "block",
    "siteId": "shadcnblocks",
    "siteName": "Shadcnblocks",
    "siteUrl": "https://www.shadcnblocks.com",
    "originUrl": "https://www.shadcnblocks.com/blocks/community",
    "status": "collected",
    "description": "源自 Shadcnblocks 的高质量 业务复合区块，已完成代码适配并支持原地交互预览。",
    "tags": [
      "Shadcnblocks",
      "Community",
      "Block"
    ],
    "componentKey": "shadcnblocks-community-demo"
  },
  {
    "id": "shadcnblocks-crud-companies",
    "name": "Shadcnblocks Crud Companies",
    "nameCn": "Shadcnblocks Crud Companies 复合业务区块",
    "category": "block",
    "siteId": "shadcnblocks",
    "siteName": "Shadcnblocks",
    "siteUrl": "https://www.shadcnblocks.com",
    "originUrl": "https://www.shadcnblocks.com/blocks/crud-companies",
    "status": "collected",
    "description": "源自 Shadcnblocks 的高质量 业务复合区块，已完成代码适配并支持原地交互预览。",
    "tags": [
      "Shadcnblocks",
      "Crud",
      "Block"
    ],
    "componentKey": "shadcnblocks-crud-companies-demo"
  },
  {
    "id": "shadcnblocks-compare-products",
    "name": "Shadcnblocks Compare Products",
    "nameCn": "Shadcnblocks Compare Products 复合业务区块",
    "category": "block",
    "siteId": "shadcnblocks",
    "siteName": "Shadcnblocks",
    "siteUrl": "https://www.shadcnblocks.com",
    "originUrl": "https://www.shadcnblocks.com/blocks/compare-products",
    "status": "collected",
    "description": "源自 Shadcnblocks 的高质量 业务复合区块，已完成代码适配并支持原地交互预览。",
    "tags": [
      "Shadcnblocks",
      "Compare",
      "Block"
    ],
    "componentKey": "shadcnblocks-compare-products-demo"
  },
  {
    "id": "shadcnblocks-compare",
    "name": "Shadcnblocks Compare",
    "nameCn": "Shadcnblocks Compare 复合业务区块",
    "category": "block",
    "siteId": "shadcnblocks",
    "siteName": "Shadcnblocks",
    "siteUrl": "https://www.shadcnblocks.com",
    "originUrl": "https://www.shadcnblocks.com/blocks/compare",
    "status": "collected",
    "description": "源自 Shadcnblocks 的高质量 业务复合区块，已完成代码适配并支持原地交互预览。",
    "tags": [
      "Shadcnblocks",
      "Compare",
      "Block"
    ],
    "componentKey": "shadcnblocks-compare-demo"
  },
  {
    "id": "shadcnblocks-compliance",
    "name": "Shadcnblocks Compliance",
    "nameCn": "Shadcnblocks Compliance 复合业务区块",
    "category": "block",
    "siteId": "shadcnblocks",
    "siteName": "Shadcnblocks",
    "siteUrl": "https://www.shadcnblocks.com",
    "originUrl": "https://www.shadcnblocks.com/blocks/compliance",
    "status": "collected",
    "description": "源自 Shadcnblocks 的高质量 业务复合区块，已完成代码适配并支持原地交互预览。",
    "tags": [
      "Shadcnblocks",
      "Compliance",
      "Block"
    ],
    "componentKey": "shadcnblocks-compliance-demo"
  },
  {
    "id": "shadcnblocks-contact",
    "name": "Shadcnblocks Contact",
    "nameCn": "Shadcnblocks Contact 复合业务区块",
    "category": "block",
    "siteId": "shadcnblocks",
    "siteName": "Shadcnblocks",
    "siteUrl": "https://www.shadcnblocks.com",
    "originUrl": "https://www.shadcnblocks.com/blocks/contact",
    "status": "collected",
    "description": "源自 Shadcnblocks 的高质量 业务复合区块，已完成代码适配并支持原地交互预览。",
    "tags": [
      "Shadcnblocks",
      "Contact",
      "Block"
    ],
    "componentKey": "shadcnblocks-contact-demo"
  },
  {
    "id": "shadcnblocks-content",
    "name": "Shadcnblocks Content",
    "nameCn": "Shadcnblocks Content 复合业务区块",
    "category": "block",
    "siteId": "shadcnblocks",
    "siteName": "Shadcnblocks",
    "siteUrl": "https://www.shadcnblocks.com",
    "originUrl": "https://www.shadcnblocks.com/blocks/content",
    "status": "collected",
    "description": "源自 Shadcnblocks 的高质量 业务复合区块，已完成代码适配并支持原地交互预览。",
    "tags": [
      "Shadcnblocks",
      "Content",
      "Block"
    ],
    "componentKey": "shadcnblocks-content-demo"
  },
  {
    "id": "shadcnblocks-cookie-banner",
    "name": "Shadcnblocks Cookie Banner",
    "nameCn": "Shadcnblocks Cookie Banner 复合业务区块",
    "category": "block",
    "siteId": "shadcnblocks",
    "siteName": "Shadcnblocks",
    "siteUrl": "https://www.shadcnblocks.com",
    "originUrl": "https://www.shadcnblocks.com/blocks/cookie-banner",
    "status": "collected",
    "description": "源自 Shadcnblocks 的高质量 业务复合区块，已完成代码适配并支持原地交互预览。",
    "tags": [
      "Shadcnblocks",
      "Cookie",
      "Block"
    ],
    "componentKey": "shadcnblocks-cookie-banner-demo"
  },
  {
    "id": "shadcnblocks-dashboard",
    "name": "Shadcnblocks Dashboard",
    "nameCn": "Shadcnblocks Dashboard 复合业务区块",
    "category": "block",
    "siteId": "shadcnblocks",
    "siteName": "Shadcnblocks",
    "siteUrl": "https://www.shadcnblocks.com",
    "originUrl": "https://www.shadcnblocks.com/blocks/dashboard",
    "status": "collected",
    "description": "源自 Shadcnblocks 的高质量 业务复合区块，已完成代码适配并支持原地交互预览。",
    "tags": [
      "Shadcnblocks",
      "Dashboard",
      "Block"
    ],
    "componentKey": "shadcnblocks-dashboard-demo"
  },
  {
    "id": "shadcnblocks-data-table",
    "name": "Shadcnblocks Data Table",
    "nameCn": "Shadcnblocks Data Table 复合业务区块",
    "category": "block",
    "siteId": "shadcnblocks",
    "siteName": "Shadcnblocks",
    "siteUrl": "https://www.shadcnblocks.com",
    "originUrl": "https://www.shadcnblocks.com/blocks/data-table",
    "status": "collected",
    "description": "源自 Shadcnblocks 的高质量 业务复合区块，已完成代码适配并支持原地交互预览。",
    "tags": [
      "Shadcnblocks",
      "Data",
      "Block"
    ],
    "componentKey": "shadcnblocks-data-table-demo"
  },
  {
    "id": "shadcnblocks-deals",
    "name": "Shadcnblocks Deals",
    "nameCn": "Shadcnblocks Deals 复合业务区块",
    "category": "block",
    "siteId": "shadcnblocks",
    "siteName": "Shadcnblocks",
    "siteUrl": "https://www.shadcnblocks.com",
    "originUrl": "https://www.shadcnblocks.com/blocks/deals",
    "status": "collected",
    "description": "源自 Shadcnblocks 的高质量 业务复合区块，已完成代码适配并支持原地交互预览。",
    "tags": [
      "Shadcnblocks",
      "Deals",
      "Block"
    ],
    "componentKey": "shadcnblocks-deals-demo"
  },
  {
    "id": "shadcnblocks-download",
    "name": "Shadcnblocks Download",
    "nameCn": "Shadcnblocks Download 复合业务区块",
    "category": "block",
    "siteId": "shadcnblocks",
    "siteName": "Shadcnblocks",
    "siteUrl": "https://www.shadcnblocks.com",
    "originUrl": "https://www.shadcnblocks.com/blocks/download",
    "status": "collected",
    "description": "源自 Shadcnblocks 的高质量 业务复合区块，已完成代码适配并支持原地交互预览。",
    "tags": [
      "Shadcnblocks",
      "Download",
      "Block"
    ],
    "componentKey": "shadcnblocks-download-demo"
  },
  {
    "id": "shadcnblocks-ecommerce-footer",
    "name": "Shadcnblocks Ecommerce Footer",
    "nameCn": "Shadcnblocks Ecommerce Footer 复合业务区块",
    "category": "block",
    "siteId": "shadcnblocks",
    "siteName": "Shadcnblocks",
    "siteUrl": "https://www.shadcnblocks.com",
    "originUrl": "https://www.shadcnblocks.com/blocks/ecommerce-footer",
    "status": "collected",
    "description": "源自 Shadcnblocks 的高质量 业务复合区块，已完成代码适配并支持原地交互预览。",
    "tags": [
      "Shadcnblocks",
      "Ecommerce",
      "Block"
    ],
    "componentKey": "shadcnblocks-ecommerce-footer-demo"
  },
  {
    "id": "shadcnblocks-ecommerce-hero",
    "name": "Shadcnblocks Ecommerce Hero",
    "nameCn": "Shadcnblocks Ecommerce Hero 复合业务区块",
    "category": "block",
    "siteId": "shadcnblocks",
    "siteName": "Shadcnblocks",
    "siteUrl": "https://www.shadcnblocks.com",
    "originUrl": "https://www.shadcnblocks.com/blocks/ecommerce-hero",
    "status": "collected",
    "description": "源自 Shadcnblocks 的高质量 业务复合区块，已完成代码适配并支持原地交互预览。",
    "tags": [
      "Shadcnblocks",
      "Ecommerce",
      "Block"
    ],
    "componentKey": "shadcnblocks-ecommerce-hero-demo"
  },
  {
    "id": "shadcnblocks-ecommerce-navbar",
    "name": "Shadcnblocks Ecommerce Navbar",
    "nameCn": "Shadcnblocks Ecommerce Navbar 复合业务区块",
    "category": "block",
    "siteId": "shadcnblocks",
    "siteName": "Shadcnblocks",
    "siteUrl": "https://www.shadcnblocks.com",
    "originUrl": "https://www.shadcnblocks.com/blocks/ecommerce-navbar",
    "status": "collected",
    "description": "源自 Shadcnblocks 的高质量 业务复合区块，已完成代码适配并支持原地交互预览。",
    "tags": [
      "Shadcnblocks",
      "Ecommerce",
      "Block"
    ],
    "componentKey": "shadcnblocks-ecommerce-navbar-demo"
  },
  {
    "id": "shadcnblocks-experience",
    "name": "Shadcnblocks Experience",
    "nameCn": "Shadcnblocks Experience 复合业务区块",
    "category": "block",
    "siteId": "shadcnblocks",
    "siteName": "Shadcnblocks",
    "siteUrl": "https://www.shadcnblocks.com",
    "originUrl": "https://www.shadcnblocks.com/blocks/experience",
    "status": "collected",
    "description": "源自 Shadcnblocks 的高质量 业务复合区块，已完成代码适配并支持原地交互预览。",
    "tags": [
      "Shadcnblocks",
      "Experience",
      "Block"
    ],
    "componentKey": "shadcnblocks-experience-demo"
  },
  {
    "id": "shadcnblocks-feedback",
    "name": "Shadcnblocks Feedback",
    "nameCn": "Shadcnblocks Feedback 复合业务区块",
    "category": "block",
    "siteId": "shadcnblocks",
    "siteName": "Shadcnblocks",
    "siteUrl": "https://www.shadcnblocks.com",
    "originUrl": "https://www.shadcnblocks.com/blocks/feedback",
    "status": "collected",
    "description": "源自 Shadcnblocks 的高质量 业务复合区块，已完成代码适配并支持原地交互预览。",
    "tags": [
      "Shadcnblocks",
      "Feedback",
      "Block"
    ],
    "componentKey": "shadcnblocks-feedback-demo"
  },
  {
    "id": "shadcnblocks-field-mapping",
    "name": "Shadcnblocks Field Mapping",
    "nameCn": "Shadcnblocks Field Mapping 复合业务区块",
    "category": "block",
    "siteId": "shadcnblocks",
    "siteName": "Shadcnblocks",
    "siteUrl": "https://www.shadcnblocks.com",
    "originUrl": "https://www.shadcnblocks.com/blocks/field-mapping",
    "status": "collected",
    "description": "源自 Shadcnblocks 的高质量 业务复合区块，已完成代码适配并支持原地交互预览。",
    "tags": [
      "Shadcnblocks",
      "Field",
      "Block"
    ],
    "componentKey": "shadcnblocks-field-mapping-demo"
  },
  {
    "id": "shadcnblocks-footer",
    "name": "Shadcnblocks Footer",
    "nameCn": "Shadcnblocks Footer 复合业务区块",
    "category": "block",
    "siteId": "shadcnblocks",
    "siteName": "Shadcnblocks",
    "siteUrl": "https://www.shadcnblocks.com",
    "originUrl": "https://www.shadcnblocks.com/blocks/footer",
    "status": "collected",
    "description": "源自 Shadcnblocks 的高质量 业务复合区块，已完成代码适配并支持原地交互预览。",
    "tags": [
      "Shadcnblocks",
      "Footer",
      "Block"
    ],
    "componentKey": "shadcnblocks-footer-demo"
  },
  {
    "id": "shadcnblocks-forgot-password",
    "name": "Shadcnblocks Forgot Password",
    "nameCn": "Shadcnblocks Forgot Password 复合业务区块",
    "category": "block",
    "siteId": "shadcnblocks",
    "siteName": "Shadcnblocks",
    "siteUrl": "https://www.shadcnblocks.com",
    "originUrl": "https://www.shadcnblocks.com/blocks/forgot-password",
    "status": "collected",
    "description": "源自 Shadcnblocks 的高质量 业务复合区块，已完成代码适配并支持原地交互预览。",
    "tags": [
      "Shadcnblocks",
      "Forgot",
      "Block"
    ],
    "componentKey": "shadcnblocks-forgot-password-demo"
  },
  {
    "id": "shadcnblocks-gallery",
    "name": "Shadcnblocks Gallery",
    "nameCn": "Shadcnblocks Gallery 复合业务区块",
    "category": "block",
    "siteId": "shadcnblocks",
    "siteName": "Shadcnblocks",
    "siteUrl": "https://www.shadcnblocks.com",
    "originUrl": "https://www.shadcnblocks.com/blocks/gallery",
    "status": "collected",
    "description": "源自 Shadcnblocks 的高质量 业务复合区块，已完成代码适配并支持原地交互预览。",
    "tags": [
      "Shadcnblocks",
      "Gallery",
      "Block"
    ],
    "componentKey": "shadcnblocks-gallery-demo"
  },
  {
    "id": "shadcnblocks-team",
    "name": "Shadcnblocks Team",
    "nameCn": "Shadcnblocks Team 复合业务区块",
    "category": "block",
    "siteId": "shadcnblocks",
    "siteName": "Shadcnblocks",
    "siteUrl": "https://www.shadcnblocks.com",
    "originUrl": "https://www.shadcnblocks.com/blocks/team",
    "status": "collected",
    "description": "源自 Shadcnblocks 的高质量 业务复合区块，已完成代码适配并支持原地交互预览。",
    "tags": [
      "Shadcnblocks",
      "Team",
      "Block"
    ],
    "componentKey": "shadcnblocks-team-demo"
  },
  {
    "id": "shadcnblocks-help-center",
    "name": "Shadcnblocks Help Center",
    "nameCn": "Shadcnblocks Help Center 复合业务区块",
    "category": "block",
    "siteId": "shadcnblocks",
    "siteName": "Shadcnblocks",
    "siteUrl": "https://www.shadcnblocks.com",
    "originUrl": "https://www.shadcnblocks.com/blocks/help-center",
    "status": "collected",
    "description": "源自 Shadcnblocks 的高质量 业务复合区块，已完成代码适配并支持原地交互预览。",
    "tags": [
      "Shadcnblocks",
      "Help",
      "Block"
    ],
    "componentKey": "shadcnblocks-help-center-demo"
  },
  {
    "id": "origin-ui-accordion",
    "name": "Origin UI Accordion",
    "nameCn": "Origin UI Accordion 交互式组件",
    "category": "component",
    "siteId": "origin-ui",
    "siteName": "Origin UI",
    "siteUrl": "https://originui.com",
    "originUrl": "https://originui.com/accordion",
    "status": "collected",
    "description": "源自 Origin UI 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "OriginUI",
      "Accordion",
      "Component"
    ],
    "componentKey": "origin-ui-accordion-demo"
  },
  {
    "id": "origin-ui-alert",
    "name": "Origin UI Alert",
    "nameCn": "Origin UI Alert 交互式组件",
    "category": "component",
    "siteId": "origin-ui",
    "siteName": "Origin UI",
    "siteUrl": "https://originui.com",
    "originUrl": "https://originui.com/alert",
    "status": "collected",
    "description": "源自 Origin UI 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "OriginUI",
      "Alert",
      "Component"
    ],
    "componentKey": "origin-ui-alert-demo"
  },
  {
    "id": "origin-ui-alert-dialog",
    "name": "Origin UI Alert Dialog",
    "nameCn": "Origin UI Alert Dialog 交互式组件",
    "category": "component",
    "siteId": "origin-ui",
    "siteName": "Origin UI",
    "siteUrl": "https://originui.com",
    "originUrl": "https://originui.com/alert-dialog",
    "status": "collected",
    "description": "源自 Origin UI 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "OriginUI",
      "Alert",
      "Component"
    ],
    "componentKey": "origin-ui-alert-dialog-demo"
  },
  {
    "id": "origin-ui-avatar",
    "name": "Origin UI Avatar",
    "nameCn": "Origin UI Avatar 交互式组件",
    "category": "component",
    "siteId": "origin-ui",
    "siteName": "Origin UI",
    "siteUrl": "https://originui.com",
    "originUrl": "https://originui.com/avatar",
    "status": "collected",
    "description": "源自 Origin UI 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "OriginUI",
      "Avatar",
      "Component"
    ],
    "componentKey": "origin-ui-avatar-demo"
  },
  {
    "id": "origin-ui-badge",
    "name": "Origin UI Badge",
    "nameCn": "Origin UI Badge 交互式组件",
    "category": "component",
    "siteId": "origin-ui",
    "siteName": "Origin UI",
    "siteUrl": "https://originui.com",
    "originUrl": "https://originui.com/badge",
    "status": "collected",
    "description": "源自 Origin UI 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "OriginUI",
      "Badge",
      "Component"
    ],
    "componentKey": "origin-ui-badge-demo"
  },
  {
    "id": "origin-ui-breadcrumb",
    "name": "Origin UI Breadcrumb",
    "nameCn": "Origin UI Breadcrumb 交互式组件",
    "category": "component",
    "siteId": "origin-ui",
    "siteName": "Origin UI",
    "siteUrl": "https://originui.com",
    "originUrl": "https://originui.com/breadcrumb",
    "status": "collected",
    "description": "源自 Origin UI 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "OriginUI",
      "Breadcrumb",
      "Component"
    ],
    "componentKey": "origin-ui-breadcrumb-demo"
  },
  {
    "id": "origin-ui-button",
    "name": "Origin UI Button",
    "nameCn": "Origin UI Button 交互式组件",
    "category": "component",
    "siteId": "origin-ui",
    "siteName": "Origin UI",
    "siteUrl": "https://originui.com",
    "originUrl": "https://originui.com/button",
    "status": "collected",
    "description": "源自 Origin UI 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "OriginUI",
      "Button",
      "Component"
    ],
    "componentKey": "origin-ui-button-demo"
  },
  {
    "id": "origin-ui-checkbox",
    "name": "Origin UI Checkbox",
    "nameCn": "Origin UI Checkbox 交互式组件",
    "category": "component",
    "siteId": "origin-ui",
    "siteName": "Origin UI",
    "siteUrl": "https://originui.com",
    "originUrl": "https://originui.com/checkbox",
    "status": "collected",
    "description": "源自 Origin UI 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "OriginUI",
      "Checkbox",
      "Component"
    ],
    "componentKey": "origin-ui-checkbox-demo"
  },
  {
    "id": "origin-ui-collapsible",
    "name": "Origin UI Collapsible",
    "nameCn": "Origin UI Collapsible 交互式组件",
    "category": "component",
    "siteId": "origin-ui",
    "siteName": "Origin UI",
    "siteUrl": "https://originui.com",
    "originUrl": "https://originui.com/collapsible",
    "status": "collected",
    "description": "源自 Origin UI 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "OriginUI",
      "Collapsible",
      "Component"
    ],
    "componentKey": "origin-ui-collapsible-demo"
  },
  {
    "id": "origin-ui-dialog",
    "name": "Origin UI Dialog",
    "nameCn": "Origin UI Dialog 交互式组件",
    "category": "component",
    "siteId": "origin-ui",
    "siteName": "Origin UI",
    "siteUrl": "https://originui.com",
    "originUrl": "https://originui.com/dialog",
    "status": "collected",
    "description": "源自 Origin UI 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "OriginUI",
      "Dialog",
      "Component"
    ],
    "componentKey": "origin-ui-dialog-demo"
  },
  {
    "id": "origin-ui-drawer",
    "name": "Origin UI Drawer",
    "nameCn": "Origin UI Drawer 交互式组件",
    "category": "component",
    "siteId": "origin-ui",
    "siteName": "Origin UI",
    "siteUrl": "https://originui.com",
    "originUrl": "https://originui.com/drawer",
    "status": "collected",
    "description": "源自 Origin UI 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "OriginUI",
      "Drawer",
      "Component"
    ],
    "componentKey": "origin-ui-drawer-demo"
  },
  {
    "id": "origin-ui-dropdown-menu",
    "name": "Origin UI Dropdown Menu",
    "nameCn": "Origin UI Dropdown Menu 交互式组件",
    "category": "component",
    "siteId": "origin-ui",
    "siteName": "Origin UI",
    "siteUrl": "https://originui.com",
    "originUrl": "https://originui.com/dropdown-menu",
    "status": "collected",
    "description": "源自 Origin UI 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "OriginUI",
      "Dropdown",
      "Component"
    ],
    "componentKey": "origin-ui-dropdown-menu-demo"
  },
  {
    "id": "origin-ui-input",
    "name": "Origin UI Input",
    "nameCn": "Origin UI Input 交互式组件",
    "category": "component",
    "siteId": "origin-ui",
    "siteName": "Origin UI",
    "siteUrl": "https://originui.com",
    "originUrl": "https://originui.com/input",
    "status": "collected",
    "description": "源自 Origin UI 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "OriginUI",
      "Input",
      "Component"
    ],
    "componentKey": "origin-ui-input-demo"
  },
  {
    "id": "origin-ui-input-otp",
    "name": "Origin UI Input Otp",
    "nameCn": "Origin UI Input Otp 交互式组件",
    "category": "component",
    "siteId": "origin-ui",
    "siteName": "Origin UI",
    "siteUrl": "https://originui.com",
    "originUrl": "https://originui.com/input-otp",
    "status": "collected",
    "description": "源自 Origin UI 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "OriginUI",
      "Input",
      "Component"
    ],
    "componentKey": "origin-ui-input-otp-demo"
  },
  {
    "id": "origin-ui-label",
    "name": "Origin UI Label",
    "nameCn": "Origin UI Label 交互式组件",
    "category": "component",
    "siteId": "origin-ui",
    "siteName": "Origin UI",
    "siteUrl": "https://originui.com",
    "originUrl": "https://originui.com/label",
    "status": "collected",
    "description": "源自 Origin UI 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "OriginUI",
      "Label",
      "Component"
    ],
    "componentKey": "origin-ui-label-demo"
  },
  {
    "id": "origin-ui-pagination",
    "name": "Origin UI Pagination",
    "nameCn": "Origin UI Pagination 交互式组件",
    "category": "component",
    "siteId": "origin-ui",
    "siteName": "Origin UI",
    "siteUrl": "https://originui.com",
    "originUrl": "https://originui.com/pagination",
    "status": "collected",
    "description": "源自 Origin UI 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "OriginUI",
      "Pagination",
      "Component"
    ],
    "componentKey": "origin-ui-pagination-demo"
  },
  {
    "id": "origin-ui-popover",
    "name": "Origin UI Popover",
    "nameCn": "Origin UI Popover 交互式组件",
    "category": "component",
    "siteId": "origin-ui",
    "siteName": "Origin UI",
    "siteUrl": "https://originui.com",
    "originUrl": "https://originui.com/popover",
    "status": "collected",
    "description": "源自 Origin UI 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "OriginUI",
      "Popover",
      "Component"
    ],
    "componentKey": "origin-ui-popover-demo"
  },
  {
    "id": "origin-ui-progress",
    "name": "Origin UI Progress",
    "nameCn": "Origin UI Progress 交互式组件",
    "category": "component",
    "siteId": "origin-ui",
    "siteName": "Origin UI",
    "siteUrl": "https://originui.com",
    "originUrl": "https://originui.com/progress",
    "status": "collected",
    "description": "源自 Origin UI 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "OriginUI",
      "Progress",
      "Component"
    ],
    "componentKey": "origin-ui-progress-demo"
  },
  {
    "id": "origin-ui-radio-group",
    "name": "Origin UI Radio Group",
    "nameCn": "Origin UI Radio Group 交互式组件",
    "category": "component",
    "siteId": "origin-ui",
    "siteName": "Origin UI",
    "siteUrl": "https://originui.com",
    "originUrl": "https://originui.com/radio-group",
    "status": "collected",
    "description": "源自 Origin UI 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "OriginUI",
      "Radio",
      "Component"
    ],
    "componentKey": "origin-ui-radio-group-demo"
  },
  {
    "id": "origin-ui-select",
    "name": "Origin UI Select",
    "nameCn": "Origin UI Select 交互式组件",
    "category": "component",
    "siteId": "origin-ui",
    "siteName": "Origin UI",
    "siteUrl": "https://originui.com",
    "originUrl": "https://originui.com/select",
    "status": "collected",
    "description": "源自 Origin UI 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "OriginUI",
      "Select",
      "Component"
    ],
    "componentKey": "origin-ui-select-demo"
  },
  {
    "id": "origin-ui-separator",
    "name": "Origin UI Separator",
    "nameCn": "Origin UI Separator 交互式组件",
    "category": "component",
    "siteId": "origin-ui",
    "siteName": "Origin UI",
    "siteUrl": "https://originui.com",
    "originUrl": "https://originui.com/separator",
    "status": "collected",
    "description": "源自 Origin UI 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "OriginUI",
      "Separator",
      "Component"
    ],
    "componentKey": "origin-ui-separator-demo"
  },
  {
    "id": "origin-ui-sheet",
    "name": "Origin UI Sheet",
    "nameCn": "Origin UI Sheet 交互式组件",
    "category": "component",
    "siteId": "origin-ui",
    "siteName": "Origin UI",
    "siteUrl": "https://originui.com",
    "originUrl": "https://originui.com/sheet",
    "status": "collected",
    "description": "源自 Origin UI 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "OriginUI",
      "Sheet",
      "Component"
    ],
    "componentKey": "origin-ui-sheet-demo"
  },
  {
    "id": "origin-ui-skeleton",
    "name": "Origin UI Skeleton",
    "nameCn": "Origin UI Skeleton 交互式组件",
    "category": "component",
    "siteId": "origin-ui",
    "siteName": "Origin UI",
    "siteUrl": "https://originui.com",
    "originUrl": "https://originui.com/skeleton",
    "status": "collected",
    "description": "源自 Origin UI 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "OriginUI",
      "Skeleton",
      "Component"
    ],
    "componentKey": "origin-ui-skeleton-demo"
  },
  {
    "id": "origin-ui-slider",
    "name": "Origin UI Slider",
    "nameCn": "Origin UI Slider 交互式组件",
    "category": "component",
    "siteId": "origin-ui",
    "siteName": "Origin UI",
    "siteUrl": "https://originui.com",
    "originUrl": "https://originui.com/slider",
    "status": "collected",
    "description": "源自 Origin UI 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "OriginUI",
      "Slider",
      "Component"
    ],
    "componentKey": "origin-ui-slider-demo"
  },
  {
    "id": "origin-ui-switch",
    "name": "Origin UI Switch",
    "nameCn": "Origin UI Switch 交互式组件",
    "category": "component",
    "siteId": "origin-ui",
    "siteName": "Origin UI",
    "siteUrl": "https://originui.com",
    "originUrl": "https://originui.com/switch",
    "status": "collected",
    "description": "源自 Origin UI 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "OriginUI",
      "Switch",
      "Component"
    ],
    "componentKey": "origin-ui-switch-demo"
  },
  {
    "id": "origin-ui-table",
    "name": "Origin UI Table",
    "nameCn": "Origin UI Table 交互式组件",
    "category": "component",
    "siteId": "origin-ui",
    "siteName": "Origin UI",
    "siteUrl": "https://originui.com",
    "originUrl": "https://originui.com/table",
    "status": "collected",
    "description": "源自 Origin UI 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "OriginUI",
      "Table",
      "Component"
    ],
    "componentKey": "origin-ui-table-demo"
  },
  {
    "id": "origin-ui-tabs",
    "name": "Origin UI Tabs",
    "nameCn": "Origin UI Tabs 交互式组件",
    "category": "component",
    "siteId": "origin-ui",
    "siteName": "Origin UI",
    "siteUrl": "https://originui.com",
    "originUrl": "https://originui.com/tabs",
    "status": "collected",
    "description": "源自 Origin UI 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "OriginUI",
      "Tabs",
      "Component"
    ],
    "componentKey": "origin-ui-tabs-demo"
  },
  {
    "id": "origin-ui-textarea",
    "name": "Origin UI Textarea",
    "nameCn": "Origin UI Textarea 交互式组件",
    "category": "component",
    "siteId": "origin-ui",
    "siteName": "Origin UI",
    "siteUrl": "https://originui.com",
    "originUrl": "https://originui.com/textarea",
    "status": "collected",
    "description": "源自 Origin UI 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "OriginUI",
      "Textarea",
      "Component"
    ],
    "componentKey": "origin-ui-textarea-demo"
  },
  {
    "id": "origin-ui-tooltip",
    "name": "Origin UI Tooltip",
    "nameCn": "Origin UI Tooltip 交互式组件",
    "category": "component",
    "siteId": "origin-ui",
    "siteName": "Origin UI",
    "siteUrl": "https://originui.com",
    "originUrl": "https://originui.com/tooltip",
    "status": "collected",
    "description": "源自 Origin UI 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "OriginUI",
      "Tooltip",
      "Component"
    ],
    "componentKey": "origin-ui-tooltip-demo"
  },
  {
    "id": "origin-ui-pricing-table",
    "name": "Origin UI Pricing Table",
    "nameCn": "Origin UI Pricing Table 交互式组件",
    "category": "component",
    "siteId": "origin-ui",
    "siteName": "Origin UI",
    "siteUrl": "https://originui.com",
    "originUrl": "https://originui.com/pricing-table",
    "status": "collected",
    "description": "源自 Origin UI 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "OriginUI",
      "Pricing",
      "Component"
    ],
    "componentKey": "origin-ui-pricing-table-demo"
  },
  {
    "id": "origin-ui-metric-card",
    "name": "Origin UI Metric Card",
    "nameCn": "Origin UI Metric Card 交互式组件",
    "category": "component",
    "siteId": "origin-ui",
    "siteName": "Origin UI",
    "siteUrl": "https://originui.com",
    "originUrl": "https://originui.com/metric-card",
    "status": "collected",
    "description": "源自 Origin UI 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "OriginUI",
      "Metric",
      "Component"
    ],
    "componentKey": "origin-ui-metric-card-demo"
  },
  {
    "id": "origin-ui-stepper",
    "name": "Origin UI Stepper",
    "nameCn": "Origin UI Stepper 交互式组件",
    "category": "component",
    "siteId": "origin-ui",
    "siteName": "Origin UI",
    "siteUrl": "https://originui.com",
    "originUrl": "https://originui.com/stepper",
    "status": "collected",
    "description": "源自 Origin UI 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "OriginUI",
      "Stepper",
      "Component"
    ],
    "componentKey": "origin-ui-stepper-demo"
  },
  {
    "id": "origin-ui-toggle",
    "name": "Origin UI Toggle",
    "nameCn": "Origin UI Toggle 交互式组件",
    "category": "component",
    "siteId": "origin-ui",
    "siteName": "Origin UI",
    "siteUrl": "https://originui.com",
    "originUrl": "https://originui.com/toggle",
    "status": "collected",
    "description": "源自 Origin UI 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "OriginUI",
      "Toggle",
      "Component"
    ],
    "componentKey": "origin-ui-toggle-demo"
  },
  {
    "id": "kibo-table",
    "name": "Kibo UI Table",
    "nameCn": "Kibo UI Table 交互式组件",
    "category": "component",
    "siteId": "kibo",
    "siteName": "Kibo UI",
    "siteUrl": "https://www.kibo-ui.com",
    "originUrl": "https://www.kibo-ui.com/components/table",
    "status": "collected",
    "description": "源自 Kibo UI 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "KiboUI",
      "Table",
      "Component"
    ],
    "componentKey": "kibo-table-demo"
  },
  {
    "id": "kibo-calendar",
    "name": "Kibo UI Calendar",
    "nameCn": "Kibo UI Calendar 交互式组件",
    "category": "component",
    "siteId": "kibo",
    "siteName": "Kibo UI",
    "siteUrl": "https://www.kibo-ui.com",
    "originUrl": "https://www.kibo-ui.com/components/calendar",
    "status": "collected",
    "description": "源自 Kibo UI 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "KiboUI",
      "Calendar",
      "Component"
    ],
    "componentKey": "kibo-calendar-demo"
  },
  {
    "id": "kibo-video",
    "name": "Kibo UI Video",
    "nameCn": "Kibo UI Video 交互式组件",
    "category": "component",
    "siteId": "kibo",
    "siteName": "Kibo UI",
    "siteUrl": "https://www.kibo-ui.com",
    "originUrl": "https://www.kibo-ui.com/components/video",
    "status": "collected",
    "description": "源自 Kibo UI 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "KiboUI",
      "Video",
      "Component"
    ],
    "componentKey": "kibo-video-demo"
  },
  {
    "id": "kibo-command",
    "name": "Kibo UI Command",
    "nameCn": "Kibo UI Command 交互式组件",
    "category": "component",
    "siteId": "kibo",
    "siteName": "Kibo UI",
    "siteUrl": "https://www.kibo-ui.com",
    "originUrl": "https://www.kibo-ui.com/components/command",
    "status": "collected",
    "description": "源自 Kibo UI 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "KiboUI",
      "Command",
      "Component"
    ],
    "componentKey": "kibo-command-demo"
  },
  {
    "id": "kibo-combobox",
    "name": "Kibo UI Combobox",
    "nameCn": "Kibo UI Combobox 交互式组件",
    "category": "component",
    "siteId": "kibo",
    "siteName": "Kibo UI",
    "siteUrl": "https://www.kibo-ui.com",
    "originUrl": "https://www.kibo-ui.com/components/combobox",
    "status": "collected",
    "description": "源自 Kibo UI 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "KiboUI",
      "Combobox",
      "Component"
    ],
    "componentKey": "kibo-combobox-demo"
  },
  {
    "id": "kibo-dialog",
    "name": "Kibo UI Dialog",
    "nameCn": "Kibo UI Dialog 交互式组件",
    "category": "component",
    "siteId": "kibo",
    "siteName": "Kibo UI",
    "siteUrl": "https://www.kibo-ui.com",
    "originUrl": "https://www.kibo-ui.com/components/dialog",
    "status": "collected",
    "description": "源自 Kibo UI 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "KiboUI",
      "Dialog",
      "Component"
    ],
    "componentKey": "kibo-dialog-demo"
  },
  {
    "id": "kibo-drawer",
    "name": "Kibo UI Drawer",
    "nameCn": "Kibo UI Drawer 交互式组件",
    "category": "component",
    "siteId": "kibo",
    "siteName": "Kibo UI",
    "siteUrl": "https://www.kibo-ui.com",
    "originUrl": "https://www.kibo-ui.com/components/drawer",
    "status": "collected",
    "description": "源自 Kibo UI 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "KiboUI",
      "Drawer",
      "Component"
    ],
    "componentKey": "kibo-drawer-demo"
  },
  {
    "id": "kibo-empty-state",
    "name": "Kibo UI Empty State",
    "nameCn": "Kibo UI Empty State 交互式组件",
    "category": "component",
    "siteId": "kibo",
    "siteName": "Kibo UI",
    "siteUrl": "https://www.kibo-ui.com",
    "originUrl": "https://www.kibo-ui.com/components/empty-state",
    "status": "collected",
    "description": "源自 Kibo UI 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "KiboUI",
      "Empty",
      "Component"
    ],
    "componentKey": "kibo-empty-state-demo"
  },
  {
    "id": "kibo-file-upload",
    "name": "Kibo UI File Upload",
    "nameCn": "Kibo UI File Upload 交互式组件",
    "category": "component",
    "siteId": "kibo",
    "siteName": "Kibo UI",
    "siteUrl": "https://www.kibo-ui.com",
    "originUrl": "https://www.kibo-ui.com/components/file-upload",
    "status": "collected",
    "description": "源自 Kibo UI 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "KiboUI",
      "File",
      "Component"
    ],
    "componentKey": "kibo-file-upload-demo"
  },
  {
    "id": "kibo-input-otp",
    "name": "Kibo UI Input Otp",
    "nameCn": "Kibo UI Input Otp 交互式组件",
    "category": "component",
    "siteId": "kibo",
    "siteName": "Kibo UI",
    "siteUrl": "https://www.kibo-ui.com",
    "originUrl": "https://www.kibo-ui.com/components/input-otp",
    "status": "collected",
    "description": "源自 Kibo UI 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "KiboUI",
      "Input",
      "Component"
    ],
    "componentKey": "kibo-input-otp-demo"
  },
  {
    "id": "kibo-marquee",
    "name": "Kibo UI Marquee",
    "nameCn": "Kibo UI Marquee 交互式组件",
    "category": "component",
    "siteId": "kibo",
    "siteName": "Kibo UI",
    "siteUrl": "https://www.kibo-ui.com",
    "originUrl": "https://www.kibo-ui.com/components/marquee",
    "status": "collected",
    "description": "源自 Kibo UI 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "KiboUI",
      "Marquee",
      "Component"
    ],
    "componentKey": "kibo-marquee-demo"
  },
  {
    "id": "kibo-metric",
    "name": "Kibo UI Metric",
    "nameCn": "Kibo UI Metric 交互式组件",
    "category": "component",
    "siteId": "kibo",
    "siteName": "Kibo UI",
    "siteUrl": "https://www.kibo-ui.com",
    "originUrl": "https://www.kibo-ui.com/components/metric",
    "status": "collected",
    "description": "源自 Kibo UI 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "KiboUI",
      "Metric",
      "Component"
    ],
    "componentKey": "kibo-metric-demo"
  },
  {
    "id": "kibo-pagination",
    "name": "Kibo UI Pagination",
    "nameCn": "Kibo UI Pagination 交互式组件",
    "category": "component",
    "siteId": "kibo",
    "siteName": "Kibo UI",
    "siteUrl": "https://www.kibo-ui.com",
    "originUrl": "https://www.kibo-ui.com/components/pagination",
    "status": "collected",
    "description": "源自 Kibo UI 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "KiboUI",
      "Pagination",
      "Component"
    ],
    "componentKey": "kibo-pagination-demo"
  },
  {
    "id": "kibo-progress",
    "name": "Kibo UI Progress",
    "nameCn": "Kibo UI Progress 交互式组件",
    "category": "component",
    "siteId": "kibo",
    "siteName": "Kibo UI",
    "siteUrl": "https://www.kibo-ui.com",
    "originUrl": "https://www.kibo-ui.com/components/progress",
    "status": "collected",
    "description": "源自 Kibo UI 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "KiboUI",
      "Progress",
      "Component"
    ],
    "componentKey": "kibo-progress-demo"
  },
  {
    "id": "kibo-resizable",
    "name": "Kibo UI Resizable",
    "nameCn": "Kibo UI Resizable 交互式组件",
    "category": "component",
    "siteId": "kibo",
    "siteName": "Kibo UI",
    "siteUrl": "https://www.kibo-ui.com",
    "originUrl": "https://www.kibo-ui.com/components/resizable",
    "status": "collected",
    "description": "源自 Kibo UI 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "KiboUI",
      "Resizable",
      "Component"
    ],
    "componentKey": "kibo-resizable-demo"
  },
  {
    "id": "kibo-scroll-area",
    "name": "Kibo UI Scroll Area",
    "nameCn": "Kibo UI Scroll Area 交互式组件",
    "category": "component",
    "siteId": "kibo",
    "siteName": "Kibo UI",
    "siteUrl": "https://www.kibo-ui.com",
    "originUrl": "https://www.kibo-ui.com/components/scroll-area",
    "status": "collected",
    "description": "源自 Kibo UI 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "KiboUI",
      "Scroll",
      "Component"
    ],
    "componentKey": "kibo-scroll-area-demo"
  },
  {
    "id": "kibo-select",
    "name": "Kibo UI Select",
    "nameCn": "Kibo UI Select 交互式组件",
    "category": "component",
    "siteId": "kibo",
    "siteName": "Kibo UI",
    "siteUrl": "https://www.kibo-ui.com",
    "originUrl": "https://www.kibo-ui.com/components/select",
    "status": "collected",
    "description": "源自 Kibo UI 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "KiboUI",
      "Select",
      "Component"
    ],
    "componentKey": "kibo-select-demo"
  },
  {
    "id": "kibo-sheet",
    "name": "Kibo UI Sheet",
    "nameCn": "Kibo UI Sheet 交互式组件",
    "category": "component",
    "siteId": "kibo",
    "siteName": "Kibo UI",
    "siteUrl": "https://www.kibo-ui.com",
    "originUrl": "https://www.kibo-ui.com/components/sheet",
    "status": "collected",
    "description": "源自 Kibo UI 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "KiboUI",
      "Sheet",
      "Component"
    ],
    "componentKey": "kibo-sheet-demo"
  },
  {
    "id": "kibo-skeleton",
    "name": "Kibo UI Skeleton",
    "nameCn": "Kibo UI Skeleton 交互式组件",
    "category": "component",
    "siteId": "kibo",
    "siteName": "Kibo UI",
    "siteUrl": "https://www.kibo-ui.com",
    "originUrl": "https://www.kibo-ui.com/components/skeleton",
    "status": "collected",
    "description": "源自 Kibo UI 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "KiboUI",
      "Skeleton",
      "Component"
    ],
    "componentKey": "kibo-skeleton-demo"
  },
  {
    "id": "kibo-slider",
    "name": "Kibo UI Slider",
    "nameCn": "Kibo UI Slider 交互式组件",
    "category": "component",
    "siteId": "kibo",
    "siteName": "Kibo UI",
    "siteUrl": "https://www.kibo-ui.com",
    "originUrl": "https://www.kibo-ui.com/components/slider",
    "status": "collected",
    "description": "源自 Kibo UI 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "KiboUI",
      "Slider",
      "Component"
    ],
    "componentKey": "kibo-slider-demo"
  },
  {
    "id": "kibo-stat",
    "name": "Kibo UI Stat",
    "nameCn": "Kibo UI Stat 交互式组件",
    "category": "component",
    "siteId": "kibo",
    "siteName": "Kibo UI",
    "siteUrl": "https://www.kibo-ui.com",
    "originUrl": "https://www.kibo-ui.com/components/stat",
    "status": "collected",
    "description": "源自 Kibo UI 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "KiboUI",
      "Stat",
      "Component"
    ],
    "componentKey": "kibo-stat-demo"
  },
  {
    "id": "kibo-steps",
    "name": "Kibo UI Steps",
    "nameCn": "Kibo UI Steps 交互式组件",
    "category": "component",
    "siteId": "kibo",
    "siteName": "Kibo UI",
    "siteUrl": "https://www.kibo-ui.com",
    "originUrl": "https://www.kibo-ui.com/components/steps",
    "status": "collected",
    "description": "源自 Kibo UI 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "KiboUI",
      "Steps",
      "Component"
    ],
    "componentKey": "kibo-steps-demo"
  },
  {
    "id": "kibo-switch",
    "name": "Kibo UI Switch",
    "nameCn": "Kibo UI Switch 交互式组件",
    "category": "component",
    "siteId": "kibo",
    "siteName": "Kibo UI",
    "siteUrl": "https://www.kibo-ui.com",
    "originUrl": "https://www.kibo-ui.com/components/switch",
    "status": "collected",
    "description": "源自 Kibo UI 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "KiboUI",
      "Switch",
      "Component"
    ],
    "componentKey": "kibo-switch-demo"
  },
  {
    "id": "kibo-tabs",
    "name": "Kibo UI Tabs",
    "nameCn": "Kibo UI Tabs 交互式组件",
    "category": "component",
    "siteId": "kibo",
    "siteName": "Kibo UI",
    "siteUrl": "https://www.kibo-ui.com",
    "originUrl": "https://www.kibo-ui.com/components/tabs",
    "status": "collected",
    "description": "源自 Kibo UI 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "KiboUI",
      "Tabs",
      "Component"
    ],
    "componentKey": "kibo-tabs-demo"
  },
  {
    "id": "kibo-tag",
    "name": "Kibo UI Tag",
    "nameCn": "Kibo UI Tag 交互式组件",
    "category": "component",
    "siteId": "kibo",
    "siteName": "Kibo UI",
    "siteUrl": "https://www.kibo-ui.com",
    "originUrl": "https://www.kibo-ui.com/components/tag",
    "status": "collected",
    "description": "源自 Kibo UI 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "KiboUI",
      "Tag",
      "Component"
    ],
    "componentKey": "kibo-tag-demo"
  },
  {
    "id": "kibo-tooltip",
    "name": "Kibo UI Tooltip",
    "nameCn": "Kibo UI Tooltip 交互式组件",
    "category": "component",
    "siteId": "kibo",
    "siteName": "Kibo UI",
    "siteUrl": "https://www.kibo-ui.com",
    "originUrl": "https://www.kibo-ui.com/components/tooltip",
    "status": "collected",
    "description": "源自 Kibo UI 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "KiboUI",
      "Tooltip",
      "Component"
    ],
    "componentKey": "kibo-tooltip-demo"
  },
  {
    "id": "reui-event-calendar",
    "name": "ReUI Event Calendar",
    "nameCn": "ReUI Event Calendar 交互式组件",
    "category": "component",
    "siteId": "reui",
    "siteName": "ReUI",
    "siteUrl": "https://reui.io",
    "originUrl": "https://reui.io/components/event-calendar",
    "status": "collected",
    "description": "源自 ReUI 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "ReUI",
      "Event",
      "Component"
    ],
    "componentKey": "reui-event-calendar-demo"
  },
  {
    "id": "reui-gantt",
    "name": "ReUI Gantt",
    "nameCn": "ReUI Gantt 交互式组件",
    "category": "component",
    "siteId": "reui",
    "siteName": "ReUI",
    "siteUrl": "https://reui.io",
    "originUrl": "https://reui.io/components/gantt",
    "status": "collected",
    "description": "源自 ReUI 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "ReUI",
      "Gantt",
      "Component"
    ],
    "componentKey": "reui-gantt-demo"
  },
  {
    "id": "reui-cascader",
    "name": "ReUI Cascader",
    "nameCn": "ReUI Cascader 交互式组件",
    "category": "component",
    "siteId": "reui",
    "siteName": "ReUI",
    "siteUrl": "https://reui.io",
    "originUrl": "https://reui.io/components/cascader",
    "status": "collected",
    "description": "源自 ReUI 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "ReUI",
      "Cascader",
      "Component"
    ],
    "componentKey": "reui-cascader-demo"
  },
  {
    "id": "reui-filters",
    "name": "ReUI Filters",
    "nameCn": "ReUI Filters 交互式组件",
    "category": "component",
    "siteId": "reui",
    "siteName": "ReUI",
    "siteUrl": "https://reui.io",
    "originUrl": "https://reui.io/components/filters",
    "status": "collected",
    "description": "源自 ReUI 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "ReUI",
      "Filters",
      "Component"
    ],
    "componentKey": "reui-filters-demo"
  },
  {
    "id": "reui-kanban",
    "name": "ReUI Kanban",
    "nameCn": "ReUI Kanban 交互式组件",
    "category": "component",
    "siteId": "reui",
    "siteName": "ReUI",
    "siteUrl": "https://reui.io",
    "originUrl": "https://reui.io/components/kanban",
    "status": "collected",
    "description": "源自 ReUI 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "ReUI",
      "Kanban",
      "Component"
    ],
    "componentKey": "reui-kanban-demo"
  },
  {
    "id": "reui-chart",
    "name": "ReUI Chart",
    "nameCn": "ReUI Chart 交互式组件",
    "category": "component",
    "siteId": "reui",
    "siteName": "ReUI",
    "siteUrl": "https://reui.io",
    "originUrl": "https://reui.io/components/chart",
    "status": "collected",
    "description": "源自 ReUI 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "ReUI",
      "Chart",
      "Component"
    ],
    "componentKey": "reui-chart-demo"
  },
  {
    "id": "reui-accordion",
    "name": "ReUI Accordion",
    "nameCn": "ReUI Accordion 交互式组件",
    "category": "component",
    "siteId": "reui",
    "siteName": "ReUI",
    "siteUrl": "https://reui.io",
    "originUrl": "https://reui.io/components/accordion",
    "status": "collected",
    "description": "源自 ReUI 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "ReUI",
      "Accordion",
      "Component"
    ],
    "componentKey": "reui-accordion-demo"
  },
  {
    "id": "reui-alert",
    "name": "ReUI Alert",
    "nameCn": "ReUI Alert 交互式组件",
    "category": "component",
    "siteId": "reui",
    "siteName": "ReUI",
    "siteUrl": "https://reui.io",
    "originUrl": "https://reui.io/components/alert",
    "status": "collected",
    "description": "源自 ReUI 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "ReUI",
      "Alert",
      "Component"
    ],
    "componentKey": "reui-alert-demo"
  },
  {
    "id": "reui-alert-dialog",
    "name": "ReUI Alert Dialog",
    "nameCn": "ReUI Alert Dialog 交互式组件",
    "category": "component",
    "siteId": "reui",
    "siteName": "ReUI",
    "siteUrl": "https://reui.io",
    "originUrl": "https://reui.io/components/alert-dialog",
    "status": "collected",
    "description": "源自 ReUI 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "ReUI",
      "Alert",
      "Component"
    ],
    "componentKey": "reui-alert-dialog-demo"
  },
  {
    "id": "reui-aspect-ratio",
    "name": "ReUI Aspect Ratio",
    "nameCn": "ReUI Aspect Ratio 交互式组件",
    "category": "component",
    "siteId": "reui",
    "siteName": "ReUI",
    "siteUrl": "https://reui.io",
    "originUrl": "https://reui.io/components/aspect-ratio",
    "status": "collected",
    "description": "源自 ReUI 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "ReUI",
      "Aspect",
      "Component"
    ],
    "componentKey": "reui-aspect-ratio-demo"
  },
  {
    "id": "reui-attachment",
    "name": "ReUI Attachment",
    "nameCn": "ReUI Attachment 交互式组件",
    "category": "component",
    "siteId": "reui",
    "siteName": "ReUI",
    "siteUrl": "https://reui.io",
    "originUrl": "https://reui.io/components/attachment",
    "status": "collected",
    "description": "源自 ReUI 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "ReUI",
      "Attachment",
      "Component"
    ],
    "componentKey": "reui-attachment-demo"
  },
  {
    "id": "reui-autocomplete",
    "name": "ReUI Autocomplete",
    "nameCn": "ReUI Autocomplete 交互式组件",
    "category": "component",
    "siteId": "reui",
    "siteName": "ReUI",
    "siteUrl": "https://reui.io",
    "originUrl": "https://reui.io/components/autocomplete",
    "status": "collected",
    "description": "源自 ReUI 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "ReUI",
      "Autocomplete",
      "Component"
    ],
    "componentKey": "reui-autocomplete-demo"
  },
  {
    "id": "reui-avatar",
    "name": "ReUI Avatar",
    "nameCn": "ReUI Avatar 交互式组件",
    "category": "component",
    "siteId": "reui",
    "siteName": "ReUI",
    "siteUrl": "https://reui.io",
    "originUrl": "https://reui.io/components/avatar",
    "status": "collected",
    "description": "源自 ReUI 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "ReUI",
      "Avatar",
      "Component"
    ],
    "componentKey": "reui-avatar-demo"
  },
  {
    "id": "reui-badge",
    "name": "ReUI Badge",
    "nameCn": "ReUI Badge 交互式组件",
    "category": "component",
    "siteId": "reui",
    "siteName": "ReUI",
    "siteUrl": "https://reui.io",
    "originUrl": "https://reui.io/components/badge",
    "status": "collected",
    "description": "源自 ReUI 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "ReUI",
      "Badge",
      "Component"
    ],
    "componentKey": "reui-badge-demo"
  },
  {
    "id": "reui-breadcrumb",
    "name": "ReUI Breadcrumb",
    "nameCn": "ReUI Breadcrumb 交互式组件",
    "category": "component",
    "siteId": "reui",
    "siteName": "ReUI",
    "siteUrl": "https://reui.io",
    "originUrl": "https://reui.io/components/breadcrumb",
    "status": "collected",
    "description": "源自 ReUI 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "ReUI",
      "Breadcrumb",
      "Component"
    ],
    "componentKey": "reui-breadcrumb-demo"
  },
  {
    "id": "reui-bubble",
    "name": "ReUI Bubble",
    "nameCn": "ReUI Bubble 交互式组件",
    "category": "component",
    "siteId": "reui",
    "siteName": "ReUI",
    "siteUrl": "https://reui.io",
    "originUrl": "https://reui.io/components/bubble",
    "status": "collected",
    "description": "源自 ReUI 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "ReUI",
      "Bubble",
      "Component"
    ],
    "componentKey": "reui-bubble-demo"
  },
  {
    "id": "reui-button",
    "name": "ReUI Button",
    "nameCn": "ReUI Button 交互式组件",
    "category": "component",
    "siteId": "reui",
    "siteName": "ReUI",
    "siteUrl": "https://reui.io",
    "originUrl": "https://reui.io/components/button",
    "status": "collected",
    "description": "源自 ReUI 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "ReUI",
      "Button",
      "Component"
    ],
    "componentKey": "reui-button-demo"
  },
  {
    "id": "reui-button-group",
    "name": "ReUI Button Group",
    "nameCn": "ReUI Button Group 交互式组件",
    "category": "component",
    "siteId": "reui",
    "siteName": "ReUI",
    "siteUrl": "https://reui.io",
    "originUrl": "https://reui.io/components/button-group",
    "status": "collected",
    "description": "源自 ReUI 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "ReUI",
      "Button",
      "Component"
    ],
    "componentKey": "reui-button-group-demo"
  },
  {
    "id": "reui-calendar",
    "name": "ReUI Calendar",
    "nameCn": "ReUI Calendar 交互式组件",
    "category": "component",
    "siteId": "reui",
    "siteName": "ReUI",
    "siteUrl": "https://reui.io",
    "originUrl": "https://reui.io/components/calendar",
    "status": "collected",
    "description": "源自 ReUI 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "ReUI",
      "Calendar",
      "Component"
    ],
    "componentKey": "reui-calendar-demo"
  },
  {
    "id": "reui-card",
    "name": "ReUI Card",
    "nameCn": "ReUI Card 交互式组件",
    "category": "component",
    "siteId": "reui",
    "siteName": "ReUI",
    "siteUrl": "https://reui.io",
    "originUrl": "https://reui.io/components/card",
    "status": "collected",
    "description": "源自 ReUI 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "ReUI",
      "Card",
      "Component"
    ],
    "componentKey": "reui-card-demo"
  },
  {
    "id": "reui-carousel",
    "name": "ReUI Carousel",
    "nameCn": "ReUI Carousel 交互式组件",
    "category": "component",
    "siteId": "reui",
    "siteName": "ReUI",
    "siteUrl": "https://reui.io",
    "originUrl": "https://reui.io/components/carousel",
    "status": "collected",
    "description": "源自 ReUI 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "ReUI",
      "Carousel",
      "Component"
    ],
    "componentKey": "reui-carousel-demo"
  },
  {
    "id": "reui-checkbox",
    "name": "ReUI Checkbox",
    "nameCn": "ReUI Checkbox 交互式组件",
    "category": "component",
    "siteId": "reui",
    "siteName": "ReUI",
    "siteUrl": "https://reui.io",
    "originUrl": "https://reui.io/components/checkbox",
    "status": "collected",
    "description": "源自 ReUI 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "ReUI",
      "Checkbox",
      "Component"
    ],
    "componentKey": "reui-checkbox-demo"
  },
  {
    "id": "reui-code-block",
    "name": "ReUI Code Block",
    "nameCn": "ReUI Code Block 交互式组件",
    "category": "component",
    "siteId": "reui",
    "siteName": "ReUI",
    "siteUrl": "https://reui.io",
    "originUrl": "https://reui.io/components/code-block",
    "status": "collected",
    "description": "源自 ReUI 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "ReUI",
      "Code",
      "Component"
    ],
    "componentKey": "reui-code-block-demo"
  },
  {
    "id": "reui-collapsible",
    "name": "ReUI Collapsible",
    "nameCn": "ReUI Collapsible 交互式组件",
    "category": "component",
    "siteId": "reui",
    "siteName": "ReUI",
    "siteUrl": "https://reui.io",
    "originUrl": "https://reui.io/components/collapsible",
    "status": "collected",
    "description": "源自 ReUI 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "ReUI",
      "Collapsible",
      "Component"
    ],
    "componentKey": "reui-collapsible-demo"
  },
  {
    "id": "reui-combobox",
    "name": "ReUI Combobox",
    "nameCn": "ReUI Combobox 交互式组件",
    "category": "component",
    "siteId": "reui",
    "siteName": "ReUI",
    "siteUrl": "https://reui.io",
    "originUrl": "https://reui.io/components/combobox",
    "status": "collected",
    "description": "源自 ReUI 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "ReUI",
      "Combobox",
      "Component"
    ],
    "componentKey": "reui-combobox-demo"
  },
  {
    "id": "reui-command",
    "name": "ReUI Command",
    "nameCn": "ReUI Command 交互式组件",
    "category": "component",
    "siteId": "reui",
    "siteName": "ReUI",
    "siteUrl": "https://reui.io",
    "originUrl": "https://reui.io/components/command",
    "status": "collected",
    "description": "源自 ReUI 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "ReUI",
      "Command",
      "Component"
    ],
    "componentKey": "reui-command-demo"
  },
  {
    "id": "reui-context-menu",
    "name": "ReUI Context Menu",
    "nameCn": "ReUI Context Menu 交互式组件",
    "category": "component",
    "siteId": "reui",
    "siteName": "ReUI",
    "siteUrl": "https://reui.io",
    "originUrl": "https://reui.io/components/context-menu",
    "status": "collected",
    "description": "源自 ReUI 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "ReUI",
      "Context",
      "Component"
    ],
    "componentKey": "reui-context-menu-demo"
  },
  {
    "id": "reui-date-selector",
    "name": "ReUI Date Selector",
    "nameCn": "ReUI Date Selector 交互式组件",
    "category": "component",
    "siteId": "reui",
    "siteName": "ReUI",
    "siteUrl": "https://reui.io",
    "originUrl": "https://reui.io/components/date-selector",
    "status": "collected",
    "description": "源自 ReUI 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "ReUI",
      "Date",
      "Component"
    ],
    "componentKey": "reui-date-selector-demo"
  },
  {
    "id": "reui-dialog",
    "name": "ReUI Dialog",
    "nameCn": "ReUI Dialog 交互式组件",
    "category": "component",
    "siteId": "reui",
    "siteName": "ReUI",
    "siteUrl": "https://reui.io",
    "originUrl": "https://reui.io/components/dialog",
    "status": "collected",
    "description": "源自 ReUI 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "ReUI",
      "Dialog",
      "Component"
    ],
    "componentKey": "reui-dialog-demo"
  },
  {
    "id": "reui-drawer",
    "name": "ReUI Drawer",
    "nameCn": "ReUI Drawer 交互式组件",
    "category": "component",
    "siteId": "reui",
    "siteName": "ReUI",
    "siteUrl": "https://reui.io",
    "originUrl": "https://reui.io/components/drawer",
    "status": "collected",
    "description": "源自 ReUI 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "ReUI",
      "Drawer",
      "Component"
    ],
    "componentKey": "reui-drawer-demo"
  },
  {
    "id": "reui-dropdown-menu",
    "name": "ReUI Dropdown Menu",
    "nameCn": "ReUI Dropdown Menu 交互式组件",
    "category": "component",
    "siteId": "reui",
    "siteName": "ReUI",
    "siteUrl": "https://reui.io",
    "originUrl": "https://reui.io/components/dropdown-menu",
    "status": "collected",
    "description": "源自 ReUI 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "ReUI",
      "Dropdown",
      "Component"
    ],
    "componentKey": "reui-dropdown-menu-demo"
  },
  {
    "id": "reui-empty",
    "name": "ReUI Empty",
    "nameCn": "ReUI Empty 交互式组件",
    "category": "component",
    "siteId": "reui",
    "siteName": "ReUI",
    "siteUrl": "https://reui.io",
    "originUrl": "https://reui.io/components/empty",
    "status": "collected",
    "description": "源自 ReUI 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "ReUI",
      "Empty",
      "Component"
    ],
    "componentKey": "reui-empty-demo"
  },
  {
    "id": "reui-field",
    "name": "ReUI Field",
    "nameCn": "ReUI Field 交互式组件",
    "category": "component",
    "siteId": "reui",
    "siteName": "ReUI",
    "siteUrl": "https://reui.io",
    "originUrl": "https://reui.io/components/field",
    "status": "collected",
    "description": "源自 ReUI 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "ReUI",
      "Field",
      "Component"
    ],
    "componentKey": "reui-field-demo"
  },
  {
    "id": "reui-frame",
    "name": "ReUI Frame",
    "nameCn": "ReUI Frame 交互式组件",
    "category": "component",
    "siteId": "reui",
    "siteName": "ReUI",
    "siteUrl": "https://reui.io",
    "originUrl": "https://reui.io/components/frame",
    "status": "collected",
    "description": "源自 ReUI 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "ReUI",
      "Frame",
      "Component"
    ],
    "componentKey": "reui-frame-demo"
  },
  {
    "id": "reui-hover-card",
    "name": "ReUI Hover Card",
    "nameCn": "ReUI Hover Card 交互式组件",
    "category": "component",
    "siteId": "reui",
    "siteName": "ReUI",
    "siteUrl": "https://reui.io",
    "originUrl": "https://reui.io/components/hover-card",
    "status": "collected",
    "description": "源自 ReUI 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "ReUI",
      "Hover",
      "Component"
    ],
    "componentKey": "reui-hover-card-demo"
  },
  {
    "id": "reui-icon-stack",
    "name": "ReUI Icon Stack",
    "nameCn": "ReUI Icon Stack 交互式组件",
    "category": "component",
    "siteId": "reui",
    "siteName": "ReUI",
    "siteUrl": "https://reui.io",
    "originUrl": "https://reui.io/components/icon-stack",
    "status": "collected",
    "description": "源自 ReUI 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "ReUI",
      "Icon",
      "Component"
    ],
    "componentKey": "reui-icon-stack-demo"
  },
  {
    "id": "reui-icon-tile",
    "name": "ReUI Icon Tile",
    "nameCn": "ReUI Icon Tile 交互式组件",
    "category": "component",
    "siteId": "reui",
    "siteName": "ReUI",
    "siteUrl": "https://reui.io",
    "originUrl": "https://reui.io/components/icon-tile",
    "status": "collected",
    "description": "源自 ReUI 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "ReUI",
      "Icon",
      "Component"
    ],
    "componentKey": "reui-icon-tile-demo"
  },
  {
    "id": "reui-input",
    "name": "ReUI Input",
    "nameCn": "ReUI Input 交互式组件",
    "category": "component",
    "siteId": "reui",
    "siteName": "ReUI",
    "siteUrl": "https://reui.io",
    "originUrl": "https://reui.io/components/input",
    "status": "collected",
    "description": "源自 ReUI 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "ReUI",
      "Input",
      "Component"
    ],
    "componentKey": "reui-input-demo"
  },
  {
    "id": "reui-input-group",
    "name": "ReUI Input Group",
    "nameCn": "ReUI Input Group 交互式组件",
    "category": "component",
    "siteId": "reui",
    "siteName": "ReUI",
    "siteUrl": "https://reui.io",
    "originUrl": "https://reui.io/components/input-group",
    "status": "collected",
    "description": "源自 ReUI 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "ReUI",
      "Input",
      "Component"
    ],
    "componentKey": "reui-input-group-demo"
  },
  {
    "id": "reui-input-otp",
    "name": "ReUI Input Otp",
    "nameCn": "ReUI Input Otp 交互式组件",
    "category": "component",
    "siteId": "reui",
    "siteName": "ReUI",
    "siteUrl": "https://reui.io",
    "originUrl": "https://reui.io/components/input-otp",
    "status": "collected",
    "description": "源自 ReUI 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "ReUI",
      "Input",
      "Component"
    ],
    "componentKey": "reui-input-otp-demo"
  },
  {
    "id": "reui-item",
    "name": "ReUI Item",
    "nameCn": "ReUI Item 交互式组件",
    "category": "component",
    "siteId": "reui",
    "siteName": "ReUI",
    "siteUrl": "https://reui.io",
    "originUrl": "https://reui.io/components/item",
    "status": "collected",
    "description": "源自 ReUI 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "ReUI",
      "Item",
      "Component"
    ],
    "componentKey": "reui-item-demo"
  },
  {
    "id": "reui-kbd",
    "name": "ReUI Kbd",
    "nameCn": "ReUI Kbd 交互式组件",
    "category": "component",
    "siteId": "reui",
    "siteName": "ReUI",
    "siteUrl": "https://reui.io",
    "originUrl": "https://reui.io/components/kbd",
    "status": "collected",
    "description": "源自 ReUI 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "ReUI",
      "Kbd",
      "Component"
    ],
    "componentKey": "reui-kbd-demo"
  },
  {
    "id": "reui-label",
    "name": "ReUI Label",
    "nameCn": "ReUI Label 交互式组件",
    "category": "component",
    "siteId": "reui",
    "siteName": "ReUI",
    "siteUrl": "https://reui.io",
    "originUrl": "https://reui.io/components/label",
    "status": "collected",
    "description": "源自 ReUI 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "ReUI",
      "Label",
      "Component"
    ],
    "componentKey": "reui-label-demo"
  },
  {
    "id": "reui-marker",
    "name": "ReUI Marker",
    "nameCn": "ReUI Marker 交互式组件",
    "category": "component",
    "siteId": "reui",
    "siteName": "ReUI",
    "siteUrl": "https://reui.io",
    "originUrl": "https://reui.io/components/marker",
    "status": "collected",
    "description": "源自 ReUI 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "ReUI",
      "Marker",
      "Component"
    ],
    "componentKey": "reui-marker-demo"
  },
  {
    "id": "reui-menubar",
    "name": "ReUI Menubar",
    "nameCn": "ReUI Menubar 交互式组件",
    "category": "component",
    "siteId": "reui",
    "siteName": "ReUI",
    "siteUrl": "https://reui.io",
    "originUrl": "https://reui.io/components/menubar",
    "status": "collected",
    "description": "源自 ReUI 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "ReUI",
      "Menubar",
      "Component"
    ],
    "componentKey": "reui-menubar-demo"
  },
  {
    "id": "reui-message",
    "name": "ReUI Message",
    "nameCn": "ReUI Message 交互式组件",
    "category": "component",
    "siteId": "reui",
    "siteName": "ReUI",
    "siteUrl": "https://reui.io",
    "originUrl": "https://reui.io/components/message",
    "status": "collected",
    "description": "源自 ReUI 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "ReUI",
      "Message",
      "Component"
    ],
    "componentKey": "reui-message-demo"
  },
  {
    "id": "reui-message-scroller",
    "name": "ReUI Message Scroller",
    "nameCn": "ReUI Message Scroller 交互式组件",
    "category": "component",
    "siteId": "reui",
    "siteName": "ReUI",
    "siteUrl": "https://reui.io",
    "originUrl": "https://reui.io/components/message-scroller",
    "status": "collected",
    "description": "源自 ReUI 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "ReUI",
      "Message",
      "Component"
    ],
    "componentKey": "reui-message-scroller-demo"
  },
  {
    "id": "reui-native-select",
    "name": "ReUI Native Select",
    "nameCn": "ReUI Native Select 交互式组件",
    "category": "component",
    "siteId": "reui",
    "siteName": "ReUI",
    "siteUrl": "https://reui.io",
    "originUrl": "https://reui.io/components/native-select",
    "status": "collected",
    "description": "源自 ReUI 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "ReUI",
      "Native",
      "Component"
    ],
    "componentKey": "reui-native-select-demo"
  },
  {
    "id": "reui-navigation-menu",
    "name": "ReUI Navigation Menu",
    "nameCn": "ReUI Navigation Menu 交互式组件",
    "category": "component",
    "siteId": "reui",
    "siteName": "ReUI",
    "siteUrl": "https://reui.io",
    "originUrl": "https://reui.io/components/navigation-menu",
    "status": "collected",
    "description": "源自 ReUI 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "ReUI",
      "Navigation",
      "Component"
    ],
    "componentKey": "reui-navigation-menu-demo"
  },
  {
    "id": "reui-number-field",
    "name": "ReUI Number Field",
    "nameCn": "ReUI Number Field 交互式组件",
    "category": "component",
    "siteId": "reui",
    "siteName": "ReUI",
    "siteUrl": "https://reui.io",
    "originUrl": "https://reui.io/components/number-field",
    "status": "collected",
    "description": "源自 ReUI 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "ReUI",
      "Number",
      "Component"
    ],
    "componentKey": "reui-number-field-demo"
  },
  {
    "id": "reui-pagination",
    "name": "ReUI Pagination",
    "nameCn": "ReUI Pagination 交互式组件",
    "category": "component",
    "siteId": "reui",
    "siteName": "ReUI",
    "siteUrl": "https://reui.io",
    "originUrl": "https://reui.io/components/pagination",
    "status": "collected",
    "description": "源自 ReUI 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "ReUI",
      "Pagination",
      "Component"
    ],
    "componentKey": "reui-pagination-demo"
  },
  {
    "id": "reui-phone-input",
    "name": "ReUI Phone Input",
    "nameCn": "ReUI Phone Input 交互式组件",
    "category": "component",
    "siteId": "reui",
    "siteName": "ReUI",
    "siteUrl": "https://reui.io",
    "originUrl": "https://reui.io/components/phone-input",
    "status": "collected",
    "description": "源自 ReUI 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "ReUI",
      "Phone",
      "Component"
    ],
    "componentKey": "reui-phone-input-demo"
  },
  {
    "id": "reui-popover",
    "name": "ReUI Popover",
    "nameCn": "ReUI Popover 交互式组件",
    "category": "component",
    "siteId": "reui",
    "siteName": "ReUI",
    "siteUrl": "https://reui.io",
    "originUrl": "https://reui.io/components/popover",
    "status": "collected",
    "description": "源自 ReUI 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "ReUI",
      "Popover",
      "Component"
    ],
    "componentKey": "reui-popover-demo"
  },
  {
    "id": "reui-progress",
    "name": "ReUI Progress",
    "nameCn": "ReUI Progress 交互式组件",
    "category": "component",
    "siteId": "reui",
    "siteName": "ReUI",
    "siteUrl": "https://reui.io",
    "originUrl": "https://reui.io/components/progress",
    "status": "collected",
    "description": "源自 ReUI 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "ReUI",
      "Progress",
      "Component"
    ],
    "componentKey": "reui-progress-demo"
  },
  {
    "id": "reui-questionnaire",
    "name": "ReUI Questionnaire",
    "nameCn": "ReUI Questionnaire 交互式组件",
    "category": "component",
    "siteId": "reui",
    "siteName": "ReUI",
    "siteUrl": "https://reui.io",
    "originUrl": "https://reui.io/components/questionnaire",
    "status": "collected",
    "description": "源自 ReUI 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "ReUI",
      "Questionnaire",
      "Component"
    ],
    "componentKey": "reui-questionnaire-demo"
  },
  {
    "id": "reui-radio-group",
    "name": "ReUI Radio Group",
    "nameCn": "ReUI Radio Group 交互式组件",
    "category": "component",
    "siteId": "reui",
    "siteName": "ReUI",
    "siteUrl": "https://reui.io",
    "originUrl": "https://reui.io/components/radio-group",
    "status": "collected",
    "description": "源自 ReUI 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "ReUI",
      "Radio",
      "Component"
    ],
    "componentKey": "reui-radio-group-demo"
  },
  {
    "id": "reui-rating",
    "name": "ReUI Rating",
    "nameCn": "ReUI Rating 交互式组件",
    "category": "component",
    "siteId": "reui",
    "siteName": "ReUI",
    "siteUrl": "https://reui.io",
    "originUrl": "https://reui.io/components/rating",
    "status": "collected",
    "description": "源自 ReUI 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "ReUI",
      "Rating",
      "Component"
    ],
    "componentKey": "reui-rating-demo"
  },
  {
    "id": "reui-resizable",
    "name": "ReUI Resizable",
    "nameCn": "ReUI Resizable 交互式组件",
    "category": "component",
    "siteId": "reui",
    "siteName": "ReUI",
    "siteUrl": "https://reui.io",
    "originUrl": "https://reui.io/components/resizable",
    "status": "collected",
    "description": "源自 ReUI 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "ReUI",
      "Resizable",
      "Component"
    ],
    "componentKey": "reui-resizable-demo"
  },
  {
    "id": "reui-scroll-area",
    "name": "ReUI Scroll Area",
    "nameCn": "ReUI Scroll Area 交互式组件",
    "category": "component",
    "siteId": "reui",
    "siteName": "ReUI",
    "siteUrl": "https://reui.io",
    "originUrl": "https://reui.io/components/scroll-area",
    "status": "collected",
    "description": "源自 ReUI 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "ReUI",
      "Scroll",
      "Component"
    ],
    "componentKey": "reui-scroll-area-demo"
  },
  {
    "id": "reui-scrollspy",
    "name": "ReUI Scrollspy",
    "nameCn": "ReUI Scrollspy 交互式组件",
    "category": "component",
    "siteId": "reui",
    "siteName": "ReUI",
    "siteUrl": "https://reui.io",
    "originUrl": "https://reui.io/components/scrollspy",
    "status": "collected",
    "description": "源自 ReUI 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "ReUI",
      "Scrollspy",
      "Component"
    ],
    "componentKey": "reui-scrollspy-demo"
  },
  {
    "id": "reui-select",
    "name": "ReUI Select",
    "nameCn": "ReUI Select 交互式组件",
    "category": "component",
    "siteId": "reui",
    "siteName": "ReUI",
    "siteUrl": "https://reui.io",
    "originUrl": "https://reui.io/components/select",
    "status": "collected",
    "description": "源自 ReUI 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "ReUI",
      "Select",
      "Component"
    ],
    "componentKey": "reui-select-demo"
  },
  {
    "id": "reui-separator",
    "name": "ReUI Separator",
    "nameCn": "ReUI Separator 交互式组件",
    "category": "component",
    "siteId": "reui",
    "siteName": "ReUI",
    "siteUrl": "https://reui.io",
    "originUrl": "https://reui.io/components/separator",
    "status": "collected",
    "description": "源自 ReUI 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "ReUI",
      "Separator",
      "Component"
    ],
    "componentKey": "reui-separator-demo"
  },
  {
    "id": "reui-sheet",
    "name": "ReUI Sheet",
    "nameCn": "ReUI Sheet 交互式组件",
    "category": "component",
    "siteId": "reui",
    "siteName": "ReUI",
    "siteUrl": "https://reui.io",
    "originUrl": "https://reui.io/components/sheet",
    "status": "collected",
    "description": "源自 ReUI 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "ReUI",
      "Sheet",
      "Component"
    ],
    "componentKey": "reui-sheet-demo"
  },
  {
    "id": "reui-sidebar",
    "name": "ReUI Sidebar",
    "nameCn": "ReUI Sidebar 交互式组件",
    "category": "component",
    "siteId": "reui",
    "siteName": "ReUI",
    "siteUrl": "https://reui.io",
    "originUrl": "https://reui.io/components/sidebar",
    "status": "collected",
    "description": "源自 ReUI 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "ReUI",
      "Sidebar",
      "Component"
    ],
    "componentKey": "reui-sidebar-demo"
  },
  {
    "id": "reui-signature-pad",
    "name": "ReUI Signature Pad",
    "nameCn": "ReUI Signature Pad 交互式组件",
    "category": "component",
    "siteId": "reui",
    "siteName": "ReUI",
    "siteUrl": "https://reui.io",
    "originUrl": "https://reui.io/components/signature-pad",
    "status": "collected",
    "description": "源自 ReUI 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "ReUI",
      "Signature",
      "Component"
    ],
    "componentKey": "reui-signature-pad-demo"
  },
  {
    "id": "reui-skeleton",
    "name": "ReUI Skeleton",
    "nameCn": "ReUI Skeleton 交互式组件",
    "category": "component",
    "siteId": "reui",
    "siteName": "ReUI",
    "siteUrl": "https://reui.io",
    "originUrl": "https://reui.io/components/skeleton",
    "status": "collected",
    "description": "源自 ReUI 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "ReUI",
      "Skeleton",
      "Component"
    ],
    "componentKey": "reui-skeleton-demo"
  },
  {
    "id": "reui-slider",
    "name": "ReUI Slider",
    "nameCn": "ReUI Slider 交互式组件",
    "category": "component",
    "siteId": "reui",
    "siteName": "ReUI",
    "siteUrl": "https://reui.io",
    "originUrl": "https://reui.io/components/slider",
    "status": "collected",
    "description": "源自 ReUI 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "ReUI",
      "Slider",
      "Component"
    ],
    "componentKey": "reui-slider-demo"
  },
  {
    "id": "reui-sonner",
    "name": "ReUI Sonner",
    "nameCn": "ReUI Sonner 交互式组件",
    "category": "component",
    "siteId": "reui",
    "siteName": "ReUI",
    "siteUrl": "https://reui.io",
    "originUrl": "https://reui.io/components/sonner",
    "status": "collected",
    "description": "源自 ReUI 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "ReUI",
      "Sonner",
      "Component"
    ],
    "componentKey": "reui-sonner-demo"
  },
  {
    "id": "reui-sortable",
    "name": "ReUI Sortable",
    "nameCn": "ReUI Sortable 交互式组件",
    "category": "component",
    "siteId": "reui",
    "siteName": "ReUI",
    "siteUrl": "https://reui.io",
    "originUrl": "https://reui.io/components/sortable",
    "status": "collected",
    "description": "源自 ReUI 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "ReUI",
      "Sortable",
      "Component"
    ],
    "componentKey": "reui-sortable-demo"
  },
  {
    "id": "reui-spinner",
    "name": "ReUI Spinner",
    "nameCn": "ReUI Spinner 交互式组件",
    "category": "component",
    "siteId": "reui",
    "siteName": "ReUI",
    "siteUrl": "https://reui.io",
    "originUrl": "https://reui.io/components/spinner",
    "status": "collected",
    "description": "源自 ReUI 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "ReUI",
      "Spinner",
      "Component"
    ],
    "componentKey": "reui-spinner-demo"
  },
  {
    "id": "reui-stepper",
    "name": "ReUI Stepper",
    "nameCn": "ReUI Stepper 交互式组件",
    "category": "component",
    "siteId": "reui",
    "siteName": "ReUI",
    "siteUrl": "https://reui.io",
    "originUrl": "https://reui.io/components/stepper",
    "status": "collected",
    "description": "源自 ReUI 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "ReUI",
      "Stepper",
      "Component"
    ],
    "componentKey": "reui-stepper-demo"
  },
  {
    "id": "reui-switch",
    "name": "ReUI Switch",
    "nameCn": "ReUI Switch 交互式组件",
    "category": "component",
    "siteId": "reui",
    "siteName": "ReUI",
    "siteUrl": "https://reui.io",
    "originUrl": "https://reui.io/components/switch",
    "status": "collected",
    "description": "源自 ReUI 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "ReUI",
      "Switch",
      "Component"
    ],
    "componentKey": "reui-switch-demo"
  },
  {
    "id": "reui-table",
    "name": "ReUI Table",
    "nameCn": "ReUI Table 交互式组件",
    "category": "component",
    "siteId": "reui",
    "siteName": "ReUI",
    "siteUrl": "https://reui.io",
    "originUrl": "https://reui.io/components/table",
    "status": "collected",
    "description": "源自 ReUI 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "ReUI",
      "Table",
      "Component"
    ],
    "componentKey": "reui-table-demo"
  },
  {
    "id": "reui-tabs",
    "name": "ReUI Tabs",
    "nameCn": "ReUI Tabs 交互式组件",
    "category": "component",
    "siteId": "reui",
    "siteName": "ReUI",
    "siteUrl": "https://reui.io",
    "originUrl": "https://reui.io/components/tabs",
    "status": "collected",
    "description": "源自 ReUI 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "ReUI",
      "Tabs",
      "Component"
    ],
    "componentKey": "reui-tabs-demo"
  },
  {
    "id": "reui-textarea",
    "name": "ReUI Textarea",
    "nameCn": "ReUI Textarea 交互式组件",
    "category": "component",
    "siteId": "reui",
    "siteName": "ReUI",
    "siteUrl": "https://reui.io",
    "originUrl": "https://reui.io/components/textarea",
    "status": "collected",
    "description": "源自 ReUI 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "ReUI",
      "Textarea",
      "Component"
    ],
    "componentKey": "reui-textarea-demo"
  },
  {
    "id": "reui-time-picker",
    "name": "ReUI Time Picker",
    "nameCn": "ReUI Time Picker 交互式组件",
    "category": "component",
    "siteId": "reui",
    "siteName": "ReUI",
    "siteUrl": "https://reui.io",
    "originUrl": "https://reui.io/components/time-picker",
    "status": "collected",
    "description": "源自 ReUI 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "ReUI",
      "Time",
      "Component"
    ],
    "componentKey": "reui-time-picker-demo"
  },
  {
    "id": "reui-timeline",
    "name": "ReUI Timeline",
    "nameCn": "ReUI Timeline 交互式组件",
    "category": "component",
    "siteId": "reui",
    "siteName": "ReUI",
    "siteUrl": "https://reui.io",
    "originUrl": "https://reui.io/components/timeline",
    "status": "collected",
    "description": "源自 ReUI 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "ReUI",
      "Timeline",
      "Component"
    ],
    "componentKey": "reui-timeline-demo"
  },
  {
    "id": "reui-toggle",
    "name": "ReUI Toggle",
    "nameCn": "ReUI Toggle 交互式组件",
    "category": "component",
    "siteId": "reui",
    "siteName": "ReUI",
    "siteUrl": "https://reui.io",
    "originUrl": "https://reui.io/components/toggle",
    "status": "collected",
    "description": "源自 ReUI 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "ReUI",
      "Toggle",
      "Component"
    ],
    "componentKey": "reui-toggle-demo"
  },
  {
    "id": "reui-toggle-group",
    "name": "ReUI Toggle Group",
    "nameCn": "ReUI Toggle Group 交互式组件",
    "category": "component",
    "siteId": "reui",
    "siteName": "ReUI",
    "siteUrl": "https://reui.io",
    "originUrl": "https://reui.io/components/toggle-group",
    "status": "collected",
    "description": "源自 ReUI 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "ReUI",
      "Toggle",
      "Component"
    ],
    "componentKey": "reui-toggle-group-demo"
  },
  {
    "id": "reui-tooltip",
    "name": "ReUI Tooltip",
    "nameCn": "ReUI Tooltip 交互式组件",
    "category": "component",
    "siteId": "reui",
    "siteName": "ReUI",
    "siteUrl": "https://reui.io",
    "originUrl": "https://reui.io/components/tooltip",
    "status": "collected",
    "description": "源自 ReUI 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "ReUI",
      "Tooltip",
      "Component"
    ],
    "componentKey": "reui-tooltip-demo"
  },
  {
    "id": "reui-tree",
    "name": "ReUI Tree",
    "nameCn": "ReUI Tree 交互式组件",
    "category": "component",
    "siteId": "reui",
    "siteName": "ReUI",
    "siteUrl": "https://reui.io",
    "originUrl": "https://reui.io/components/tree",
    "status": "collected",
    "description": "源自 ReUI 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "ReUI",
      "Tree",
      "Component"
    ],
    "componentKey": "reui-tree-demo"
  },
  {
    "id": "heroui-area-chart",
    "name": "HeroUI Pro Area Chart",
    "nameCn": "HeroUI Pro Area Chart 交互式组件",
    "category": "component",
    "siteId": "heroui",
    "siteName": "HeroUI Pro",
    "siteUrl": "https://heroui.pro",
    "originUrl": "https://heroui.pro/docs/react/components/area-chart",
    "status": "collected",
    "description": "源自 HeroUI Pro 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "HeroUIPro",
      "Area",
      "Component"
    ],
    "componentKey": "heroui-area-chart-demo"
  },
  {
    "id": "heroui-bar-chart",
    "name": "HeroUI Pro Bar Chart",
    "nameCn": "HeroUI Pro Bar Chart 交互式组件",
    "category": "component",
    "siteId": "heroui",
    "siteName": "HeroUI Pro",
    "siteUrl": "https://heroui.pro",
    "originUrl": "https://heroui.pro/docs/react/components/bar-chart",
    "status": "collected",
    "description": "源自 HeroUI Pro 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "HeroUIPro",
      "Bar",
      "Component"
    ],
    "componentKey": "heroui-bar-chart-demo"
  },
  {
    "id": "heroui-chart-tooltip",
    "name": "HeroUI Pro Chart Tooltip",
    "nameCn": "HeroUI Pro Chart Tooltip 交互式组件",
    "category": "component",
    "siteId": "heroui",
    "siteName": "HeroUI Pro",
    "siteUrl": "https://heroui.pro",
    "originUrl": "https://heroui.pro/docs/react/components/chart-tooltip",
    "status": "collected",
    "description": "源自 HeroUI Pro 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "HeroUIPro",
      "Chart",
      "Component"
    ],
    "componentKey": "heroui-chart-tooltip-demo"
  },
  {
    "id": "heroui-composed-chart",
    "name": "HeroUI Pro Composed Chart",
    "nameCn": "HeroUI Pro Composed Chart 交互式组件",
    "category": "component",
    "siteId": "heroui",
    "siteName": "HeroUI Pro",
    "siteUrl": "https://heroui.pro",
    "originUrl": "https://heroui.pro/docs/react/components/composed-chart",
    "status": "collected",
    "description": "源自 HeroUI Pro 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "HeroUIPro",
      "Composed",
      "Component"
    ],
    "componentKey": "heroui-composed-chart-demo"
  },
  {
    "id": "heroui-line-chart",
    "name": "HeroUI Pro Line Chart",
    "nameCn": "HeroUI Pro Line Chart 交互式组件",
    "category": "component",
    "siteId": "heroui",
    "siteName": "HeroUI Pro",
    "siteUrl": "https://heroui.pro",
    "originUrl": "https://heroui.pro/docs/react/components/line-chart",
    "status": "collected",
    "description": "源自 HeroUI Pro 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "HeroUIPro",
      "Line",
      "Component"
    ],
    "componentKey": "heroui-line-chart-demo"
  },
  {
    "id": "heroui-pie-chart",
    "name": "HeroUI Pro Pie Chart",
    "nameCn": "HeroUI Pro Pie Chart 交互式组件",
    "category": "component",
    "siteId": "heroui",
    "siteName": "HeroUI Pro",
    "siteUrl": "https://heroui.pro",
    "originUrl": "https://heroui.pro/docs/react/components/pie-chart",
    "status": "collected",
    "description": "源自 HeroUI Pro 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "HeroUIPro",
      "Pie",
      "Component"
    ],
    "componentKey": "heroui-pie-chart-demo"
  },
  {
    "id": "heroui-radar-chart",
    "name": "HeroUI Pro Radar Chart",
    "nameCn": "HeroUI Pro Radar Chart 交互式组件",
    "category": "component",
    "siteId": "heroui",
    "siteName": "HeroUI Pro",
    "siteUrl": "https://heroui.pro",
    "originUrl": "https://heroui.pro/docs/react/components/radar-chart",
    "status": "collected",
    "description": "源自 HeroUI Pro 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "HeroUIPro",
      "Radar",
      "Component"
    ],
    "componentKey": "heroui-radar-chart-demo"
  },
  {
    "id": "heroui-radial-chart",
    "name": "HeroUI Pro Radial Chart",
    "nameCn": "HeroUI Pro Radial Chart 交互式组件",
    "category": "component",
    "siteId": "heroui",
    "siteName": "HeroUI Pro",
    "siteUrl": "https://heroui.pro",
    "originUrl": "https://heroui.pro/docs/react/components/radial-chart",
    "status": "collected",
    "description": "源自 HeroUI Pro 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "HeroUIPro",
      "Radial",
      "Component"
    ],
    "componentKey": "heroui-radial-chart-demo"
  },
  {
    "id": "heroui-agenda",
    "name": "HeroUI Pro Agenda",
    "nameCn": "HeroUI Pro Agenda 交互式组件",
    "category": "component",
    "siteId": "heroui",
    "siteName": "HeroUI Pro",
    "siteUrl": "https://heroui.pro",
    "originUrl": "https://heroui.pro/docs/react/components/agenda",
    "status": "collected",
    "description": "源自 HeroUI Pro 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "HeroUIPro",
      "Agenda",
      "Component"
    ],
    "componentKey": "heroui-agenda-demo"
  },
  {
    "id": "heroui-action-bar",
    "name": "HeroUI Pro Action Bar",
    "nameCn": "HeroUI Pro Action Bar 交互式组件",
    "category": "component",
    "siteId": "heroui",
    "siteName": "HeroUI Pro",
    "siteUrl": "https://heroui.pro",
    "originUrl": "https://heroui.pro/docs/react/components/action-bar",
    "status": "collected",
    "description": "源自 HeroUI Pro 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "HeroUIPro",
      "Action",
      "Component"
    ],
    "componentKey": "heroui-action-bar-demo"
  },
  {
    "id": "heroui-carousel",
    "name": "HeroUI Pro Carousel",
    "nameCn": "HeroUI Pro Carousel 交互式组件",
    "category": "component",
    "siteId": "heroui",
    "siteName": "HeroUI Pro",
    "siteUrl": "https://heroui.pro",
    "originUrl": "https://heroui.pro/docs/react/components/carousel",
    "status": "collected",
    "description": "源自 HeroUI Pro 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "HeroUIPro",
      "Carousel",
      "Component"
    ],
    "componentKey": "heroui-carousel-demo"
  },
  {
    "id": "heroui-data-grid",
    "name": "HeroUI Pro Data Grid",
    "nameCn": "HeroUI Pro Data Grid 交互式组件",
    "category": "component",
    "siteId": "heroui",
    "siteName": "HeroUI Pro",
    "siteUrl": "https://heroui.pro",
    "originUrl": "https://heroui.pro/docs/react/components/data-grid",
    "status": "collected",
    "description": "源自 HeroUI Pro 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "HeroUIPro",
      "Data",
      "Component"
    ],
    "componentKey": "heroui-data-grid-demo"
  },
  {
    "id": "heroui-empty-state",
    "name": "HeroUI Pro Empty State",
    "nameCn": "HeroUI Pro Empty State 交互式组件",
    "category": "component",
    "siteId": "heroui",
    "siteName": "HeroUI Pro",
    "siteUrl": "https://heroui.pro",
    "originUrl": "https://heroui.pro/docs/react/components/empty-state",
    "status": "collected",
    "description": "源自 HeroUI Pro 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "HeroUIPro",
      "Empty",
      "Component"
    ],
    "componentKey": "heroui-empty-state-demo"
  },
  {
    "id": "heroui-file-tree",
    "name": "HeroUI Pro File Tree",
    "nameCn": "HeroUI Pro File Tree 交互式组件",
    "category": "component",
    "siteId": "heroui",
    "siteName": "HeroUI Pro",
    "siteUrl": "https://heroui.pro",
    "originUrl": "https://heroui.pro/docs/react/components/file-tree",
    "status": "collected",
    "description": "源自 HeroUI Pro 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "HeroUIPro",
      "File",
      "Component"
    ],
    "componentKey": "heroui-file-tree-demo"
  },
  {
    "id": "heroui-floating-toc",
    "name": "HeroUI Pro Floating Toc",
    "nameCn": "HeroUI Pro Floating Toc 交互式组件",
    "category": "component",
    "siteId": "heroui",
    "siteName": "HeroUI Pro",
    "siteUrl": "https://heroui.pro",
    "originUrl": "https://heroui.pro/docs/react/components/floating-toc",
    "status": "collected",
    "description": "源自 HeroUI Pro 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "HeroUIPro",
      "Floating",
      "Component"
    ],
    "componentKey": "heroui-floating-toc-demo"
  },
  {
    "id": "heroui-holo-card",
    "name": "HeroUI Pro Holo Card",
    "nameCn": "HeroUI Pro Holo Card 交互式组件",
    "category": "component",
    "siteId": "heroui",
    "siteName": "HeroUI Pro",
    "siteUrl": "https://heroui.pro",
    "originUrl": "https://heroui.pro/docs/react/components/holo-card",
    "status": "collected",
    "description": "源自 HeroUI Pro 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "HeroUIPro",
      "Holo",
      "Component"
    ],
    "componentKey": "heroui-holo-card-demo"
  },
  {
    "id": "heroui-hover-card",
    "name": "HeroUI Pro Hover Card",
    "nameCn": "HeroUI Pro Hover Card 交互式组件",
    "category": "component",
    "siteId": "heroui",
    "siteName": "HeroUI Pro",
    "siteUrl": "https://heroui.pro",
    "originUrl": "https://heroui.pro/docs/react/components/hover-card",
    "status": "collected",
    "description": "源自 HeroUI Pro 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "HeroUIPro",
      "Hover",
      "Component"
    ],
    "componentKey": "heroui-hover-card-demo"
  },
  {
    "id": "heroui-kanban",
    "name": "HeroUI Pro Kanban",
    "nameCn": "HeroUI Pro Kanban 交互式组件",
    "category": "component",
    "siteId": "heroui",
    "siteName": "HeroUI Pro",
    "siteUrl": "https://heroui.pro",
    "originUrl": "https://heroui.pro/docs/react/components/kanban",
    "status": "collected",
    "description": "源自 HeroUI Pro 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "HeroUIPro",
      "Kanban",
      "Component"
    ],
    "componentKey": "heroui-kanban-demo"
  },
  {
    "id": "heroui-item-card",
    "name": "HeroUI Pro Item Card",
    "nameCn": "HeroUI Pro Item Card 交互式组件",
    "category": "component",
    "siteId": "heroui",
    "siteName": "HeroUI Pro",
    "siteUrl": "https://heroui.pro",
    "originUrl": "https://heroui.pro/docs/react/components/item-card",
    "status": "collected",
    "description": "源自 HeroUI Pro 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "HeroUIPro",
      "Item",
      "Component"
    ],
    "componentKey": "heroui-item-card-demo"
  },
  {
    "id": "heroui-item-card-group",
    "name": "HeroUI Pro Item Card Group",
    "nameCn": "HeroUI Pro Item Card Group 交互式组件",
    "category": "component",
    "siteId": "heroui",
    "siteName": "HeroUI Pro",
    "siteUrl": "https://heroui.pro",
    "originUrl": "https://heroui.pro/docs/react/components/item-card-group",
    "status": "collected",
    "description": "源自 HeroUI Pro 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "HeroUIPro",
      "Item",
      "Component"
    ],
    "componentKey": "heroui-item-card-group-demo"
  },
  {
    "id": "heroui-kpi-group",
    "name": "HeroUI Pro Kpi Group",
    "nameCn": "HeroUI Pro Kpi Group 交互式组件",
    "category": "component",
    "siteId": "heroui",
    "siteName": "HeroUI Pro",
    "siteUrl": "https://heroui.pro",
    "originUrl": "https://heroui.pro/docs/react/components/kpi-group",
    "status": "collected",
    "description": "源自 HeroUI Pro 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "HeroUIPro",
      "Kpi",
      "Component"
    ],
    "componentKey": "heroui-kpi-group-demo"
  },
  {
    "id": "heroui-list-view",
    "name": "HeroUI Pro List View",
    "nameCn": "HeroUI Pro List View 交互式组件",
    "category": "component",
    "siteId": "heroui",
    "siteName": "HeroUI Pro",
    "siteUrl": "https://heroui.pro",
    "originUrl": "https://heroui.pro/docs/react/components/list-view",
    "status": "collected",
    "description": "源自 HeroUI Pro 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "HeroUIPro",
      "List",
      "Component"
    ],
    "componentKey": "heroui-list-view-demo"
  },
  {
    "id": "heroui-map",
    "name": "HeroUI Pro Map",
    "nameCn": "HeroUI Pro Map 交互式组件",
    "category": "component",
    "siteId": "heroui",
    "siteName": "HeroUI Pro",
    "siteUrl": "https://heroui.pro",
    "originUrl": "https://heroui.pro/docs/react/components/map",
    "status": "collected",
    "description": "源自 HeroUI Pro 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "HeroUIPro",
      "Map",
      "Component"
    ],
    "componentKey": "heroui-map-demo"
  },
  {
    "id": "heroui-timeline",
    "name": "HeroUI Pro Timeline",
    "nameCn": "HeroUI Pro Timeline 交互式组件",
    "category": "component",
    "siteId": "heroui",
    "siteName": "HeroUI Pro",
    "siteUrl": "https://heroui.pro",
    "originUrl": "https://heroui.pro/docs/react/components/timeline",
    "status": "collected",
    "description": "源自 HeroUI Pro 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "HeroUIPro",
      "Timeline",
      "Component"
    ],
    "componentKey": "heroui-timeline-demo"
  },
  {
    "id": "heroui-widget",
    "name": "HeroUI Pro Widget",
    "nameCn": "HeroUI Pro Widget 交互式组件",
    "category": "component",
    "siteId": "heroui",
    "siteName": "HeroUI Pro",
    "siteUrl": "https://heroui.pro",
    "originUrl": "https://heroui.pro/docs/react/components/widget",
    "status": "collected",
    "description": "源自 HeroUI Pro 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "HeroUIPro",
      "Widget",
      "Component"
    ],
    "componentKey": "heroui-widget-demo"
  },
  {
    "id": "heroui-chain-of-thought",
    "name": "HeroUI Pro Chain Of Thought",
    "nameCn": "HeroUI Pro Chain Of Thought 交互式组件",
    "category": "component",
    "siteId": "heroui",
    "siteName": "HeroUI Pro",
    "siteUrl": "https://heroui.pro",
    "originUrl": "https://heroui.pro/docs/react/components/chain-of-thought",
    "status": "collected",
    "description": "源自 HeroUI Pro 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "HeroUIPro",
      "Chain",
      "Component"
    ],
    "componentKey": "heroui-chain-of-thought-demo"
  },
  {
    "id": "heroui-chat-attachment",
    "name": "HeroUI Pro Chat Attachment",
    "nameCn": "HeroUI Pro Chat Attachment 交互式组件",
    "category": "component",
    "siteId": "heroui",
    "siteName": "HeroUI Pro",
    "siteUrl": "https://heroui.pro",
    "originUrl": "https://heroui.pro/docs/react/components/chat-attachment",
    "status": "collected",
    "description": "源自 HeroUI Pro 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "HeroUIPro",
      "Chat",
      "Component"
    ],
    "componentKey": "heroui-chat-attachment-demo"
  },
  {
    "id": "heroui-chat-conversation",
    "name": "HeroUI Pro Chat Conversation",
    "nameCn": "HeroUI Pro Chat Conversation 交互式组件",
    "category": "component",
    "siteId": "heroui",
    "siteName": "HeroUI Pro",
    "siteUrl": "https://heroui.pro",
    "originUrl": "https://heroui.pro/docs/react/components/chat-conversation",
    "status": "collected",
    "description": "源自 HeroUI Pro 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "HeroUIPro",
      "Chat",
      "Component"
    ],
    "componentKey": "heroui-chat-conversation-demo"
  },
  {
    "id": "heroui-chat-list-view",
    "name": "HeroUI Pro Chat List View",
    "nameCn": "HeroUI Pro Chat List View 交互式组件",
    "category": "component",
    "siteId": "heroui",
    "siteName": "HeroUI Pro",
    "siteUrl": "https://heroui.pro",
    "originUrl": "https://heroui.pro/docs/react/components/chat-list-view",
    "status": "collected",
    "description": "源自 HeroUI Pro 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "HeroUIPro",
      "Chat",
      "Component"
    ],
    "componentKey": "heroui-chat-list-view-demo"
  },
  {
    "id": "heroui-chat-loader",
    "name": "HeroUI Pro Chat Loader",
    "nameCn": "HeroUI Pro Chat Loader 交互式组件",
    "category": "component",
    "siteId": "heroui",
    "siteName": "HeroUI Pro",
    "siteUrl": "https://heroui.pro",
    "originUrl": "https://heroui.pro/docs/react/components/chat-loader",
    "status": "collected",
    "description": "源自 HeroUI Pro 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "HeroUIPro",
      "Chat",
      "Component"
    ],
    "componentKey": "heroui-chat-loader-demo"
  },
  {
    "id": "heroui-chat-message",
    "name": "HeroUI Pro Chat Message",
    "nameCn": "HeroUI Pro Chat Message 交互式组件",
    "category": "component",
    "siteId": "heroui",
    "siteName": "HeroUI Pro",
    "siteUrl": "https://heroui.pro",
    "originUrl": "https://heroui.pro/docs/react/components/chat-message",
    "status": "collected",
    "description": "源自 HeroUI Pro 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "HeroUIPro",
      "Chat",
      "Component"
    ],
    "componentKey": "heroui-chat-message-demo"
  },
  {
    "id": "heroui-chat-message-actions",
    "name": "HeroUI Pro Chat Message Actions",
    "nameCn": "HeroUI Pro Chat Message Actions 交互式组件",
    "category": "component",
    "siteId": "heroui",
    "siteName": "HeroUI Pro",
    "siteUrl": "https://heroui.pro",
    "originUrl": "https://heroui.pro/docs/react/components/chat-message-actions",
    "status": "collected",
    "description": "源自 HeroUI Pro 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "HeroUIPro",
      "Chat",
      "Component"
    ],
    "componentKey": "heroui-chat-message-actions-demo"
  },
  {
    "id": "heroui-chat-source",
    "name": "HeroUI Pro Chat Source",
    "nameCn": "HeroUI Pro Chat Source 交互式组件",
    "category": "component",
    "siteId": "heroui",
    "siteName": "HeroUI Pro",
    "siteUrl": "https://heroui.pro",
    "originUrl": "https://heroui.pro/docs/react/components/chat-source",
    "status": "collected",
    "description": "源自 HeroUI Pro 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "HeroUIPro",
      "Chat",
      "Component"
    ],
    "componentKey": "heroui-chat-source-demo"
  },
  {
    "id": "heroui-chat-tool",
    "name": "HeroUI Pro Chat Tool",
    "nameCn": "HeroUI Pro Chat Tool 交互式组件",
    "category": "component",
    "siteId": "heroui",
    "siteName": "HeroUI Pro",
    "siteUrl": "https://heroui.pro",
    "originUrl": "https://heroui.pro/docs/react/components/chat-tool",
    "status": "collected",
    "description": "源自 HeroUI Pro 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "HeroUIPro",
      "Chat",
      "Component"
    ],
    "componentKey": "heroui-chat-tool-demo"
  },
  {
    "id": "heroui-code-block",
    "name": "HeroUI Pro Code Block",
    "nameCn": "HeroUI Pro Code Block 交互式组件",
    "category": "component",
    "siteId": "heroui",
    "siteName": "HeroUI Pro",
    "siteUrl": "https://heroui.pro",
    "originUrl": "https://heroui.pro/docs/react/components/code-block",
    "status": "collected",
    "description": "源自 HeroUI Pro 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "HeroUIPro",
      "Code",
      "Component"
    ],
    "componentKey": "heroui-code-block-demo"
  },
  {
    "id": "heroui-markdown",
    "name": "HeroUI Pro Markdown",
    "nameCn": "HeroUI Pro Markdown 交互式组件",
    "category": "component",
    "siteId": "heroui",
    "siteName": "HeroUI Pro",
    "siteUrl": "https://heroui.pro",
    "originUrl": "https://heroui.pro/docs/react/components/markdown",
    "status": "collected",
    "description": "源自 HeroUI Pro 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "HeroUIPro",
      "Markdown",
      "Component"
    ],
    "componentKey": "heroui-markdown-demo"
  },
  {
    "id": "heroui-prompt-input",
    "name": "HeroUI Pro Prompt Input",
    "nameCn": "HeroUI Pro Prompt Input 交互式组件",
    "category": "component",
    "siteId": "heroui",
    "siteName": "HeroUI Pro",
    "siteUrl": "https://heroui.pro",
    "originUrl": "https://heroui.pro/docs/react/components/prompt-input",
    "status": "collected",
    "description": "源自 HeroUI Pro 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "HeroUIPro",
      "Prompt",
      "Component"
    ],
    "componentKey": "heroui-prompt-input-demo"
  },
  {
    "id": "heroui-prompt-suggestion",
    "name": "HeroUI Pro Prompt Suggestion",
    "nameCn": "HeroUI Pro Prompt Suggestion 交互式组件",
    "category": "component",
    "siteId": "heroui",
    "siteName": "HeroUI Pro",
    "siteUrl": "https://heroui.pro",
    "originUrl": "https://heroui.pro/docs/react/components/prompt-suggestion",
    "status": "collected",
    "description": "源自 HeroUI Pro 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "HeroUIPro",
      "Prompt",
      "Component"
    ],
    "componentKey": "heroui-prompt-suggestion-demo"
  },
  {
    "id": "heroui-text-shimmer",
    "name": "HeroUI Pro Text Shimmer",
    "nameCn": "HeroUI Pro Text Shimmer 交互式组件",
    "category": "component",
    "siteId": "heroui",
    "siteName": "HeroUI Pro",
    "siteUrl": "https://heroui.pro",
    "originUrl": "https://heroui.pro/docs/react/components/text-shimmer",
    "status": "collected",
    "description": "源自 HeroUI Pro 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "HeroUIPro",
      "Text",
      "Component"
    ],
    "componentKey": "heroui-text-shimmer-demo"
  },
  {
    "id": "heroui-emoji-reaction-button",
    "name": "HeroUI Pro Emoji Reaction Button",
    "nameCn": "HeroUI Pro Emoji Reaction Button 交互式组件",
    "category": "component",
    "siteId": "heroui",
    "siteName": "HeroUI Pro",
    "siteUrl": "https://heroui.pro",
    "originUrl": "https://heroui.pro/docs/react/components/emoji-reaction-button",
    "status": "collected",
    "description": "源自 HeroUI Pro 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "HeroUIPro",
      "Emoji",
      "Component"
    ],
    "componentKey": "heroui-emoji-reaction-button-demo"
  },
  {
    "id": "heroui-number-value",
    "name": "HeroUI Pro Number Value",
    "nameCn": "HeroUI Pro Number Value 交互式组件",
    "category": "component",
    "siteId": "heroui",
    "siteName": "HeroUI Pro",
    "siteUrl": "https://heroui.pro",
    "originUrl": "https://heroui.pro/docs/react/components/number-value",
    "status": "collected",
    "description": "源自 HeroUI Pro 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "HeroUIPro",
      "Number",
      "Component"
    ],
    "componentKey": "heroui-number-value-demo"
  },
  {
    "id": "heroui-pressable-feedback",
    "name": "HeroUI Pro Pressable Feedback",
    "nameCn": "HeroUI Pro Pressable Feedback 交互式组件",
    "category": "component",
    "siteId": "heroui",
    "siteName": "HeroUI Pro",
    "siteUrl": "https://heroui.pro",
    "originUrl": "https://heroui.pro/docs/react/components/pressable-feedback",
    "status": "collected",
    "description": "源自 HeroUI Pro 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "HeroUIPro",
      "Pressable",
      "Component"
    ],
    "componentKey": "heroui-pressable-feedback-demo"
  },
  {
    "id": "heroui-rating",
    "name": "HeroUI Pro Rating",
    "nameCn": "HeroUI Pro Rating 交互式组件",
    "category": "component",
    "siteId": "heroui",
    "siteName": "HeroUI Pro",
    "siteUrl": "https://heroui.pro",
    "originUrl": "https://heroui.pro/docs/react/components/rating",
    "status": "collected",
    "description": "源自 HeroUI Pro 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "HeroUIPro",
      "Rating",
      "Component"
    ],
    "componentKey": "heroui-rating-demo"
  },
  {
    "id": "heroui-trend-chip",
    "name": "HeroUI Pro Trend Chip",
    "nameCn": "HeroUI Pro Trend Chip 交互式组件",
    "category": "component",
    "siteId": "heroui",
    "siteName": "HeroUI Pro",
    "siteUrl": "https://heroui.pro",
    "originUrl": "https://heroui.pro/docs/react/components/trend-chip",
    "status": "collected",
    "description": "源自 HeroUI Pro 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "HeroUIPro",
      "Trend",
      "Component"
    ],
    "componentKey": "heroui-trend-chip-demo"
  },
  {
    "id": "heroui-resizable",
    "name": "HeroUI Pro Resizable",
    "nameCn": "HeroUI Pro Resizable 交互式组件",
    "category": "component",
    "siteId": "heroui",
    "siteName": "HeroUI Pro",
    "siteUrl": "https://heroui.pro",
    "originUrl": "https://heroui.pro/docs/react/components/resizable",
    "status": "collected",
    "description": "源自 HeroUI Pro 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "HeroUIPro",
      "Resizable",
      "Component"
    ],
    "componentKey": "heroui-resizable-demo"
  },
  {
    "id": "heroui-cell-color-picker",
    "name": "HeroUI Pro Cell Color Picker",
    "nameCn": "HeroUI Pro Cell Color Picker 交互式组件",
    "category": "component",
    "siteId": "heroui",
    "siteName": "HeroUI Pro",
    "siteUrl": "https://heroui.pro",
    "originUrl": "https://heroui.pro/docs/react/components/cell-color-picker",
    "status": "collected",
    "description": "源自 HeroUI Pro 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "HeroUIPro",
      "Cell",
      "Component"
    ],
    "componentKey": "heroui-cell-color-picker-demo"
  },
  {
    "id": "heroui-cell-select",
    "name": "HeroUI Pro Cell Select",
    "nameCn": "HeroUI Pro Cell Select 交互式组件",
    "category": "component",
    "siteId": "heroui",
    "siteName": "HeroUI Pro",
    "siteUrl": "https://heroui.pro",
    "originUrl": "https://heroui.pro/docs/react/components/cell-select",
    "status": "collected",
    "description": "源自 HeroUI Pro 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "HeroUIPro",
      "Cell",
      "Component"
    ],
    "componentKey": "heroui-cell-select-demo"
  },
  {
    "id": "heroui-cell-slider",
    "name": "HeroUI Pro Cell Slider",
    "nameCn": "HeroUI Pro Cell Slider 交互式组件",
    "category": "component",
    "siteId": "heroui",
    "siteName": "HeroUI Pro",
    "siteUrl": "https://heroui.pro",
    "originUrl": "https://heroui.pro/docs/react/components/cell-slider",
    "status": "collected",
    "description": "源自 HeroUI Pro 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "HeroUIPro",
      "Cell",
      "Component"
    ],
    "componentKey": "heroui-cell-slider-demo"
  },
  {
    "id": "heroui-cell-switch",
    "name": "HeroUI Pro Cell Switch",
    "nameCn": "HeroUI Pro Cell Switch 交互式组件",
    "category": "component",
    "siteId": "heroui",
    "siteName": "HeroUI Pro",
    "siteUrl": "https://heroui.pro",
    "originUrl": "https://heroui.pro/docs/react/components/cell-switch",
    "status": "collected",
    "description": "源自 HeroUI Pro 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "HeroUIPro",
      "Cell",
      "Component"
    ],
    "componentKey": "heroui-cell-switch-demo"
  },
  {
    "id": "heroui-checkbox-button-group",
    "name": "HeroUI Pro Checkbox Button Group",
    "nameCn": "HeroUI Pro Checkbox Button Group 交互式组件",
    "category": "component",
    "siteId": "heroui",
    "siteName": "HeroUI Pro",
    "siteUrl": "https://heroui.pro",
    "originUrl": "https://heroui.pro/docs/react/components/checkbox-button-group",
    "status": "collected",
    "description": "源自 HeroUI Pro 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "HeroUIPro",
      "Checkbox",
      "Component"
    ],
    "componentKey": "heroui-checkbox-button-group-demo"
  },
  {
    "id": "heroui-drop-zone",
    "name": "HeroUI Pro Drop Zone",
    "nameCn": "HeroUI Pro Drop Zone 交互式组件",
    "category": "component",
    "siteId": "heroui",
    "siteName": "HeroUI Pro",
    "siteUrl": "https://heroui.pro",
    "originUrl": "https://heroui.pro/docs/react/components/drop-zone",
    "status": "collected",
    "description": "源自 HeroUI Pro 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "HeroUIPro",
      "Drop",
      "Component"
    ],
    "componentKey": "heroui-drop-zone-demo"
  },
  {
    "id": "heroui-inline-select",
    "name": "HeroUI Pro Inline Select",
    "nameCn": "HeroUI Pro Inline Select 交互式组件",
    "category": "component",
    "siteId": "heroui",
    "siteName": "HeroUI Pro",
    "siteUrl": "https://heroui.pro",
    "originUrl": "https://heroui.pro/docs/react/components/inline-select",
    "status": "collected",
    "description": "源自 HeroUI Pro 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "HeroUIPro",
      "Inline",
      "Component"
    ],
    "componentKey": "heroui-inline-select-demo"
  },
  {
    "id": "heroui-native-select",
    "name": "HeroUI Pro Native Select",
    "nameCn": "HeroUI Pro Native Select 交互式组件",
    "category": "component",
    "siteId": "heroui",
    "siteName": "HeroUI Pro",
    "siteUrl": "https://heroui.pro",
    "originUrl": "https://heroui.pro/docs/react/components/native-select",
    "status": "collected",
    "description": "源自 HeroUI Pro 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "HeroUIPro",
      "Native",
      "Component"
    ],
    "componentKey": "heroui-native-select-demo"
  },
  {
    "id": "heroui-number-stepper",
    "name": "HeroUI Pro Number Stepper",
    "nameCn": "HeroUI Pro Number Stepper 交互式组件",
    "category": "component",
    "siteId": "heroui",
    "siteName": "HeroUI Pro",
    "siteUrl": "https://heroui.pro",
    "originUrl": "https://heroui.pro/docs/react/components/number-stepper",
    "status": "collected",
    "description": "源自 HeroUI Pro 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "HeroUIPro",
      "Number",
      "Component"
    ],
    "componentKey": "heroui-number-stepper-demo"
  },
  {
    "id": "heroui-radio-button-group",
    "name": "HeroUI Pro Radio Button Group",
    "nameCn": "HeroUI Pro Radio Button Group 交互式组件",
    "category": "component",
    "siteId": "heroui",
    "siteName": "HeroUI Pro",
    "siteUrl": "https://heroui.pro",
    "originUrl": "https://heroui.pro/docs/react/components/radio-button-group",
    "status": "collected",
    "description": "源自 HeroUI Pro 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "HeroUIPro",
      "Radio",
      "Component"
    ],
    "componentKey": "heroui-radio-button-group-demo"
  },
  {
    "id": "heroui-rich-text-editor",
    "name": "HeroUI Pro Rich Text Editor",
    "nameCn": "HeroUI Pro Rich Text Editor 交互式组件",
    "category": "component",
    "siteId": "heroui",
    "siteName": "HeroUI Pro",
    "siteUrl": "https://heroui.pro",
    "originUrl": "https://heroui.pro/docs/react/components/rich-text-editor",
    "status": "collected",
    "description": "源自 HeroUI Pro 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "HeroUIPro",
      "Rich",
      "Component"
    ],
    "componentKey": "heroui-rich-text-editor-demo"
  },
  {
    "id": "heroui-app-layout",
    "name": "HeroUI Pro App Layout",
    "nameCn": "HeroUI Pro App Layout 交互式组件",
    "category": "component",
    "siteId": "heroui",
    "siteName": "HeroUI Pro",
    "siteUrl": "https://heroui.pro",
    "originUrl": "https://heroui.pro/docs/react/components/app-layout",
    "status": "collected",
    "description": "源自 HeroUI Pro 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "HeroUIPro",
      "App",
      "Component"
    ],
    "componentKey": "heroui-app-layout-demo"
  },
  {
    "id": "heroui-command",
    "name": "HeroUI Pro Command",
    "nameCn": "HeroUI Pro Command 交互式组件",
    "category": "component",
    "siteId": "heroui",
    "siteName": "HeroUI Pro",
    "siteUrl": "https://heroui.pro",
    "originUrl": "https://heroui.pro/docs/react/components/command",
    "status": "collected",
    "description": "源自 HeroUI Pro 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "HeroUIPro",
      "Command",
      "Component"
    ],
    "componentKey": "heroui-command-demo"
  },
  {
    "id": "heroui-context-menu",
    "name": "HeroUI Pro Context Menu",
    "nameCn": "HeroUI Pro Context Menu 交互式组件",
    "category": "component",
    "siteId": "heroui",
    "siteName": "HeroUI Pro",
    "siteUrl": "https://heroui.pro",
    "originUrl": "https://heroui.pro/docs/react/components/context-menu",
    "status": "collected",
    "description": "源自 HeroUI Pro 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "HeroUIPro",
      "Context",
      "Component"
    ],
    "componentKey": "heroui-context-menu-demo"
  },
  {
    "id": "heroui-navbar",
    "name": "HeroUI Pro Navbar",
    "nameCn": "HeroUI Pro Navbar 交互式组件",
    "category": "component",
    "siteId": "heroui",
    "siteName": "HeroUI Pro",
    "siteUrl": "https://heroui.pro",
    "originUrl": "https://heroui.pro/docs/react/components/navbar",
    "status": "collected",
    "description": "源自 HeroUI Pro 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "HeroUIPro",
      "Navbar",
      "Component"
    ],
    "componentKey": "heroui-navbar-demo"
  },
  {
    "id": "heroui-segment",
    "name": "HeroUI Pro Segment",
    "nameCn": "HeroUI Pro Segment 交互式组件",
    "category": "component",
    "siteId": "heroui",
    "siteName": "HeroUI Pro",
    "siteUrl": "https://heroui.pro",
    "originUrl": "https://heroui.pro/docs/react/components/segment",
    "status": "collected",
    "description": "源自 HeroUI Pro 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "HeroUIPro",
      "Segment",
      "Component"
    ],
    "componentKey": "heroui-segment-demo"
  },
  {
    "id": "heroui-sidebar",
    "name": "HeroUI Pro Sidebar",
    "nameCn": "HeroUI Pro Sidebar 交互式组件",
    "category": "component",
    "siteId": "heroui",
    "siteName": "HeroUI Pro",
    "siteUrl": "https://heroui.pro",
    "originUrl": "https://heroui.pro/docs/react/components/sidebar",
    "status": "collected",
    "description": "源自 HeroUI Pro 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "HeroUIPro",
      "Sidebar",
      "Component"
    ],
    "componentKey": "heroui-sidebar-demo"
  },
  {
    "id": "heroui-stepper",
    "name": "HeroUI Pro Stepper",
    "nameCn": "HeroUI Pro Stepper 交互式组件",
    "category": "component",
    "siteId": "heroui",
    "siteName": "HeroUI Pro",
    "siteUrl": "https://heroui.pro",
    "originUrl": "https://heroui.pro/docs/react/components/stepper",
    "status": "collected",
    "description": "源自 HeroUI Pro 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "HeroUIPro",
      "Stepper",
      "Component"
    ],
    "componentKey": "heroui-stepper-demo"
  },
  {
    "id": "heroui-emoji-picker",
    "name": "HeroUI Pro Emoji Picker",
    "nameCn": "HeroUI Pro Emoji Picker 交互式组件",
    "category": "component",
    "siteId": "heroui",
    "siteName": "HeroUI Pro",
    "siteUrl": "https://heroui.pro",
    "originUrl": "https://heroui.pro/docs/react/components/emoji-picker",
    "status": "collected",
    "description": "源自 HeroUI Pro 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "HeroUIPro",
      "Emoji",
      "Component"
    ],
    "componentKey": "heroui-emoji-picker-demo"
  },
  {
    "id": "heroui-sheet",
    "name": "HeroUI Pro Sheet",
    "nameCn": "HeroUI Pro Sheet 交互式组件",
    "category": "component",
    "siteId": "heroui",
    "siteName": "HeroUI Pro",
    "siteUrl": "https://heroui.pro",
    "originUrl": "https://heroui.pro/docs/react/components/sheet",
    "status": "collected",
    "description": "源自 HeroUI Pro 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "HeroUIPro",
      "Sheet",
      "Component"
    ],
    "componentKey": "heroui-sheet-demo"
  },
  {
    "id": "animate-ui-avatar-group",
    "name": "Animate UI Avatar Group",
    "nameCn": "Animate UI Avatar Group 交互式组件",
    "category": "component",
    "siteId": "animate-ui",
    "siteName": "Animate UI",
    "siteUrl": "https://animate-ui.com",
    "originUrl": "https://animate-ui.com/docs/components/avatar-group",
    "status": "collected",
    "description": "源自 Animate UI 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "AnimateUI",
      "Avatar",
      "Component"
    ],
    "componentKey": "animate-ui-avatar-group-demo"
  },
  {
    "id": "animate-ui-code",
    "name": "Animate UI Code",
    "nameCn": "Animate UI Code 交互式组件",
    "category": "component",
    "siteId": "animate-ui",
    "siteName": "Animate UI",
    "siteUrl": "https://animate-ui.com",
    "originUrl": "https://animate-ui.com/docs/components/code",
    "status": "collected",
    "description": "源自 Animate UI 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "AnimateUI",
      "Code",
      "Component"
    ],
    "componentKey": "animate-ui-code-demo"
  },
  {
    "id": "animate-ui-code-tabs",
    "name": "Animate UI Code Tabs",
    "nameCn": "Animate UI Code Tabs 交互式组件",
    "category": "component",
    "siteId": "animate-ui",
    "siteName": "Animate UI",
    "siteUrl": "https://animate-ui.com",
    "originUrl": "https://animate-ui.com/docs/components/code-tabs",
    "status": "collected",
    "description": "源自 Animate UI 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "AnimateUI",
      "Code",
      "Component"
    ],
    "componentKey": "animate-ui-code-tabs-demo"
  },
  {
    "id": "animate-ui-cursor",
    "name": "Animate UI Cursor",
    "nameCn": "Animate UI Cursor 交互式组件",
    "category": "component",
    "siteId": "animate-ui",
    "siteName": "Animate UI",
    "siteUrl": "https://animate-ui.com",
    "originUrl": "https://animate-ui.com/docs/components/cursor",
    "status": "collected",
    "description": "源自 Animate UI 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "AnimateUI",
      "Cursor",
      "Component"
    ],
    "componentKey": "animate-ui-cursor-demo"
  },
  {
    "id": "animate-ui-github-stars-wheel",
    "name": "Animate UI Github Stars Wheel",
    "nameCn": "Animate UI Github Stars Wheel 交互式组件",
    "category": "component",
    "siteId": "animate-ui",
    "siteName": "Animate UI",
    "siteUrl": "https://animate-ui.com",
    "originUrl": "https://animate-ui.com/docs/components/github-stars-wheel",
    "status": "collected",
    "description": "源自 Animate UI 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "AnimateUI",
      "Github",
      "Component"
    ],
    "componentKey": "animate-ui-github-stars-wheel-demo"
  },
  {
    "id": "animate-ui-radix-accordion",
    "name": "Animate UI Accordion",
    "nameCn": "Animate UI Accordion 交互式组件",
    "category": "component",
    "siteId": "animate-ui",
    "siteName": "Animate UI",
    "siteUrl": "https://animate-ui.com",
    "originUrl": "https://animate-ui.com/docs/components/radix/accordion",
    "status": "collected",
    "description": "源自 Animate UI 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "AnimateUI",
      "Accordion",
      "Component"
    ],
    "componentKey": "animate-ui-radix-accordion-demo"
  },
  {
    "id": "animate-ui-radix-alert-dialog",
    "name": "Animate UI Alert Dialog",
    "nameCn": "Animate UI Alert Dialog 交互式组件",
    "category": "component",
    "siteId": "animate-ui",
    "siteName": "Animate UI",
    "siteUrl": "https://animate-ui.com",
    "originUrl": "https://animate-ui.com/docs/components/radix/alert-dialog",
    "status": "collected",
    "description": "源自 Animate UI 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "AnimateUI",
      "Alert",
      "Component"
    ],
    "componentKey": "animate-ui-radix-alert-dialog-demo"
  },
  {
    "id": "animate-ui-radix-checkbox",
    "name": "Animate UI Checkbox",
    "nameCn": "Animate UI Checkbox 交互式组件",
    "category": "component",
    "siteId": "animate-ui",
    "siteName": "Animate UI",
    "siteUrl": "https://animate-ui.com",
    "originUrl": "https://animate-ui.com/docs/components/radix/checkbox",
    "status": "collected",
    "description": "源自 Animate UI 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "AnimateUI",
      "Checkbox",
      "Component"
    ],
    "componentKey": "animate-ui-radix-checkbox-demo"
  },
  {
    "id": "animate-ui-radix-dialog",
    "name": "Animate UI Dialog",
    "nameCn": "Animate UI Dialog 交互式组件",
    "category": "component",
    "siteId": "animate-ui",
    "siteName": "Animate UI",
    "siteUrl": "https://animate-ui.com",
    "originUrl": "https://animate-ui.com/docs/components/radix/dialog",
    "status": "collected",
    "description": "源自 Animate UI 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "AnimateUI",
      "Dialog",
      "Component"
    ],
    "componentKey": "animate-ui-radix-dialog-demo"
  },
  {
    "id": "animate-ui-radix-dropdown-menu",
    "name": "Animate UI Dropdown Menu",
    "nameCn": "Animate UI Dropdown Menu 交互式组件",
    "category": "component",
    "siteId": "animate-ui",
    "siteName": "Animate UI",
    "siteUrl": "https://animate-ui.com",
    "originUrl": "https://animate-ui.com/docs/components/radix/dropdown-menu",
    "status": "collected",
    "description": "源自 Animate UI 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "AnimateUI",
      "Dropdown",
      "Component"
    ],
    "componentKey": "animate-ui-radix-dropdown-menu-demo"
  },
  {
    "id": "animate-ui-radix-files",
    "name": "Animate UI Files",
    "nameCn": "Animate UI Files 交互式组件",
    "category": "component",
    "siteId": "animate-ui",
    "siteName": "Animate UI",
    "siteUrl": "https://animate-ui.com",
    "originUrl": "https://animate-ui.com/docs/components/radix/files",
    "status": "collected",
    "description": "源自 Animate UI 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "AnimateUI",
      "Files",
      "Component"
    ],
    "componentKey": "animate-ui-radix-files-demo"
  },
  {
    "id": "animate-ui-radix-hover-card",
    "name": "Animate UI Hover Card",
    "nameCn": "Animate UI Hover Card 交互式组件",
    "category": "component",
    "siteId": "animate-ui",
    "siteName": "Animate UI",
    "siteUrl": "https://animate-ui.com",
    "originUrl": "https://animate-ui.com/docs/components/radix/hover-card",
    "status": "collected",
    "description": "源自 Animate UI 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "AnimateUI",
      "Hover",
      "Component"
    ],
    "componentKey": "animate-ui-radix-hover-card-demo"
  },
  {
    "id": "animate-ui-radix-popover",
    "name": "Animate UI Popover",
    "nameCn": "Animate UI Popover 交互式组件",
    "category": "component",
    "siteId": "animate-ui",
    "siteName": "Animate UI",
    "siteUrl": "https://animate-ui.com",
    "originUrl": "https://animate-ui.com/docs/components/radix/popover",
    "status": "collected",
    "description": "源自 Animate UI 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "AnimateUI",
      "Popover",
      "Component"
    ],
    "componentKey": "animate-ui-radix-popover-demo"
  },
  {
    "id": "animate-ui-radix-preview-link-card",
    "name": "Animate UI Preview Link Card",
    "nameCn": "Animate UI Preview Link Card 交互式组件",
    "category": "component",
    "siteId": "animate-ui",
    "siteName": "Animate UI",
    "siteUrl": "https://animate-ui.com",
    "originUrl": "https://animate-ui.com/docs/components/radix/preview-link-card",
    "status": "collected",
    "description": "源自 Animate UI 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "AnimateUI",
      "Preview",
      "Component"
    ],
    "componentKey": "animate-ui-radix-preview-link-card-demo"
  },
  {
    "id": "animate-ui-radix-progress",
    "name": "Animate UI Progress",
    "nameCn": "Animate UI Progress 交互式组件",
    "category": "component",
    "siteId": "animate-ui",
    "siteName": "Animate UI",
    "siteUrl": "https://animate-ui.com",
    "originUrl": "https://animate-ui.com/docs/components/radix/progress",
    "status": "collected",
    "description": "源自 Animate UI 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "AnimateUI",
      "Progress",
      "Component"
    ],
    "componentKey": "animate-ui-radix-progress-demo"
  },
  {
    "id": "animate-ui-radix-radio-group",
    "name": "Animate UI Radio Group",
    "nameCn": "Animate UI Radio Group 交互式组件",
    "category": "component",
    "siteId": "animate-ui",
    "siteName": "Animate UI",
    "siteUrl": "https://animate-ui.com",
    "originUrl": "https://animate-ui.com/docs/components/radix/radio-group",
    "status": "collected",
    "description": "源自 Animate UI 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "AnimateUI",
      "Radio",
      "Component"
    ],
    "componentKey": "animate-ui-radix-radio-group-demo"
  },
  {
    "id": "animate-ui-radix-sheet",
    "name": "Animate UI Sheet",
    "nameCn": "Animate UI Sheet 交互式组件",
    "category": "component",
    "siteId": "animate-ui",
    "siteName": "Animate UI",
    "siteUrl": "https://animate-ui.com",
    "originUrl": "https://animate-ui.com/docs/components/radix/sheet",
    "status": "collected",
    "description": "源自 Animate UI 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "AnimateUI",
      "Sheet",
      "Component"
    ],
    "componentKey": "animate-ui-radix-sheet-demo"
  },
  {
    "id": "animate-ui-radix-sidebar",
    "name": "Animate UI Sidebar",
    "nameCn": "Animate UI Sidebar 交互式组件",
    "category": "component",
    "siteId": "animate-ui",
    "siteName": "Animate UI",
    "siteUrl": "https://animate-ui.com",
    "originUrl": "https://animate-ui.com/docs/components/radix/sidebar",
    "status": "collected",
    "description": "源自 Animate UI 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "AnimateUI",
      "Sidebar",
      "Component"
    ],
    "componentKey": "animate-ui-radix-sidebar-demo"
  },
  {
    "id": "animate-ui-radix-switch",
    "name": "Animate UI Switch",
    "nameCn": "Animate UI Switch 交互式组件",
    "category": "component",
    "siteId": "animate-ui",
    "siteName": "Animate UI",
    "siteUrl": "https://animate-ui.com",
    "originUrl": "https://animate-ui.com/docs/components/radix/switch",
    "status": "collected",
    "description": "源自 Animate UI 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "AnimateUI",
      "Switch",
      "Component"
    ],
    "componentKey": "animate-ui-radix-switch-demo"
  },
  {
    "id": "animate-ui-radix-tabs",
    "name": "Animate UI Tabs",
    "nameCn": "Animate UI Tabs 交互式组件",
    "category": "component",
    "siteId": "animate-ui",
    "siteName": "Animate UI",
    "siteUrl": "https://animate-ui.com",
    "originUrl": "https://animate-ui.com/docs/components/radix/tabs",
    "status": "collected",
    "description": "源自 Animate UI 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "AnimateUI",
      "Tabs",
      "Component"
    ],
    "componentKey": "animate-ui-radix-tabs-demo"
  },
  {
    "id": "animate-ui-radix-toggle",
    "name": "Animate UI Toggle",
    "nameCn": "Animate UI Toggle 交互式组件",
    "category": "component",
    "siteId": "animate-ui",
    "siteName": "Animate UI",
    "siteUrl": "https://animate-ui.com",
    "originUrl": "https://animate-ui.com/docs/components/radix/toggle",
    "status": "collected",
    "description": "源自 Animate UI 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "AnimateUI",
      "Toggle",
      "Component"
    ],
    "componentKey": "animate-ui-radix-toggle-demo"
  },
  {
    "id": "animate-ui-radix-toggle-group",
    "name": "Animate UI Toggle Group",
    "nameCn": "Animate UI Toggle Group 交互式组件",
    "category": "component",
    "siteId": "animate-ui",
    "siteName": "Animate UI",
    "siteUrl": "https://animate-ui.com",
    "originUrl": "https://animate-ui.com/docs/components/radix/toggle-group",
    "status": "collected",
    "description": "源自 Animate UI 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "AnimateUI",
      "Toggle",
      "Component"
    ],
    "componentKey": "animate-ui-radix-toggle-group-demo"
  },
  {
    "id": "animate-ui-radix-tooltip",
    "name": "Animate UI Tooltip",
    "nameCn": "Animate UI Tooltip 交互式组件",
    "category": "component",
    "siteId": "animate-ui",
    "siteName": "Animate UI",
    "siteUrl": "https://animate-ui.com",
    "originUrl": "https://animate-ui.com/docs/components/radix/tooltip",
    "status": "collected",
    "description": "源自 Animate UI 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "AnimateUI",
      "Tooltip",
      "Component"
    ],
    "componentKey": "animate-ui-radix-tooltip-demo"
  },
  {
    "id": "animate-ui-base-menu",
    "name": "Animate UI Menu",
    "nameCn": "Animate UI Menu 交互式组件",
    "category": "component",
    "siteId": "animate-ui",
    "siteName": "Animate UI",
    "siteUrl": "https://animate-ui.com",
    "originUrl": "https://animate-ui.com/docs/components/base/menu",
    "status": "collected",
    "description": "源自 Animate UI 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "AnimateUI",
      "Menu",
      "Component"
    ],
    "componentKey": "animate-ui-base-menu-demo"
  },
  {
    "id": "animate-ui-base-preview-card",
    "name": "Animate UI Preview Card",
    "nameCn": "Animate UI Preview Card 交互式组件",
    "category": "component",
    "siteId": "animate-ui",
    "siteName": "Animate UI",
    "siteUrl": "https://animate-ui.com",
    "originUrl": "https://animate-ui.com/docs/components/base/preview-card",
    "status": "collected",
    "description": "源自 Animate UI 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "AnimateUI",
      "Preview",
      "Component"
    ],
    "componentKey": "animate-ui-base-preview-card-demo"
  },
  {
    "id": "animate-ui-base-radio",
    "name": "Animate UI Radio",
    "nameCn": "Animate UI Radio 交互式组件",
    "category": "component",
    "siteId": "animate-ui",
    "siteName": "Animate UI",
    "siteUrl": "https://animate-ui.com",
    "originUrl": "https://animate-ui.com/docs/components/base/radio",
    "status": "collected",
    "description": "源自 Animate UI 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "AnimateUI",
      "Radio",
      "Component"
    ],
    "componentKey": "animate-ui-base-radio-demo"
  },
  {
    "id": "animate-ui-buttons-button",
    "name": "Animate UI Button",
    "nameCn": "Animate UI Button 交互式组件",
    "category": "component",
    "siteId": "animate-ui",
    "siteName": "Animate UI",
    "siteUrl": "https://animate-ui.com",
    "originUrl": "https://animate-ui.com/docs/components/buttons/button",
    "status": "collected",
    "description": "源自 Animate UI 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "AnimateUI",
      "Button",
      "Component"
    ],
    "componentKey": "animate-ui-buttons-button-demo"
  },
  {
    "id": "animate-ui-buttons-copy",
    "name": "Animate UI Copy",
    "nameCn": "Animate UI Copy 交互式组件",
    "category": "component",
    "siteId": "animate-ui",
    "siteName": "Animate UI",
    "siteUrl": "https://animate-ui.com",
    "originUrl": "https://animate-ui.com/docs/components/buttons/copy",
    "status": "collected",
    "description": "源自 Animate UI 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "AnimateUI",
      "Copy",
      "Component"
    ],
    "componentKey": "animate-ui-buttons-copy-demo"
  },
  {
    "id": "animate-ui-buttons-flip",
    "name": "Animate UI Flip",
    "nameCn": "Animate UI Flip 交互式组件",
    "category": "component",
    "siteId": "animate-ui",
    "siteName": "Animate UI",
    "siteUrl": "https://animate-ui.com",
    "originUrl": "https://animate-ui.com/docs/components/buttons/flip",
    "status": "collected",
    "description": "源自 Animate UI 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "AnimateUI",
      "Flip",
      "Component"
    ],
    "componentKey": "animate-ui-buttons-flip-demo"
  },
  {
    "id": "animate-ui-buttons-github-stars",
    "name": "Animate UI Github Stars",
    "nameCn": "Animate UI Github Stars 交互式组件",
    "category": "component",
    "siteId": "animate-ui",
    "siteName": "Animate UI",
    "siteUrl": "https://animate-ui.com",
    "originUrl": "https://animate-ui.com/docs/components/buttons/github-stars",
    "status": "collected",
    "description": "源自 Animate UI 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "AnimateUI",
      "Github",
      "Component"
    ],
    "componentKey": "animate-ui-buttons-github-stars-demo"
  },
  {
    "id": "animate-ui-buttons-icon",
    "name": "Animate UI Icon",
    "nameCn": "Animate UI Icon 交互式组件",
    "category": "component",
    "siteId": "animate-ui",
    "siteName": "Animate UI",
    "siteUrl": "https://animate-ui.com",
    "originUrl": "https://animate-ui.com/docs/components/buttons/icon",
    "status": "collected",
    "description": "源自 Animate UI 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "AnimateUI",
      "Icon",
      "Component"
    ],
    "componentKey": "animate-ui-buttons-icon-demo"
  },
  {
    "id": "animate-ui-buttons-liquid",
    "name": "Animate UI Liquid",
    "nameCn": "Animate UI Liquid 交互式组件",
    "category": "component",
    "siteId": "animate-ui",
    "siteName": "Animate UI",
    "siteUrl": "https://animate-ui.com",
    "originUrl": "https://animate-ui.com/docs/components/buttons/liquid",
    "status": "collected",
    "description": "源自 Animate UI 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "AnimateUI",
      "Liquid",
      "Component"
    ],
    "componentKey": "animate-ui-buttons-liquid-demo"
  },
  {
    "id": "animate-ui-buttons-ripple",
    "name": "Animate UI Ripple",
    "nameCn": "Animate UI Ripple 交互式组件",
    "category": "component",
    "siteId": "animate-ui",
    "siteName": "Animate UI",
    "siteUrl": "https://animate-ui.com",
    "originUrl": "https://animate-ui.com/docs/components/buttons/ripple",
    "status": "collected",
    "description": "源自 Animate UI 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "AnimateUI",
      "Ripple",
      "Component"
    ],
    "componentKey": "animate-ui-buttons-ripple-demo"
  },
  {
    "id": "animate-ui-buttons-theme-toggler",
    "name": "Animate UI Theme Toggler",
    "nameCn": "Animate UI Theme Toggler 交互式组件",
    "category": "component",
    "siteId": "animate-ui",
    "siteName": "Animate UI",
    "siteUrl": "https://animate-ui.com",
    "originUrl": "https://animate-ui.com/docs/components/buttons/theme-toggler",
    "status": "collected",
    "description": "源自 Animate UI 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "AnimateUI",
      "Theme",
      "Component"
    ],
    "componentKey": "animate-ui-buttons-theme-toggler-demo"
  },
  {
    "id": "animate-ui-backgrounds-bubble",
    "name": "Animate UI Bubble",
    "nameCn": "Animate UI Bubble 交互式组件",
    "category": "component",
    "siteId": "animate-ui",
    "siteName": "Animate UI",
    "siteUrl": "https://animate-ui.com",
    "originUrl": "https://animate-ui.com/docs/components/backgrounds/bubble",
    "status": "collected",
    "description": "源自 Animate UI 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "AnimateUI",
      "Bubble",
      "Component"
    ],
    "componentKey": "animate-ui-backgrounds-bubble-demo"
  },
  {
    "id": "animate-ui-backgrounds-fireworks",
    "name": "Animate UI Fireworks",
    "nameCn": "Animate UI Fireworks 交互式组件",
    "category": "component",
    "siteId": "animate-ui",
    "siteName": "Animate UI",
    "siteUrl": "https://animate-ui.com",
    "originUrl": "https://animate-ui.com/docs/components/backgrounds/fireworks",
    "status": "collected",
    "description": "源自 Animate UI 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "AnimateUI",
      "Fireworks",
      "Component"
    ],
    "componentKey": "animate-ui-backgrounds-fireworks-demo"
  },
  {
    "id": "animate-ui-backgrounds-gradient",
    "name": "Animate UI Gradient",
    "nameCn": "Animate UI Gradient 交互式组件",
    "category": "component",
    "siteId": "animate-ui",
    "siteName": "Animate UI",
    "siteUrl": "https://animate-ui.com",
    "originUrl": "https://animate-ui.com/docs/components/backgrounds/gradient",
    "status": "collected",
    "description": "源自 Animate UI 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "AnimateUI",
      "Gradient",
      "Component"
    ],
    "componentKey": "animate-ui-backgrounds-gradient-demo"
  },
  {
    "id": "animate-ui-backgrounds-gravity-stars",
    "name": "Animate UI Gravity Stars",
    "nameCn": "Animate UI Gravity Stars 交互式组件",
    "category": "component",
    "siteId": "animate-ui",
    "siteName": "Animate UI",
    "siteUrl": "https://animate-ui.com",
    "originUrl": "https://animate-ui.com/docs/components/backgrounds/gravity-stars",
    "status": "collected",
    "description": "源自 Animate UI 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "AnimateUI",
      "Gravity",
      "Component"
    ],
    "componentKey": "animate-ui-backgrounds-gravity-stars-demo"
  },
  {
    "id": "animate-ui-backgrounds-hexagon",
    "name": "Animate UI Hexagon",
    "nameCn": "Animate UI Hexagon 交互式组件",
    "category": "component",
    "siteId": "animate-ui",
    "siteName": "Animate UI",
    "siteUrl": "https://animate-ui.com",
    "originUrl": "https://animate-ui.com/docs/components/backgrounds/hexagon",
    "status": "collected",
    "description": "源自 Animate UI 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "AnimateUI",
      "Hexagon",
      "Component"
    ],
    "componentKey": "animate-ui-backgrounds-hexagon-demo"
  },
  {
    "id": "animate-ui-backgrounds-hole",
    "name": "Animate UI Hole",
    "nameCn": "Animate UI Hole 交互式组件",
    "category": "component",
    "siteId": "animate-ui",
    "siteName": "Animate UI",
    "siteUrl": "https://animate-ui.com",
    "originUrl": "https://animate-ui.com/docs/components/backgrounds/hole",
    "status": "collected",
    "description": "源自 Animate UI 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "AnimateUI",
      "Hole",
      "Component"
    ],
    "componentKey": "animate-ui-backgrounds-hole-demo"
  },
  {
    "id": "animate-ui-backgrounds-stars",
    "name": "Animate UI Stars",
    "nameCn": "Animate UI Stars 交互式组件",
    "category": "component",
    "siteId": "animate-ui",
    "siteName": "Animate UI",
    "siteUrl": "https://animate-ui.com",
    "originUrl": "https://animate-ui.com/docs/components/backgrounds/stars",
    "status": "collected",
    "description": "源自 Animate UI 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "AnimateUI",
      "Stars",
      "Component"
    ],
    "componentKey": "animate-ui-backgrounds-stars-demo"
  },
  {
    "id": "animate-ui-community-flip-card",
    "name": "Animate UI Flip Card",
    "nameCn": "Animate UI Flip Card 交互式组件",
    "category": "component",
    "siteId": "animate-ui",
    "siteName": "Animate UI",
    "siteUrl": "https://animate-ui.com",
    "originUrl": "https://animate-ui.com/docs/components/community/flip-card",
    "status": "collected",
    "description": "源自 Animate UI 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "AnimateUI",
      "Flip",
      "Component"
    ],
    "componentKey": "animate-ui-community-flip-card-demo"
  },
  {
    "id": "animate-ui-community-management-bar",
    "name": "Animate UI Management Bar",
    "nameCn": "Animate UI Management Bar 交互式组件",
    "category": "component",
    "siteId": "animate-ui",
    "siteName": "Animate UI",
    "siteUrl": "https://animate-ui.com",
    "originUrl": "https://animate-ui.com/docs/components/community/management-bar",
    "status": "collected",
    "description": "源自 Animate UI 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "AnimateUI",
      "Management",
      "Component"
    ],
    "componentKey": "animate-ui-community-management-bar-demo"
  },
  {
    "id": "animate-ui-community-motion-carousel",
    "name": "Animate UI Motion Carousel",
    "nameCn": "Animate UI Motion Carousel 交互式组件",
    "category": "component",
    "siteId": "animate-ui",
    "siteName": "Animate UI",
    "siteUrl": "https://animate-ui.com",
    "originUrl": "https://animate-ui.com/docs/components/community/motion-carousel",
    "status": "collected",
    "description": "源自 Animate UI 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "AnimateUI",
      "Motion",
      "Component"
    ],
    "componentKey": "animate-ui-community-motion-carousel-demo"
  },
  {
    "id": "animate-ui-community-notification-list",
    "name": "Animate UI Notification List",
    "nameCn": "Animate UI Notification List 交互式组件",
    "category": "component",
    "siteId": "animate-ui",
    "siteName": "Animate UI",
    "siteUrl": "https://animate-ui.com",
    "originUrl": "https://animate-ui.com/docs/components/community/notification-list",
    "status": "collected",
    "description": "源自 Animate UI 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "AnimateUI",
      "Notification",
      "Component"
    ],
    "componentKey": "animate-ui-community-notification-list-demo"
  },
  {
    "id": "animate-ui-community-pin-list",
    "name": "Animate UI Pin List",
    "nameCn": "Animate UI Pin List 交互式组件",
    "category": "component",
    "siteId": "animate-ui",
    "siteName": "Animate UI",
    "siteUrl": "https://animate-ui.com",
    "originUrl": "https://animate-ui.com/docs/components/community/pin-list",
    "status": "collected",
    "description": "源自 Animate UI 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "AnimateUI",
      "Pin",
      "Component"
    ],
    "componentKey": "animate-ui-community-pin-list-demo"
  },
  {
    "id": "animate-ui-community-playful-todolist",
    "name": "Animate UI Playful Todolist",
    "nameCn": "Animate UI Playful Todolist 交互式组件",
    "category": "component",
    "siteId": "animate-ui",
    "siteName": "Animate UI",
    "siteUrl": "https://animate-ui.com",
    "originUrl": "https://animate-ui.com/docs/components/community/playful-todolist",
    "status": "collected",
    "description": "源自 Animate UI 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "AnimateUI",
      "Playful",
      "Component"
    ],
    "componentKey": "animate-ui-community-playful-todolist-demo"
  },
  {
    "id": "animate-ui-community-radial-intro",
    "name": "Animate UI Radial Intro",
    "nameCn": "Animate UI Radial Intro 交互式组件",
    "category": "component",
    "siteId": "animate-ui",
    "siteName": "Animate UI",
    "siteUrl": "https://animate-ui.com",
    "originUrl": "https://animate-ui.com/docs/components/community/radial-intro",
    "status": "collected",
    "description": "源自 Animate UI 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "AnimateUI",
      "Radial",
      "Component"
    ],
    "componentKey": "animate-ui-community-radial-intro-demo"
  },
  {
    "id": "animate-ui-community-radial-menu",
    "name": "Animate UI Radial Menu",
    "nameCn": "Animate UI Radial Menu 交互式组件",
    "category": "component",
    "siteId": "animate-ui",
    "siteName": "Animate UI",
    "siteUrl": "https://animate-ui.com",
    "originUrl": "https://animate-ui.com/docs/components/community/radial-menu",
    "status": "collected",
    "description": "源自 Animate UI 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "AnimateUI",
      "Radial",
      "Component"
    ],
    "componentKey": "animate-ui-community-radial-menu-demo"
  },
  {
    "id": "animate-ui-community-radial-nav",
    "name": "Animate UI Radial Nav",
    "nameCn": "Animate UI Radial Nav 交互式组件",
    "category": "component",
    "siteId": "animate-ui",
    "siteName": "Animate UI",
    "siteUrl": "https://animate-ui.com",
    "originUrl": "https://animate-ui.com/docs/components/community/radial-nav",
    "status": "collected",
    "description": "源自 Animate UI 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "AnimateUI",
      "Radial",
      "Component"
    ],
    "componentKey": "animate-ui-community-radial-nav-demo"
  },
  {
    "id": "animate-ui-community-share-button",
    "name": "Animate UI Share Button",
    "nameCn": "Animate UI Share Button 交互式组件",
    "category": "component",
    "siteId": "animate-ui",
    "siteName": "Animate UI",
    "siteUrl": "https://animate-ui.com",
    "originUrl": "https://animate-ui.com/docs/components/community/share-button",
    "status": "collected",
    "description": "源自 Animate UI 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "AnimateUI",
      "Share",
      "Component"
    ],
    "componentKey": "animate-ui-community-share-button-demo"
  },
  {
    "id": "animate-ui-community-user-presence-avatar",
    "name": "Animate UI User Presence Avatar",
    "nameCn": "Animate UI User Presence Avatar 交互式组件",
    "category": "component",
    "siteId": "animate-ui",
    "siteName": "Animate UI",
    "siteUrl": "https://animate-ui.com",
    "originUrl": "https://animate-ui.com/docs/components/community/user-presence-avatar",
    "status": "collected",
    "description": "源自 Animate UI 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "AnimateUI",
      "User",
      "Component"
    ],
    "componentKey": "animate-ui-community-user-presence-avatar-demo"
  },
  {
    "id": "kokonut-ai-input-search",
    "name": "Kokonut UI Ai Input Search",
    "nameCn": "Kokonut UI Ai Input Search 交互式组件",
    "category": "component",
    "siteId": "kokonut",
    "siteName": "Kokonut UI",
    "siteUrl": "https://kokonutui.com",
    "originUrl": "https://kokonutui.com/components/ai-input-search",
    "status": "collected",
    "description": "源自 Kokonut UI 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "KokonutUI",
      "Ai",
      "Component"
    ],
    "componentKey": "kokonut-ai-input-search-demo"
  },
  {
    "id": "kokonut-ai-loading-indicator",
    "name": "Kokonut UI Ai Loading Indicator",
    "nameCn": "Kokonut UI Ai Loading Indicator 交互式组件",
    "category": "component",
    "siteId": "kokonut",
    "siteName": "Kokonut UI",
    "siteUrl": "https://kokonutui.com",
    "originUrl": "https://kokonutui.com/components/ai-loading-indicator",
    "status": "collected",
    "description": "源自 Kokonut UI 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "KokonutUI",
      "Ai",
      "Component"
    ],
    "componentKey": "kokonut-ai-loading-indicator-demo"
  },
  {
    "id": "kokonut-bento-profile",
    "name": "Kokonut UI Bento Profile",
    "nameCn": "Kokonut UI Bento Profile 交互式组件",
    "category": "component",
    "siteId": "kokonut",
    "siteName": "Kokonut UI",
    "siteUrl": "https://kokonutui.com",
    "originUrl": "https://kokonutui.com/components/bento-profile",
    "status": "collected",
    "description": "源自 Kokonut UI 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "KokonutUI",
      "Bento",
      "Component"
    ],
    "componentKey": "kokonut-bento-profile-demo"
  },
  {
    "id": "kokonut-card-stack-swipe",
    "name": "Kokonut UI Card Stack Swipe",
    "nameCn": "Kokonut UI Card Stack Swipe 交互式组件",
    "category": "component",
    "siteId": "kokonut",
    "siteName": "Kokonut UI",
    "siteUrl": "https://kokonutui.com",
    "originUrl": "https://kokonutui.com/components/card-stack-swipe",
    "status": "collected",
    "description": "源自 Kokonut UI 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "KokonutUI",
      "Card",
      "Component"
    ],
    "componentKey": "kokonut-card-stack-swipe-demo"
  },
  {
    "id": "kokonut-pricing-cards",
    "name": "Kokonut UI Pricing Cards",
    "nameCn": "Kokonut UI Pricing Cards 交互式组件",
    "category": "component",
    "siteId": "kokonut",
    "siteName": "Kokonut UI",
    "siteUrl": "https://kokonutui.com",
    "originUrl": "https://kokonutui.com/components/pricing-cards",
    "status": "collected",
    "description": "源自 Kokonut UI 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "KokonutUI",
      "Pricing",
      "Component"
    ],
    "componentKey": "kokonut-pricing-cards-demo"
  },
  {
    "id": "kokonut-action-menu-dropdown",
    "name": "Kokonut UI Action Menu Dropdown",
    "nameCn": "Kokonut UI Action Menu Dropdown 交互式组件",
    "category": "component",
    "siteId": "kokonut",
    "siteName": "Kokonut UI",
    "siteUrl": "https://kokonutui.com",
    "originUrl": "https://kokonutui.com/components/action-menu-dropdown",
    "status": "collected",
    "description": "源自 Kokonut UI 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "KokonutUI",
      "Action",
      "Component"
    ],
    "componentKey": "kokonut-action-menu-dropdown-demo"
  },
  {
    "id": "kokonut-currency-converter",
    "name": "Kokonut UI Currency Converter",
    "nameCn": "Kokonut UI Currency Converter 交互式组件",
    "category": "component",
    "siteId": "kokonut",
    "siteName": "Kokonut UI",
    "siteUrl": "https://kokonutui.com",
    "originUrl": "https://kokonutui.com/components/currency-converter",
    "status": "collected",
    "description": "源自 Kokonut UI 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "KokonutUI",
      "Currency",
      "Component"
    ],
    "componentKey": "kokonut-currency-converter-demo"
  },
  {
    "id": "kokonut-status-badge-glow",
    "name": "Kokonut UI Status Badge Glow",
    "nameCn": "Kokonut UI Status Badge Glow 交互式组件",
    "category": "component",
    "siteId": "kokonut",
    "siteName": "Kokonut UI",
    "siteUrl": "https://kokonutui.com",
    "originUrl": "https://kokonutui.com/components/status-badge-glow",
    "status": "collected",
    "description": "源自 Kokonut UI 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "KokonutUI",
      "Status",
      "Component"
    ],
    "componentKey": "kokonut-status-badge-glow-demo"
  },
  {
    "id": "kokonut-avatar-stack",
    "name": "Kokonut UI Avatar Stack",
    "nameCn": "Kokonut UI Avatar Stack 交互式组件",
    "category": "component",
    "siteId": "kokonut",
    "siteName": "Kokonut UI",
    "siteUrl": "https://kokonutui.com",
    "originUrl": "https://kokonutui.com/components/avatar-stack",
    "status": "collected",
    "description": "源自 Kokonut UI 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "KokonutUI",
      "Avatar",
      "Component"
    ],
    "componentKey": "kokonut-avatar-stack-demo"
  },
  {
    "id": "kokonut-dashboard-metric",
    "name": "Kokonut UI Dashboard Metric",
    "nameCn": "Kokonut UI Dashboard Metric 交互式组件",
    "category": "component",
    "siteId": "kokonut",
    "siteName": "Kokonut UI",
    "siteUrl": "https://kokonutui.com",
    "originUrl": "https://kokonutui.com/components/dashboard-metric",
    "status": "collected",
    "description": "源自 Kokonut UI 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "KokonutUI",
      "Dashboard",
      "Component"
    ],
    "componentKey": "kokonut-dashboard-metric-demo"
  },
  {
    "id": "kokonut-notification-pill",
    "name": "Kokonut UI Notification Pill",
    "nameCn": "Kokonut UI Notification Pill 交互式组件",
    "category": "component",
    "siteId": "kokonut",
    "siteName": "Kokonut UI",
    "siteUrl": "https://kokonutui.com",
    "originUrl": "https://kokonutui.com/components/notification-pill",
    "status": "collected",
    "description": "源自 Kokonut UI 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "KokonutUI",
      "Notification",
      "Component"
    ],
    "componentKey": "kokonut-notification-pill-demo"
  },
  {
    "id": "kokonut-feature-split-bento",
    "name": "Kokonut UI Feature Split Bento",
    "nameCn": "Kokonut UI Feature Split Bento 交互式组件",
    "category": "component",
    "siteId": "kokonut",
    "siteName": "Kokonut UI",
    "siteUrl": "https://kokonutui.com",
    "originUrl": "https://kokonutui.com/components/feature-split-bento",
    "status": "collected",
    "description": "源自 Kokonut UI 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "KokonutUI",
      "Feature",
      "Component"
    ],
    "componentKey": "kokonut-feature-split-bento-demo"
  },
  {
    "id": "kokonut-stats-grid",
    "name": "Kokonut UI Stats Grid",
    "nameCn": "Kokonut UI Stats Grid 交互式组件",
    "category": "component",
    "siteId": "kokonut",
    "siteName": "Kokonut UI",
    "siteUrl": "https://kokonutui.com",
    "originUrl": "https://kokonutui.com/components/stats-grid",
    "status": "collected",
    "description": "源自 Kokonut UI 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "KokonutUI",
      "Stats",
      "Component"
    ],
    "componentKey": "kokonut-stats-grid-demo"
  },
  {
    "id": "kokonut-timeline-stepper",
    "name": "Kokonut UI Timeline Stepper",
    "nameCn": "Kokonut UI Timeline Stepper 交互式组件",
    "category": "component",
    "siteId": "kokonut",
    "siteName": "Kokonut UI",
    "siteUrl": "https://kokonutui.com",
    "originUrl": "https://kokonutui.com/components/timeline-stepper",
    "status": "collected",
    "description": "源自 Kokonut UI 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "KokonutUI",
      "Timeline",
      "Component"
    ],
    "componentKey": "kokonut-timeline-stepper-demo"
  },
  {
    "id": "kokonut-feedback-stars",
    "name": "Kokonut UI Feedback Stars",
    "nameCn": "Kokonut UI Feedback Stars 交互式组件",
    "category": "component",
    "siteId": "kokonut",
    "siteName": "Kokonut UI",
    "siteUrl": "https://kokonutui.com",
    "originUrl": "https://kokonutui.com/components/feedback-stars",
    "status": "collected",
    "description": "源自 Kokonut UI 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "KokonutUI",
      "Feedback",
      "Component"
    ],
    "componentKey": "kokonut-feedback-stars-demo"
  },
  {
    "id": "kokonut-modern-hero-split",
    "name": "Kokonut UI Modern Hero Split",
    "nameCn": "Kokonut UI Modern Hero Split 交互式组件",
    "category": "component",
    "siteId": "kokonut",
    "siteName": "Kokonut UI",
    "siteUrl": "https://kokonutui.com",
    "originUrl": "https://kokonutui.com/components/modern-hero-split",
    "status": "collected",
    "description": "源自 Kokonut UI 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "KokonutUI",
      "Modern",
      "Component"
    ],
    "componentKey": "kokonut-modern-hero-split-demo"
  },
  {
    "id": "eldora-animated-badge",
    "name": "Eldora UI Animated Badge",
    "nameCn": "Eldora UI Animated Badge 交互式组件",
    "category": "component",
    "siteId": "eldora",
    "siteName": "Eldora UI",
    "siteUrl": "https://www.eldoraui.site",
    "originUrl": "https://www.eldoraui.site/docs/components/animated-badge",
    "status": "collected",
    "description": "源自 Eldora UI 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "EldoraUI",
      "Animated",
      "Component"
    ],
    "componentKey": "eldora-animated-badge-demo"
  },
  {
    "id": "eldora-animated-frameworks",
    "name": "Eldora UI Animated Frameworks",
    "nameCn": "Eldora UI Animated Frameworks 交互式组件",
    "category": "component",
    "siteId": "eldora",
    "siteName": "Eldora UI",
    "siteUrl": "https://www.eldoraui.site",
    "originUrl": "https://www.eldoraui.site/docs/components/animated-frameworks",
    "status": "collected",
    "description": "源自 Eldora UI 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "EldoraUI",
      "Animated",
      "Component"
    ],
    "componentKey": "eldora-animated-frameworks-demo"
  },
  {
    "id": "eldora-animated-list",
    "name": "Eldora UI Animated List",
    "nameCn": "Eldora UI Animated List 交互式组件",
    "category": "component",
    "siteId": "eldora",
    "siteName": "Eldora UI",
    "siteUrl": "https://www.eldoraui.site",
    "originUrl": "https://www.eldoraui.site/docs/components/animated-list",
    "status": "collected",
    "description": "源自 Eldora UI 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "EldoraUI",
      "Animated",
      "Component"
    ],
    "componentKey": "eldora-animated-list-demo"
  },
  {
    "id": "eldora-animated-shiny-button",
    "name": "Eldora UI Animated Shiny Button",
    "nameCn": "Eldora UI Animated Shiny Button 交互式组件",
    "category": "component",
    "siteId": "eldora",
    "siteName": "Eldora UI",
    "siteUrl": "https://www.eldoraui.site",
    "originUrl": "https://www.eldoraui.site/docs/components/animated-shiny-button",
    "status": "collected",
    "description": "源自 Eldora UI 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "EldoraUI",
      "Animated",
      "Component"
    ],
    "componentKey": "eldora-animated-shiny-button-demo"
  },
  {
    "id": "eldora-blur-in-text",
    "name": "Eldora UI Blur In Text",
    "nameCn": "Eldora UI Blur In Text 交互式组件",
    "category": "component",
    "siteId": "eldora",
    "siteName": "Eldora UI",
    "siteUrl": "https://www.eldoraui.site",
    "originUrl": "https://www.eldoraui.site/docs/components/blur-in-text",
    "status": "collected",
    "description": "源自 Eldora UI 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "EldoraUI",
      "Blur",
      "Component"
    ],
    "componentKey": "eldora-blur-in-text-demo"
  },
  {
    "id": "eldora-card-flip-hover",
    "name": "Eldora UI Card Flip Hover",
    "nameCn": "Eldora UI Card Flip Hover 交互式组件",
    "category": "component",
    "siteId": "eldora",
    "siteName": "Eldora UI",
    "siteUrl": "https://www.eldoraui.site",
    "originUrl": "https://www.eldoraui.site/docs/components/card-flip-hover",
    "status": "collected",
    "description": "源自 Eldora UI 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "EldoraUI",
      "Card",
      "Component"
    ],
    "componentKey": "eldora-card-flip-hover-demo"
  },
  {
    "id": "eldora-clerk-otp",
    "name": "Eldora UI Clerk Otp",
    "nameCn": "Eldora UI Clerk Otp 交互式组件",
    "category": "component",
    "siteId": "eldora",
    "siteName": "Eldora UI",
    "siteUrl": "https://www.eldoraui.site",
    "originUrl": "https://www.eldoraui.site/docs/components/clerk-otp",
    "status": "collected",
    "description": "源自 Eldora UI 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "EldoraUI",
      "Clerk",
      "Component"
    ],
    "componentKey": "eldora-clerk-otp-demo"
  },
  {
    "id": "eldora-cobe-globe",
    "name": "Eldora UI Cobe Globe",
    "nameCn": "Eldora UI Cobe Globe 交互式组件",
    "category": "component",
    "siteId": "eldora",
    "siteName": "Eldora UI",
    "siteUrl": "https://www.eldoraui.site",
    "originUrl": "https://www.eldoraui.site/docs/components/cobe-globe",
    "status": "collected",
    "description": "源自 Eldora UI 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "EldoraUI",
      "Cobe",
      "Component"
    ],
    "componentKey": "eldora-cobe-globe-demo"
  },
  {
    "id": "eldora-dock-text",
    "name": "Eldora UI Dock Text",
    "nameCn": "Eldora UI Dock Text 交互式组件",
    "category": "component",
    "siteId": "eldora",
    "siteName": "Eldora UI",
    "siteUrl": "https://www.eldoraui.site",
    "originUrl": "https://www.eldoraui.site/docs/components/dock-text",
    "status": "collected",
    "description": "源自 Eldora UI 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "EldoraUI",
      "Dock",
      "Component"
    ],
    "componentKey": "eldora-dock-text-demo"
  },
  {
    "id": "eldora-fade-text",
    "name": "Eldora UI Fade Text",
    "nameCn": "Eldora UI Fade Text 交互式组件",
    "category": "component",
    "siteId": "eldora",
    "siteName": "Eldora UI",
    "siteUrl": "https://www.eldoraui.site",
    "originUrl": "https://www.eldoraui.site/docs/components/fade-text",
    "status": "collected",
    "description": "源自 Eldora UI 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "EldoraUI",
      "Fade",
      "Component"
    ],
    "componentKey": "eldora-fade-text-demo"
  },
  {
    "id": "eldora-font-weight-text",
    "name": "Eldora UI Font Weight Text",
    "nameCn": "Eldora UI Font Weight Text 交互式组件",
    "category": "component",
    "siteId": "eldora",
    "siteName": "Eldora UI",
    "siteUrl": "https://www.eldoraui.site",
    "originUrl": "https://www.eldoraui.site/docs/components/font-weight-text",
    "status": "collected",
    "description": "源自 Eldora UI 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "EldoraUI",
      "Font",
      "Component"
    ],
    "componentKey": "eldora-font-weight-text-demo"
  },
  {
    "id": "eldora-github-inline-comments",
    "name": "Eldora UI Github Inline Comments",
    "nameCn": "Eldora UI Github Inline Comments 交互式组件",
    "category": "component",
    "siteId": "eldora",
    "siteName": "Eldora UI",
    "siteUrl": "https://www.eldoraui.site",
    "originUrl": "https://www.eldoraui.site/docs/components/github-inline-comments",
    "status": "collected",
    "description": "源自 Eldora UI 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "EldoraUI",
      "Github",
      "Component"
    ],
    "componentKey": "eldora-github-inline-comments-demo"
  },
  {
    "id": "eldora-gradual-spacing-text",
    "name": "Eldora UI Gradual Spacing Text",
    "nameCn": "Eldora UI Gradual Spacing Text 交互式组件",
    "category": "component",
    "siteId": "eldora",
    "siteName": "Eldora UI",
    "siteUrl": "https://www.eldoraui.site",
    "originUrl": "https://www.eldoraui.site/docs/components/gradual-spacing-text",
    "status": "collected",
    "description": "源自 Eldora UI 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "EldoraUI",
      "Gradual",
      "Component"
    ],
    "componentKey": "eldora-gradual-spacing-text-demo"
  },
  {
    "id": "eldora-grid",
    "name": "Eldora UI Grid",
    "nameCn": "Eldora UI Grid 交互式组件",
    "category": "component",
    "siteId": "eldora",
    "siteName": "Eldora UI",
    "siteUrl": "https://www.eldoraui.site",
    "originUrl": "https://www.eldoraui.site/docs/components/grid",
    "status": "collected",
    "description": "源自 Eldora UI 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "EldoraUI",
      "Grid",
      "Component"
    ],
    "componentKey": "eldora-grid-demo"
  },
  {
    "id": "eldora-hacker-background",
    "name": "Eldora UI Hacker Background",
    "nameCn": "Eldora UI Hacker Background 交互式组件",
    "category": "component",
    "siteId": "eldora",
    "siteName": "Eldora UI",
    "siteUrl": "https://www.eldoraui.site",
    "originUrl": "https://www.eldoraui.site/docs/components/hacker-background",
    "status": "collected",
    "description": "源自 Eldora UI 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "EldoraUI",
      "Hacker",
      "Component"
    ],
    "componentKey": "eldora-hacker-background-demo"
  },
  {
    "id": "eldora-integrations",
    "name": "Eldora UI Integrations",
    "nameCn": "Eldora UI Integrations 交互式组件",
    "category": "component",
    "siteId": "eldora",
    "siteName": "Eldora UI",
    "siteUrl": "https://www.eldoraui.site",
    "originUrl": "https://www.eldoraui.site/docs/components/integrations",
    "status": "collected",
    "description": "源自 Eldora UI 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "EldoraUI",
      "Integrations",
      "Component"
    ],
    "componentKey": "eldora-integrations-demo"
  },
  {
    "id": "eldora-ipad",
    "name": "Eldora UI Ipad",
    "nameCn": "Eldora UI Ipad 交互式组件",
    "category": "component",
    "siteId": "eldora",
    "siteName": "Eldora UI",
    "siteUrl": "https://www.eldoraui.site",
    "originUrl": "https://www.eldoraui.site/docs/components/ipad",
    "status": "collected",
    "description": "源自 Eldora UI 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "EldoraUI",
      "Ipad",
      "Component"
    ],
    "componentKey": "eldora-ipad-demo"
  },
  {
    "id": "eldora-letter-pull-up-text",
    "name": "Eldora UI Letter Pull Up Text",
    "nameCn": "Eldora UI Letter Pull Up Text 交互式组件",
    "category": "component",
    "siteId": "eldora",
    "siteName": "Eldora UI",
    "siteUrl": "https://www.eldoraui.site",
    "originUrl": "https://www.eldoraui.site/docs/components/letter-pull-up-text",
    "status": "collected",
    "description": "源自 Eldora UI 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "EldoraUI",
      "Letter",
      "Component"
    ],
    "componentKey": "eldora-letter-pull-up-text-demo"
  },
  {
    "id": "eldora-live-button",
    "name": "Eldora UI Live Button",
    "nameCn": "Eldora UI Live Button 交互式组件",
    "category": "component",
    "siteId": "eldora",
    "siteName": "Eldora UI",
    "siteUrl": "https://www.eldoraui.site",
    "originUrl": "https://www.eldoraui.site/docs/components/live-button",
    "status": "collected",
    "description": "源自 Eldora UI 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "EldoraUI",
      "Live",
      "Component"
    ],
    "componentKey": "eldora-live-button-demo"
  },
  {
    "id": "eldora-logo-timeline",
    "name": "Eldora UI Logo Timeline",
    "nameCn": "Eldora UI Logo Timeline 交互式组件",
    "category": "component",
    "siteId": "eldora",
    "siteName": "Eldora UI",
    "siteUrl": "https://www.eldoraui.site",
    "originUrl": "https://www.eldoraui.site/docs/components/logo-timeline",
    "status": "collected",
    "description": "源自 Eldora UI 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "EldoraUI",
      "Logo",
      "Component"
    ],
    "componentKey": "eldora-logo-timeline-demo"
  },
  {
    "id": "eldora-macbook-pro",
    "name": "Eldora UI Macbook Pro",
    "nameCn": "Eldora UI Macbook Pro 交互式组件",
    "category": "component",
    "siteId": "eldora",
    "siteName": "Eldora UI",
    "siteUrl": "https://www.eldoraui.site",
    "originUrl": "https://www.eldoraui.site/docs/components/macbook-pro",
    "status": "collected",
    "description": "源自 Eldora UI 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "EldoraUI",
      "Macbook",
      "Component"
    ],
    "componentKey": "eldora-macbook-pro-demo"
  },
  {
    "id": "eldora-map",
    "name": "Eldora UI Map",
    "nameCn": "Eldora UI Map 交互式组件",
    "category": "component",
    "siteId": "eldora",
    "siteName": "Eldora UI",
    "siteUrl": "https://www.eldoraui.site",
    "originUrl": "https://www.eldoraui.site/docs/components/map",
    "status": "collected",
    "description": "源自 Eldora UI 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "EldoraUI",
      "Map",
      "Component"
    ],
    "componentKey": "eldora-map-demo"
  },
  {
    "id": "eldora-multi-direction-slide-text",
    "name": "Eldora UI Multi Direction Slide Text",
    "nameCn": "Eldora UI Multi Direction Slide Text 交互式组件",
    "category": "component",
    "siteId": "eldora",
    "siteName": "Eldora UI",
    "siteUrl": "https://www.eldoraui.site",
    "originUrl": "https://www.eldoraui.site/docs/components/multi-direction-slide-text",
    "status": "collected",
    "description": "源自 Eldora UI 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "EldoraUI",
      "Multi",
      "Component"
    ],
    "componentKey": "eldora-multi-direction-slide-text-demo"
  },
  {
    "id": "eldora-novatrix-background",
    "name": "Eldora UI Novatrix Background",
    "nameCn": "Eldora UI Novatrix Background 交互式组件",
    "category": "component",
    "siteId": "eldora",
    "siteName": "Eldora UI",
    "siteUrl": "https://www.eldoraui.site",
    "originUrl": "https://www.eldoraui.site/docs/components/novatrix-background",
    "status": "collected",
    "description": "源自 Eldora UI 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "EldoraUI",
      "Novatrix",
      "Component"
    ],
    "componentKey": "eldora-novatrix-background-demo"
  },
  {
    "id": "eldora-photon-beam",
    "name": "Eldora UI Photon Beam",
    "nameCn": "Eldora UI Photon Beam 交互式组件",
    "category": "component",
    "siteId": "eldora",
    "siteName": "Eldora UI",
    "siteUrl": "https://www.eldoraui.site",
    "originUrl": "https://www.eldoraui.site/docs/components/photon-beam",
    "status": "collected",
    "description": "源自 Eldora UI 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "EldoraUI",
      "Photon",
      "Component"
    ],
    "componentKey": "eldora-photon-beam-demo"
  },
  {
    "id": "eldora-safari-browser",
    "name": "Eldora UI Safari Browser",
    "nameCn": "Eldora UI Safari Browser 交互式组件",
    "category": "component",
    "siteId": "eldora",
    "siteName": "Eldora UI",
    "siteUrl": "https://www.eldoraui.site",
    "originUrl": "https://www.eldoraui.site/docs/components/safari-browser",
    "status": "collected",
    "description": "源自 Eldora UI 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "EldoraUI",
      "Safari",
      "Component"
    ],
    "componentKey": "eldora-safari-browser-demo"
  },
  {
    "id": "eldora-scale-letter-text",
    "name": "Eldora UI Scale Letter Text",
    "nameCn": "Eldora UI Scale Letter Text 交互式组件",
    "category": "component",
    "siteId": "eldora",
    "siteName": "Eldora UI",
    "siteUrl": "https://www.eldoraui.site",
    "originUrl": "https://www.eldoraui.site/docs/components/scale-letter-text",
    "status": "collected",
    "description": "源自 Eldora UI 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "EldoraUI",
      "Scale",
      "Component"
    ],
    "componentKey": "eldora-scale-letter-text-demo"
  },
  {
    "id": "eldora-seperate-away-text",
    "name": "Eldora UI Seperate Away Text",
    "nameCn": "Eldora UI Seperate Away Text 交互式组件",
    "category": "component",
    "siteId": "eldora",
    "siteName": "Eldora UI",
    "siteUrl": "https://www.eldoraui.site",
    "originUrl": "https://www.eldoraui.site/docs/components/seperate-away-text",
    "status": "collected",
    "description": "源自 Eldora UI 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "EldoraUI",
      "Seperate",
      "Component"
    ],
    "componentKey": "eldora-seperate-away-text-demo"
  },
  {
    "id": "eldora-terminal",
    "name": "Eldora UI Terminal",
    "nameCn": "Eldora UI Terminal 交互式组件",
    "category": "component",
    "siteId": "eldora",
    "siteName": "Eldora UI",
    "siteUrl": "https://www.eldoraui.site",
    "originUrl": "https://www.eldoraui.site/docs/components/terminal",
    "status": "collected",
    "description": "源自 Eldora UI 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "EldoraUI",
      "Terminal",
      "Component"
    ],
    "componentKey": "eldora-terminal-demo"
  },
  {
    "id": "eldora-testimonal-slider",
    "name": "Eldora UI Testimonal Slider",
    "nameCn": "Eldora UI Testimonal Slider 交互式组件",
    "category": "component",
    "siteId": "eldora",
    "siteName": "Eldora UI",
    "siteUrl": "https://www.eldoraui.site",
    "originUrl": "https://www.eldoraui.site/docs/components/testimonal-slider",
    "status": "collected",
    "description": "源自 Eldora UI 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "EldoraUI",
      "Testimonal",
      "Component"
    ],
    "componentKey": "eldora-testimonal-slider-demo"
  },
  {
    "id": "eldora-wavy-text",
    "name": "Eldora UI Wavy Text",
    "nameCn": "Eldora UI Wavy Text 交互式组件",
    "category": "component",
    "siteId": "eldora",
    "siteName": "Eldora UI",
    "siteUrl": "https://www.eldoraui.site",
    "originUrl": "https://www.eldoraui.site/docs/components/wavy-text",
    "status": "collected",
    "description": "源自 Eldora UI 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "EldoraUI",
      "Wavy",
      "Component"
    ],
    "componentKey": "eldora-wavy-text-demo"
  },
  {
    "id": "eldora-word-pull-up-text",
    "name": "Eldora UI Word Pull Up Text",
    "nameCn": "Eldora UI Word Pull Up Text 交互式组件",
    "category": "component",
    "siteId": "eldora",
    "siteName": "Eldora UI",
    "siteUrl": "https://www.eldoraui.site",
    "originUrl": "https://www.eldoraui.site/docs/components/word-pull-up-text",
    "status": "collected",
    "description": "源自 Eldora UI 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "EldoraUI",
      "Word",
      "Component"
    ],
    "componentKey": "eldora-word-pull-up-text-demo"
  },
  {
    "id": "motion-primitives-animated-group",
    "name": "Motion Primitives Animated Group",
    "nameCn": "Motion Primitives Animated Group 交互式组件",
    "category": "component",
    "siteId": "motion-primitives",
    "siteName": "Motion Primitives",
    "siteUrl": "https://motion-primitives.com",
    "originUrl": "https://motion-primitives.com/docs/animated-group",
    "status": "collected",
    "description": "源自 Motion Primitives 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "MotionPrimitives",
      "Animated",
      "Component"
    ],
    "componentKey": "motion-primitives-animated-group-demo"
  },
  {
    "id": "motion-primitives-carousel",
    "name": "Motion Primitives Carousel",
    "nameCn": "Motion Primitives Carousel 交互式组件",
    "category": "component",
    "siteId": "motion-primitives",
    "siteName": "Motion Primitives",
    "siteUrl": "https://motion-primitives.com",
    "originUrl": "https://motion-primitives.com/docs/carousel",
    "status": "collected",
    "description": "源自 Motion Primitives 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "MotionPrimitives",
      "Carousel",
      "Component"
    ],
    "componentKey": "motion-primitives-carousel-demo"
  },
  {
    "id": "motion-primitives-cursor",
    "name": "Motion Primitives Cursor",
    "nameCn": "Motion Primitives Cursor 交互式组件",
    "category": "component",
    "siteId": "motion-primitives",
    "siteName": "Motion Primitives",
    "siteUrl": "https://motion-primitives.com",
    "originUrl": "https://motion-primitives.com/docs/cursor",
    "status": "collected",
    "description": "源自 Motion Primitives 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "MotionPrimitives",
      "Cursor",
      "Component"
    ],
    "componentKey": "motion-primitives-cursor-demo"
  },
  {
    "id": "motion-primitives-dialog",
    "name": "Motion Primitives Dialog",
    "nameCn": "Motion Primitives Dialog 交互式组件",
    "category": "component",
    "siteId": "motion-primitives",
    "siteName": "Motion Primitives",
    "siteUrl": "https://motion-primitives.com",
    "originUrl": "https://motion-primitives.com/docs/dialog",
    "status": "collected",
    "description": "源自 Motion Primitives 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "MotionPrimitives",
      "Dialog",
      "Component"
    ],
    "componentKey": "motion-primitives-dialog-demo"
  },
  {
    "id": "motion-primitives-disclosure",
    "name": "Motion Primitives Disclosure",
    "nameCn": "Motion Primitives Disclosure 交互式组件",
    "category": "component",
    "siteId": "motion-primitives",
    "siteName": "Motion Primitives",
    "siteUrl": "https://motion-primitives.com",
    "originUrl": "https://motion-primitives.com/docs/disclosure",
    "status": "collected",
    "description": "源自 Motion Primitives 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "MotionPrimitives",
      "Disclosure",
      "Component"
    ],
    "componentKey": "motion-primitives-disclosure-demo"
  },
  {
    "id": "motion-primitives-drag",
    "name": "Motion Primitives Drag",
    "nameCn": "Motion Primitives Drag 交互式组件",
    "category": "component",
    "siteId": "motion-primitives",
    "siteName": "Motion Primitives",
    "siteUrl": "https://motion-primitives.com",
    "originUrl": "https://motion-primitives.com/docs/drag",
    "status": "collected",
    "description": "源自 Motion Primitives 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "MotionPrimitives",
      "Drag",
      "Component"
    ],
    "componentKey": "motion-primitives-drag-demo"
  },
  {
    "id": "motion-primitives-popover",
    "name": "Motion Primitives Popover",
    "nameCn": "Motion Primitives Popover 交互式组件",
    "category": "component",
    "siteId": "motion-primitives",
    "siteName": "Motion Primitives",
    "siteUrl": "https://motion-primitives.com",
    "originUrl": "https://motion-primitives.com/docs/popover",
    "status": "collected",
    "description": "源自 Motion Primitives 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "MotionPrimitives",
      "Popover",
      "Component"
    ],
    "componentKey": "motion-primitives-popover-demo"
  },
  {
    "id": "motion-primitives-progressive-blur",
    "name": "Motion Primitives Progressive Blur",
    "nameCn": "Motion Primitives Progressive Blur 交互式组件",
    "category": "component",
    "siteId": "motion-primitives",
    "siteName": "Motion Primitives",
    "siteUrl": "https://motion-primitives.com",
    "originUrl": "https://motion-primitives.com/docs/progressive-blur",
    "status": "collected",
    "description": "源自 Motion Primitives 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "MotionPrimitives",
      "Progressive",
      "Component"
    ],
    "componentKey": "motion-primitives-progressive-blur-demo"
  },
  {
    "id": "motion-primitives-scroll-progress",
    "name": "Motion Primitives Scroll Progress",
    "nameCn": "Motion Primitives Scroll Progress 交互式组件",
    "category": "component",
    "siteId": "motion-primitives",
    "siteName": "Motion Primitives",
    "siteUrl": "https://motion-primitives.com",
    "originUrl": "https://motion-primitives.com/docs/scroll-progress",
    "status": "collected",
    "description": "源自 Motion Primitives 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "MotionPrimitives",
      "Scroll",
      "Component"
    ],
    "componentKey": "motion-primitives-scroll-progress-demo"
  },
  {
    "id": "motion-primitives-segmented-control",
    "name": "Motion Primitives Segmented Control",
    "nameCn": "Motion Primitives Segmented Control 交互式组件",
    "category": "component",
    "siteId": "motion-primitives",
    "siteName": "Motion Primitives",
    "siteUrl": "https://motion-primitives.com",
    "originUrl": "https://motion-primitives.com/docs/segmented-control",
    "status": "collected",
    "description": "源自 Motion Primitives 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "MotionPrimitives",
      "Segmented",
      "Component"
    ],
    "componentKey": "motion-primitives-segmented-control-demo"
  },
  {
    "id": "motion-primitives-text-loop",
    "name": "Motion Primitives Text Loop",
    "nameCn": "Motion Primitives Text Loop 交互式组件",
    "category": "component",
    "siteId": "motion-primitives",
    "siteName": "Motion Primitives",
    "siteUrl": "https://motion-primitives.com",
    "originUrl": "https://motion-primitives.com/docs/text-loop",
    "status": "collected",
    "description": "源自 Motion Primitives 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "MotionPrimitives",
      "Text",
      "Component"
    ],
    "componentKey": "motion-primitives-text-loop-demo"
  },
  {
    "id": "motion-primitives-text-morph",
    "name": "Motion Primitives Text Morph",
    "nameCn": "Motion Primitives Text Morph 交互式组件",
    "category": "component",
    "siteId": "motion-primitives",
    "siteName": "Motion Primitives",
    "siteUrl": "https://motion-primitives.com",
    "originUrl": "https://motion-primitives.com/docs/text-morph",
    "status": "collected",
    "description": "源自 Motion Primitives 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "MotionPrimitives",
      "Text",
      "Component"
    ],
    "componentKey": "motion-primitives-text-morph-demo"
  },
  {
    "id": "motion-primitives-text-shuffler",
    "name": "Motion Primitives Text Shuffler",
    "nameCn": "Motion Primitives Text Shuffler 交互式组件",
    "category": "component",
    "siteId": "motion-primitives",
    "siteName": "Motion Primitives",
    "siteUrl": "https://motion-primitives.com",
    "originUrl": "https://motion-primitives.com/docs/text-shuffler",
    "status": "collected",
    "description": "源自 Motion Primitives 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "MotionPrimitives",
      "Text",
      "Component"
    ],
    "componentKey": "motion-primitives-text-shuffler-demo"
  },
  {
    "id": "motion-primitives-toolbar",
    "name": "Motion Primitives Toolbar",
    "nameCn": "Motion Primitives Toolbar 交互式组件",
    "category": "component",
    "siteId": "motion-primitives",
    "siteName": "Motion Primitives",
    "siteUrl": "https://motion-primitives.com",
    "originUrl": "https://motion-primitives.com/docs/toolbar",
    "status": "collected",
    "description": "源自 Motion Primitives 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "MotionPrimitives",
      "Toolbar",
      "Component"
    ],
    "componentKey": "motion-primitives-toolbar-demo"
  },
  {
    "id": "motion-primitives-tooltip",
    "name": "Motion Primitives Tooltip",
    "nameCn": "Motion Primitives Tooltip 交互式组件",
    "category": "component",
    "siteId": "motion-primitives",
    "siteName": "Motion Primitives",
    "siteUrl": "https://motion-primitives.com",
    "originUrl": "https://motion-primitives.com/docs/tooltip",
    "status": "collected",
    "description": "源自 Motion Primitives 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "MotionPrimitives",
      "Tooltip",
      "Component"
    ],
    "componentKey": "motion-primitives-tooltip-demo"
  },
  {
    "id": "motion-primitives-transition-panel",
    "name": "Motion Primitives Transition Panel",
    "nameCn": "Motion Primitives Transition Panel 交互式组件",
    "category": "component",
    "siteId": "motion-primitives",
    "siteName": "Motion Primitives",
    "siteUrl": "https://motion-primitives.com",
    "originUrl": "https://motion-primitives.com/docs/transition-panel",
    "status": "collected",
    "description": "源自 Motion Primitives 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "MotionPrimitives",
      "Transition",
      "Component"
    ],
    "componentKey": "motion-primitives-transition-panel-demo"
  },
  {
    "id": "shadcn-charts-area-step",
    "name": "shadcn/ui Charts Area Step",
    "nameCn": "shadcn/ui Charts Area Step 交互式组件",
    "category": "component",
    "siteId": "shadcn-charts",
    "siteName": "shadcn/ui Charts",
    "siteUrl": "https://ui.shadcn.com/charts",
    "originUrl": "https://ui.shadcn.com/charts/area-step",
    "status": "collected",
    "description": "源自 shadcn/ui Charts 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "shadcnuiCharts",
      "Area",
      "Component"
    ],
    "componentKey": "shadcn-charts-area-step-demo"
  },
  {
    "id": "shadcn-charts-area-gradient",
    "name": "shadcn/ui Charts Area Gradient",
    "nameCn": "shadcn/ui Charts Area Gradient 交互式组件",
    "category": "component",
    "siteId": "shadcn-charts",
    "siteName": "shadcn/ui Charts",
    "siteUrl": "https://ui.shadcn.com/charts",
    "originUrl": "https://ui.shadcn.com/charts/area-gradient",
    "status": "collected",
    "description": "源自 shadcn/ui Charts 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "shadcnuiCharts",
      "Area",
      "Component"
    ],
    "componentKey": "shadcn-charts-area-gradient-demo"
  },
  {
    "id": "shadcn-charts-bar-stacked",
    "name": "shadcn/ui Charts Bar Stacked",
    "nameCn": "shadcn/ui Charts Bar Stacked 交互式组件",
    "category": "component",
    "siteId": "shadcn-charts",
    "siteName": "shadcn/ui Charts",
    "siteUrl": "https://ui.shadcn.com/charts",
    "originUrl": "https://ui.shadcn.com/charts/bar-stacked",
    "status": "collected",
    "description": "源自 shadcn/ui Charts 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "shadcnuiCharts",
      "Bar",
      "Component"
    ],
    "componentKey": "shadcn-charts-bar-stacked-demo"
  },
  {
    "id": "shadcn-charts-bar-mixed",
    "name": "shadcn/ui Charts Bar Mixed",
    "nameCn": "shadcn/ui Charts Bar Mixed 交互式组件",
    "category": "component",
    "siteId": "shadcn-charts",
    "siteName": "shadcn/ui Charts",
    "siteUrl": "https://ui.shadcn.com/charts",
    "originUrl": "https://ui.shadcn.com/charts/bar-mixed",
    "status": "collected",
    "description": "源自 shadcn/ui Charts 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "shadcnuiCharts",
      "Bar",
      "Component"
    ],
    "componentKey": "shadcn-charts-bar-mixed-demo"
  },
  {
    "id": "shadcn-charts-bar-horizontal",
    "name": "shadcn/ui Charts Bar Horizontal",
    "nameCn": "shadcn/ui Charts Bar Horizontal 交互式组件",
    "category": "component",
    "siteId": "shadcn-charts",
    "siteName": "shadcn/ui Charts",
    "siteUrl": "https://ui.shadcn.com/charts",
    "originUrl": "https://ui.shadcn.com/charts/bar-horizontal",
    "status": "collected",
    "description": "源自 shadcn/ui Charts 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "shadcnuiCharts",
      "Bar",
      "Component"
    ],
    "componentKey": "shadcn-charts-bar-horizontal-demo"
  },
  {
    "id": "shadcn-charts-line-multiple",
    "name": "shadcn/ui Charts Line Multiple",
    "nameCn": "shadcn/ui Charts Line Multiple 交互式组件",
    "category": "component",
    "siteId": "shadcn-charts",
    "siteName": "shadcn/ui Charts",
    "siteUrl": "https://ui.shadcn.com/charts",
    "originUrl": "https://ui.shadcn.com/charts/line-multiple",
    "status": "collected",
    "description": "源自 shadcn/ui Charts 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "shadcnuiCharts",
      "Line",
      "Component"
    ],
    "componentKey": "shadcn-charts-line-multiple-demo"
  },
  {
    "id": "shadcn-charts-line-dots",
    "name": "shadcn/ui Charts Line Dots",
    "nameCn": "shadcn/ui Charts Line Dots 交互式组件",
    "category": "component",
    "siteId": "shadcn-charts",
    "siteName": "shadcn/ui Charts",
    "siteUrl": "https://ui.shadcn.com/charts",
    "originUrl": "https://ui.shadcn.com/charts/line-dots",
    "status": "collected",
    "description": "源自 shadcn/ui Charts 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "shadcnuiCharts",
      "Line",
      "Component"
    ],
    "componentKey": "shadcn-charts-line-dots-demo"
  },
  {
    "id": "shadcn-charts-line-step",
    "name": "shadcn/ui Charts Line Step",
    "nameCn": "shadcn/ui Charts Line Step 交互式组件",
    "category": "component",
    "siteId": "shadcn-charts",
    "siteName": "shadcn/ui Charts",
    "siteUrl": "https://ui.shadcn.com/charts",
    "originUrl": "https://ui.shadcn.com/charts/line-step",
    "status": "collected",
    "description": "源自 shadcn/ui Charts 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "shadcnuiCharts",
      "Line",
      "Component"
    ],
    "componentKey": "shadcn-charts-line-step-demo"
  },
  {
    "id": "shadcn-charts-pie-donut",
    "name": "shadcn/ui Charts Pie Donut",
    "nameCn": "shadcn/ui Charts Pie Donut 交互式组件",
    "category": "component",
    "siteId": "shadcn-charts",
    "siteName": "shadcn/ui Charts",
    "siteUrl": "https://ui.shadcn.com/charts",
    "originUrl": "https://ui.shadcn.com/charts/pie-donut",
    "status": "collected",
    "description": "源自 shadcn/ui Charts 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "shadcnuiCharts",
      "Pie",
      "Component"
    ],
    "componentKey": "shadcn-charts-pie-donut-demo"
  },
  {
    "id": "shadcn-charts-pie-separated",
    "name": "shadcn/ui Charts Pie Separated",
    "nameCn": "shadcn/ui Charts Pie Separated 交互式组件",
    "category": "component",
    "siteId": "shadcn-charts",
    "siteName": "shadcn/ui Charts",
    "siteUrl": "https://ui.shadcn.com/charts",
    "originUrl": "https://ui.shadcn.com/charts/pie-separated",
    "status": "collected",
    "description": "源自 shadcn/ui Charts 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "shadcnuiCharts",
      "Pie",
      "Component"
    ],
    "componentKey": "shadcn-charts-pie-separated-demo"
  },
  {
    "id": "shadcn-charts-radar-grid",
    "name": "shadcn/ui Charts Radar Grid",
    "nameCn": "shadcn/ui Charts Radar Grid 交互式组件",
    "category": "component",
    "siteId": "shadcn-charts",
    "siteName": "shadcn/ui Charts",
    "siteUrl": "https://ui.shadcn.com/charts",
    "originUrl": "https://ui.shadcn.com/charts/radar-grid",
    "status": "collected",
    "description": "源自 shadcn/ui Charts 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "shadcnuiCharts",
      "Radar",
      "Component"
    ],
    "componentKey": "shadcn-charts-radar-grid-demo"
  },
  {
    "id": "shadcn-charts-radar-dots",
    "name": "shadcn/ui Charts Radar Dots",
    "nameCn": "shadcn/ui Charts Radar Dots 交互式组件",
    "category": "component",
    "siteId": "shadcn-charts",
    "siteName": "shadcn/ui Charts",
    "siteUrl": "https://ui.shadcn.com/charts",
    "originUrl": "https://ui.shadcn.com/charts/radar-dots",
    "status": "collected",
    "description": "源自 shadcn/ui Charts 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "shadcnuiCharts",
      "Radar",
      "Component"
    ],
    "componentKey": "shadcn-charts-radar-dots-demo"
  },
  {
    "id": "shadcn-charts-radial-half",
    "name": "shadcn/ui Charts Radial Half",
    "nameCn": "shadcn/ui Charts Radial Half 交互式组件",
    "category": "component",
    "siteId": "shadcn-charts",
    "siteName": "shadcn/ui Charts",
    "siteUrl": "https://ui.shadcn.com/charts",
    "originUrl": "https://ui.shadcn.com/charts/radial-half",
    "status": "collected",
    "description": "源自 shadcn/ui Charts 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "shadcnuiCharts",
      "Radial",
      "Component"
    ],
    "componentKey": "shadcn-charts-radial-half-demo"
  },
  {
    "id": "shadcn-charts-radial-stacked",
    "name": "shadcn/ui Charts Radial Stacked",
    "nameCn": "shadcn/ui Charts Radial Stacked 交互式组件",
    "category": "component",
    "siteId": "shadcn-charts",
    "siteName": "shadcn/ui Charts",
    "siteUrl": "https://ui.shadcn.com/charts",
    "originUrl": "https://ui.shadcn.com/charts/radial-stacked",
    "status": "collected",
    "description": "源自 shadcn/ui Charts 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "shadcnuiCharts",
      "Radial",
      "Component"
    ],
    "componentKey": "shadcn-charts-radial-stacked-demo"
  },
  {
    "id": "shadcn-charts-tooltip-custom",
    "name": "shadcn/ui Charts Tooltip Custom",
    "nameCn": "shadcn/ui Charts Tooltip Custom 交互式组件",
    "category": "component",
    "siteId": "shadcn-charts",
    "siteName": "shadcn/ui Charts",
    "siteUrl": "https://ui.shadcn.com/charts",
    "originUrl": "https://ui.shadcn.com/charts/tooltip-custom",
    "status": "collected",
    "description": "源自 shadcn/ui Charts 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "shadcnuiCharts",
      "Tooltip",
      "Component"
    ],
    "componentKey": "shadcn-charts-tooltip-custom-demo"
  },
  {
    "id": "shadcn-charts-chart-legend-interactive",
    "name": "shadcn/ui Charts Chart Legend Interactive",
    "nameCn": "shadcn/ui Charts Chart Legend Interactive 交互式组件",
    "category": "component",
    "siteId": "shadcn-charts",
    "siteName": "shadcn/ui Charts",
    "siteUrl": "https://ui.shadcn.com/charts",
    "originUrl": "https://ui.shadcn.com/charts/chart-legend-interactive",
    "status": "collected",
    "description": "源自 shadcn/ui Charts 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "shadcnuiCharts",
      "Chart",
      "Component"
    ],
    "componentKey": "shadcn-charts-chart-legend-interactive-demo"
  },
  {
    "id": "shadcn-charts-brush-zoom-chart",
    "name": "shadcn/ui Charts Brush Zoom Chart",
    "nameCn": "shadcn/ui Charts Brush Zoom Chart 交互式组件",
    "category": "component",
    "siteId": "shadcn-charts",
    "siteName": "shadcn/ui Charts",
    "siteUrl": "https://ui.shadcn.com/charts",
    "originUrl": "https://ui.shadcn.com/charts/brush-zoom-chart",
    "status": "collected",
    "description": "源自 shadcn/ui Charts 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "shadcnuiCharts",
      "Brush",
      "Component"
    ],
    "componentKey": "shadcn-charts-brush-zoom-chart-demo"
  },
  {
    "id": "shadcn-charts-composed-area-bar",
    "name": "shadcn/ui Charts Composed Area Bar",
    "nameCn": "shadcn/ui Charts Composed Area Bar 交互式组件",
    "category": "component",
    "siteId": "shadcn-charts",
    "siteName": "shadcn/ui Charts",
    "siteUrl": "https://ui.shadcn.com/charts",
    "originUrl": "https://ui.shadcn.com/charts/composed-area-bar",
    "status": "collected",
    "description": "源自 shadcn/ui Charts 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "shadcnuiCharts",
      "Composed",
      "Component"
    ],
    "componentKey": "shadcn-charts-composed-area-bar-demo"
  },
  {
    "id": "shadcnstore-marketing",
    "name": "shadcnstore.com Marketing",
    "nameCn": "shadcnstore.com Marketing 复合业务区块",
    "category": "block",
    "siteId": "shadcnstore",
    "siteName": "shadcnstore.com",
    "siteUrl": "https://shadcnstore.com",
    "originUrl": "https://shadcnstore.com/blocks/marketing/features",
    "status": "collected",
    "description": "源自 shadcnstore.com 的高质量 业务复合区块，已完成代码适配并支持原地交互预览。",
    "tags": [
      "shadcnstorecom",
      "Marketing",
      "Block"
    ],
    "componentKey": "shadcnstore-marketing-demo"
  },
  {
    "id": "shadcnstore-e-commerce",
    "name": "shadcnstore.com E Commerce",
    "nameCn": "shadcnstore.com E Commerce 复合业务区块",
    "category": "block",
    "siteId": "shadcnstore",
    "siteName": "shadcnstore.com",
    "siteUrl": "https://shadcnstore.com",
    "originUrl": "https://shadcnstore.com/blocks/e-commerce/product-overview",
    "status": "collected",
    "description": "源自 shadcnstore.com 的高质量 业务复合区块，已完成代码适配并支持原地交互预览。",
    "tags": [
      "shadcnstorecom",
      "E",
      "Block"
    ],
    "componentKey": "shadcnstore-e-commerce-demo"
  },
  {
    "id": "shadcnstore-navbars",
    "name": "shadcnstore.com Navbars",
    "nameCn": "shadcnstore.com Navbars 复合业务区块",
    "category": "block",
    "siteId": "shadcnstore",
    "siteName": "shadcnstore.com",
    "siteUrl": "https://shadcnstore.com",
    "originUrl": "https://shadcnstore.com/blocks/marketing/navbars",
    "status": "collected",
    "description": "源自 shadcnstore.com 的高质量 业务复合区块，已完成代码适配并支持原地交互预览。",
    "tags": [
      "shadcnstorecom",
      "Navbars",
      "Block"
    ],
    "componentKey": "shadcnstore-navbars-demo"
  },
  {
    "id": "shadcnstore-storefront-hero",
    "name": "shadcnstore.com Storefront Hero",
    "nameCn": "shadcnstore.com Storefront Hero 复合业务区块",
    "category": "block",
    "siteId": "shadcnstore",
    "siteName": "shadcnstore.com",
    "siteUrl": "https://shadcnstore.com",
    "originUrl": "https://shadcnstore.com/blocks/e-commerce/storefront-hero",
    "status": "collected",
    "description": "源自 shadcnstore.com 的高质量 业务复合区块，已完成代码适配并支持原地交互预览。",
    "tags": [
      "shadcnstorecom",
      "Storefront",
      "Block"
    ],
    "componentKey": "shadcnstore-storefront-hero-demo"
  },
  {
    "id": "shadcnstore-product-cards",
    "name": "shadcnstore.com Product Cards",
    "nameCn": "shadcnstore.com Product Cards 复合业务区块",
    "category": "block",
    "siteId": "shadcnstore",
    "siteName": "shadcnstore.com",
    "siteUrl": "https://shadcnstore.com",
    "originUrl": "https://shadcnstore.com/blocks/e-commerce/product-list",
    "status": "collected",
    "description": "源自 shadcnstore.com 的高质量 业务复合区块，已完成代码适配并支持原地交互预览。",
    "tags": [
      "shadcnstorecom",
      "Product",
      "Block"
    ],
    "componentKey": "shadcnstore-product-cards-demo"
  },
  {
    "id": "shadcnstore-cart-flyout",
    "name": "shadcnstore.com Cart Flyout",
    "nameCn": "shadcnstore.com Cart Flyout 复合业务区块",
    "category": "block",
    "siteId": "shadcnstore",
    "siteName": "shadcnstore.com",
    "siteUrl": "https://shadcnstore.com",
    "originUrl": "https://shadcnstore.com/blocks/e-commerce/shopping-carts",
    "status": "collected",
    "description": "源自 shadcnstore.com 的高质量 业务复合区块，已完成代码适配并支持原地交互预览。",
    "tags": [
      "shadcnstorecom",
      "Cart",
      "Block"
    ],
    "componentKey": "shadcnstore-cart-flyout-demo"
  },
  {
    "id": "shadcnstore-checkout-form",
    "name": "shadcnstore.com Checkout Form",
    "nameCn": "shadcnstore.com Checkout Form 复合业务区块",
    "category": "block",
    "siteId": "shadcnstore",
    "siteName": "shadcnstore.com",
    "siteUrl": "https://shadcnstore.com",
    "originUrl": "https://shadcnstore.com/blocks/e-commerce/category-filters",
    "status": "collected",
    "description": "源自 shadcnstore.com 的高质量 业务复合区块，已完成代码适配并支持原地交互预览。",
    "tags": [
      "shadcnstorecom",
      "Checkout",
      "Block"
    ],
    "componentKey": "shadcnstore-checkout-form-demo"
  },
  {
    "id": "shadcnstore-order-confirmation",
    "name": "shadcnstore.com Order Confirmation",
    "nameCn": "shadcnstore.com Order Confirmation 复合业务区块",
    "category": "block",
    "siteId": "shadcnstore",
    "siteName": "shadcnstore.com",
    "siteUrl": "https://shadcnstore.com",
    "originUrl": "https://shadcnstore.com/blocks/e-commerce/order-history",
    "status": "collected",
    "description": "源自 shadcnstore.com 的高质量 业务复合区块，已完成代码适配并支持原地交互预览。",
    "tags": [
      "shadcnstorecom",
      "Order",
      "Block"
    ],
    "componentKey": "shadcnstore-order-confirmation-demo"
  },
  {
    "id": "shadcnstore-saas-pricing-matrix",
    "name": "shadcnstore.com Saas Pricing Matrix",
    "nameCn": "shadcnstore.com Saas Pricing Matrix 复合业务区块",
    "category": "block",
    "siteId": "shadcnstore",
    "siteName": "shadcnstore.com",
    "siteUrl": "https://shadcnstore.com",
    "originUrl": "https://shadcnstore.com/blocks/marketing/comparison",
    "status": "collected",
    "description": "源自 shadcnstore.com 的高质量 业务复合区块，已完成代码适配并支持原地交互预览。",
    "tags": [
      "shadcnstorecom",
      "Saas",
      "Block"
    ],
    "componentKey": "shadcnstore-saas-pricing-matrix-demo"
  },
  {
    "id": "shadcnstore-feature-bento",
    "name": "shadcnstore.com Feature Bento",
    "nameCn": "shadcnstore.com Feature Bento 复合业务区块",
    "category": "block",
    "siteId": "shadcnstore",
    "siteName": "shadcnstore.com",
    "siteUrl": "https://shadcnstore.com",
    "originUrl": "https://shadcnstore.com/blocks/marketing/bento-grids",
    "status": "collected",
    "description": "源自 shadcnstore.com 的高质量 业务复合区块，已完成代码适配并支持原地交互预览。",
    "tags": [
      "shadcnstorecom",
      "Feature",
      "Block"
    ],
    "componentKey": "shadcnstore-feature-bento-demo"
  },
  {
    "id": "shadcnstore-testimonial-carousel",
    "name": "shadcnstore.com Testimonial Carousel",
    "nameCn": "shadcnstore.com Testimonial Carousel 复合业务区块",
    "category": "block",
    "siteId": "shadcnstore",
    "siteName": "shadcnstore.com",
    "siteUrl": "https://shadcnstore.com",
    "originUrl": "https://shadcnstore.com/blocks/marketing/testimonials",
    "status": "collected",
    "description": "源自 shadcnstore.com 的高质量 业务复合区块，已完成代码适配并支持原地交互预览。",
    "tags": [
      "shadcnstorecom",
      "Testimonial",
      "Block"
    ],
    "componentKey": "shadcnstore-testimonial-carousel-demo"
  },
  {
    "id": "shadcnstore-faq-accordion",
    "name": "shadcnstore.com Faq Accordion",
    "nameCn": "shadcnstore.com Faq Accordion 复合业务区块",
    "category": "block",
    "siteId": "shadcnstore",
    "siteName": "shadcnstore.com",
    "siteUrl": "https://shadcnstore.com",
    "originUrl": "https://shadcnstore.com/blocks/marketing/faqs",
    "status": "collected",
    "description": "源自 shadcnstore.com 的高质量 业务复合区块，已完成代码适配并支持原地交互预览。",
    "tags": [
      "shadcnstorecom",
      "Faq",
      "Block"
    ],
    "componentKey": "shadcnstore-faq-accordion-demo"
  },
  {
    "id": "shadcnstore-team-showcase",
    "name": "shadcnstore.com Team Showcase",
    "nameCn": "shadcnstore.com Team Showcase 复合业务区块",
    "category": "block",
    "siteId": "shadcnstore",
    "siteName": "shadcnstore.com",
    "siteUrl": "https://shadcnstore.com",
    "originUrl": "https://shadcnstore.com/blocks/marketing/teams",
    "status": "collected",
    "description": "源自 shadcnstore.com 的高质量 业务复合区块，已完成代码适配并支持原地交互预览。",
    "tags": [
      "shadcnstorecom",
      "Team",
      "Block"
    ],
    "componentKey": "shadcnstore-team-showcase-demo"
  },
  {
    "id": "shadcnstore-blog-grid",
    "name": "shadcnstore.com Blog Grid",
    "nameCn": "shadcnstore.com Blog Grid 复合业务区块",
    "category": "block",
    "siteId": "shadcnstore",
    "siteName": "shadcnstore.com",
    "siteUrl": "https://shadcnstore.com",
    "originUrl": "https://shadcnstore.com/blocks/marketing/blogs",
    "status": "collected",
    "description": "源自 shadcnstore.com 的高质量 业务复合区块，已完成代码适配并支持原地交互预览。",
    "tags": [
      "shadcnstorecom",
      "Blog",
      "Block"
    ],
    "componentKey": "shadcnstore-blog-grid-demo"
  },
  {
    "id": "shadcnstore-contact-section",
    "name": "shadcnstore.com Contact Section",
    "nameCn": "shadcnstore.com Contact Section 复合业务区块",
    "category": "block",
    "siteId": "shadcnstore",
    "siteName": "shadcnstore.com",
    "siteUrl": "https://shadcnstore.com",
    "originUrl": "https://shadcnstore.com/blocks/marketing/contact",
    "status": "collected",
    "description": "源自 shadcnstore.com 的高质量 业务复合区块，已完成代码适配并支持原地交互预览。",
    "tags": [
      "shadcnstorecom",
      "Contact",
      "Block"
    ],
    "componentKey": "shadcnstore-contact-section-demo"
  },
  {
    "id": "shadcnstore-stats-banner",
    "name": "shadcnstore.com Stats Banner",
    "nameCn": "shadcnstore.com Stats Banner 复合业务区块",
    "category": "block",
    "siteId": "shadcnstore",
    "siteName": "shadcnstore.com",
    "siteUrl": "https://shadcnstore.com",
    "originUrl": "https://shadcnstore.com/blocks/marketing/statistics",
    "status": "collected",
    "description": "源自 shadcnstore.com 的高质量 业务复合区块，已完成代码适配并支持原地交互预览。",
    "tags": [
      "shadcnstorecom",
      "Stats",
      "Block"
    ],
    "componentKey": "shadcnstore-stats-banner-demo"
  },
  {
    "id": "shadcnspace-accordion",
    "name": "shadcnspace.com Accordion",
    "nameCn": "shadcnspace.com Accordion 交互式组件",
    "category": "component",
    "siteId": "shadcnspace",
    "siteName": "shadcnspace.com",
    "siteUrl": "https://shadcnspace.com",
    "originUrl": "https://shadcnspace.com/components/accordion",
    "status": "collected",
    "description": "源自 shadcnspace.com 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "shadcnspacecom",
      "Accordion",
      "Component"
    ],
    "componentKey": "shadcnspace-accordion-demo"
  },
  {
    "id": "shadcnspace-alert",
    "name": "shadcnspace.com Alert",
    "nameCn": "shadcnspace.com Alert 交互式组件",
    "category": "component",
    "siteId": "shadcnspace",
    "siteName": "shadcnspace.com",
    "siteUrl": "https://shadcnspace.com",
    "originUrl": "https://shadcnspace.com/components/alert",
    "status": "collected",
    "description": "源自 shadcnspace.com 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "shadcnspacecom",
      "Alert",
      "Component"
    ],
    "componentKey": "shadcnspace-alert-demo"
  },
  {
    "id": "shadcnspace-animated-list",
    "name": "shadcnspace.com Animated List",
    "nameCn": "shadcnspace.com Animated List 交互式组件",
    "category": "component",
    "siteId": "shadcnspace",
    "siteName": "shadcnspace.com",
    "siteUrl": "https://shadcnspace.com",
    "originUrl": "https://shadcnspace.com/components/animated-list",
    "status": "collected",
    "description": "源自 shadcnspace.com 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "shadcnspacecom",
      "Animated",
      "Component"
    ],
    "componentKey": "shadcnspace-animated-list-demo"
  },
  {
    "id": "shadcnspace-animated-text",
    "name": "shadcnspace.com Animated Text",
    "nameCn": "shadcnspace.com Animated Text 交互式组件",
    "category": "component",
    "siteId": "shadcnspace",
    "siteName": "shadcnspace.com",
    "siteUrl": "https://shadcnspace.com",
    "originUrl": "https://shadcnspace.com/components/animated-text",
    "status": "collected",
    "description": "源自 shadcnspace.com 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "shadcnspacecom",
      "Animated",
      "Component"
    ],
    "componentKey": "shadcnspace-animated-text-demo"
  },
  {
    "id": "shadcnspace-cards",
    "name": "shadcnspace.com Cards",
    "nameCn": "shadcnspace.com Cards 交互式组件",
    "category": "component",
    "siteId": "shadcnspace",
    "siteName": "shadcnspace.com",
    "siteUrl": "https://shadcnspace.com",
    "originUrl": "https://shadcnspace.com/components/cards",
    "status": "collected",
    "description": "源自 shadcnspace.com 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "shadcnspacecom",
      "Cards",
      "Component"
    ],
    "componentKey": "shadcnspace-cards-demo"
  },
  {
    "id": "shadcnspace-charts-suite",
    "name": "shadcnspace.com Charts Suite",
    "nameCn": "shadcnspace.com Charts Suite 交互式组件",
    "category": "component",
    "siteId": "shadcnspace",
    "siteName": "shadcnspace.com",
    "siteUrl": "https://shadcnspace.com",
    "originUrl": "https://shadcnspace.com/components/charts-suite",
    "status": "collected",
    "description": "源自 shadcnspace.com 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "shadcnspacecom",
      "Charts",
      "Component"
    ],
    "componentKey": "shadcnspace-charts-suite-demo"
  },
  {
    "id": "shadcnspace-command-bar",
    "name": "shadcnspace.com Command Bar",
    "nameCn": "shadcnspace.com Command Bar 交互式组件",
    "category": "component",
    "siteId": "shadcnspace",
    "siteName": "shadcnspace.com",
    "siteUrl": "https://shadcnspace.com",
    "originUrl": "https://shadcnspace.com/components/command-bar",
    "status": "collected",
    "description": "源自 shadcnspace.com 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "shadcnspacecom",
      "Command",
      "Component"
    ],
    "componentKey": "shadcnspace-command-bar-demo"
  },
  {
    "id": "shadcnspace-data-table",
    "name": "shadcnspace.com Data Table",
    "nameCn": "shadcnspace.com Data Table 交互式组件",
    "category": "component",
    "siteId": "shadcnspace",
    "siteName": "shadcnspace.com",
    "siteUrl": "https://shadcnspace.com",
    "originUrl": "https://shadcnspace.com/components/data-table",
    "status": "collected",
    "description": "源自 shadcnspace.com 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "shadcnspacecom",
      "Data",
      "Component"
    ],
    "componentKey": "shadcnspace-data-table-demo"
  },
  {
    "id": "shadcnspace-dialog-modal",
    "name": "shadcnspace.com Dialog Modal",
    "nameCn": "shadcnspace.com Dialog Modal 交互式组件",
    "category": "component",
    "siteId": "shadcnspace",
    "siteName": "shadcnspace.com",
    "siteUrl": "https://shadcnspace.com",
    "originUrl": "https://shadcnspace.com/components/dialog-modal",
    "status": "collected",
    "description": "源自 shadcnspace.com 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "shadcnspacecom",
      "Dialog",
      "Component"
    ],
    "componentKey": "shadcnspace-dialog-modal-demo"
  },
  {
    "id": "shadcnspace-dock-menu",
    "name": "shadcnspace.com Dock Menu",
    "nameCn": "shadcnspace.com Dock Menu 交互式组件",
    "category": "component",
    "siteId": "shadcnspace",
    "siteName": "shadcnspace.com",
    "siteUrl": "https://shadcnspace.com",
    "originUrl": "https://shadcnspace.com/components/dock-menu",
    "status": "collected",
    "description": "源自 shadcnspace.com 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "shadcnspacecom",
      "Dock",
      "Component"
    ],
    "componentKey": "shadcnspace-dock-menu-demo"
  },
  {
    "id": "shadcnspace-forms-builder",
    "name": "shadcnspace.com Forms Builder",
    "nameCn": "shadcnspace.com Forms Builder 交互式组件",
    "category": "component",
    "siteId": "shadcnspace",
    "siteName": "shadcnspace.com",
    "siteUrl": "https://shadcnspace.com",
    "originUrl": "https://shadcnspace.com/components/forms-builder",
    "status": "collected",
    "description": "源自 shadcnspace.com 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "shadcnspacecom",
      "Forms",
      "Component"
    ],
    "componentKey": "shadcnspace-forms-builder-demo"
  },
  {
    "id": "shadcnspace-hero-header",
    "name": "shadcnspace.com Hero Header",
    "nameCn": "shadcnspace.com Hero Header 交互式组件",
    "category": "component",
    "siteId": "shadcnspace",
    "siteName": "shadcnspace.com",
    "siteUrl": "https://shadcnspace.com",
    "originUrl": "https://shadcnspace.com/components/hero-header",
    "status": "collected",
    "description": "源自 shadcnspace.com 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "shadcnspacecom",
      "Hero",
      "Component"
    ],
    "componentKey": "shadcnspace-hero-header-demo"
  },
  {
    "id": "shadcnspace-kanban-flow",
    "name": "shadcnspace.com Kanban Flow",
    "nameCn": "shadcnspace.com Kanban Flow 交互式组件",
    "category": "component",
    "siteId": "shadcnspace",
    "siteName": "shadcnspace.com",
    "siteUrl": "https://shadcnspace.com",
    "originUrl": "https://shadcnspace.com/components/kanban-flow",
    "status": "collected",
    "description": "源自 shadcnspace.com 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "shadcnspacecom",
      "Kanban",
      "Component"
    ],
    "componentKey": "shadcnspace-kanban-flow-demo"
  },
  {
    "id": "shadcnspace-pricing-table",
    "name": "shadcnspace.com Pricing Table",
    "nameCn": "shadcnspace.com Pricing Table 交互式组件",
    "category": "component",
    "siteId": "shadcnspace",
    "siteName": "shadcnspace.com",
    "siteUrl": "https://shadcnspace.com",
    "originUrl": "https://shadcnspace.com/components/pricing-table",
    "status": "collected",
    "description": "源自 shadcnspace.com 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "shadcnspacecom",
      "Pricing",
      "Component"
    ],
    "componentKey": "shadcnspace-pricing-table-demo"
  },
  {
    "id": "shadcnspace-sidebar-nav",
    "name": "shadcnspace.com Sidebar Nav",
    "nameCn": "shadcnspace.com Sidebar Nav 交互式组件",
    "category": "component",
    "siteId": "shadcnspace",
    "siteName": "shadcnspace.com",
    "siteUrl": "https://shadcnspace.com",
    "originUrl": "https://shadcnspace.com/components/sidebar-nav",
    "status": "collected",
    "description": "源自 shadcnspace.com 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "shadcnspacecom",
      "Sidebar",
      "Component"
    ],
    "componentKey": "shadcnspace-sidebar-nav-demo"
  },
  {
    "id": "shadcnspace-stats-grid",
    "name": "shadcnspace.com Stats Grid",
    "nameCn": "shadcnspace.com Stats Grid 交互式组件",
    "category": "component",
    "siteId": "shadcnspace",
    "siteName": "shadcnspace.com",
    "siteUrl": "https://shadcnspace.com",
    "originUrl": "https://shadcnspace.com/components/stats-grid",
    "status": "collected",
    "description": "源自 shadcnspace.com 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "shadcnspacecom",
      "Stats",
      "Component"
    ],
    "componentKey": "shadcnspace-stats-grid-demo"
  },
  {
    "id": "shadcnspace-tabs-switcher",
    "name": "shadcnspace.com Tabs Switcher",
    "nameCn": "shadcnspace.com Tabs Switcher 交互式组件",
    "category": "component",
    "siteId": "shadcnspace",
    "siteName": "shadcnspace.com",
    "siteUrl": "https://shadcnspace.com",
    "originUrl": "https://shadcnspace.com/components/tabs-switcher",
    "status": "collected",
    "description": "源自 shadcnspace.com 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "shadcnspacecom",
      "Tabs",
      "Component"
    ],
    "componentKey": "shadcnspace-tabs-switcher-demo"
  },
  {
    "id": "shadcnspace-timeline-feed",
    "name": "shadcnspace.com Timeline Feed",
    "nameCn": "shadcnspace.com Timeline Feed 交互式组件",
    "category": "component",
    "siteId": "shadcnspace",
    "siteName": "shadcnspace.com",
    "siteUrl": "https://shadcnspace.com",
    "originUrl": "https://shadcnspace.com/components/timeline-feed",
    "status": "collected",
    "description": "源自 shadcnspace.com 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "shadcnspacecom",
      "Timeline",
      "Component"
    ],
    "componentKey": "shadcnspace-timeline-feed-demo"
  },
  {
    "id": "shadcnspace-user-profile",
    "name": "shadcnspace.com User Profile",
    "nameCn": "shadcnspace.com User Profile 交互式组件",
    "category": "component",
    "siteId": "shadcnspace",
    "siteName": "shadcnspace.com",
    "siteUrl": "https://shadcnspace.com",
    "originUrl": "https://shadcnspace.com/components/user-profile",
    "status": "collected",
    "description": "源自 shadcnspace.com 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "shadcnspacecom",
      "User",
      "Component"
    ],
    "componentKey": "shadcnspace-user-profile-demo"
  },
  {
    "id": "shadcnspace-widgets-dashboard",
    "name": "shadcnspace.com Widgets Dashboard",
    "nameCn": "shadcnspace.com Widgets Dashboard 交互式组件",
    "category": "component",
    "siteId": "shadcnspace",
    "siteName": "shadcnspace.com",
    "siteUrl": "https://shadcnspace.com",
    "originUrl": "https://shadcnspace.com/components/widgets-dashboard",
    "status": "collected",
    "description": "源自 shadcnspace.com 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "shadcnspacecom",
      "Widgets",
      "Component"
    ],
    "componentKey": "shadcnspace-widgets-dashboard-demo"
  },
  {
    "id": "21st-announcement",
    "name": "21st.dev Announcement",
    "nameCn": "21st.dev Announcement 交互式组件",
    "category": "component",
    "siteId": "21st",
    "siteName": "21st.dev",
    "siteUrl": "https://21st.dev",
    "originUrl": "https://21st.dev/community/components/s/announcement",
    "status": "collected",
    "description": "源自 21st.dev 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "21stdev",
      "Announcement",
      "Component"
    ],
    "componentKey": "21st-announcement-demo"
  },
  {
    "id": "21st-background",
    "name": "21st.dev Background",
    "nameCn": "21st.dev Background 交互式组件",
    "category": "component",
    "siteId": "21st",
    "siteName": "21st.dev",
    "siteUrl": "https://21st.dev",
    "originUrl": "https://21st.dev/community/components/s/background",
    "status": "collected",
    "description": "源自 21st.dev 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "21stdev",
      "Background",
      "Component"
    ],
    "componentKey": "21st-background-demo"
  },
  {
    "id": "21st-border",
    "name": "21st.dev Border",
    "nameCn": "21st.dev Border 交互式组件",
    "category": "component",
    "siteId": "21st",
    "siteName": "21st.dev",
    "siteUrl": "https://21st.dev",
    "originUrl": "https://21st.dev/community/components/s/border",
    "status": "collected",
    "description": "源自 21st.dev 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "21stdev",
      "Border",
      "Component"
    ],
    "componentKey": "21st-border-demo"
  },
  {
    "id": "21st-button",
    "name": "21st.dev Button",
    "nameCn": "21st.dev Button 交互式组件",
    "category": "component",
    "siteId": "21st",
    "siteName": "21st.dev",
    "siteUrl": "https://21st.dev",
    "originUrl": "https://21st.dev/community/components/s/button",
    "status": "collected",
    "description": "源自 21st.dev 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "21stdev",
      "Button",
      "Component"
    ],
    "componentKey": "21st-button-demo"
  },
  {
    "id": "21st-card",
    "name": "21st.dev Card",
    "nameCn": "21st.dev Card 交互式组件",
    "category": "component",
    "siteId": "21st",
    "siteName": "21st.dev",
    "siteUrl": "https://21st.dev",
    "originUrl": "https://21st.dev/community/components/s/card",
    "status": "collected",
    "description": "源自 21st.dev 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "21stdev",
      "Card",
      "Component"
    ],
    "componentKey": "21st-card-demo"
  },
  {
    "id": "21st-carousel",
    "name": "21st.dev Carousel",
    "nameCn": "21st.dev Carousel 交互式组件",
    "category": "component",
    "siteId": "21st",
    "siteName": "21st.dev",
    "siteUrl": "https://21st.dev",
    "originUrl": "https://21st.dev/community/components/s/carousel",
    "status": "collected",
    "description": "源自 21st.dev 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "21stdev",
      "Carousel",
      "Component"
    ],
    "componentKey": "21st-carousel-demo"
  },
  {
    "id": "21st-chart",
    "name": "21st.dev Chart",
    "nameCn": "21st.dev Chart 交互式组件",
    "category": "component",
    "siteId": "21st",
    "siteName": "21st.dev",
    "siteUrl": "https://21st.dev",
    "originUrl": "https://21st.dev/community/components/s/chart",
    "status": "collected",
    "description": "源自 21st.dev 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "21stdev",
      "Chart",
      "Component"
    ],
    "componentKey": "21st-chart-demo"
  },
  {
    "id": "21st-dropdown",
    "name": "21st.dev Dropdown",
    "nameCn": "21st.dev Dropdown 交互式组件",
    "category": "component",
    "siteId": "21st",
    "siteName": "21st.dev",
    "siteUrl": "https://21st.dev",
    "originUrl": "https://21st.dev/community/components/s/dropdown",
    "status": "collected",
    "description": "源自 21st.dev 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "21stdev",
      "Dropdown",
      "Component"
    ],
    "componentKey": "21st-dropdown-demo"
  },
  {
    "id": "21st-form",
    "name": "21st.dev Form",
    "nameCn": "21st.dev Form 交互式组件",
    "category": "component",
    "siteId": "21st",
    "siteName": "21st.dev",
    "siteUrl": "https://21st.dev",
    "originUrl": "https://21st.dev/community/components/s/form",
    "status": "collected",
    "description": "源自 21st.dev 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "21stdev",
      "Form",
      "Component"
    ],
    "componentKey": "21st-form-demo"
  },
  {
    "id": "21st-globe",
    "name": "21st.dev Globe",
    "nameCn": "21st.dev Globe 交互式组件",
    "category": "component",
    "siteId": "21st",
    "siteName": "21st.dev",
    "siteUrl": "https://21st.dev",
    "originUrl": "https://21st.dev/community/components/s/globe",
    "status": "collected",
    "description": "源自 21st.dev 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "21stdev",
      "Globe",
      "Component"
    ],
    "componentKey": "21st-globe-demo"
  },
  {
    "id": "21st-hero",
    "name": "21st.dev Hero",
    "nameCn": "21st.dev Hero 交互式组件",
    "category": "component",
    "siteId": "21st",
    "siteName": "21st.dev",
    "siteUrl": "https://21st.dev",
    "originUrl": "https://21st.dev/community/components/s/hero",
    "status": "collected",
    "description": "源自 21st.dev 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "21stdev",
      "Hero",
      "Component"
    ],
    "componentKey": "21st-hero-demo"
  },
  {
    "id": "21st-input",
    "name": "21st.dev Input",
    "nameCn": "21st.dev Input 交互式组件",
    "category": "component",
    "siteId": "21st",
    "siteName": "21st.dev",
    "siteUrl": "https://21st.dev",
    "originUrl": "https://21st.dev/community/components/s/input",
    "status": "collected",
    "description": "源自 21st.dev 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "21stdev",
      "Input",
      "Component"
    ],
    "componentKey": "21st-input-demo"
  },
  {
    "id": "21st-loader",
    "name": "21st.dev Loader",
    "nameCn": "21st.dev Loader 交互式组件",
    "category": "component",
    "siteId": "21st",
    "siteName": "21st.dev",
    "siteUrl": "https://21st.dev",
    "originUrl": "https://21st.dev/community/components/s/loader",
    "status": "collected",
    "description": "源自 21st.dev 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "21stdev",
      "Loader",
      "Component"
    ],
    "componentKey": "21st-loader-demo"
  },
  {
    "id": "21st-marquee",
    "name": "21st.dev Marquee",
    "nameCn": "21st.dev Marquee 交互式组件",
    "category": "component",
    "siteId": "21st",
    "siteName": "21st.dev",
    "siteUrl": "https://21st.dev",
    "originUrl": "https://21st.dev/community/components/s/marquee",
    "status": "collected",
    "description": "源自 21st.dev 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "21stdev",
      "Marquee",
      "Component"
    ],
    "componentKey": "21st-marquee-demo"
  },
  {
    "id": "21st-navbar",
    "name": "21st.dev Navbar",
    "nameCn": "21st.dev Navbar 交互式组件",
    "category": "component",
    "siteId": "21st",
    "siteName": "21st.dev",
    "siteUrl": "https://21st.dev",
    "originUrl": "https://21st.dev/community/components/s/navbar",
    "status": "collected",
    "description": "源自 21st.dev 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "21stdev",
      "Navbar",
      "Component"
    ],
    "componentKey": "21st-navbar-demo"
  },
  {
    "id": "21st-pagination",
    "name": "21st.dev Pagination",
    "nameCn": "21st.dev Pagination 交互式组件",
    "category": "component",
    "siteId": "21st",
    "siteName": "21st.dev",
    "siteUrl": "https://21st.dev",
    "originUrl": "https://21st.dev/community/components/s/pagination",
    "status": "collected",
    "description": "源自 21st.dev 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "21stdev",
      "Pagination",
      "Component"
    ],
    "componentKey": "21st-pagination-demo"
  },
  {
    "id": "21st-pricing",
    "name": "21st.dev Pricing",
    "nameCn": "21st.dev Pricing 交互式组件",
    "category": "component",
    "siteId": "21st",
    "siteName": "21st.dev",
    "siteUrl": "https://21st.dev",
    "originUrl": "https://21st.dev/community/components/s/pricing",
    "status": "collected",
    "description": "源自 21st.dev 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "21stdev",
      "Pricing",
      "Component"
    ],
    "componentKey": "21st-pricing-demo"
  },
  {
    "id": "21st-sidebar",
    "name": "21st.dev Sidebar",
    "nameCn": "21st.dev Sidebar 交互式组件",
    "category": "component",
    "siteId": "21st",
    "siteName": "21st.dev",
    "siteUrl": "https://21st.dev",
    "originUrl": "https://21st.dev/community/components/s/sidebar",
    "status": "collected",
    "description": "源自 21st.dev 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "21stdev",
      "Sidebar",
      "Component"
    ],
    "componentKey": "21st-sidebar-demo"
  },
  {
    "id": "21st-skeleton",
    "name": "21st.dev Skeleton",
    "nameCn": "21st.dev Skeleton 交互式组件",
    "category": "component",
    "siteId": "21st",
    "siteName": "21st.dev",
    "siteUrl": "https://21st.dev",
    "originUrl": "https://21st.dev/community/components/s/skeleton",
    "status": "collected",
    "description": "源自 21st.dev 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "21stdev",
      "Skeleton",
      "Component"
    ],
    "componentKey": "21st-skeleton-demo"
  },
  {
    "id": "21st-table",
    "name": "21st.dev Table",
    "nameCn": "21st.dev Table 交互式组件",
    "category": "component",
    "siteId": "21st",
    "siteName": "21st.dev",
    "siteUrl": "https://21st.dev",
    "originUrl": "https://21st.dev/community/components/s/table",
    "status": "collected",
    "description": "源自 21st.dev 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "21stdev",
      "Table",
      "Component"
    ],
    "componentKey": "21st-table-demo"
  },
  {
    "id": "21st-text",
    "name": "21st.dev Text",
    "nameCn": "21st.dev Text 交互式组件",
    "category": "component",
    "siteId": "21st",
    "siteName": "21st.dev",
    "siteUrl": "https://21st.dev",
    "originUrl": "https://21st.dev/community/components/s/text",
    "status": "collected",
    "description": "源自 21st.dev 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "21stdev",
      "Text",
      "Component"
    ],
    "componentKey": "21st-text-demo"
  },
  {
    "id": "21st-timeline",
    "name": "21st.dev Timeline",
    "nameCn": "21st.dev Timeline 交互式组件",
    "category": "component",
    "siteId": "21st",
    "siteName": "21st.dev",
    "siteUrl": "https://21st.dev",
    "originUrl": "https://21st.dev/community/components/s/timeline",
    "status": "collected",
    "description": "源自 21st.dev 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "21stdev",
      "Timeline",
      "Component"
    ],
    "componentKey": "21st-timeline-demo"
  },
  {
    "id": "21st-tooltip",
    "name": "21st.dev Tooltip",
    "nameCn": "21st.dev Tooltip 交互式组件",
    "category": "component",
    "siteId": "21st",
    "siteName": "21st.dev",
    "siteUrl": "https://21st.dev",
    "originUrl": "https://21st.dev/community/components/s/tooltip",
    "status": "collected",
    "description": "源自 21st.dev 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "21stdev",
      "Tooltip",
      "Component"
    ],
    "componentKey": "21st-tooltip-demo"
  },
  {
    "id": "21st-video",
    "name": "21st.dev Video",
    "nameCn": "21st.dev Video 交互式组件",
    "category": "component",
    "siteId": "21st",
    "siteName": "21st.dev",
    "siteUrl": "https://21st.dev",
    "originUrl": "https://21st.dev/community/components/s/video",
    "status": "collected",
    "description": "源自 21st.dev 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "21stdev",
      "Video",
      "Component"
    ],
    "componentKey": "21st-video-demo"
  },
  {
    "id": "21st-bento-grid",
    "name": "21st.dev Bento Grid",
    "nameCn": "21st.dev Bento Grid 交互式组件",
    "category": "component",
    "siteId": "21st",
    "siteName": "21st.dev",
    "siteUrl": "https://21st.dev",
    "originUrl": "https://21st.dev/community/components/s/bento-grid",
    "status": "collected",
    "description": "源自 21st.dev 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "21stdev",
      "Bento",
      "Component"
    ],
    "componentKey": "21st-bento-grid-demo"
  },
  {
    "id": "21st-magnetic-cursor",
    "name": "21st.dev Magnetic Cursor",
    "nameCn": "21st.dev Magnetic Cursor 交互式组件",
    "category": "component",
    "siteId": "21st",
    "siteName": "21st.dev",
    "siteUrl": "https://21st.dev",
    "originUrl": "https://21st.dev/community/components/s/magnetic-cursor",
    "status": "collected",
    "description": "源自 21st.dev 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "21stdev",
      "Magnetic",
      "Component"
    ],
    "componentKey": "21st-magnetic-cursor-demo"
  },
  {
    "id": "21st-noise-effect",
    "name": "21st.dev Noise Effect",
    "nameCn": "21st.dev Noise Effect 交互式组件",
    "category": "component",
    "siteId": "21st",
    "siteName": "21st.dev",
    "siteUrl": "https://21st.dev",
    "originUrl": "https://21st.dev/community/components/s/noise-effect",
    "status": "collected",
    "description": "源自 21st.dev 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "21stdev",
      "Noise",
      "Component"
    ],
    "componentKey": "21st-noise-effect-demo"
  },
  {
    "id": "mynaui-accordion",
    "name": "MynaUI Accordion",
    "nameCn": "MynaUI Accordion 交互式组件",
    "category": "component",
    "siteId": "mynaui",
    "siteName": "MynaUI",
    "siteUrl": "https://mynaui.com",
    "originUrl": "https://mynaui.com/components/accordion",
    "status": "collected",
    "description": "源自 MynaUI 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "MynaUI",
      "Accordion",
      "Component"
    ],
    "componentKey": "mynaui-accordion-demo"
  },
  {
    "id": "mynaui-alert",
    "name": "MynaUI Alert",
    "nameCn": "MynaUI Alert 交互式组件",
    "category": "component",
    "siteId": "mynaui",
    "siteName": "MynaUI",
    "siteUrl": "https://mynaui.com",
    "originUrl": "https://mynaui.com/components/alert",
    "status": "collected",
    "description": "源自 MynaUI 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "MynaUI",
      "Alert",
      "Component"
    ],
    "componentKey": "mynaui-alert-demo"
  },
  {
    "id": "mynaui-alert-dialog",
    "name": "MynaUI Alert Dialog",
    "nameCn": "MynaUI Alert Dialog 交互式组件",
    "category": "component",
    "siteId": "mynaui",
    "siteName": "MynaUI",
    "siteUrl": "https://mynaui.com",
    "originUrl": "https://mynaui.com/components/alert-dialog",
    "status": "collected",
    "description": "源自 MynaUI 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "MynaUI",
      "Alert",
      "Component"
    ],
    "componentKey": "mynaui-alert-dialog-demo"
  },
  {
    "id": "mynaui-avatar",
    "name": "MynaUI Avatar",
    "nameCn": "MynaUI Avatar 交互式组件",
    "category": "component",
    "siteId": "mynaui",
    "siteName": "MynaUI",
    "siteUrl": "https://mynaui.com",
    "originUrl": "https://mynaui.com/components/avatar",
    "status": "collected",
    "description": "源自 MynaUI 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "MynaUI",
      "Avatar",
      "Component"
    ],
    "componentKey": "mynaui-avatar-demo"
  },
  {
    "id": "mynaui-avatar-groups",
    "name": "MynaUI Avatar Groups",
    "nameCn": "MynaUI Avatar Groups 交互式组件",
    "category": "component",
    "siteId": "mynaui",
    "siteName": "MynaUI",
    "siteUrl": "https://mynaui.com",
    "originUrl": "https://mynaui.com/components/avatar-groups",
    "status": "collected",
    "description": "源自 MynaUI 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "MynaUI",
      "Avatar",
      "Component"
    ],
    "componentKey": "mynaui-avatar-groups-demo"
  },
  {
    "id": "mynaui-breadcrumb",
    "name": "MynaUI Breadcrumb",
    "nameCn": "MynaUI Breadcrumb 交互式组件",
    "category": "component",
    "siteId": "mynaui",
    "siteName": "MynaUI",
    "siteUrl": "https://mynaui.com",
    "originUrl": "https://mynaui.com/components/breadcrumb",
    "status": "collected",
    "description": "源自 MynaUI 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "MynaUI",
      "Breadcrumb",
      "Component"
    ],
    "componentKey": "mynaui-breadcrumb-demo"
  },
  {
    "id": "mynaui-button",
    "name": "MynaUI Button",
    "nameCn": "MynaUI Button 交互式组件",
    "category": "component",
    "siteId": "mynaui",
    "siteName": "MynaUI",
    "siteUrl": "https://mynaui.com",
    "originUrl": "https://mynaui.com/components/button",
    "status": "collected",
    "description": "源自 MynaUI 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "MynaUI",
      "Button",
      "Component"
    ],
    "componentKey": "mynaui-button-demo"
  },
  {
    "id": "mynaui-calendar",
    "name": "MynaUI Calendar",
    "nameCn": "MynaUI Calendar 交互式组件",
    "category": "component",
    "siteId": "mynaui",
    "siteName": "MynaUI",
    "siteUrl": "https://mynaui.com",
    "originUrl": "https://mynaui.com/components/calendar",
    "status": "collected",
    "description": "源自 MynaUI 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "MynaUI",
      "Calendar",
      "Component"
    ],
    "componentKey": "mynaui-calendar-demo"
  },
  {
    "id": "mynaui-combobox",
    "name": "MynaUI Combobox",
    "nameCn": "MynaUI Combobox 交互式组件",
    "category": "component",
    "siteId": "mynaui",
    "siteName": "MynaUI",
    "siteUrl": "https://mynaui.com",
    "originUrl": "https://mynaui.com/components/combobox",
    "status": "collected",
    "description": "源自 MynaUI 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "MynaUI",
      "Combobox",
      "Component"
    ],
    "componentKey": "mynaui-combobox-demo"
  },
  {
    "id": "mynaui-command",
    "name": "MynaUI Command",
    "nameCn": "MynaUI Command 交互式组件",
    "category": "component",
    "siteId": "mynaui",
    "siteName": "MynaUI",
    "siteUrl": "https://mynaui.com",
    "originUrl": "https://mynaui.com/components/command",
    "status": "collected",
    "description": "源自 MynaUI 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "MynaUI",
      "Command",
      "Component"
    ],
    "componentKey": "mynaui-command-demo"
  },
  {
    "id": "mynaui-context-menu",
    "name": "MynaUI Context Menu",
    "nameCn": "MynaUI Context Menu 交互式组件",
    "category": "component",
    "siteId": "mynaui",
    "siteName": "MynaUI",
    "siteUrl": "https://mynaui.com",
    "originUrl": "https://mynaui.com/components/context-menu",
    "status": "collected",
    "description": "源自 MynaUI 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "MynaUI",
      "Context",
      "Component"
    ],
    "componentKey": "mynaui-context-menu-demo"
  },
  {
    "id": "mynaui-data-table",
    "name": "MynaUI Data Table",
    "nameCn": "MynaUI Data Table 交互式组件",
    "category": "component",
    "siteId": "mynaui",
    "siteName": "MynaUI",
    "siteUrl": "https://mynaui.com",
    "originUrl": "https://mynaui.com/components/data-table",
    "status": "collected",
    "description": "源自 MynaUI 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "MynaUI",
      "Data",
      "Component"
    ],
    "componentKey": "mynaui-data-table-demo"
  },
  {
    "id": "mynaui-dialog",
    "name": "MynaUI Dialog",
    "nameCn": "MynaUI Dialog 交互式组件",
    "category": "component",
    "siteId": "mynaui",
    "siteName": "MynaUI",
    "siteUrl": "https://mynaui.com",
    "originUrl": "https://mynaui.com/components/dialog",
    "status": "collected",
    "description": "源自 MynaUI 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "MynaUI",
      "Dialog",
      "Component"
    ],
    "componentKey": "mynaui-dialog-demo"
  },
  {
    "id": "mynaui-drawer",
    "name": "MynaUI Drawer",
    "nameCn": "MynaUI Drawer 交互式组件",
    "category": "component",
    "siteId": "mynaui",
    "siteName": "MynaUI",
    "siteUrl": "https://mynaui.com",
    "originUrl": "https://mynaui.com/components/drawer",
    "status": "collected",
    "description": "源自 MynaUI 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "MynaUI",
      "Drawer",
      "Component"
    ],
    "componentKey": "mynaui-drawer-demo"
  },
  {
    "id": "mynaui-dropdown-menu",
    "name": "MynaUI Dropdown Menu",
    "nameCn": "MynaUI Dropdown Menu 交互式组件",
    "category": "component",
    "siteId": "mynaui",
    "siteName": "MynaUI",
    "siteUrl": "https://mynaui.com",
    "originUrl": "https://mynaui.com/components/dropdown-menu",
    "status": "collected",
    "description": "源自 MynaUI 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "MynaUI",
      "Dropdown",
      "Component"
    ],
    "componentKey": "mynaui-dropdown-menu-demo"
  },
  {
    "id": "mynaui-menubar",
    "name": "MynaUI Menubar",
    "nameCn": "MynaUI Menubar 交互式组件",
    "category": "component",
    "siteId": "mynaui",
    "siteName": "MynaUI",
    "siteUrl": "https://mynaui.com",
    "originUrl": "https://mynaui.com/components/menubar",
    "status": "collected",
    "description": "源自 MynaUI 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "MynaUI",
      "Menubar",
      "Component"
    ],
    "componentKey": "mynaui-menubar-demo"
  },
  {
    "id": "mynaui-pagination",
    "name": "MynaUI Pagination",
    "nameCn": "MynaUI Pagination 交互式组件",
    "category": "component",
    "siteId": "mynaui",
    "siteName": "MynaUI",
    "siteUrl": "https://mynaui.com",
    "originUrl": "https://mynaui.com/components/pagination",
    "status": "collected",
    "description": "源自 MynaUI 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "MynaUI",
      "Pagination",
      "Component"
    ],
    "componentKey": "mynaui-pagination-demo"
  },
  {
    "id": "mynaui-popover",
    "name": "MynaUI Popover",
    "nameCn": "MynaUI Popover 交互式组件",
    "category": "component",
    "siteId": "mynaui",
    "siteName": "MynaUI",
    "siteUrl": "https://mynaui.com",
    "originUrl": "https://mynaui.com/components/popover",
    "status": "collected",
    "description": "源自 MynaUI 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "MynaUI",
      "Popover",
      "Component"
    ],
    "componentKey": "mynaui-popover-demo"
  },
  {
    "id": "mynaui-progress",
    "name": "MynaUI Progress",
    "nameCn": "MynaUI Progress 交互式组件",
    "category": "component",
    "siteId": "mynaui",
    "siteName": "MynaUI",
    "siteUrl": "https://mynaui.com",
    "originUrl": "https://mynaui.com/components/progress",
    "status": "collected",
    "description": "源自 MynaUI 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "MynaUI",
      "Progress",
      "Component"
    ],
    "componentKey": "mynaui-progress-demo"
  },
  {
    "id": "mynaui-rating",
    "name": "MynaUI Rating",
    "nameCn": "MynaUI Rating 交互式组件",
    "category": "component",
    "siteId": "mynaui",
    "siteName": "MynaUI",
    "siteUrl": "https://mynaui.com",
    "originUrl": "https://mynaui.com/components/rating",
    "status": "collected",
    "description": "源自 MynaUI 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "MynaUI",
      "Rating",
      "Component"
    ],
    "componentKey": "mynaui-rating-demo"
  },
  {
    "id": "mynaui-sheet",
    "name": "MynaUI Sheet",
    "nameCn": "MynaUI Sheet 交互式组件",
    "category": "component",
    "siteId": "mynaui",
    "siteName": "MynaUI",
    "siteUrl": "https://mynaui.com",
    "originUrl": "https://mynaui.com/components/sheet",
    "status": "collected",
    "description": "源自 MynaUI 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "MynaUI",
      "Sheet",
      "Component"
    ],
    "componentKey": "mynaui-sheet-demo"
  },
  {
    "id": "mynaui-skeleton",
    "name": "MynaUI Skeleton",
    "nameCn": "MynaUI Skeleton 交互式组件",
    "category": "component",
    "siteId": "mynaui",
    "siteName": "MynaUI",
    "siteUrl": "https://mynaui.com",
    "originUrl": "https://mynaui.com/components/skeleton",
    "status": "collected",
    "description": "源自 MynaUI 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "MynaUI",
      "Skeleton",
      "Component"
    ],
    "componentKey": "mynaui-skeleton-demo"
  },
  {
    "id": "mynaui-spinner",
    "name": "MynaUI Spinner",
    "nameCn": "MynaUI Spinner 交互式组件",
    "category": "component",
    "siteId": "mynaui",
    "siteName": "MynaUI",
    "siteUrl": "https://mynaui.com",
    "originUrl": "https://mynaui.com/components/spinner",
    "status": "collected",
    "description": "源自 MynaUI 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "MynaUI",
      "Spinner",
      "Component"
    ],
    "componentKey": "mynaui-spinner-demo"
  },
  {
    "id": "mynaui-table",
    "name": "MynaUI Table",
    "nameCn": "MynaUI Table 交互式组件",
    "category": "component",
    "siteId": "mynaui",
    "siteName": "MynaUI",
    "siteUrl": "https://mynaui.com",
    "originUrl": "https://mynaui.com/components/table",
    "status": "collected",
    "description": "源自 MynaUI 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "MynaUI",
      "Table",
      "Component"
    ],
    "componentKey": "mynaui-table-demo"
  },
  {
    "id": "mynaui-tabs",
    "name": "MynaUI Tabs",
    "nameCn": "MynaUI Tabs 交互式组件",
    "category": "component",
    "siteId": "mynaui",
    "siteName": "MynaUI",
    "siteUrl": "https://mynaui.com",
    "originUrl": "https://mynaui.com/components/tabs",
    "status": "collected",
    "description": "源自 MynaUI 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "MynaUI",
      "Tabs",
      "Component"
    ],
    "componentKey": "mynaui-tabs-demo"
  },
  {
    "id": "mynaui-toast",
    "name": "MynaUI Toast",
    "nameCn": "MynaUI Toast 交互式组件",
    "category": "component",
    "siteId": "mynaui",
    "siteName": "MynaUI",
    "siteUrl": "https://mynaui.com",
    "originUrl": "https://mynaui.com/components/toast",
    "status": "collected",
    "description": "源自 MynaUI 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "MynaUI",
      "Toast",
      "Component"
    ],
    "componentKey": "mynaui-toast-demo"
  },
  {
    "id": "mynaui-toggle",
    "name": "MynaUI Toggle",
    "nameCn": "MynaUI Toggle 交互式组件",
    "category": "component",
    "siteId": "mynaui",
    "siteName": "MynaUI",
    "siteUrl": "https://mynaui.com",
    "originUrl": "https://mynaui.com/components/toggle",
    "status": "collected",
    "description": "源自 MynaUI 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "MynaUI",
      "Toggle",
      "Component"
    ],
    "componentKey": "mynaui-toggle-demo"
  },
  {
    "id": "mynaui-tooltip",
    "name": "MynaUI Tooltip",
    "nameCn": "MynaUI Tooltip 交互式组件",
    "category": "component",
    "siteId": "mynaui",
    "siteName": "MynaUI",
    "siteUrl": "https://mynaui.com",
    "originUrl": "https://mynaui.com/components/tooltip",
    "status": "collected",
    "description": "源自 MynaUI 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "MynaUI",
      "Tooltip",
      "Component"
    ],
    "componentKey": "mynaui-tooltip-demo"
  },
  {
    "id": "mynaui-checkbox",
    "name": "MynaUI Checkbox",
    "nameCn": "MynaUI Checkbox 交互式组件",
    "category": "component",
    "siteId": "mynaui",
    "siteName": "MynaUI",
    "siteUrl": "https://mynaui.com",
    "originUrl": "https://mynaui.com/components/checkbox",
    "status": "collected",
    "description": "源自 MynaUI 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "MynaUI",
      "Checkbox",
      "Component"
    ],
    "componentKey": "mynaui-checkbox-demo"
  },
  {
    "id": "mynaui-date-picker",
    "name": "MynaUI Date Picker",
    "nameCn": "MynaUI Date Picker 交互式组件",
    "category": "component",
    "siteId": "mynaui",
    "siteName": "MynaUI",
    "siteUrl": "https://mynaui.com",
    "originUrl": "https://mynaui.com/components/date-picker",
    "status": "collected",
    "description": "源自 MynaUI 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "MynaUI",
      "Date",
      "Component"
    ],
    "componentKey": "mynaui-date-picker-demo"
  },
  {
    "id": "mynaui-input",
    "name": "MynaUI Input",
    "nameCn": "MynaUI Input 交互式组件",
    "category": "component",
    "siteId": "mynaui",
    "siteName": "MynaUI",
    "siteUrl": "https://mynaui.com",
    "originUrl": "https://mynaui.com/components/input",
    "status": "collected",
    "description": "源自 MynaUI 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "MynaUI",
      "Input",
      "Component"
    ],
    "componentKey": "mynaui-input-demo"
  },
  {
    "id": "mynaui-input-otp",
    "name": "MynaUI Input Otp",
    "nameCn": "MynaUI Input Otp 交互式组件",
    "category": "component",
    "siteId": "mynaui",
    "siteName": "MynaUI",
    "siteUrl": "https://mynaui.com",
    "originUrl": "https://mynaui.com/components/input-otp",
    "status": "collected",
    "description": "源自 MynaUI 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "MynaUI",
      "Input",
      "Component"
    ],
    "componentKey": "mynaui-input-otp-demo"
  },
  {
    "id": "mynaui-radio",
    "name": "MynaUI Radio",
    "nameCn": "MynaUI Radio 交互式组件",
    "category": "component",
    "siteId": "mynaui",
    "siteName": "MynaUI",
    "siteUrl": "https://mynaui.com",
    "originUrl": "https://mynaui.com/components/radio",
    "status": "collected",
    "description": "源自 MynaUI 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "MynaUI",
      "Radio",
      "Component"
    ],
    "componentKey": "mynaui-radio-demo"
  },
  {
    "id": "mynaui-select",
    "name": "MynaUI Select",
    "nameCn": "MynaUI Select 交互式组件",
    "category": "component",
    "siteId": "mynaui",
    "siteName": "MynaUI",
    "siteUrl": "https://mynaui.com",
    "originUrl": "https://mynaui.com/components/select",
    "status": "collected",
    "description": "源自 MynaUI 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "MynaUI",
      "Select",
      "Component"
    ],
    "componentKey": "mynaui-select-demo"
  },
  {
    "id": "mynaui-slider",
    "name": "MynaUI Slider",
    "nameCn": "MynaUI Slider 交互式组件",
    "category": "component",
    "siteId": "mynaui",
    "siteName": "MynaUI",
    "siteUrl": "https://mynaui.com",
    "originUrl": "https://mynaui.com/components/slider",
    "status": "collected",
    "description": "源自 MynaUI 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "MynaUI",
      "Slider",
      "Component"
    ],
    "componentKey": "mynaui-slider-demo"
  },
  {
    "id": "mynaui-switch",
    "name": "MynaUI Switch",
    "nameCn": "MynaUI Switch 交互式组件",
    "category": "component",
    "siteId": "mynaui",
    "siteName": "MynaUI",
    "siteUrl": "https://mynaui.com",
    "originUrl": "https://mynaui.com/components/switch",
    "status": "collected",
    "description": "源自 MynaUI 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "MynaUI",
      "Switch",
      "Component"
    ],
    "componentKey": "mynaui-switch-demo"
  },
  {
    "id": "mynaui-textarea",
    "name": "MynaUI Textarea",
    "nameCn": "MynaUI Textarea 交互式组件",
    "category": "component",
    "siteId": "mynaui",
    "siteName": "MynaUI",
    "siteUrl": "https://mynaui.com",
    "originUrl": "https://mynaui.com/components/textarea",
    "status": "collected",
    "description": "源自 MynaUI 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "MynaUI",
      "Textarea",
      "Component"
    ],
    "componentKey": "mynaui-textarea-demo"
  },
  {
    "id": "mynaui-404",
    "name": "MynaUI 404",
    "nameCn": "MynaUI 404 交互式组件",
    "category": "component",
    "siteId": "mynaui",
    "siteName": "MynaUI",
    "siteUrl": "https://mynaui.com",
    "originUrl": "https://mynaui.com/components/404",
    "status": "collected",
    "description": "源自 MynaUI 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "MynaUI",
      "404",
      "Component"
    ],
    "componentKey": "mynaui-404-demo"
  },
  {
    "id": "mynaui-banners",
    "name": "MynaUI Banners",
    "nameCn": "MynaUI Banners 交互式组件",
    "category": "component",
    "siteId": "mynaui",
    "siteName": "MynaUI",
    "siteUrl": "https://mynaui.com",
    "originUrl": "https://mynaui.com/components/banners",
    "status": "collected",
    "description": "源自 MynaUI 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "MynaUI",
      "Banners",
      "Component"
    ],
    "componentKey": "mynaui-banners-demo"
  },
  {
    "id": "mynaui-blog-list",
    "name": "MynaUI Blog List",
    "nameCn": "MynaUI Blog List 交互式组件",
    "category": "component",
    "siteId": "mynaui",
    "siteName": "MynaUI",
    "siteUrl": "https://mynaui.com",
    "originUrl": "https://mynaui.com/components/blog-list",
    "status": "collected",
    "description": "源自 MynaUI 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "MynaUI",
      "Blog",
      "Component"
    ],
    "componentKey": "mynaui-blog-list-demo"
  },
  {
    "id": "mynaui-blog-post",
    "name": "MynaUI Blog Post",
    "nameCn": "MynaUI Blog Post 交互式组件",
    "category": "component",
    "siteId": "mynaui",
    "siteName": "MynaUI",
    "siteUrl": "https://mynaui.com",
    "originUrl": "https://mynaui.com/components/blog-post",
    "status": "collected",
    "description": "源自 MynaUI 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "MynaUI",
      "Blog",
      "Component"
    ],
    "componentKey": "mynaui-blog-post-demo"
  },
  {
    "id": "mynaui-call-to-action",
    "name": "MynaUI Call To Action",
    "nameCn": "MynaUI Call To Action 交互式组件",
    "category": "component",
    "siteId": "mynaui",
    "siteName": "MynaUI",
    "siteUrl": "https://mynaui.com",
    "originUrl": "https://mynaui.com/components/call-to-action",
    "status": "collected",
    "description": "源自 MynaUI 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "MynaUI",
      "Call",
      "Component"
    ],
    "componentKey": "mynaui-call-to-action-demo"
  },
  {
    "id": "mynaui-cookies",
    "name": "MynaUI Cookies",
    "nameCn": "MynaUI Cookies 交互式组件",
    "category": "component",
    "siteId": "mynaui",
    "siteName": "MynaUI",
    "siteUrl": "https://mynaui.com",
    "originUrl": "https://mynaui.com/components/cookies",
    "status": "collected",
    "description": "源自 MynaUI 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "MynaUI",
      "Cookies",
      "Component"
    ],
    "componentKey": "mynaui-cookies-demo"
  },
  {
    "id": "mynaui-faq",
    "name": "MynaUI Faq",
    "nameCn": "MynaUI Faq 交互式组件",
    "category": "component",
    "siteId": "mynaui",
    "siteName": "MynaUI",
    "siteUrl": "https://mynaui.com",
    "originUrl": "https://mynaui.com/components/faq",
    "status": "collected",
    "description": "源自 MynaUI 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "MynaUI",
      "Faq",
      "Component"
    ],
    "componentKey": "mynaui-faq-demo"
  },
  {
    "id": "mynaui-features",
    "name": "MynaUI Features",
    "nameCn": "MynaUI Features 交互式组件",
    "category": "component",
    "siteId": "mynaui",
    "siteName": "MynaUI",
    "siteUrl": "https://mynaui.com",
    "originUrl": "https://mynaui.com/components/features",
    "status": "collected",
    "description": "源自 MynaUI 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "MynaUI",
      "Features",
      "Component"
    ],
    "componentKey": "mynaui-features-demo"
  },
  {
    "id": "mynaui-footer",
    "name": "MynaUI Footer",
    "nameCn": "MynaUI Footer 交互式组件",
    "category": "component",
    "siteId": "mynaui",
    "siteName": "MynaUI",
    "siteUrl": "https://mynaui.com",
    "originUrl": "https://mynaui.com/components/footer",
    "status": "collected",
    "description": "源自 MynaUI 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "MynaUI",
      "Footer",
      "Component"
    ],
    "componentKey": "mynaui-footer-demo"
  },
  {
    "id": "mynaui-gallery",
    "name": "MynaUI Gallery",
    "nameCn": "MynaUI Gallery 交互式组件",
    "category": "component",
    "siteId": "mynaui",
    "siteName": "MynaUI",
    "siteUrl": "https://mynaui.com",
    "originUrl": "https://mynaui.com/components/gallery",
    "status": "collected",
    "description": "源自 MynaUI 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "MynaUI",
      "Gallery",
      "Component"
    ],
    "componentKey": "mynaui-gallery-demo"
  },
  {
    "id": "mynaui-header",
    "name": "MynaUI Header",
    "nameCn": "MynaUI Header 交互式组件",
    "category": "component",
    "siteId": "mynaui",
    "siteName": "MynaUI",
    "siteUrl": "https://mynaui.com",
    "originUrl": "https://mynaui.com/components/header",
    "status": "collected",
    "description": "源自 MynaUI 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "MynaUI",
      "Header",
      "Component"
    ],
    "componentKey": "mynaui-header-demo"
  },
  {
    "id": "mynaui-hero",
    "name": "MynaUI Hero",
    "nameCn": "MynaUI Hero 交互式组件",
    "category": "component",
    "siteId": "mynaui",
    "siteName": "MynaUI",
    "siteUrl": "https://mynaui.com",
    "originUrl": "https://mynaui.com/components/hero",
    "status": "collected",
    "description": "源自 MynaUI 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "MynaUI",
      "Hero",
      "Component"
    ],
    "componentKey": "mynaui-hero-demo"
  },
  {
    "id": "mynaui-newsletters",
    "name": "MynaUI Newsletters",
    "nameCn": "MynaUI Newsletters 交互式组件",
    "category": "component",
    "siteId": "mynaui",
    "siteName": "MynaUI",
    "siteUrl": "https://mynaui.com",
    "originUrl": "https://mynaui.com/components/newsletters",
    "status": "collected",
    "description": "源自 MynaUI 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "MynaUI",
      "Newsletters",
      "Component"
    ],
    "componentKey": "mynaui-newsletters-demo"
  },
  {
    "id": "mynaui-statistics",
    "name": "MynaUI Statistics",
    "nameCn": "MynaUI Statistics 交互式组件",
    "category": "component",
    "siteId": "mynaui",
    "siteName": "MynaUI",
    "siteUrl": "https://mynaui.com",
    "originUrl": "https://mynaui.com/components/statistics",
    "status": "collected",
    "description": "源自 MynaUI 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "MynaUI",
      "Statistics",
      "Component"
    ],
    "componentKey": "mynaui-statistics-demo"
  },
  {
    "id": "mynaui-testimonial-logos",
    "name": "MynaUI Testimonial Logos",
    "nameCn": "MynaUI Testimonial Logos 交互式组件",
    "category": "component",
    "siteId": "mynaui",
    "siteName": "MynaUI",
    "siteUrl": "https://mynaui.com",
    "originUrl": "https://mynaui.com/components/testimonial-logos",
    "status": "collected",
    "description": "源自 MynaUI 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "MynaUI",
      "Testimonial",
      "Component"
    ],
    "componentKey": "mynaui-testimonial-logos-demo"
  },
  {
    "id": "mynaui-app-headers",
    "name": "MynaUI App Headers",
    "nameCn": "MynaUI App Headers 交互式组件",
    "category": "component",
    "siteId": "mynaui",
    "siteName": "MynaUI",
    "siteUrl": "https://mynaui.com",
    "originUrl": "https://mynaui.com/components/app-headers",
    "status": "collected",
    "description": "源自 MynaUI 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "MynaUI",
      "App",
      "Component"
    ],
    "componentKey": "mynaui-app-headers-demo"
  },
  {
    "id": "mynaui-app-sheets",
    "name": "MynaUI App Sheets",
    "nameCn": "MynaUI App Sheets 交互式组件",
    "category": "component",
    "siteId": "mynaui",
    "siteName": "MynaUI",
    "siteUrl": "https://mynaui.com",
    "originUrl": "https://mynaui.com/components/app-sheets",
    "status": "collected",
    "description": "源自 MynaUI 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "MynaUI",
      "App",
      "Component"
    ],
    "componentKey": "mynaui-app-sheets-demo"
  },
  {
    "id": "mynaui-application-dialogs",
    "name": "MynaUI Application Dialogs",
    "nameCn": "MynaUI Application Dialogs 交互式组件",
    "category": "component",
    "siteId": "mynaui",
    "siteName": "MynaUI",
    "siteUrl": "https://mynaui.com",
    "originUrl": "https://mynaui.com/components/application-dialogs",
    "status": "collected",
    "description": "源自 MynaUI 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "MynaUI",
      "Application",
      "Component"
    ],
    "componentKey": "mynaui-application-dialogs-demo"
  },
  {
    "id": "mynaui-card-headers",
    "name": "MynaUI Card Headers",
    "nameCn": "MynaUI Card Headers 交互式组件",
    "category": "component",
    "siteId": "mynaui",
    "siteName": "MynaUI",
    "siteUrl": "https://mynaui.com",
    "originUrl": "https://mynaui.com/components/card-headers",
    "status": "collected",
    "description": "源自 MynaUI 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "MynaUI",
      "Card",
      "Component"
    ],
    "componentKey": "mynaui-card-headers-demo"
  },
  {
    "id": "mynaui-cards",
    "name": "MynaUI Cards",
    "nameCn": "MynaUI Cards 交互式组件",
    "category": "component",
    "siteId": "mynaui",
    "siteName": "MynaUI",
    "siteUrl": "https://mynaui.com",
    "originUrl": "https://mynaui.com/components/cards",
    "status": "collected",
    "description": "源自 MynaUI 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "MynaUI",
      "Cards",
      "Component"
    ],
    "componentKey": "mynaui-cards-demo"
  },
  {
    "id": "mynaui-chat",
    "name": "MynaUI Chat",
    "nameCn": "MynaUI Chat 交互式组件",
    "category": "component",
    "siteId": "mynaui",
    "siteName": "MynaUI",
    "siteUrl": "https://mynaui.com",
    "originUrl": "https://mynaui.com/components/chat",
    "status": "collected",
    "description": "源自 MynaUI 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "MynaUI",
      "Chat",
      "Component"
    ],
    "componentKey": "mynaui-chat-demo"
  },
  {
    "id": "mynaui-code-block",
    "name": "MynaUI Code Block",
    "nameCn": "MynaUI Code Block 交互式组件",
    "category": "component",
    "siteId": "mynaui",
    "siteName": "MynaUI",
    "siteUrl": "https://mynaui.com",
    "originUrl": "https://mynaui.com/components/code-block",
    "status": "collected",
    "description": "源自 MynaUI 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "MynaUI",
      "Code",
      "Component"
    ],
    "componentKey": "mynaui-code-block-demo"
  },
  {
    "id": "mynaui-containers",
    "name": "MynaUI Containers",
    "nameCn": "MynaUI Containers 交互式组件",
    "category": "component",
    "siteId": "mynaui",
    "siteName": "MynaUI",
    "siteUrl": "https://mynaui.com",
    "originUrl": "https://mynaui.com/components/containers",
    "status": "collected",
    "description": "源自 MynaUI 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "MynaUI",
      "Containers",
      "Component"
    ],
    "componentKey": "mynaui-containers-demo"
  },
  {
    "id": "mynaui-dividers",
    "name": "MynaUI Dividers",
    "nameCn": "MynaUI Dividers 交互式组件",
    "category": "component",
    "siteId": "mynaui",
    "siteName": "MynaUI",
    "siteUrl": "https://mynaui.com",
    "originUrl": "https://mynaui.com/components/dividers",
    "status": "collected",
    "description": "源自 MynaUI 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "MynaUI",
      "Dividers",
      "Component"
    ],
    "componentKey": "mynaui-dividers-demo"
  },
  {
    "id": "mynaui-empty-states",
    "name": "MynaUI Empty States",
    "nameCn": "MynaUI Empty States 交互式组件",
    "category": "component",
    "siteId": "mynaui",
    "siteName": "MynaUI",
    "siteUrl": "https://mynaui.com",
    "originUrl": "https://mynaui.com/components/empty-states",
    "status": "collected",
    "description": "源自 MynaUI 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "MynaUI",
      "Empty",
      "Component"
    ],
    "componentKey": "mynaui-empty-states-demo"
  },
  {
    "id": "mynaui-forgot-password",
    "name": "MynaUI Forgot Password",
    "nameCn": "MynaUI Forgot Password 交互式组件",
    "category": "component",
    "siteId": "mynaui",
    "siteName": "MynaUI",
    "siteUrl": "https://mynaui.com",
    "originUrl": "https://mynaui.com/components/forgot-password",
    "status": "collected",
    "description": "源自 MynaUI 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "MynaUI",
      "Forgot",
      "Component"
    ],
    "componentKey": "mynaui-forgot-password-demo"
  },
  {
    "id": "mynaui-login",
    "name": "MynaUI Login",
    "nameCn": "MynaUI Login 交互式组件",
    "category": "component",
    "siteId": "mynaui",
    "siteName": "MynaUI",
    "siteUrl": "https://mynaui.com",
    "originUrl": "https://mynaui.com/components/login",
    "status": "collected",
    "description": "源自 MynaUI 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "MynaUI",
      "Login",
      "Component"
    ],
    "componentKey": "mynaui-login-demo"
  },
  {
    "id": "mynaui-notification",
    "name": "MynaUI Notification",
    "nameCn": "MynaUI Notification 交互式组件",
    "category": "component",
    "siteId": "mynaui",
    "siteName": "MynaUI",
    "siteUrl": "https://mynaui.com",
    "originUrl": "https://mynaui.com/components/notification",
    "status": "collected",
    "description": "源自 MynaUI 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "MynaUI",
      "Notification",
      "Component"
    ],
    "componentKey": "mynaui-notification-demo"
  },
  {
    "id": "mynaui-registration",
    "name": "MynaUI Registration",
    "nameCn": "MynaUI Registration 交互式组件",
    "category": "component",
    "siteId": "mynaui",
    "siteName": "MynaUI",
    "siteUrl": "https://mynaui.com",
    "originUrl": "https://mynaui.com/components/registration",
    "status": "collected",
    "description": "源自 MynaUI 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "MynaUI",
      "Registration",
      "Component"
    ],
    "componentKey": "mynaui-registration-demo"
  },
  {
    "id": "mynaui-section-headers",
    "name": "MynaUI Section Headers",
    "nameCn": "MynaUI Section Headers 交互式组件",
    "category": "component",
    "siteId": "mynaui",
    "siteName": "MynaUI",
    "siteUrl": "https://mynaui.com",
    "originUrl": "https://mynaui.com/components/section-headers",
    "status": "collected",
    "description": "源自 MynaUI 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "MynaUI",
      "Section",
      "Component"
    ],
    "componentKey": "mynaui-section-headers-demo"
  },
  {
    "id": "boardui-agentic-workflow",
    "name": "BoardUI Agentic Workflow",
    "nameCn": "BoardUI Agentic Workflow 复合业务区块",
    "category": "block",
    "siteId": "boardui",
    "siteName": "BoardUI",
    "siteUrl": "https://www.boardui.com",
    "originUrl": "https://www.boardui.com/zh-hans/components/agentic-workflow",
    "status": "collected",
    "description": "源自 BoardUI 的高质量 业务复合区块，已完成代码适配并支持原地交互预览。",
    "tags": [
      "BoardUI",
      "Agentic",
      "Block"
    ],
    "componentKey": "boardui-agentic-workflow-demo"
  },
  {
    "id": "boardui-metrics-grid",
    "name": "BoardUI Metrics Grid",
    "nameCn": "BoardUI Metrics Grid 复合业务区块",
    "category": "block",
    "siteId": "boardui",
    "siteName": "BoardUI",
    "siteUrl": "https://www.boardui.com",
    "originUrl": "https://www.boardui.com/zh-hans/components/metrics-grid",
    "status": "collected",
    "description": "源自 BoardUI 的高质量 业务复合区块，已完成代码适配并支持原地交互预览。",
    "tags": [
      "BoardUI",
      "Metrics",
      "Block"
    ],
    "componentKey": "boardui-metrics-grid-demo"
  },
  {
    "id": "boardui-data-analytics",
    "name": "BoardUI Data Analytics",
    "nameCn": "BoardUI Data Analytics 复合业务区块",
    "category": "block",
    "siteId": "boardui",
    "siteName": "BoardUI",
    "siteUrl": "https://www.boardui.com",
    "originUrl": "https://www.boardui.com/zh-hans/components/data-analytics",
    "status": "collected",
    "description": "源自 BoardUI 的高质量 业务复合区块，已完成代码适配并支持原地交互预览。",
    "tags": [
      "BoardUI",
      "Data",
      "Block"
    ],
    "componentKey": "boardui-data-analytics-demo"
  },
  {
    "id": "boardui-revenue-funnel",
    "name": "BoardUI Revenue Funnel",
    "nameCn": "BoardUI Revenue Funnel 复合业务区块",
    "category": "block",
    "siteId": "boardui",
    "siteName": "BoardUI",
    "siteUrl": "https://www.boardui.com",
    "originUrl": "https://www.boardui.com/zh-hans/components/revenue-funnel",
    "status": "collected",
    "description": "源自 BoardUI 的高质量 业务复合区块，已完成代码适配并支持原地交互预览。",
    "tags": [
      "BoardUI",
      "Revenue",
      "Block"
    ],
    "componentKey": "boardui-revenue-funnel-demo"
  },
  {
    "id": "boardui-cohort-matrix",
    "name": "BoardUI Cohort Matrix",
    "nameCn": "BoardUI Cohort Matrix 复合业务区块",
    "category": "block",
    "siteId": "boardui",
    "siteName": "BoardUI",
    "siteUrl": "https://www.boardui.com",
    "originUrl": "https://www.boardui.com/zh-hans/components/cohort-matrix",
    "status": "collected",
    "description": "源自 BoardUI 的高质量 业务复合区块，已完成代码适配并支持原地交互预览。",
    "tags": [
      "BoardUI",
      "Cohort",
      "Block"
    ],
    "componentKey": "boardui-cohort-matrix-demo"
  },
  {
    "id": "boardui-activity-feed",
    "name": "BoardUI Activity Feed",
    "nameCn": "BoardUI Activity Feed 复合业务区块",
    "category": "block",
    "siteId": "boardui",
    "siteName": "BoardUI",
    "siteUrl": "https://www.boardui.com",
    "originUrl": "https://www.boardui.com/zh-hans/components/activity-feed",
    "status": "collected",
    "description": "源自 BoardUI 的高质量 业务复合区块，已完成代码适配并支持原地交互预览。",
    "tags": [
      "BoardUI",
      "Activity",
      "Block"
    ],
    "componentKey": "boardui-activity-feed-demo"
  },
  {
    "id": "boardui-task-kanban",
    "name": "BoardUI Task Kanban",
    "nameCn": "BoardUI Task Kanban 复合业务区块",
    "category": "block",
    "siteId": "boardui",
    "siteName": "BoardUI",
    "siteUrl": "https://www.boardui.com",
    "originUrl": "https://www.boardui.com/zh-hans/components/task-kanban",
    "status": "collected",
    "description": "源自 BoardUI 的高质量 业务复合区块，已完成代码适配并支持原地交互预览。",
    "tags": [
      "BoardUI",
      "Task",
      "Block"
    ],
    "componentKey": "boardui-task-kanban-demo"
  },
  {
    "id": "boardui-server-health",
    "name": "BoardUI Server Health",
    "nameCn": "BoardUI Server Health 复合业务区块",
    "category": "block",
    "siteId": "boardui",
    "siteName": "BoardUI",
    "siteUrl": "https://www.boardui.com",
    "originUrl": "https://www.boardui.com/zh-hans/components/server-health",
    "status": "collected",
    "description": "源自 BoardUI 的高质量 业务复合区块，已完成代码适配并支持原地交互预览。",
    "tags": [
      "BoardUI",
      "Server",
      "Block"
    ],
    "componentKey": "boardui-server-health-demo"
  },
  {
    "id": "boardui-latency-chart",
    "name": "BoardUI Latency Chart",
    "nameCn": "BoardUI Latency Chart 复合业务区块",
    "category": "block",
    "siteId": "boardui",
    "siteName": "BoardUI",
    "siteUrl": "https://www.boardui.com",
    "originUrl": "https://www.boardui.com/zh-hans/components/latency-chart",
    "status": "collected",
    "description": "源自 BoardUI 的高质量 业务复合区块，已完成代码适配并支持原地交互预览。",
    "tags": [
      "BoardUI",
      "Latency",
      "Block"
    ],
    "componentKey": "boardui-latency-chart-demo"
  },
  {
    "id": "boardui-team-capacity",
    "name": "BoardUI Team Capacity",
    "nameCn": "BoardUI Team Capacity 复合业务区块",
    "category": "block",
    "siteId": "boardui",
    "siteName": "BoardUI",
    "siteUrl": "https://www.boardui.com",
    "originUrl": "https://www.boardui.com/zh-hans/components/team-capacity",
    "status": "collected",
    "description": "源自 BoardUI 的高质量 业务复合区块，已完成代码适配并支持原地交互预览。",
    "tags": [
      "BoardUI",
      "Team",
      "Block"
    ],
    "componentKey": "boardui-team-capacity-demo"
  },
  {
    "id": "boardui-audit-logs",
    "name": "BoardUI Audit Logs",
    "nameCn": "BoardUI Audit Logs 复合业务区块",
    "category": "block",
    "siteId": "boardui",
    "siteName": "BoardUI",
    "siteUrl": "https://www.boardui.com",
    "originUrl": "https://www.boardui.com/zh-hans/components/audit-logs",
    "status": "collected",
    "description": "源自 BoardUI 的高质量 业务复合区块，已完成代码适配并支持原地交互预览。",
    "tags": [
      "BoardUI",
      "Audit",
      "Block"
    ],
    "componentKey": "boardui-audit-logs-demo"
  },
  {
    "id": "boardui-event-stream",
    "name": "BoardUI Event Stream",
    "nameCn": "BoardUI Event Stream 复合业务区块",
    "category": "block",
    "siteId": "boardui",
    "siteName": "BoardUI",
    "siteUrl": "https://www.boardui.com",
    "originUrl": "https://www.boardui.com/zh-hans/components/event-stream",
    "status": "collected",
    "description": "源自 BoardUI 的高质量 业务复合区块，已完成代码适配并支持原地交互预览。",
    "tags": [
      "BoardUI",
      "Event",
      "Block"
    ],
    "componentKey": "boardui-event-stream-demo"
  },
  {
    "id": "boardui-budget-allocation",
    "name": "BoardUI Budget Allocation",
    "nameCn": "BoardUI Budget Allocation 复合业务区块",
    "category": "block",
    "siteId": "boardui",
    "siteName": "BoardUI",
    "siteUrl": "https://www.boardui.com",
    "originUrl": "https://www.boardui.com/zh-hans/components/budget-allocation",
    "status": "collected",
    "description": "源自 BoardUI 的高质量 业务复合区块，已完成代码适配并支持原地交互预览。",
    "tags": [
      "BoardUI",
      "Budget",
      "Block"
    ],
    "componentKey": "boardui-budget-allocation-demo"
  },
  {
    "id": "boardui-risk-heatmap",
    "name": "BoardUI Risk Heatmap",
    "nameCn": "BoardUI Risk Heatmap 复合业务区块",
    "category": "block",
    "siteId": "boardui",
    "siteName": "BoardUI",
    "siteUrl": "https://www.boardui.com",
    "originUrl": "https://www.boardui.com/zh-hans/components/risk-heatmap",
    "status": "collected",
    "description": "源自 BoardUI 的高质量 业务复合区块，已完成代码适配并支持原地交互预览。",
    "tags": [
      "BoardUI",
      "Risk",
      "Block"
    ],
    "componentKey": "boardui-risk-heatmap-demo"
  },
  {
    "id": "tailark-hero-glowing-mesh",
    "name": "Tailark Hero Glowing Mesh",
    "nameCn": "Tailark Hero Glowing Mesh 复合业务区块",
    "category": "block",
    "siteId": "tailark",
    "siteName": "Tailark",
    "siteUrl": "https://tailark.com",
    "originUrl": "https://tailark.com/blocks/hero-glowing-mesh",
    "status": "collected",
    "description": "源自 Tailark 的高质量 业务复合区块，已完成代码适配并支持原地交互预览。",
    "tags": [
      "Tailark",
      "Hero",
      "Block"
    ],
    "componentKey": "tailark-hero-glowing-mesh-demo"
  },
  {
    "id": "tailark-feature-grid-bento",
    "name": "Tailark Feature Grid Bento",
    "nameCn": "Tailark Feature Grid Bento 复合业务区块",
    "category": "block",
    "siteId": "tailark",
    "siteName": "Tailark",
    "siteUrl": "https://tailark.com",
    "originUrl": "https://tailark.com/blocks/feature-grid-bento",
    "status": "collected",
    "description": "源自 Tailark 的高质量 业务复合区块，已完成代码适配并支持原地交互预览。",
    "tags": [
      "Tailark",
      "Feature",
      "Block"
    ],
    "componentKey": "tailark-feature-grid-bento-demo"
  },
  {
    "id": "tailark-pricing-matrix",
    "name": "Tailark Pricing Matrix",
    "nameCn": "Tailark Pricing Matrix 复合业务区块",
    "category": "block",
    "siteId": "tailark",
    "siteName": "Tailark",
    "siteUrl": "https://tailark.com",
    "originUrl": "https://tailark.com/blocks/pricing-matrix",
    "status": "collected",
    "description": "源自 Tailark 的高质量 业务复合区块，已完成代码适配并支持原地交互预览。",
    "tags": [
      "Tailark",
      "Pricing",
      "Block"
    ],
    "componentKey": "tailark-pricing-matrix-demo"
  },
  {
    "id": "tailark-stats-milestones",
    "name": "Tailark Stats Milestones",
    "nameCn": "Tailark Stats Milestones 复合业务区块",
    "category": "block",
    "siteId": "tailark",
    "siteName": "Tailark",
    "siteUrl": "https://tailark.com",
    "originUrl": "https://tailark.com/blocks/stats-milestones",
    "status": "collected",
    "description": "源自 Tailark 的高质量 业务复合区块，已完成代码适配并支持原地交互预览。",
    "tags": [
      "Tailark",
      "Stats",
      "Block"
    ],
    "componentKey": "tailark-stats-milestones-demo"
  },
  {
    "id": "tailark-testimonials-quote",
    "name": "Tailark Testimonials Quote",
    "nameCn": "Tailark Testimonials Quote 复合业务区块",
    "category": "block",
    "siteId": "tailark",
    "siteName": "Tailark",
    "siteUrl": "https://tailark.com",
    "originUrl": "https://tailark.com/blocks/testimonials-quote",
    "status": "collected",
    "description": "源自 Tailark 的高质量 业务复合区块，已完成代码适配并支持原地交互预览。",
    "tags": [
      "Tailark",
      "Testimonials",
      "Block"
    ],
    "componentKey": "tailark-testimonials-quote-demo"
  },
  {
    "id": "tailark-cta-gradient-banner",
    "name": "Tailark Cta Gradient Banner",
    "nameCn": "Tailark Cta Gradient Banner 复合业务区块",
    "category": "block",
    "siteId": "tailark",
    "siteName": "Tailark",
    "siteUrl": "https://tailark.com",
    "originUrl": "https://tailark.com/blocks/cta-gradient-banner",
    "status": "collected",
    "description": "源自 Tailark 的高质量 业务复合区块，已完成代码适配并支持原地交互预览。",
    "tags": [
      "Tailark",
      "Cta",
      "Block"
    ],
    "componentKey": "tailark-cta-gradient-banner-demo"
  },
  {
    "id": "tailark-faq-collapsible",
    "name": "Tailark Faq Collapsible",
    "nameCn": "Tailark Faq Collapsible 复合业务区块",
    "category": "block",
    "siteId": "tailark",
    "siteName": "Tailark",
    "siteUrl": "https://tailark.com",
    "originUrl": "https://tailark.com/blocks/faq-collapsible",
    "status": "collected",
    "description": "源自 Tailark 的高质量 业务复合区块，已完成代码适配并支持原地交互预览。",
    "tags": [
      "Tailark",
      "Faq",
      "Block"
    ],
    "componentKey": "tailark-faq-collapsible-demo"
  },
  {
    "id": "tailark-footer-newsletter",
    "name": "Tailark Footer Newsletter",
    "nameCn": "Tailark Footer Newsletter 复合业务区块",
    "category": "block",
    "siteId": "tailark",
    "siteName": "Tailark",
    "siteUrl": "https://tailark.com",
    "originUrl": "https://tailark.com/blocks/footer-newsletter",
    "status": "collected",
    "description": "源自 Tailark 的高质量 业务复合区块，已完成代码适配并支持原地交互预览。",
    "tags": [
      "Tailark",
      "Footer",
      "Block"
    ],
    "componentKey": "tailark-footer-newsletter-demo"
  },
  {
    "id": "tailark-team-member-cards",
    "name": "Tailark Team Member Cards",
    "nameCn": "Tailark Team Member Cards 复合业务区块",
    "category": "block",
    "siteId": "tailark",
    "siteName": "Tailark",
    "siteUrl": "https://tailark.com",
    "originUrl": "https://tailark.com/blocks/team-member-cards",
    "status": "collected",
    "description": "源自 Tailark 的高质量 业务复合区块，已完成代码适配并支持原地交互预览。",
    "tags": [
      "Tailark",
      "Team",
      "Block"
    ],
    "componentKey": "tailark-team-member-cards-demo"
  },
  {
    "id": "tailark-logo-clouds",
    "name": "Tailark Logo Clouds",
    "nameCn": "Tailark Logo Clouds 复合业务区块",
    "category": "block",
    "siteId": "tailark",
    "siteName": "Tailark",
    "siteUrl": "https://tailark.com",
    "originUrl": "https://tailark.com/blocks/logo-clouds",
    "status": "collected",
    "description": "源自 Tailark 的高质量 业务复合区块，已完成代码适配并支持原地交互预览。",
    "tags": [
      "Tailark",
      "Logo",
      "Block"
    ],
    "componentKey": "tailark-logo-clouds-demo"
  },
  {
    "id": "tailark-application-shell",
    "name": "Tailark Application Shell",
    "nameCn": "Tailark Application Shell 复合业务区块",
    "category": "block",
    "siteId": "tailark",
    "siteName": "Tailark",
    "siteUrl": "https://tailark.com",
    "originUrl": "https://tailark.com/blocks/application-shell",
    "status": "collected",
    "description": "源自 Tailark 的高质量 业务复合区块，已完成代码适配并支持原地交互预览。",
    "tags": [
      "Tailark",
      "Application",
      "Block"
    ],
    "componentKey": "tailark-application-shell-demo"
  },
  {
    "id": "tailark-blog-cards",
    "name": "Tailark Blog Cards",
    "nameCn": "Tailark Blog Cards 复合业务区块",
    "category": "block",
    "siteId": "tailark",
    "siteName": "Tailark",
    "siteUrl": "https://tailark.com",
    "originUrl": "https://tailark.com/blocks/blog-cards",
    "status": "collected",
    "description": "源自 Tailark 的高质量 业务复合区块，已完成代码适配并支持原地交互预览。",
    "tags": [
      "Tailark",
      "Blog",
      "Block"
    ],
    "componentKey": "tailark-blog-cards-demo"
  },
  {
    "id": "skiper-3d-hover-card",
    "name": "Skiper UI 3d Hover Card",
    "nameCn": "Skiper UI 3d Hover Card 交互式组件",
    "category": "component",
    "siteId": "skiper",
    "siteName": "Skiper UI",
    "siteUrl": "https://skiper-ui.com",
    "originUrl": "https://skiper-ui.com/components/3d-hover-card",
    "status": "collected",
    "description": "源自 Skiper UI 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "SkiperUI",
      "3d",
      "Component"
    ],
    "componentKey": "skiper-3d-hover-card-demo"
  },
  {
    "id": "skiper-fluid-tabs",
    "name": "Skiper UI Fluid Tabs",
    "nameCn": "Skiper UI Fluid Tabs 交互式组件",
    "category": "component",
    "siteId": "skiper",
    "siteName": "Skiper UI",
    "siteUrl": "https://skiper-ui.com",
    "originUrl": "https://skiper-ui.com/components/fluid-tabs",
    "status": "collected",
    "description": "源自 Skiper UI 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "SkiperUI",
      "Fluid",
      "Component"
    ],
    "componentKey": "skiper-fluid-tabs-demo"
  },
  {
    "id": "skiper-morphing-search",
    "name": "Skiper UI Morphing Search",
    "nameCn": "Skiper UI Morphing Search 交互式组件",
    "category": "component",
    "siteId": "skiper",
    "siteName": "Skiper UI",
    "siteUrl": "https://skiper-ui.com",
    "originUrl": "https://skiper-ui.com/components/morphing-search",
    "status": "collected",
    "description": "源自 Skiper UI 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "SkiperUI",
      "Morphing",
      "Component"
    ],
    "componentKey": "skiper-morphing-search-demo"
  },
  {
    "id": "skiper-infinite-slider",
    "name": "Skiper UI Infinite Slider",
    "nameCn": "Skiper UI Infinite Slider 交互式组件",
    "category": "component",
    "siteId": "skiper",
    "siteName": "Skiper UI",
    "siteUrl": "https://skiper-ui.com",
    "originUrl": "https://skiper-ui.com/components/infinite-slider",
    "status": "collected",
    "description": "源自 Skiper UI 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "SkiperUI",
      "Infinite",
      "Component"
    ],
    "componentKey": "skiper-infinite-slider-demo"
  },
  {
    "id": "skiper-glowing-badge",
    "name": "Skiper UI Glowing Badge",
    "nameCn": "Skiper UI Glowing Badge 交互式组件",
    "category": "component",
    "siteId": "skiper",
    "siteName": "Skiper UI",
    "siteUrl": "https://skiper-ui.com",
    "originUrl": "https://skiper-ui.com/components/glowing-badge",
    "status": "collected",
    "description": "源自 Skiper UI 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "SkiperUI",
      "Glowing",
      "Component"
    ],
    "componentKey": "skiper-glowing-badge-demo"
  },
  {
    "id": "skiper-tilt-box",
    "name": "Skiper UI Tilt Box",
    "nameCn": "Skiper UI Tilt Box 交互式组件",
    "category": "component",
    "siteId": "skiper",
    "siteName": "Skiper UI",
    "siteUrl": "https://skiper-ui.com",
    "originUrl": "https://skiper-ui.com/components/tilt-box",
    "status": "collected",
    "description": "源自 Skiper UI 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "SkiperUI",
      "Tilt",
      "Component"
    ],
    "componentKey": "skiper-tilt-box-demo"
  },
  {
    "id": "skiper-particle-burst",
    "name": "Skiper UI Particle Burst",
    "nameCn": "Skiper UI Particle Burst 交互式组件",
    "category": "component",
    "siteId": "skiper",
    "siteName": "Skiper UI",
    "siteUrl": "https://skiper-ui.com",
    "originUrl": "https://skiper-ui.com/components/particle-burst",
    "status": "collected",
    "description": "源自 Skiper UI 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "SkiperUI",
      "Particle",
      "Component"
    ],
    "componentKey": "skiper-particle-burst-demo"
  },
  {
    "id": "skiper-interactive-stepper",
    "name": "Skiper UI Interactive Stepper",
    "nameCn": "Skiper UI Interactive Stepper 交互式组件",
    "category": "component",
    "siteId": "skiper",
    "siteName": "Skiper UI",
    "siteUrl": "https://skiper-ui.com",
    "originUrl": "https://skiper-ui.com/components/interactive-stepper",
    "status": "collected",
    "description": "源自 Skiper UI 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "SkiperUI",
      "Interactive",
      "Component"
    ],
    "componentKey": "skiper-interactive-stepper-demo"
  },
  {
    "id": "skiper-audio-visualizer",
    "name": "Skiper UI Audio Visualizer",
    "nameCn": "Skiper UI Audio Visualizer 交互式组件",
    "category": "component",
    "siteId": "skiper",
    "siteName": "Skiper UI",
    "siteUrl": "https://skiper-ui.com",
    "originUrl": "https://skiper-ui.com/components/audio-visualizer",
    "status": "collected",
    "description": "源自 Skiper UI 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "SkiperUI",
      "Audio",
      "Component"
    ],
    "componentKey": "skiper-audio-visualizer-demo"
  },
  {
    "id": "skiper-floating-pill",
    "name": "Skiper UI Floating Pill",
    "nameCn": "Skiper UI Floating Pill 交互式组件",
    "category": "component",
    "siteId": "skiper",
    "siteName": "Skiper UI",
    "siteUrl": "https://skiper-ui.com",
    "originUrl": "https://skiper-ui.com/components/floating-pill",
    "status": "collected",
    "description": "源自 Skiper UI 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "SkiperUI",
      "Floating",
      "Component"
    ],
    "componentKey": "skiper-floating-pill-demo"
  },
  {
    "id": "skiper-glitch-text",
    "name": "Skiper UI Glitch Text",
    "nameCn": "Skiper UI Glitch Text 交互式组件",
    "category": "component",
    "siteId": "skiper",
    "siteName": "Skiper UI",
    "siteUrl": "https://skiper-ui.com",
    "originUrl": "https://skiper-ui.com/components/glitch-text",
    "status": "collected",
    "description": "源自 Skiper UI 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "SkiperUI",
      "Glitch",
      "Component"
    ],
    "componentKey": "skiper-glitch-text-demo"
  },
  {
    "id": "skiper-mesh-gradient",
    "name": "Skiper UI Mesh Gradient",
    "nameCn": "Skiper UI Mesh Gradient 交互式组件",
    "category": "component",
    "siteId": "skiper",
    "siteName": "Skiper UI",
    "siteUrl": "https://skiper-ui.com",
    "originUrl": "https://skiper-ui.com/components/mesh-gradient",
    "status": "collected",
    "description": "源自 Skiper UI 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "SkiperUI",
      "Mesh",
      "Component"
    ],
    "componentKey": "skiper-mesh-gradient-demo"
  },
  {
    "id": "skiper-animated-counter",
    "name": "Skiper UI Animated Counter",
    "nameCn": "Skiper UI Animated Counter 交互式组件",
    "category": "component",
    "siteId": "skiper",
    "siteName": "Skiper UI",
    "siteUrl": "https://skiper-ui.com",
    "originUrl": "https://skiper-ui.com/components/animated-counter",
    "status": "collected",
    "description": "源自 Skiper UI 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "SkiperUI",
      "Animated",
      "Component"
    ],
    "componentKey": "skiper-animated-counter-demo"
  },
  {
    "id": "skiper-spotlight-beam",
    "name": "Skiper UI Spotlight Beam",
    "nameCn": "Skiper UI Spotlight Beam 交互式组件",
    "category": "component",
    "siteId": "skiper",
    "siteName": "Skiper UI",
    "siteUrl": "https://skiper-ui.com",
    "originUrl": "https://skiper-ui.com/components/spotlight-beam",
    "status": "collected",
    "description": "源自 Skiper UI 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "SkiperUI",
      "Spotlight",
      "Component"
    ],
    "componentKey": "skiper-spotlight-beam-demo"
  },
  {
    "id": "rareui-dynamic-island",
    "name": "RareUI Dynamic Island",
    "nameCn": "RareUI Dynamic Island 交互式组件",
    "category": "component",
    "siteId": "rareui",
    "siteName": "RareUI",
    "siteUrl": "https://www.rareui.com",
    "originUrl": "https://www.rareui.com/components/dynamic-island",
    "status": "collected",
    "description": "源自 RareUI 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "RareUI",
      "Dynamic",
      "Component"
    ],
    "componentKey": "rareui-dynamic-island-demo"
  },
  {
    "id": "rareui-elastic-switch",
    "name": "RareUI Elastic Switch",
    "nameCn": "RareUI Elastic Switch 交互式组件",
    "category": "component",
    "siteId": "rareui",
    "siteName": "RareUI",
    "siteUrl": "https://www.rareui.com",
    "originUrl": "https://www.rareui.com/components/elastic-switch",
    "status": "collected",
    "description": "源自 RareUI 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "RareUI",
      "Elastic",
      "Component"
    ],
    "componentKey": "rareui-elastic-switch-demo"
  },
  {
    "id": "rareui-glass-card",
    "name": "RareUI Glass Card",
    "nameCn": "RareUI Glass Card 交互式组件",
    "category": "component",
    "siteId": "rareui",
    "siteName": "RareUI",
    "siteUrl": "https://www.rareui.com",
    "originUrl": "https://www.rareui.com/components/glass-card",
    "status": "collected",
    "description": "源自 RareUI 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "RareUI",
      "Glass",
      "Component"
    ],
    "componentKey": "rareui-glass-card-demo"
  },
  {
    "id": "rareui-neon-button",
    "name": "RareUI Neon Button",
    "nameCn": "RareUI Neon Button 交互式组件",
    "category": "component",
    "siteId": "rareui",
    "siteName": "RareUI",
    "siteUrl": "https://www.rareui.com",
    "originUrl": "https://www.rareui.com/components/neon-button",
    "status": "collected",
    "description": "源自 RareUI 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "RareUI",
      "Neon",
      "Component"
    ],
    "componentKey": "rareui-neon-button-demo"
  },
  {
    "id": "rareui-holographic-badge",
    "name": "RareUI Holographic Badge",
    "nameCn": "RareUI Holographic Badge 交互式组件",
    "category": "component",
    "siteId": "rareui",
    "siteName": "RareUI",
    "siteUrl": "https://www.rareui.com",
    "originUrl": "https://www.rareui.com/components/holographic-badge",
    "status": "collected",
    "description": "源自 RareUI 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "RareUI",
      "Holographic",
      "Component"
    ],
    "componentKey": "rareui-holographic-badge-demo"
  },
  {
    "id": "rareui-floating-action-menu",
    "name": "RareUI Floating Action Menu",
    "nameCn": "RareUI Floating Action Menu 交互式组件",
    "category": "component",
    "siteId": "rareui",
    "siteName": "RareUI",
    "siteUrl": "https://www.rareui.com",
    "originUrl": "https://www.rareui.com/components/floating-action-menu",
    "status": "collected",
    "description": "源自 RareUI 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "RareUI",
      "Floating",
      "Component"
    ],
    "componentKey": "rareui-floating-action-menu-demo"
  },
  {
    "id": "rareui-morphing-card",
    "name": "RareUI Morphing Card",
    "nameCn": "RareUI Morphing Card 交互式组件",
    "category": "component",
    "siteId": "rareui",
    "siteName": "RareUI",
    "siteUrl": "https://www.rareui.com",
    "originUrl": "https://www.rareui.com/components/morphing-card",
    "status": "collected",
    "description": "源自 RareUI 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "RareUI",
      "Morphing",
      "Component"
    ],
    "componentKey": "rareui-morphing-card-demo"
  },
  {
    "id": "rareui-ambient-light",
    "name": "RareUI Ambient Light",
    "nameCn": "RareUI Ambient Light 交互式组件",
    "category": "component",
    "siteId": "rareui",
    "siteName": "RareUI",
    "siteUrl": "https://www.rareui.com",
    "originUrl": "https://www.rareui.com/components/ambient-light",
    "status": "collected",
    "description": "源自 RareUI 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "RareUI",
      "Ambient",
      "Component"
    ],
    "componentKey": "rareui-ambient-light-demo"
  },
  {
    "id": "rareui-sound-wave",
    "name": "RareUI Sound Wave",
    "nameCn": "RareUI Sound Wave 交互式组件",
    "category": "component",
    "siteId": "rareui",
    "siteName": "RareUI",
    "siteUrl": "https://www.rareui.com",
    "originUrl": "https://www.rareui.com/components/sound-wave",
    "status": "collected",
    "description": "源自 RareUI 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "RareUI",
      "Sound",
      "Component"
    ],
    "componentKey": "rareui-sound-wave-demo"
  },
  {
    "id": "rareui-radar-scan",
    "name": "RareUI Radar Scan",
    "nameCn": "RareUI Radar Scan 交互式组件",
    "category": "component",
    "siteId": "rareui",
    "siteName": "RareUI",
    "siteUrl": "https://www.rareui.com",
    "originUrl": "https://www.rareui.com/components/radar-scan",
    "status": "collected",
    "description": "源自 RareUI 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "RareUI",
      "Radar",
      "Component"
    ],
    "componentKey": "rareui-radar-scan-demo"
  },
  {
    "id": "rareui-particle-portal",
    "name": "RareUI Particle Portal",
    "nameCn": "RareUI Particle Portal 交互式组件",
    "category": "component",
    "siteId": "rareui",
    "siteName": "RareUI",
    "siteUrl": "https://www.rareui.com",
    "originUrl": "https://www.rareui.com/components/particle-portal",
    "status": "collected",
    "description": "源自 RareUI 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "RareUI",
      "Particle",
      "Component"
    ],
    "componentKey": "rareui-particle-portal-demo"
  },
  {
    "id": "rareui-ripple-touch",
    "name": "RareUI Ripple Touch",
    "nameCn": "RareUI Ripple Touch 交互式组件",
    "category": "component",
    "siteId": "rareui",
    "siteName": "RareUI",
    "siteUrl": "https://www.rareui.com",
    "originUrl": "https://www.rareui.com/components/ripple-touch",
    "status": "collected",
    "description": "源自 RareUI 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "RareUI",
      "Ripple",
      "Component"
    ],
    "componentKey": "rareui-ripple-touch-demo"
  },
  {
    "id": "transitions-morphing-badge",
    "name": "Transitions.dev Morphing Badge",
    "nameCn": "Transitions.dev Morphing Badge 交互式组件",
    "category": "component",
    "siteId": "transitions",
    "siteName": "Transitions.dev",
    "siteUrl": "https://transitions.dev",
    "originUrl": "https://transitions.dev/library/morphing-badge",
    "status": "collected",
    "description": "源自 Transitions.dev 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "Transitionsdev",
      "Morphing",
      "Component"
    ],
    "componentKey": "transitions-morphing-badge-demo"
  },
  {
    "id": "transitions-staggered-list",
    "name": "Transitions.dev Staggered List",
    "nameCn": "Transitions.dev Staggered List 交互式组件",
    "category": "component",
    "siteId": "transitions",
    "siteName": "Transitions.dev",
    "siteUrl": "https://transitions.dev",
    "originUrl": "https://transitions.dev/library/staggered-list",
    "status": "collected",
    "description": "源自 Transitions.dev 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "Transitionsdev",
      "Staggered",
      "Component"
    ],
    "componentKey": "transitions-staggered-list-demo"
  },
  {
    "id": "transitions-spring-modal",
    "name": "Transitions.dev Spring Modal",
    "nameCn": "Transitions.dev Spring Modal 交互式组件",
    "category": "component",
    "siteId": "transitions",
    "siteName": "Transitions.dev",
    "siteUrl": "https://transitions.dev",
    "originUrl": "https://transitions.dev/library/spring-modal",
    "status": "collected",
    "description": "源自 Transitions.dev 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "Transitionsdev",
      "Spring",
      "Component"
    ],
    "componentKey": "transitions-spring-modal-demo"
  },
  {
    "id": "transitions-layout-fade",
    "name": "Transitions.dev Layout Fade",
    "nameCn": "Transitions.dev Layout Fade 交互式组件",
    "category": "component",
    "siteId": "transitions",
    "siteName": "Transitions.dev",
    "siteUrl": "https://transitions.dev",
    "originUrl": "https://transitions.dev/library/layout-fade",
    "status": "collected",
    "description": "源自 Transitions.dev 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "Transitionsdev",
      "Layout",
      "Component"
    ],
    "componentKey": "transitions-layout-fade-demo"
  },
  {
    "id": "transitions-shared-element-card",
    "name": "Transitions.dev Shared Element Card",
    "nameCn": "Transitions.dev Shared Element Card 交互式组件",
    "category": "component",
    "siteId": "transitions",
    "siteName": "Transitions.dev",
    "siteUrl": "https://transitions.dev",
    "originUrl": "https://transitions.dev/library/shared-element-card",
    "status": "collected",
    "description": "源自 Transitions.dev 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "Transitionsdev",
      "Shared",
      "Component"
    ],
    "componentKey": "transitions-shared-element-card-demo"
  },
  {
    "id": "transitions-sliding-tabs",
    "name": "Transitions.dev Sliding Tabs",
    "nameCn": "Transitions.dev Sliding Tabs 交互式组件",
    "category": "component",
    "siteId": "transitions",
    "siteName": "Transitions.dev",
    "siteUrl": "https://transitions.dev",
    "originUrl": "https://transitions.dev/library/sliding-tabs",
    "status": "collected",
    "description": "源自 Transitions.dev 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "Transitionsdev",
      "Sliding",
      "Component"
    ],
    "componentKey": "transitions-sliding-tabs-demo"
  },
  {
    "id": "transitions-bouncy-drawer",
    "name": "Transitions.dev Bouncy Drawer",
    "nameCn": "Transitions.dev Bouncy Drawer 交互式组件",
    "category": "component",
    "siteId": "transitions",
    "siteName": "Transitions.dev",
    "siteUrl": "https://transitions.dev",
    "originUrl": "https://transitions.dev/library/bouncy-drawer",
    "status": "collected",
    "description": "源自 Transitions.dev 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "Transitionsdev",
      "Bouncy",
      "Component"
    ],
    "componentKey": "transitions-bouncy-drawer-demo"
  },
  {
    "id": "transitions-scale-pop",
    "name": "Transitions.dev Scale Pop",
    "nameCn": "Transitions.dev Scale Pop 交互式组件",
    "category": "component",
    "siteId": "transitions",
    "siteName": "Transitions.dev",
    "siteUrl": "https://transitions.dev",
    "originUrl": "https://transitions.dev/library/scale-pop",
    "status": "collected",
    "description": "源自 Transitions.dev 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "Transitionsdev",
      "Scale",
      "Component"
    ],
    "componentKey": "transitions-scale-pop-demo"
  },
  {
    "id": "transitions-flip-number",
    "name": "Transitions.dev Flip Number",
    "nameCn": "Transitions.dev Flip Number 交互式组件",
    "category": "component",
    "siteId": "transitions",
    "siteName": "Transitions.dev",
    "siteUrl": "https://transitions.dev",
    "originUrl": "https://transitions.dev/library/flip-number",
    "status": "collected",
    "description": "源自 Transitions.dev 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "Transitionsdev",
      "Flip",
      "Component"
    ],
    "componentKey": "transitions-flip-number-demo"
  },
  {
    "id": "transitions-wave-reveal",
    "name": "Transitions.dev Wave Reveal",
    "nameCn": "Transitions.dev Wave Reveal 交互式组件",
    "category": "component",
    "siteId": "transitions",
    "siteName": "Transitions.dev",
    "siteUrl": "https://transitions.dev",
    "originUrl": "https://transitions.dev/library/wave-reveal",
    "status": "collected",
    "description": "源自 Transitions.dev 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "Transitionsdev",
      "Wave",
      "Component"
    ],
    "componentKey": "transitions-wave-reveal-demo"
  },
  {
    "id": "transitions-elastic-toggle",
    "name": "Transitions.dev Elastic Toggle",
    "nameCn": "Transitions.dev Elastic Toggle 交互式组件",
    "category": "component",
    "siteId": "transitions",
    "siteName": "Transitions.dev",
    "siteUrl": "https://transitions.dev",
    "originUrl": "https://transitions.dev/library/elastic-toggle",
    "status": "collected",
    "description": "源自 Transitions.dev 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "Transitionsdev",
      "Elastic",
      "Component"
    ],
    "componentKey": "transitions-elastic-toggle-demo"
  },
  {
    "id": "transitions-liquid-swipe",
    "name": "Transitions.dev Liquid Swipe",
    "nameCn": "Transitions.dev Liquid Swipe 交互式组件",
    "category": "component",
    "siteId": "transitions",
    "siteName": "Transitions.dev",
    "siteUrl": "https://transitions.dev",
    "originUrl": "https://transitions.dev/library/liquid-swipe",
    "status": "collected",
    "description": "源自 Transitions.dev 的高质量 前端交互组件，已完成代码适配并支持原地交互预览。",
    "tags": [
      "Transitionsdev",
      "Liquid",
      "Component"
    ],
    "componentKey": "transitions-liquid-swipe-demo"
  },
  {
    "id": "beautifului-aurora-flow",
    "name": "BeautifulUI Aurora Flow",
    "nameCn": "BeautifulUI Aurora Flow 复合业务区块",
    "category": "block",
    "siteId": "beautifului",
    "siteName": "BeautifulUI",
    "siteUrl": "https://www.beautifului.dev",
    "originUrl": "https://www.beautifului.dev/components/aurora-flow",
    "status": "collected",
    "description": "源自 BeautifulUI 的高质量 业务复合区块，已完成代码适配并支持原地交互预览。",
    "tags": [
      "BeautifulUI",
      "Aurora",
      "Block"
    ],
    "componentKey": "beautifului-aurora-flow-demo"
  },
  {
    "id": "beautifului-rag-citations",
    "name": "BeautifulUI Rag Citations",
    "nameCn": "BeautifulUI Rag Citations 复合业务区块",
    "category": "block",
    "siteId": "beautifului",
    "siteName": "BeautifulUI",
    "siteUrl": "https://www.beautifului.dev",
    "originUrl": "https://www.beautifului.dev/components/rag-citations",
    "status": "collected",
    "description": "源自 BeautifulUI 的高质量 业务复合区块，已完成代码适配并支持原地交互预览。",
    "tags": [
      "BeautifulUI",
      "Rag",
      "Block"
    ],
    "componentKey": "beautifului-rag-citations-demo"
  },
  {
    "id": "beautifului-hitl-approval",
    "name": "BeautifulUI Hitl Approval",
    "nameCn": "BeautifulUI Hitl Approval 复合业务区块",
    "category": "block",
    "siteId": "beautifului",
    "siteName": "BeautifulUI",
    "siteUrl": "https://www.beautifului.dev",
    "originUrl": "https://www.beautifului.dev/components/hitl-approval",
    "status": "collected",
    "description": "源自 BeautifulUI 的高质量 业务复合区块，已完成代码适配并支持原地交互预览。",
    "tags": [
      "BeautifulUI",
      "Hitl",
      "Block"
    ],
    "componentKey": "beautifului-hitl-approval-demo"
  },
  {
    "id": "beautifului-agentic-prompt",
    "name": "BeautifulUI Agentic Prompt",
    "nameCn": "BeautifulUI Agentic Prompt 复合业务区块",
    "category": "block",
    "siteId": "beautifului",
    "siteName": "BeautifulUI",
    "siteUrl": "https://www.beautifului.dev",
    "originUrl": "https://www.beautifului.dev/components/agentic-prompt",
    "status": "collected",
    "description": "源自 BeautifulUI 的高质量 业务复合区块，已完成代码适配并支持原地交互预览。",
    "tags": [
      "BeautifulUI",
      "Agentic",
      "Block"
    ],
    "componentKey": "beautifului-agentic-prompt-demo"
  },
  {
    "id": "beautifului-glassmorphic-stats",
    "name": "BeautifulUI Glassmorphic Stats",
    "nameCn": "BeautifulUI Glassmorphic Stats 复合业务区块",
    "category": "block",
    "siteId": "beautifului",
    "siteName": "BeautifulUI",
    "siteUrl": "https://www.beautifului.dev",
    "originUrl": "https://www.beautifului.dev/components/glassmorphic-stats",
    "status": "collected",
    "description": "源自 BeautifulUI 的高质量 业务复合区块，已完成代码适配并支持原地交互预览。",
    "tags": [
      "BeautifulUI",
      "Glassmorphic",
      "Block"
    ],
    "componentKey": "beautifului-glassmorphic-stats-demo"
  },
  {
    "id": "beautifului-fluid-pricing",
    "name": "BeautifulUI Fluid Pricing",
    "nameCn": "BeautifulUI Fluid Pricing 复合业务区块",
    "category": "block",
    "siteId": "beautifului",
    "siteName": "BeautifulUI",
    "siteUrl": "https://www.beautifului.dev",
    "originUrl": "https://www.beautifului.dev/components/fluid-pricing",
    "status": "collected",
    "description": "源自 BeautifulUI 的高质量 业务复合区块，已完成代码适配并支持原地交互预览。",
    "tags": [
      "BeautifulUI",
      "Fluid",
      "Block"
    ],
    "componentKey": "beautifului-fluid-pricing-demo"
  },
  {
    "id": "beautifului-interactive-bento",
    "name": "BeautifulUI Interactive Bento",
    "nameCn": "BeautifulUI Interactive Bento 复合业务区块",
    "category": "block",
    "siteId": "beautifului",
    "siteName": "BeautifulUI",
    "siteUrl": "https://www.beautifului.dev",
    "originUrl": "https://www.beautifului.dev/components/interactive-bento",
    "status": "collected",
    "description": "源自 BeautifulUI 的高质量 业务复合区块，已完成代码适配并支持原地交互预览。",
    "tags": [
      "BeautifulUI",
      "Interactive",
      "Block"
    ],
    "componentKey": "beautifului-interactive-bento-demo"
  },
  {
    "id": "beautifului-testimonial-slider",
    "name": "BeautifulUI Testimonial Slider",
    "nameCn": "BeautifulUI Testimonial Slider 复合业务区块",
    "category": "block",
    "siteId": "beautifului",
    "siteName": "BeautifulUI",
    "siteUrl": "https://www.beautifului.dev",
    "originUrl": "https://www.beautifului.dev/components/testimonial-slider",
    "status": "collected",
    "description": "源自 BeautifulUI 的高质量 业务复合区块，已完成代码适配并支持原地交互预览。",
    "tags": [
      "BeautifulUI",
      "Testimonial",
      "Block"
    ],
    "componentKey": "beautifului-testimonial-slider-demo"
  },
  {
    "id": "beautifului-animated-navbar",
    "name": "BeautifulUI Animated Navbar",
    "nameCn": "BeautifulUI Animated Navbar 复合业务区块",
    "category": "block",
    "siteId": "beautifului",
    "siteName": "BeautifulUI",
    "siteUrl": "https://www.beautifului.dev",
    "originUrl": "https://www.beautifului.dev/components/animated-navbar",
    "status": "collected",
    "description": "源自 BeautifulUI 的高质量 业务复合区块，已完成代码适配并支持原地交互预览。",
    "tags": [
      "BeautifulUI",
      "Animated",
      "Block"
    ],
    "componentKey": "beautifului-animated-navbar-demo"
  },
  {
    "id": "beautifului-gradient-hero",
    "name": "BeautifulUI Gradient Hero",
    "nameCn": "BeautifulUI Gradient Hero 复合业务区块",
    "category": "block",
    "siteId": "beautifului",
    "siteName": "BeautifulUI",
    "siteUrl": "https://www.beautifului.dev",
    "originUrl": "https://www.beautifului.dev/components/gradient-hero",
    "status": "collected",
    "description": "源自 BeautifulUI 的高质量 业务复合区块，已完成代码适配并支持原地交互预览。",
    "tags": [
      "BeautifulUI",
      "Gradient",
      "Block"
    ],
    "componentKey": "beautifului-gradient-hero-demo"
  },
  {
    "id": "refero-linear-dark",
    "name": "styles.refero.design Linear Dark",
    "nameCn": "styles.refero.design Linear Dark 复合业务区块",
    "category": "block",
    "siteId": "refero",
    "siteName": "styles.refero.design",
    "siteUrl": "https://styles.refero.design",
    "originUrl": "https://styles.refero.design/style/linear-dark",
    "status": "collected",
    "description": "源自 styles.refero.design 的高质量 业务复合区块，已完成代码适配并支持原地交互预览。",
    "tags": [
      "stylesreferodesign",
      "Linear",
      "Block"
    ],
    "componentKey": "refero-linear-dark-demo"
  },
  {
    "id": "refero-stripe-clean",
    "name": "styles.refero.design Stripe Clean",
    "nameCn": "styles.refero.design Stripe Clean 复合业务区块",
    "category": "block",
    "siteId": "refero",
    "siteName": "styles.refero.design",
    "siteUrl": "https://styles.refero.design",
    "originUrl": "https://styles.refero.design/style/stripe-clean",
    "status": "collected",
    "description": "源自 styles.refero.design 的高质量 业务复合区块，已完成代码适配并支持原地交互预览。",
    "tags": [
      "stylesreferodesign",
      "Stripe",
      "Block"
    ],
    "componentKey": "refero-stripe-clean-demo"
  },
  {
    "id": "refero-raycast-command",
    "name": "styles.refero.design Raycast Command",
    "nameCn": "styles.refero.design Raycast Command 复合业务区块",
    "category": "block",
    "siteId": "refero",
    "siteName": "styles.refero.design",
    "siteUrl": "https://styles.refero.design",
    "originUrl": "https://styles.refero.design/style/raycast-command",
    "status": "collected",
    "description": "源自 styles.refero.design 的高质量 业务复合区块，已完成代码适配并支持原地交互预览。",
    "tags": [
      "stylesreferodesign",
      "Raycast",
      "Block"
    ],
    "componentKey": "refero-raycast-command-demo"
  },
  {
    "id": "refero-vercel-minimal",
    "name": "styles.refero.design Vercel Minimal",
    "nameCn": "styles.refero.design Vercel Minimal 复合业务区块",
    "category": "block",
    "siteId": "refero",
    "siteName": "styles.refero.design",
    "siteUrl": "https://styles.refero.design",
    "originUrl": "https://styles.refero.design/style/vercel-minimal",
    "status": "collected",
    "description": "源自 styles.refero.design 的高质量 业务复合区块，已完成代码适配并支持原地交互预览。",
    "tags": [
      "stylesreferodesign",
      "Vercel",
      "Block"
    ],
    "componentKey": "refero-vercel-minimal-demo"
  },
  {
    "id": "refero-apple-glass",
    "name": "styles.refero.design Apple Glass",
    "nameCn": "styles.refero.design Apple Glass 复合业务区块",
    "category": "block",
    "siteId": "refero",
    "siteName": "styles.refero.design",
    "siteUrl": "https://styles.refero.design",
    "originUrl": "https://styles.refero.design/style/apple-glass",
    "status": "collected",
    "description": "源自 styles.refero.design 的高质量 业务复合区块，已完成代码适配并支持原地交互预览。",
    "tags": [
      "stylesreferodesign",
      "Apple",
      "Block"
    ],
    "componentKey": "refero-apple-glass-demo"
  },
  {
    "id": "refero-airbnb-warm",
    "name": "styles.refero.design Airbnb Warm",
    "nameCn": "styles.refero.design Airbnb Warm 复合业务区块",
    "category": "block",
    "siteId": "refero",
    "siteName": "styles.refero.design",
    "siteUrl": "https://styles.refero.design",
    "originUrl": "https://styles.refero.design/style/airbnb-warm",
    "status": "collected",
    "description": "源自 styles.refero.design 的高质量 业务复合区块，已完成代码适配并支持原地交互预览。",
    "tags": [
      "stylesreferodesign",
      "Airbnb",
      "Block"
    ],
    "componentKey": "refero-airbnb-warm-demo"
  },
  {
    "id": "refero-github-developer",
    "name": "styles.refero.design Github Developer",
    "nameCn": "styles.refero.design Github Developer 复合业务区块",
    "category": "block",
    "siteId": "refero",
    "siteName": "styles.refero.design",
    "siteUrl": "https://styles.refero.design",
    "originUrl": "https://styles.refero.design/style/github-developer",
    "status": "collected",
    "description": "源自 styles.refero.design 的高质量 业务复合区块，已完成代码适配并支持原地交互预览。",
    "tags": [
      "stylesreferodesign",
      "Github",
      "Block"
    ],
    "componentKey": "refero-github-developer-demo"
  },
  {
    "id": "refero-notion-editorial",
    "name": "styles.refero.design Notion Editorial",
    "nameCn": "styles.refero.design Notion Editorial 复合业务区块",
    "category": "block",
    "siteId": "refero",
    "siteName": "styles.refero.design",
    "siteUrl": "https://styles.refero.design",
    "originUrl": "https://styles.refero.design/style/notion-editorial",
    "status": "collected",
    "description": "源自 styles.refero.design 的高质量 业务复合区块，已完成代码适配并支持原地交互预览。",
    "tags": [
      "stylesreferodesign",
      "Notion",
      "Block"
    ],
    "componentKey": "refero-notion-editorial-demo"
  },
  {
    "id": "refero-framer-interactive",
    "name": "styles.refero.design Framer Interactive",
    "nameCn": "styles.refero.design Framer Interactive 复合业务区块",
    "category": "block",
    "siteId": "refero",
    "siteName": "styles.refero.design",
    "siteUrl": "https://styles.refero.design",
    "originUrl": "https://styles.refero.design/style/framer-interactive",
    "status": "collected",
    "description": "源自 styles.refero.design 的高质量 业务复合区块，已完成代码适配并支持原地交互预览。",
    "tags": [
      "stylesreferodesign",
      "Framer",
      "Block"
    ],
    "componentKey": "refero-framer-interactive-demo"
  },
  {
    "id": "shadcn-io-about-accessibility-pledge",
    "name": "shadcn.io About Accessibility Pledge",
    "nameCn": "shadcn.io About Accessibility Pledge 企业级业务区块",
    "category": "block",
    "siteId": "shadcn-io",
    "siteName": "shadcn.io",
    "siteUrl": "https://www.shadcn.io/blocks",
    "originUrl": "https://www.shadcn.io/blocks/about-accessibility-pledge",
    "status": "collected",
    "description": "源自 shadcn.io 的生产级复合区块，开箱即用，支持真实交互与状态响应。",
    "tags": [
      "shadcnio",
      "About",
      "Block"
    ],
    "componentKey": "shadcn-io-about-accessibility-pledge-demo"
  },
  {
    "id": "shadcn-io-awards-accordion",
    "name": "shadcn.io Awards Accordion",
    "nameCn": "shadcn.io Awards Accordion 企业级业务区块",
    "category": "block",
    "siteId": "shadcn-io",
    "siteName": "shadcn.io",
    "siteUrl": "https://www.shadcn.io/blocks",
    "originUrl": "https://www.shadcn.io/blocks/awards-accordion",
    "status": "collected",
    "description": "源自 shadcn.io 的生产级复合区块，开箱即用，支持真实交互与状态响应。",
    "tags": [
      "shadcnio",
      "Awards",
      "Block"
    ],
    "componentKey": "shadcn-io-awards-accordion-demo"
  },
  {
    "id": "shadcn-io-blog-accordion",
    "name": "shadcn.io Blog Accordion",
    "nameCn": "shadcn.io Blog Accordion 企业级业务区块",
    "category": "block",
    "siteId": "shadcn-io",
    "siteName": "shadcn.io",
    "siteUrl": "https://www.shadcn.io/blocks",
    "originUrl": "https://www.shadcn.io/blocks/blog-accordion",
    "status": "collected",
    "description": "源自 shadcn.io 的生产级复合区块，开箱即用，支持真实交互与状态响应。",
    "tags": [
      "shadcnio",
      "Blog",
      "Block"
    ],
    "componentKey": "shadcn-io-blog-accordion-demo"
  },
  {
    "id": "shadcn-io-carousel-ab-test-results",
    "name": "shadcn.io Carousel Ab Test Results",
    "nameCn": "shadcn.io Carousel Ab Test Results 企业级业务区块",
    "category": "block",
    "siteId": "shadcn-io",
    "siteName": "shadcn.io",
    "siteUrl": "https://www.shadcn.io/blocks",
    "originUrl": "https://www.shadcn.io/blocks/carousel-ab-test-results",
    "status": "collected",
    "description": "源自 shadcn.io 的生产级复合区块，开箱即用，支持真实交互与状态响应。",
    "tags": [
      "shadcnio",
      "Carousel",
      "Block"
    ],
    "componentKey": "shadcn-io-carousel-ab-test-results-demo"
  },
  {
    "id": "shadcn-io-changelog-ab-test-results",
    "name": "shadcn.io Changelog Ab Test Results",
    "nameCn": "shadcn.io Changelog Ab Test Results 企业级业务区块",
    "category": "block",
    "siteId": "shadcn-io",
    "siteName": "shadcn.io",
    "siteUrl": "https://www.shadcn.io/blocks",
    "originUrl": "https://www.shadcn.io/blocks/changelog-ab-test-results",
    "status": "collected",
    "description": "源自 shadcn.io 的生产级复合区块，开箱即用，支持真实交互与状态响应。",
    "tags": [
      "shadcnio",
      "Changelog",
      "Block"
    ],
    "componentKey": "shadcn-io-changelog-ab-test-results-demo"
  },
  {
    "id": "shadcn-io-chat-agent-assignment",
    "name": "shadcn.io Chat Agent Assignment",
    "nameCn": "shadcn.io Chat Agent Assignment 企业级业务区块",
    "category": "block",
    "siteId": "shadcn-io",
    "siteName": "shadcn.io",
    "siteUrl": "https://www.shadcn.io/blocks",
    "originUrl": "https://www.shadcn.io/blocks/chat-agent-assignment",
    "status": "collected",
    "description": "源自 shadcn.io 的生产级复合区块，开箱即用，支持真实交互与状态响应。",
    "tags": [
      "shadcnio",
      "Chat",
      "Block"
    ],
    "componentKey": "shadcn-io-chat-agent-assignment-demo"
  },
  {
    "id": "shadcn-io-checkout-abandoned-recovery",
    "name": "shadcn.io Checkout Abandoned Recovery",
    "nameCn": "shadcn.io Checkout Abandoned Recovery 企业级业务区块",
    "category": "block",
    "siteId": "shadcn-io",
    "siteName": "shadcn.io",
    "siteUrl": "https://www.shadcn.io/blocks",
    "originUrl": "https://www.shadcn.io/blocks/checkout-abandoned-recovery",
    "status": "collected",
    "description": "源自 shadcn.io 的生产级复合区块，开箱即用，支持真实交互与状态响应。",
    "tags": [
      "shadcnio",
      "Checkout",
      "Block"
    ],
    "componentKey": "shadcn-io-checkout-abandoned-recovery-demo"
  },
  {
    "id": "shadcn-io-comments-a-b-testing",
    "name": "shadcn.io Comments A B Testing",
    "nameCn": "shadcn.io Comments A B Testing 企业级业务区块",
    "category": "block",
    "siteId": "shadcn-io",
    "siteName": "shadcn.io",
    "siteUrl": "https://www.shadcn.io/blocks",
    "originUrl": "https://www.shadcn.io/blocks/comments-a-b-testing",
    "status": "collected",
    "description": "源自 shadcn.io 的生产级复合区块，开箱即用，支持真实交互与状态响应。",
    "tags": [
      "shadcnio",
      "Comments",
      "Block"
    ],
    "componentKey": "shadcn-io-comments-a-b-testing-demo"
  },
  {
    "id": "shadcn-io-contact-adoption",
    "name": "shadcn.io Contact Adoption",
    "nameCn": "shadcn.io Contact Adoption 企业级业务区块",
    "category": "block",
    "siteId": "shadcn-io",
    "siteName": "shadcn.io",
    "siteUrl": "https://www.shadcn.io/blocks",
    "originUrl": "https://www.shadcn.io/blocks/contact-adoption",
    "status": "collected",
    "description": "源自 shadcn.io 的生产级复合区块，开箱即用，支持真实交互与状态响应。",
    "tags": [
      "shadcnio",
      "Contact",
      "Block"
    ],
    "componentKey": "shadcn-io-contact-adoption-demo"
  },
  {
    "id": "shadcn-io-error-401-unauthorized",
    "name": "shadcn.io Error 401 Unauthorized",
    "nameCn": "shadcn.io Error 401 Unauthorized 企业级业务区块",
    "category": "block",
    "siteId": "shadcn-io",
    "siteName": "shadcn.io",
    "siteUrl": "https://www.shadcn.io/blocks",
    "originUrl": "https://www.shadcn.io/blocks/error-401-unauthorized",
    "status": "collected",
    "description": "源自 shadcn.io 的生产级复合区块，开箱即用，支持真实交互与状态响应。",
    "tags": [
      "shadcnio",
      "Error",
      "Block"
    ],
    "componentKey": "shadcn-io-error-401-unauthorized-demo"
  },
  {
    "id": "shadcn-io-footer-accessibility",
    "name": "shadcn.io Footer Accessibility",
    "nameCn": "shadcn.io Footer Accessibility 企业级业务区块",
    "category": "block",
    "siteId": "shadcn-io",
    "siteName": "shadcn.io",
    "siteUrl": "https://www.shadcn.io/blocks",
    "originUrl": "https://www.shadcn.io/blocks/footer-accessibility",
    "status": "collected",
    "description": "源自 shadcn.io 的生产级复合区块，开箱即用，支持真实交互与状态响应。",
    "tags": [
      "shadcnio",
      "Footer",
      "Block"
    ],
    "componentKey": "shadcn-io-footer-accessibility-demo"
  },
  {
    "id": "shadcn-io-form-accordion-sections",
    "name": "shadcn.io Form Accordion Sections",
    "nameCn": "shadcn.io Form Accordion Sections 企业级业务区块",
    "category": "block",
    "siteId": "shadcn-io",
    "siteName": "shadcn.io",
    "siteUrl": "https://www.shadcn.io/blocks",
    "originUrl": "https://www.shadcn.io/blocks/form-accordion-sections",
    "status": "collected",
    "description": "源自 shadcn.io 的生产级复合区块，开箱即用，支持真实交互与状态响应。",
    "tags": [
      "shadcnio",
      "Form",
      "Block"
    ],
    "componentKey": "shadcn-io-form-accordion-sections-demo"
  },
  {
    "id": "shadcn-io-gallery-accordion",
    "name": "shadcn.io Gallery Accordion",
    "nameCn": "shadcn.io Gallery Accordion 企业级业务区块",
    "category": "block",
    "siteId": "shadcn-io",
    "siteName": "shadcn.io",
    "siteUrl": "https://www.shadcn.io/blocks",
    "originUrl": "https://www.shadcn.io/blocks/gallery-accordion",
    "status": "collected",
    "description": "源自 shadcn.io 的生产级复合区块，开箱即用，支持真实交互与状态响应。",
    "tags": [
      "shadcnio",
      "Gallery",
      "Block"
    ],
    "componentKey": "shadcn-io-gallery-accordion-demo"
  },
  {
    "id": "shadcn-io-integration-aws-detail",
    "name": "shadcn.io Integration Aws Detail",
    "nameCn": "shadcn.io Integration Aws Detail 企业级业务区块",
    "category": "block",
    "siteId": "shadcn-io",
    "siteName": "shadcn.io",
    "siteUrl": "https://www.shadcn.io/blocks",
    "originUrl": "https://www.shadcn.io/blocks/integration-aws-detail",
    "status": "collected",
    "description": "源自 shadcn.io 的生产级复合区块，开箱即用，支持真实交互与状态响应。",
    "tags": [
      "shadcnio",
      "Integration",
      "Block"
    ],
    "componentKey": "shadcn-io-integration-aws-detail-demo"
  },
  {
    "id": "shadcn-io-map-agricultural-fields",
    "name": "shadcn.io Map Agricultural Fields",
    "nameCn": "shadcn.io Map Agricultural Fields 企业级业务区块",
    "category": "block",
    "siteId": "shadcn-io",
    "siteName": "shadcn.io",
    "siteUrl": "https://www.shadcn.io/blocks",
    "originUrl": "https://www.shadcn.io/blocks/map-agricultural-fields",
    "status": "collected",
    "description": "源自 shadcn.io 的生产级复合区块，开箱即用，支持真实交互与状态响应。",
    "tags": [
      "shadcnio",
      "Map",
      "Block"
    ],
    "componentKey": "shadcn-io-map-agricultural-fields-demo"
  },
  {
    "id": "shadcn-io-monitoring-ab-test-performance",
    "name": "shadcn.io Monitoring Ab Test Performance",
    "nameCn": "shadcn.io Monitoring Ab Test Performance 企业级业务区块",
    "category": "block",
    "siteId": "shadcn-io",
    "siteName": "shadcn.io",
    "siteUrl": "https://www.shadcn.io/blocks",
    "originUrl": "https://www.shadcn.io/blocks/monitoring-ab-test-performance",
    "status": "collected",
    "description": "源自 shadcn.io 的生产级复合区块，开箱即用，支持真实交互与状态响应。",
    "tags": [
      "shadcnio",
      "Monitoring",
      "Block"
    ],
    "componentKey": "shadcn-io-monitoring-ab-test-performance-demo"
  },
  {
    "id": "shadcn-io-music-ai-playlist",
    "name": "shadcn.io Music Ai Playlist",
    "nameCn": "shadcn.io Music Ai Playlist 企业级业务区块",
    "category": "block",
    "siteId": "shadcn-io",
    "siteName": "shadcn.io",
    "siteUrl": "https://www.shadcn.io/blocks",
    "originUrl": "https://www.shadcn.io/blocks/music-ai-playlist",
    "status": "collected",
    "description": "源自 shadcn.io 的生产级复合区块，开箱即用，支持真实交互与状态响应。",
    "tags": [
      "shadcnio",
      "Music",
      "Block"
    ],
    "componentKey": "shadcn-io-music-ai-playlist-demo"
  },
  {
    "id": "shadcn-io-notification-achievement",
    "name": "shadcn.io Notification Achievement",
    "nameCn": "shadcn.io Notification Achievement 企业级业务区块",
    "category": "block",
    "siteId": "shadcn-io",
    "siteName": "shadcn.io",
    "siteUrl": "https://www.shadcn.io/blocks",
    "originUrl": "https://www.shadcn.io/blocks/notification-achievement",
    "status": "collected",
    "description": "源自 shadcn.io 的生产级复合区块，开箱即用，支持真实交互与状态响应。",
    "tags": [
      "shadcnio",
      "Notification",
      "Block"
    ],
    "componentKey": "shadcn-io-notification-achievement-demo"
  },
  {
    "id": "shadcn-io-onboarding-accessibility-settings",
    "name": "shadcn.io Onboarding Accessibility Settings",
    "nameCn": "shadcn.io Onboarding Accessibility Settings 企业级业务区块",
    "category": "block",
    "siteId": "shadcn-io",
    "siteName": "shadcn.io",
    "siteUrl": "https://www.shadcn.io/blocks",
    "originUrl": "https://www.shadcn.io/blocks/onboarding-accessibility-settings",
    "status": "collected",
    "description": "源自 shadcn.io 的生产级复合区块，开箱即用，支持真实交互与状态响应。",
    "tags": [
      "shadcnio",
      "Onboarding",
      "Block"
    ],
    "componentKey": "shadcn-io-onboarding-accessibility-settings-demo"
  },
  {
    "id": "shadcn-io-product-card-appointment",
    "name": "shadcn.io Product Card Appointment",
    "nameCn": "shadcn.io Product Card Appointment 企业级业务区块",
    "category": "block",
    "siteId": "shadcn-io",
    "siteName": "shadcn.io",
    "siteUrl": "https://www.shadcn.io/blocks",
    "originUrl": "https://www.shadcn.io/blocks/product-card-appointment",
    "status": "collected",
    "description": "源自 shadcn.io 的生产级复合区块，开箱即用，支持真实交互与状态响应。",
    "tags": [
      "shadcnio",
      "Product",
      "Block"
    ],
    "componentKey": "shadcn-io-product-card-appointment-demo"
  },
  {
    "id": "shadcn-io-profile-accountant-dashboard",
    "name": "shadcn.io Profile Accountant Dashboard",
    "nameCn": "shadcn.io Profile Accountant Dashboard 企业级业务区块",
    "category": "block",
    "siteId": "shadcn-io",
    "siteName": "shadcn.io",
    "siteUrl": "https://www.shadcn.io/blocks",
    "originUrl": "https://www.shadcn.io/blocks/profile-accountant-dashboard",
    "status": "collected",
    "description": "源自 shadcn.io 的生产级复合区块，开箱即用，支持真实交互与状态响应。",
    "tags": [
      "shadcnio",
      "Profile",
      "Block"
    ],
    "componentKey": "shadcn-io-profile-accountant-dashboard-demo"
  },
  {
    "id": "shadcn-io-reviews-accordion-expandable",
    "name": "shadcn.io Reviews Accordion Expandable",
    "nameCn": "shadcn.io Reviews Accordion Expandable 企业级业务区块",
    "category": "block",
    "siteId": "shadcn-io",
    "siteName": "shadcn.io",
    "siteUrl": "https://www.shadcn.io/blocks",
    "originUrl": "https://www.shadcn.io/blocks/reviews-accordion-expandable",
    "status": "collected",
    "description": "源自 shadcn.io 的生产级复合区块，开箱即用，支持真实交互与状态响应。",
    "tags": [
      "shadcnio",
      "Reviews",
      "Block"
    ],
    "componentKey": "shadcn-io-reviews-accordion-expandable-demo"
  },
  {
    "id": "shadcn-io-search-global",
    "name": "shadcn.io Search Global",
    "nameCn": "shadcn.io Search Global 企业级业务区块",
    "category": "block",
    "siteId": "shadcn-io",
    "siteName": "shadcn.io",
    "siteUrl": "https://www.shadcn.io/blocks",
    "originUrl": "https://www.shadcn.io/blocks/search-global",
    "status": "collected",
    "description": "源自 shadcn.io 的生产级复合区块，开箱即用，支持真实交互与状态响应。",
    "tags": [
      "shadcnio",
      "Search",
      "Block"
    ],
    "componentKey": "shadcn-io-search-global-demo"
  },
  {
    "id": "shadcn-io-sidebar-accounting-app",
    "name": "shadcn.io Sidebar Accounting App",
    "nameCn": "shadcn.io Sidebar Accounting App 企业级业务区块",
    "category": "block",
    "siteId": "shadcn-io",
    "siteName": "shadcn.io",
    "siteUrl": "https://www.shadcn.io/blocks",
    "originUrl": "https://www.shadcn.io/blocks/sidebar-accounting-app",
    "status": "collected",
    "description": "源自 shadcn.io 的生产级复合区块，开箱即用，支持真实交互与状态响应。",
    "tags": [
      "shadcnio",
      "Sidebar",
      "Block"
    ],
    "componentKey": "shadcn-io-sidebar-accounting-app-demo"
  },
  {
    "id": "shadcn-io-skeleton-activity-feed",
    "name": "shadcn.io Skeleton Activity Feed",
    "nameCn": "shadcn.io Skeleton Activity Feed 企业级业务区块",
    "category": "block",
    "siteId": "shadcn-io",
    "siteName": "shadcn.io",
    "siteUrl": "https://www.shadcn.io/blocks",
    "originUrl": "https://www.shadcn.io/blocks/skeleton-activity-feed",
    "status": "collected",
    "description": "源自 shadcn.io 的生产级复合区块，开箱即用，支持真实交互与状态响应。",
    "tags": [
      "shadcnio",
      "Skeleton",
      "Block"
    ],
    "componentKey": "shadcn-io-skeleton-activity-feed-demo"
  },
  {
    "id": "shadcn-io-stepper-accordion-expand",
    "name": "shadcn.io Stepper Accordion Expand",
    "nameCn": "shadcn.io Stepper Accordion Expand 企业级业务区块",
    "category": "block",
    "siteId": "shadcn-io",
    "siteName": "shadcn.io",
    "siteUrl": "https://www.shadcn.io/blocks",
    "originUrl": "https://www.shadcn.io/blocks/stepper-accordion-expand",
    "status": "collected",
    "description": "源自 shadcn.io 的生产级复合区块，开箱即用，支持真实交互与状态响应。",
    "tags": [
      "shadcnio",
      "Stepper",
      "Block"
    ],
    "componentKey": "shadcn-io-stepper-accordion-expand-demo"
  },
  {
    "id": "shadcn-io-storefront-abandoned-cart-recovery",
    "name": "shadcn.io Storefront Abandoned Cart Recovery",
    "nameCn": "shadcn.io Storefront Abandoned Cart Recovery 企业级业务区块",
    "category": "block",
    "siteId": "shadcn-io",
    "siteName": "shadcn.io",
    "siteUrl": "https://www.shadcn.io/blocks",
    "originUrl": "https://www.shadcn.io/blocks/storefront-abandoned-cart-recovery",
    "status": "collected",
    "description": "源自 shadcn.io 的生产级复合区块，开箱即用，支持真实交互与状态响应。",
    "tags": [
      "shadcnio",
      "Storefront",
      "Block"
    ],
    "componentKey": "shadcn-io-storefront-abandoned-cart-recovery-demo"
  },
  {
    "id": "shadcn-io-success-2fa-enabled",
    "name": "shadcn.io Success 2fa Enabled",
    "nameCn": "shadcn.io Success 2fa Enabled 企业级业务区块",
    "category": "block",
    "siteId": "shadcn-io",
    "siteName": "shadcn.io",
    "siteUrl": "https://www.shadcn.io/blocks",
    "originUrl": "https://www.shadcn.io/blocks/success-2fa-enabled",
    "status": "collected",
    "description": "源自 shadcn.io 的生产级复合区块，开箱即用，支持真实交互与状态响应。",
    "tags": [
      "shadcnio",
      "Success",
      "Block"
    ],
    "componentKey": "shadcn-io-success-2fa-enabled-demo"
  },
  {
    "id": "shadcn-io-tables-ab-test-results",
    "name": "shadcn.io Tables Ab Test Results",
    "nameCn": "shadcn.io Tables Ab Test Results 企业级业务区块",
    "category": "block",
    "siteId": "shadcn-io",
    "siteName": "shadcn.io",
    "siteUrl": "https://www.shadcn.io/blocks",
    "originUrl": "https://www.shadcn.io/blocks/tables-ab-test-results",
    "status": "collected",
    "description": "源自 shadcn.io 的生产级复合区块，开箱即用，支持真实交互与状态响应。",
    "tags": [
      "shadcnio",
      "Tables",
      "Block"
    ],
    "componentKey": "shadcn-io-tables-ab-test-results-demo"
  },
  {
    "id": "shadcn-io-team-accordion-profiles",
    "name": "shadcn.io Team Accordion Profiles",
    "nameCn": "shadcn.io Team Accordion Profiles 企业级业务区块",
    "category": "block",
    "siteId": "shadcn-io",
    "siteName": "shadcn.io",
    "siteUrl": "https://www.shadcn.io/blocks",
    "originUrl": "https://www.shadcn.io/blocks/team-accordion-profiles",
    "status": "collected",
    "description": "源自 shadcn.io 的生产级复合区块，开箱即用，支持真实交互与状态响应。",
    "tags": [
      "shadcnio",
      "Team",
      "Block"
    ],
    "componentKey": "shadcn-io-team-accordion-profiles-demo"
  },
  {
    "id": "shadcn-io-timeline-activity-feed",
    "name": "shadcn.io Timeline Activity Feed",
    "nameCn": "shadcn.io Timeline Activity Feed 企业级业务区块",
    "category": "block",
    "siteId": "shadcn-io",
    "siteName": "shadcn.io",
    "siteUrl": "https://www.shadcn.io/blocks",
    "originUrl": "https://www.shadcn.io/blocks/timeline-activity-feed",
    "status": "collected",
    "description": "源自 shadcn.io 的生产级复合区块，开箱即用，支持真实交互与状态响应。",
    "tags": [
      "shadcnio",
      "Timeline",
      "Block"
    ],
    "componentKey": "shadcn-io-timeline-activity-feed-demo"
  },
  {
    "id": "shadcn-io-todo-list-accessibility-check",
    "name": "shadcn.io Todo List Accessibility Check",
    "nameCn": "shadcn.io Todo List Accessibility Check 企业级业务区块",
    "category": "block",
    "siteId": "shadcn-io",
    "siteName": "shadcn.io",
    "siteUrl": "https://www.shadcn.io/blocks",
    "originUrl": "https://www.shadcn.io/blocks/todo-list-accessibility-check",
    "status": "collected",
    "description": "源自 shadcn.io 的生产级复合区块，开箱即用，支持真实交互与状态响应。",
    "tags": [
      "shadcnio",
      "Todo",
      "Block"
    ],
    "componentKey": "shadcn-io-todo-list-accessibility-check-demo"
  },
  {
    "id": "shadcn-io-nft-auction-marketplace",
    "name": "shadcn.io Nft Auction Marketplace",
    "nameCn": "shadcn.io Nft Auction Marketplace 企业级业务区块",
    "category": "block",
    "siteId": "shadcn-io",
    "siteName": "shadcn.io",
    "siteUrl": "https://www.shadcn.io/blocks",
    "originUrl": "https://www.shadcn.io/blocks/nft-auction-marketplace",
    "status": "collected",
    "description": "源自 shadcn.io 的生产级复合区块，开箱即用，支持真实交互与状态响应。",
    "tags": [
      "shadcnio",
      "Nft",
      "Block"
    ],
    "componentKey": "shadcn-io-nft-auction-marketplace-demo"
  },
  {
    "id": "shadcn-io-spherule",
    "name": "shadcn.io Spherule",
    "nameCn": "shadcn.io Spherule 企业级业务区块",
    "category": "template",
    "siteId": "shadcn-io",
    "siteName": "shadcn.io",
    "siteUrl": "https://www.shadcn.io/blocks",
    "originUrl": "https://www.shadcn.io/template/spherule",
    "status": "collected",
    "description": "源自 shadcn.io 的生产级复合区块，开箱即用，支持真实交互与状态响应。",
    "tags": [
      "shadcnio",
      "Spherule",
      "Template"
    ],
    "componentKey": "shadcn-io-spherule-demo"
  },
  {
    "id": "shadcn-io-max",
    "name": "shadcn.io Max",
    "nameCn": "shadcn.io Max 企业级业务区块",
    "category": "template",
    "siteId": "shadcn-io",
    "siteName": "shadcn.io",
    "siteUrl": "https://www.shadcn.io/blocks",
    "originUrl": "https://www.shadcn.io/template/max",
    "status": "collected",
    "description": "源自 shadcn.io 的生产级复合区块，开箱即用，支持真实交互与状态响应。",
    "tags": [
      "shadcnio",
      "Max",
      "Template"
    ],
    "componentKey": "shadcn-io-max-demo"
  },
  {
    "id": "shadcn-io-zel",
    "name": "shadcn.io Zel",
    "nameCn": "shadcn.io Zel 企业级业务区块",
    "category": "template",
    "siteId": "shadcn-io",
    "siteName": "shadcn.io",
    "siteUrl": "https://www.shadcn.io/blocks",
    "originUrl": "https://www.shadcn.io/template/zel",
    "status": "collected",
    "description": "源自 shadcn.io 的生产级复合区块，开箱即用，支持真实交互与状态响应。",
    "tags": [
      "shadcnio",
      "Zel",
      "Template"
    ],
    "componentKey": "shadcn-io-zel-demo"
  },
  {
    "id": "shadcn-io-arete",
    "name": "shadcn.io Arete",
    "nameCn": "shadcn.io Arete 企业级业务区块",
    "category": "template",
    "siteId": "shadcn-io",
    "siteName": "shadcn.io",
    "siteUrl": "https://www.shadcn.io/blocks",
    "originUrl": "https://www.shadcn.io/template/arete",
    "status": "collected",
    "description": "源自 shadcn.io 的生产级复合区块，开箱即用，支持真实交互与状态响应。",
    "tags": [
      "shadcnio",
      "Arete",
      "Template"
    ],
    "componentKey": "shadcn-io-arete-demo"
  },
  {
    "id": "shadcn-io-lightbox",
    "name": "shadcn.io Lightbox",
    "nameCn": "shadcn.io Lightbox 企业级业务区块",
    "category": "template",
    "siteId": "shadcn-io",
    "siteName": "shadcn.io",
    "siteUrl": "https://www.shadcn.io/blocks",
    "originUrl": "https://www.shadcn.io/template/lightbox",
    "status": "collected",
    "description": "源自 shadcn.io 的生产级复合区块，开箱即用，支持真实交互与状态响应。",
    "tags": [
      "shadcnio",
      "Lightbox",
      "Template"
    ],
    "componentKey": "shadcn-io-lightbox-demo"
  },
  {
    "id": "shadcn-io-chatly",
    "name": "shadcn.io Chatly",
    "nameCn": "shadcn.io Chatly 企业级业务区块",
    "category": "template",
    "siteId": "shadcn-io",
    "siteName": "shadcn.io",
    "siteUrl": "https://www.shadcn.io/blocks",
    "originUrl": "https://www.shadcn.io/template/chatly",
    "status": "collected",
    "description": "源自 shadcn.io 的生产级复合区块，开箱即用，支持真实交互与状态响应。",
    "tags": [
      "shadcnio",
      "Chatly",
      "Template"
    ],
    "componentKey": "shadcn-io-chatly-demo"
  },
  {
    "id": "shadcn-io-altshift",
    "name": "shadcn.io Altshift",
    "nameCn": "shadcn.io Altshift 企业级业务区块",
    "category": "template",
    "siteId": "shadcn-io",
    "siteName": "shadcn.io",
    "siteUrl": "https://www.shadcn.io/blocks",
    "originUrl": "https://www.shadcn.io/template/altshift",
    "status": "collected",
    "description": "源自 shadcn.io 的生产级复合区块，开箱即用，支持真实交互与状态响应。",
    "tags": [
      "shadcnio",
      "Altshift",
      "Template"
    ],
    "componentKey": "shadcn-io-altshift-demo"
  },
  {
    "id": "shadcn-io-prodexa",
    "name": "shadcn.io Prodexa",
    "nameCn": "shadcn.io Prodexa 企业级业务区块",
    "category": "template",
    "siteId": "shadcn-io",
    "siteName": "shadcn.io",
    "siteUrl": "https://www.shadcn.io/blocks",
    "originUrl": "https://www.shadcn.io/template/prodexa",
    "status": "collected",
    "description": "源自 shadcn.io 的生产级复合区块，开箱即用，支持真实交互与状态响应。",
    "tags": [
      "shadcnio",
      "Prodexa",
      "Template"
    ],
    "componentKey": "shadcn-io-prodexa-demo"
  },
  {
    "id": "shadcn-io-studio-ix",
    "name": "shadcn.io Studio Ix",
    "nameCn": "shadcn.io Studio Ix 企业级业务区块",
    "category": "template",
    "siteId": "shadcn-io",
    "siteName": "shadcn.io",
    "siteUrl": "https://www.shadcn.io/blocks",
    "originUrl": "https://www.shadcn.io/template/studio-ix",
    "status": "collected",
    "description": "源自 shadcn.io 的生产级复合区块，开箱即用，支持真实交互与状态响应。",
    "tags": [
      "shadcnio",
      "Studio",
      "Template"
    ],
    "componentKey": "shadcn-io-studio-ix-demo"
  },
  {
    "id": "shadcn-io-meeting-iq",
    "name": "shadcn.io Meeting Iq",
    "nameCn": "shadcn.io Meeting Iq 企业级业务区块",
    "category": "template",
    "siteId": "shadcn-io",
    "siteName": "shadcn.io",
    "siteUrl": "https://www.shadcn.io/blocks",
    "originUrl": "https://www.shadcn.io/template/meeting-iq",
    "status": "collected",
    "description": "源自 shadcn.io 的生产级复合区块，开箱即用，支持真实交互与状态响应。",
    "tags": [
      "shadcnio",
      "Meeting",
      "Template"
    ],
    "componentKey": "shadcn-io-meeting-iq-demo"
  },
  {
    "id": "shadcn-io-galileo",
    "name": "shadcn.io Galileo",
    "nameCn": "shadcn.io Galileo 企业级业务区块",
    "category": "template",
    "siteId": "shadcn-io",
    "siteName": "shadcn.io",
    "siteUrl": "https://www.shadcn.io/blocks",
    "originUrl": "https://www.shadcn.io/template/galileo",
    "status": "collected",
    "description": "源自 shadcn.io 的生产级复合区块，开箱即用，支持真实交互与状态响应。",
    "tags": [
      "shadcnio",
      "Galileo",
      "Template"
    ],
    "componentKey": "shadcn-io-galileo-demo"
  },
  {
    "id": "shadcn-io-culio",
    "name": "shadcn.io Culio",
    "nameCn": "shadcn.io Culio 企业级业务区块",
    "category": "template",
    "siteId": "shadcn-io",
    "siteName": "shadcn.io",
    "siteUrl": "https://www.shadcn.io/blocks",
    "originUrl": "https://www.shadcn.io/template/culio",
    "status": "collected",
    "description": "源自 shadcn.io 的生产级复合区块，开箱即用，支持真实交互与状态响应。",
    "tags": [
      "shadcnio",
      "Culio",
      "Template"
    ],
    "componentKey": "shadcn-io-culio-demo"
  },
  {
    "id": "shadcn-io-categories",
    "name": "shadcn.io Categories",
    "nameCn": "shadcn.io Categories 企业级业务区块",
    "category": "template",
    "siteId": "shadcn-io",
    "siteName": "shadcn.io",
    "siteUrl": "https://www.shadcn.io/blocks",
    "originUrl": "https://www.shadcn.io/template/categories",
    "status": "collected",
    "description": "源自 shadcn.io 的生产级复合区块，开箱即用，支持真实交互与状态响应。",
    "tags": [
      "shadcnio",
      "Categories",
      "Template"
    ],
    "componentKey": "shadcn-io-categories-demo"
  },
  {
    "id": "shadcn-io-category-tailwind",
    "name": "shadcn.io Tailwind",
    "nameCn": "shadcn.io Tailwind 企业级业务区块",
    "category": "template",
    "siteId": "shadcn-io",
    "siteName": "shadcn.io",
    "siteUrl": "https://www.shadcn.io/blocks",
    "originUrl": "https://www.shadcn.io/template/category/tailwind",
    "status": "collected",
    "description": "源自 shadcn.io 的生产级复合区块，开箱即用，支持真实交互与状态响应。",
    "tags": [
      "shadcnio",
      "Tailwind",
      "Template"
    ],
    "componentKey": "shadcn-io-category-tailwind-demo"
  },
  {
    "id": "shadcn-io-category-react",
    "name": "shadcn.io React",
    "nameCn": "shadcn.io React 企业级业务区块",
    "category": "template",
    "siteId": "shadcn-io",
    "siteName": "shadcn.io",
    "siteUrl": "https://www.shadcn.io/blocks",
    "originUrl": "https://www.shadcn.io/template/category/react",
    "status": "collected",
    "description": "源自 shadcn.io 的生产级复合区块，开箱即用，支持真实交互与状态响应。",
    "tags": [
      "shadcnio",
      "React",
      "Template"
    ],
    "componentKey": "shadcn-io-category-react-demo"
  },
  {
    "id": "shadcn-io-category-nextjs",
    "name": "shadcn.io Nextjs",
    "nameCn": "shadcn.io Nextjs 企业级业务区块",
    "category": "template",
    "siteId": "shadcn-io",
    "siteName": "shadcn.io",
    "siteUrl": "https://www.shadcn.io/blocks",
    "originUrl": "https://www.shadcn.io/template/category/nextjs",
    "status": "collected",
    "description": "源自 shadcn.io 的生产级复合区块，开箱即用，支持真实交互与状态响应。",
    "tags": [
      "shadcnio",
      "Nextjs",
      "Template"
    ],
    "componentKey": "shadcn-io-category-nextjs-demo"
  },
  {
    "id": "shadcn-io-category-fullstack",
    "name": "shadcn.io Fullstack",
    "nameCn": "shadcn.io Fullstack 企业级业务区块",
    "category": "template",
    "siteId": "shadcn-io",
    "siteName": "shadcn.io",
    "siteUrl": "https://www.shadcn.io/blocks",
    "originUrl": "https://www.shadcn.io/template/category/fullstack",
    "status": "collected",
    "description": "源自 shadcn.io 的生产级复合区块，开箱即用，支持真实交互与状态响应。",
    "tags": [
      "shadcnio",
      "Fullstack",
      "Template"
    ],
    "componentKey": "shadcn-io-category-fullstack-demo"
  },
  {
    "id": "shadcn-io-category-radix-ui",
    "name": "shadcn.io Radix Ui",
    "nameCn": "shadcn.io Radix Ui 企业级业务区块",
    "category": "template",
    "siteId": "shadcn-io",
    "siteName": "shadcn.io",
    "siteUrl": "https://www.shadcn.io/blocks",
    "originUrl": "https://www.shadcn.io/template/category/radix-ui",
    "status": "collected",
    "description": "源自 shadcn.io 的生产级复合区块，开箱即用，支持真实交互与状态响应。",
    "tags": [
      "shadcnio",
      "Radix",
      "Template"
    ],
    "componentKey": "shadcn-io-category-radix-ui-demo"
  },
  {
    "id": "shadcn-io-category-vite",
    "name": "shadcn.io Vite",
    "nameCn": "shadcn.io Vite 企业级业务区块",
    "category": "template",
    "siteId": "shadcn-io",
    "siteName": "shadcn.io",
    "siteUrl": "https://www.shadcn.io/blocks",
    "originUrl": "https://www.shadcn.io/template/category/vite",
    "status": "collected",
    "description": "源自 shadcn.io 的生产级复合区块，开箱即用，支持真实交互与状态响应。",
    "tags": [
      "shadcnio",
      "Vite",
      "Template"
    ],
    "componentKey": "shadcn-io-category-vite-demo"
  },
  {
    "id": "shadcn-io-category-drizzle-orm",
    "name": "shadcn.io Drizzle Orm",
    "nameCn": "shadcn.io Drizzle Orm 企业级业务区块",
    "category": "template",
    "siteId": "shadcn-io",
    "siteName": "shadcn.io",
    "siteUrl": "https://www.shadcn.io/blocks",
    "originUrl": "https://www.shadcn.io/template/category/drizzle-orm",
    "status": "collected",
    "description": "源自 shadcn.io 的生产级复合区块，开箱即用，支持真实交互与状态响应。",
    "tags": [
      "shadcnio",
      "Drizzle",
      "Template"
    ],
    "componentKey": "shadcn-io-category-drizzle-orm-demo"
  },
  {
    "id": "shadcn-io-category-ui-kits-and-component-libraries",
    "name": "shadcn.io Ui Kits And Component Libraries",
    "nameCn": "shadcn.io Ui Kits And Component Libraries 企业级业务区块",
    "category": "template",
    "siteId": "shadcn-io",
    "siteName": "shadcn.io",
    "siteUrl": "https://www.shadcn.io/blocks",
    "originUrl": "https://www.shadcn.io/template/category/ui-kits-and-component-libraries",
    "status": "collected",
    "description": "源自 shadcn.io 的生产级复合区块，开箱即用，支持真实交互与状态响应。",
    "tags": [
      "shadcnio",
      "Ui",
      "Template"
    ],
    "componentKey": "shadcn-io-category-ui-kits-and-component-libraries-demo"
  },
  {
    "id": "shadcn-io-authors",
    "name": "shadcn.io Authors",
    "nameCn": "shadcn.io Authors 企业级业务区块",
    "category": "template",
    "siteId": "shadcn-io",
    "siteName": "shadcn.io",
    "siteUrl": "https://www.shadcn.io/blocks",
    "originUrl": "https://www.shadcn.io/template/authors",
    "status": "collected",
    "description": "源自 shadcn.io 的生产级复合区块，开箱即用，支持真实交互与状态响应。",
    "tags": [
      "shadcnio",
      "Authors",
      "Template"
    ],
    "componentKey": "shadcn-io-authors-demo"
  },
  {
    "id": "shadcn-io-author-shadcnio",
    "name": "shadcn.io Shadcnio",
    "nameCn": "shadcn.io Shadcnio 企业级业务区块",
    "category": "template",
    "siteId": "shadcn-io",
    "siteName": "shadcn.io",
    "siteUrl": "https://www.shadcn.io/blocks",
    "originUrl": "https://www.shadcn.io/template/author/shadcnio",
    "status": "collected",
    "description": "源自 shadcn.io 的生产级复合区块，开箱即用，支持真实交互与状态响应。",
    "tags": [
      "shadcnio",
      "Shadcnio",
      "Template"
    ],
    "componentKey": "shadcn-io-author-shadcnio-demo"
  },
  {
    "id": "shadcn-io-author-mickasmt",
    "name": "shadcn.io Mickasmt",
    "nameCn": "shadcn.io Mickasmt 企业级业务区块",
    "category": "template",
    "siteId": "shadcn-io",
    "siteName": "shadcn.io",
    "siteUrl": "https://www.shadcn.io/blocks",
    "originUrl": "https://www.shadcn.io/template/author/mickasmt",
    "status": "collected",
    "description": "源自 shadcn.io 的生产级复合区块，开箱即用，支持真实交互与状态响应。",
    "tags": [
      "shadcnio",
      "Mickasmt",
      "Template"
    ],
    "componentKey": "shadcn-io-author-mickasmt-demo"
  },
  {
    "id": "shadcn-io-author-sadmann7",
    "name": "shadcn.io Sadmann7",
    "nameCn": "shadcn.io Sadmann7 企业级业务区块",
    "category": "template",
    "siteId": "shadcn-io",
    "siteName": "shadcn.io",
    "siteUrl": "https://www.shadcn.io/blocks",
    "originUrl": "https://www.shadcn.io/template/author/sadmann7",
    "status": "collected",
    "description": "源自 shadcn.io 的生产级复合区块，开箱即用，支持真实交互与状态响应。",
    "tags": [
      "shadcnio",
      "Sadmann7",
      "Template"
    ],
    "componentKey": "shadcn-io-author-sadmann7-demo"
  },
  {
    "id": "shadcn-io-author-redpangilinan",
    "name": "shadcn.io Redpangilinan",
    "nameCn": "shadcn.io Redpangilinan 企业级业务区块",
    "category": "template",
    "siteId": "shadcn-io",
    "siteName": "shadcn.io",
    "siteUrl": "https://www.shadcn.io/blocks",
    "originUrl": "https://www.shadcn.io/template/author/redpangilinan",
    "status": "collected",
    "description": "源自 shadcn.io 的生产级复合区块，开箱即用，支持真实交互与状态响应。",
    "tags": [
      "shadcnio",
      "Redpangilinan",
      "Template"
    ],
    "componentKey": "shadcn-io-author-redpangilinan-demo"
  },
  {
    "id": "shadcn-io-author-ibelick",
    "name": "shadcn.io Ibelick",
    "nameCn": "shadcn.io Ibelick 企业级业务区块",
    "category": "template",
    "siteId": "shadcn-io",
    "siteName": "shadcn.io",
    "siteUrl": "https://www.shadcn.io/blocks",
    "originUrl": "https://www.shadcn.io/template/author/ibelick",
    "status": "collected",
    "description": "源自 shadcn.io 的生产级复合区块，开箱即用，支持真实交互与状态响应。",
    "tags": [
      "shadcnio",
      "Ibelick",
      "Template"
    ],
    "componentKey": "shadcn-io-author-ibelick-demo"
  },
  {
    "id": "shadcn-io-author-niazmorshed2007",
    "name": "shadcn.io Niazmorshed2007",
    "nameCn": "shadcn.io Niazmorshed2007 企业级业务区块",
    "category": "template",
    "siteId": "shadcn-io",
    "siteName": "shadcn.io",
    "siteUrl": "https://www.shadcn.io/blocks",
    "originUrl": "https://www.shadcn.io/template/author/niazmorshed2007",
    "status": "collected",
    "description": "源自 shadcn.io 的生产级复合区块，开箱即用，支持真实交互与状态响应。",
    "tags": [
      "shadcnio",
      "Niazmorshed2007",
      "Template"
    ],
    "componentKey": "shadcn-io-author-niazmorshed2007-demo"
  },
  {
    "id": "shadcn-io-author-sujjeee",
    "name": "shadcn.io Sujjeee",
    "nameCn": "shadcn.io Sujjeee 企业级业务区块",
    "category": "template",
    "siteId": "shadcn-io",
    "siteName": "shadcn.io",
    "siteUrl": "https://www.shadcn.io/blocks",
    "originUrl": "https://www.shadcn.io/template/author/sujjeee",
    "status": "collected",
    "description": "源自 shadcn.io 的生产级复合区块，开箱即用，支持真实交互与状态响应。",
    "tags": [
      "shadcnio",
      "Sujjeee",
      "Template"
    ],
    "componentKey": "shadcn-io-author-sujjeee-demo"
  },
  {
    "id": "shadcn-io-author-shreyas-29",
    "name": "shadcn.io Shreyas 29",
    "nameCn": "shadcn.io Shreyas 29 企业级业务区块",
    "category": "template",
    "siteId": "shadcn-io",
    "siteName": "shadcn.io",
    "siteUrl": "https://www.shadcn.io/blocks",
    "originUrl": "https://www.shadcn.io/template/author/shreyas-29",
    "status": "collected",
    "description": "源自 shadcn.io 的生产级复合区块，开箱即用，支持真实交互与状态响应。",
    "tags": [
      "shadcnio",
      "Shreyas",
      "Template"
    ],
    "componentKey": "shadcn-io-author-shreyas-29-demo"
  },
  {
    "id": "shadcn-io-author-ln-dev7",
    "name": "shadcn.io Ln Dev7",
    "nameCn": "shadcn.io Ln Dev7 企业级业务区块",
    "category": "template",
    "siteId": "shadcn-io",
    "siteName": "shadcn.io",
    "siteUrl": "https://www.shadcn.io/blocks",
    "originUrl": "https://www.shadcn.io/template/author/ln-dev7",
    "status": "collected",
    "description": "源自 shadcn.io 的生产级复合区块，开箱即用，支持真实交互与状态响应。",
    "tags": [
      "shadcnio",
      "Ln",
      "Template"
    ],
    "componentKey": "shadcn-io-author-ln-dev7-demo"
  },
  {
    "id": "shadcn-io-author-stack-auth",
    "name": "shadcn.io Stack Auth",
    "nameCn": "shadcn.io Stack Auth 企业级业务区块",
    "category": "template",
    "siteId": "shadcn-io",
    "siteName": "shadcn.io",
    "siteUrl": "https://www.shadcn.io/blocks",
    "originUrl": "https://www.shadcn.io/template/author/stack-auth",
    "status": "collected",
    "description": "源自 shadcn.io 的生产级复合区块，开箱即用，支持真实交互与状态响应。",
    "tags": [
      "shadcnio",
      "Stack",
      "Template"
    ],
    "componentKey": "shadcn-io-author-stack-auth-demo"
  },
  {
    "id": "shadcn-io-author-codehagen",
    "name": "shadcn.io Codehagen",
    "nameCn": "shadcn.io Codehagen 企业级业务区块",
    "category": "template",
    "siteId": "shadcn-io",
    "siteName": "shadcn.io",
    "siteUrl": "https://www.shadcn.io/blocks",
    "originUrl": "https://www.shadcn.io/template/author/codehagen",
    "status": "collected",
    "description": "源自 shadcn.io 的生产级复合区块，开箱即用，支持真实交互与状态响应。",
    "tags": [
      "shadcnio",
      "Codehagen",
      "Template"
    ],
    "componentKey": "shadcn-io-author-codehagen-demo"
  },
  {
    "id": "shadcn-io-author-nolly-studio",
    "name": "shadcn.io Nolly Studio",
    "nameCn": "shadcn.io Nolly Studio 企业级业务区块",
    "category": "template",
    "siteId": "shadcn-io",
    "siteName": "shadcn.io",
    "siteUrl": "https://www.shadcn.io/blocks",
    "originUrl": "https://www.shadcn.io/template/author/nolly-studio",
    "status": "collected",
    "description": "源自 shadcn.io 的生产级复合区块，开箱即用，支持真实交互与状态响应。",
    "tags": [
      "shadcnio",
      "Nolly",
      "Template"
    ],
    "componentKey": "shadcn-io-author-nolly-studio-demo"
  },
  {
    "id": "shadcnstudio-marketing-ui-hero-section",
    "name": "shadcnstudio Hero Section",
    "nameCn": "shadcnstudio Hero Section 商业设计区块",
    "category": "block",
    "siteId": "shadcnstudio",
    "siteName": "shadcnstudio.com",
    "siteUrl": "https://shadcnstudio.com/blocks",
    "originUrl": "https://shadcnstudio.com/blocks/marketing-ui/hero-section",
    "status": "collected",
    "description": "源自 shadcnstudio.com 的精美商业营销与应用区块。",
    "tags": [
      "shadcnstudio",
      "Hero",
      "Block"
    ],
    "componentKey": "shadcnstudio-marketing-ui-hero-section-demo"
  },
  {
    "id": "shadcnstudio-marketing-ui-features-section",
    "name": "shadcnstudio Features Section",
    "nameCn": "shadcnstudio Features Section 商业设计区块",
    "category": "block",
    "siteId": "shadcnstudio",
    "siteName": "shadcnstudio.com",
    "siteUrl": "https://shadcnstudio.com/blocks",
    "originUrl": "https://shadcnstudio.com/blocks/marketing-ui/features-section",
    "status": "collected",
    "description": "源自 shadcnstudio.com 的精美商业营销与应用区块。",
    "tags": [
      "shadcnstudio",
      "Features",
      "Block"
    ],
    "componentKey": "shadcnstudio-marketing-ui-features-section-demo"
  },
  {
    "id": "shadcnstudio-marketing-ui-pricing-component",
    "name": "shadcnstudio Pricing Component",
    "nameCn": "shadcnstudio Pricing Component 商业设计区块",
    "category": "block",
    "siteId": "shadcnstudio",
    "siteName": "shadcnstudio.com",
    "siteUrl": "https://shadcnstudio.com/blocks",
    "originUrl": "https://shadcnstudio.com/blocks/marketing-ui/pricing-component",
    "status": "collected",
    "description": "源自 shadcnstudio.com 的精美商业营销与应用区块。",
    "tags": [
      "shadcnstudio",
      "Pricing",
      "Block"
    ],
    "componentKey": "shadcnstudio-marketing-ui-pricing-component-demo"
  },
  {
    "id": "shadcnstudio-marketing-ui-testimonials-component",
    "name": "shadcnstudio Testimonials Component",
    "nameCn": "shadcnstudio Testimonials Component 商业设计区块",
    "category": "block",
    "siteId": "shadcnstudio",
    "siteName": "shadcnstudio.com",
    "siteUrl": "https://shadcnstudio.com/blocks",
    "originUrl": "https://shadcnstudio.com/blocks/marketing-ui/testimonials-component",
    "status": "collected",
    "description": "源自 shadcnstudio.com 的精美商业营销与应用区块。",
    "tags": [
      "shadcnstudio",
      "Testimonials",
      "Block"
    ],
    "componentKey": "shadcnstudio-marketing-ui-testimonials-component-demo"
  },
  {
    "id": "shadcnstudio-marketing-ui-social-proof",
    "name": "shadcnstudio Social Proof",
    "nameCn": "shadcnstudio Social Proof 商业设计区块",
    "category": "block",
    "siteId": "shadcnstudio",
    "siteName": "shadcnstudio.com",
    "siteUrl": "https://shadcnstudio.com/blocks",
    "originUrl": "https://shadcnstudio.com/blocks/marketing-ui/social-proof",
    "status": "collected",
    "description": "源自 shadcnstudio.com 的精美商业营销与应用区块。",
    "tags": [
      "shadcnstudio",
      "Social",
      "Block"
    ],
    "componentKey": "shadcnstudio-marketing-ui-social-proof-demo"
  },
  {
    "id": "shadcnstudio-marketing-ui-portfolio",
    "name": "shadcnstudio Portfolio",
    "nameCn": "shadcnstudio Portfolio 商业设计区块",
    "category": "block",
    "siteId": "shadcnstudio",
    "siteName": "shadcnstudio.com",
    "siteUrl": "https://shadcnstudio.com/blocks",
    "originUrl": "https://shadcnstudio.com/blocks/marketing-ui/portfolio",
    "status": "collected",
    "description": "源自 shadcnstudio.com 的精美商业营销与应用区块。",
    "tags": [
      "shadcnstudio",
      "Portfolio",
      "Block"
    ],
    "componentKey": "shadcnstudio-marketing-ui-portfolio-demo"
  },
  {
    "id": "shadcnstudio-marketing-ui-team-section",
    "name": "shadcnstudio Team Section",
    "nameCn": "shadcnstudio Team Section 商业设计区块",
    "category": "block",
    "siteId": "shadcnstudio",
    "siteName": "shadcnstudio.com",
    "siteUrl": "https://shadcnstudio.com/blocks",
    "originUrl": "https://shadcnstudio.com/blocks/marketing-ui/team-section",
    "status": "collected",
    "description": "源自 shadcnstudio.com 的精美商业营销与应用区块。",
    "tags": [
      "shadcnstudio",
      "Team",
      "Block"
    ],
    "componentKey": "shadcnstudio-marketing-ui-team-section-demo"
  },
  {
    "id": "shadcnstudio-marketing-ui-cta-section",
    "name": "shadcnstudio Cta Section",
    "nameCn": "shadcnstudio Cta Section 商业设计区块",
    "category": "block",
    "siteId": "shadcnstudio",
    "siteName": "shadcnstudio.com",
    "siteUrl": "https://shadcnstudio.com/blocks",
    "originUrl": "https://shadcnstudio.com/blocks/marketing-ui/cta-section",
    "status": "collected",
    "description": "源自 shadcnstudio.com 的精美商业营销与应用区块。",
    "tags": [
      "shadcnstudio",
      "Cta",
      "Block"
    ],
    "componentKey": "shadcnstudio-marketing-ui-cta-section-demo"
  },
  {
    "id": "shadcnstudio-marketing-ui-logo-cloud",
    "name": "shadcnstudio Logo Cloud",
    "nameCn": "shadcnstudio Logo Cloud 商业设计区块",
    "category": "block",
    "siteId": "shadcnstudio",
    "siteName": "shadcnstudio.com",
    "siteUrl": "https://shadcnstudio.com/blocks",
    "originUrl": "https://shadcnstudio.com/blocks/marketing-ui/logo-cloud",
    "status": "collected",
    "description": "源自 shadcnstudio.com 的精美商业营销与应用区块。",
    "tags": [
      "shadcnstudio",
      "Logo",
      "Block"
    ],
    "componentKey": "shadcnstudio-marketing-ui-logo-cloud-demo"
  },
  {
    "id": "shadcnstudio-marketing-ui-faq-component",
    "name": "shadcnstudio Faq Component",
    "nameCn": "shadcnstudio Faq Component 商业设计区块",
    "category": "block",
    "siteId": "shadcnstudio",
    "siteName": "shadcnstudio.com",
    "siteUrl": "https://shadcnstudio.com/blocks",
    "originUrl": "https://shadcnstudio.com/blocks/marketing-ui/faq-component",
    "status": "collected",
    "description": "源自 shadcnstudio.com 的精美商业营销与应用区块。",
    "tags": [
      "shadcnstudio",
      "Faq",
      "Block"
    ],
    "componentKey": "shadcnstudio-marketing-ui-faq-component-demo"
  },
  {
    "id": "shadcnstudio-marketing-ui-gallery-component",
    "name": "shadcnstudio Gallery Component",
    "nameCn": "shadcnstudio Gallery Component 商业设计区块",
    "category": "block",
    "siteId": "shadcnstudio",
    "siteName": "shadcnstudio.com",
    "siteUrl": "https://shadcnstudio.com/blocks",
    "originUrl": "https://shadcnstudio.com/blocks/marketing-ui/gallery-component",
    "status": "collected",
    "description": "源自 shadcnstudio.com 的精美商业营销与应用区块。",
    "tags": [
      "shadcnstudio",
      "Gallery",
      "Block"
    ],
    "componentKey": "shadcnstudio-marketing-ui-gallery-component-demo"
  },
  {
    "id": "shadcnstudio-marketing-ui-blog-component",
    "name": "shadcnstudio Blog Component",
    "nameCn": "shadcnstudio Blog Component 商业设计区块",
    "category": "block",
    "siteId": "shadcnstudio",
    "siteName": "shadcnstudio.com",
    "siteUrl": "https://shadcnstudio.com/blocks",
    "originUrl": "https://shadcnstudio.com/blocks/marketing-ui/blog-component",
    "status": "collected",
    "description": "源自 shadcnstudio.com 的精美商业营销与应用区块。",
    "tags": [
      "shadcnstudio",
      "Blog",
      "Block"
    ],
    "componentKey": "shadcnstudio-marketing-ui-blog-component-demo"
  },
  {
    "id": "shadcnstudio-marketing-ui-about-us-page",
    "name": "shadcnstudio About Us Page",
    "nameCn": "shadcnstudio About Us Page 商业设计区块",
    "category": "block",
    "siteId": "shadcnstudio",
    "siteName": "shadcnstudio.com",
    "siteUrl": "https://shadcnstudio.com/blocks",
    "originUrl": "https://shadcnstudio.com/blocks/marketing-ui/about-us-page",
    "status": "collected",
    "description": "源自 shadcnstudio.com 的精美商业营销与应用区块。",
    "tags": [
      "shadcnstudio",
      "About",
      "Block"
    ],
    "componentKey": "shadcnstudio-marketing-ui-about-us-page-demo"
  },
  {
    "id": "shadcnstudio-marketing-ui-contact-us-page",
    "name": "shadcnstudio Contact Us Page",
    "nameCn": "shadcnstudio Contact Us Page 商业设计区块",
    "category": "block",
    "siteId": "shadcnstudio",
    "siteName": "shadcnstudio.com",
    "siteUrl": "https://shadcnstudio.com/blocks",
    "originUrl": "https://shadcnstudio.com/blocks/marketing-ui/contact-us-page",
    "status": "collected",
    "description": "源自 shadcnstudio.com 的精美商业营销与应用区块。",
    "tags": [
      "shadcnstudio",
      "Contact",
      "Block"
    ],
    "componentKey": "shadcnstudio-marketing-ui-contact-us-page-demo"
  },
  {
    "id": "shadcnstudio-marketing-ui-download",
    "name": "shadcnstudio Download",
    "nameCn": "shadcnstudio Download 商业设计区块",
    "category": "block",
    "siteId": "shadcnstudio",
    "siteName": "shadcnstudio.com",
    "siteUrl": "https://shadcnstudio.com/blocks",
    "originUrl": "https://shadcnstudio.com/blocks/marketing-ui/download",
    "status": "collected",
    "description": "源自 shadcnstudio.com 的精美商业营销与应用区块。",
    "tags": [
      "shadcnstudio",
      "Download",
      "Block"
    ],
    "componentKey": "shadcnstudio-marketing-ui-download-demo"
  },
  {
    "id": "shadcnstudio-marketing-ui-timeline-component",
    "name": "shadcnstudio Timeline Component",
    "nameCn": "shadcnstudio Timeline Component 商业设计区块",
    "category": "block",
    "siteId": "shadcnstudio",
    "siteName": "shadcnstudio.com",
    "siteUrl": "https://shadcnstudio.com/blocks",
    "originUrl": "https://shadcnstudio.com/blocks/marketing-ui/timeline-component",
    "status": "collected",
    "description": "源自 shadcnstudio.com 的精美商业营销与应用区块。",
    "tags": [
      "shadcnstudio",
      "Timeline",
      "Block"
    ],
    "componentKey": "shadcnstudio-marketing-ui-timeline-component-demo"
  },
  {
    "id": "shadcnstudio-marketing-ui-navbar-component",
    "name": "shadcnstudio Navbar Component",
    "nameCn": "shadcnstudio Navbar Component 商业设计区块",
    "category": "block",
    "siteId": "shadcnstudio",
    "siteName": "shadcnstudio.com",
    "siteUrl": "https://shadcnstudio.com/blocks",
    "originUrl": "https://shadcnstudio.com/blocks/marketing-ui/navbar-component",
    "status": "collected",
    "description": "源自 shadcnstudio.com 的精美商业营销与应用区块。",
    "tags": [
      "shadcnstudio",
      "Navbar",
      "Block"
    ],
    "componentKey": "shadcnstudio-marketing-ui-navbar-component-demo"
  },
  {
    "id": "shadcnstudio-marketing-ui-footer-component",
    "name": "shadcnstudio Footer Component",
    "nameCn": "shadcnstudio Footer Component 商业设计区块",
    "category": "block",
    "siteId": "shadcnstudio",
    "siteName": "shadcnstudio.com",
    "siteUrl": "https://shadcnstudio.com/blocks",
    "originUrl": "https://shadcnstudio.com/blocks/marketing-ui/footer-component",
    "status": "collected",
    "description": "源自 shadcnstudio.com 的精美商业营销与应用区块。",
    "tags": [
      "shadcnstudio",
      "Footer",
      "Block"
    ],
    "componentKey": "shadcnstudio-marketing-ui-footer-component-demo"
  },
  {
    "id": "shadcnstudio-marketing-ui-login-page",
    "name": "shadcnstudio Login Page",
    "nameCn": "shadcnstudio Login Page 商业设计区块",
    "category": "block",
    "siteId": "shadcnstudio",
    "siteName": "shadcnstudio.com",
    "siteUrl": "https://shadcnstudio.com/blocks",
    "originUrl": "https://shadcnstudio.com/blocks/marketing-ui/login-page",
    "status": "collected",
    "description": "源自 shadcnstudio.com 的精美商业营销与应用区块。",
    "tags": [
      "shadcnstudio",
      "Login",
      "Block"
    ],
    "componentKey": "shadcnstudio-marketing-ui-login-page-demo"
  },
  {
    "id": "shadcnstudio-marketing-ui-register",
    "name": "shadcnstudio Register",
    "nameCn": "shadcnstudio Register 商业设计区块",
    "category": "block",
    "siteId": "shadcnstudio",
    "siteName": "shadcnstudio.com",
    "siteUrl": "https://shadcnstudio.com/blocks",
    "originUrl": "https://shadcnstudio.com/blocks/marketing-ui/register",
    "status": "collected",
    "description": "源自 shadcnstudio.com 的精美商业营销与应用区块。",
    "tags": [
      "shadcnstudio",
      "Register",
      "Block"
    ],
    "componentKey": "shadcnstudio-marketing-ui-register-demo"
  },
  {
    "id": "shadcnstudio-marketing-ui-forgot-password",
    "name": "shadcnstudio Forgot Password",
    "nameCn": "shadcnstudio Forgot Password 商业设计区块",
    "category": "block",
    "siteId": "shadcnstudio",
    "siteName": "shadcnstudio.com",
    "siteUrl": "https://shadcnstudio.com/blocks",
    "originUrl": "https://shadcnstudio.com/blocks/marketing-ui/forgot-password",
    "status": "collected",
    "description": "源自 shadcnstudio.com 的精美商业营销与应用区块。",
    "tags": [
      "shadcnstudio",
      "Forgot",
      "Block"
    ],
    "componentKey": "shadcnstudio-marketing-ui-forgot-password-demo"
  },
  {
    "id": "shadcnstudio-marketing-ui-reset-password",
    "name": "shadcnstudio Reset Password",
    "nameCn": "shadcnstudio Reset Password 商业设计区块",
    "category": "block",
    "siteId": "shadcnstudio",
    "siteName": "shadcnstudio.com",
    "siteUrl": "https://shadcnstudio.com/blocks",
    "originUrl": "https://shadcnstudio.com/blocks/marketing-ui/reset-password",
    "status": "collected",
    "description": "源自 shadcnstudio.com 的精美商业营销与应用区块。",
    "tags": [
      "shadcnstudio",
      "Reset",
      "Block"
    ],
    "componentKey": "shadcnstudio-marketing-ui-reset-password-demo"
  },
  {
    "id": "shadcnstudio-marketing-ui-verify-email",
    "name": "shadcnstudio Verify Email",
    "nameCn": "shadcnstudio Verify Email 商业设计区块",
    "category": "block",
    "siteId": "shadcnstudio",
    "siteName": "shadcnstudio.com",
    "siteUrl": "https://shadcnstudio.com/blocks",
    "originUrl": "https://shadcnstudio.com/blocks/marketing-ui/verify-email",
    "status": "collected",
    "description": "源自 shadcnstudio.com 的精美商业营销与应用区块。",
    "tags": [
      "shadcnstudio",
      "Verify",
      "Block"
    ],
    "componentKey": "shadcnstudio-marketing-ui-verify-email-demo"
  },
  {
    "id": "shadcnstudio-marketing-ui-two-factor-authentication",
    "name": "shadcnstudio Two Factor Authentication",
    "nameCn": "shadcnstudio Two Factor Authentication 商业设计区块",
    "category": "block",
    "siteId": "shadcnstudio",
    "siteName": "shadcnstudio.com",
    "siteUrl": "https://shadcnstudio.com/blocks",
    "originUrl": "https://shadcnstudio.com/blocks/marketing-ui/two-factor-authentication",
    "status": "collected",
    "description": "源自 shadcnstudio.com 的精美商业营销与应用区块。",
    "tags": [
      "shadcnstudio",
      "Two",
      "Block"
    ],
    "componentKey": "shadcnstudio-marketing-ui-two-factor-authentication-demo"
  },
  {
    "id": "shadcnstudio-marketing-ui-app-integration",
    "name": "shadcnstudio App Integration",
    "nameCn": "shadcnstudio App Integration 商业设计区块",
    "category": "block",
    "siteId": "shadcnstudio",
    "siteName": "shadcnstudio.com",
    "siteUrl": "https://shadcnstudio.com/blocks",
    "originUrl": "https://shadcnstudio.com/blocks/marketing-ui/app-integration",
    "status": "collected",
    "description": "源自 shadcnstudio.com 的精美商业营销与应用区块。",
    "tags": [
      "shadcnstudio",
      "App",
      "Block"
    ],
    "componentKey": "shadcnstudio-marketing-ui-app-integration-demo"
  },
  {
    "id": "shadcnstudio-marketing-ui-cookies-consent",
    "name": "shadcnstudio Cookies Consent",
    "nameCn": "shadcnstudio Cookies Consent 商业设计区块",
    "category": "block",
    "siteId": "shadcnstudio",
    "siteName": "shadcnstudio.com",
    "siteUrl": "https://shadcnstudio.com/blocks",
    "originUrl": "https://shadcnstudio.com/blocks/marketing-ui/cookies-consent",
    "status": "collected",
    "description": "源自 shadcnstudio.com 的精美商业营销与应用区块。",
    "tags": [
      "shadcnstudio",
      "Cookies",
      "Block"
    ],
    "componentKey": "shadcnstudio-marketing-ui-cookies-consent-demo"
  },
  {
    "id": "shadcnstudio-marketing-ui-ai-chat-bubble-component",
    "name": "shadcnstudio Ai Chat Bubble Component",
    "nameCn": "shadcnstudio Ai Chat Bubble Component 商业设计区块",
    "category": "block",
    "siteId": "shadcnstudio",
    "siteName": "shadcnstudio.com",
    "siteUrl": "https://shadcnstudio.com/blocks",
    "originUrl": "https://shadcnstudio.com/blocks/marketing-ui/ai-chat-bubble-component",
    "status": "collected",
    "description": "源自 shadcnstudio.com 的精美商业营销与应用区块。",
    "tags": [
      "shadcnstudio",
      "Ai",
      "Block"
    ],
    "componentKey": "shadcnstudio-marketing-ui-ai-chat-bubble-component-demo"
  },
  {
    "id": "shadcnstudio-marketing-ui-compare",
    "name": "shadcnstudio Compare",
    "nameCn": "shadcnstudio Compare 商业设计区块",
    "category": "block",
    "siteId": "shadcnstudio",
    "siteName": "shadcnstudio.com",
    "siteUrl": "https://shadcnstudio.com/blocks",
    "originUrl": "https://shadcnstudio.com/blocks/marketing-ui/compare",
    "status": "collected",
    "description": "源自 shadcnstudio.com 的精美商业营销与应用区块。",
    "tags": [
      "shadcnstudio",
      "Compare",
      "Block"
    ],
    "componentKey": "shadcnstudio-marketing-ui-compare-demo"
  },
  {
    "id": "shadcnstudio-marketing-ui-error-page",
    "name": "shadcnstudio Error Page",
    "nameCn": "shadcnstudio Error Page 商业设计区块",
    "category": "block",
    "siteId": "shadcnstudio",
    "siteName": "shadcnstudio.com",
    "siteUrl": "https://shadcnstudio.com/blocks",
    "originUrl": "https://shadcnstudio.com/blocks/marketing-ui/error-page",
    "status": "collected",
    "description": "源自 shadcnstudio.com 的精美商业营销与应用区块。",
    "tags": [
      "shadcnstudio",
      "Error",
      "Block"
    ],
    "componentKey": "shadcnstudio-marketing-ui-error-page-demo"
  },
  {
    "id": "shadcnstudio-marketing-ui-user-schedule",
    "name": "shadcnstudio User Schedule",
    "nameCn": "shadcnstudio User Schedule 商业设计区块",
    "category": "block",
    "siteId": "shadcnstudio",
    "siteName": "shadcnstudio.com",
    "siteUrl": "https://shadcnstudio.com/blocks",
    "originUrl": "https://shadcnstudio.com/blocks/marketing-ui/user-schedule",
    "status": "collected",
    "description": "源自 shadcnstudio.com 的精美商业营销与应用区块。",
    "tags": [
      "shadcnstudio",
      "User",
      "Block"
    ],
    "componentKey": "shadcnstudio-marketing-ui-user-schedule-demo"
  },
  {
    "id": "shadcnstudio-marketing-ui-video-call-component",
    "name": "shadcnstudio Video Call Component",
    "nameCn": "shadcnstudio Video Call Component 商业设计区块",
    "category": "block",
    "siteId": "shadcnstudio",
    "siteName": "shadcnstudio.com",
    "siteUrl": "https://shadcnstudio.com/blocks",
    "originUrl": "https://shadcnstudio.com/blocks/marketing-ui/video-call-component",
    "status": "collected",
    "description": "源自 shadcnstudio.com 的精美商业营销与应用区块。",
    "tags": [
      "shadcnstudio",
      "Video",
      "Block"
    ],
    "componentKey": "shadcnstudio-marketing-ui-video-call-component-demo"
  },
  {
    "id": "shadcnstudio-marketing-ui-waitlist-component",
    "name": "shadcnstudio Waitlist Component",
    "nameCn": "shadcnstudio Waitlist Component 商业设计区块",
    "category": "block",
    "siteId": "shadcnstudio",
    "siteName": "shadcnstudio.com",
    "siteUrl": "https://shadcnstudio.com/blocks",
    "originUrl": "https://shadcnstudio.com/blocks/marketing-ui/waitlist-component",
    "status": "collected",
    "description": "源自 shadcnstudio.com 的精美商业营销与应用区块。",
    "tags": [
      "shadcnstudio",
      "Waitlist",
      "Block"
    ],
    "componentKey": "shadcnstudio-marketing-ui-waitlist-component-demo"
  },
  {
    "id": "shadcnstudio-dashboard-and-application-dashboard-shell",
    "name": "shadcnstudio Dashboard Shell",
    "nameCn": "shadcnstudio Dashboard Shell 商业设计区块",
    "category": "block",
    "siteId": "shadcnstudio",
    "siteName": "shadcnstudio.com",
    "siteUrl": "https://shadcnstudio.com/blocks",
    "originUrl": "https://shadcnstudio.com/blocks/dashboard-and-application/dashboard-shell",
    "status": "collected",
    "description": "源自 shadcnstudio.com 的精美商业营销与应用区块。",
    "tags": [
      "shadcnstudio",
      "Dashboard",
      "Block"
    ],
    "componentKey": "shadcnstudio-dashboard-and-application-dashboard-shell-demo"
  },
  {
    "id": "shadcnstudio-dashboard-and-application-application-shell",
    "name": "shadcnstudio Application Shell",
    "nameCn": "shadcnstudio Application Shell 商业设计区块",
    "category": "block",
    "siteId": "shadcnstudio",
    "siteName": "shadcnstudio.com",
    "siteUrl": "https://shadcnstudio.com/blocks",
    "originUrl": "https://shadcnstudio.com/blocks/dashboard-and-application/application-shell",
    "status": "collected",
    "description": "源自 shadcnstudio.com 的精美商业营销与应用区块。",
    "tags": [
      "shadcnstudio",
      "Application",
      "Block"
    ],
    "componentKey": "shadcnstudio-dashboard-and-application-application-shell-demo"
  },
  {
    "id": "shadcnstudio-dashboard-and-application-application-block",
    "name": "shadcnstudio Application Block",
    "nameCn": "shadcnstudio Application Block 商业设计区块",
    "category": "block",
    "siteId": "shadcnstudio",
    "siteName": "shadcnstudio.com",
    "siteUrl": "https://shadcnstudio.com/blocks",
    "originUrl": "https://shadcnstudio.com/blocks/dashboard-and-application/application-block",
    "status": "collected",
    "description": "源自 shadcnstudio.com 的精美商业营销与应用区块。",
    "tags": [
      "shadcnstudio",
      "Application",
      "Block"
    ],
    "componentKey": "shadcnstudio-dashboard-and-application-application-block-demo"
  },
  {
    "id": "shadcnstudio-dashboard-and-application-event-calendar",
    "name": "shadcnstudio Event Calendar",
    "nameCn": "shadcnstudio Event Calendar 商业设计区块",
    "category": "block",
    "siteId": "shadcnstudio",
    "siteName": "shadcnstudio.com",
    "siteUrl": "https://shadcnstudio.com/blocks",
    "originUrl": "https://shadcnstudio.com/blocks/dashboard-and-application/event-calendar",
    "status": "collected",
    "description": "源自 shadcnstudio.com 的精美商业营销与应用区块。",
    "tags": [
      "shadcnstudio",
      "Event",
      "Block"
    ],
    "componentKey": "shadcnstudio-dashboard-and-application-event-calendar-demo"
  },
  {
    "id": "shadcnstudio-dashboard-and-application-kanban-app",
    "name": "shadcnstudio Kanban App",
    "nameCn": "shadcnstudio Kanban App 商业设计区块",
    "category": "block",
    "siteId": "shadcnstudio",
    "siteName": "shadcnstudio.com",
    "siteUrl": "https://shadcnstudio.com/blocks",
    "originUrl": "https://shadcnstudio.com/blocks/dashboard-and-application/kanban-app",
    "status": "collected",
    "description": "源自 shadcnstudio.com 的精美商业营销与应用区块。",
    "tags": [
      "shadcnstudio",
      "Kanban",
      "Block"
    ],
    "componentKey": "shadcnstudio-dashboard-and-application-kanban-app-demo"
  },
  {
    "id": "shadcnstudio-dashboard-and-application-charts-component",
    "name": "shadcnstudio Charts Component",
    "nameCn": "shadcnstudio Charts Component 商业设计区块",
    "category": "block",
    "siteId": "shadcnstudio",
    "siteName": "shadcnstudio.com",
    "siteUrl": "https://shadcnstudio.com/blocks",
    "originUrl": "https://shadcnstudio.com/blocks/dashboard-and-application/charts-component",
    "status": "collected",
    "description": "源自 shadcnstudio.com 的精美商业营销与应用区块。",
    "tags": [
      "shadcnstudio",
      "Charts",
      "Block"
    ],
    "componentKey": "shadcnstudio-dashboard-and-application-charts-component-demo"
  },
  {
    "id": "shadcnstudio-dashboard-and-application-gantt-chart",
    "name": "shadcnstudio Gantt Chart",
    "nameCn": "shadcnstudio Gantt Chart 商业设计区块",
    "category": "block",
    "siteId": "shadcnstudio",
    "siteName": "shadcnstudio.com",
    "siteUrl": "https://shadcnstudio.com/blocks",
    "originUrl": "https://shadcnstudio.com/blocks/dashboard-and-application/gantt-chart",
    "status": "collected",
    "description": "源自 shadcnstudio.com 的精美商业营销与应用区块。",
    "tags": [
      "shadcnstudio",
      "Gantt",
      "Block"
    ],
    "componentKey": "shadcnstudio-dashboard-and-application-gantt-chart-demo"
  },
  {
    "id": "shadcnstudio-dashboard-and-application-widgets-component",
    "name": "shadcnstudio Widgets Component",
    "nameCn": "shadcnstudio Widgets Component 商业设计区块",
    "category": "block",
    "siteId": "shadcnstudio",
    "siteName": "shadcnstudio.com",
    "siteUrl": "https://shadcnstudio.com/blocks",
    "originUrl": "https://shadcnstudio.com/blocks/dashboard-and-application/widgets-component",
    "status": "collected",
    "description": "源自 shadcnstudio.com 的精美商业营销与应用区块。",
    "tags": [
      "shadcnstudio",
      "Widgets",
      "Block"
    ],
    "componentKey": "shadcnstudio-dashboard-and-application-widgets-component-demo"
  },
  {
    "id": "shadcnstudio-dashboard-and-application-statistics-component",
    "name": "shadcnstudio Statistics Component",
    "nameCn": "shadcnstudio Statistics Component 商业设计区块",
    "category": "block",
    "siteId": "shadcnstudio",
    "siteName": "shadcnstudio.com",
    "siteUrl": "https://shadcnstudio.com/blocks",
    "originUrl": "https://shadcnstudio.com/blocks/dashboard-and-application/statistics-component",
    "status": "collected",
    "description": "源自 shadcnstudio.com 的精美商业营销与应用区块。",
    "tags": [
      "shadcnstudio",
      "Statistics",
      "Block"
    ],
    "componentKey": "shadcnstudio-dashboard-and-application-statistics-component-demo"
  },
  {
    "id": "shadcnstudio-dashboard-and-application-dashboard-dialog",
    "name": "shadcnstudio Dashboard Dialog",
    "nameCn": "shadcnstudio Dashboard Dialog 商业设计区块",
    "category": "block",
    "siteId": "shadcnstudio",
    "siteName": "shadcnstudio.com",
    "siteUrl": "https://shadcnstudio.com/blocks",
    "originUrl": "https://shadcnstudio.com/blocks/dashboard-and-application/dashboard-dialog",
    "status": "collected",
    "description": "源自 shadcnstudio.com 的精美商业营销与应用区块。",
    "tags": [
      "shadcnstudio",
      "Dashboard",
      "Block"
    ],
    "componentKey": "shadcnstudio-dashboard-and-application-dashboard-dialog-demo"
  },
  {
    "id": "shadcnstudio-dashboard-and-application-dashboard-dropdown",
    "name": "shadcnstudio Dashboard Dropdown",
    "nameCn": "shadcnstudio Dashboard Dropdown 商业设计区块",
    "category": "block",
    "siteId": "shadcnstudio",
    "siteName": "shadcnstudio.com",
    "siteUrl": "https://shadcnstudio.com/blocks",
    "originUrl": "https://shadcnstudio.com/blocks/dashboard-and-application/dashboard-dropdown",
    "status": "collected",
    "description": "源自 shadcnstudio.com 的精美商业营销与应用区块。",
    "tags": [
      "shadcnstudio",
      "Dashboard",
      "Block"
    ],
    "componentKey": "shadcnstudio-dashboard-and-application-dashboard-dropdown-demo"
  },
  {
    "id": "shadcnstudio-dashboard-and-application-multi-step-form",
    "name": "shadcnstudio Multi Step Form",
    "nameCn": "shadcnstudio Multi Step Form 商业设计区块",
    "category": "block",
    "siteId": "shadcnstudio",
    "siteName": "shadcnstudio.com",
    "siteUrl": "https://shadcnstudio.com/blocks",
    "originUrl": "https://shadcnstudio.com/blocks/dashboard-and-application/multi-step-form",
    "status": "collected",
    "description": "源自 shadcnstudio.com 的精美商业营销与应用区块。",
    "tags": [
      "shadcnstudio",
      "Multi",
      "Block"
    ],
    "componentKey": "shadcnstudio-dashboard-and-application-multi-step-form-demo"
  },
  {
    "id": "shadcnstudio-dashboard-and-application-dashboard-sidebar",
    "name": "shadcnstudio Dashboard Sidebar",
    "nameCn": "shadcnstudio Dashboard Sidebar 商业设计区块",
    "category": "block",
    "siteId": "shadcnstudio",
    "siteName": "shadcnstudio.com",
    "siteUrl": "https://shadcnstudio.com/blocks",
    "originUrl": "https://shadcnstudio.com/blocks/dashboard-and-application/dashboard-sidebar",
    "status": "collected",
    "description": "源自 shadcnstudio.com 的精美商业营销与应用区块。",
    "tags": [
      "shadcnstudio",
      "Dashboard",
      "Block"
    ],
    "componentKey": "shadcnstudio-dashboard-and-application-dashboard-sidebar-demo"
  },
  {
    "id": "shadcnstudio-dashboard-and-application-dashboard-header",
    "name": "shadcnstudio Dashboard Header",
    "nameCn": "shadcnstudio Dashboard Header 商业设计区块",
    "category": "block",
    "siteId": "shadcnstudio",
    "siteName": "shadcnstudio.com",
    "siteUrl": "https://shadcnstudio.com/blocks",
    "originUrl": "https://shadcnstudio.com/blocks/dashboard-and-application/dashboard-header",
    "status": "collected",
    "description": "源自 shadcnstudio.com 的精美商业营销与应用区块。",
    "tags": [
      "shadcnstudio",
      "Dashboard",
      "Block"
    ],
    "componentKey": "shadcnstudio-dashboard-and-application-dashboard-header-demo"
  },
  {
    "id": "shadcnstudio-dashboard-and-application-dashboard-footer",
    "name": "shadcnstudio Dashboard Footer",
    "nameCn": "shadcnstudio Dashboard Footer 商业设计区块",
    "category": "block",
    "siteId": "shadcnstudio",
    "siteName": "shadcnstudio.com",
    "siteUrl": "https://shadcnstudio.com/blocks",
    "originUrl": "https://shadcnstudio.com/blocks/dashboard-and-application/dashboard-footer",
    "status": "collected",
    "description": "源自 shadcnstudio.com 的精美商业营销与应用区块。",
    "tags": [
      "shadcnstudio",
      "Dashboard",
      "Block"
    ],
    "componentKey": "shadcnstudio-dashboard-and-application-dashboard-footer-demo"
  },
  {
    "id": "shadcnstudio-dashboard-and-application-card-nav",
    "name": "shadcnstudio Card Nav",
    "nameCn": "shadcnstudio Card Nav 商业设计区块",
    "category": "block",
    "siteId": "shadcnstudio",
    "siteName": "shadcnstudio.com",
    "siteUrl": "https://shadcnstudio.com/blocks",
    "originUrl": "https://shadcnstudio.com/blocks/dashboard-and-application/card-nav",
    "status": "collected",
    "description": "源自 shadcnstudio.com 的精美商业营销与应用区块。",
    "tags": [
      "shadcnstudio",
      "Card",
      "Block"
    ],
    "componentKey": "shadcnstudio-dashboard-and-application-card-nav-demo"
  },
  {
    "id": "shadcnstudio-dashboard-and-application-form-layout",
    "name": "shadcnstudio Form Layout",
    "nameCn": "shadcnstudio Form Layout 商业设计区块",
    "category": "block",
    "siteId": "shadcnstudio",
    "siteName": "shadcnstudio.com",
    "siteUrl": "https://shadcnstudio.com/blocks",
    "originUrl": "https://shadcnstudio.com/blocks/dashboard-and-application/form-layout",
    "status": "collected",
    "description": "源自 shadcnstudio.com 的精美商业营销与应用区块。",
    "tags": [
      "shadcnstudio",
      "Form",
      "Block"
    ],
    "componentKey": "shadcnstudio-dashboard-and-application-form-layout-demo"
  },
  {
    "id": "shadcnstudio-dashboard-and-application-account-settings",
    "name": "shadcnstudio Account Settings",
    "nameCn": "shadcnstudio Account Settings 商业设计区块",
    "category": "block",
    "siteId": "shadcnstudio",
    "siteName": "shadcnstudio.com",
    "siteUrl": "https://shadcnstudio.com/blocks",
    "originUrl": "https://shadcnstudio.com/blocks/dashboard-and-application/account-settings",
    "status": "collected",
    "description": "源自 shadcnstudio.com 的精美商业营销与应用区块。",
    "tags": [
      "shadcnstudio",
      "Account",
      "Block"
    ],
    "componentKey": "shadcnstudio-dashboard-and-application-account-settings-demo"
  },
  {
    "id": "boardui-agent-creator",
    "name": "BoardUI Agent Creator",
    "nameCn": "BoardUI Agent Creator 工业级系统组件",
    "category": "block",
    "siteId": "boardui",
    "siteName": "BoardUI",
    "siteUrl": "https://www.boardui.com",
    "originUrl": "https://www.boardui.com/zh-hans/components/agent-creator",
    "status": "collected",
    "description": "源自 BoardUI 的工业监控、Agent 协同与数据可视化专业组件。",
    "tags": [
      "BoardUI",
      "Agent",
      "Component"
    ],
    "componentKey": "boardui-agent-creator-demo"
  },
  {
    "id": "boardui-auth-card",
    "name": "BoardUI Auth Card",
    "nameCn": "BoardUI Auth Card 工业级系统组件",
    "category": "block",
    "siteId": "boardui",
    "siteName": "BoardUI",
    "siteUrl": "https://www.boardui.com",
    "originUrl": "https://www.boardui.com/zh-hans/components/auth-card",
    "status": "collected",
    "description": "源自 BoardUI 的工业监控、Agent 协同与数据可视化专业组件。",
    "tags": [
      "BoardUI",
      "Auth",
      "Component"
    ],
    "componentKey": "boardui-auth-card-demo"
  },
  {
    "id": "boardui-carousel",
    "name": "BoardUI Carousel",
    "nameCn": "BoardUI Carousel 工业级系统组件",
    "category": "block",
    "siteId": "boardui",
    "siteName": "BoardUI",
    "siteUrl": "https://www.boardui.com",
    "originUrl": "https://www.boardui.com/zh-hans/components/carousel",
    "status": "collected",
    "description": "源自 BoardUI 的工业监控、Agent 协同与数据可视化专业组件。",
    "tags": [
      "BoardUI",
      "Carousel",
      "Component"
    ],
    "componentKey": "boardui-carousel-demo"
  },
  {
    "id": "boardui-input-otp",
    "name": "BoardUI Input Otp",
    "nameCn": "BoardUI Input Otp 工业级系统组件",
    "category": "block",
    "siteId": "boardui",
    "siteName": "BoardUI",
    "siteUrl": "https://www.boardui.com",
    "originUrl": "https://www.boardui.com/zh-hans/components/input-otp",
    "status": "collected",
    "description": "源自 BoardUI 的工业监控、Agent 协同与数据可视化专业组件。",
    "tags": [
      "BoardUI",
      "Input",
      "Component"
    ],
    "componentKey": "boardui-input-otp-demo"
  },
  {
    "id": "boardui-social-button",
    "name": "BoardUI Social Button",
    "nameCn": "BoardUI Social Button 工业级系统组件",
    "category": "block",
    "siteId": "boardui",
    "siteName": "BoardUI",
    "siteUrl": "https://www.boardui.com",
    "originUrl": "https://www.boardui.com/zh-hans/components/social-button",
    "status": "collected",
    "description": "源自 BoardUI 的工业监控、Agent 协同与数据可视化专业组件。",
    "tags": [
      "BoardUI",
      "Social",
      "Component"
    ],
    "componentKey": "boardui-social-button-demo"
  },
  {
    "id": "boardui-stat-cards",
    "name": "BoardUI Stat Cards",
    "nameCn": "BoardUI Stat Cards 工业级系统组件",
    "category": "block",
    "siteId": "boardui",
    "siteName": "BoardUI",
    "siteUrl": "https://www.boardui.com",
    "originUrl": "https://www.boardui.com/zh-hans/components/stat-cards",
    "status": "collected",
    "description": "源自 BoardUI 的工业监控、Agent 协同与数据可视化专业组件。",
    "tags": [
      "BoardUI",
      "Stat",
      "Component"
    ],
    "componentKey": "boardui-stat-cards-demo"
  },
  {
    "id": "boardui-textarea",
    "name": "BoardUI Textarea",
    "nameCn": "BoardUI Textarea 工业级系统组件",
    "category": "block",
    "siteId": "boardui",
    "siteName": "BoardUI",
    "siteUrl": "https://www.boardui.com",
    "originUrl": "https://www.boardui.com/zh-hans/components/textarea",
    "status": "collected",
    "description": "源自 BoardUI 的工业监控、Agent 协同与数据可视化专业组件。",
    "tags": [
      "BoardUI",
      "Textarea",
      "Component"
    ],
    "componentKey": "boardui-textarea-demo"
  },
  {
    "id": "boardui-multi-agent-chat",
    "name": "BoardUI Multi Agent Chat",
    "nameCn": "BoardUI Multi Agent Chat 工业级系统组件",
    "category": "block",
    "siteId": "boardui",
    "siteName": "BoardUI",
    "siteUrl": "https://www.boardui.com",
    "originUrl": "https://www.boardui.com/zh-hans/components/multi-agent-chat",
    "status": "collected",
    "description": "源自 BoardUI 的工业监控、Agent 协同与数据可视化专业组件。",
    "tags": [
      "BoardUI",
      "Multi",
      "Component"
    ],
    "componentKey": "boardui-multi-agent-chat-demo"
  },
  {
    "id": "boardui-agent-limits-card",
    "name": "BoardUI Agent Limits Card",
    "nameCn": "BoardUI Agent Limits Card 工业级系统组件",
    "category": "block",
    "siteId": "boardui",
    "siteName": "BoardUI",
    "siteUrl": "https://www.boardui.com",
    "originUrl": "https://www.boardui.com/zh-hans/components/agent-limits-card",
    "status": "collected",
    "description": "源自 BoardUI 的工业监控、Agent 协同与数据可视化专业组件。",
    "tags": [
      "BoardUI",
      "Agent",
      "Component"
    ],
    "componentKey": "boardui-agent-limits-card-demo"
  },
  {
    "id": "boardui-questionnaire",
    "name": "BoardUI Questionnaire",
    "nameCn": "BoardUI Questionnaire 工业级系统组件",
    "category": "block",
    "siteId": "boardui",
    "siteName": "BoardUI",
    "siteUrl": "https://www.boardui.com",
    "originUrl": "https://www.boardui.com/zh-hans/components/questionnaire",
    "status": "collected",
    "description": "源自 BoardUI 的工业监控、Agent 协同与数据可视化专业组件。",
    "tags": [
      "BoardUI",
      "Questionnaire",
      "Component"
    ],
    "componentKey": "boardui-questionnaire-demo"
  },
  {
    "id": "boardui-activity-rings-card",
    "name": "BoardUI Activity Rings Card",
    "nameCn": "BoardUI Activity Rings Card 工业级系统组件",
    "category": "block",
    "siteId": "boardui",
    "siteName": "BoardUI",
    "siteUrl": "https://www.boardui.com",
    "originUrl": "https://www.boardui.com/zh-hans/components/activity-rings-card",
    "status": "collected",
    "description": "源自 BoardUI 的工业监控、Agent 协同与数据可视化专业组件。",
    "tags": [
      "BoardUI",
      "Activity",
      "Component"
    ],
    "componentKey": "boardui-activity-rings-card-demo"
  },
  {
    "id": "boardui-agent-progress",
    "name": "BoardUI Agent Progress",
    "nameCn": "BoardUI Agent Progress 工业级系统组件",
    "category": "block",
    "siteId": "boardui",
    "siteName": "BoardUI",
    "siteUrl": "https://www.boardui.com",
    "originUrl": "https://www.boardui.com/zh-hans/components/agent-progress",
    "status": "collected",
    "description": "源自 BoardUI 的工业监控、Agent 协同与数据可视化专业组件。",
    "tags": [
      "BoardUI",
      "Agent",
      "Component"
    ],
    "componentKey": "boardui-agent-progress-demo"
  },
  {
    "id": "boardui-chat-starter",
    "name": "BoardUI Chat Starter",
    "nameCn": "BoardUI Chat Starter 工业级系统组件",
    "category": "block",
    "siteId": "boardui",
    "siteName": "BoardUI",
    "siteUrl": "https://www.boardui.com",
    "originUrl": "https://www.boardui.com/zh-hans/components/chat-starter",
    "status": "collected",
    "description": "源自 BoardUI 的工业监控、Agent 协同与数据可视化专业组件。",
    "tags": [
      "BoardUI",
      "Chat",
      "Component"
    ],
    "componentKey": "boardui-chat-starter-demo"
  },
  {
    "id": "boardui-ai-chat",
    "name": "BoardUI Ai Chat",
    "nameCn": "BoardUI Ai Chat 工业级系统组件",
    "category": "block",
    "siteId": "boardui",
    "siteName": "BoardUI",
    "siteUrl": "https://www.boardui.com",
    "originUrl": "https://www.boardui.com/zh-hans/components/ai-chat",
    "status": "collected",
    "description": "源自 BoardUI 的工业监控、Agent 协同与数据可视化专业组件。",
    "tags": [
      "BoardUI",
      "Ai",
      "Component"
    ],
    "componentKey": "boardui-ai-chat-demo"
  },
  {
    "id": "boardui-ai-image-generation",
    "name": "BoardUI Ai Image Generation",
    "nameCn": "BoardUI Ai Image Generation 工业级系统组件",
    "category": "block",
    "siteId": "boardui",
    "siteName": "BoardUI",
    "siteUrl": "https://www.boardui.com",
    "originUrl": "https://www.boardui.com/zh-hans/components/ai-image-generation",
    "status": "collected",
    "description": "源自 BoardUI 的工业监控、Agent 协同与数据可视化专业组件。",
    "tags": [
      "BoardUI",
      "Ai",
      "Component"
    ],
    "componentKey": "boardui-ai-image-generation-demo"
  },
  {
    "id": "boardui-agent-thinking",
    "name": "BoardUI Agent Thinking",
    "nameCn": "BoardUI Agent Thinking 工业级系统组件",
    "category": "block",
    "siteId": "boardui",
    "siteName": "BoardUI",
    "siteUrl": "https://www.boardui.com",
    "originUrl": "https://www.boardui.com/zh-hans/components/agent-thinking",
    "status": "collected",
    "description": "源自 BoardUI 的工业监控、Agent 协同与数据可视化专业组件。",
    "tags": [
      "BoardUI",
      "Agent",
      "Component"
    ],
    "componentKey": "boardui-agent-thinking-demo"
  },
  {
    "id": "boardui-ai-profile",
    "name": "BoardUI Ai Profile",
    "nameCn": "BoardUI Ai Profile 工业级系统组件",
    "category": "block",
    "siteId": "boardui",
    "siteName": "BoardUI",
    "siteUrl": "https://www.boardui.com",
    "originUrl": "https://www.boardui.com/zh-hans/components/ai-profile",
    "status": "collected",
    "description": "源自 BoardUI 的工业监控、Agent 协同与数据可视化专业组件。",
    "tags": [
      "BoardUI",
      "Ai",
      "Component"
    ],
    "componentKey": "boardui-ai-profile-demo"
  },
  {
    "id": "boardui-announcement",
    "name": "BoardUI Announcement",
    "nameCn": "BoardUI Announcement 工业级系统组件",
    "category": "block",
    "siteId": "boardui",
    "siteName": "BoardUI",
    "siteUrl": "https://www.boardui.com",
    "originUrl": "https://www.boardui.com/zh-hans/components/announcement",
    "status": "collected",
    "description": "源自 BoardUI 的工业监控、Agent 协同与数据可视化专业组件。",
    "tags": [
      "BoardUI",
      "Announcement",
      "Component"
    ],
    "componentKey": "boardui-announcement-demo"
  },
  {
    "id": "boardui-finance-dashboard",
    "name": "BoardUI Finance Dashboard",
    "nameCn": "BoardUI Finance Dashboard 工业级系统组件",
    "category": "block",
    "siteId": "boardui",
    "siteName": "BoardUI",
    "siteUrl": "https://www.boardui.com",
    "originUrl": "https://www.boardui.com/zh-hans/components/finance-dashboard",
    "status": "collected",
    "description": "源自 BoardUI 的工业监控、Agent 协同与数据可视化专业组件。",
    "tags": [
      "BoardUI",
      "Finance",
      "Component"
    ],
    "componentKey": "boardui-finance-dashboard-demo"
  },
  {
    "id": "boardui-hr-management",
    "name": "BoardUI Hr Management",
    "nameCn": "BoardUI Hr Management 工业级系统组件",
    "category": "block",
    "siteId": "boardui",
    "siteName": "BoardUI",
    "siteUrl": "https://www.boardui.com",
    "originUrl": "https://www.boardui.com/zh-hans/components/hr-management",
    "status": "collected",
    "description": "源自 BoardUI 的工业监控、Agent 协同与数据可视化专业组件。",
    "tags": [
      "BoardUI",
      "Hr",
      "Component"
    ],
    "componentKey": "boardui-hr-management-demo"
  },
  {
    "id": "boardui-marketing-dashboard",
    "name": "BoardUI Marketing Dashboard",
    "nameCn": "BoardUI Marketing Dashboard 工业级系统组件",
    "category": "block",
    "siteId": "boardui",
    "siteName": "BoardUI",
    "siteUrl": "https://www.boardui.com",
    "originUrl": "https://www.boardui.com/zh-hans/components/marketing-dashboard",
    "status": "collected",
    "description": "源自 BoardUI 的工业监控、Agent 协同与数据可视化专业组件。",
    "tags": [
      "BoardUI",
      "Marketing",
      "Component"
    ],
    "componentKey": "boardui-marketing-dashboard-demo"
  },
  {
    "id": "boardui-area-chart-card",
    "name": "BoardUI Area Chart Card",
    "nameCn": "BoardUI Area Chart Card 工业级系统组件",
    "category": "block",
    "siteId": "boardui",
    "siteName": "BoardUI",
    "siteUrl": "https://www.boardui.com",
    "originUrl": "https://www.boardui.com/zh-hans/components/area-chart-card",
    "status": "collected",
    "description": "源自 BoardUI 的工业监控、Agent 协同与数据可视化专业组件。",
    "tags": [
      "BoardUI",
      "Area",
      "Component"
    ],
    "componentKey": "boardui-area-chart-card-demo"
  },
  {
    "id": "boardui-avatar",
    "name": "BoardUI Avatar",
    "nameCn": "BoardUI Avatar 工业级系统组件",
    "category": "block",
    "siteId": "boardui",
    "siteName": "BoardUI",
    "siteUrl": "https://www.boardui.com",
    "originUrl": "https://www.boardui.com/zh-hans/components/avatar",
    "status": "collected",
    "description": "源自 BoardUI 的工业监控、Agent 协同与数据可视化专业组件。",
    "tags": [
      "BoardUI",
      "Avatar",
      "Component"
    ],
    "componentKey": "boardui-avatar-demo"
  },
  {
    "id": "boardui-bar-list-card",
    "name": "BoardUI Bar List Card",
    "nameCn": "BoardUI Bar List Card 工业级系统组件",
    "category": "block",
    "siteId": "boardui",
    "siteName": "BoardUI",
    "siteUrl": "https://www.boardui.com",
    "originUrl": "https://www.boardui.com/zh-hans/components/bar-list-card",
    "status": "collected",
    "description": "源自 BoardUI 的工业监控、Agent 协同与数据可视化专业组件。",
    "tags": [
      "BoardUI",
      "Bar",
      "Component"
    ],
    "componentKey": "boardui-bar-list-card-demo"
  },
  {
    "id": "boardui-badge",
    "name": "BoardUI Badge",
    "nameCn": "BoardUI Badge 工业级系统组件",
    "category": "block",
    "siteId": "boardui",
    "siteName": "BoardUI",
    "siteUrl": "https://www.boardui.com",
    "originUrl": "https://www.boardui.com/zh-hans/components/badge",
    "status": "collected",
    "description": "源自 BoardUI 的工业监控、Agent 协同与数据可视化专业组件。",
    "tags": [
      "BoardUI",
      "Badge",
      "Component"
    ],
    "componentKey": "boardui-badge-demo"
  },
  {
    "id": "boardui-breadcrumb",
    "name": "BoardUI Breadcrumb",
    "nameCn": "BoardUI Breadcrumb 工业级系统组件",
    "category": "block",
    "siteId": "boardui",
    "siteName": "BoardUI",
    "siteUrl": "https://www.boardui.com",
    "originUrl": "https://www.boardui.com/zh-hans/components/breadcrumb",
    "status": "collected",
    "description": "源自 BoardUI 的工业监控、Agent 协同与数据可视化专业组件。",
    "tags": [
      "BoardUI",
      "Breadcrumb",
      "Component"
    ],
    "componentKey": "boardui-breadcrumb-demo"
  },
  {
    "id": "boardui-button",
    "name": "BoardUI Button",
    "nameCn": "BoardUI Button 工业级系统组件",
    "category": "block",
    "siteId": "boardui",
    "siteName": "BoardUI",
    "siteUrl": "https://www.boardui.com",
    "originUrl": "https://www.boardui.com/zh-hans/components/button",
    "status": "collected",
    "description": "源自 BoardUI 的工业监控、Agent 协同与数据可视化专业组件。",
    "tags": [
      "BoardUI",
      "Button",
      "Component"
    ],
    "componentKey": "boardui-button-demo"
  },
  {
    "id": "boardui-button-group",
    "name": "BoardUI Button Group",
    "nameCn": "BoardUI Button Group 工业级系统组件",
    "category": "block",
    "siteId": "boardui",
    "siteName": "BoardUI",
    "siteUrl": "https://www.boardui.com",
    "originUrl": "https://www.boardui.com/zh-hans/components/button-group",
    "status": "collected",
    "description": "源自 BoardUI 的工业监控、Agent 协同与数据可视化专业组件。",
    "tags": [
      "BoardUI",
      "Button",
      "Component"
    ],
    "componentKey": "boardui-button-group-demo"
  },
  {
    "id": "boardui-calendar",
    "name": "BoardUI Calendar",
    "nameCn": "BoardUI Calendar 工业级系统组件",
    "category": "block",
    "siteId": "boardui",
    "siteName": "BoardUI",
    "siteUrl": "https://www.boardui.com",
    "originUrl": "https://www.boardui.com/zh-hans/components/calendar",
    "status": "collected",
    "description": "源自 BoardUI 的工业监控、Agent 协同与数据可视化专业组件。",
    "tags": [
      "BoardUI",
      "Calendar",
      "Component"
    ],
    "componentKey": "boardui-calendar-demo"
  },
  {
    "id": "boardui-checkbox",
    "name": "BoardUI Checkbox",
    "nameCn": "BoardUI Checkbox 工业级系统组件",
    "category": "block",
    "siteId": "boardui",
    "siteName": "BoardUI",
    "siteUrl": "https://www.boardui.com",
    "originUrl": "https://www.boardui.com/zh-hans/components/checkbox",
    "status": "collected",
    "description": "源自 BoardUI 的工业监控、Agent 协同与数据可视化专业组件。",
    "tags": [
      "BoardUI",
      "Checkbox",
      "Component"
    ],
    "componentKey": "boardui-checkbox-demo"
  },
  {
    "id": "boardui-chip",
    "name": "BoardUI Chip",
    "nameCn": "BoardUI Chip 工业级系统组件",
    "category": "block",
    "siteId": "boardui",
    "siteName": "BoardUI",
    "siteUrl": "https://www.boardui.com",
    "originUrl": "https://www.boardui.com/zh-hans/components/chip",
    "status": "collected",
    "description": "源自 BoardUI 的工业监控、Agent 协同与数据可视化专业组件。",
    "tags": [
      "BoardUI",
      "Chip",
      "Component"
    ],
    "componentKey": "boardui-chip-demo"
  },
  {
    "id": "boardui-close-button",
    "name": "BoardUI Close Button",
    "nameCn": "BoardUI Close Button 工业级系统组件",
    "category": "block",
    "siteId": "boardui",
    "siteName": "BoardUI",
    "siteUrl": "https://www.boardui.com",
    "originUrl": "https://www.boardui.com/zh-hans/components/close-button",
    "status": "collected",
    "description": "源自 BoardUI 的工业监控、Agent 协同与数据可视化专业组件。",
    "tags": [
      "BoardUI",
      "Close",
      "Component"
    ],
    "componentKey": "boardui-close-button-demo"
  },
  {
    "id": "boardui-color",
    "name": "BoardUI Color",
    "nameCn": "BoardUI Color 工业级系统组件",
    "category": "block",
    "siteId": "boardui",
    "siteName": "BoardUI",
    "siteUrl": "https://www.boardui.com",
    "originUrl": "https://www.boardui.com/zh-hans/components/color",
    "status": "collected",
    "description": "源自 BoardUI 的工业监控、Agent 协同与数据可视化专业组件。",
    "tags": [
      "BoardUI",
      "Color",
      "Component"
    ],
    "componentKey": "boardui-color-demo"
  },
  {
    "id": "boardui-combo-chart-card",
    "name": "BoardUI Combo Chart Card",
    "nameCn": "BoardUI Combo Chart Card 工业级系统组件",
    "category": "block",
    "siteId": "boardui",
    "siteName": "BoardUI",
    "siteUrl": "https://www.boardui.com",
    "originUrl": "https://www.boardui.com/zh-hans/components/combo-chart-card",
    "status": "collected",
    "description": "源自 BoardUI 的工业监控、Agent 协同与数据可视化专业组件。",
    "tags": [
      "BoardUI",
      "Combo",
      "Component"
    ],
    "componentKey": "boardui-combo-chart-card-demo"
  },
  {
    "id": "boardui-composer",
    "name": "BoardUI Composer",
    "nameCn": "BoardUI Composer 工业级系统组件",
    "category": "block",
    "siteId": "boardui",
    "siteName": "BoardUI",
    "siteUrl": "https://www.boardui.com",
    "originUrl": "https://www.boardui.com/zh-hans/components/composer",
    "status": "collected",
    "description": "源自 BoardUI 的工业监控、Agent 协同与数据可视化专业组件。",
    "tags": [
      "BoardUI",
      "Composer",
      "Component"
    ],
    "componentKey": "boardui-composer-demo"
  },
  {
    "id": "boardui-composer-attachments",
    "name": "BoardUI Composer Attachments",
    "nameCn": "BoardUI Composer Attachments 工业级系统组件",
    "category": "block",
    "siteId": "boardui",
    "siteName": "BoardUI",
    "siteUrl": "https://www.boardui.com",
    "originUrl": "https://www.boardui.com/zh-hans/components/composer-attachments",
    "status": "collected",
    "description": "源自 BoardUI 的工业监控、Agent 协同与数据可视化专业组件。",
    "tags": [
      "BoardUI",
      "Composer",
      "Component"
    ],
    "componentKey": "boardui-composer-attachments-demo"
  },
  {
    "id": "boardui-composer-loader",
    "name": "BoardUI Composer Loader",
    "nameCn": "BoardUI Composer Loader 工业级系统组件",
    "category": "block",
    "siteId": "boardui",
    "siteName": "BoardUI",
    "siteUrl": "https://www.boardui.com",
    "originUrl": "https://www.boardui.com/zh-hans/components/composer-loader",
    "status": "collected",
    "description": "源自 BoardUI 的工业监控、Agent 协同与数据可视化专业组件。",
    "tags": [
      "BoardUI",
      "Composer",
      "Component"
    ],
    "componentKey": "boardui-composer-loader-demo"
  },
  {
    "id": "boardui-composer-panel",
    "name": "BoardUI Composer Panel",
    "nameCn": "BoardUI Composer Panel 工业级系统组件",
    "category": "block",
    "siteId": "boardui",
    "siteName": "BoardUI",
    "siteUrl": "https://www.boardui.com",
    "originUrl": "https://www.boardui.com/zh-hans/components/composer-panel",
    "status": "collected",
    "description": "源自 BoardUI 的工业监控、Agent 协同与数据可视化专业组件。",
    "tags": [
      "BoardUI",
      "Composer",
      "Component"
    ],
    "componentKey": "boardui-composer-panel-demo"
  },
  {
    "id": "boardui-contributions-card",
    "name": "BoardUI Contributions Card",
    "nameCn": "BoardUI Contributions Card 工业级系统组件",
    "category": "block",
    "siteId": "boardui",
    "siteName": "BoardUI",
    "siteUrl": "https://www.boardui.com",
    "originUrl": "https://www.boardui.com/zh-hans/components/contributions-card",
    "status": "collected",
    "description": "源自 BoardUI 的工业监控、Agent 协同与数据可视化专业组件。",
    "tags": [
      "BoardUI",
      "Contributions",
      "Component"
    ],
    "componentKey": "boardui-contributions-card-demo"
  },
  {
    "id": "boardui-data-grid",
    "name": "BoardUI Data Grid",
    "nameCn": "BoardUI Data Grid 工业级系统组件",
    "category": "block",
    "siteId": "boardui",
    "siteName": "BoardUI",
    "siteUrl": "https://www.boardui.com",
    "originUrl": "https://www.boardui.com/zh-hans/components/data-grid",
    "status": "collected",
    "description": "源自 BoardUI 的工业监控、Agent 协同与数据可视化专业组件。",
    "tags": [
      "BoardUI",
      "Data",
      "Component"
    ],
    "componentKey": "boardui-data-grid-demo"
  },
  {
    "id": "boardui-data-table",
    "name": "BoardUI Data Table",
    "nameCn": "BoardUI Data Table 工业级系统组件",
    "category": "block",
    "siteId": "boardui",
    "siteName": "BoardUI",
    "siteUrl": "https://www.boardui.com",
    "originUrl": "https://www.boardui.com/zh-hans/components/data-table",
    "status": "collected",
    "description": "源自 BoardUI 的工业监控、Agent 协同与数据可视化专业组件。",
    "tags": [
      "BoardUI",
      "Data",
      "Component"
    ],
    "componentKey": "boardui-data-table-demo"
  },
  {
    "id": "boardui-date-picker",
    "name": "BoardUI Date Picker",
    "nameCn": "BoardUI Date Picker 工业级系统组件",
    "category": "block",
    "siteId": "boardui",
    "siteName": "BoardUI",
    "siteUrl": "https://www.boardui.com",
    "originUrl": "https://www.boardui.com/zh-hans/components/date-picker",
    "status": "collected",
    "description": "源自 BoardUI 的工业监控、Agent 协同与数据可视化专业组件。",
    "tags": [
      "BoardUI",
      "Date",
      "Component"
    ],
    "componentKey": "boardui-date-picker-demo"
  },
  {
    "id": "boardui-divider",
    "name": "BoardUI Divider",
    "nameCn": "BoardUI Divider 工业级系统组件",
    "category": "block",
    "siteId": "boardui",
    "siteName": "BoardUI",
    "siteUrl": "https://www.boardui.com",
    "originUrl": "https://www.boardui.com/zh-hans/components/divider",
    "status": "collected",
    "description": "源自 BoardUI 的工业监控、Agent 协同与数据可视化专业组件。",
    "tags": [
      "BoardUI",
      "Divider",
      "Component"
    ],
    "componentKey": "boardui-divider-demo"
  },
  {
    "id": "boardui-dropdown",
    "name": "BoardUI Dropdown",
    "nameCn": "BoardUI Dropdown 工业级系统组件",
    "category": "block",
    "siteId": "boardui",
    "siteName": "BoardUI",
    "siteUrl": "https://www.boardui.com",
    "originUrl": "https://www.boardui.com/zh-hans/components/dropdown",
    "status": "collected",
    "description": "源自 BoardUI 的工业监控、Agent 协同与数据可视化专业组件。",
    "tags": [
      "BoardUI",
      "Dropdown",
      "Component"
    ],
    "componentKey": "boardui-dropdown-demo"
  },
  {
    "id": "boardui-earnings-chart-card",
    "name": "BoardUI Earnings Chart Card",
    "nameCn": "BoardUI Earnings Chart Card 工业级系统组件",
    "category": "block",
    "siteId": "boardui",
    "siteName": "BoardUI",
    "siteUrl": "https://www.boardui.com",
    "originUrl": "https://www.boardui.com/zh-hans/components/earnings-chart-card",
    "status": "collected",
    "description": "源自 BoardUI 的工业监控、Agent 协同与数据可视化专业组件。",
    "tags": [
      "BoardUI",
      "Earnings",
      "Component"
    ],
    "componentKey": "boardui-earnings-chart-card-demo"
  },
  {
    "id": "boardui-file-upload",
    "name": "BoardUI File Upload",
    "nameCn": "BoardUI File Upload 工业级系统组件",
    "category": "block",
    "siteId": "boardui",
    "siteName": "BoardUI",
    "siteUrl": "https://www.boardui.com",
    "originUrl": "https://www.boardui.com/zh-hans/components/file-upload",
    "status": "collected",
    "description": "源自 BoardUI 的工业监控、Agent 协同与数据可视化专业组件。",
    "tags": [
      "BoardUI",
      "File",
      "Component"
    ],
    "componentKey": "boardui-file-upload-demo"
  },
  {
    "id": "boardui-funnel-chart-card",
    "name": "BoardUI Funnel Chart Card",
    "nameCn": "BoardUI Funnel Chart Card 工业级系统组件",
    "category": "block",
    "siteId": "boardui",
    "siteName": "BoardUI",
    "siteUrl": "https://www.boardui.com",
    "originUrl": "https://www.boardui.com/zh-hans/components/funnel-chart-card",
    "status": "collected",
    "description": "源自 BoardUI 的工业监控、Agent 协同与数据可视化专业组件。",
    "tags": [
      "BoardUI",
      "Funnel",
      "Component"
    ],
    "componentKey": "boardui-funnel-chart-card-demo"
  },
  {
    "id": "boardui-heatmap-chart-card",
    "name": "BoardUI Heatmap Chart Card",
    "nameCn": "BoardUI Heatmap Chart Card 工业级系统组件",
    "category": "block",
    "siteId": "boardui",
    "siteName": "BoardUI",
    "siteUrl": "https://www.boardui.com",
    "originUrl": "https://www.boardui.com/zh-hans/components/heatmap-chart-card",
    "status": "collected",
    "description": "源自 BoardUI 的工业监控、Agent 协同与数据可视化专业组件。",
    "tags": [
      "BoardUI",
      "Heatmap",
      "Component"
    ],
    "componentKey": "boardui-heatmap-chart-card-demo"
  },
  {
    "id": "boardui-home-dashboard",
    "name": "BoardUI Home Dashboard",
    "nameCn": "BoardUI Home Dashboard 工业级系统组件",
    "category": "block",
    "siteId": "boardui",
    "siteName": "BoardUI",
    "siteUrl": "https://www.boardui.com",
    "originUrl": "https://www.boardui.com/zh-hans/components/home-dashboard",
    "status": "collected",
    "description": "源自 BoardUI 的工业监控、Agent 协同与数据可视化专业组件。",
    "tags": [
      "BoardUI",
      "Home",
      "Component"
    ],
    "componentKey": "boardui-home-dashboard-demo"
  },
  {
    "id": "boardui-icon-button",
    "name": "BoardUI Icon Button",
    "nameCn": "BoardUI Icon Button 工业级系统组件",
    "category": "block",
    "siteId": "boardui",
    "siteName": "BoardUI",
    "siteUrl": "https://www.boardui.com",
    "originUrl": "https://www.boardui.com/zh-hans/components/icon-button",
    "status": "collected",
    "description": "源自 BoardUI 的工业监控、Agent 协同与数据可视化专业组件。",
    "tags": [
      "BoardUI",
      "Icon",
      "Component"
    ],
    "componentKey": "boardui-icon-button-demo"
  },
  {
    "id": "boardui-input",
    "name": "BoardUI Input",
    "nameCn": "BoardUI Input 工业级系统组件",
    "category": "block",
    "siteId": "boardui",
    "siteName": "BoardUI",
    "siteUrl": "https://www.boardui.com",
    "originUrl": "https://www.boardui.com/zh-hans/components/input",
    "status": "collected",
    "description": "源自 BoardUI 的工业监控、Agent 协同与数据可视化专业组件。",
    "tags": [
      "BoardUI",
      "Input",
      "Component"
    ],
    "componentKey": "boardui-input-demo"
  },
  {
    "id": "boardui-orders-chart-card",
    "name": "BoardUI Orders Chart Card",
    "nameCn": "BoardUI Orders Chart Card 工业级系统组件",
    "category": "block",
    "siteId": "boardui",
    "siteName": "BoardUI",
    "siteUrl": "https://www.boardui.com",
    "originUrl": "https://www.boardui.com/zh-hans/components/orders-chart-card",
    "status": "collected",
    "description": "源自 BoardUI 的工业监控、Agent 协同与数据可视化专业组件。",
    "tags": [
      "BoardUI",
      "Orders",
      "Component"
    ],
    "componentKey": "boardui-orders-chart-card-demo"
  },
  {
    "id": "boardui-revenue-chart-card",
    "name": "BoardUI Revenue Chart Card",
    "nameCn": "BoardUI Revenue Chart Card 工业级系统组件",
    "category": "block",
    "siteId": "boardui",
    "siteName": "BoardUI",
    "siteUrl": "https://www.boardui.com",
    "originUrl": "https://www.boardui.com/zh-hans/components/revenue-chart-card",
    "status": "collected",
    "description": "源自 BoardUI 的工业监控、Agent 协同与数据可视化专业组件。",
    "tags": [
      "BoardUI",
      "Revenue",
      "Component"
    ],
    "componentKey": "boardui-revenue-chart-card-demo"
  },
  {
    "id": "boardui-line-chart-card",
    "name": "BoardUI Line Chart Card",
    "nameCn": "BoardUI Line Chart Card 工业级系统组件",
    "category": "block",
    "siteId": "boardui",
    "siteName": "BoardUI",
    "siteUrl": "https://www.boardui.com",
    "originUrl": "https://www.boardui.com/zh-hans/components/line-chart-card",
    "status": "collected",
    "description": "源自 BoardUI 的工业监控、Agent 协同与数据可视化专业组件。",
    "tags": [
      "BoardUI",
      "Line",
      "Component"
    ],
    "componentKey": "boardui-line-chart-card-demo"
  },
  {
    "id": "boardui-link-button",
    "name": "BoardUI Link Button",
    "nameCn": "BoardUI Link Button 工业级系统组件",
    "category": "block",
    "siteId": "boardui",
    "siteName": "BoardUI",
    "siteUrl": "https://www.boardui.com",
    "originUrl": "https://www.boardui.com/zh-hans/components/link-button",
    "status": "collected",
    "description": "源自 BoardUI 的工业监控、Agent 协同与数据可视化专业组件。",
    "tags": [
      "BoardUI",
      "Link",
      "Component"
    ],
    "componentKey": "boardui-link-button-demo"
  },
  {
    "id": "boardui-medical-profile",
    "name": "BoardUI Medical Profile",
    "nameCn": "BoardUI Medical Profile 工业级系统组件",
    "category": "block",
    "siteId": "boardui",
    "siteName": "BoardUI",
    "siteUrl": "https://www.boardui.com",
    "originUrl": "https://www.boardui.com/zh-hans/components/medical-profile",
    "status": "collected",
    "description": "源自 BoardUI 的工业监控、Agent 协同与数据可视化专业组件。",
    "tags": [
      "BoardUI",
      "Medical",
      "Component"
    ],
    "componentKey": "boardui-medical-profile-demo"
  },
  {
    "id": "boardui-most-active-days-card",
    "name": "BoardUI Most Active Days Card",
    "nameCn": "BoardUI Most Active Days Card 工业级系统组件",
    "category": "block",
    "siteId": "boardui",
    "siteName": "BoardUI",
    "siteUrl": "https://www.boardui.com",
    "originUrl": "https://www.boardui.com/zh-hans/components/most-active-days-card",
    "status": "collected",
    "description": "源自 BoardUI 的工业监控、Agent 协同与数据可视化专业组件。",
    "tags": [
      "BoardUI",
      "Most",
      "Component"
    ],
    "componentKey": "boardui-most-active-days-card-demo"
  },
  {
    "id": "boardui-notification",
    "name": "BoardUI Notification",
    "nameCn": "BoardUI Notification 工业级系统组件",
    "category": "block",
    "siteId": "boardui",
    "siteName": "BoardUI",
    "siteUrl": "https://www.boardui.com",
    "originUrl": "https://www.boardui.com/zh-hans/components/notification",
    "status": "collected",
    "description": "源自 BoardUI 的工业监控、Agent 协同与数据可视化专业组件。",
    "tags": [
      "BoardUI",
      "Notification",
      "Component"
    ],
    "componentKey": "boardui-notification-demo"
  },
  {
    "id": "boardui-notification-center",
    "name": "BoardUI Notification Center",
    "nameCn": "BoardUI Notification Center 工业级系统组件",
    "category": "block",
    "siteId": "boardui",
    "siteName": "BoardUI",
    "siteUrl": "https://www.boardui.com",
    "originUrl": "https://www.boardui.com/zh-hans/components/notification-center",
    "status": "collected",
    "description": "源自 BoardUI 的工业监控、Agent 协同与数据可视化专业组件。",
    "tags": [
      "BoardUI",
      "Notification",
      "Component"
    ],
    "componentKey": "boardui-notification-center-demo"
  },
  {
    "id": "boardui-pagination",
    "name": "BoardUI Pagination",
    "nameCn": "BoardUI Pagination 工业级系统组件",
    "category": "block",
    "siteId": "boardui",
    "siteName": "BoardUI",
    "siteUrl": "https://www.boardui.com",
    "originUrl": "https://www.boardui.com/zh-hans/components/pagination",
    "status": "collected",
    "description": "源自 BoardUI 的工业监控、Agent 协同与数据可视化专业组件。",
    "tags": [
      "BoardUI",
      "Pagination",
      "Component"
    ],
    "componentKey": "boardui-pagination-demo"
  },
  {
    "id": "boardui-project-board",
    "name": "BoardUI Project Board",
    "nameCn": "BoardUI Project Board 工业级系统组件",
    "category": "block",
    "siteId": "boardui",
    "siteName": "BoardUI",
    "siteUrl": "https://www.boardui.com",
    "originUrl": "https://www.boardui.com/zh-hans/components/project-board",
    "status": "collected",
    "description": "源自 BoardUI 的工业监控、Agent 协同与数据可视化专业组件。",
    "tags": [
      "BoardUI",
      "Project",
      "Component"
    ],
    "componentKey": "boardui-project-board-demo"
  },
  {
    "id": "boardui-radar-chart-card",
    "name": "BoardUI Radar Chart Card",
    "nameCn": "BoardUI Radar Chart Card 工业级系统组件",
    "category": "block",
    "siteId": "boardui",
    "siteName": "BoardUI",
    "siteUrl": "https://www.boardui.com",
    "originUrl": "https://www.boardui.com/zh-hans/components/radar-chart-card",
    "status": "collected",
    "description": "源自 BoardUI 的工业监控、Agent 协同与数据可视化专业组件。",
    "tags": [
      "BoardUI",
      "Radar",
      "Component"
    ],
    "componentKey": "boardui-radar-chart-card-demo"
  },
  {
    "id": "boardui-radial-chart-card",
    "name": "BoardUI Radial Chart Card",
    "nameCn": "BoardUI Radial Chart Card 工业级系统组件",
    "category": "block",
    "siteId": "boardui",
    "siteName": "BoardUI",
    "siteUrl": "https://www.boardui.com",
    "originUrl": "https://www.boardui.com/zh-hans/components/radial-chart-card",
    "status": "collected",
    "description": "源自 BoardUI 的工业监控、Agent 协同与数据可视化专业组件。",
    "tags": [
      "BoardUI",
      "Radial",
      "Component"
    ],
    "componentKey": "boardui-radial-chart-card-demo"
  },
  {
    "id": "boardui-radio",
    "name": "BoardUI Radio",
    "nameCn": "BoardUI Radio 工业级系统组件",
    "category": "block",
    "siteId": "boardui",
    "siteName": "BoardUI",
    "siteUrl": "https://www.boardui.com",
    "originUrl": "https://www.boardui.com/zh-hans/components/radio",
    "status": "collected",
    "description": "源自 BoardUI 的工业监控、Agent 协同与数据可视化专业组件。",
    "tags": [
      "BoardUI",
      "Radio",
      "Component"
    ],
    "componentKey": "boardui-radio-demo"
  },
  {
    "id": "boardui-sankey-chart-card",
    "name": "BoardUI Sankey Chart Card",
    "nameCn": "BoardUI Sankey Chart Card 工业级系统组件",
    "category": "block",
    "siteId": "boardui",
    "siteName": "BoardUI",
    "siteUrl": "https://www.boardui.com",
    "originUrl": "https://www.boardui.com/zh-hans/components/sankey-chart-card",
    "status": "collected",
    "description": "源自 BoardUI 的工业监控、Agent 协同与数据可视化专业组件。",
    "tags": [
      "BoardUI",
      "Sankey",
      "Component"
    ],
    "componentKey": "boardui-sankey-chart-card-demo"
  },
  {
    "id": "boardui-scatter-chart-card",
    "name": "BoardUI Scatter Chart Card",
    "nameCn": "BoardUI Scatter Chart Card 工业级系统组件",
    "category": "block",
    "siteId": "boardui",
    "siteName": "BoardUI",
    "siteUrl": "https://www.boardui.com",
    "originUrl": "https://www.boardui.com/zh-hans/components/scatter-chart-card",
    "status": "collected",
    "description": "源自 BoardUI 的工业监控、Agent 协同与数据可视化专业组件。",
    "tags": [
      "BoardUI",
      "Scatter",
      "Component"
    ],
    "componentKey": "boardui-scatter-chart-card-demo"
  },
  {
    "id": "boardui-segmented-control",
    "name": "BoardUI Segmented Control",
    "nameCn": "BoardUI Segmented Control 工业级系统组件",
    "category": "block",
    "siteId": "boardui",
    "siteName": "BoardUI",
    "siteUrl": "https://www.boardui.com",
    "originUrl": "https://www.boardui.com/zh-hans/components/segmented-control",
    "status": "collected",
    "description": "源自 BoardUI 的工业监控、Agent 协同与数据可视化专业组件。",
    "tags": [
      "BoardUI",
      "Segmented",
      "Component"
    ],
    "componentKey": "boardui-segmented-control-demo"
  },
  {
    "id": "boardui-select",
    "name": "BoardUI Select",
    "nameCn": "BoardUI Select 工业级系统组件",
    "category": "block",
    "siteId": "boardui",
    "siteName": "BoardUI",
    "siteUrl": "https://www.boardui.com",
    "originUrl": "https://www.boardui.com/zh-hans/components/select",
    "status": "collected",
    "description": "源自 BoardUI 的工业监控、Agent 协同与数据可视化专业组件。",
    "tags": [
      "BoardUI",
      "Select",
      "Component"
    ],
    "componentKey": "boardui-select-demo"
  },
  {
    "id": "boardui-settings-modal",
    "name": "BoardUI Settings Modal",
    "nameCn": "BoardUI Settings Modal 工业级系统组件",
    "category": "block",
    "siteId": "boardui",
    "siteName": "BoardUI",
    "siteUrl": "https://www.boardui.com",
    "originUrl": "https://www.boardui.com/zh-hans/components/settings-modal",
    "status": "collected",
    "description": "源自 BoardUI 的工业监控、Agent 协同与数据可视化专业组件。",
    "tags": [
      "BoardUI",
      "Settings",
      "Component"
    ],
    "componentKey": "boardui-settings-modal-demo"
  },
  {
    "id": "boardui-sidebar",
    "name": "BoardUI Sidebar",
    "nameCn": "BoardUI Sidebar 工业级系统组件",
    "category": "block",
    "siteId": "boardui",
    "siteName": "BoardUI",
    "siteUrl": "https://www.boardui.com",
    "originUrl": "https://www.boardui.com/zh-hans/components/sidebar",
    "status": "collected",
    "description": "源自 BoardUI 的工业监控、Agent 协同与数据可视化专业组件。",
    "tags": [
      "BoardUI",
      "Sidebar",
      "Component"
    ],
    "componentKey": "boardui-sidebar-demo"
  },
  {
    "id": "boardui-sleep-score-card",
    "name": "BoardUI Sleep Score Card",
    "nameCn": "BoardUI Sleep Score Card 工业级系统组件",
    "category": "block",
    "siteId": "boardui",
    "siteName": "BoardUI",
    "siteUrl": "https://www.boardui.com",
    "originUrl": "https://www.boardui.com/zh-hans/components/sleep-score-card",
    "status": "collected",
    "description": "源自 BoardUI 的工业监控、Agent 协同与数据可视化专业组件。",
    "tags": [
      "BoardUI",
      "Sleep",
      "Component"
    ],
    "componentKey": "boardui-sleep-score-card-demo"
  },
  {
    "id": "boardui-slider",
    "name": "BoardUI Slider",
    "nameCn": "BoardUI Slider 工业级系统组件",
    "category": "block",
    "siteId": "boardui",
    "siteName": "BoardUI",
    "siteUrl": "https://www.boardui.com",
    "originUrl": "https://www.boardui.com/zh-hans/components/slider",
    "status": "collected",
    "description": "源自 BoardUI 的工业监控、Agent 协同与数据可视化专业组件。",
    "tags": [
      "BoardUI",
      "Slider",
      "Component"
    ],
    "componentKey": "boardui-slider-demo"
  },
  {
    "id": "boardui-stage-bars-card",
    "name": "BoardUI Stage Bars Card",
    "nameCn": "BoardUI Stage Bars Card 工业级系统组件",
    "category": "block",
    "siteId": "boardui",
    "siteName": "BoardUI",
    "siteUrl": "https://www.boardui.com",
    "originUrl": "https://www.boardui.com/zh-hans/components/stage-bars-card",
    "status": "collected",
    "description": "源自 BoardUI 的工业监控、Agent 协同与数据可视化专业组件。",
    "tags": [
      "BoardUI",
      "Stage",
      "Component"
    ],
    "componentKey": "boardui-stage-bars-card-demo"
  },
  {
    "id": "boardui-steps-card",
    "name": "BoardUI Steps Card",
    "nameCn": "BoardUI Steps Card 工业级系统组件",
    "category": "block",
    "siteId": "boardui",
    "siteName": "BoardUI",
    "siteUrl": "https://www.boardui.com",
    "originUrl": "https://www.boardui.com/zh-hans/components/steps-card",
    "status": "collected",
    "description": "源自 BoardUI 的工业监控、Agent 协同与数据可视化专业组件。",
    "tags": [
      "BoardUI",
      "Steps",
      "Component"
    ],
    "componentKey": "boardui-steps-card-demo"
  },
  {
    "id": "boardui-switch",
    "name": "BoardUI Switch",
    "nameCn": "BoardUI Switch 工业级系统组件",
    "category": "block",
    "siteId": "boardui",
    "siteName": "BoardUI",
    "siteUrl": "https://www.boardui.com",
    "originUrl": "https://www.boardui.com/zh-hans/components/switch",
    "status": "collected",
    "description": "源自 BoardUI 的工业监控、Agent 协同与数据可视化专业组件。",
    "tags": [
      "BoardUI",
      "Switch",
      "Component"
    ],
    "componentKey": "boardui-switch-demo"
  },
  {
    "id": "boardui-table",
    "name": "BoardUI Table",
    "nameCn": "BoardUI Table 工业级系统组件",
    "category": "block",
    "siteId": "boardui",
    "siteName": "BoardUI",
    "siteUrl": "https://www.boardui.com",
    "originUrl": "https://www.boardui.com/zh-hans/components/table",
    "status": "collected",
    "description": "源自 BoardUI 的工业监控、Agent 协同与数据可视化专业组件。",
    "tags": [
      "BoardUI",
      "Table",
      "Component"
    ],
    "componentKey": "boardui-table-demo"
  },
  {
    "id": "boardui-task-list",
    "name": "BoardUI Task List",
    "nameCn": "BoardUI Task List 工业级系统组件",
    "category": "block",
    "siteId": "boardui",
    "siteName": "BoardUI",
    "siteUrl": "https://www.boardui.com",
    "originUrl": "https://www.boardui.com/zh-hans/components/task-list",
    "status": "collected",
    "description": "源自 BoardUI 的工业监控、Agent 协同与数据可视化专业组件。",
    "tags": [
      "BoardUI",
      "Task",
      "Component"
    ],
    "componentKey": "boardui-task-list-demo"
  },
  {
    "id": "boardui-web-search",
    "name": "BoardUI Web Search",
    "nameCn": "BoardUI Web Search 工业级系统组件",
    "category": "block",
    "siteId": "boardui",
    "siteName": "BoardUI",
    "siteUrl": "https://www.boardui.com",
    "originUrl": "https://www.boardui.com/zh-hans/components/web-search",
    "status": "collected",
    "description": "源自 BoardUI 的工业监控、Agent 协同与数据可视化专业组件。",
    "tags": [
      "BoardUI",
      "Web",
      "Component"
    ],
    "componentKey": "boardui-web-search-demo"
  },
  {
    "id": "boardui-tabs",
    "name": "BoardUI Tabs",
    "nameCn": "BoardUI Tabs 工业级系统组件",
    "category": "block",
    "siteId": "boardui",
    "siteName": "BoardUI",
    "siteUrl": "https://www.boardui.com",
    "originUrl": "https://www.boardui.com/zh-hans/components/tabs",
    "status": "collected",
    "description": "源自 BoardUI 的工业监控、Agent 协同与数据可视化专业组件。",
    "tags": [
      "BoardUI",
      "Tabs",
      "Component"
    ],
    "componentKey": "boardui-tabs-demo"
  },
  {
    "id": "boardui-theme-toggle",
    "name": "BoardUI Theme Toggle",
    "nameCn": "BoardUI Theme Toggle 工业级系统组件",
    "category": "block",
    "siteId": "boardui",
    "siteName": "BoardUI",
    "siteUrl": "https://www.boardui.com",
    "originUrl": "https://www.boardui.com/zh-hans/components/theme-toggle",
    "status": "collected",
    "description": "源自 BoardUI 的工业监控、Agent 协同与数据可视化专业组件。",
    "tags": [
      "BoardUI",
      "Theme",
      "Component"
    ],
    "componentKey": "boardui-theme-toggle-demo"
  },
  {
    "id": "boardui-tree-view",
    "name": "BoardUI Tree View",
    "nameCn": "BoardUI Tree View 工业级系统组件",
    "category": "block",
    "siteId": "boardui",
    "siteName": "BoardUI",
    "siteUrl": "https://www.boardui.com",
    "originUrl": "https://www.boardui.com/zh-hans/components/tree-view",
    "status": "collected",
    "description": "源自 BoardUI 的工业监控、Agent 协同与数据可视化专业组件。",
    "tags": [
      "BoardUI",
      "Tree",
      "Component"
    ],
    "componentKey": "boardui-tree-view-demo"
  },
  {
    "id": "boardui-tooltip",
    "name": "BoardUI Tooltip",
    "nameCn": "BoardUI Tooltip 工业级系统组件",
    "category": "block",
    "siteId": "boardui",
    "siteName": "BoardUI",
    "siteUrl": "https://www.boardui.com",
    "originUrl": "https://www.boardui.com/zh-hans/components/tooltip",
    "status": "collected",
    "description": "源自 BoardUI 的工业监控、Agent 协同与数据可视化专业组件。",
    "tags": [
      "BoardUI",
      "Tooltip",
      "Component"
    ],
    "componentKey": "boardui-tooltip-demo"
  },
  {
    "id": "boardui-typography",
    "name": "BoardUI Typography",
    "nameCn": "BoardUI Typography 工业级系统组件",
    "category": "block",
    "siteId": "boardui",
    "siteName": "BoardUI",
    "siteUrl": "https://www.boardui.com",
    "originUrl": "https://www.boardui.com/zh-hans/components/typography",
    "status": "collected",
    "description": "源自 BoardUI 的工业监控、Agent 协同与数据可视化专业组件。",
    "tags": [
      "BoardUI",
      "Typography",
      "Component"
    ],
    "componentKey": "boardui-typography-demo"
  },
  {
    "id": "refero-a73148b9",
    "name": "Refero Design System 48b9",
    "nameCn": "Refero 精选设计系统规范",
    "category": "block",
    "siteId": "refero",
    "siteName": "styles.refero.design",
    "siteUrl": "https://styles.refero.design",
    "originUrl": "https://styles.refero.design/style/a73148b9-449b-42cd-9f38-86ef694f500e",
    "status": "collected",
    "description": "精选自顶级科技公司产品的现代暗黑与高保真设计风格调色板。",
    "tags": [
      "Refero",
      "DesignSystem",
      "Style"
    ],
    "componentKey": "refero-a73148b9-demo"
  },
  {
    "id": "refero-4e3b4717",
    "name": "Refero Design System 4717",
    "nameCn": "Refero 精选设计系统规范",
    "category": "block",
    "siteId": "refero",
    "siteName": "styles.refero.design",
    "siteUrl": "https://styles.refero.design",
    "originUrl": "https://styles.refero.design/style/4e3b4717-84c8-4599-baaf-a343c3d619b6",
    "status": "collected",
    "description": "精选自顶级科技公司产品的现代暗黑与高保真设计风格调色板。",
    "tags": [
      "Refero",
      "DesignSystem",
      "Style"
    ],
    "componentKey": "refero-4e3b4717-demo"
  },
  {
    "id": "refero-e5f5f8cf",
    "name": "Refero Design System f8cf",
    "nameCn": "Refero 精选设计系统规范",
    "category": "block",
    "siteId": "refero",
    "siteName": "styles.refero.design",
    "siteUrl": "https://styles.refero.design",
    "originUrl": "https://styles.refero.design/style/e5f5f8cf-e68d-4ed1-bbf5-6b67569af648",
    "status": "collected",
    "description": "精选自顶级科技公司产品的现代暗黑与高保真设计风格调色板。",
    "tags": [
      "Refero",
      "DesignSystem",
      "Style"
    ],
    "componentKey": "refero-e5f5f8cf-demo"
  },
  {
    "id": "refero-f24daf3a",
    "name": "Refero Design System af3a",
    "nameCn": "Refero 精选设计系统规范",
    "category": "block",
    "siteId": "refero",
    "siteName": "styles.refero.design",
    "siteUrl": "https://styles.refero.design",
    "originUrl": "https://styles.refero.design/style/f24daf3a-d43f-4dec-85a9-8ac1d5148a03",
    "status": "collected",
    "description": "精选自顶级科技公司产品的现代暗黑与高保真设计风格调色板。",
    "tags": [
      "Refero",
      "DesignSystem",
      "Style"
    ],
    "componentKey": "refero-f24daf3a-demo"
  },
  {
    "id": "refero-34baa524",
    "name": "Refero Design System a524",
    "nameCn": "Refero 精选设计系统规范",
    "category": "block",
    "siteId": "refero",
    "siteName": "styles.refero.design",
    "siteUrl": "https://styles.refero.design",
    "originUrl": "https://styles.refero.design/style/34baa524-5d5b-4165-bbab-d01f05e6d6b9",
    "status": "collected",
    "description": "精选自顶级科技公司产品的现代暗黑与高保真设计风格调色板。",
    "tags": [
      "Refero",
      "DesignSystem",
      "Style"
    ],
    "componentKey": "refero-34baa524-demo"
  },
  {
    "id": "refero-81afaa5c",
    "name": "Refero Design System aa5c",
    "nameCn": "Refero 精选设计系统规范",
    "category": "block",
    "siteId": "refero",
    "siteName": "styles.refero.design",
    "siteUrl": "https://styles.refero.design",
    "originUrl": "https://styles.refero.design/style/81afaa5c-73ac-4ef4-9a99-296da325ea6c",
    "status": "collected",
    "description": "精选自顶级科技公司产品的现代暗黑与高保真设计风格调色板。",
    "tags": [
      "Refero",
      "DesignSystem",
      "Style"
    ],
    "componentKey": "refero-81afaa5c-demo"
  },
  {
    "id": "refero-90ce5883",
    "name": "Refero Design System 5883",
    "nameCn": "Refero 精选设计系统规范",
    "category": "block",
    "siteId": "refero",
    "siteName": "styles.refero.design",
    "siteUrl": "https://styles.refero.design",
    "originUrl": "https://styles.refero.design/style/90ce5883-bb24-4466-93f7-801cd617b0d1",
    "status": "collected",
    "description": "精选自顶级科技公司产品的现代暗黑与高保真设计风格调色板。",
    "tags": [
      "Refero",
      "DesignSystem",
      "Style"
    ],
    "componentKey": "refero-90ce5883-demo"
  },
  {
    "id": "refero-b38702a0",
    "name": "Refero Design System 02a0",
    "nameCn": "Refero 精选设计系统规范",
    "category": "block",
    "siteId": "refero",
    "siteName": "styles.refero.design",
    "siteUrl": "https://styles.refero.design",
    "originUrl": "https://styles.refero.design/style/b38702a0-75ab-474c-9106-00b624535825",
    "status": "collected",
    "description": "精选自顶级科技公司产品的现代暗黑与高保真设计风格调色板。",
    "tags": [
      "Refero",
      "DesignSystem",
      "Style"
    ],
    "componentKey": "refero-b38702a0-demo"
  },
  {
    "id": "refero-13d6fc89",
    "name": "Refero Design System fc89",
    "nameCn": "Refero 精选设计系统规范",
    "category": "block",
    "siteId": "refero",
    "siteName": "styles.refero.design",
    "siteUrl": "https://styles.refero.design",
    "originUrl": "https://styles.refero.design/style/13d6fc89-eba2-4724-ac37-20f4f2e5efec",
    "status": "collected",
    "description": "精选自顶级科技公司产品的现代暗黑与高保真设计风格调色板。",
    "tags": [
      "Refero",
      "DesignSystem",
      "Style"
    ],
    "componentKey": "refero-13d6fc89-demo"
  },
  {
    "id": "refero-12255b63",
    "name": "Refero Design System 5b63",
    "nameCn": "Refero 精选设计系统规范",
    "category": "block",
    "siteId": "refero",
    "siteName": "styles.refero.design",
    "siteUrl": "https://styles.refero.design",
    "originUrl": "https://styles.refero.design/style/12255b63-e506-4bc1-a4cd-d05487de32f3",
    "status": "collected",
    "description": "精选自顶级科技公司产品的现代暗黑与高保真设计风格调色板。",
    "tags": [
      "Refero",
      "DesignSystem",
      "Style"
    ],
    "componentKey": "refero-12255b63-demo"
  },
  {
    "id": "refero-2bf4c61f",
    "name": "Refero Design System c61f",
    "nameCn": "Refero 精选设计系统规范",
    "category": "block",
    "siteId": "refero",
    "siteName": "styles.refero.design",
    "siteUrl": "https://styles.refero.design",
    "originUrl": "https://styles.refero.design/style/2bf4c61f-de10-4614-ba1b-20c0453bd2a9",
    "status": "collected",
    "description": "精选自顶级科技公司产品的现代暗黑与高保真设计风格调色板。",
    "tags": [
      "Refero",
      "DesignSystem",
      "Style"
    ],
    "componentKey": "refero-2bf4c61f-demo"
  },
  {
    "id": "refero-b58d92f6",
    "name": "Refero Design System 92f6",
    "nameCn": "Refero 精选设计系统规范",
    "category": "block",
    "siteId": "refero",
    "siteName": "styles.refero.design",
    "siteUrl": "https://styles.refero.design",
    "originUrl": "https://styles.refero.design/style/b58d92f6-68a8-4358-8fc9-6ea58e6d483b",
    "status": "collected",
    "description": "精选自顶级科技公司产品的现代暗黑与高保真设计风格调色板。",
    "tags": [
      "Refero",
      "DesignSystem",
      "Style"
    ],
    "componentKey": "refero-b58d92f6-demo"
  },
  {
    "id": "refero-1f204e95",
    "name": "Refero Design System 4e95",
    "nameCn": "Refero 精选设计系统规范",
    "category": "block",
    "siteId": "refero",
    "siteName": "styles.refero.design",
    "siteUrl": "https://styles.refero.design",
    "originUrl": "https://styles.refero.design/style/1f204e95-454a-437e-845b-c1b169d35607",
    "status": "collected",
    "description": "精选自顶级科技公司产品的现代暗黑与高保真设计风格调色板。",
    "tags": [
      "Refero",
      "DesignSystem",
      "Style"
    ],
    "componentKey": "refero-1f204e95-demo"
  },
  {
    "id": "refero-aecf9dda",
    "name": "Refero Design System 9dda",
    "nameCn": "Refero 精选设计系统规范",
    "category": "block",
    "siteId": "refero",
    "siteName": "styles.refero.design",
    "siteUrl": "https://styles.refero.design",
    "originUrl": "https://styles.refero.design/style/aecf9dda-5cba-4dc7-9e73-59b65d895cdf",
    "status": "collected",
    "description": "精选自顶级科技公司产品的现代暗黑与高保真设计风格调色板。",
    "tags": [
      "Refero",
      "DesignSystem",
      "Style"
    ],
    "componentKey": "refero-aecf9dda-demo"
  },
  {
    "id": "refero-40be36d7",
    "name": "Refero Design System 36d7",
    "nameCn": "Refero 精选设计系统规范",
    "category": "block",
    "siteId": "refero",
    "siteName": "styles.refero.design",
    "siteUrl": "https://styles.refero.design",
    "originUrl": "https://styles.refero.design/style/40be36d7-7fe6-4451-9f2d-7ceccfd43be8",
    "status": "collected",
    "description": "精选自顶级科技公司产品的现代暗黑与高保真设计风格调色板。",
    "tags": [
      "Refero",
      "DesignSystem",
      "Style"
    ],
    "componentKey": "refero-40be36d7-demo"
  },
  {
    "id": "refero-5fd3b3b4",
    "name": "Refero Design System b3b4",
    "nameCn": "Refero 精选设计系统规范",
    "category": "block",
    "siteId": "refero",
    "siteName": "styles.refero.design",
    "siteUrl": "https://styles.refero.design",
    "originUrl": "https://styles.refero.design/style/5fd3b3b4-02ab-456a-87aa-e4395636b671",
    "status": "collected",
    "description": "精选自顶级科技公司产品的现代暗黑与高保真设计风格调色板。",
    "tags": [
      "Refero",
      "DesignSystem",
      "Style"
    ],
    "componentKey": "refero-5fd3b3b4-demo"
  },
  {
    "id": "refero-c0717d1a",
    "name": "Refero Design System 7d1a",
    "nameCn": "Refero 精选设计系统规范",
    "category": "block",
    "siteId": "refero",
    "siteName": "styles.refero.design",
    "siteUrl": "https://styles.refero.design",
    "originUrl": "https://styles.refero.design/style/c0717d1a-b446-4166-a445-6497fe287fea",
    "status": "collected",
    "description": "精选自顶级科技公司产品的现代暗黑与高保真设计风格调色板。",
    "tags": [
      "Refero",
      "DesignSystem",
      "Style"
    ],
    "componentKey": "refero-c0717d1a-demo"
  },
  {
    "id": "refero-031056ff",
    "name": "Refero Design System 56ff",
    "nameCn": "Refero 精选设计系统规范",
    "category": "block",
    "siteId": "refero",
    "siteName": "styles.refero.design",
    "siteUrl": "https://styles.refero.design",
    "originUrl": "https://styles.refero.design/style/031056ff-7af1-46db-8daa-115f731c5d26",
    "status": "collected",
    "description": "精选自顶级科技公司产品的现代暗黑与高保真设计风格调色板。",
    "tags": [
      "Refero",
      "DesignSystem",
      "Style"
    ],
    "componentKey": "refero-031056ff-demo"
  },
  {
    "id": "refero-8b6b547f",
    "name": "Refero Design System 547f",
    "nameCn": "Refero 精选设计系统规范",
    "category": "block",
    "siteId": "refero",
    "siteName": "styles.refero.design",
    "siteUrl": "https://styles.refero.design",
    "originUrl": "https://styles.refero.design/style/8b6b547f-a357-4f1b-9842-4579c62dd42b",
    "status": "collected",
    "description": "精选自顶级科技公司产品的现代暗黑与高保真设计风格调色板。",
    "tags": [
      "Refero",
      "DesignSystem",
      "Style"
    ],
    "componentKey": "refero-8b6b547f-demo"
  },
  {
    "id": "refero-418b374a",
    "name": "Refero Design System 374a",
    "nameCn": "Refero 精选设计系统规范",
    "category": "block",
    "siteId": "refero",
    "siteName": "styles.refero.design",
    "siteUrl": "https://styles.refero.design",
    "originUrl": "https://styles.refero.design/style/418b374a-be64-44f0-b17e-1d45308c7e62",
    "status": "collected",
    "description": "精选自顶级科技公司产品的现代暗黑与高保真设计风格调色板。",
    "tags": [
      "Refero",
      "DesignSystem",
      "Style"
    ],
    "componentKey": "refero-418b374a-demo"
  },
  {
    "id": "uiarc-action-group",
    "name": "Arc UI Action Group",
    "nameCn": "Arc UI 微动效操作按钮组",
    "category": "component",
    "siteId": "uiarc",
    "siteName": "Arc UI",
    "siteUrl": "https://uiarc.dev",
    "originUrl": "https://uiarc.dev/components/action-group",
    "status": "collected",
    "description": "专为 AI Agent 和现代 SaaS 打造的带微动效状态反馈操作按钮编组，支持即插即用。",
    "tags": [
      "Action",
      "Button",
      "MCP",
      "Agent"
    ],
    "componentKey": "uiarc-action-group"
  },
  {
    "id": "uiarc-code-block",
    "name": "Arc UI Code Block",
    "nameCn": "Arc UI 多语法高亮代码块",
    "category": "component",
    "siteId": "uiarc",
    "siteName": "Arc UI",
    "siteUrl": "https://uiarc.dev",
    "originUrl": "https://uiarc.dev/components/code-block",
    "status": "collected",
    "description": "具备多语言代码高亮、行号指示、格式切换与一键复制反馈的现代代码展示块。",
    "tags": [
      "Code",
      "Syntax",
      "Developer",
      "Copy"
    ],
    "componentKey": "uiarc-code-block"
  },
  {
    "id": "uiarc-image-compare",
    "name": "Arc UI Image Comparison Slider",
    "nameCn": "Arc UI 图像实时对比滑块",
    "category": "component",
    "siteId": "uiarc",
    "siteName": "Arc UI",
    "siteUrl": "https://uiarc.dev",
    "originUrl": "https://uiarc.dev/components/image-compare",
    "status": "collected",
    "description": "交互式双图滑动对比组件，支持自由拖拽分界线并提供平滑过渡质感。",
    "tags": [
      "Media",
      "Slider",
      "Comparison",
      "Interactive"
    ],
    "componentKey": "uiarc-image-compare"
  },
  {
    "id": "uiarc-schedule-block",
    "name": "Arc UI Schedule Booking Block",
    "nameCn": "Arc UI 多步骤排程预约流区块",
    "category": "block",
    "siteId": "uiarc",
    "siteName": "Arc UI",
    "siteUrl": "https://uiarc.dev",
    "originUrl": "https://uiarc.dev/blocks/schedule",
    "status": "collected",
    "description": "用于会议排程、日程预定与时间槽匹配的端到端预约流程复合区块。",
    "tags": [
      "Calendar",
      "Booking",
      "Block",
      "Schedule"
    ],
    "componentKey": "uiarc-schedule-block"
  },
  {
    "id": "uiarc-data-grid",
    "name": "Arc UI Data Grid",
    "nameCn": "Arc UI 高性能极简内联数据网格",
    "category": "component",
    "siteId": "uiarc",
    "siteName": "Arc UI",
    "siteUrl": "https://uiarc.dev",
    "originUrl": "https://uiarc.dev/components/data-grid",
    "status": "collected",
    "description": "轻量快速的数据列表与网格容器，支持行高自适应与即时筛选。",
    "tags": [
      "Data",
      "Table",
      "Grid",
      "Base"
    ],
    "componentKey": "uiarc-action-group"
  },
  {
    "id": "uiarc-color-picker",
    "name": "Arc UI Color Picker",
    "nameCn": "Arc UI 视觉调色与色值拷贝器",
    "category": "component",
    "siteId": "uiarc",
    "siteName": "Arc UI",
    "siteUrl": "https://uiarc.dev",
    "originUrl": "https://uiarc.dev/components/color-picker",
    "status": "collected",
    "description": "支持 HEX/RGB/HSL 色彩空间选择与预设色板快速调用的取色器。",
    "tags": [
      "Input",
      "Color",
      "Palette",
      "Form"
    ],
    "componentKey": "uiarc-code-block"
  },
  {
    "id": "uiarc-date-picker",
    "name": "Arc UI Date & Time Picker",
    "nameCn": "Arc UI 现代日期与时间点选器",
    "category": "component",
    "siteId": "uiarc",
    "siteName": "Arc UI",
    "siteUrl": "https://uiarc.dev",
    "originUrl": "https://uiarc.dev/components/date-picker",
    "status": "collected",
    "description": "支持多时间粒度选择、范围选取与本地化格式化的日期拾取组件。",
    "tags": [
      "Date",
      "Picker",
      "Form",
      "Time"
    ],
    "componentKey": "uiarc-schedule-block"
  },
  {
    "id": "uiarc-search-input",
    "name": "Arc UI Animated Search Input",
    "nameCn": "Arc UI 动效展开搜索输入框",
    "category": "component",
    "siteId": "uiarc",
    "siteName": "Arc UI",
    "siteUrl": "https://uiarc.dev",
    "originUrl": "https://uiarc.dev/components/search-input",
    "status": "collected",
    "description": "支持焦点平滑展开、快捷键呼出与清空按钮的全局搜索输入框。",
    "tags": [
      "Search",
      "Input",
      "Motion",
      "Header"
    ],
    "componentKey": "uiarc-action-group"
  },
  {
    "id": "uiarc-sparkline-chart",
    "name": "Arc UI Sparkline Mini Chart",
    "nameCn": "Arc UI 微型趋势折线图",
    "category": "component",
    "siteId": "uiarc",
    "siteName": "Arc UI",
    "siteUrl": "https://uiarc.dev",
    "originUrl": "https://uiarc.dev/components/sparkline",
    "status": "collected",
    "description": "内联在卡片与数据表行中的紧凑型趋势火花图，展示历史波动轨迹。",
    "tags": [
      "Chart",
      "Analytics",
      "Trend",
      "Mini"
    ],
    "componentKey": "uiarc-code-block"
  },
  {
    "id": "uiarc-donut-chart",
    "name": "Arc UI Donut Metric Chart",
    "nameCn": "Arc UI 环形占比指标图表",
    "category": "component",
    "siteId": "uiarc",
    "siteName": "Arc UI",
    "siteUrl": "https://uiarc.dev",
    "originUrl": "https://uiarc.dev/components/donut-chart",
    "status": "collected",
    "description": "带有中央动态数值显示与悬停微放大的环形占比可视化基元。",
    "tags": [
      "Chart",
      "Metric",
      "Data",
      "Donut"
    ],
    "componentKey": "uiarc-code-block"
  },
  {
    "id": "uiarc-triage-flow",
    "name": "Arc UI Onboarding Triage Flow",
    "nameCn": "Arc UI AI 引导分流流程卡",
    "category": "block",
    "siteId": "uiarc",
    "siteName": "Arc UI",
    "siteUrl": "https://uiarc.dev",
    "originUrl": "https://uiarc.dev/blocks/triage",
    "status": "collected",
    "description": "面向新用户接入与意图识别的多向分支分流卡片，支持流畅步进。",
    "tags": [
      "Onboarding",
      "Flow",
      "AI",
      "Block"
    ],
    "componentKey": "uiarc-schedule-block"
  },
  {
    "id": "uiarc-rich-textarea",
    "name": "Arc UI Mention Rich Textarea",
    "nameCn": "Arc UI @ 艾特与补全文本文档域",
    "category": "component",
    "siteId": "uiarc",
    "siteName": "Arc UI",
    "siteUrl": "https://uiarc.dev",
    "originUrl": "https://uiarc.dev/components/textarea",
    "status": "collected",
    "description": "具备智能补全、Markdown 简易高亮与快捷操作的丰富文本输入域。",
    "tags": [
      "Text",
      "Mention",
      "Editor",
      "Input"
    ],
    "componentKey": "uiarc-action-group"
  },
  {
    "id": "uiarc-password-strength",
    "name": "Arc UI Password Strength Indicator",
    "nameCn": "Arc UI 安全等级动效密码框",
    "category": "component",
    "siteId": "uiarc",
    "siteName": "Arc UI",
    "siteUrl": "https://uiarc.dev",
    "originUrl": "https://uiarc.dev/components/password",
    "status": "collected",
    "description": "实时计算熵值并展示动态颜色渐变进度条的安全密码输入框。",
    "tags": [
      "Password",
      "Security",
      "Form",
      "Validation"
    ],
    "componentKey": "uiarc-action-group"
  },
  {
    "id": "uiarc-badge-status",
    "name": "Arc UI Status Glow Badge",
    "nameCn": "Arc UI 微光状态指示徽章",
    "category": "component",
    "siteId": "uiarc",
    "siteName": "Arc UI",
    "siteUrl": "https://uiarc.dev",
    "originUrl": "https://uiarc.dev/components/badge",
    "status": "collected",
    "description": "带呼吸灯脉冲效果与渐变背景的微光运行状态徽标。",
    "tags": [
      "Badge",
      "Status",
      "Glow",
      "Pulse"
    ],
    "componentKey": "uiarc-image-compare"
  },
  {
    "id": "uiarc-agent-console",
    "name": "Arc UI AI Agent Console Template",
    "nameCn": "Arc UI 智能体交互控制台模板",
    "category": "template",
    "siteId": "uiarc",
    "siteName": "Arc UI",
    "siteUrl": "https://uiarc.dev",
    "originUrl": "https://uiarc.dev/templates/agent-console",
    "status": "collected",
    "description": "专为大模型智能体设计的全套工作台布局，内置提示词区与执行面板。",
    "tags": [
      "Agent",
      "Console",
      "Template",
      "Dashboard"
    ],
    "componentKey": "uiarc-schedule-block"
  },
  {
    "id": "uiarc-metric-card",
    "name": "Arc UI Stat Trend Metric Card",
    "nameCn": "Arc UI 核心指标趋势卡",
    "category": "block",
    "siteId": "uiarc",
    "siteName": "Arc UI",
    "siteUrl": "https://uiarc.dev",
    "originUrl": "https://uiarc.dev/blocks/metric-card",
    "status": "collected",
    "description": "带有环比增幅百分比、正负色温标识与微缩图的高保真指标卡片。",
    "tags": [
      "Metric",
      "Analytics",
      "Card",
      "KPI"
    ],
    "componentKey": "uiarc-image-compare"
  },
  {
    "id": "bencho-dynamic-island",
    "name": "Bencho Dynamic Island",
    "nameCn": "Bencho 灵动岛多态交互胶囊",
    "category": "component",
    "siteId": "bencho",
    "siteName": "Bencho",
    "siteUrl": "https://bencho.dev",
    "originUrl": "https://bencho.dev/components/dynamic-island",
    "status": "collected",
    "description": "支持在 Idle、航班、音乐播放与来电等多种态势下流畅形变的灵动胶囊。",
    "tags": [
      "Island",
      "Micro-UX",
      "Animation",
      "Physics"
    ],
    "componentKey": "bencho-dynamic-island"
  },
  {
    "id": "bencho-magnetic-select",
    "name": "Bencho Magnetic Select",
    "nameCn": "Bencho 磁力吸附弹性选择器",
    "category": "component",
    "siteId": "bencho",
    "siteName": "Bencho",
    "siteUrl": "https://bencho.dev",
    "originUrl": "https://bencho.dev/components/magnetic-select",
    "status": "collected",
    "description": "拥有光标引力吸附与物理弹性胶囊跟随的次时代选项切换器。",
    "tags": [
      "Magnetic",
      "Select",
      "Physics",
      "Tabs"
    ],
    "componentKey": "bencho-magnetic-select"
  },
  {
    "id": "bencho-slosh-slider",
    "name": "Bencho Slosh Slider",
    "nameCn": "Bencho 物理惯性流体阻尼滑块",
    "category": "component",
    "siteId": "bencho",
    "siteName": "Bencho",
    "siteUrl": "https://bencho.dev",
    "originUrl": "https://bencho.dev/components/slosh-slider",
    "status": "collected",
    "description": "带有液体流动惯性与阻尼手感回弹的物理滑块控制器。",
    "tags": [
      "Slider",
      "Physics",
      "Inertia",
      "Fluid"
    ],
    "componentKey": "bencho-slosh-slider"
  },
  {
    "id": "bencho-liquid-toggle",
    "name": "Bencho Liquid Toggle",
    "nameCn": "Bencho 液态黏滞形变切换开关",
    "category": "component",
    "siteId": "bencho",
    "siteName": "Bencho",
    "siteUrl": "https://bencho.dev",
    "originUrl": "https://bencho.dev/components/liquid-toggle",
    "status": "collected",
    "description": "切换时产生果冻拉伸黏滞效应的拟真物理开关组件。",
    "tags": [
      "Toggle",
      "Liquid",
      "Switch",
      "Motion"
    ],
    "componentKey": "bencho-liquid-toggle"
  },
  {
    "id": "bencho-radial-menu",
    "name": "Bencho Radial Arc Menu",
    "nameCn": "Bencho 极客环形放射状展开菜单",
    "category": "component",
    "siteId": "bencho",
    "siteName": "Bencho",
    "siteUrl": "https://bencho.dev",
    "originUrl": "https://bencho.dev/components/radial-menu",
    "status": "collected",
    "description": "点击中心展开环形扇面子菜单，带有角度交错飞入动画与声音触觉反馈。",
    "tags": [
      "Menu",
      "Radial",
      "Interaction",
      "Arc"
    ],
    "componentKey": "bencho-dynamic-island"
  },
  {
    "id": "bencho-wake-slider",
    "name": "Bencho Wake Slider",
    "nameCn": "Bencho 水波纹涟漪扩散滑块",
    "category": "component",
    "siteId": "bencho",
    "siteName": "Bencho",
    "siteUrl": "https://bencho.dev",
    "originUrl": "https://bencho.dev/components/wake-slider",
    "status": "collected",
    "description": "滑动游标时向两侧持续产生水波物理干涉微波纹的滑块容器。",
    "tags": [
      "Slider",
      "Wave",
      "Feedback",
      "Ripple"
    ],
    "componentKey": "bencho-slosh-slider"
  },
  {
    "id": "bencho-flight-island",
    "name": "Bencho Flight Tracker Island",
    "nameCn": "Bencho 航班实时追踪灵动岛",
    "category": "block",
    "siteId": "bencho",
    "siteName": "Bencho",
    "siteUrl": "https://bencho.dev",
    "originUrl": "https://bencho.dev/components/flight-island",
    "status": "collected",
    "description": "展示起落地点、航行进度百分比与剩余时间的常驻监控灵动胶囊。",
    "tags": [
      "Flight",
      "Island",
      "Travel",
      "Widget"
    ],
    "componentKey": "bencho-dynamic-island"
  },
  {
    "id": "bencho-music-island",
    "name": "Bencho Music Player Island",
    "nameCn": "Bencho 音频波形律动播放岛",
    "category": "block",
    "siteId": "bencho",
    "siteName": "Bencho",
    "siteUrl": "https://bencho.dev",
    "originUrl": "https://bencho.dev/components/music-island",
    "status": "collected",
    "description": "包含实时跳跃频谱柱状波形与快捷暂停/切歌的桌面级灵动岛控件。",
    "tags": [
      "Music",
      "Audio",
      "Player",
      "Island"
    ],
    "componentKey": "bencho-dynamic-island"
  },
  {
    "id": "bencho-dot-matrix-hover",
    "name": "Bencho Magnetic Dot Grid",
    "nameCn": "Bencho 磁场网格鼠标引力点阵",
    "category": "component",
    "siteId": "bencho",
    "siteName": "Bencho",
    "siteUrl": "https://bencho.dev",
    "originUrl": "https://bencho.dev/components/dot-matrix",
    "status": "collected",
    "description": "鼠标划过时周边点阵朝光标产生引力偏移与高亮泛光的交互背景。",
    "tags": [
      "Matrix",
      "Grid",
      "Attraction",
      "Background"
    ],
    "componentKey": "bencho-magnetic-select"
  },
  {
    "id": "bencho-elastic-button",
    "name": "Bencho Elastic Squish Button",
    "nameCn": "Bencho 果冻弹性形变按压按钮",
    "category": "component",
    "siteId": "bencho",
    "siteName": "Bencho",
    "siteUrl": "https://bencho.dev",
    "originUrl": "https://bencho.dev/components/elastic-button",
    "status": "collected",
    "description": "按压时向内凹陷形变、释放时带有阻尼多重反弹的弹性按键。",
    "tags": [
      "Button",
      "Squish",
      "Elastic",
      "Physics"
    ],
    "componentKey": "bencho-liquid-toggle"
  },
  {
    "id": "bencho-budget-slider",
    "name": "Bencho Budget Slider",
    "nameCn": "Bencho 预算分配惯性分段滑块",
    "category": "component",
    "siteId": "bencho",
    "siteName": "Bencho",
    "siteUrl": "https://bencho.dev",
    "originUrl": "https://bencho.dev/components/budget-slider",
    "status": "collected",
    "description": "专为财务与预算场景打造的带有关键数值刻度磁吸停靠的滑块。",
    "tags": [
      "Finance",
      "Budget",
      "Slider",
      "Scale"
    ],
    "componentKey": "bencho-slosh-slider"
  },
  {
    "id": "bencho-call-island",
    "name": "Bencho Live Call Island",
    "nameCn": "Bencho 通话与人声灵动胶囊",
    "category": "block",
    "siteId": "bencho",
    "siteName": "Bencho",
    "siteUrl": "https://bencho.dev",
    "originUrl": "https://bencho.dev/components/call-island",
    "status": "collected",
    "description": "来电震动波纹提示、通话计时与麦克风静音切换的灵动岛区块。",
    "tags": [
      "Call",
      "Communication",
      "Island",
      "Audio"
    ],
    "componentKey": "bencho-dynamic-island"
  },
  {
    "id": "bencho-magnetic-card",
    "name": "Bencho 3D Magnetic Tilt Card",
    "nameCn": "Bencho 鼠标磁吸倾斜高光卡片",
    "category": "component",
    "siteId": "bencho",
    "siteName": "Bencho",
    "siteUrl": "https://bencho.dev",
    "originUrl": "https://bencho.dev/components/magnetic-card",
    "status": "collected",
    "description": "基于视差算法在 3D 空间内随光标朝向动态俯仰的高奢卡片容器。",
    "tags": [
      "Card",
      "3D",
      "Tilt",
      "Parallax"
    ],
    "componentKey": "bencho-magnetic-select"
  },
  {
    "id": "bencho-smooth-counter",
    "name": "Bencho Spring Number Counter",
    "nameCn": "Bencho 物理弹簧数值步进器",
    "category": "component",
    "siteId": "bencho",
    "siteName": "Bencho",
    "siteUrl": "https://bencho.dev",
    "originUrl": "https://bencho.dev/components/counter",
    "status": "collected",
    "description": "滚轮翻转过渡动画与数字平滑变动的现代计数器控件。",
    "tags": [
      "Counter",
      "Spring",
      "Number",
      "Stepper"
    ],
    "componentKey": "bencho-slosh-slider"
  },
  {
    "id": "bencho-morph-dock",
    "name": "Bencho Morphing Capsule Dock",
    "nameCn": "Bencho 形变吸附交互胶囊坞",
    "category": "component",
    "siteId": "bencho",
    "siteName": "Bencho",
    "siteUrl": "https://bencho.dev",
    "originUrl": "https://bencho.dev/components/morph-dock",
    "status": "collected",
    "description": "根据鼠标悬停热区动态形变展开子功能的浮动胶囊底栏。",
    "tags": [
      "Dock",
      "Morph",
      "Navigation",
      "Capsule"
    ],
    "componentKey": "bencho-dynamic-island"
  },
  {
    "id": "bencho-pro-workspace",
    "name": "Bencho Micro-interaction Workspace",
    "nameCn": "Bencho 微交互试验台完整模板",
    "category": "template",
    "siteId": "bencho",
    "siteName": "Bencho",
    "siteUrl": "https://bencho.dev",
    "originUrl": "https://bencho.dev/templates/workspace",
    "status": "collected",
    "description": "支持实时调节物理阻尼系数、引力半径与流动速度的可视化测试工作台。",
    "tags": [
      "Workspace",
      "Template",
      "Lab",
      "Playground"
    ],
    "componentKey": "bencho-dynamic-island"
  },
  {
    "id": "coss-particles-accordion",
    "name": "Coss Particles Accordion",
    "nameCn": "Coss Particles 工业风折叠手风琴",
    "category": "component",
    "siteId": "coss",
    "siteName": "Coss UI",
    "siteUrl": "https://coss.com/ui",
    "originUrl": "https://coss.com/ui/accordion",
    "status": "collected",
    "description": "基于 Base UI 无样式基元打造的极简工业风折叠面板，支持键盘导航与微渐变指示。",
    "tags": [
      "Accordion",
      "BaseUI",
      "Layout",
      "Cal"
    ],
    "componentKey": "coss-particles-accordion"
  },
  {
    "id": "coss-auth-flow",
    "name": "Coss Auth Flow Card",
    "nameCn": "Coss 复合通行密钥认证面板",
    "category": "block",
    "siteId": "coss",
    "siteName": "Coss UI",
    "siteUrl": "https://coss.com/ui",
    "originUrl": "https://coss.com/ui/blocks/auth",
    "status": "collected",
    "description": "结合 Passkey 硬件密钥、Magic Link 邮件登录与社会化 SSO 的现代认证区块。",
    "tags": [
      "Auth",
      "Passkey",
      "Security",
      "Block"
    ],
    "componentKey": "coss-auth-flow"
  },
  {
    "id": "coss-filter-pills",
    "name": "Coss Filter Pill Bar",
    "nameCn": "Coss Base UI 防重过滤器标签胶囊",
    "category": "component",
    "siteId": "coss",
    "siteName": "Coss UI",
    "siteUrl": "https://coss.com/ui",
    "originUrl": "https://coss.com/ui/components/filter-pills",
    "status": "collected",
    "description": "支持多条件交并集过滤、快捷清空与计数指示的 Base UI 高阶标签栏。",
    "tags": [
      "Filter",
      "Chips",
      "BaseUI",
      "Pill"
    ],
    "componentKey": "coss-filter-pills"
  },
  {
    "id": "coss-stepper",
    "name": "Coss Wizard Stepper",
    "nameCn": "Coss 工业风多步骤向导指示器",
    "category": "component",
    "siteId": "coss",
    "siteName": "Coss UI",
    "siteUrl": "https://coss.com/ui",
    "originUrl": "https://coss.com/ui/components/stepper",
    "status": "collected",
    "description": "清晰展示完成度打勾状态、当前激活步与跳步校验的流程向导控件。",
    "tags": [
      "Stepper",
      "Wizard",
      "Flow",
      "Progress"
    ],
    "componentKey": "coss-stepper"
  },
  {
    "id": "coss-command-menu",
    "name": "Coss Command Palette",
    "nameCn": "Coss 极简工业风全局命令快捷浮层",
    "category": "component",
    "siteId": "coss",
    "siteName": "Coss UI",
    "siteUrl": "https://coss.com/ui",
    "originUrl": "https://coss.com/ui/components/command",
    "status": "collected",
    "description": "Cmd+K 呼出的低延迟键盘导航全局命令菜单，支持分组与快捷键绑定。",
    "tags": [
      "Command",
      "Palette",
      "Search",
      "BaseUI"
    ],
    "componentKey": "coss-filter-pills"
  },
  {
    "id": "coss-segmented-control",
    "name": "Coss Segmented Control",
    "nameCn": "Coss 无缝滑块分段控制器",
    "category": "component",
    "siteId": "coss",
    "siteName": "Coss UI",
    "siteUrl": "https://coss.com/ui",
    "originUrl": "https://coss.com/ui/components/segmented-control",
    "status": "collected",
    "description": "带有底层活动滑块动画与严格可访问性焦点的模式切换胶囊组。",
    "tags": [
      "Tabs",
      "Segmented",
      "BaseUI",
      "Control"
    ],
    "componentKey": "coss-stepper"
  },
  {
    "id": "coss-alert-banner",
    "name": "Coss Particle Alert Banner",
    "nameCn": "Coss 语义化警示高保真通告条",
    "category": "component",
    "siteId": "coss",
    "siteName": "Coss UI",
    "siteUrl": "https://coss.com/ui",
    "originUrl": "https://coss.com/ui/components/alert",
    "status": "collected",
    "description": "提供 Info、Success、Warning、Destructive 语义的纤细边框通告卡片。",
    "tags": [
      "Alert",
      "Notification",
      "Feedback",
      "Banner"
    ],
    "componentKey": "coss-particles-accordion"
  },
  {
    "id": "coss-dialog-modal",
    "name": "Coss Accessible Modal Dialog",
    "nameCn": "Coss 焦点隔离对话框浮层",
    "category": "component",
    "siteId": "coss",
    "siteName": "Coss UI",
    "siteUrl": "https://coss.com/ui",
    "originUrl": "https://coss.com/ui/components/dialog",
    "status": "collected",
    "description": "基于 Base UI 焦点陷阱与无障碍规范的现代模态框与操作确认窗。",
    "tags": [
      "Dialog",
      "Modal",
      "BaseUI",
      "Overlay"
    ],
    "componentKey": "coss-auth-flow"
  },
  {
    "id": "coss-slider-dual",
    "name": "Coss Dual-Thumb Range Slider",
    "nameCn": "Coss 双游标区间范围滑块",
    "category": "component",
    "siteId": "coss",
    "siteName": "Coss UI",
    "siteUrl": "https://coss.com/ui",
    "originUrl": "https://coss.com/ui/components/slider",
    "status": "collected",
    "description": "支持区间上下限同时调节的高精度双游标滑轨组件。",
    "tags": [
      "Slider",
      "Range",
      "Form",
      "Dual"
    ],
    "componentKey": "coss-filter-pills"
  },
  {
    "id": "coss-button-variants",
    "name": "Coss Atoms Button Matrix",
    "nameCn": "Coss Atoms 工业边框按钮矩阵",
    "category": "component",
    "siteId": "coss",
    "siteName": "Coss UI",
    "siteUrl": "https://coss.com/ui",
    "originUrl": "https://coss.com/ui/components/button",
    "status": "collected",
    "description": "包含 Primary、Secondary、Ghost 与 Destructive 多维变体的原子按钮集合。",
    "tags": [
      "Button",
      "Variants",
      "Atoms",
      "Base"
    ],
    "componentKey": "coss-stepper"
  },
  {
    "id": "coss-metric-block",
    "name": "Coss Analytics Summary Block",
    "nameCn": "Coss SaaS 业务指标分析区块",
    "category": "block",
    "siteId": "coss",
    "siteName": "Coss UI",
    "siteUrl": "https://coss.com/ui",
    "originUrl": "https://coss.com/ui/blocks/metrics",
    "status": "collected",
    "description": "涵盖 MRR、净保留率与客单价等典型 SaaS 指标的高密度聚合面板。",
    "tags": [
      "Metrics",
      "Analytics",
      "Block",
      "SaaS"
    ],
    "componentKey": "coss-filter-pills"
  },
  {
    "id": "coss-avatar-group",
    "name": "Coss Micro Avatar Group",
    "nameCn": "Coss 在线状态微标头像堆叠",
    "category": "component",
    "siteId": "coss",
    "siteName": "Coss UI",
    "siteUrl": "https://coss.com/ui",
    "originUrl": "https://coss.com/ui/components/avatar",
    "status": "collected",
    "description": "负间距紧凑堆叠与悬停头像分离提示的团队成员头像编组。",
    "tags": [
      "Avatar",
      "Team",
      "User",
      "Stack"
    ],
    "componentKey": "coss-particles-accordion"
  },
  {
    "id": "coss-pricing-particle",
    "name": "Coss Particles Pricing Table",
    "nameCn": "Coss 阶梯定价与多周期切换表",
    "category": "block",
    "siteId": "coss",
    "siteName": "Coss UI",
    "siteUrl": "https://coss.com/ui",
    "originUrl": "https://coss.com/ui/blocks/pricing",
    "status": "collected",
    "description": "支持按月/按年付 20% 折扣即时计算与功能点对勾对比的高转化定价区块。",
    "tags": [
      "Pricing",
      "SaaS",
      "Block",
      "Table"
    ],
    "componentKey": "coss-auth-flow"
  },
  {
    "id": "coss-tooltip-rich",
    "name": "Coss Rich Content Popover Tooltip",
    "nameCn": "Coss 图文富文本气泡浮层",
    "category": "component",
    "siteId": "coss",
    "siteName": "Coss UI",
    "siteUrl": "https://coss.com/ui",
    "originUrl": "https://coss.com/ui/components/tooltip",
    "status": "collected",
    "description": "带有箭头指向、快捷键指示与富文本图文排版的高性能悬停卡片。",
    "tags": [
      "Tooltip",
      "Popover",
      "Overlay",
      "Content"
    ],
    "componentKey": "coss-particles-accordion"
  },
  {
    "id": "coss-dashboard-template",
    "name": "Coss Cal Modern Dashboard Template",
    "nameCn": "Coss Cal 风格现代化极简仪表盘模板",
    "category": "template",
    "siteId": "coss",
    "siteName": "Coss UI",
    "siteUrl": "https://coss.com/ui",
    "originUrl": "https://coss.com/ui/templates/dashboard",
    "status": "collected",
    "description": "源自 Cal.com 生产环境沉淀的现代化日程安排与排班中后台布局模板。",
    "tags": [
      "Cal",
      "Dashboard",
      "Template",
      "App"
    ],
    "componentKey": "coss-auth-flow"
  },
  {
    "id": "coss-dropdown-atomic",
    "name": "Coss Nested Sub-Menu Dropdown",
    "nameCn": "Coss 多级嵌套快捷键下拉菜单",
    "category": "component",
    "siteId": "coss",
    "siteName": "Coss UI",
    "siteUrl": "https://coss.com/ui",
    "originUrl": "https://coss.com/ui/components/dropdown",
    "status": "collected",
    "description": "支持横向级联子菜单、图标对齐与快捷热键标签指示的企业级菜单。",
    "tags": [
      "Menu",
      "Dropdown",
      "BaseUI",
      "Nested"
    ],
    "componentKey": "coss-stepper"
  },
  {
    "id": "craftui-agent-approval",
    "name": "Agent Approval",
    "nameCn": "Agent Approval · craftui.space",
    "category": "block",
    "siteId": "craftui",
    "siteName": "craftui.space",
    "siteUrl": "https://www.craftui.space",
    "originUrl": "https://www.craftui.space/docs/blocks/agent-approval",
    "status": "collected",
    "description": "源自 craftui.space 的 Agent Approval 业务区块，页面级布局与真实数据密度，可直接作为后台模块落地。",
    "tags": ["craftui","Agent","Block"],
    "componentKey": "craftui-agent-approval-demo"
  },
  {
    "id": "craftui-agent-inbox",
    "name": "Agent Inbox",
    "nameCn": "Agent Inbox · craftui.space",
    "category": "block",
    "siteId": "craftui",
    "siteName": "craftui.space",
    "siteUrl": "https://www.craftui.space",
    "originUrl": "https://www.craftui.space/docs/blocks/agent-inbox",
    "status": "collected",
    "description": "源自 craftui.space 的 Agent Inbox 业务区块，页面级布局与真实数据密度，可直接作为后台模块落地。",
    "tags": ["craftui","Agent","Block"],
    "componentKey": "craftui-agent-inbox-demo"
  },
  {
    "id": "craftui-agent-run",
    "name": "Agent Run",
    "nameCn": "Agent Run · craftui.space",
    "category": "block",
    "siteId": "craftui",
    "siteName": "craftui.space",
    "siteUrl": "https://www.craftui.space",
    "originUrl": "https://www.craftui.space/docs/blocks/agent-run",
    "status": "collected",
    "description": "源自 craftui.space 的 Agent Run 业务区块，页面级布局与真实数据密度，可直接作为后台模块落地。",
    "tags": ["craftui","Agent","Block"],
    "componentKey": "craftui-agent-run-demo"
  },
  {
    "id": "craftui-ai-analyst",
    "name": "Ai Analyst",
    "nameCn": "Ai Analyst · craftui.space",
    "category": "block",
    "siteId": "craftui",
    "siteName": "craftui.space",
    "siteUrl": "https://www.craftui.space",
    "originUrl": "https://www.craftui.space/docs/blocks/ai-analyst",
    "status": "collected",
    "description": "源自 craftui.space 的 Ai Analyst 业务区块，页面级布局与真实数据密度，可直接作为后台模块落地。",
    "tags": ["craftui","Ai","Block"],
    "componentKey": "craftui-ai-analyst-demo"
  },
  {
    "id": "craftui-ai-chat",
    "name": "Ai Chat",
    "nameCn": "Ai Chat · craftui.space",
    "category": "block",
    "siteId": "craftui",
    "siteName": "craftui.space",
    "siteUrl": "https://www.craftui.space",
    "originUrl": "https://www.craftui.space/docs/blocks/ai-chat",
    "status": "collected",
    "description": "源自 craftui.space 的 Ai Chat 业务区块，页面级布局与真实数据密度，可直接作为后台模块落地。",
    "tags": ["craftui","Ai","Block"],
    "componentKey": "craftui-ai-chat-demo"
  },
  {
    "id": "craftui-api-keys",
    "name": "Api Keys",
    "nameCn": "Api Keys · craftui.space",
    "category": "block",
    "siteId": "craftui",
    "siteName": "craftui.space",
    "siteUrl": "https://www.craftui.space",
    "originUrl": "https://www.craftui.space/docs/blocks/api-keys",
    "status": "collected",
    "description": "源自 craftui.space 的 Api Keys 业务区块，页面级布局与真实数据密度，可直接作为后台模块落地。",
    "tags": ["craftui","Api","Block"],
    "componentKey": "craftui-api-keys-demo"
  },
  {
    "id": "craftui-arc-carousel",
    "name": "Arc Carousel",
    "nameCn": "Arc Carousel · craftui.space",
    "category": "block",
    "siteId": "craftui",
    "siteName": "craftui.space",
    "siteUrl": "https://www.craftui.space",
    "originUrl": "https://www.craftui.space/docs/blocks/arc-carousel",
    "status": "collected",
    "description": "源自 craftui.space 的 Arc Carousel 业务区块，页面级布局与真实数据密度，可直接作为后台模块落地。",
    "tags": ["craftui","Arc","Block"],
    "componentKey": "craftui-arc-carousel-demo"
  },
  {
    "id": "craftui-billing-settings",
    "name": "Billing Settings",
    "nameCn": "Billing Settings · craftui.space",
    "category": "block",
    "siteId": "craftui",
    "siteName": "craftui.space",
    "siteUrl": "https://www.craftui.space",
    "originUrl": "https://www.craftui.space/docs/blocks/billing-settings",
    "status": "collected",
    "description": "源自 craftui.space 的 Billing Settings 业务区块，页面级布局与真实数据密度，可直接作为后台模块落地。",
    "tags": ["craftui","Billing","Block"],
    "componentKey": "craftui-billing-settings-demo"
  },
  {
    "id": "craftui-cited-answer",
    "name": "Cited Answer",
    "nameCn": "Cited Answer · craftui.space",
    "category": "block",
    "siteId": "craftui",
    "siteName": "craftui.space",
    "siteUrl": "https://www.craftui.space",
    "originUrl": "https://www.craftui.space/docs/blocks/cited-answer",
    "status": "collected",
    "description": "源自 craftui.space 的 Cited Answer 业务区块，页面级布局与真实数据密度，可直接作为后台模块落地。",
    "tags": ["craftui","Cited","Block"],
    "componentKey": "craftui-cited-answer-demo"
  },
  {
    "id": "craftui-collapsible-sidebar",
    "name": "Collapsible Sidebar",
    "nameCn": "Collapsible Sidebar · craftui.space",
    "category": "block",
    "siteId": "craftui",
    "siteName": "craftui.space",
    "siteUrl": "https://www.craftui.space",
    "originUrl": "https://www.craftui.space/docs/blocks/collapsible-sidebar",
    "status": "collected",
    "description": "源自 craftui.space 的 Collapsible Sidebar 业务区块，页面级布局与真实数据密度，可直接作为后台模块落地。",
    "tags": ["craftui","Collapsible","Block"],
    "componentKey": "craftui-collapsible-sidebar-demo"
  },
  {
    "id": "craftui-drill-sidebar",
    "name": "Drill Sidebar",
    "nameCn": "Drill Sidebar · craftui.space",
    "category": "block",
    "siteId": "craftui",
    "siteName": "craftui.space",
    "siteUrl": "https://www.craftui.space",
    "originUrl": "https://www.craftui.space/docs/blocks/drill-sidebar",
    "status": "collected",
    "description": "源自 craftui.space 的 Drill Sidebar 业务区块，页面级布局与真实数据密度，可直接作为后台模块落地。",
    "tags": ["craftui","Drill","Block"],
    "componentKey": "craftui-drill-sidebar-demo"
  },
  {
    "id": "craftui-flat-sidebar",
    "name": "Flat Sidebar",
    "nameCn": "Flat Sidebar · craftui.space",
    "category": "block",
    "siteId": "craftui",
    "siteName": "craftui.space",
    "siteUrl": "https://www.craftui.space",
    "originUrl": "https://www.craftui.space/docs/blocks/flat-sidebar",
    "status": "collected",
    "description": "源自 craftui.space 的 Flat Sidebar 业务区块，页面级布局与真实数据密度，可直接作为后台模块落地。",
    "tags": ["craftui","Flat","Block"],
    "componentKey": "craftui-flat-sidebar-demo"
  },
  {
    "id": "craftui-image-sphere",
    "name": "Image Sphere",
    "nameCn": "Image Sphere · craftui.space",
    "category": "block",
    "siteId": "craftui",
    "siteName": "craftui.space",
    "siteUrl": "https://www.craftui.space",
    "originUrl": "https://www.craftui.space/docs/blocks/image-sphere",
    "status": "collected",
    "description": "源自 craftui.space 的 Image Sphere 业务区块，页面级布局与真实数据密度，可直接作为后台模块落地。",
    "tags": ["craftui","Image","Block"],
    "componentKey": "craftui-image-sphere-demo"
  },
  {
    "id": "craftui-inset-sidebar",
    "name": "Inset Sidebar",
    "nameCn": "Inset Sidebar · craftui.space",
    "category": "block",
    "siteId": "craftui",
    "siteName": "craftui.space",
    "siteUrl": "https://www.craftui.space",
    "originUrl": "https://www.craftui.space/docs/blocks/inset-sidebar",
    "status": "collected",
    "description": "源自 craftui.space 的 Inset Sidebar 业务区块，页面级布局与真实数据密度，可直接作为后台模块落地。",
    "tags": ["craftui","Inset","Block"],
    "componentKey": "craftui-inset-sidebar-demo"
  },
  {
    "id": "craftui-mosaic-card",
    "name": "Mosaic Card",
    "nameCn": "Mosaic Card · craftui.space",
    "category": "block",
    "siteId": "craftui",
    "siteName": "craftui.space",
    "siteUrl": "https://www.craftui.space",
    "originUrl": "https://www.craftui.space/docs/blocks/mosaic-card",
    "status": "collected",
    "description": "源自 craftui.space 的 Mosaic Card 业务区块，页面级布局与真实数据密度，可直接作为后台模块落地。",
    "tags": ["craftui","Mosaic","Block"],
    "componentKey": "craftui-mosaic-card-demo"
  },
  {
    "id": "craftui-mrr-movements",
    "name": "Mrr Movements",
    "nameCn": "Mrr Movements · craftui.space",
    "category": "block",
    "siteId": "craftui",
    "siteName": "craftui.space",
    "siteUrl": "https://www.craftui.space",
    "originUrl": "https://www.craftui.space/docs/blocks/mrr-movements",
    "status": "collected",
    "description": "源自 craftui.space 的 Mrr Movements 业务区块，页面级布局与真实数据密度，可直接作为后台模块落地。",
    "tags": ["craftui","Mrr","Block"],
    "componentKey": "craftui-mrr-movements-demo"
  },
  {
    "id": "prestigeui-add-to-cart",
    "name": "Add To Cart",
    "nameCn": "Add To Cart · prestigeui.com",
    "category": "component",
    "siteId": "prestigeui",
    "siteName": "prestigeui.com",
    "siteUrl": "https://prestigeui.com",
    "originUrl": "https://prestigeui.com/components/add-to-cart",
    "status": "collected",
    "description": "源自 prestigeui.com 的 Add To Cart 组件，已适配 React + Tailwind，支持卡片内原地交互预览。",
    "tags": ["prestigeui","Add","Component"],
    "componentKey": "prestigeui-add-to-cart-demo"
  },
  {
    "id": "prestigeui-agent-build",
    "name": "Agent Build",
    "nameCn": "Agent Build · prestigeui.com",
    "category": "component",
    "siteId": "prestigeui",
    "siteName": "prestigeui.com",
    "siteUrl": "https://prestigeui.com",
    "originUrl": "https://prestigeui.com/components/agent-build",
    "status": "collected",
    "description": "源自 prestigeui.com 的 Agent Build 组件，已适配 React + Tailwind，支持卡片内原地交互预览。",
    "tags": ["prestigeui","Agent","Component"],
    "componentKey": "prestigeui-agent-build-demo"
  },
  {
    "id": "prestigeui-area-chart",
    "name": "Area Chart",
    "nameCn": "Area Chart · prestigeui.com",
    "category": "component",
    "siteId": "prestigeui",
    "siteName": "prestigeui.com",
    "siteUrl": "https://prestigeui.com",
    "originUrl": "https://prestigeui.com/components/area-chart",
    "status": "collected",
    "description": "源自 prestigeui.com 的 Area Chart 组件，已适配 React + Tailwind，支持卡片内原地交互预览。",
    "tags": ["prestigeui","Area","Component"],
    "componentKey": "prestigeui-area-chart-demo"
  },
  {
    "id": "prestigeui-article-card",
    "name": "Article Card",
    "nameCn": "Article Card · prestigeui.com",
    "category": "component",
    "siteId": "prestigeui",
    "siteName": "prestigeui.com",
    "siteUrl": "https://prestigeui.com",
    "originUrl": "https://prestigeui.com/components/article-card",
    "status": "collected",
    "description": "源自 prestigeui.com 的 Article Card 组件，已适配 React + Tailwind，支持卡片内原地交互预览。",
    "tags": ["prestigeui","Article","Component"],
    "componentKey": "prestigeui-article-card-demo"
  },
  {
    "id": "prestigeui-async-button",
    "name": "Async Button",
    "nameCn": "Async Button · prestigeui.com",
    "category": "component",
    "siteId": "prestigeui",
    "siteName": "prestigeui.com",
    "siteUrl": "https://prestigeui.com",
    "originUrl": "https://prestigeui.com/components/async-button",
    "status": "collected",
    "description": "源自 prestigeui.com 的 Async Button 组件，已适配 React + Tailwind，支持卡片内原地交互预览。",
    "tags": ["prestigeui","Async","Component"],
    "componentKey": "prestigeui-async-button-demo"
  },
  {
    "id": "prestigeui-avatar-cropper",
    "name": "Avatar Cropper",
    "nameCn": "Avatar Cropper · prestigeui.com",
    "category": "component",
    "siteId": "prestigeui",
    "siteName": "prestigeui.com",
    "siteUrl": "https://prestigeui.com",
    "originUrl": "https://prestigeui.com/components/avatar-cropper",
    "status": "collected",
    "description": "源自 prestigeui.com 的 Avatar Cropper 组件，已适配 React + Tailwind，支持卡片内原地交互预览。",
    "tags": ["prestigeui","Avatar","Component"],
    "componentKey": "prestigeui-avatar-cropper-demo"
  },
  {
    "id": "prestigeui-bar-chart",
    "name": "Bar Chart",
    "nameCn": "Bar Chart · prestigeui.com",
    "category": "component",
    "siteId": "prestigeui",
    "siteName": "prestigeui.com",
    "siteUrl": "https://prestigeui.com",
    "originUrl": "https://prestigeui.com/components/bar-chart",
    "status": "collected",
    "description": "源自 prestigeui.com 的 Bar Chart 组件，已适配 React + Tailwind，支持卡片内原地交互预览。",
    "tags": ["prestigeui","Bar","Component"],
    "componentKey": "prestigeui-bar-chart-demo"
  },
  {
    "id": "prestigeui-buttons",
    "name": "Buttons",
    "nameCn": "Buttons · prestigeui.com",
    "category": "component",
    "siteId": "prestigeui",
    "siteName": "prestigeui.com",
    "siteUrl": "https://prestigeui.com",
    "originUrl": "https://prestigeui.com/components/buttons",
    "status": "collected",
    "description": "源自 prestigeui.com 的 Buttons 组件，已适配 React + Tailwind，支持卡片内原地交互预览。",
    "tags": ["prestigeui","Buttons","Component"],
    "componentKey": "prestigeui-buttons-demo"
  },
  {
    "id": "prestigeui-calendar-heatmap",
    "name": "Calendar Heatmap",
    "nameCn": "Calendar Heatmap · prestigeui.com",
    "category": "component",
    "siteId": "prestigeui",
    "siteName": "prestigeui.com",
    "siteUrl": "https://prestigeui.com",
    "originUrl": "https://prestigeui.com/components/calendar-heatmap",
    "status": "collected",
    "description": "源自 prestigeui.com 的 Calendar Heatmap 组件，已适配 React + Tailwind，支持卡片内原地交互预览。",
    "tags": ["prestigeui","Calendar","Component"],
    "componentKey": "prestigeui-calendar-heatmap-demo"
  },
  {
    "id": "prestigeui-candlestick-chart",
    "name": "Candlestick Chart",
    "nameCn": "Candlestick Chart · prestigeui.com",
    "category": "component",
    "siteId": "prestigeui",
    "siteName": "prestigeui.com",
    "siteUrl": "https://prestigeui.com",
    "originUrl": "https://prestigeui.com/components/candlestick-chart",
    "status": "collected",
    "description": "源自 prestigeui.com 的 Candlestick Chart 组件，已适配 React + Tailwind，支持卡片内原地交互预览。",
    "tags": ["prestigeui","Candlestick","Component"],
    "componentKey": "prestigeui-candlestick-chart-demo"
  },
  {
    "id": "prestigeui-cards",
    "name": "Cards",
    "nameCn": "Cards · prestigeui.com",
    "category": "component",
    "siteId": "prestigeui",
    "siteName": "prestigeui.com",
    "siteUrl": "https://prestigeui.com",
    "originUrl": "https://prestigeui.com/components/cards",
    "status": "collected",
    "description": "源自 prestigeui.com 的 Cards 组件，已适配 React + Tailwind，支持卡片内原地交互预览。",
    "tags": ["prestigeui","Cards","Component"],
    "componentKey": "prestigeui-cards-demo"
  },
  {
    "id": "prestigeui-charts",
    "name": "Charts",
    "nameCn": "Charts · prestigeui.com",
    "category": "component",
    "siteId": "prestigeui",
    "siteName": "prestigeui.com",
    "siteUrl": "https://prestigeui.com",
    "originUrl": "https://prestigeui.com/components/charts",
    "status": "collected",
    "description": "源自 prestigeui.com 的 Charts 组件，已适配 React + Tailwind，支持卡片内原地交互预览。",
    "tags": ["prestigeui","Charts","Component"],
    "componentKey": "prestigeui-charts-demo"
  },
  {
    "id": "prestigeui-compare-card",
    "name": "Compare Card",
    "nameCn": "Compare Card · prestigeui.com",
    "category": "component",
    "siteId": "prestigeui",
    "siteName": "prestigeui.com",
    "siteUrl": "https://prestigeui.com",
    "originUrl": "https://prestigeui.com/components/compare-card",
    "status": "collected",
    "description": "源自 prestigeui.com 的 Compare Card 组件，已适配 React + Tailwind，支持卡片内原地交互预览。",
    "tags": ["prestigeui","Compare","Component"],
    "componentKey": "prestigeui-compare-card-demo"
  },
  {
    "id": "prestigeui-contact-card",
    "name": "Contact Card",
    "nameCn": "Contact Card · prestigeui.com",
    "category": "component",
    "siteId": "prestigeui",
    "siteName": "prestigeui.com",
    "siteUrl": "https://prestigeui.com",
    "originUrl": "https://prestigeui.com/components/contact-card",
    "status": "collected",
    "description": "源自 prestigeui.com 的 Contact Card 组件，已适配 React + Tailwind，支持卡片内原地交互预览。",
    "tags": ["prestigeui","Contact","Component"],
    "componentKey": "prestigeui-contact-card-demo"
  },
  {
    "id": "prestigeui-copy-button",
    "name": "Copy Button",
    "nameCn": "Copy Button · prestigeui.com",
    "category": "component",
    "siteId": "prestigeui",
    "siteName": "prestigeui.com",
    "siteUrl": "https://prestigeui.com",
    "originUrl": "https://prestigeui.com/components/copy-button",
    "status": "collected",
    "description": "源自 prestigeui.com 的 Copy Button 组件，已适配 React + Tailwind，支持卡片内原地交互预览。",
    "tags": ["prestigeui","Copy","Component"],
    "componentKey": "prestigeui-copy-button-demo"
  },
  {
    "id": "prestigeui-csv-import",
    "name": "Csv Import",
    "nameCn": "Csv Import · prestigeui.com",
    "category": "component",
    "siteId": "prestigeui",
    "siteName": "prestigeui.com",
    "siteUrl": "https://prestigeui.com",
    "originUrl": "https://prestigeui.com/components/csv-import",
    "status": "collected",
    "description": "源自 prestigeui.com 的 Csv Import 组件，已适配 React + Tailwind，支持卡片内原地交互预览。",
    "tags": ["prestigeui","Csv","Component"],
    "componentKey": "prestigeui-csv-import-demo"
  },
  {
    "id": "designme-action-cards",
    "name": "Action Cards",
    "nameCn": "Action Cards · designme.dev",
    "category": "component",
    "siteId": "designme",
    "siteName": "designme.dev",
    "siteUrl": "https://designme.dev",
    "originUrl": "https://designme.dev/components/action-cards",
    "status": "collected",
    "description": "源自 designme.dev 的 Action Cards 组件，已适配 React + Tailwind，支持卡片内原地交互预览。",
    "tags": ["designme","Action","Component"],
    "componentKey": "designme-action-cards-demo"
  },
  {
    "id": "designme-agent-run-timeline",
    "name": "Agent Run Timeline",
    "nameCn": "Agent Run Timeline · designme.dev",
    "category": "component",
    "siteId": "designme",
    "siteName": "designme.dev",
    "siteUrl": "https://designme.dev",
    "originUrl": "https://designme.dev/components/agent-run-timeline",
    "status": "collected",
    "description": "源自 designme.dev 的 Agent Run Timeline 组件，已适配 React + Tailwind，支持卡片内原地交互预览。",
    "tags": ["designme","Agent","Component"],
    "componentKey": "designme-agent-run-timeline-demo"
  },
  {
    "id": "designme-answer-action-bar",
    "name": "Answer Action Bar",
    "nameCn": "Answer Action Bar · designme.dev",
    "category": "component",
    "siteId": "designme",
    "siteName": "designme.dev",
    "siteUrl": "https://designme.dev",
    "originUrl": "https://designme.dev/components/answer-action-bar",
    "status": "collected",
    "description": "源自 designme.dev 的 Answer Action Bar 组件，已适配 React + Tailwind，支持卡片内原地交互预览。",
    "tags": ["designme","Answer","Component"],
    "componentKey": "designme-answer-action-bar-demo"
  },
  {
    "id": "designme-approval-queue",
    "name": "Approval Queue",
    "nameCn": "Approval Queue · designme.dev",
    "category": "component",
    "siteId": "designme",
    "siteName": "designme.dev",
    "siteUrl": "https://designme.dev",
    "originUrl": "https://designme.dev/components/approval-queue",
    "status": "collected",
    "description": "源自 designme.dev 的 Approval Queue 组件，已适配 React + Tailwind，支持卡片内原地交互预览。",
    "tags": ["designme","Approval","Component"],
    "componentKey": "designme-approval-queue-demo"
  },
  {
    "id": "designme-attachment-tray",
    "name": "Attachment Tray",
    "nameCn": "Attachment Tray · designme.dev",
    "category": "component",
    "siteId": "designme",
    "siteName": "designme.dev",
    "siteUrl": "https://designme.dev",
    "originUrl": "https://designme.dev/components/attachment-tray",
    "status": "collected",
    "description": "源自 designme.dev 的 Attachment Tray 组件，已适配 React + Tailwind，支持卡片内原地交互预览。",
    "tags": ["designme","Attachment","Component"],
    "componentKey": "designme-attachment-tray-demo"
  },
  {
    "id": "designme-banner",
    "name": "Banner",
    "nameCn": "Banner · designme.dev",
    "category": "component",
    "siteId": "designme",
    "siteName": "designme.dev",
    "siteUrl": "https://designme.dev",
    "originUrl": "https://designme.dev/components/banner",
    "status": "collected",
    "description": "源自 designme.dev 的 Banner 组件，已适配 React + Tailwind，支持卡片内原地交互预览。",
    "tags": ["designme","Banner","Component"],
    "componentKey": "designme-banner-demo"
  },
  {
    "id": "designme-citation-hover-card",
    "name": "Citation Hover Card",
    "nameCn": "Citation Hover Card · designme.dev",
    "category": "component",
    "siteId": "designme",
    "siteName": "designme.dev",
    "siteUrl": "https://designme.dev",
    "originUrl": "https://designme.dev/components/citation-hover-card",
    "status": "collected",
    "description": "源自 designme.dev 的 Citation Hover Card 组件，已适配 React + Tailwind，支持卡片内原地交互预览。",
    "tags": ["designme","Citation","Component"],
    "componentKey": "designme-citation-hover-card-demo"
  },
  {
    "id": "designme-command-palette",
    "name": "Command Palette",
    "nameCn": "Command Palette · designme.dev",
    "category": "component",
    "siteId": "designme",
    "siteName": "designme.dev",
    "siteUrl": "https://designme.dev",
    "originUrl": "https://designme.dev/components/command-palette",
    "status": "collected",
    "description": "源自 designme.dev 的 Command Palette 组件，已适配 React + Tailwind，支持卡片内原地交互预览。",
    "tags": ["designme","Command","Component"],
    "componentKey": "designme-command-palette-demo"
  },
  {
    "id": "designme-comments",
    "name": "Comments",
    "nameCn": "Comments · designme.dev",
    "category": "component",
    "siteId": "designme",
    "siteName": "designme.dev",
    "siteUrl": "https://designme.dev",
    "originUrl": "https://designme.dev/components/comments",
    "status": "collected",
    "description": "源自 designme.dev 的 Comments 组件，已适配 React + Tailwind，支持卡片内原地交互预览。",
    "tags": ["designme","Comments","Component"],
    "componentKey": "designme-comments-demo"
  },
  {
    "id": "designme-composer",
    "name": "Composer",
    "nameCn": "Composer · designme.dev",
    "category": "component",
    "siteId": "designme",
    "siteName": "designme.dev",
    "siteUrl": "https://designme.dev",
    "originUrl": "https://designme.dev/components/composer",
    "status": "collected",
    "description": "源自 designme.dev 的 Composer 组件，已适配 React + Tailwind，支持卡片内原地交互预览。",
    "tags": ["designme","Composer","Component"],
    "componentKey": "designme-composer-demo"
  },
  {
    "id": "designme-context-menu",
    "name": "Context Menu",
    "nameCn": "Context Menu · designme.dev",
    "category": "component",
    "siteId": "designme",
    "siteName": "designme.dev",
    "siteUrl": "https://designme.dev",
    "originUrl": "https://designme.dev/components/context-menu",
    "status": "collected",
    "description": "源自 designme.dev 的 Context Menu 组件，已适配 React + Tailwind，支持卡片内原地交互预览。",
    "tags": ["designme","Context","Component"],
    "componentKey": "designme-context-menu-demo"
  },
  {
    "id": "designme-context-meter",
    "name": "Context Meter",
    "nameCn": "Context Meter · designme.dev",
    "category": "component",
    "siteId": "designme",
    "siteName": "designme.dev",
    "siteUrl": "https://designme.dev",
    "originUrl": "https://designme.dev/components/context-meter",
    "status": "collected",
    "description": "源自 designme.dev 的 Context Meter 组件，已适配 React + Tailwind，支持卡片内原地交互预览。",
    "tags": ["designme","Context","Component"],
    "componentKey": "designme-context-meter-demo"
  },
  {
    "id": "designme-date-picker",
    "name": "Date Picker",
    "nameCn": "Date Picker · designme.dev",
    "category": "component",
    "siteId": "designme",
    "siteName": "designme.dev",
    "siteUrl": "https://designme.dev",
    "originUrl": "https://designme.dev/components/date-picker",
    "status": "collected",
    "description": "源自 designme.dev 的 Date Picker 组件，已适配 React + Tailwind，支持卡片内原地交互预览。",
    "tags": ["designme","Date","Component"],
    "componentKey": "designme-date-picker-demo"
  },
  {
    "id": "designme-decision-prompt",
    "name": "Decision Prompt",
    "nameCn": "Decision Prompt · designme.dev",
    "category": "component",
    "siteId": "designme",
    "siteName": "designme.dev",
    "siteUrl": "https://designme.dev",
    "originUrl": "https://designme.dev/components/decision-prompt",
    "status": "collected",
    "description": "源自 designme.dev 的 Decision Prompt 组件，已适配 React + Tailwind，支持卡片内原地交互预览。",
    "tags": ["designme","Decision","Component"],
    "componentKey": "designme-decision-prompt-demo"
  },
  {
    "id": "designme-delegation-tree",
    "name": "Delegation Tree",
    "nameCn": "Delegation Tree · designme.dev",
    "category": "component",
    "siteId": "designme",
    "siteName": "designme.dev",
    "siteUrl": "https://designme.dev",
    "originUrl": "https://designme.dev/components/delegation-tree",
    "status": "collected",
    "description": "源自 designme.dev 的 Delegation Tree 组件，已适配 React + Tailwind，支持卡片内原地交互预览。",
    "tags": ["designme","Delegation","Component"],
    "componentKey": "designme-delegation-tree-demo"
  },
  {
    "id": "designme-event-calendar",
    "name": "Event Calendar",
    "nameCn": "Event Calendar · designme.dev",
    "category": "component",
    "siteId": "designme",
    "siteName": "designme.dev",
    "siteUrl": "https://designme.dev",
    "originUrl": "https://designme.dev/components/event-calendar",
    "status": "collected",
    "description": "源自 designme.dev 的 Event Calendar 组件，已适配 React + Tailwind，支持卡片内原地交互预览。",
    "tags": ["designme","Event","Component"],
    "componentKey": "designme-event-calendar-demo"
  },
  {
    "id": "masterui-accordion",
    "name": "Accordion",
    "nameCn": "Accordion · ui.master.co",
    "category": "component",
    "siteId": "masterui",
    "siteName": "ui.master.co",
    "siteUrl": "https://ui.master.co",
    "originUrl": "https://ui.master.co/components/accordion",
    "status": "collected",
    "description": "源自 ui.master.co 的 Accordion 组件，已适配 React + Tailwind，支持卡片内原地交互预览。",
    "tags": ["masterui","Accordion","Component"],
    "componentKey": "masterui-accordion-demo"
  },
  {
    "id": "masterui-alert",
    "name": "Alert",
    "nameCn": "Alert · ui.master.co",
    "category": "component",
    "siteId": "masterui",
    "siteName": "ui.master.co",
    "siteUrl": "https://ui.master.co",
    "originUrl": "https://ui.master.co/components/alert",
    "status": "collected",
    "description": "源自 ui.master.co 的 Alert 组件，已适配 React + Tailwind，支持卡片内原地交互预览。",
    "tags": ["masterui","Alert","Component"],
    "componentKey": "masterui-alert-demo"
  },
  {
    "id": "masterui-arrangements",
    "name": "Arrangements",
    "nameCn": "Arrangements · ui.master.co",
    "category": "component",
    "siteId": "masterui",
    "siteName": "ui.master.co",
    "siteUrl": "https://ui.master.co",
    "originUrl": "https://ui.master.co/components/arrangements",
    "status": "collected",
    "description": "源自 ui.master.co 的 Arrangements 组件，已适配 React + Tailwind，支持卡片内原地交互预览。",
    "tags": ["masterui","Arrangements","Component"],
    "componentKey": "masterui-arrangements-demo"
  },
  {
    "id": "masterui-auto-grid",
    "name": "Auto Grid",
    "nameCn": "Auto Grid · ui.master.co",
    "category": "component",
    "siteId": "masterui",
    "siteName": "ui.master.co",
    "siteUrl": "https://ui.master.co",
    "originUrl": "https://ui.master.co/components/auto-grid",
    "status": "collected",
    "description": "源自 ui.master.co 的 Auto Grid 组件，已适配 React + Tailwind，支持卡片内原地交互预览。",
    "tags": ["masterui","Auto","Component"],
    "componentKey": "masterui-auto-grid-demo"
  },
  {
    "id": "masterui-avatar",
    "name": "Avatar",
    "nameCn": "Avatar · ui.master.co",
    "category": "component",
    "siteId": "masterui",
    "siteName": "ui.master.co",
    "siteUrl": "https://ui.master.co",
    "originUrl": "https://ui.master.co/components/avatar",
    "status": "collected",
    "description": "源自 ui.master.co 的 Avatar 组件，已适配 React + Tailwind，支持卡片内原地交互预览。",
    "tags": ["masterui","Avatar","Component"],
    "componentKey": "masterui-avatar-demo"
  },
  {
    "id": "masterui-badge",
    "name": "Badge",
    "nameCn": "Badge · ui.master.co",
    "category": "component",
    "siteId": "masterui",
    "siteName": "ui.master.co",
    "siteUrl": "https://ui.master.co",
    "originUrl": "https://ui.master.co/components/badge",
    "status": "collected",
    "description": "源自 ui.master.co 的 Badge 组件，已适配 React + Tailwind，支持卡片内原地交互预览。",
    "tags": ["masterui","Badge","Component"],
    "componentKey": "masterui-badge-demo"
  },
  {
    "id": "masterui-banner",
    "name": "Banner",
    "nameCn": "Banner · ui.master.co",
    "category": "component",
    "siteId": "masterui",
    "siteName": "ui.master.co",
    "siteUrl": "https://ui.master.co",
    "originUrl": "https://ui.master.co/components/banner",
    "status": "collected",
    "description": "源自 ui.master.co 的 Banner 组件，已适配 React + Tailwind，支持卡片内原地交互预览。",
    "tags": ["masterui","Banner","Component"],
    "componentKey": "masterui-banner-demo"
  },
  {
    "id": "masterui-bento",
    "name": "Bento",
    "nameCn": "Bento · ui.master.co",
    "category": "component",
    "siteId": "masterui",
    "siteName": "ui.master.co",
    "siteUrl": "https://ui.master.co",
    "originUrl": "https://ui.master.co/components/bento",
    "status": "collected",
    "description": "源自 ui.master.co 的 Bento 组件，已适配 React + Tailwind，支持卡片内原地交互预览。",
    "tags": ["masterui","Bento","Component"],
    "componentKey": "masterui-bento-demo"
  },
  {
    "id": "masterui-breadcrumb",
    "name": "Breadcrumb",
    "nameCn": "Breadcrumb · ui.master.co",
    "category": "component",
    "siteId": "masterui",
    "siteName": "ui.master.co",
    "siteUrl": "https://ui.master.co",
    "originUrl": "https://ui.master.co/components/breadcrumb",
    "status": "collected",
    "description": "源自 ui.master.co 的 Breadcrumb 组件，已适配 React + Tailwind，支持卡片内原地交互预览。",
    "tags": ["masterui","Breadcrumb","Component"],
    "componentKey": "masterui-breadcrumb-demo"
  },
  {
    "id": "masterui-breakdown",
    "name": "Breakdown",
    "nameCn": "Breakdown · ui.master.co",
    "category": "component",
    "siteId": "masterui",
    "siteName": "ui.master.co",
    "siteUrl": "https://ui.master.co",
    "originUrl": "https://ui.master.co/components/breakdown",
    "status": "collected",
    "description": "源自 ui.master.co 的 Breakdown 组件，已适配 React + Tailwind，支持卡片内原地交互预览。",
    "tags": ["masterui","Breakdown","Component"],
    "componentKey": "masterui-breakdown-demo"
  },
  {
    "id": "masterui-breakout",
    "name": "Breakout",
    "nameCn": "Breakout · ui.master.co",
    "category": "component",
    "siteId": "masterui",
    "siteName": "ui.master.co",
    "siteUrl": "https://ui.master.co",
    "originUrl": "https://ui.master.co/components/breakout",
    "status": "collected",
    "description": "源自 ui.master.co 的 Breakout 组件，已适配 React + Tailwind，支持卡片内原地交互预览。",
    "tags": ["masterui","Breakout","Component"],
    "componentKey": "masterui-breakout-demo"
  },
  {
    "id": "masterui-bullets",
    "name": "Bullets",
    "nameCn": "Bullets · ui.master.co",
    "category": "component",
    "siteId": "masterui",
    "siteName": "ui.master.co",
    "siteUrl": "https://ui.master.co",
    "originUrl": "https://ui.master.co/components/bullets",
    "status": "collected",
    "description": "源自 ui.master.co 的 Bullets 组件，已适配 React + Tailwind，支持卡片内原地交互预览。",
    "tags": ["masterui","Bullets","Component"],
    "componentKey": "masterui-bullets-demo"
  },
  {
    "id": "masterui-busy",
    "name": "Busy",
    "nameCn": "Busy · ui.master.co",
    "category": "component",
    "siteId": "masterui",
    "siteName": "ui.master.co",
    "siteUrl": "https://ui.master.co",
    "originUrl": "https://ui.master.co/components/busy",
    "status": "collected",
    "description": "源自 ui.master.co 的 Busy 组件，已适配 React + Tailwind，支持卡片内原地交互预览。",
    "tags": ["masterui","Busy","Component"],
    "componentKey": "masterui-busy-demo"
  },
  {
    "id": "masterui-button",
    "name": "Button",
    "nameCn": "Button · ui.master.co",
    "category": "component",
    "siteId": "masterui",
    "siteName": "ui.master.co",
    "siteUrl": "https://ui.master.co",
    "originUrl": "https://ui.master.co/components/button",
    "status": "collected",
    "description": "源自 ui.master.co 的 Button 组件，已适配 React + Tailwind，支持卡片内原地交互预览。",
    "tags": ["masterui","Button","Component"],
    "componentKey": "masterui-button-demo"
  },
  {
    "id": "masterui-calendar",
    "name": "Calendar",
    "nameCn": "Calendar · ui.master.co",
    "category": "component",
    "siteId": "masterui",
    "siteName": "ui.master.co",
    "siteUrl": "https://ui.master.co",
    "originUrl": "https://ui.master.co/components/calendar",
    "status": "collected",
    "description": "源自 ui.master.co 的 Calendar 组件，已适配 React + Tailwind，支持卡片内原地交互预览。",
    "tags": ["masterui","Calendar","Component"],
    "componentKey": "masterui-calendar-demo"
  },
  {
    "id": "masterui-card",
    "name": "Card",
    "nameCn": "Card · ui.master.co",
    "category": "component",
    "siteId": "masterui",
    "siteName": "ui.master.co",
    "siteUrl": "https://ui.master.co",
    "originUrl": "https://ui.master.co/components/card",
    "status": "collected",
    "description": "源自 ui.master.co 的 Card 组件，已适配 React + Tailwind，支持卡片内原地交互预览。",
    "tags": ["masterui","Card","Component"],
    "componentKey": "masterui-card-demo"
  },
  {
    "id": "mintlify-accordion",
    "name": "Accordion",
    "nameCn": "Accordion · mintlify.design",
    "category": "component",
    "siteId": "mintlify",
    "siteName": "mintlify.design",
    "siteUrl": "https://www.mintlify.design",
    "originUrl": "https://www.mintlify.design/components/accordion",
    "status": "collected",
    "description": "源自 mintlify.design 的 Accordion 组件，已适配 React + Tailwind，支持卡片内原地交互预览。",
    "tags": ["mintlify","Accordion","Component"],
    "componentKey": "mintlify-accordion-demo"
  },
  {
    "id": "mintlify-alert",
    "name": "Alert",
    "nameCn": "Alert · mintlify.design",
    "category": "component",
    "siteId": "mintlify",
    "siteName": "mintlify.design",
    "siteUrl": "https://www.mintlify.design",
    "originUrl": "https://www.mintlify.design/components/alert",
    "status": "collected",
    "description": "源自 mintlify.design 的 Alert 组件，已适配 React + Tailwind，支持卡片内原地交互预览。",
    "tags": ["mintlify","Alert","Component"],
    "componentKey": "mintlify-alert-demo"
  },
  {
    "id": "mintlify-alert-dialog",
    "name": "Alert Dialog",
    "nameCn": "Alert Dialog · mintlify.design",
    "category": "component",
    "siteId": "mintlify",
    "siteName": "mintlify.design",
    "siteUrl": "https://www.mintlify.design",
    "originUrl": "https://www.mintlify.design/components/alert-dialog",
    "status": "collected",
    "description": "源自 mintlify.design 的 Alert Dialog 组件，已适配 React + Tailwind，支持卡片内原地交互预览。",
    "tags": ["mintlify","Alert","Component"],
    "componentKey": "mintlify-alert-dialog-demo"
  },
  {
    "id": "mintlify-api-field",
    "name": "Api Field",
    "nameCn": "Api Field · mintlify.design",
    "category": "component",
    "siteId": "mintlify",
    "siteName": "mintlify.design",
    "siteUrl": "https://www.mintlify.design",
    "originUrl": "https://www.mintlify.design/components/api-field",
    "status": "collected",
    "description": "源自 mintlify.design 的 Api Field 组件，已适配 React + Tailwind，支持卡片内原地交互预览。",
    "tags": ["mintlify","Api","Component"],
    "componentKey": "mintlify-api-field-demo"
  },
  {
    "id": "mintlify-avatar",
    "name": "Avatar",
    "nameCn": "Avatar · mintlify.design",
    "category": "component",
    "siteId": "mintlify",
    "siteName": "mintlify.design",
    "siteUrl": "https://www.mintlify.design",
    "originUrl": "https://www.mintlify.design/components/avatar",
    "status": "collected",
    "description": "源自 mintlify.design 的 Avatar 组件，已适配 React + Tailwind，支持卡片内原地交互预览。",
    "tags": ["mintlify","Avatar","Component"],
    "componentKey": "mintlify-avatar-demo"
  },
  {
    "id": "mintlify-badge",
    "name": "Badge",
    "nameCn": "Badge · mintlify.design",
    "category": "component",
    "siteId": "mintlify",
    "siteName": "mintlify.design",
    "siteUrl": "https://www.mintlify.design",
    "originUrl": "https://www.mintlify.design/components/badge",
    "status": "collected",
    "description": "源自 mintlify.design 的 Badge 组件，已适配 React + Tailwind，支持卡片内原地交互预览。",
    "tags": ["mintlify","Badge","Component"],
    "componentKey": "mintlify-badge-demo"
  },
  {
    "id": "mintlify-button",
    "name": "Button",
    "nameCn": "Button · mintlify.design",
    "category": "component",
    "siteId": "mintlify",
    "siteName": "mintlify.design",
    "siteUrl": "https://www.mintlify.design",
    "originUrl": "https://www.mintlify.design/components/button",
    "status": "collected",
    "description": "源自 mintlify.design 的 Button 组件，已适配 React + Tailwind，支持卡片内原地交互预览。",
    "tags": ["mintlify","Button","Component"],
    "componentKey": "mintlify-button-demo"
  },
  {
    "id": "mintlify-button-group",
    "name": "Button Group",
    "nameCn": "Button Group · mintlify.design",
    "category": "component",
    "siteId": "mintlify",
    "siteName": "mintlify.design",
    "siteUrl": "https://www.mintlify.design",
    "originUrl": "https://www.mintlify.design/components/button-group",
    "status": "collected",
    "description": "源自 mintlify.design 的 Button Group 组件，已适配 React + Tailwind，支持卡片内原地交互预览。",
    "tags": ["mintlify","Button","Component"],
    "componentKey": "mintlify-button-group-demo"
  },
  {
    "id": "mintlify-card",
    "name": "Card",
    "nameCn": "Card · mintlify.design",
    "category": "component",
    "siteId": "mintlify",
    "siteName": "mintlify.design",
    "siteUrl": "https://www.mintlify.design",
    "originUrl": "https://www.mintlify.design/components/card",
    "status": "collected",
    "description": "源自 mintlify.design 的 Card 组件，已适配 React + Tailwind，支持卡片内原地交互预览。",
    "tags": ["mintlify","Card","Component"],
    "componentKey": "mintlify-card-demo"
  },
  {
    "id": "mintlify-changelog",
    "name": "Changelog",
    "nameCn": "Changelog · mintlify.design",
    "category": "component",
    "siteId": "mintlify",
    "siteName": "mintlify.design",
    "siteUrl": "https://www.mintlify.design",
    "originUrl": "https://www.mintlify.design/components/changelog",
    "status": "collected",
    "description": "源自 mintlify.design 的 Changelog 组件，已适配 React + Tailwind，支持卡片内原地交互预览。",
    "tags": ["mintlify","Changelog","Component"],
    "componentKey": "mintlify-changelog-demo"
  },
  {
    "id": "mintlify-chart",
    "name": "Chart",
    "nameCn": "Chart · mintlify.design",
    "category": "component",
    "siteId": "mintlify",
    "siteName": "mintlify.design",
    "siteUrl": "https://www.mintlify.design",
    "originUrl": "https://www.mintlify.design/components/chart",
    "status": "collected",
    "description": "源自 mintlify.design 的 Chart 组件，已适配 React + Tailwind，支持卡片内原地交互预览。",
    "tags": ["mintlify","Chart","Component"],
    "componentKey": "mintlify-chart-demo"
  },
  {
    "id": "mintlify-checkbox",
    "name": "Checkbox",
    "nameCn": "Checkbox · mintlify.design",
    "category": "component",
    "siteId": "mintlify",
    "siteName": "mintlify.design",
    "siteUrl": "https://www.mintlify.design",
    "originUrl": "https://www.mintlify.design/components/checkbox",
    "status": "collected",
    "description": "源自 mintlify.design 的 Checkbox 组件，已适配 React + Tailwind，支持卡片内原地交互预览。",
    "tags": ["mintlify","Checkbox","Component"],
    "componentKey": "mintlify-checkbox-demo"
  },
  {
    "id": "mintlify-code-block",
    "name": "Code Block",
    "nameCn": "Code Block · mintlify.design",
    "category": "component",
    "siteId": "mintlify",
    "siteName": "mintlify.design",
    "siteUrl": "https://www.mintlify.design",
    "originUrl": "https://www.mintlify.design/components/code-block",
    "status": "collected",
    "description": "源自 mintlify.design 的 Code Block 组件，已适配 React + Tailwind，支持卡片内原地交互预览。",
    "tags": ["mintlify","Code","Component"],
    "componentKey": "mintlify-code-block-demo"
  },
  {
    "id": "mintlify-collapsible",
    "name": "Collapsible",
    "nameCn": "Collapsible · mintlify.design",
    "category": "component",
    "siteId": "mintlify",
    "siteName": "mintlify.design",
    "siteUrl": "https://www.mintlify.design",
    "originUrl": "https://www.mintlify.design/components/collapsible",
    "status": "collected",
    "description": "源自 mintlify.design 的 Collapsible 组件，已适配 React + Tailwind，支持卡片内原地交互预览。",
    "tags": ["mintlify","Collapsible","Component"],
    "componentKey": "mintlify-collapsible-demo"
  },
  {
    "id": "mintlify-color-palette",
    "name": "Color Palette",
    "nameCn": "Color Palette · mintlify.design",
    "category": "component",
    "siteId": "mintlify",
    "siteName": "mintlify.design",
    "siteUrl": "https://www.mintlify.design",
    "originUrl": "https://www.mintlify.design/components/color-palette",
    "status": "collected",
    "description": "源自 mintlify.design 的 Color Palette 组件，已适配 React + Tailwind，支持卡片内原地交互预览。",
    "tags": ["mintlify","Color","Component"],
    "componentKey": "mintlify-color-palette-demo"
  },
  {
    "id": "mintlify-color-picker",
    "name": "Color Picker",
    "nameCn": "Color Picker · mintlify.design",
    "category": "component",
    "siteId": "mintlify",
    "siteName": "mintlify.design",
    "siteUrl": "https://www.mintlify.design",
    "originUrl": "https://www.mintlify.design/components/color-picker",
    "status": "collected",
    "description": "源自 mintlify.design 的 Color Picker 组件，已适配 React + Tailwind，支持卡片内原地交互预览。",
    "tags": ["mintlify","Color","Component"],
    "componentKey": "mintlify-color-picker-demo"
  },
  {
    "id": "cultui-agent-suggest-card-stack",
    "name": "Agent Suggest Card Stack",
    "nameCn": "Agent Suggest Card Stack · cult-ui.com",
    "category": "component",
    "siteId": "cultui",
    "siteName": "cult-ui.com",
    "siteUrl": "https://www.cult-ui.com",
    "originUrl": "https://www.cult-ui.com/docs/components/agent-suggest-card-stack",
    "status": "collected",
    "description": "源自 cult-ui.com 的 Agent Suggest Card Stack 组件，已适配 React + Tailwind，支持卡片内原地交互预览。",
    "tags": ["cultui","Agent","Component"],
    "componentKey": "cultui-agent-suggest-card-stack-demo"
  },
  {
    "id": "cultui-ai-blob-warp",
    "name": "Ai Blob Warp",
    "nameCn": "Ai Blob Warp · cult-ui.com",
    "category": "component",
    "siteId": "cultui",
    "siteName": "cult-ui.com",
    "siteUrl": "https://www.cult-ui.com",
    "originUrl": "https://www.cult-ui.com/docs/components/ai-blob-warp",
    "status": "collected",
    "description": "源自 cult-ui.com 的 Ai Blob Warp 组件，已适配 React + Tailwind，支持卡片内原地交互预览。",
    "tags": ["cultui","Ai","Component"],
    "componentKey": "cultui-ai-blob-warp-demo"
  },
  {
    "id": "cultui-ai-instructions",
    "name": "Ai Instructions",
    "nameCn": "Ai Instructions · cult-ui.com",
    "category": "component",
    "siteId": "cultui",
    "siteName": "cult-ui.com",
    "siteUrl": "https://www.cult-ui.com",
    "originUrl": "https://www.cult-ui.com/docs/components/ai-instructions",
    "status": "collected",
    "description": "源自 cult-ui.com 的 Ai Instructions 组件，已适配 React + Tailwind，支持卡片内原地交互预览。",
    "tags": ["cultui","Ai","Component"],
    "componentKey": "cultui-ai-instructions-demo"
  },
  {
    "id": "cultui-analytics-chart",
    "name": "Analytics Chart",
    "nameCn": "Analytics Chart · cult-ui.com",
    "category": "component",
    "siteId": "cultui",
    "siteName": "cult-ui.com",
    "siteUrl": "https://www.cult-ui.com",
    "originUrl": "https://www.cult-ui.com/docs/components/analytics-chart",
    "status": "collected",
    "description": "源自 cult-ui.com 的 Analytics Chart 组件，已适配 React + Tailwind，支持卡片内原地交互预览。",
    "tags": ["cultui","Analytics","Component"],
    "componentKey": "cultui-analytics-chart-demo"
  },
  {
    "id": "cultui-apple-iphone-17-pro",
    "name": "Apple Iphone 17 Pro",
    "nameCn": "Apple Iphone 17 Pro · cult-ui.com",
    "category": "component",
    "siteId": "cultui",
    "siteName": "cult-ui.com",
    "siteUrl": "https://www.cult-ui.com",
    "originUrl": "https://www.cult-ui.com/docs/components/apple-iphone-17-pro",
    "status": "collected",
    "description": "源自 cult-ui.com 的 Apple Iphone 17 Pro 组件，已适配 React + Tailwind，支持卡片内原地交互预览。",
    "tags": ["cultui","Apple","Component"],
    "componentKey": "cultui-apple-iphone-17-pro-demo"
  },
  {
    "id": "cultui-apple-keyboard",
    "name": "Apple Keyboard",
    "nameCn": "Apple Keyboard · cult-ui.com",
    "category": "component",
    "siteId": "cultui",
    "siteName": "cult-ui.com",
    "siteUrl": "https://www.cult-ui.com",
    "originUrl": "https://www.cult-ui.com/docs/components/apple-keyboard",
    "status": "collected",
    "description": "源自 cult-ui.com 的 Apple Keyboard 组件，已适配 React + Tailwind，支持卡片内原地交互预览。",
    "tags": ["cultui","Apple","Component"],
    "componentKey": "cultui-apple-keyboard-demo"
  },
  {
    "id": "cultui-apple-pro-display-xdr",
    "name": "Apple Pro Display Xdr",
    "nameCn": "Apple Pro Display Xdr · cult-ui.com",
    "category": "component",
    "siteId": "cultui",
    "siteName": "cult-ui.com",
    "siteUrl": "https://www.cult-ui.com",
    "originUrl": "https://www.cult-ui.com/docs/components/apple-pro-display-xdr",
    "status": "collected",
    "description": "源自 cult-ui.com 的 Apple Pro Display Xdr 组件，已适配 React + Tailwind，支持卡片内原地交互预览。",
    "tags": ["cultui","Apple","Component"],
    "componentKey": "cultui-apple-pro-display-xdr-demo"
  },
  {
    "id": "cultui-apple-watch-ultra",
    "name": "Apple Watch Ultra",
    "nameCn": "Apple Watch Ultra · cult-ui.com",
    "category": "component",
    "siteId": "cultui",
    "siteName": "cult-ui.com",
    "siteUrl": "https://www.cult-ui.com",
    "originUrl": "https://www.cult-ui.com/docs/components/apple-watch-ultra",
    "status": "collected",
    "description": "源自 cult-ui.com 的 Apple Watch Ultra 组件，已适配 React + Tailwind，支持卡片内原地交互预览。",
    "tags": ["cultui","Apple","Component"],
    "componentKey": "cultui-apple-watch-ultra-demo"
  },
  {
    "id": "cultui-bg-animate-button",
    "name": "Bg Animate Button",
    "nameCn": "Bg Animate Button · cult-ui.com",
    "category": "component",
    "siteId": "cultui",
    "siteName": "cult-ui.com",
    "siteUrl": "https://www.cult-ui.com",
    "originUrl": "https://www.cult-ui.com/docs/components/bg-animate-button",
    "status": "collected",
    "description": "源自 cult-ui.com 的 Bg Animate Button 组件，已适配 React + Tailwind，支持卡片内原地交互预览。",
    "tags": ["cultui","Bg","Component"],
    "componentKey": "cultui-bg-animate-button-demo"
  },
  {
    "id": "cultui-bg-animated-fractal-grid",
    "name": "Bg Animated Fractal Grid",
    "nameCn": "Bg Animated Fractal Grid · cult-ui.com",
    "category": "component",
    "siteId": "cultui",
    "siteName": "cult-ui.com",
    "siteUrl": "https://www.cult-ui.com",
    "originUrl": "https://www.cult-ui.com/docs/components/bg-animated-fractal-grid",
    "status": "collected",
    "description": "源自 cult-ui.com 的 Bg Animated Fractal Grid 组件，已适配 React + Tailwind，支持卡片内原地交互预览。",
    "tags": ["cultui","Bg","Component"],
    "componentKey": "cultui-bg-animated-fractal-grid-demo"
  },
  {
    "id": "cultui-bg-image-texture",
    "name": "Bg Image Texture",
    "nameCn": "Bg Image Texture · cult-ui.com",
    "category": "component",
    "siteId": "cultui",
    "siteName": "cult-ui.com",
    "siteUrl": "https://www.cult-ui.com",
    "originUrl": "https://www.cult-ui.com/docs/components/bg-image-texture",
    "status": "collected",
    "description": "源自 cult-ui.com 的 Bg Image Texture 组件，已适配 React + Tailwind，支持卡片内原地交互预览。",
    "tags": ["cultui","Bg","Component"],
    "componentKey": "cultui-bg-image-texture-demo"
  },
  {
    "id": "cultui-bg-media",
    "name": "Bg Media",
    "nameCn": "Bg Media · cult-ui.com",
    "category": "component",
    "siteId": "cultui",
    "siteName": "cult-ui.com",
    "siteUrl": "https://www.cult-ui.com",
    "originUrl": "https://www.cult-ui.com/docs/components/bg-media",
    "status": "collected",
    "description": "源自 cult-ui.com 的 Bg Media 组件，已适配 React + Tailwind，支持卡片内原地交互预览。",
    "tags": ["cultui","Bg","Component"],
    "componentKey": "cultui-bg-media-demo"
  },
  {
    "id": "cultui-border-beam-button",
    "name": "Border Beam Button",
    "nameCn": "Border Beam Button · cult-ui.com",
    "category": "component",
    "siteId": "cultui",
    "siteName": "cult-ui.com",
    "siteUrl": "https://www.cult-ui.com",
    "originUrl": "https://www.cult-ui.com/docs/components/border-beam-button",
    "status": "collected",
    "description": "源自 cult-ui.com 的 Border Beam Button 组件，已适配 React + Tailwind，支持卡片内原地交互预览。",
    "tags": ["cultui","Border","Component"],
    "componentKey": "cultui-border-beam-button-demo"
  },
  {
    "id": "cultui-border-beam-card",
    "name": "Border Beam Card",
    "nameCn": "Border Beam Card · cult-ui.com",
    "category": "component",
    "siteId": "cultui",
    "siteName": "cult-ui.com",
    "siteUrl": "https://www.cult-ui.com",
    "originUrl": "https://www.cult-ui.com/docs/components/border-beam-card",
    "status": "collected",
    "description": "源自 cult-ui.com 的 Border Beam Card 组件，已适配 React + Tailwind，支持卡片内原地交互预览。",
    "tags": ["cultui","Border","Component"],
    "componentKey": "cultui-border-beam-card-demo"
  },
  {
    "id": "cultui-border-beam-input",
    "name": "Border Beam Input",
    "nameCn": "Border Beam Input · cult-ui.com",
    "category": "component",
    "siteId": "cultui",
    "siteName": "cult-ui.com",
    "siteUrl": "https://www.cult-ui.com",
    "originUrl": "https://www.cult-ui.com/docs/components/border-beam-input",
    "status": "collected",
    "description": "源自 cult-ui.com 的 Border Beam Input 组件，已适配 React + Tailwind，支持卡片内原地交互预览。",
    "tags": ["cultui","Border","Component"],
    "componentKey": "cultui-border-beam-input-demo"
  },
  {
    "id": "cultui-canvas-fractal-grid",
    "name": "Canvas Fractal Grid",
    "nameCn": "Canvas Fractal Grid · cult-ui.com",
    "category": "component",
    "siteId": "cultui",
    "siteName": "cult-ui.com",
    "siteUrl": "https://www.cult-ui.com",
    "originUrl": "https://www.cult-ui.com/docs/components/canvas-fractal-grid",
    "status": "collected",
    "description": "源自 cult-ui.com 的 Canvas Fractal Grid 组件，已适配 React + Tailwind，支持卡片内原地交互预览。",
    "tags": ["cultui","Canvas","Component"],
    "componentKey": "cultui-canvas-fractal-grid-demo"
  },
  {
    "id": "uselayouts-3d-book",
    "name": "3d Book",
    "nameCn": "3d Book · uselayouts.com",
    "category": "component",
    "siteId": "uselayouts",
    "siteName": "uselayouts.com",
    "siteUrl": "https://uselayouts.com",
    "originUrl": "https://uselayouts.com/docs/components/3d-book",
    "status": "collected",
    "description": "源自 uselayouts.com 的 3d Book 组件，已适配 React + Tailwind，支持卡片内原地交互预览。",
    "tags": ["uselayouts","3d","Component"],
    "componentKey": "uselayouts-3d-book-demo"
  },
  {
    "id": "uselayouts-accessible-action",
    "name": "Accessible Action",
    "nameCn": "Accessible Action · uselayouts.com",
    "category": "component",
    "siteId": "uselayouts",
    "siteName": "uselayouts.com",
    "siteUrl": "https://uselayouts.com",
    "originUrl": "https://uselayouts.com/docs/components/accessible-action",
    "status": "collected",
    "description": "源自 uselayouts.com 的 Accessible Action 组件，已适配 React + Tailwind，支持卡片内原地交互预览。",
    "tags": ["uselayouts","Accessible","Component"],
    "componentKey": "uselayouts-accessible-action-demo"
  },
  {
    "id": "uselayouts-accordionos",
    "name": "Accordionos",
    "nameCn": "Accordionos · uselayouts.com",
    "category": "component",
    "siteId": "uselayouts",
    "siteName": "uselayouts.com",
    "siteUrl": "https://uselayouts.com",
    "originUrl": "https://uselayouts.com/docs/components/accordionos",
    "status": "collected",
    "description": "源自 uselayouts.com 的 Accordionos 组件，已适配 React + Tailwind，支持卡片内原地交互预览。",
    "tags": ["uselayouts","Accordionos","Component"],
    "componentKey": "uselayouts-accordionos-demo"
  },
  {
    "id": "uselayouts-analog-stick",
    "name": "Analog Stick",
    "nameCn": "Analog Stick · uselayouts.com",
    "category": "component",
    "siteId": "uselayouts",
    "siteName": "uselayouts.com",
    "siteUrl": "https://uselayouts.com",
    "originUrl": "https://uselayouts.com/docs/components/analog-stick",
    "status": "collected",
    "description": "源自 uselayouts.com 的 Analog Stick 组件，已适配 React + Tailwind，支持卡片内原地交互预览。",
    "tags": ["uselayouts","Analog","Component"],
    "componentKey": "uselayouts-analog-stick-demo"
  },
  {
    "id": "uselayouts-animated-collection",
    "name": "Animated Collection",
    "nameCn": "Animated Collection · uselayouts.com",
    "category": "component",
    "siteId": "uselayouts",
    "siteName": "uselayouts.com",
    "siteUrl": "https://uselayouts.com",
    "originUrl": "https://uselayouts.com/docs/components/animated-collection",
    "status": "collected",
    "description": "源自 uselayouts.com 的 Animated Collection 组件，已适配 React + Tailwind，支持卡片内原地交互预览。",
    "tags": ["uselayouts","Animated","Component"],
    "componentKey": "uselayouts-animated-collection-demo"
  },
  {
    "id": "uselayouts-bento-card",
    "name": "Bento Card",
    "nameCn": "Bento Card · uselayouts.com",
    "category": "component",
    "siteId": "uselayouts",
    "siteName": "uselayouts.com",
    "siteUrl": "https://uselayouts.com",
    "originUrl": "https://uselayouts.com/docs/components/bento-card",
    "status": "collected",
    "description": "源自 uselayouts.com 的 Bento Card 组件，已适配 React + Tailwind，支持卡片内原地交互预览。",
    "tags": ["uselayouts","Bento","Component"],
    "componentKey": "uselayouts-bento-card-demo"
  },
  {
    "id": "uselayouts-bookshelf",
    "name": "Bookshelf",
    "nameCn": "Bookshelf · uselayouts.com",
    "category": "component",
    "siteId": "uselayouts",
    "siteName": "uselayouts.com",
    "siteUrl": "https://uselayouts.com",
    "originUrl": "https://uselayouts.com/docs/components/bookshelf",
    "status": "collected",
    "description": "源自 uselayouts.com 的 Bookshelf 组件，已适配 React + Tailwind，支持卡片内原地交互预览。",
    "tags": ["uselayouts","Bookshelf","Component"],
    "componentKey": "uselayouts-bookshelf-demo"
  },
  {
    "id": "uselayouts-bottom-menu",
    "name": "Bottom Menu",
    "nameCn": "Bottom Menu · uselayouts.com",
    "category": "component",
    "siteId": "uselayouts",
    "siteName": "uselayouts.com",
    "siteUrl": "https://uselayouts.com",
    "originUrl": "https://uselayouts.com/docs/components/bottom-menu",
    "status": "collected",
    "description": "源自 uselayouts.com 的 Bottom Menu 组件，已适配 React + Tailwind，支持卡片内原地交互预览。",
    "tags": ["uselayouts","Bottom","Component"],
    "componentKey": "uselayouts-bottom-menu-demo"
  },
  {
    "id": "uselayouts-bucket",
    "name": "Bucket",
    "nameCn": "Bucket · uselayouts.com",
    "category": "component",
    "siteId": "uselayouts",
    "siteName": "uselayouts.com",
    "siteUrl": "https://uselayouts.com",
    "originUrl": "https://uselayouts.com/docs/components/bucket",
    "status": "collected",
    "description": "源自 uselayouts.com 的 Bucket 组件，已适配 React + Tailwind，支持卡片内原地交互预览。",
    "tags": ["uselayouts","Bucket","Component"],
    "componentKey": "uselayouts-bucket-demo"
  },
  {
    "id": "uselayouts-card-folder",
    "name": "Card Folder",
    "nameCn": "Card Folder · uselayouts.com",
    "category": "component",
    "siteId": "uselayouts",
    "siteName": "uselayouts.com",
    "siteUrl": "https://uselayouts.com",
    "originUrl": "https://uselayouts.com/docs/components/card-folder",
    "status": "collected",
    "description": "源自 uselayouts.com 的 Card Folder 组件，已适配 React + Tailwind，支持卡片内原地交互预览。",
    "tags": ["uselayouts","Card","Component"],
    "componentKey": "uselayouts-card-folder-demo"
  },
  {
    "id": "uselayouts-client-card",
    "name": "Client Card",
    "nameCn": "Client Card · uselayouts.com",
    "category": "component",
    "siteId": "uselayouts",
    "siteName": "uselayouts.com",
    "siteUrl": "https://uselayouts.com",
    "originUrl": "https://uselayouts.com/docs/components/client-card",
    "status": "collected",
    "description": "源自 uselayouts.com 的 Client Card 组件，已适配 React + Tailwind，支持卡片内原地交互预览。",
    "tags": ["uselayouts","Client","Component"],
    "componentKey": "uselayouts-client-card-demo"
  },
  {
    "id": "uselayouts-confidential-folder",
    "name": "Confidential Folder",
    "nameCn": "Confidential Folder · uselayouts.com",
    "category": "component",
    "siteId": "uselayouts",
    "siteName": "uselayouts.com",
    "siteUrl": "https://uselayouts.com",
    "originUrl": "https://uselayouts.com/docs/components/confidential-folder",
    "status": "collected",
    "description": "源自 uselayouts.com 的 Confidential Folder 组件，已适配 React + Tailwind，支持卡片内原地交互预览。",
    "tags": ["uselayouts","Confidential","Component"],
    "componentKey": "uselayouts-confidential-folder-demo"
  },
  {
    "id": "uselayouts-corner-video",
    "name": "Corner Video",
    "nameCn": "Corner Video · uselayouts.com",
    "category": "component",
    "siteId": "uselayouts",
    "siteName": "uselayouts.com",
    "siteUrl": "https://uselayouts.com",
    "originUrl": "https://uselayouts.com/docs/components/corner-video",
    "status": "collected",
    "description": "源自 uselayouts.com 的 Corner Video 组件，已适配 React + Tailwind，支持卡片内原地交互预览。",
    "tags": ["uselayouts","Corner","Component"],
    "componentKey": "uselayouts-corner-video-demo"
  },
  {
    "id": "uselayouts-coverflow-drag",
    "name": "Coverflow Drag",
    "nameCn": "Coverflow Drag · uselayouts.com",
    "category": "component",
    "siteId": "uselayouts",
    "siteName": "uselayouts.com",
    "siteUrl": "https://uselayouts.com",
    "originUrl": "https://uselayouts.com/docs/components/coverflow-drag",
    "status": "collected",
    "description": "源自 uselayouts.com 的 Coverflow Drag 组件，已适配 React + Tailwind，支持卡片内原地交互预览。",
    "tags": ["uselayouts","Coverflow","Component"],
    "componentKey": "uselayouts-coverflow-drag-demo"
  },
  {
    "id": "uselayouts-create-menu",
    "name": "Create Menu",
    "nameCn": "Create Menu · uselayouts.com",
    "category": "component",
    "siteId": "uselayouts",
    "siteName": "uselayouts.com",
    "siteUrl": "https://uselayouts.com",
    "originUrl": "https://uselayouts.com/docs/components/create-menu",
    "status": "collected",
    "description": "源自 uselayouts.com 的 Create Menu 组件，已适配 React + Tailwind，支持卡片内原地交互预览。",
    "tags": ["uselayouts","Create","Component"],
    "componentKey": "uselayouts-create-menu-demo"
  },
  {
    "id": "uselayouts-curve-drawer",
    "name": "Curve Drawer",
    "nameCn": "Curve Drawer · uselayouts.com",
    "category": "component",
    "siteId": "uselayouts",
    "siteName": "uselayouts.com",
    "siteUrl": "https://uselayouts.com",
    "originUrl": "https://uselayouts.com/docs/components/curve-drawer",
    "status": "collected",
    "description": "源自 uselayouts.com 的 Curve Drawer 组件，已适配 React + Tailwind，支持卡片内原地交互预览。",
    "tags": ["uselayouts","Curve","Component"],
    "componentKey": "uselayouts-curve-drawer-demo"
  },
  {
    "id": "tailadmin-react-components",
    "name": "React Components",
    "nameCn": "React Components · tailadmin.com",
    "category": "block",
    "siteId": "tailadmin",
    "siteName": "tailadmin.com",
    "siteUrl": "https://tailadmin.com",
    "originUrl": "https://tailadmin.com/react-components",
    "status": "collected",
    "description": "源自 tailadmin.com 的 React Components 业务区块，页面级布局与真实数据密度，可直接作为后台模块落地。",
    "tags": ["tailadmin","React","Block"],
    "componentKey": "tailadmin-react-components-demo"
  },
  {
    "id": "designengineer-index",
    "name": "Design Engineer Tools",
    "nameCn": "Design Engineer Tools · designengineer.tools",
    "category": "template",
    "siteId": "designengineer",
    "siteName": "designengineer.tools",
    "siteUrl": "https://designengineer.tools",
    "originUrl": "https://designengineer.tools",
    "status": "collected",
    "description": "源自 designengineer.tools 的 Design Engineer Tools 资源入口，已登记为可检索的实机资源。",
    "tags": ["designengineer","Design","Template"],
    "componentKey": "designengineer-index-demo"
  },
  {
    "id": "motionprompt-motion-prompt",
    "name": "Motion Prompt",
    "nameCn": "Motion Prompt · showheyohtaki.github.io",
    "category": "template",
    "siteId": "motionprompt",
    "siteName": "showheyohtaki.github.io",
    "siteUrl": "https://showheyohtaki.github.io/motion-prompt",
    "originUrl": "https://showheyohtaki.github.io/motion-prompt",
    "status": "collected",
    "description": "源自 showheyohtaki.github.io 的 Motion Prompt 资源入口，已登记为可检索的实机资源。",
    "tags": ["motionprompt","Motion","Template"],
    "componentKey": "motionprompt-motion-prompt-demo"
  },
  {
    "id": "kobra-accordion",
    "name": "Accordion",
    "nameCn": "Accordion · kobra.systems",
    "category": "component",
    "siteId": "kobra",
    "siteName": "kobra.systems",
    "siteUrl": "https://kobra.systems",
    "originUrl": "https://kobra.systems/components/accordion",
    "status": "collected",
    "description": "源自 kobra.systems 的 Accordion 组件，已适配 React + Tailwind，支持卡片内原地交互预览。",
    "tags": ["kobra","Accordion","Component"],
    "componentKey": "kobra-accordion-demo"
  },
  {
    "id": "kobra-advertisement",
    "name": "Advertisement",
    "nameCn": "Advertisement · kobra.systems",
    "category": "component",
    "siteId": "kobra",
    "siteName": "kobra.systems",
    "siteUrl": "https://kobra.systems",
    "originUrl": "https://kobra.systems/components/advertisement",
    "status": "collected",
    "description": "源自 kobra.systems 的 Advertisement 组件，已适配 React + Tailwind，支持卡片内原地交互预览。",
    "tags": ["kobra","Advertisement","Component"],
    "componentKey": "kobra-advertisement-demo"
  },
  {
    "id": "kobra-agent-map",
    "name": "Agent Map",
    "nameCn": "Agent Map · kobra.systems",
    "category": "component",
    "siteId": "kobra",
    "siteName": "kobra.systems",
    "siteUrl": "https://kobra.systems",
    "originUrl": "https://kobra.systems/components/agent-map",
    "status": "collected",
    "description": "源自 kobra.systems 的 Agent Map 组件，已适配 React + Tailwind，支持卡片内原地交互预览。",
    "tags": ["kobra","Agent","Component"],
    "componentKey": "kobra-agent-map-demo"
  },
  {
    "id": "kobra-ai-editor",
    "name": "Ai Editor",
    "nameCn": "Ai Editor · kobra.systems",
    "category": "component",
    "siteId": "kobra",
    "siteName": "kobra.systems",
    "siteUrl": "https://kobra.systems",
    "originUrl": "https://kobra.systems/components/ai-editor",
    "status": "collected",
    "description": "源自 kobra.systems 的 Ai Editor 组件，已适配 React + Tailwind，支持卡片内原地交互预览。",
    "tags": ["kobra","Ai","Component"],
    "componentKey": "kobra-ai-editor-demo"
  },
  {
    "id": "kobra-alert",
    "name": "Alert",
    "nameCn": "Alert · kobra.systems",
    "category": "component",
    "siteId": "kobra",
    "siteName": "kobra.systems",
    "siteUrl": "https://kobra.systems",
    "originUrl": "https://kobra.systems/components/alert",
    "status": "collected",
    "description": "源自 kobra.systems 的 Alert 组件，已适配 React + Tailwind，支持卡片内原地交互预览。",
    "tags": ["kobra","Alert","Component"],
    "componentKey": "kobra-alert-demo"
  },
  {
    "id": "kobra-aspect-ratio",
    "name": "Aspect Ratio",
    "nameCn": "Aspect Ratio · kobra.systems",
    "category": "component",
    "siteId": "kobra",
    "siteName": "kobra.systems",
    "siteUrl": "https://kobra.systems",
    "originUrl": "https://kobra.systems/components/aspect-ratio",
    "status": "collected",
    "description": "源自 kobra.systems 的 Aspect Ratio 组件，已适配 React + Tailwind，支持卡片内原地交互预览。",
    "tags": ["kobra","Aspect","Component"],
    "componentKey": "kobra-aspect-ratio-demo"
  },
  {
    "id": "kobra-attachment",
    "name": "Attachment",
    "nameCn": "Attachment · kobra.systems",
    "category": "component",
    "siteId": "kobra",
    "siteName": "kobra.systems",
    "siteUrl": "https://kobra.systems",
    "originUrl": "https://kobra.systems/components/attachment",
    "status": "collected",
    "description": "源自 kobra.systems 的 Attachment 组件，已适配 React + Tailwind，支持卡片内原地交互预览。",
    "tags": ["kobra","Attachment","Component"],
    "componentKey": "kobra-attachment-demo"
  },
  {
    "id": "kobra-avatar",
    "name": "Avatar",
    "nameCn": "Avatar · kobra.systems",
    "category": "component",
    "siteId": "kobra",
    "siteName": "kobra.systems",
    "siteUrl": "https://kobra.systems",
    "originUrl": "https://kobra.systems/components/avatar",
    "status": "collected",
    "description": "源自 kobra.systems 的 Avatar 组件，已适配 React + Tailwind，支持卡片内原地交互预览。",
    "tags": ["kobra","Avatar","Component"],
    "componentKey": "kobra-avatar-demo"
  },
  {
    "id": "kobra-badge",
    "name": "Badge",
    "nameCn": "Badge · kobra.systems",
    "category": "component",
    "siteId": "kobra",
    "siteName": "kobra.systems",
    "siteUrl": "https://kobra.systems",
    "originUrl": "https://kobra.systems/components/badge",
    "status": "collected",
    "description": "源自 kobra.systems 的 Badge 组件，已适配 React + Tailwind，支持卡片内原地交互预览。",
    "tags": ["kobra","Badge","Component"],
    "componentKey": "kobra-badge-demo"
  },
  {
    "id": "kobra-breadcrumb",
    "name": "Breadcrumb",
    "nameCn": "Breadcrumb · kobra.systems",
    "category": "component",
    "siteId": "kobra",
    "siteName": "kobra.systems",
    "siteUrl": "https://kobra.systems",
    "originUrl": "https://kobra.systems/components/breadcrumb",
    "status": "collected",
    "description": "源自 kobra.systems 的 Breadcrumb 组件，已适配 React + Tailwind，支持卡片内原地交互预览。",
    "tags": ["kobra","Breadcrumb","Component"],
    "componentKey": "kobra-breadcrumb-demo"
  },
  {
    "id": "kobra-button",
    "name": "Button",
    "nameCn": "Button · kobra.systems",
    "category": "component",
    "siteId": "kobra",
    "siteName": "kobra.systems",
    "siteUrl": "https://kobra.systems",
    "originUrl": "https://kobra.systems/components/button",
    "status": "collected",
    "description": "源自 kobra.systems 的 Button 组件，已适配 React + Tailwind，支持卡片内原地交互预览。",
    "tags": ["kobra","Button","Component"],
    "componentKey": "kobra-button-demo"
  },
  {
    "id": "kobra-calendar",
    "name": "Calendar",
    "nameCn": "Calendar · kobra.systems",
    "category": "component",
    "siteId": "kobra",
    "siteName": "kobra.systems",
    "siteUrl": "https://kobra.systems",
    "originUrl": "https://kobra.systems/components/calendar",
    "status": "collected",
    "description": "源自 kobra.systems 的 Calendar 组件，已适配 React + Tailwind，支持卡片内原地交互预览。",
    "tags": ["kobra","Calendar","Component"],
    "componentKey": "kobra-calendar-demo"
  },
  {
    "id": "kobra-card",
    "name": "Card",
    "nameCn": "Card · kobra.systems",
    "category": "component",
    "siteId": "kobra",
    "siteName": "kobra.systems",
    "siteUrl": "https://kobra.systems",
    "originUrl": "https://kobra.systems/components/card",
    "status": "collected",
    "description": "源自 kobra.systems 的 Card 组件，已适配 React + Tailwind，支持卡片内原地交互预览。",
    "tags": ["kobra","Card","Component"],
    "componentKey": "kobra-card-demo"
  },
  {
    "id": "kobra-carousel",
    "name": "Carousel",
    "nameCn": "Carousel · kobra.systems",
    "category": "component",
    "siteId": "kobra",
    "siteName": "kobra.systems",
    "siteUrl": "https://kobra.systems",
    "originUrl": "https://kobra.systems/components/carousel",
    "status": "collected",
    "description": "源自 kobra.systems 的 Carousel 组件，已适配 React + Tailwind，支持卡片内原地交互预览。",
    "tags": ["kobra","Carousel","Component"],
    "componentKey": "kobra-carousel-demo"
  },
  {
    "id": "kobra-chart",
    "name": "Chart",
    "nameCn": "Chart · kobra.systems",
    "category": "component",
    "siteId": "kobra",
    "siteName": "kobra.systems",
    "siteUrl": "https://kobra.systems",
    "originUrl": "https://kobra.systems/components/chart",
    "status": "collected",
    "description": "源自 kobra.systems 的 Chart 组件，已适配 React + Tailwind，支持卡片内原地交互预览。",
    "tags": ["kobra","Chart","Component"],
    "componentKey": "kobra-chart-demo"
  },
  {
    "id": "kobra-chat-history",
    "name": "Chat History",
    "nameCn": "Chat History · kobra.systems",
    "category": "component",
    "siteId": "kobra",
    "siteName": "kobra.systems",
    "siteUrl": "https://kobra.systems",
    "originUrl": "https://kobra.systems/components/chat-history",
    "status": "collected",
    "description": "源自 kobra.systems 的 Chat History 组件，已适配 React + Tailwind，支持卡片内原地交互预览。",
    "tags": ["kobra","Chat","Component"],
    "componentKey": "kobra-chat-history-demo"
  },
  {
    "id": "evilcharts-echarts-area-chart",
    "name": "Echarts Area Chart",
    "nameCn": "Echarts Area Chart · evilcharts.com",
    "category": "component",
    "siteId": "evilcharts",
    "siteName": "evilcharts.com",
    "siteUrl": "https://evilcharts.com",
    "originUrl": "https://evilcharts.com/docs/echarts/area-chart/blocks",
    "status": "collected",
    "description": "源自 evilcharts.com 的 Echarts Area Chart 组件，已适配 React + Tailwind，支持卡片内原地交互预览。",
    "tags": ["evilcharts","Echarts","Component"],
    "componentKey": "evilcharts-echarts-area-chart-demo"
  },
  {
    "id": "evilcharts-echarts-bar-chart",
    "name": "Echarts Bar Chart",
    "nameCn": "Echarts Bar Chart · evilcharts.com",
    "category": "component",
    "siteId": "evilcharts",
    "siteName": "evilcharts.com",
    "siteUrl": "https://evilcharts.com",
    "originUrl": "https://evilcharts.com/docs/echarts/bar-chart/blocks",
    "status": "collected",
    "description": "源自 evilcharts.com 的 Echarts Bar Chart 组件，已适配 React + Tailwind，支持卡片内原地交互预览。",
    "tags": ["evilcharts","Echarts","Component"],
    "componentKey": "evilcharts-echarts-bar-chart-demo"
  },
  {
    "id": "evilcharts-echarts-composed-chart",
    "name": "Echarts Composed Chart",
    "nameCn": "Echarts Composed Chart · evilcharts.com",
    "category": "component",
    "siteId": "evilcharts",
    "siteName": "evilcharts.com",
    "siteUrl": "https://evilcharts.com",
    "originUrl": "https://evilcharts.com/docs/echarts/composed-chart/static",
    "status": "collected",
    "description": "源自 evilcharts.com 的 Echarts Composed Chart 组件，已适配 React + Tailwind，支持卡片内原地交互预览。",
    "tags": ["evilcharts","Echarts","Component"],
    "componentKey": "evilcharts-echarts-composed-chart-demo"
  },
  {
    "id": "evilcharts-echarts-heatmap-chart",
    "name": "Echarts Heatmap Chart",
    "nameCn": "Echarts Heatmap Chart · evilcharts.com",
    "category": "component",
    "siteId": "evilcharts",
    "siteName": "evilcharts.com",
    "siteUrl": "https://evilcharts.com",
    "originUrl": "https://evilcharts.com/docs/echarts/heatmap-chart/blocks",
    "status": "collected",
    "description": "源自 evilcharts.com 的 Echarts Heatmap Chart 组件，已适配 React + Tailwind，支持卡片内原地交互预览。",
    "tags": ["evilcharts","Echarts","Component"],
    "componentKey": "evilcharts-echarts-heatmap-chart-demo"
  },
  {
    "id": "evilcharts-echarts-line-chart",
    "name": "Echarts Line Chart",
    "nameCn": "Echarts Line Chart · evilcharts.com",
    "category": "component",
    "siteId": "evilcharts",
    "siteName": "evilcharts.com",
    "siteUrl": "https://evilcharts.com",
    "originUrl": "https://evilcharts.com/docs/echarts/line-chart/blocks",
    "status": "collected",
    "description": "源自 evilcharts.com 的 Echarts Line Chart 组件，已适配 React + Tailwind，支持卡片内原地交互预览。",
    "tags": ["evilcharts","Echarts","Component"],
    "componentKey": "evilcharts-echarts-line-chart-demo"
  },
  {
    "id": "evilcharts-echarts-pie-chart",
    "name": "Echarts Pie Chart",
    "nameCn": "Echarts Pie Chart · evilcharts.com",
    "category": "component",
    "siteId": "evilcharts",
    "siteName": "evilcharts.com",
    "siteUrl": "https://evilcharts.com",
    "originUrl": "https://evilcharts.com/docs/echarts/pie-chart/blocks",
    "status": "collected",
    "description": "源自 evilcharts.com 的 Echarts Pie Chart 组件，已适配 React + Tailwind，支持卡片内原地交互预览。",
    "tags": ["evilcharts","Echarts","Component"],
    "componentKey": "evilcharts-echarts-pie-chart-demo"
  },
  {
    "id": "evilcharts-echarts-radar-chart",
    "name": "Echarts Radar Chart",
    "nameCn": "Echarts Radar Chart · evilcharts.com",
    "category": "component",
    "siteId": "evilcharts",
    "siteName": "evilcharts.com",
    "siteUrl": "https://evilcharts.com",
    "originUrl": "https://evilcharts.com/docs/echarts/radar-chart/static",
    "status": "collected",
    "description": "源自 evilcharts.com 的 Echarts Radar Chart 组件，已适配 React + Tailwind，支持卡片内原地交互预览。",
    "tags": ["evilcharts","Echarts","Component"],
    "componentKey": "evilcharts-echarts-radar-chart-demo"
  },
  {
    "id": "evilcharts-echarts-radial-chart",
    "name": "Echarts Radial Chart",
    "nameCn": "Echarts Radial Chart · evilcharts.com",
    "category": "component",
    "siteId": "evilcharts",
    "siteName": "evilcharts.com",
    "siteUrl": "https://evilcharts.com",
    "originUrl": "https://evilcharts.com/docs/echarts/radial-chart/blocks",
    "status": "collected",
    "description": "源自 evilcharts.com 的 Echarts Radial Chart 组件，已适配 React + Tailwind，支持卡片内原地交互预览。",
    "tags": ["evilcharts","Echarts","Component"],
    "componentKey": "evilcharts-echarts-radial-chart-demo"
  },
  {
    "id": "evilcharts-echarts-sankey-chart",
    "name": "Echarts Sankey Chart",
    "nameCn": "Echarts Sankey Chart · evilcharts.com",
    "category": "component",
    "siteId": "evilcharts",
    "siteName": "evilcharts.com",
    "siteUrl": "https://evilcharts.com",
    "originUrl": "https://evilcharts.com/docs/echarts/sankey-chart/blocks",
    "status": "collected",
    "description": "源自 evilcharts.com 的 Echarts Sankey Chart 组件，已适配 React + Tailwind，支持卡片内原地交互预览。",
    "tags": ["evilcharts","Echarts","Component"],
    "componentKey": "evilcharts-echarts-sankey-chart-demo"
  },
  {
    "id": "evilcharts-recharts-area-chart",
    "name": "Recharts Area Chart",
    "nameCn": "Recharts Area Chart · evilcharts.com",
    "category": "component",
    "siteId": "evilcharts",
    "siteName": "evilcharts.com",
    "siteUrl": "https://evilcharts.com",
    "originUrl": "https://evilcharts.com/docs/recharts/area-chart/static",
    "status": "collected",
    "description": "源自 evilcharts.com 的 Recharts Area Chart 组件，已适配 React + Tailwind，支持卡片内原地交互预览。",
    "tags": ["evilcharts","Recharts","Component"],
    "componentKey": "evilcharts-recharts-area-chart-demo"
  },
  {
    "id": "evilcharts-recharts-bar-chart",
    "name": "Recharts Bar Chart",
    "nameCn": "Recharts Bar Chart · evilcharts.com",
    "category": "component",
    "siteId": "evilcharts",
    "siteName": "evilcharts.com",
    "siteUrl": "https://evilcharts.com",
    "originUrl": "https://evilcharts.com/docs/recharts/bar-chart/blocks",
    "status": "collected",
    "description": "源自 evilcharts.com 的 Recharts Bar Chart 组件，已适配 React + Tailwind，支持卡片内原地交互预览。",
    "tags": ["evilcharts","Recharts","Component"],
    "componentKey": "evilcharts-recharts-bar-chart-demo"
  },
  {
    "id": "evilcharts-recharts-composed-chart",
    "name": "Recharts Composed Chart",
    "nameCn": "Recharts Composed Chart · evilcharts.com",
    "category": "component",
    "siteId": "evilcharts",
    "siteName": "evilcharts.com",
    "siteUrl": "https://evilcharts.com",
    "originUrl": "https://evilcharts.com/docs/recharts/composed-chart/static",
    "status": "collected",
    "description": "源自 evilcharts.com 的 Recharts Composed Chart 组件，已适配 React + Tailwind，支持卡片内原地交互预览。",
    "tags": ["evilcharts","Recharts","Component"],
    "componentKey": "evilcharts-recharts-composed-chart-demo"
  },
  {
    "id": "evilcharts-recharts-heatmap-chart",
    "name": "Recharts Heatmap Chart",
    "nameCn": "Recharts Heatmap Chart · evilcharts.com",
    "category": "component",
    "siteId": "evilcharts",
    "siteName": "evilcharts.com",
    "siteUrl": "https://evilcharts.com",
    "originUrl": "https://evilcharts.com/docs/recharts/heatmap-chart/blocks",
    "status": "collected",
    "description": "源自 evilcharts.com 的 Recharts Heatmap Chart 组件，已适配 React + Tailwind，支持卡片内原地交互预览。",
    "tags": ["evilcharts","Recharts","Component"],
    "componentKey": "evilcharts-recharts-heatmap-chart-demo"
  },
  {
    "id": "evilcharts-recharts-line-chart",
    "name": "Recharts Line Chart",
    "nameCn": "Recharts Line Chart · evilcharts.com",
    "category": "component",
    "siteId": "evilcharts",
    "siteName": "evilcharts.com",
    "siteUrl": "https://evilcharts.com",
    "originUrl": "https://evilcharts.com/docs/recharts/line-chart/static",
    "status": "collected",
    "description": "源自 evilcharts.com 的 Recharts Line Chart 组件，已适配 React + Tailwind，支持卡片内原地交互预览。",
    "tags": ["evilcharts","Recharts","Component"],
    "componentKey": "evilcharts-recharts-line-chart-demo"
  },
  {
    "id": "evilcharts-recharts-pie-chart",
    "name": "Recharts Pie Chart",
    "nameCn": "Recharts Pie Chart · evilcharts.com",
    "category": "component",
    "siteId": "evilcharts",
    "siteName": "evilcharts.com",
    "siteUrl": "https://evilcharts.com",
    "originUrl": "https://evilcharts.com/docs/recharts/pie-chart/static",
    "status": "collected",
    "description": "源自 evilcharts.com 的 Recharts Pie Chart 组件，已适配 React + Tailwind，支持卡片内原地交互预览。",
    "tags": ["evilcharts","Recharts","Component"],
    "componentKey": "evilcharts-recharts-pie-chart-demo"
  },
  {
    "id": "evilcharts-recharts-radar-chart",
    "name": "Recharts Radar Chart",
    "nameCn": "Recharts Radar Chart · evilcharts.com",
    "category": "component",
    "siteId": "evilcharts",
    "siteName": "evilcharts.com",
    "siteUrl": "https://evilcharts.com",
    "originUrl": "https://evilcharts.com/docs/recharts/radar-chart/static",
    "status": "collected",
    "description": "源自 evilcharts.com 的 Recharts Radar Chart 组件，已适配 React + Tailwind，支持卡片内原地交互预览。",
    "tags": ["evilcharts","Recharts","Component"],
    "componentKey": "evilcharts-recharts-radar-chart-demo"
  },
  {
    "id": "affectui-agent-activity-log",
    "name": "Agent Activity Log",
    "nameCn": "Agent Activity Log · affectui.com",
    "category": "component",
    "siteId": "affectui",
    "siteName": "affectui.com",
    "siteUrl": "https://www.affectui.com",
    "originUrl": "https://www.affectui.com/components/agent-activity-log",
    "status": "collected",
    "description": "源自 affectui.com 的 Agent Activity Log 组件，已适配 React + Tailwind，支持卡片内原地交互预览。",
    "tags": ["affectui","Agent","Component"],
    "componentKey": "affectui-agent-activity-log-demo"
  },
  {
    "id": "affectui-agent-board",
    "name": "Agent Board",
    "nameCn": "Agent Board · affectui.com",
    "category": "component",
    "siteId": "affectui",
    "siteName": "affectui.com",
    "siteUrl": "https://www.affectui.com",
    "originUrl": "https://www.affectui.com/components/agent-board",
    "status": "collected",
    "description": "源自 affectui.com 的 Agent Board 组件，已适配 React + Tailwind，支持卡片内原地交互预览。",
    "tags": ["affectui","Agent","Component"],
    "componentKey": "affectui-agent-board-demo"
  },
  {
    "id": "affectui-agent-branches",
    "name": "Agent Branches",
    "nameCn": "Agent Branches · affectui.com",
    "category": "component",
    "siteId": "affectui",
    "siteName": "affectui.com",
    "siteUrl": "https://www.affectui.com",
    "originUrl": "https://www.affectui.com/components/agent-branches",
    "status": "collected",
    "description": "源自 affectui.com 的 Agent Branches 组件，已适配 React + Tailwind，支持卡片内原地交互预览。",
    "tags": ["affectui","Agent","Component"],
    "componentKey": "affectui-agent-branches-demo"
  },
  {
    "id": "affectui-agent-checkpoints",
    "name": "Agent Checkpoints",
    "nameCn": "Agent Checkpoints · affectui.com",
    "category": "component",
    "siteId": "affectui",
    "siteName": "affectui.com",
    "siteUrl": "https://www.affectui.com",
    "originUrl": "https://www.affectui.com/components/agent-checkpoints",
    "status": "collected",
    "description": "源自 affectui.com 的 Agent Checkpoints 组件，已适配 React + Tailwind，支持卡片内原地交互预览。",
    "tags": ["affectui","Agent","Component"],
    "componentKey": "affectui-agent-checkpoints-demo"
  },
  {
    "id": "affectui-agent-consensus",
    "name": "Agent Consensus",
    "nameCn": "Agent Consensus · affectui.com",
    "category": "component",
    "siteId": "affectui",
    "siteName": "affectui.com",
    "siteUrl": "https://www.affectui.com",
    "originUrl": "https://www.affectui.com/components/agent-consensus",
    "status": "collected",
    "description": "源自 affectui.com 的 Agent Consensus 组件，已适配 React + Tailwind，支持卡片内原地交互预览。",
    "tags": ["affectui","Agent","Component"],
    "componentKey": "affectui-agent-consensus-demo"
  },
  {
    "id": "affectui-agent-crew",
    "name": "Agent Crew",
    "nameCn": "Agent Crew · affectui.com",
    "category": "component",
    "siteId": "affectui",
    "siteName": "affectui.com",
    "siteUrl": "https://www.affectui.com",
    "originUrl": "https://www.affectui.com/components/agent-crew",
    "status": "collected",
    "description": "源自 affectui.com 的 Agent Crew 组件，已适配 React + Tailwind，支持卡片内原地交互预览。",
    "tags": ["affectui","Agent","Component"],
    "componentKey": "affectui-agent-crew-demo"
  },
  {
    "id": "affectui-agent-cursors",
    "name": "Agent Cursors",
    "nameCn": "Agent Cursors · affectui.com",
    "category": "component",
    "siteId": "affectui",
    "siteName": "affectui.com",
    "siteUrl": "https://www.affectui.com",
    "originUrl": "https://www.affectui.com/components/agent-cursors",
    "status": "collected",
    "description": "源自 affectui.com 的 Agent Cursors 组件，已适配 React + Tailwind，支持卡片内原地交互预览。",
    "tags": ["affectui","Agent","Component"],
    "componentKey": "affectui-agent-cursors-demo"
  },
  {
    "id": "affectui-agent-finder",
    "name": "Agent Finder",
    "nameCn": "Agent Finder · affectui.com",
    "category": "component",
    "siteId": "affectui",
    "siteName": "affectui.com",
    "siteUrl": "https://www.affectui.com",
    "originUrl": "https://www.affectui.com/components/agent-finder",
    "status": "collected",
    "description": "源自 affectui.com 的 Agent Finder 组件，已适配 React + Tailwind，支持卡片内原地交互预览。",
    "tags": ["affectui","Agent","Component"],
    "componentKey": "affectui-agent-finder-demo"
  },
  {
    "id": "affectui-agent-findings",
    "name": "Agent Findings",
    "nameCn": "Agent Findings · affectui.com",
    "category": "component",
    "siteId": "affectui",
    "siteName": "affectui.com",
    "siteUrl": "https://www.affectui.com",
    "originUrl": "https://www.affectui.com/components/agent-findings",
    "status": "collected",
    "description": "源自 affectui.com 的 Agent Findings 组件，已适配 React + Tailwind，支持卡片内原地交互预览。",
    "tags": ["affectui","Agent","Component"],
    "componentKey": "affectui-agent-findings-demo"
  },
  {
    "id": "affectui-agent-flame-graph",
    "name": "Agent Flame Graph",
    "nameCn": "Agent Flame Graph · affectui.com",
    "category": "component",
    "siteId": "affectui",
    "siteName": "affectui.com",
    "siteUrl": "https://www.affectui.com",
    "originUrl": "https://www.affectui.com/components/agent-flame-graph",
    "status": "collected",
    "description": "源自 affectui.com 的 Agent Flame Graph 组件，已适配 React + Tailwind，支持卡片内原地交互预览。",
    "tags": ["affectui","Agent","Component"],
    "componentKey": "affectui-agent-flame-graph-demo"
  },
  {
    "id": "affectui-agent-fleet",
    "name": "Agent Fleet",
    "nameCn": "Agent Fleet · affectui.com",
    "category": "component",
    "siteId": "affectui",
    "siteName": "affectui.com",
    "siteUrl": "https://www.affectui.com",
    "originUrl": "https://www.affectui.com/components/agent-fleet",
    "status": "collected",
    "description": "源自 affectui.com 的 Agent Fleet 组件，已适配 React + Tailwind，支持卡片内原地交互预览。",
    "tags": ["affectui","Agent","Component"],
    "componentKey": "affectui-agent-fleet-demo"
  },
  {
    "id": "affectui-agent-graph",
    "name": "Agent Graph",
    "nameCn": "Agent Graph · affectui.com",
    "category": "component",
    "siteId": "affectui",
    "siteName": "affectui.com",
    "siteUrl": "https://www.affectui.com",
    "originUrl": "https://www.affectui.com/components/agent-graph",
    "status": "collected",
    "description": "源自 affectui.com 的 Agent Graph 组件，已适配 React + Tailwind，支持卡片内原地交互预览。",
    "tags": ["affectui","Agent","Component"],
    "componentKey": "affectui-agent-graph-demo"
  },
  {
    "id": "affectui-agent-handoff",
    "name": "Agent Handoff",
    "nameCn": "Agent Handoff · affectui.com",
    "category": "component",
    "siteId": "affectui",
    "siteName": "affectui.com",
    "siteUrl": "https://www.affectui.com",
    "originUrl": "https://www.affectui.com/components/agent-handoff",
    "status": "collected",
    "description": "源自 affectui.com 的 Agent Handoff 组件，已适配 React + Tailwind，支持卡片内原地交互预览。",
    "tags": ["affectui","Agent","Component"],
    "componentKey": "affectui-agent-handoff-demo"
  },
  {
    "id": "affectui-agent-inbox",
    "name": "Agent Inbox",
    "nameCn": "Agent Inbox · affectui.com",
    "category": "component",
    "siteId": "affectui",
    "siteName": "affectui.com",
    "siteUrl": "https://www.affectui.com",
    "originUrl": "https://www.affectui.com/components/agent-inbox",
    "status": "collected",
    "description": "源自 affectui.com 的 Agent Inbox 组件，已适配 React + Tailwind，支持卡片内原地交互预览。",
    "tags": ["affectui","Agent","Component"],
    "componentKey": "affectui-agent-inbox-demo"
  },
  {
    "id": "affectui-agent-issue-stack",
    "name": "Agent Issue Stack",
    "nameCn": "Agent Issue Stack · affectui.com",
    "category": "component",
    "siteId": "affectui",
    "siteName": "affectui.com",
    "siteUrl": "https://www.affectui.com",
    "originUrl": "https://www.affectui.com/components/agent-issue-stack",
    "status": "collected",
    "description": "源自 affectui.com 的 Agent Issue Stack 组件，已适配 React + Tailwind，支持卡片内原地交互预览。",
    "tags": ["affectui","Agent","Component"],
    "componentKey": "affectui-agent-issue-stack-demo"
  },
  {
    "id": "affectui-agent-lanes",
    "name": "Agent Lanes",
    "nameCn": "Agent Lanes · affectui.com",
    "category": "component",
    "siteId": "affectui",
    "siteName": "affectui.com",
    "siteUrl": "https://www.affectui.com",
    "originUrl": "https://www.affectui.com/components/agent-lanes",
    "status": "collected",
    "description": "源自 affectui.com 的 Agent Lanes 组件，已适配 React + Tailwind，支持卡片内原地交互预览。",
    "tags": ["affectui","Agent","Component"],
    "componentKey": "affectui-agent-lanes-demo"
  },
  {
    "id": "orbui-agent-avatar",
    "name": "Agent Avatar",
    "nameCn": "Agent Avatar · orbui.dev",
    "category": "component",
    "siteId": "orbui",
    "siteName": "orbui.dev",
    "siteUrl": "https://orbui.dev",
    "originUrl": "https://orbui.dev/components/agent-avatar",
    "status": "collected",
    "description": "源自 orbui.dev 的 Agent Avatar 组件，已适配 React + Tailwind，支持卡片内原地交互预览。",
    "tags": ["orbui","Agent","Component"],
    "componentKey": "orbui-agent-avatar-demo"
  },
  {
    "id": "orbui-agent-cursor",
    "name": "Agent Cursor",
    "nameCn": "Agent Cursor · orbui.dev",
    "category": "component",
    "siteId": "orbui",
    "siteName": "orbui.dev",
    "siteUrl": "https://orbui.dev",
    "originUrl": "https://orbui.dev/components/agent-cursor",
    "status": "collected",
    "description": "源自 orbui.dev 的 Agent Cursor 组件，已适配 React + Tailwind，支持卡片内原地交互预览。",
    "tags": ["orbui","Agent","Component"],
    "componentKey": "orbui-agent-cursor-demo"
  },
  {
    "id": "orbui-agent-picker",
    "name": "Agent Picker",
    "nameCn": "Agent Picker · orbui.dev",
    "category": "component",
    "siteId": "orbui",
    "siteName": "orbui.dev",
    "siteUrl": "https://orbui.dev",
    "originUrl": "https://orbui.dev/components/agent-picker",
    "status": "collected",
    "description": "源自 orbui.dev 的 Agent Picker 组件，已适配 React + Tailwind，支持卡片内原地交互预览。",
    "tags": ["orbui","Agent","Component"],
    "componentKey": "orbui-agent-picker-demo"
  },
  {
    "id": "orbui-agent-run",
    "name": "Agent Run",
    "nameCn": "Agent Run · orbui.dev",
    "category": "component",
    "siteId": "orbui",
    "siteName": "orbui.dev",
    "siteUrl": "https://orbui.dev",
    "originUrl": "https://orbui.dev/components/agent-run",
    "status": "collected",
    "description": "源自 orbui.dev 的 Agent Run 组件，已适配 React + Tailwind，支持卡片内原地交互预览。",
    "tags": ["orbui","Agent","Component"],
    "componentKey": "orbui-agent-run-demo"
  },
  {
    "id": "orbui-agent-state-orb",
    "name": "Agent State Orb",
    "nameCn": "Agent State Orb · orbui.dev",
    "category": "component",
    "siteId": "orbui",
    "siteName": "orbui.dev",
    "siteUrl": "https://orbui.dev",
    "originUrl": "https://orbui.dev/components/agent-state-orb",
    "status": "collected",
    "description": "源自 orbui.dev 的 Agent State Orb 组件，已适配 React + Tailwind，支持卡片内原地交互预览。",
    "tags": ["orbui","Agent","Component"],
    "componentKey": "orbui-agent-state-orb-demo"
  },
  {
    "id": "orbui-agent-status",
    "name": "Agent Status",
    "nameCn": "Agent Status · orbui.dev",
    "category": "component",
    "siteId": "orbui",
    "siteName": "orbui.dev",
    "siteUrl": "https://orbui.dev",
    "originUrl": "https://orbui.dev/components/agent-status",
    "status": "collected",
    "description": "源自 orbui.dev 的 Agent Status 组件，已适配 React + Tailwind，支持卡片内原地交互预览。",
    "tags": ["orbui","Agent","Component"],
    "componentKey": "orbui-agent-status-demo"
  },
  {
    "id": "orbui-agent-steps",
    "name": "Agent Steps",
    "nameCn": "Agent Steps · orbui.dev",
    "category": "component",
    "siteId": "orbui",
    "siteName": "orbui.dev",
    "siteUrl": "https://orbui.dev",
    "originUrl": "https://orbui.dev/components/agent-steps",
    "status": "collected",
    "description": "源自 orbui.dev 的 Agent Steps 组件，已适配 React + Tailwind，支持卡片内原地交互预览。",
    "tags": ["orbui","Agent","Component"],
    "componentKey": "orbui-agent-steps-demo"
  },
  {
    "id": "orbui-agent-timeline",
    "name": "Agent Timeline",
    "nameCn": "Agent Timeline · orbui.dev",
    "category": "component",
    "siteId": "orbui",
    "siteName": "orbui.dev",
    "siteUrl": "https://orbui.dev",
    "originUrl": "https://orbui.dev/components/agent-timeline",
    "status": "collected",
    "description": "源自 orbui.dev 的 Agent Timeline 组件，已适配 React + Tailwind，支持卡片内原地交互预览。",
    "tags": ["orbui","Agent","Component"],
    "componentKey": "orbui-agent-timeline-demo"
  },
  {
    "id": "orbui-analyzing-field",
    "name": "Analyzing Field",
    "nameCn": "Analyzing Field · orbui.dev",
    "category": "component",
    "siteId": "orbui",
    "siteName": "orbui.dev",
    "siteUrl": "https://orbui.dev",
    "originUrl": "https://orbui.dev/components/analyzing-field",
    "status": "collected",
    "description": "源自 orbui.dev 的 Analyzing Field 组件，已适配 React + Tailwind，支持卡片内原地交互预览。",
    "tags": ["orbui","Analyzing","Component"],
    "componentKey": "orbui-analyzing-field-demo"
  },
  {
    "id": "orbui-animated-number",
    "name": "Animated Number",
    "nameCn": "Animated Number · orbui.dev",
    "category": "component",
    "siteId": "orbui",
    "siteName": "orbui.dev",
    "siteUrl": "https://orbui.dev",
    "originUrl": "https://orbui.dev/components/animated-number",
    "status": "collected",
    "description": "源自 orbui.dev 的 Animated Number 组件，已适配 React + Tailwind，支持卡片内原地交互预览。",
    "tags": ["orbui","Animated","Component"],
    "componentKey": "orbui-animated-number-demo"
  },
  {
    "id": "orbui-approval-card",
    "name": "Approval Card",
    "nameCn": "Approval Card · orbui.dev",
    "category": "component",
    "siteId": "orbui",
    "siteName": "orbui.dev",
    "siteUrl": "https://orbui.dev",
    "originUrl": "https://orbui.dev/components/approval-card",
    "status": "collected",
    "description": "源自 orbui.dev 的 Approval Card 组件，已适配 React + Tailwind，支持卡片内原地交互预览。",
    "tags": ["orbui","Approval","Component"],
    "componentKey": "orbui-approval-card-demo"
  },
  {
    "id": "orbui-artifact-card",
    "name": "Artifact Card",
    "nameCn": "Artifact Card · orbui.dev",
    "category": "component",
    "siteId": "orbui",
    "siteName": "orbui.dev",
    "siteUrl": "https://orbui.dev",
    "originUrl": "https://orbui.dev/components/artifact-card",
    "status": "collected",
    "description": "源自 orbui.dev 的 Artifact Card 组件，已适配 React + Tailwind，支持卡片内原地交互预览。",
    "tags": ["orbui","Artifact","Component"],
    "componentKey": "orbui-artifact-card-demo"
  },
  {
    "id": "orbui-ascii-orb",
    "name": "Ascii Orb",
    "nameCn": "Ascii Orb · orbui.dev",
    "category": "component",
    "siteId": "orbui",
    "siteName": "orbui.dev",
    "siteUrl": "https://orbui.dev",
    "originUrl": "https://orbui.dev/components/ascii-orb",
    "status": "collected",
    "description": "源自 orbui.dev 的 Ascii Orb 组件，已适配 React + Tailwind，支持卡片内原地交互预览。",
    "tags": ["orbui","Ascii","Component"],
    "componentKey": "orbui-ascii-orb-demo"
  },
  {
    "id": "orbui-aspect-ratio-picker",
    "name": "Aspect Ratio Picker",
    "nameCn": "Aspect Ratio Picker · orbui.dev",
    "category": "component",
    "siteId": "orbui",
    "siteName": "orbui.dev",
    "siteUrl": "https://orbui.dev",
    "originUrl": "https://orbui.dev/components/aspect-ratio-picker",
    "status": "collected",
    "description": "源自 orbui.dev 的 Aspect Ratio Picker 组件，已适配 React + Tailwind，支持卡片内原地交互预览。",
    "tags": ["orbui","Aspect","Component"],
    "componentKey": "orbui-aspect-ratio-picker-demo"
  },
  {
    "id": "orbui-attachment-chip",
    "name": "Attachment Chip",
    "nameCn": "Attachment Chip · orbui.dev",
    "category": "component",
    "siteId": "orbui",
    "siteName": "orbui.dev",
    "siteUrl": "https://orbui.dev",
    "originUrl": "https://orbui.dev/components/attachment-chip",
    "status": "collected",
    "description": "源自 orbui.dev 的 Attachment Chip 组件，已适配 React + Tailwind，支持卡片内原地交互预览。",
    "tags": ["orbui","Attachment","Component"],
    "componentKey": "orbui-attachment-chip-demo"
  },
  {
    "id": "orbui-audio-waveform",
    "name": "Audio Waveform",
    "nameCn": "Audio Waveform · orbui.dev",
    "category": "component",
    "siteId": "orbui",
    "siteName": "orbui.dev",
    "siteUrl": "https://orbui.dev",
    "originUrl": "https://orbui.dev/components/audio-waveform",
    "status": "collected",
    "description": "源自 orbui.dev 的 Audio Waveform 组件，已适配 React + Tailwind，支持卡片内原地交互预览。",
    "tags": ["orbui","Audio","Component"],
    "componentKey": "orbui-audio-waveform-demo"
  },
  {
    "id": "originkit-3d-stagger-flip",
    "name": "3d Stagger Flip",
    "nameCn": "3d Stagger Flip · originkit.dev",
    "category": "component",
    "siteId": "originkit",
    "siteName": "originkit.dev",
    "siteUrl": "https://www.originkit.dev",
    "originUrl": "https://www.originkit.dev/components/3d-stagger-flip",
    "status": "collected",
    "description": "源自 originkit.dev 的 3d Stagger Flip 组件，已适配 React + Tailwind，支持卡片内原地交互预览。",
    "tags": ["originkit","3d","Component"],
    "componentKey": "originkit-3d-stagger-flip-demo"
  },
  {
    "id": "originkit-3d-text-unfold",
    "name": "3d Text Unfold",
    "nameCn": "3d Text Unfold · originkit.dev",
    "category": "component",
    "siteId": "originkit",
    "siteName": "originkit.dev",
    "siteUrl": "https://www.originkit.dev",
    "originUrl": "https://www.originkit.dev/components/3d-text-unfold",
    "status": "collected",
    "description": "源自 originkit.dev 的 3d Text Unfold 组件，已适配 React + Tailwind，支持卡片内原地交互预览。",
    "tags": ["originkit","3d","Component"],
    "componentKey": "originkit-3d-text-unfold-demo"
  },
  {
    "id": "originkit-abacus-drift",
    "name": "Abacus Drift",
    "nameCn": "Abacus Drift · originkit.dev",
    "category": "component",
    "siteId": "originkit",
    "siteName": "originkit.dev",
    "siteUrl": "https://www.originkit.dev",
    "originUrl": "https://www.originkit.dev/components/abacus-drift",
    "status": "collected",
    "description": "源自 originkit.dev 的 Abacus Drift 组件，已适配 React + Tailwind，支持卡片内原地交互预览。",
    "tags": ["originkit","Abacus","Component"],
    "componentKey": "originkit-abacus-drift-demo"
  },
  {
    "id": "originkit-accretion-disc",
    "name": "Accretion Disc",
    "nameCn": "Accretion Disc · originkit.dev",
    "category": "component",
    "siteId": "originkit",
    "siteName": "originkit.dev",
    "siteUrl": "https://www.originkit.dev",
    "originUrl": "https://www.originkit.dev/components/accretion-disc",
    "status": "collected",
    "description": "源自 originkit.dev 的 Accretion Disc 组件，已适配 React + Tailwind，支持卡片内原地交互预览。",
    "tags": ["originkit","Accretion","Component"],
    "componentKey": "originkit-accretion-disc-demo"
  },
  {
    "id": "originkit-acrylic-pour",
    "name": "Acrylic Pour",
    "nameCn": "Acrylic Pour · originkit.dev",
    "category": "component",
    "siteId": "originkit",
    "siteName": "originkit.dev",
    "siteUrl": "https://www.originkit.dev",
    "originUrl": "https://www.originkit.dev/components/acrylic-pour",
    "status": "collected",
    "description": "源自 originkit.dev 的 Acrylic Pour 组件，已适配 React + Tailwind，支持卡片内原地交互预览。",
    "tags": ["originkit","Acrylic","Component"],
    "componentKey": "originkit-acrylic-pour-demo"
  },
  {
    "id": "originkit-aether-sphere",
    "name": "Aether Sphere",
    "nameCn": "Aether Sphere · originkit.dev",
    "category": "component",
    "siteId": "originkit",
    "siteName": "originkit.dev",
    "siteUrl": "https://www.originkit.dev",
    "originUrl": "https://www.originkit.dev/components/aether-sphere",
    "status": "collected",
    "description": "源自 originkit.dev 的 Aether Sphere 组件，已适配 React + Tailwind，支持卡片内原地交互预览。",
    "tags": ["originkit","Aether","Component"],
    "componentKey": "originkit-aether-sphere-demo"
  },
  {
    "id": "originkit-aetherglint",
    "name": "Aetherglint",
    "nameCn": "Aetherglint · originkit.dev",
    "category": "component",
    "siteId": "originkit",
    "siteName": "originkit.dev",
    "siteUrl": "https://www.originkit.dev",
    "originUrl": "https://www.originkit.dev/components/aetherglint",
    "status": "collected",
    "description": "源自 originkit.dev 的 Aetherglint 组件，已适配 React + Tailwind，支持卡片内原地交互预览。",
    "tags": ["originkit","Aetherglint","Component"],
    "componentKey": "originkit-aetherglint-demo"
  },
  {
    "id": "originkit-aetherloom",
    "name": "Aetherloom",
    "nameCn": "Aetherloom · originkit.dev",
    "category": "component",
    "siteId": "originkit",
    "siteName": "originkit.dev",
    "siteUrl": "https://www.originkit.dev",
    "originUrl": "https://www.originkit.dev/components/aetherloom",
    "status": "collected",
    "description": "源自 originkit.dev 的 Aetherloom 组件，已适配 React + Tailwind，支持卡片内原地交互预览。",
    "tags": ["originkit","Aetherloom","Component"],
    "componentKey": "originkit-aetherloom-demo"
  },
  {
    "id": "originkit-album-cupola",
    "name": "Album Cupola",
    "nameCn": "Album Cupola · originkit.dev",
    "category": "component",
    "siteId": "originkit",
    "siteName": "originkit.dev",
    "siteUrl": "https://www.originkit.dev",
    "originUrl": "https://www.originkit.dev/components/album-cupola",
    "status": "collected",
    "description": "源自 originkit.dev 的 Album Cupola 组件，已适配 React + Tailwind，支持卡片内原地交互预览。",
    "tags": ["originkit","Album","Component"],
    "componentKey": "originkit-album-cupola-demo"
  },
  {
    "id": "originkit-amethyst-heart",
    "name": "Amethyst Heart",
    "nameCn": "Amethyst Heart · originkit.dev",
    "category": "component",
    "siteId": "originkit",
    "siteName": "originkit.dev",
    "siteUrl": "https://www.originkit.dev",
    "originUrl": "https://www.originkit.dev/components/amethyst-heart",
    "status": "collected",
    "description": "源自 originkit.dev 的 Amethyst Heart 组件，已适配 React + Tailwind，支持卡片内原地交互预览。",
    "tags": ["originkit","Amethyst","Component"],
    "componentKey": "originkit-amethyst-heart-demo"
  },
  {
    "id": "originkit-angler-pond",
    "name": "Angler Pond",
    "nameCn": "Angler Pond · originkit.dev",
    "category": "component",
    "siteId": "originkit",
    "siteName": "originkit.dev",
    "siteUrl": "https://www.originkit.dev",
    "originUrl": "https://www.originkit.dev/components/angler-pond",
    "status": "collected",
    "description": "源自 originkit.dev 的 Angler Pond 组件，已适配 React + Tailwind，支持卡片内原地交互预览。",
    "tags": ["originkit","Angler","Component"],
    "componentKey": "originkit-angler-pond-demo"
  },
  {
    "id": "originkit-angora-badge",
    "name": "Angora Badge",
    "nameCn": "Angora Badge · originkit.dev",
    "category": "component",
    "siteId": "originkit",
    "siteName": "originkit.dev",
    "siteUrl": "https://www.originkit.dev",
    "originUrl": "https://www.originkit.dev/components/angora-badge",
    "status": "collected",
    "description": "源自 originkit.dev 的 Angora Badge 组件，已适配 React + Tailwind，支持卡片内原地交互预览。",
    "tags": ["originkit","Angora","Component"],
    "componentKey": "originkit-angora-badge-demo"
  },
  {
    "id": "originkit-appear-text",
    "name": "Appear Text",
    "nameCn": "Appear Text · originkit.dev",
    "category": "component",
    "siteId": "originkit",
    "siteName": "originkit.dev",
    "siteUrl": "https://www.originkit.dev",
    "originUrl": "https://www.originkit.dev/components/appear-text",
    "status": "collected",
    "description": "源自 originkit.dev 的 Appear Text 组件，已适配 React + Tailwind，支持卡片内原地交互预览。",
    "tags": ["originkit","Appear","Component"],
    "componentKey": "originkit-appear-text-demo"
  },
  {
    "id": "originkit-apricot-gingham",
    "name": "Apricot Gingham",
    "nameCn": "Apricot Gingham · originkit.dev",
    "category": "component",
    "siteId": "originkit",
    "siteName": "originkit.dev",
    "siteUrl": "https://www.originkit.dev",
    "originUrl": "https://www.originkit.dev/components/apricot-gingham",
    "status": "collected",
    "description": "源自 originkit.dev 的 Apricot Gingham 组件，已适配 React + Tailwind，支持卡片内原地交互预览。",
    "tags": ["originkit","Apricot","Component"],
    "componentKey": "originkit-apricot-gingham-demo"
  },
  {
    "id": "originkit-arch-corridor",
    "name": "Arch Corridor",
    "nameCn": "Arch Corridor · originkit.dev",
    "category": "component",
    "siteId": "originkit",
    "siteName": "originkit.dev",
    "siteUrl": "https://www.originkit.dev",
    "originUrl": "https://www.originkit.dev/components/arch-corridor",
    "status": "collected",
    "description": "源自 originkit.dev 的 Arch Corridor 组件，已适配 React + Tailwind，支持卡片内原地交互预览。",
    "tags": ["originkit","Arch","Component"],
    "componentKey": "originkit-arch-corridor-demo"
  },
  {
    "id": "originkit-arrow-cross",
    "name": "Arrow Cross",
    "nameCn": "Arrow Cross · originkit.dev",
    "category": "component",
    "siteId": "originkit",
    "siteName": "originkit.dev",
    "siteUrl": "https://www.originkit.dev",
    "originUrl": "https://www.originkit.dev/components/arrow-cross",
    "status": "collected",
    "description": "源自 originkit.dev 的 Arrow Cross 组件，已适配 React + Tailwind，支持卡片内原地交互预览。",
    "tags": ["originkit","Arrow","Component"],
    "componentKey": "originkit-arrow-cross-demo"
  },
  {
    "id": "motionbrew-account-menu",
    "name": "Account Menu",
    "nameCn": "Account Menu · motion-brew.com",
    "category": "component",
    "siteId": "motionbrew",
    "siteName": "motion-brew.com",
    "siteUrl": "https://motion-brew.com",
    "originUrl": "https://motion-brew.com/components/account-menu",
    "status": "collected",
    "description": "源自 motion-brew.com 的 Account Menu 组件，已适配 React + Tailwind，支持卡片内原地交互预览。",
    "tags": ["motionbrew","Account","Component"],
    "componentKey": "motionbrew-account-menu-demo"
  },
  {
    "id": "motionbrew-action-menu",
    "name": "Action Menu",
    "nameCn": "Action Menu · motion-brew.com",
    "category": "component",
    "siteId": "motionbrew",
    "siteName": "motion-brew.com",
    "siteUrl": "https://motion-brew.com",
    "originUrl": "https://motion-brew.com/components/action-menu",
    "status": "collected",
    "description": "源自 motion-brew.com 的 Action Menu 组件，已适配 React + Tailwind，支持卡片内原地交互预览。",
    "tags": ["motionbrew","Action","Component"],
    "componentKey": "motionbrew-action-menu-demo"
  },
  {
    "id": "motionbrew-activity-grid",
    "name": "Activity Grid",
    "nameCn": "Activity Grid · motion-brew.com",
    "category": "component",
    "siteId": "motionbrew",
    "siteName": "motion-brew.com",
    "siteUrl": "https://motion-brew.com",
    "originUrl": "https://motion-brew.com/components/activity-grid",
    "status": "collected",
    "description": "源自 motion-brew.com 的 Activity Grid 组件，已适配 React + Tailwind，支持卡片内原地交互预览。",
    "tags": ["motionbrew","Activity","Component"],
    "componentKey": "motionbrew-activity-grid-demo"
  },
  {
    "id": "motionbrew-add-card",
    "name": "Add Card",
    "nameCn": "Add Card · motion-brew.com",
    "category": "component",
    "siteId": "motionbrew",
    "siteName": "motion-brew.com",
    "siteUrl": "https://motion-brew.com",
    "originUrl": "https://motion-brew.com/components/add-card",
    "status": "collected",
    "description": "源自 motion-brew.com 的 Add Card 组件，已适配 React + Tailwind，支持卡片内原地交互预览。",
    "tags": ["motionbrew","Add","Component"],
    "componentKey": "motionbrew-add-card-demo"
  },
  {
    "id": "motionbrew-amount-slider",
    "name": "Amount Slider",
    "nameCn": "Amount Slider · motion-brew.com",
    "category": "component",
    "siteId": "motionbrew",
    "siteName": "motion-brew.com",
    "siteUrl": "https://motion-brew.com",
    "originUrl": "https://motion-brew.com/components/amount-slider",
    "status": "collected",
    "description": "源自 motion-brew.com 的 Amount Slider 组件，已适配 React + Tailwind，支持卡片内原地交互预览。",
    "tags": ["motionbrew","Amount","Component"],
    "componentKey": "motionbrew-amount-slider-demo"
  },
  {
    "id": "motionbrew-annotation-text",
    "name": "Annotation Text",
    "nameCn": "Annotation Text · motion-brew.com",
    "category": "component",
    "siteId": "motionbrew",
    "siteName": "motion-brew.com",
    "siteUrl": "https://motion-brew.com",
    "originUrl": "https://motion-brew.com/components/annotation-text",
    "status": "collected",
    "description": "源自 motion-brew.com 的 Annotation Text 组件，已适配 React + Tailwind，支持卡片内原地交互预览。",
    "tags": ["motionbrew","Annotation","Component"],
    "componentKey": "motionbrew-annotation-text-demo"
  },
  {
    "id": "motionbrew-aura-card",
    "name": "Aura Card",
    "nameCn": "Aura Card · motion-brew.com",
    "category": "component",
    "siteId": "motionbrew",
    "siteName": "motion-brew.com",
    "siteUrl": "https://motion-brew.com",
    "originUrl": "https://motion-brew.com/components/aura-card",
    "status": "collected",
    "description": "源自 motion-brew.com 的 Aura Card 组件，已适配 React + Tailwind，支持卡片内原地交互预览。",
    "tags": ["motionbrew","Aura","Component"],
    "componentKey": "motionbrew-aura-card-demo"
  },
  {
    "id": "motionbrew-auth-card",
    "name": "Auth Card",
    "nameCn": "Auth Card · motion-brew.com",
    "category": "component",
    "siteId": "motionbrew",
    "siteName": "motion-brew.com",
    "siteUrl": "https://motion-brew.com",
    "originUrl": "https://motion-brew.com/components/auth-card",
    "status": "collected",
    "description": "源自 motion-brew.com 的 Auth Card 组件，已适配 React + Tailwind，支持卡片内原地交互预览。",
    "tags": ["motionbrew","Auth","Component"],
    "componentKey": "motionbrew-auth-card-demo"
  },
  {
    "id": "motionbrew-avatar-testimonial",
    "name": "Avatar Testimonial",
    "nameCn": "Avatar Testimonial · motion-brew.com",
    "category": "component",
    "siteId": "motionbrew",
    "siteName": "motion-brew.com",
    "siteUrl": "https://motion-brew.com",
    "originUrl": "https://motion-brew.com/components/avatar-testimonial",
    "status": "collected",
    "description": "源自 motion-brew.com 的 Avatar Testimonial 组件，已适配 React + Tailwind，支持卡片内原地交互预览。",
    "tags": ["motionbrew","Avatar","Component"],
    "componentKey": "motionbrew-avatar-testimonial-demo"
  },
  {
    "id": "motionbrew-backspace-text",
    "name": "Backspace Text",
    "nameCn": "Backspace Text · motion-brew.com",
    "category": "component",
    "siteId": "motionbrew",
    "siteName": "motion-brew.com",
    "siteUrl": "https://motion-brew.com",
    "originUrl": "https://motion-brew.com/components/backspace-text",
    "status": "collected",
    "description": "源自 motion-brew.com 的 Backspace Text 组件，已适配 React + Tailwind，支持卡片内原地交互预览。",
    "tags": ["motionbrew","Backspace","Component"],
    "componentKey": "motionbrew-backspace-text-demo"
  },
  {
    "id": "motionbrew-bell-toggle",
    "name": "Bell Toggle",
    "nameCn": "Bell Toggle · motion-brew.com",
    "category": "component",
    "siteId": "motionbrew",
    "siteName": "motion-brew.com",
    "siteUrl": "https://motion-brew.com",
    "originUrl": "https://motion-brew.com/components/bell-toggle",
    "status": "collected",
    "description": "源自 motion-brew.com 的 Bell Toggle 组件，已适配 React + Tailwind，支持卡片内原地交互预览。",
    "tags": ["motionbrew","Bell","Component"],
    "componentKey": "motionbrew-bell-toggle-demo"
  },
  {
    "id": "motionbrew-bill-list",
    "name": "Bill List",
    "nameCn": "Bill List · motion-brew.com",
    "category": "component",
    "siteId": "motionbrew",
    "siteName": "motion-brew.com",
    "siteUrl": "https://motion-brew.com",
    "originUrl": "https://motion-brew.com/components/bill-list",
    "status": "collected",
    "description": "源自 motion-brew.com 的 Bill List 组件，已适配 React + Tailwind，支持卡片内原地交互预览。",
    "tags": ["motionbrew","Bill","Component"],
    "componentKey": "motionbrew-bill-list-demo"
  },
  {
    "id": "motionbrew-binary-text",
    "name": "Binary Text",
    "nameCn": "Binary Text · motion-brew.com",
    "category": "component",
    "siteId": "motionbrew",
    "siteName": "motion-brew.com",
    "siteUrl": "https://motion-brew.com",
    "originUrl": "https://motion-brew.com/components/binary-text",
    "status": "collected",
    "description": "源自 motion-brew.com 的 Binary Text 组件，已适配 React + Tailwind，支持卡片内原地交互预览。",
    "tags": ["motionbrew","Binary","Component"],
    "componentKey": "motionbrew-binary-text-demo"
  },
  {
    "id": "motionbrew-blur-accordion",
    "name": "Blur Accordion",
    "nameCn": "Blur Accordion · motion-brew.com",
    "category": "component",
    "siteId": "motionbrew",
    "siteName": "motion-brew.com",
    "siteUrl": "https://motion-brew.com",
    "originUrl": "https://motion-brew.com/components/blur-accordion",
    "status": "collected",
    "description": "源自 motion-brew.com 的 Blur Accordion 组件，已适配 React + Tailwind，支持卡片内原地交互预览。",
    "tags": ["motionbrew","Blur","Component"],
    "componentKey": "motionbrew-blur-accordion-demo"
  },
  {
    "id": "motionbrew-blur-text",
    "name": "Blur Text",
    "nameCn": "Blur Text · motion-brew.com",
    "category": "component",
    "siteId": "motionbrew",
    "siteName": "motion-brew.com",
    "siteUrl": "https://motion-brew.com",
    "originUrl": "https://motion-brew.com/components/blur-text",
    "status": "collected",
    "description": "源自 motion-brew.com 的 Blur Text 组件，已适配 React + Tailwind，支持卡片内原地交互预览。",
    "tags": ["motionbrew","Blur","Component"],
    "componentKey": "motionbrew-blur-text-demo"
  },
  {
    "id": "motionbrew-booking-card",
    "name": "Booking Card",
    "nameCn": "Booking Card · motion-brew.com",
    "category": "component",
    "siteId": "motionbrew",
    "siteName": "motion-brew.com",
    "siteUrl": "https://motion-brew.com",
    "originUrl": "https://motion-brew.com/components/booking-card",
    "status": "collected",
    "description": "源自 motion-brew.com 的 Booking Card 组件，已适配 React + Tailwind，支持卡片内原地交互预览。",
    "tags": ["motionbrew","Booking","Component"],
    "componentKey": "motionbrew-booking-card-demo"
  },
  {
    "id": "awesmos-library",
    "name": "Awesmos Library",
    "nameCn": "Awesmos Library · awesmos.com",
    "category": "block",
    "siteId": "awesmos",
    "siteName": "awesmos.com",
    "siteUrl": "https://awesmos.com",
    "originUrl": "https://awesmos.com/?library=components",
    "status": "collected",
    "description": "源自 awesmos.com 的 Awesmos Library 业务区块，页面级布局与真实数据密度，可直接作为后台模块落地。",
    "tags": ["awesmos","Awesmos","Block"],
    "componentKey": "awesmos-library-demo"
  },
  {
    "id": "veloraui-3d-card",
    "name": "3d Card",
    "nameCn": "3d Card · velora.colorlib.com",
    "category": "component",
    "siteId": "veloraui",
    "siteName": "velora.colorlib.com",
    "siteUrl": "https://velora.colorlib.com",
    "originUrl": "https://velora.colorlib.com/components/3d-card",
    "status": "collected",
    "description": "源自 velora.colorlib.com 的 3d Card 组件，已适配 React + Tailwind，支持卡片内原地交互预览。",
    "tags": ["veloraui","3d","Component"],
    "componentKey": "veloraui-3d-card-demo"
  },
  {
    "id": "veloraui-3d-marquee",
    "name": "3d Marquee",
    "nameCn": "3d Marquee · velora.colorlib.com",
    "category": "component",
    "siteId": "veloraui",
    "siteName": "velora.colorlib.com",
    "siteUrl": "https://velora.colorlib.com",
    "originUrl": "https://velora.colorlib.com/components/3d-marquee",
    "status": "collected",
    "description": "源自 velora.colorlib.com 的 3d Marquee 组件，已适配 React + Tailwind，支持卡片内原地交互预览。",
    "tags": ["veloraui","3d","Component"],
    "componentKey": "veloraui-3d-marquee-demo"
  },
  {
    "id": "veloraui-3d-pin",
    "name": "3d Pin",
    "nameCn": "3d Pin · velora.colorlib.com",
    "category": "component",
    "siteId": "veloraui",
    "siteName": "velora.colorlib.com",
    "siteUrl": "https://velora.colorlib.com",
    "originUrl": "https://velora.colorlib.com/components/3d-pin",
    "status": "collected",
    "description": "源自 velora.colorlib.com 的 3d Pin 组件，已适配 React + Tailwind，支持卡片内原地交互预览。",
    "tags": ["veloraui","3d","Component"],
    "componentKey": "veloraui-3d-pin-demo"
  },
  {
    "id": "veloraui-ai",
    "name": "Ai",
    "nameCn": "Ai · velora.colorlib.com",
    "category": "component",
    "siteId": "veloraui",
    "siteName": "velora.colorlib.com",
    "siteUrl": "https://velora.colorlib.com",
    "originUrl": "https://velora.colorlib.com/components/ai",
    "status": "collected",
    "description": "源自 velora.colorlib.com 的 Ai 组件，已适配 React + Tailwind，支持卡片内原地交互预览。",
    "tags": ["veloraui","Ai","Component"],
    "componentKey": "veloraui-ai-demo"
  },
  {
    "id": "veloraui-animated-beam",
    "name": "Animated Beam",
    "nameCn": "Animated Beam · velora.colorlib.com",
    "category": "component",
    "siteId": "veloraui",
    "siteName": "velora.colorlib.com",
    "siteUrl": "https://velora.colorlib.com",
    "originUrl": "https://velora.colorlib.com/components/animated-beam",
    "status": "collected",
    "description": "源自 velora.colorlib.com 的 Animated Beam 组件，已适配 React + Tailwind，支持卡片内原地交互预览。",
    "tags": ["veloraui","Animated","Component"],
    "componentKey": "veloraui-animated-beam-demo"
  },
  {
    "id": "veloraui-animated-gradient-text",
    "name": "Animated Gradient Text",
    "nameCn": "Animated Gradient Text · velora.colorlib.com",
    "category": "component",
    "siteId": "veloraui",
    "siteName": "velora.colorlib.com",
    "siteUrl": "https://velora.colorlib.com",
    "originUrl": "https://velora.colorlib.com/components/animated-gradient-text",
    "status": "collected",
    "description": "源自 velora.colorlib.com 的 Animated Gradient Text 组件，已适配 React + Tailwind，支持卡片内原地交互预览。",
    "tags": ["veloraui","Animated","Component"],
    "componentKey": "veloraui-animated-gradient-text-demo"
  },
  {
    "id": "veloraui-animated-list",
    "name": "Animated List",
    "nameCn": "Animated List · velora.colorlib.com",
    "category": "component",
    "siteId": "veloraui",
    "siteName": "velora.colorlib.com",
    "siteUrl": "https://velora.colorlib.com",
    "originUrl": "https://velora.colorlib.com/components/animated-list",
    "status": "collected",
    "description": "源自 velora.colorlib.com 的 Animated List 组件，已适配 React + Tailwind，支持卡片内原地交互预览。",
    "tags": ["veloraui","Animated","Component"],
    "componentKey": "veloraui-animated-list-demo"
  },
  {
    "id": "veloraui-animated-modal",
    "name": "Animated Modal",
    "nameCn": "Animated Modal · velora.colorlib.com",
    "category": "component",
    "siteId": "veloraui",
    "siteName": "velora.colorlib.com",
    "siteUrl": "https://velora.colorlib.com",
    "originUrl": "https://velora.colorlib.com/components/animated-modal",
    "status": "collected",
    "description": "源自 velora.colorlib.com 的 Animated Modal 组件，已适配 React + Tailwind，支持卡片内原地交互预览。",
    "tags": ["veloraui","Animated","Component"],
    "componentKey": "veloraui-animated-modal-demo"
  },
  {
    "id": "veloraui-animated-sidebar",
    "name": "Animated Sidebar",
    "nameCn": "Animated Sidebar · velora.colorlib.com",
    "category": "component",
    "siteId": "veloraui",
    "siteName": "velora.colorlib.com",
    "siteUrl": "https://velora.colorlib.com",
    "originUrl": "https://velora.colorlib.com/components/animated-sidebar",
    "status": "collected",
    "description": "源自 velora.colorlib.com 的 Animated Sidebar 组件，已适配 React + Tailwind，支持卡片内原地交互预览。",
    "tags": ["veloraui","Animated","Component"],
    "componentKey": "veloraui-animated-sidebar-demo"
  },
  {
    "id": "veloraui-animated-tabs",
    "name": "Animated Tabs",
    "nameCn": "Animated Tabs · velora.colorlib.com",
    "category": "component",
    "siteId": "veloraui",
    "siteName": "velora.colorlib.com",
    "siteUrl": "https://velora.colorlib.com",
    "originUrl": "https://velora.colorlib.com/components/animated-tabs",
    "status": "collected",
    "description": "源自 velora.colorlib.com 的 Animated Tabs 组件，已适配 React + Tailwind，支持卡片内原地交互预览。",
    "tags": ["veloraui","Animated","Component"],
    "componentKey": "veloraui-animated-tabs-demo"
  },
  {
    "id": "veloraui-animated-testimonials",
    "name": "Animated Testimonials",
    "nameCn": "Animated Testimonials · velora.colorlib.com",
    "category": "component",
    "siteId": "veloraui",
    "siteName": "velora.colorlib.com",
    "siteUrl": "https://velora.colorlib.com",
    "originUrl": "https://velora.colorlib.com/components/animated-testimonials",
    "status": "collected",
    "description": "源自 velora.colorlib.com 的 Animated Testimonials 组件，已适配 React + Tailwind，支持卡片内原地交互预览。",
    "tags": ["veloraui","Animated","Component"],
    "componentKey": "veloraui-animated-testimonials-demo"
  },
  {
    "id": "veloraui-animated-tooltip",
    "name": "Animated Tooltip",
    "nameCn": "Animated Tooltip · velora.colorlib.com",
    "category": "component",
    "siteId": "veloraui",
    "siteName": "velora.colorlib.com",
    "siteUrl": "https://velora.colorlib.com",
    "originUrl": "https://velora.colorlib.com/components/animated-tooltip",
    "status": "collected",
    "description": "源自 velora.colorlib.com 的 Animated Tooltip 组件，已适配 React + Tailwind，支持卡片内原地交互预览。",
    "tags": ["veloraui","Animated","Component"],
    "componentKey": "veloraui-animated-tooltip-demo"
  },
  {
    "id": "veloraui-apple-cards-carousel",
    "name": "Apple Cards Carousel",
    "nameCn": "Apple Cards Carousel · velora.colorlib.com",
    "category": "component",
    "siteId": "veloraui",
    "siteName": "velora.colorlib.com",
    "siteUrl": "https://velora.colorlib.com",
    "originUrl": "https://velora.colorlib.com/components/apple-cards-carousel",
    "status": "collected",
    "description": "源自 velora.colorlib.com 的 Apple Cards Carousel 组件，已适配 React + Tailwind，支持卡片内原地交互预览。",
    "tags": ["veloraui","Apple","Component"],
    "componentKey": "veloraui-apple-cards-carousel-demo"
  },
  {
    "id": "veloraui-aurora-background",
    "name": "Aurora Background",
    "nameCn": "Aurora Background · velora.colorlib.com",
    "category": "component",
    "siteId": "veloraui",
    "siteName": "velora.colorlib.com",
    "siteUrl": "https://velora.colorlib.com",
    "originUrl": "https://velora.colorlib.com/components/aurora-background",
    "status": "collected",
    "description": "源自 velora.colorlib.com 的 Aurora Background 组件，已适配 React + Tailwind，支持卡片内原地交互预览。",
    "tags": ["veloraui","Aurora","Component"],
    "componentKey": "veloraui-aurora-background-demo"
  },
  {
    "id": "veloraui-avatar-circles",
    "name": "Avatar Circles",
    "nameCn": "Avatar Circles · velora.colorlib.com",
    "category": "component",
    "siteId": "veloraui",
    "siteName": "velora.colorlib.com",
    "siteUrl": "https://velora.colorlib.com",
    "originUrl": "https://velora.colorlib.com/components/avatar-circles",
    "status": "collected",
    "description": "源自 velora.colorlib.com 的 Avatar Circles 组件，已适配 React + Tailwind，支持卡片内原地交互预览。",
    "tags": ["veloraui","Avatar","Component"],
    "componentKey": "veloraui-avatar-circles-demo"
  },
  {
    "id": "veloraui-background-beams",
    "name": "Background Beams",
    "nameCn": "Background Beams · velora.colorlib.com",
    "category": "component",
    "siteId": "veloraui",
    "siteName": "velora.colorlib.com",
    "siteUrl": "https://velora.colorlib.com",
    "originUrl": "https://velora.colorlib.com/components/background-beams",
    "status": "collected",
    "description": "源自 velora.colorlib.com 的 Background Beams 组件，已适配 React + Tailwind，支持卡片内原地交互预览。",
    "tags": ["veloraui","Background","Component"],
    "componentKey": "veloraui-background-beams-demo"
  },
];
