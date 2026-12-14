/**
 * PaceUI 全量抓取：sitemap 枚举 → 逐页取 h1 + meta description → 落 JSON 供入库脚本使用。
 */
import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const crawlDir = path.join(root, ".crawl");
fs.mkdirSync(crawlDir, { recursive: true });

const sitemapPath = path.join(crawlDir, "paceui-sitemap.xml");

async function get(u, tries = 4) {
  for (let i = 0; i < tries; i++) {
    try {
      const r = await fetch(u, {
        headers: { "user-agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0 Safari/537.36" },
        signal: AbortSignal.timeout(25000),
      });
      if (!r.ok) throw new Error("HTTP " + r.status);
      return await r.text();
    } catch (e) {
      if (i === tries - 1) throw e;
      await new Promise((r) => setTimeout(r, 1200 * (i + 1)));
    }
  }
}

if (!fs.existsSync(sitemapPath) || fs.statSync(sitemapPath).size < 1000) {
  const xml = await get("https://paceui.com/sitemap.xml");
  fs.writeFileSync(sitemapPath, xml, "utf-8");
}
const xml = fs.readFileSync(sitemapPath, "utf-8");
const locs = [...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1].trim());

const targets = [];
for (const u of locs) {
  const p = new URL(u).pathname.replace(/\/$/, "");
  if (p === "/components" || p === "/blocks" || p === "/templates") continue;
  const parts = p.split("/").filter(Boolean);
  let category = null;
  if (parts[0] === "components" && parts.length >= 2) category = "component";
  if (parts[0] === "blocks" && parts.length >= 2) category = "block";
  if (parts[0] === "templates" && parts.length >= 2) category = "template";
  if (!category) continue;
  targets.push({ url: u, path: p, category, slug: parts.slice(1).join("-") });
}

console.log("目标页面:", targets.length, JSON.stringify({
  component: targets.filter((t) => t.category === "component").length,
  block: targets.filter((t) => t.category === "block").length,
  template: targets.filter((t) => t.category === "template").length,
}));

const clean = (s) => s.replace(/<[^>]*>/g, " ").replace(/&amp;/g, "&").replace(/&#x27;/g, "'").replace(/&quot;/g, '"').replace(/\s+/g, " ").trim();

const out = [];
let done = 0;
const CONCURRENCY = 5;

async function worker(queue) {
  while (queue.length) {
    const t = queue.shift();
    if (!t) return;
    try {
      const html = await get(t.url);
      const h1 = clean((html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/i) || [])[1] || "");
      const desc = clean((html.match(/name="description"\s+content="([^"]*)"/i) || [])[1] || "");
      const title = clean((html.match(/<title>([\s\S]*?)<\/title>/i) || [])[1] || "");
      if (!h1) {
        console.log("  ! 无 h1:", t.url);
        continue;
      }
      out.push({ ...t, name: h1, description: desc, title });
    } catch (e) {
      console.log("  ! 失败:", t.url, e.message);
    }
    done++;
    if (done % 25 === 0) console.log("  进度", done, "/", targets.length);
  }
}

const queue = [...targets];
await Promise.all(Array.from({ length: CONCURRENCY }, () => worker(queue)));

out.sort((a, b) => (a.category + a.slug).localeCompare(b.category + b.slug));
fs.writeFileSync(path.join(crawlDir, "paceui-items.json"), JSON.stringify(out, null, 1), "utf-8");
console.log("抓取成功:", out.length, "/", targets.length);
const byCat = {};
for (const o of out) byCat[o.category] = (byCat[o.category] || 0) + 1;
console.log(JSON.stringify(byCat));
console.log("样例:", JSON.stringify(out.slice(0, 3), null, 1));
