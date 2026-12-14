/**
 * Panelo UI 免费（MIT）条目收录脚本
 * ---------------------------------
 * 只收录 paneloui.com 的 28 个免费组件与整页（MIT 授权，允许复制/商用）。
 * 17 个 Pro 条目（@panelo-pro，单人授权、禁止进入公共仓库）不写入注册表。
 *
 * 幂等：已存在的 id 会跳过；重复执行不会产生重复项。
 * 用法：node scripts/ingest-panelo-registry.mjs
 */
import fs from "node:fs";
import path from "node:path";

const REGISTRY = path.join(process.cwd(), "src", "data", "components-registry.ts");
const SITE_URL = "https://www.paneloui.com";
const SITE_NAME = "paneloui.com";

const SITE_META = {
  id: "panelo",
  name: SITE_NAME,
  url: SITE_URL,
  category: "system",
  badge: "Base UI 整页仪表盘",
  desc: "整页级 shadcn/Base UI 仪表盘库：分析页、表格、日历排班、档案、登录、侧边栏与 8 款图表，全部以源码安装；本仓收录其 28 个免费（MIT）条目，17 个 Pro 整页按授权不收录。",
  itemsCount: 0,
};

const items = [
  // ---------- Charts (8, 免费) ----------
  {
    slug: "sales-trend",
    name: "Sales Trend",
    nameCn: "像素马赛克销售趋势",
    category: "component",
    desc: "用户增长像素柱状图：周/月/年切换，悬停显示新增与存量用户的拆分读数。",
    tags: ["Chart", "Pixel", "Analytics"],
  },
  {
    slug: "revenue-chart",
    name: "Revenue Lines",
    nameCn: "双序列营收折线",
    category: "component",
    desc: "双线营收图，键盘左右方向键可逐点浏览，并同步显示悬停读数。",
    tags: ["Chart", "Line", "Keyboard"],
  },
  {
    slug: "trends-chart",
    name: "Trends Chart",
    nameCn: "三序列趋势折线",
    category: "component",
    desc: "营销三序列趋势图：3M/6M/12M 区间切换，图例可逐条开关并显示环比变化。",
    tags: ["Chart", "Trend", "Legend"],
  },
  {
    slug: "balance-chart",
    name: "Balance Chart",
    nameCn: "月度堆叠余额柱",
    category: "component",
    desc: "堆叠月度余额柱状图，悬停展开构成明细，并可切换到表格视图核对数字。",
    tags: ["Chart", "Stacked", "Table"],
  },
  {
    slug: "activity-heatmap",
    name: "Activity Heatmap",
    nameCn: "小时×天活动热力",
    category: "component",
    desc: "按小时与星期的访问热力图，含灰色预测格、日/周/月视图切换与键盘可点选单元格。",
    tags: ["Chart", "Heatmap", "Forecast"],
  },
  {
    slug: "contribution-chart",
    name: "Contribution Chart",
    nameCn: "年度贡献热力与 3D",
    category: "component",
    desc: "一年每日活跃度：日历热力与等距 3D 柱双视图，附总数、最忙一天与连续天数统计。",
    tags: ["Chart", "Calendar Heatmap", "3D"],
  },
  {
    slug: "link-graph",
    name: "Link Graph",
    nameCn: "引用关系网络图",
    category: "component",
    desc: "谁提及、链接与引用了某站点的关系网络，含中心节点、类型过滤与悬停高亮。",
    tags: ["Chart", "Graph", "Network"],
  },
  {
    slug: "pie-chart",
    name: "Rounded Pie",
    nameCn: "圆角间隙饼图",
    category: "component",
    desc: "带圆角与均等间隙的占比饼图，图例联动抬升对应切片并显示明细。",
    tags: ["Chart", "Pie", "Share"],
  },

  // ---------- Analytics pages (3, 免费) ----------
  {
    slug: "stats-1",
    name: "Social Overview",
    nameCn: "社媒总览分析页",
    category: "block",
    desc: "社媒 KPI 整页：各渠道周环比卡片、收入面积图悬停读数、受众年龄分布与发帖周视图。",
    tags: ["Analytics", "KPI", "Template"],
  },
  {
    slug: "stats-2",
    name: "Dashboard Overview",
    nameCn: "渠道目标看板页",
    category: "block",
    desc: "社媒看板整页：分渠道目标环、粉丝占比、全年互动小时热力与受众年龄分布。",
    tags: ["Analytics", "Gauge", "Template"],
  },
  {
    slug: "stats-3",
    name: "Crypto Portfolio",
    nameCn: "加密资产组合页",
    category: "block",
    desc: "组合页：行情胶囊、带游标的资产曲线、可搜索的市场表，以及充值/提现实时余额。",
    tags: ["Finance", "Portfolio", "Template"],
  },

  // ---------- Tables (2, 免费) ----------
  {
    slug: "tables-1",
    name: "Task Table",
    nameCn: "项目任务表",
    category: "block",
    desc: "项目任务表：关键词搜索、按负责人/到期日浏览、列排序与列表/表格双视图。",
    tags: ["Table", "Task", "Sort"],
  },
  {
    slug: "tables-2",
    name: "Records Table",
    nameCn: "通用记录表",
    category: "block",
    desc: "数据库式记录表：保存视图、阶段过滤胶囊、行多选计数与 CSV 导出。",
    tags: ["Table", "Records", "CSV"],
  },

  // ---------- Project page (1, 免费) ----------
  {
    slug: "dashboard-pages-16",
    name: "My Week Dashboard",
    nameCn: "个人本周工作台",
    category: "block",
    desc: "个人周视图：冲刺工时与交付进度、我负责/我创建的问题流，点击即可推进状态。",
    tags: ["Project", "Issue", "Template"],
  },

  // ---------- Calendars (3, 免费) ----------
  {
    slug: "dashboard-pages-13",
    name: "Home Care Schedule",
    nameCn: "护理派单排班板",
    category: "block",
    desc: "护理派单板：护理员时间轴、实时状态色、行车时长与 now line，支持新增到访与区域过滤。",
    tags: ["Calendar", "Dispatch", "Template"],
  },
  {
    slug: "calendars-3",
    name: "Planner Calendar",
    nameCn: "周计划日历",
    category: "block",
    desc: "周计划日历 + 待办侧栏：日/周/月视图、now line、点击时段即建事件，侧栏可折叠为抽屉。",
    tags: ["Calendar", "Planner", "Click to add"],
  },
  {
    slug: "calendars-4",
    name: "Appointment Calendar",
    nameCn: "预约排期日历",
    category: "block",
    desc: "工作室/诊所预约日历：员工列与时段点击预约、状态过滤、候补一键自动填充并支持撤销。",
    tags: ["Calendar", "Booking", "Waitlist"],
  },

  // ---------- Profiles (3, 免费) ----------
  {
    slug: "dashboard-pages-17",
    name: "CRM Company Page",
    nameCn: "CRM 公司档案页",
    category: "block",
    desc: "公司档案页：关系强度与最近邮件、带实时计数的下划线标签、按时间分组的时间线与可折叠详情。",
    tags: ["CRM", "Profile", "Timeline"],
  },
  {
    slug: "profile-pages-3",
    name: "CRM Contact Page",
    nameCn: "CRM 联系人档案页",
    category: "block",
    desc: "联系人档案：信息面板可按方向键或按钮重排、活动/任务/交易分段标签与任务状态菜单。",
    tags: ["CRM", "Contact", "Reorder"],
  },
  {
    slug: "profile-pages-1",
    name: "Designer Profile",
    nameCn: "设计师主页",
    category: "block",
    desc: "设计师主页：关注切换、雇佣请求、收藏，技能标签筛选案例列表。",
    tags: ["Profile", "Follow", "Skills"],
  },

  // ---------- Logins (3, 免费) ----------
  {
    slug: "login-pages-1",
    name: "Split Login Page",
    nameCn: "左右分栏登录页",
    category: "block",
    desc: "分栏登录：邮箱与密码实时校验、社交登录按钮，以及应用图标环绕的旋转动效。",
    tags: ["Auth", "Login", "Split"],
  },
  {
    slug: "login-pages-2",
    name: "Sign Up Flow",
    nameCn: "三步注册流程",
    category: "block",
    desc: "注册流程：账号校验、工作区实时 URL 预览、个人资料三步推进，进度条同步。",
    tags: ["Auth", "Sign up", "Stepper"],
  },
  {
    slug: "login-pages-3",
    name: "Painted Login Page",
    nameCn: "点彩画登录页",
    category: "block",
    desc: "纸卡叠加生成式点彩画的编辑风登录：输入时画面自己上色，表单就绪才浮现提交按钮。",
    tags: ["Auth", "Login", "Editorial"],
  },

  // ---------- Sidebars (2, 免费) ----------
  {
    slug: "sidebars-3",
    name: "Resource Sidebar",
    nameCn: "资源侧边栏",
    category: "block",
    desc: "图标栏 + 资源面板：集合列表可展开、More 浮层菜单与固定导入入口，四种布局同一套属性。",
    tags: ["Sidebar", "Rail", "Collections"],
  },
  {
    slug: "sidebars-4",
    name: "Workspace Sidebar",
    nameCn: "工作区侧边栏",
    category: "block",
    desc: "工作区侧栏：工作区切换器、按 / 聚焦的全量过滤搜索、可折叠空间树与内联创建。",
    tags: ["Sidebar", "Workspace", "Search"],
  },

  // ---------- Settings (1, 免费) ----------
  {
    slug: "settings-1",
    name: "Appearance Settings",
    nameCn: "外观设置页",
    category: "block",
    desc: "外观设置：品牌色板实时改变预览染色、表格密度卡片、保存与取消的脏状态提示。",
    tags: ["Settings", "Theme", "Tokens"],
  },

  // ---------- Elements (2, 免费) ----------
  {
    slug: "elements-1",
    name: "AI Workforce Section",
    nameCn: "AI 员工展示区",
    category: "block",
    desc: "AI 员工展示区：可视化的 Agent 卡条、居中标题与新增代理的调用入口。",
    tags: ["Section", "AI", "Cards"],
  },
  {
    slug: "elements-2",
    name: "AI Workforce Command",
    nameCn: "AI 员工命令面板",
    category: "block",
    desc: "AI 员工命令面板：代理与动作的模糊筛选，↑↓ 选中、回车执行的键盘操作流。",
    tags: ["Command", "AI", "Keyboard"],
  },
];

