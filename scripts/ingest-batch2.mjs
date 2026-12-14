/**
 * 第二批接入脚本：把第二轮评论里确认收录的站点并入 shadcn-hub。
 * 数据源：.crawl 下的 sitemap；velora 为「换源」（沿用既有站点 id veloraui，替换来源与条目）。
 */
import fs from "fs";
import path from "path";

const root = process.cwd();
const crawlDir = path.join(root, ".crawl");
const regPath = path.join(root, "src", "data", "components-registry.ts");

function locs(file) {
  const p = path.join(crawlDir, file);
  if (!fs.existsSync(p)) return [];
  const xml = fs.readFileSync(p, "utf-8");
  return [...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1].trim());
}

function slugs(file, re, cap) {
  const out = [];
  for (const u of locs(file)) {
    const m = u.match(re);
    if (!m) continue;
    const slug = m.slice(1).filter(Boolean).join("-");
    if (!out.some((x) => x.slug === slug)) out.push({ slug, url: u });
  }
  return out.sort((a, b) => a.slug.localeCompare(b.slug)).slice(0, cap);
}

const SITES = [
  {
    id: "kobra",
    name: "kobra.systems",
    url: "https://kobra.systems",
    category: "motion",
    badge: "shadcn 动效件",
    desc: "120+ 基于 Base UI 与 Tailwind 的 shadcn/ui 组件，内置动效、音效、键盘操作与 RTL 适配。",
    itemCategory: "component",
    items: slugs("kobra-sitemap.xml", /^https:\/\/kobra\.systems\/components\/([^/]+)$/, 16),
    base: "https://kobra.systems/components/",
  },
  {
    id: "evilcharts",
    name: "evilcharts.com",
    url: "https://evilcharts.com",
    category: "system",
    badge: "动效图表",
    desc: "基于 Recharts 与 Apache ECharts 的开源动画图表组件，按 shadcn/ui 方式复制即用。",
    itemCategory: "component",
    items: slugs("evilcharts-sitemap.xml", /^https:\/\/evilcharts\.com\/docs\/(echarts|recharts)\/([^/]+)\/(?:static|blocks)$/, 16),
    base: "https://evilcharts.com/docs/",
  },
  {
    id: "affectui",
    name: "affectui.com",
    url: "https://www.affectui.com",
    category: "ai",
    badge: "AI 产品界面",
    desc: "面向 AI 产品与 SaaS 的 React 组件、screen 与 block，单文件零依赖，可直接交给编码 Agent 落地。",
    itemCategory: "component",
    items: slugs("affectui-sitemap.xml", /^https:\/\/www\.affectui\.com\/components\/([^/]+)$/, 16),
    base: "https://www.affectui.com/components/",
  },
  {
    id: "orbui",
    name: "orbui.dev",
    url: "https://orbui.dev",
    category: "ai",
    badge: "AI 对话动效",
    desc: "专攻 AI 界面的 React 动效组件：流式文本、思考态、工具调用、Agent 步骤、语音球与图像生成。",
    itemCategory: "component",
    items: slugs("orbui-sitemap.xml", /^https:\/\/orbui\.dev\/components\/([^/]+)$/, 16),
    base: "https://orbui.dev/components/",
  },
  {
    id: "originkit",
    name: "originkit.dev",
    url: "https://www.originkit.dev",
    category: "motion",
    badge: "免费动效库",
    desc: "收录八百多个免费动效组件的开源库，支持复制代码、Framer 与 MCP 三种接入方式。",
    itemCategory: "component",
    items: slugs("originkit-sitemap.xml", /^https:\/\/www\.originkit\.dev\/components\/([^/]+)$/, 16),
    base: "https://www.originkit.dev/components/",
  },
  {
    id: "motionbrew",
    name: "motion-brew.com",
    url: "https://motion-brew.com",
    category: "motion",
    badge: "动效配方",
    desc: "101 个免费动效 React 组件，以 Motion 与 GSAP 实现，单文件代码可直接由 Claude Code、Cursor 通过 MCP 安装。",
    itemCategory: "component",
    items: slugs("motionbrew-sitemap.xml", /^https:\/\/motion-brew\.com\/components\/([^/]+)$/, 16),
    base: "https://motion-brew.com/components/",
  },
  {
    id: "awesmos",
    name: "awesmos.com",
    url: "https://awesmos.com",
    category: "blocks",
    badge: "动效画廊",
    desc: "150 个动效组件、15 个 block 与 42 个 hero 的付费画廊，全部附源码与 AI 提示词，可经 MCP 安装。",
    itemCategory: "block",
    items: [{ slug: "library", url: "https://awesmos.com/?library=components" }],
    base: "https://awesmos.com/",
    titleOverride: "Awesmos Library",
  },
];

const VELORA = {
  id: "veloraui",
  name: "velora.colorlib.com",
  url: "https://velora.colorlib.com",
  itemCategory: "component",
  items: slugs("velora-sitemap.xml", /^https:\/\/velora\.colorlib\.com\/components\/([^/]+)$/, 16),
  base: "https://velora.colorlib.com/components/",
};

const CATEGORY_LABEL = { component: "Component", block: "Block", template: "Template" };
const titleize = (slug) =>
  slug
    .split(/[-_]/)
    .map((w) => (/^\d+$/.test(w) ? w : w.charAt(0).toUpperCase() + w.slice(1)))
    .join(" ");

