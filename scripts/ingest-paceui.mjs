/**
 * 把 .crawl/paceui-items.json 落入 components-registry.ts（新增 paceui 站点 + 180 条条目）。
 * 与 ingest-batch3-full.mjs 同一套约定：CRLF、SITES_METADATA 在前、REGISTRY_DATA 在后。
 */
import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const regPath = path.join(root, "src", "data", "components-registry.ts");
const items = JSON.parse(fs.readFileSync(path.join(root, ".crawl", "paceui-items.json"), "utf-8"));
const eol = "\r\n";

const SITE = {
  id: "paceui",
  name: "paceui.com",
  url: "https://paceui.com",
  category: "system",
  badge: "Motion 高端件",
  desc: "Motion + shadcn 的付费组件库：142 个动效组件、374 个后台与营销区块、8 套整站模板，同时支持 Next.js 与 TanStack Start。",
};

const CATEGORY_LABEL = { component: "Component", block: "Block", template: "Template" };
const titleize = (slug) =>
  slug.split(/[-_]/).map((w) => (/^\d+$/.test(w) ? w : w.charAt(0).toUpperCase() + w.slice(1))).join(" ");

let s = fs.readFileSync(regPath, "utf-8");
let lines = s.split(eol);

/* ---- 0. 幂等：先清掉 paceui 旧条目与旧元数据块 ---- */
const regStart = lines.findIndex((l) => l.startsWith("export const REGISTRY_DATA"));
const kept = [];
let dropped = 0;
for (let i = 0; i < lines.length; i++) {
  if (i > regStart && lines[i] === "  {") {
    let j = i;
    while (j < lines.length && lines[j] !== "  }," && lines[j] !== "  }") j++;
    const block = lines.slice(i, j + 1).join(eol);
    if (block.includes('"siteId": "paceui"')) {
      dropped++;
      i = j;
      continue;
    }
  }
  kept.push(lines[i]);
}
lines = kept;

const metaIdx = lines.findIndex((l) => l.trim() === '"id": "paceui",');
if (metaIdx > -1) {
  let start = metaIdx;
  while (start > 0 && lines[start] !== "  {") start--;
  let end = metaIdx;
  while (end < lines.length && lines[end] !== "  }," && lines[end] !== "  }") end++;
  lines.splice(start, end - start + 1);
}
s = lines.join(eol);
if (dropped) console.log("清掉旧条目:", dropped);

/* ---- 1. 追加站点元数据（插在 SITES_METADATA 末尾） ---- */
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

/* ---- 2. 组装条目 ---- */
const existingIds = new Set([...s.matchAll(/"id": "([^"]+)"/g)].map((m) => m[1]));
const existingOrigin = new Set([...s.matchAll(/"originUrl": "([^"]+)"/g)].map((m) => m[1]));
const rows = [];
for (const it of items) {
  const id = `paceui-${it.slug}`.replace(/[^a-z0-9-]/gi, "-").replace(/-+/g, "-").toLowerCase();
  if (existingIds.has(id) || existingOrigin.has(it.url)) continue;
  const name = it.name;
  const desc =
    it.description ||
    (it.category === "block"
      ? `源自 paceui.com 的 ${name} 业务区块，页面级布局与真实数据密度，可直接作为后台模块落地。`
      : `源自 paceui.com 的 ${name} 组件，基于 Motion + shadcn，支持卡片内原地交互预览。`);
  rows.push({
    id,
    name,
    nameCn: `${name} · paceui.com`,
    category: it.category,
    siteId: SITE.id,
    siteName: SITE.name,
    siteUrl: SITE.url,
    originUrl: it.url,
    status: "collected",
    description: desc,
    tags: [SITE.id, name.split(" ")[0], CATEGORY_LABEL[it.category]],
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

const total = [...s.matchAll(/"siteId": "[^"]+"/g)].length;
console.log(`paceui 新增 ${rows.length} 条（component ${rows.filter((r) => r.category === "component").length} / block ${rows.filter((r) => r.category === "block").length} / template ${rows.filter((r) => r.category === "template").length}）`);
console.log("注册表条目总数:", total);
