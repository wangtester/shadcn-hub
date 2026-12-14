/**
 * 一次性抓取脚本：把评论里提到、但项目尚未收录的站点接入 shadcn-hub。
 * 数据源：.crawl 目录下的 sitemap（由外部下载），输出：
 *  1) SITES_METADATA 追加站点
 *  2) REGISTRY_DATA 追加条目
 *  3) src/app/sites/<id>/page.tsx
 */
import fs from "fs";
import path from "path";

const root = process.cwd();
const crawlDir = path.join(root, ".crawl");
const regPath = path.join(root, "src", "data", "components-registry.ts");

function locs(file) {
  if (!fs.existsSync(file)) return [];
  const xml = fs.readFileSync(file, "utf-8");
  return [...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1].trim());
}

function slugs(mapFile, re, cap) {
  return locs(path.join(crawlDir, mapFile))
    .map((u) => {
      const m = u.match(re);
      return m ? { slug: m[1], url: u } : null;
    })
    .filter(Boolean)
    .sort((a, b) => a.slug.localeCompare(b.slug))
    .slice(0, cap);
}

const SITES = [
  {
    id: "craftui",
    name: "craftui.space",
    url: "https://www.craftui.space",
    category: "community",
    badge: "AI 界面区块",
    desc: "面向 AI Agent 产品的一站式 shadcn 区块库，覆盖审批流、对话、计费、密钥管理等真实后台场景。",
    itemCategory: "block",
    items: slugs("craftui-sitemap.xml", /\/docs\/blocks\/([^/]+)$/, 16),
    urlPrefix: "https://www.craftui.space/docs/blocks/",
  },
  {
    id: "prestigeui",
    name: "prestigeui.com",
    url: "https://prestigeui.com",
    category: "motion",
    badge: "高级动效",
    desc: "强调「贵感」的动画组件库，含 8 种 Navbar、磁吸按钮、跑马灯、文字动效与图表组件。",
    itemCategory: "component",
    items: slugs("prestigeui-sitemap.xml", /^https:\/\/prestigeui\.com\/components\/([^/]+)$/, 16),
    urlPrefix: "https://prestigeui.com/components/",
  },
  {
    id: "designme",
    name: "designme.dev",
    url: "https://designme.dev",
    category: "system",
    badge: "Agent 对话 UI",
    desc: "专为 AI Agent 产品设计的组件集，涵盖思考过程、推理链路、模型选择与多智能体并行等界面。",
    itemCategory: "component",
    items: slugs("designme-sitemap.xml", /^https:\/\/designme\.dev\/components\/([^/]+)$/, 16),
    urlPrefix: "https://designme.dev/components/",
  },
  {
    id: "masterui",
    name: "ui.master.co",
    url: "https://ui.master.co",
    category: "system",
    badge: "原生 CSS 组件",
    desc: "基于 Master CSS tokens 的原生 HTML/CSS 组件与区块库，无框架依赖、体积极小。",
    itemCategory: "component",
    items: slugs("master-sitemap.xml", /^https:\/\/ui\.master\.co\/components\/([^/]+)$/, 16),
    urlPrefix: "https://ui.master.co/components/",
  },
  {
    id: "mintlify",
    name: "mintlify.design",
    url: "https://www.mintlify.design",
    category: "system",
    badge: "文档级组件",
    desc: "Mintlify 出品的文档与 API 界面组件体系，适合开发者文档、API 参考与更新日志页面。",
    itemCategory: "component",
    items: slugs("mintlify-sitemap.xml", /^https:\/\/www\.mintlify\.design\/components\/([^/]+)$/, 16),
    urlPrefix: "https://www.mintlify.design/components/",
  },
  {
    id: "cultui",
    name: "cult-ui.com",
    url: "https://www.cult-ui.com",
    category: "motion",
    badge: "实验组件",
    desc: "高产实验型 shadcn 扩展库，包含 Apple 设备拟真、AI Blob、3D 书本等强视觉组件。",
    itemCategory: "component",
    items: slugs("cultui-sitemap.xml", /^https:\/\/www\.cult-ui\.com\/docs\/components\/([^/]+)$/, 16),
    urlPrefix: "https://www.cult-ui.com/docs/components/",
  },
  {
    id: "uselayouts",
    name: "uselayouts.com",
    url: "https://uselayouts.com",
    category: "motion",
    badge: "布局动效",
    desc: "聚焦滚动与布局动画的组件库，每个动画组件都可直接在卡片内悬停预览。",
    itemCategory: "component",
    items: slugs("uselayouts-sitemap.xml", /^https:\/\/uselayouts\.com\/docs\/components\/([^/]+)$/, 16),
    urlPrefix: "https://uselayouts.com/docs/components/",
  },
  {
    id: "tailadmin",
    name: "tailadmin.com",
    url: "https://tailadmin.com",
    category: "system",
    badge: "后台模板",
    desc: "老牌 Tailwind 后台模板体系，提供 500+ 可直接复用的 Dashboard 组件与 9 套 SaaS 后台模板。",
    itemCategory: "block",
    items: [
      { slug: "react-components", url: "https://tailadmin.com/react-components" },
    ],
    urlPrefix: "https://tailadmin.com/",
  },
  {
    id: "designengineer",
    name: "designengineer.tools",
    url: "https://designengineer.tools",
    category: "community",
    badge: "工具导航",
    desc: "Design Engineer 工具导航站，聚合设计工程方向常用的组件、动效与 AI 工具。",
    itemCategory: "template",
    items: [{ slug: "index", url: "https://designengineer.tools" }],
    urlPrefix: "https://designengineer.tools/",
    titleOverride: "Design Engineer Tools",
  },
  {
    id: "motionprompt",
    name: "showheyohtaki.github.io",
    url: "https://showheyohtaki.github.io/motion-prompt",
    category: "community",
    badge: "动效提示词",
    desc: "把动效描述成提示词的轻量工具，让你用自然语言向 AI 描述并生成 Motion 动效。",
    itemCategory: "template",
    items: [{ slug: "motion-prompt", url: "https://showheyohtaki.github.io/motion-prompt" }],
    urlPrefix: "https://showheyohtaki.github.io/",
    titleOverride: "Motion Prompt",
  },
];