function buildRegistryItem(entry) {
  return {
    id: `panelo-${entry.slug}`,
    name: entry.name,
    nameCn: entry.nameCn,
    category: entry.category,
    siteId: "panelo",
    siteName: SITE_NAME,
    siteUrl: SITE_URL,
    originUrl: `${SITE_URL}/components/${entry.slug}`,
    status: "collected",
    description: entry.desc,
    tags: entry.tags,
    componentKey: `panelo-${entry.slug}`,
  };
}

function main() {
  const source = fs.readFileSync(REGISTRY, "utf8");

  const missing = items.filter((entry) => !source.includes(`"id": "panelo-${entry.slug}"`));
  let next = source;

  if (!source.includes(`"id": "panelo"`)) {
    const metaStart = next.indexOf("export const SITES_METADATA");
    const metaEnd = next.indexOf("\n];", metaStart);
    if (metaStart < 0 || metaEnd < 0) throw new Error("SITES_METADATA 未找到边界");
    const meta = { ...SITE_META, itemsCount: items.length };
    const block = `  ${JSON.stringify(meta, null, 2).split("\n").join("\n  ")},\n`;
    next = next.slice(0, metaEnd + 1) + block + next.slice(metaEnd + 1);
    console.log("✓ 写入 SITES_METADATA: panelo");
  } else {
    console.log("· SITES_METADATA 已存在 panelo，跳过");
  }

  if (missing.length) {
    const registryStart = next.indexOf("export const REGISTRY_DATA");
    const registryEnd = next.lastIndexOf("\n];");
    if (registryStart < 0 || registryEnd < 0) throw new Error("REGISTRY_DATA 未找到边界");
    const block = missing
      .map((entry) => {
        const item = buildRegistryItem(entry);
        return `  ${JSON.stringify(item, null, 2).split("\n").join("\n  ")},`;
      })
      .join("\n");
    next = `${next.slice(0, registryEnd)}\n${block}${next.slice(registryEnd)}`;
    console.log(`✓ 写入 ${missing.length} 条 REGISTRY_DATA: ${missing.map((entry) => entry.slug).join(", ")}`);
  } else {
    console.log("· 28 条 panelo 条目已全部存在，跳过");
  }

  if (next !== source) {
    fs.writeFileSync(REGISTRY, next, "utf8");
    console.log(`✓ ${path.relative(process.cwd(), REGISTRY)} 已更新`);
  } else {
    console.log("· 无改动");
  }
}

main();
