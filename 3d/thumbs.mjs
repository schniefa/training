/* Rendert die Vorschaubilder 3d/thumbs/<Übung>-0.webp (Start) und -1.webp (Mitte der Bewegung) aus den 3D-Modellen.
   Nach 3d/build.mjs ausführen, braucht Playwright mit Chromium:  node 3d/thumbs.mjs [Übung …]
   Ohne Angabe werden alle Bilder neu erzeugt. */
import { createServer } from "node:http";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join, normalize } from "node:path";
import { fileURLToPath } from "node:url";
import { createRequire } from "node:module";
const { chromium } = createRequire(import.meta.url)("playwright");

const DIR = dirname(fileURLToPath(import.meta.url)), W = 1152, H = 792, OUT_W = 384;
const catalog = JSON.parse(readFileSync(join(DIR, "catalog.json"), "utf8"));
const ids = process.argv.length > 2 ? process.argv.slice(2) : Object.keys(catalog);
const page0 = `<body style="margin:0;background:#E2E7EC"><canvas id="c" style="display:block;width:${W}px;height:${H}px"></canvas>`;
const server = createServer((q, r) => {
  if (q.url === "/") return r.setHeader("content-type", "text/html").end(page0);
  try {
    const f = readFileSync(join(DIR, normalize(q.url.split("?")[0])));
    r.setHeader("content-type", q.url.endsWith(".js") ? "text/javascript" : "application/octet-stream").end(f);
  } catch { r.writeHead(404).end(); }
}).listen(0, "127.0.0.1");
await new Promise(r => server.once("listening", r));
const browser = await chromium.launch({ args: ["--use-gl=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"] });
const page = await browser.newPage({ viewport: { width: W, height: H }, reducedMotion: "reduce" });
await page.goto(`http://127.0.0.1:${server.address().port}/`);
await page.evaluate(async () => { const { ExercisePlayer } = await import("/player.js"); window.p = new ExercisePlayer(document.getElementById("c"), { data: "", accent: 0xE03A3A }); });
mkdirSync(join(DIR, "thumbs"), { recursive: true });
for (const id of ids) {
  const frames = await page.evaluate(async ([id, s]) => { p.pause(); await p.load(id, "male", s); return p.frames; }, [id, catalog[id].muscles.map(m => m[1])]);
  const shots = [];
  for (const f of [0, frames >> 1]) { await page.evaluate(f => p.seek(f), f); await page.waitForTimeout(80); shots.push((await page.screenshot()).toString("base64")); }
  /* Beide Bilder auf denselben Ausschnitt zuschneiden, der die ganze Bewegung zeigt */
  const out = await page.evaluate(async ([shots, W, H, OUT_W]) => {
    const imgs = await Promise.all(shots.map(async s => { const i = new Image(); i.src = "data:image/png;base64," + s; await i.decode(); return i; }));
    const cv = (w, h) => Object.assign(document.createElement("canvas"), { width: w, height: h });
    let x0 = W, y0 = H, x1 = 0, y1 = 0;
    for (const i of imgs) {
      const c = cv(W, H).getContext("2d", { willReadFrequently: true }); c.drawImage(i, 0, 0);
      const d = c.getImageData(0, 0, W, H).data;
      for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const k = (y * W + x) * 4; if (Math.abs(d[k] - d[0]) + Math.abs(d[k + 1] - d[1]) + Math.abs(d[k + 2] - d[2]) > 40) { x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); } }
    }
    const h = Math.min(H, Math.max(y1 - y0, (x1 - x0) * H / W) * 1.06), w = h * W / H;
    const sx = Math.max(0, Math.min(W - w, (x0 + x1 - w) / 2)), sy = Math.max(0, Math.min(H - h, (y0 + y1 - h) / 2));
    return imgs.map(i => { const c = cv(OUT_W, OUT_W * H / W), g = c.getContext("2d"); g.imageSmoothingQuality = "high"; g.drawImage(i, sx, sy, w, h, 0, 0, c.width, c.height); return c.toDataURL("image/webp", .82).split(",")[1]; });
  }, [shots, W, H, OUT_W]);
  out.forEach((b, i) => writeFileSync(join(DIR, "thumbs", `${id}-${i}.webp`), Buffer.from(b, "base64")));
}
await browser.close(); server.close();
console.log(`${ids.length} Übungen`);
