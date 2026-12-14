/**
 * Bklit UI 收录：23 个图表组件（/docs/components/*）+ Blocks + Recipes 两个合集页。
 * 图表另有 /charts/* 实机示例页，与组件页同源，不重复计数。
 */
import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const crawlDir = path.join(root, ".crawl");
const regPath = path.join(root, "src", "data", "components-registry.ts");
const eol = "\r\n";
const UA = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/126.0 Safari/537.36";

async function get(u, tries = 5) {
  for (let i = 0; i < tries; i++) {
    try {
      const r = await fetch(u, { headers: { "user-agent": UA }, signal: AbortSignal.timeout(25000) });
      if (!r.ok) throw new Error("HTTP " + r.status);
      return await r.text();
    } catch (e) {
      if (i === tries - 1) throw e;
      await new Promise((r) => setTimeout(r, 4000));
    }
  }
}

const sitemapFile = path.join(crawlDir, "bklit-sitemap.xml");
fs.mkdirSync(crawlDir, { recursive: true });
if (!fs.existsSync(sitemapFile)) fs.writeFileSync(sitemapFile, await get("https://bklit.com/sitemap.xml"), "utf-8");
const xml = fs.readFileSync(sitemapFile, "utf-8");
const locs = [...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1]);

const componentUrls = locs
  .map((u) => u.replace(/\/$/, ""))
  .filter((u) => /^https:\/\/bklit\.com\/docs\/components\/[^/]+$/.test(u))
  .sort();

const targets = [
  ...componentUrls.map((u) => ({ url: u, category: "component", slug: u.split("/").pop() })),
  { url: "https://bklit.com/blocks", category: "block", slug: "blocks" },
  { url: "https://bklit.com/recipes", category: "template", slug: "recipes" },
];

const clean = (s) => s.replace(/<[^>]*>/g, " ").replace(/&amp;/g, "&").replace(/&#x27;/g, "'").replace(/&quot;/g, '"').replace(/\s+/g, " ").trim();

const items = [];
for (const t of targets) {
  try {
    const html = await get(t.url);
    let name = clean((html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/i) || [])[1] || "");
    const desc = clean((html.match(/name="description"\s+content="([^"]*)"/i) || [])[1] || "");
    if (!name) name = t.slug;
    if (t.slug === "blocks") name = "Chart Blocks";
    if (t.slug === "recipes") name = "Chart Style Recipes";
    items.push({ ...t, name, description: desc });
    console.log("ok", t.category, t.slug, "|", name);
  } catch (e) {
    console.log("fail", t.url, e.message);
  }
}

const SITE = {
  id: "bklit",
  name: "bklit.com",
  url: "https://bklit.com",
  category: "system",
  badge: "动效图表",
  desc: "Bklit UI：23 套基于 shadcn/ui 的动效图表组件（面积/柱线/蜡烛/桑基/漏斗等），另含图表区块与样式配方，可复制代码或装到 v0。",
};

const CATEGORY_LABEL = { component: "Component", block: "Block", template: "Template" };

let s = fs.readFileSync(regPath, "utf-8");
let lines = s.split(eol);

/* 幂等清理 */
const regStart = lines.findIndex((l) => l.startsWith("export const REGISTRY_DATA"));
const kept = [];
let dropped = 0;
for (let i = 0; i < lines.length; i++) {
  if (i > regStart && lines[i] === "  {") {
    let j = i;
    while (j < lines.length && lines[j] !== "  }," && lines[j] !== "  }") j++;
    const block = lines.slice(i, j + 1).join(eol);
    if (block.includes('"siteId": "bklit"')) {
      dropped++;
      i = j;
      continue;
    }
  }
  kept.push(lines[i]);
}
lines = kept;
const metaIdx = lines.findIndex((l) => l.trim() === '"id": "bklit",');
if (metaIdx > -1) {
  let start = metaIdx;
  while (start > 0 && lines[start] !== "  {") start--;
  let end = metaIdx;
  while (end < lines.length && lines[end] !== "  }," && lines[end] !== "  }") end++;
  lines.splice(start, end - start + 1);
}
s = lines.join(eol);
if (dropped) console.log("清掉旧条目:", dropped);

/* 站点元数据 */
const regDataIdx = s.indexOf("export const REGISTRY_DATA");
const siteBlock = `  {
    "id": "${SITE.id}",
    "name": "${SITE.name}",
    "url": "${SITE.url}",
    "category": "${SITE.category}",
    "badge": "${SITE.badge}",
    "desc": "${SITE.desc}",
    "itemsCount": ${items.length}
  },${eol}`;
const metaEnd = s.lastIndexOf("];", regDataIdx);
s = s.slice(0, metaEnd) + siteBlock + s.slice(metaEnd);

/* 条目 */
const existingIds = new Set([...s.matchAll(/"id": "([^"]+)"/g)].map((m) => m[1]));
const existingOrigin = new Set([...s.matchAll(/"originUrl": "([^"]+)"/g)].map((m) => m[1]));
const rows = [];
for (const it of items) {
  const id = `bklit-${it.slug}`.replace(/[^a-z0-9-]/gi, "-").replace(/-+/g, "-").toLowerCase();
  if (existingIds.has(id) || existingOrigin.has(it.url)) continue;
  const desc =
    it.description ||
    (it.category === "component"
      ? `源自 bklit.com 的 ${it.name} 图表组件，基于 shadcn/ui 与 Motion，支持卡片内原地交互预览。`
      : `源自 bklit.com 的 ${it.name} 合集，按图表类型组织的可复制代码集合。`);
  rows.push({
    id,
    name: it.name,
    nameCn: `${it.name} · bklit.com`,
    category: it.category,
    siteId: SITE.id,
    siteName: SITE.name,
    siteUrl: SITE.url,
    originUrl: it.url,
    status: "collected",
    description: desc,
    tags: [SITE.id, it.name.split(" ")[0], CATEGORY_LABEL[it.category]],
    componentKey: `${id}-demo`,
  });
  existingIds.add(id);
  existingOrigin.add(it.url);
}

const itemBlock = rows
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
  .join(eol);

const arrEnd = s.lastIndexOf("];");
s = s.slice(0, arrEnd) + itemBlock + eol + s.slice(arrEnd);
fs.writeFileSync(regPath, s, "utf-8");
console.log(`bklit 新增 ${rows.length} 条，注册表总数 ${[...s.matchAll(/"siteId": "[^"]+"/g)].length}`);
