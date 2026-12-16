// Renders the procedural 3D scenes in scripts/render.html to PNGs in public/images.
// Usage: node scripts/render-images.mjs
import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";
const require = createRequire(import.meta.url);
let chromium;
try { ({ chromium } = require("playwright")); } catch { ({ chromium } = require(require("node:child_process").execSync("npm root -g").toString().trim() + "/playwright")); }

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const types = { ".html": "text/html", ".js": "text/javascript", ".mjs": "text/javascript" };
const server = http.createServer((req, res) => {
  const p = path.join(root, decodeURIComponent(new URL(req.url, "http://x").pathname));
  if (!p.startsWith(root) || !fs.existsSync(p) || fs.statSync(p).isDirectory()) {
    res.writeHead(404).end();
    return;
  }
  res.writeHead(200, { "content-type": types[path.extname(p)] || "application/octet-stream" });
  fs.createReadStream(p).pipe(res);
});
await new Promise((r) => server.listen(5173, r));

const jobs = [
  ["strength", 900, 1200],
  ["boxing", 900, 1200],
  ["hiit", 900, 1200],
  ["rack", 1920, 1080],
];
const outDir = path.join(root, "public/images");
fs.mkdirSync(outDir, { recursive: true });
const browser = await chromium.launch({ args: ["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader"] });
for (const [name, w, h] of jobs) {
  const page = await browser.newPage({ viewport: { width: w, height: h } });
  page.on("console", (m) => m.type() === "error" && console.error(name, m.text()));
  page.on("pageerror", (e) => console.error(name, e.message));
  await page.goto(`http://localhost:5173/scripts/render.html?scene=${name}&w=${w}&h=${h}`);
  await page.waitForFunction(() => window.__done, null, { timeout: 120000 });
  const tmp = path.join(outDir, `${name}.png`);
  await page.locator("canvas").screenshot({ path: tmp });
  console.log("rendered", name);
  await page.close();
}
await browser.close();
server.close();