let regFile = fs.readFileSync(regPath, "utf-8");
const existingIds = new Set([...regFile.matchAll(/"id":\s*"([^"]+)"/g)].map((m) => m[1]));
const existingOrigin = new Set([...regFile.matchAll(/"originUrl":\s*"([^"]+)"/g)].map((m) => m[1]));

function buildItems(site, siteName, siteUrl, base) {
  const out = [];
  for (const { slug, url } of site.items) {
    const id = `${site.id}-${slug}`.replace(/[^a-z0-9-]/gi, "-").replace(/-+/g, "-").toLowerCase();
    if (existingIds.has(id) || existingOrigin.has(url)) continue;
    const title = site.titleOverride && site.items.length === 1 ? site.titleOverride : titleize(slug);
    const category = site.itemCategory;
    const desc =
      category === "block"
        ? `源自 ${siteName} 的 ${title} 业务区块，页面级布局与真实数据密度，可直接作为后台模块落地。`
        : `源自 ${siteName} 的 ${title} 组件，已适配 React + Tailwind，支持卡片内原地交互预览。`;
    out.push({
      id,
      name: title,
      nameCn: `${title} · ${siteName}`,
      category,
      siteId: site.id,
      siteName,
      siteUrl,
      originUrl: url,
      status: "collected",
      description: desc,
      tags: [site.id, title.split(" ")[0], CATEGORY_LABEL[category]],
      componentKey: `${id}-demo`,
    });
    existingIds.add(id);
    existingOrigin.add(url);
  }
  return out;
}

/* ---------- 1. 删除旧 veloraui 条目（换源） ---------- */
const lines = regFile.split("\n");
const regStart = lines.findIndex((l) => l.startsWith("export const REGISTRY_DATA"));
const kept = [];
let dropped = 0;
for (let i = 0; i < lines.length; i++) {
  if (i > regStart && lines[i] === "  {") {
    let j = i;
    while (j < lines.length && lines[j] !== "  }," && lines[j] !== "  }") j++;
    const block = lines.slice(i, j + 1).join("\n");
    if (block.includes('"siteId": "veloraui"')) {
      dropped++;
      i = j;
      continue;
    }
  }
  kept.push(lines[i]);
}
regFile = kept.join("\n");
console.log(`veloraui 旧条目移除: ${dropped}`);

/* ---------- 2. 更新 veloraui 站点元数据 ---------- */
const metaPatch = {
  name: VELORA.name,
  url: VELORA.url,
  badge: "免费全量版",
  desc: "Velora UI 的 MIT 免费完整版：100+ 动效 shadcn/ui 组件与 5 套 SaaS 落地页模板，基于 Next.js 16 + Tailwind 4 + Motion。",
};
const m2 = regFile.split("\n");
const velIdx = m2.findIndex((l) => l.trim() === '"id": "veloraui",');
for (let i = velIdx; i < velIdx + 12 && i < m2.length; i++) {
  for (const [k, v] of Object.entries(metaPatch)) {
    const re = new RegExp(`^(\\s*)"${k}": ".*",$`);
    if (re.test(m2[i])) m2[i] = m2[i].replace(re, `$1"${k}": ${JSON.stringify(v)},`);
  }
  if (/^\s*"itemsCount":/.test(m2[i])) m2[i] = m2[i].replace(/^(\s*)"itemsCount": \d+,?$/, `$1"itemsCount": ${VELORA.items.length},`);
  if (m2[i] === "  },") break;
}
regFile = m2.join("\n");

/* ---------- 3. 追加新站点元数据 ---------- */
const newSites = [];
const newItems = [];
for (const site of SITES) {
  const items = buildItems(site, site.name, site.url, site.base);
  newItems.push(...items);
  newSites.push({ ...site, count: items.length });
  console.log(`${site.id.padEnd(14)} -> ${items.length} items`);
}
const veloraItems = buildItems(VELORA, VELORA.name, VELORA.url, VELORA.base);
newItems.push(...veloraItems);
console.log(`${VELORA.id.padEnd(14)} -> ${veloraItems.length} items (换源)`);

const metaBlock = newSites
  .map(
    (s) => `  {
    "id": ${JSON.stringify(s.id)},
    "name": ${JSON.stringify(s.name)},
    "url": ${JSON.stringify(s.url)},
    "category": ${JSON.stringify(s.category)},
    "badge": ${JSON.stringify(s.badge)},
    "desc": ${JSON.stringify(s.desc)},
    "itemsCount": ${s.count}
  },`
  )
  .join("\n");

const metaIdx = regFile.indexOf("export const REGISTRY_DATA");
const metaArrEnd = regFile.lastIndexOf("];", metaIdx);
regFile = regFile.slice(0, metaArrEnd) + metaBlock + "\n" + regFile.slice(metaArrEnd);

/* ---------- 4. 追加新条目 ---------- */
const itemBlock = newItems
  .map(
    (it) => `  {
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
  },`
  )
  .join("\n");

const regArrEnd = regFile.lastIndexOf("];");
regFile = regFile.slice(0, regArrEnd) + itemBlock + "\n" + regFile.slice(regArrEnd);
fs.writeFileSync(regPath, regFile, "utf-8");

/* ---------- 5. 站点页 ---------- */
for (const s of newSites) {
  const dir = path.join(root, "src", "app", "sites", s.id);
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(
    path.join(dir, "page.tsx"),
    `"use client";\n\nimport { SitePageTemplate } from "@/components/site-page-template";\n\nexport default function SitePage() {\n  return <SitePageTemplate siteId="${s.id}" />;\n}\n`,
    "utf-8"
  );
}

console.log(`\n新增站点 ${newSites.length}，新增条目 ${newItems.length}`);
fs.writeFileSync(
  path.join(crawlDir, "ingest-batch2-summary.json"),
  JSON.stringify({ sites: newSites.map(({ id, name, count }) => ({ id, name, count })), velora: veloraItems.length }, null, 2)
);
