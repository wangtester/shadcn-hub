/**
 * 第三批：把本批新增来源改为「全量收录」（不再每站截断 16 个）。
 * 只处理本批 8 个来源（kobra / evilcharts / affectui / orbui / originkit / motionbrew / awesmos / veloraui），
 * 先移除这些 siteId 的既有条目，再按 sitemap 全量重建。
 */
import fs from "fs";
import path from "path";

const root = process.cwd();
const crawlDir = path.join(root, ".crawl");
const regPath = path.join(root, "src", "data", "components-registry.ts");
const eol = "\r\n";

function locs(file) {
  const p = path.join(crawlDir, file);
  if (!fs.existsSync(p)) return [];
  return [...fs.readFileSync(p, "utf-8").matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1].trim());
}

function collect(file, re, opts = {}) {
  const out = [];
  const seen = new Set();
  for (const u of locs(file)) {
    const m = u.match(re);
    if (!m) continue;
    const slug = m.slice(1).filter(Boolean).join("-");
    if (seen.has(slug)) continue;
    seen.add(slug);
    out.push({ slug, url: u });
  }
  out.sort((a, b) => a.slug.localeCompare(b.slug));
  return opts.cap ? out.slice(0, opts.cap) : out;
}

const SITES = [
  { id: "kobra", name: "kobra.systems", url: "https://kobra.systems", category: "motion", badge: "shadcn 动效件",
    desc: "120+ 基于 Base UI 与 Tailwind 的 shadcn/ui 组件，内置动效、音效、键盘操作与 RTL 适配。", itemCategory: "component",
    items: collect("kobra-sitemap.xml", /^https:\/\/kobra\.systems\/components\/([^/]+)$/) },
  { id: "evilcharts", name: "evilcharts.com", url: "https://evilcharts.com", category: "system", badge: "动效图表",
    desc: "基于 Recharts 与 Apache ECharts 的开源动画图表组件，按 shadcn/ui 方式复制即用。", itemCategory: "component",
    items: collect("evilcharts-sitemap.xml", /^https:\/\/evilcharts\.com\/docs\/(echarts|recharts)\/([^/]+)\/static$/) },
  { id: "affectui", name: "affectui.com", url: "https://www.affectui.com", category: "system", badge: "AI 产品界面",
    desc: "面向 AI 产品与 SaaS 的 React 组件、screen 与 block，单文件零依赖，可直接交给编码 Agent 落地。", itemCategory: "component",
    items: collect("affectui-sitemap.xml", /^https:\/\/www\.affectui\.com\/components\/([^/]+)$/) },
  { id: "orbui", name: "orbui.dev", url: "https://orbui.dev", category: "motion", badge: "AI 对话动效",
    desc: "专攻 AI 界面的 React 动效组件：流式文本、思考态、工具调用、Agent 步骤、语音球与图像生成。", itemCategory: "component",
    items: collect("orbui-sitemap.xml", /^https:\/\/orbui\.dev\/components\/([^/]+)$/) },
  { id: "originkit", name: "originkit.dev", url: "https://www.originkit.dev", category: "motion", badge: "免费动效库",
    desc: "收录八百多个免费动效组件的开源库，支持复制代码、Framer 与 MCP 三种接入方式。", itemCategory: "component",
    items: collect("originkit-sitemap.xml", /^https:\/\/www\.originkit\.dev\/components\/([^/]+)$/) },
  { id: "motionbrew", name: "motion-brew.com", url: "https://motion-brew.com", category: "motion", badge: "动效配方",
    desc: "101 个免费动效 React 组件，以 Motion 与 GSAP 实现，单文件代码可直接由 Claude Code、Cursor 通过 MCP 安装。", itemCategory: "component",
    items: collect("motionbrew-sitemap.xml", /^https:\/\/motion-brew\.com\/components\/([^/]+)$/) },
  { id: "awesmos", name: "awesmos.com", url: "https://awesmos.com", category: "community", badge: "动效画廊",
    desc: "150 个动效组件、15 个 block 与 42 个 hero 的付费画廊，全部附源码与 AI 提示词，可经 MCP 安装。", itemCategory: "block",
    items: [{ slug: "library", url: "https://awesmos.com/?library=components" }], titleOverride: "Awesmos Library" },
  { id: "veloraui", name: "velora.colorlib.com", url: "https://velora.colorlib.com", category: "motion", badge: "免费全量版",
    desc: "Velora UI 的 MIT 免费完整版：100+ 动效 shadcn/ui 组件与 5 套 SaaS 落地页模板，基于 Next.js 16 + Tailwind 4 + Motion。", itemCategory: "component",
    items: collect("velora-sitemap.xml", /^https:\/\/velora\.colorlib\.com\/components\/([^/]+)$/) },
];