const CATEGORY_LABEL = { component: "Component", block: "Block", template: "Template" };

function titleize(slug) {
  return slug
    .split(/[-_]/)
    .map((w) => (/^\d+$/.test(w) ? w : w.charAt(0).toUpperCase() + w.slice(1)))
    .join(" ");
}

let regFile = fs.readFileSync(regPath, "utf-8");
const existingIds = new Set([...regFile.matchAll(/"id":\s*"([^"]+)"/g)].map((m) => m[1]));
const existingOrigin = new Set([...regFile.matchAll(/"originUrl":\s*"([^"]+)"/g)].map((m) => m[1]));

const newItems = [];
const newSites = [];

for (const site of SITES) {
  let count = 0;
  for (const { slug, url } of site.items) {
    const id = `${site.id}-${slug}`.replace(/[^a-z0-9-]/gi, "-").replace(/-+/g, "-").toLowerCase();
    if (existingIds.has(id) || existingOrigin.has(url)) continue;
    const title = site.titleOverride && site.items.length === 1 ? site.titleOverride : titleize(slug);
    const category = site.itemCategory;
    const desc =
      category === "block"
        ? `源自 ${site.name} 的 ${title} 业务区块，页面级布局与真实数据密度，可直接作为后台模块落地。`
        : category === "template"
        ? `源自 ${site.name} 的 ${title} 资源入口，已登记为可检索的实机资源。`
        : `源自 ${site.name} 的 ${title} 组件，已适配 React + Tailwind，支持卡片内原地交互预览。`;

    newItems.push({
      id,
      name: title,
      nameCn: `${title} · ${site.name}`,
      category,
      siteId: site.id,
      siteName: site.name,
      siteUrl: site.url,
      originUrl: url,
      status: "collected",
      description: desc,
      tags: [site.id, title.split(" ")[0], CATEGORY_LABEL[category]],
      componentKey: `${id}-demo`,
    });
    existingIds.add(id);
    existingOrigin.add(url);
    count++;
  }
  newSites.push({ ...site, count });
  console.log(`${site.id.padEnd(16)} -> ${count} items`);
}

/* ---------- 1. 追加 SITES_METADATA ---------- */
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

const metaAnchor = "export const REGISTRY_DATA";
const metaIdx = regFile.indexOf(metaAnchor);
const metaArrEnd = regFile.lastIndexOf("];", metaIdx);
regFile = regFile.slice(0, metaArrEnd) + metaBlock + "\n" + regFile.slice(metaArrEnd);

/* ---------- 2. 追加 REGISTRY_DATA ---------- */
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

/* ---------- 3. 生成站点页 ---------- */
for (const s of newSites) {
  const dir = path.join(root, "src", "app", "sites", s.id);
  fs.mkdirSync(dir, { recursive: true });
  const page = `"use client";

import { SitePageTemplate } from "@/components/site-page-template";

export default function SitePage() {
  return <SitePageTemplate siteId="${s.id}" />;
}
`;
  fs.writeFileSync(path.join(dir, "page.tsx"), page, "utf-8");
}

console.log(`\nSites added: ${newSites.length}, items added: ${newItems.length}`);
fs.writeFileSync(
  path.join(crawlDir, "ingest-summary.json"),
  JSON.stringify({ sites: newSites.map(({ id, name, count }) => ({ id, name, count })) }, null, 2)
);