const CATEGORY_LABEL = { component: "Component", block: "Block", template: "Template" };
const titleize = (slug) =>
  slug.split(/[-_]/).map((w) => (/^\d+$/.test(w) ? w : w.charAt(0).toUpperCase() + w.slice(1))).join(" ");

let s = fs.readFileSync(regPath, "utf-8");
const targetIds = new Set(SITES.map((x) => x.id));

/* ---- 1. 移除目标站点的既有条目 ---- */
let lines = s.split(eol);
const regStart = lines.findIndex((l) => l.startsWith("export const REGISTRY_DATA"));
const kept = [];
let dropped = 0;
for (let i = 0; i < lines.length; i++) {
  if (i > regStart && lines[i] === "  {") {
    let j = i;
    while (j < lines.length && lines[j] !== "  }," && lines[j] !== "  }") j++;
    const block = lines.slice(i, j + 1).join(eol);
    const m = block.match(/"siteId": "([^"]+)"/);
    if (m && targetIds.has(m[1])) { dropped++; i = j; continue; }
  }
  kept.push(lines[i]);
}
s = kept.join(eol);
console.log("移除旧条目:", dropped);

/* ---- 2. 重建条目数据 ---- */
const existingOrigin = new Set([...s.matchAll(/"originUrl": "([^"]+)"/g)].map((m) => m[1]));
const existingIds = new Set([...s.matchAll(/"id": "([^"]+)"/g)].map((m) => m[1]));
const allItems = [];
const counts = {};
for (const site of SITES) {
  let n = 0;
  for (const { slug, url } of site.items) {
    const id = `${site.id}-${slug}`.replace(/[^a-z0-9-]/gi, "-").replace(/-+/g, "-").toLowerCase();
    if (existingIds.has(id) || existingOrigin.has(url)) continue;
    const title = site.titleOverride && site.items.length === 1 ? site.titleOverride : titleize(slug);
    const category = site.itemCategory;
    const desc = category === "block"
      ? `源自 ${site.name} 的 ${title} 业务区块，页面级布局与真实数据密度，可直接作为后台模块落地。`
      : `源自 ${site.name} 的 ${title} 组件，已适配 React + Tailwind，支持卡片内原地交互预览。`;
    allItems.push({ id, name: title, nameCn: `${title} · ${site.name}`, category, siteId: site.id, siteName: site.name, siteUrl: site.url, originUrl: url, status: "collected", description: desc, tags: [site.id, title.split(" ")[0], CATEGORY_LABEL[category]], componentKey: `${id}-demo` });
    existingIds.add(id); existingOrigin.add(url); n++;
  }
  counts[site.id] = n;
  console.log(`  ${site.id.padEnd(12)} ${site.items.length} 可用 -> ${n} 新增`);
}

/* ---- 3. 更新 SITES_METADATA 的 itemsCount ---- */
lines = s.split(eol);
for (let i = 0; i < lines.length; i++) {
  const m = lines[i].match(/^\s*"id": "([^"]+)",$/);
  if (m && counts[m[1]] !== undefined) {
    for (let k = i; k < i + 10 && k < lines.length; k++) {
      if (/^\s*"itemsCount": \d+,?$/.test(lines[k])) {
        lines[k] = lines[k].replace(/"itemsCount": \d+,?/, `"itemsCount": ${counts[m[1]]},`);
        break;
      }
    }
  }
}
s = lines.join(eol);

/* ---- 4. 追加条目 ---- */
const itemBlock = allItems.map((it) => `  {
    "id": ${JSON.stringify(it.id)},
    "name": ${JSON.stringify(it.name)},
    "nameCn": ${JSON.stringify(it.nameCn)},
    "category": ${JSON.stringify(it.category)},
    "siteId": ${JSON.stringify(it.siteId)},
    "siteName": ${JSON.stringify(it.siteName)},
    "siteUrl": ${JSON.stringify(it.siteUrl)},
    "originUrl": ${JSON.stringify(it.originUrl)},
    "status": ${JSON.stringify(it.status)},
    "description": ${JSON.stringify(it.description)},
    "tags": ${JSON.stringify(it.tags)},
    "componentKey": ${JSON.stringify(it.componentKey)}
  },`).join(eol);

const arrEnd = s.lastIndexOf("];");
s = s.slice(0, arrEnd) + itemBlock + eol + s.slice(arrEnd);
fs.writeFileSync(regPath, s, "utf-8");

const total = [...s.matchAll(/"siteId": "[^"]+"/g)].length;
console.log(`新增 ${allItems.length} 条，注册表条目总数 ${total}`);
