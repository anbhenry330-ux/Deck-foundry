// build 前把 public/ 的靜態圖預先縮成 webp，放到 public/_img（不進版控）。
// 取代有每月額度的 Vercel 圖片最佳化；搭配 src/components/StaticImage.tsx 使用。
import { mkdir, readdir, stat } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const WIDTHS = [384, 828, 1920]; // 需與 StaticImage.tsx 一致
const CARD_DIR = "decks/cards/tw"; // 卡圖只需要小縮圖，放大時直接用原檔（見 CardImage.tsx）
const DIRS = ["", "decks", "payment", "card-types", CARD_DIR];
const OUT = "public/_img";

const jobs = [];
for (const dir of DIRS) {
  await mkdir(path.join(OUT, dir), { recursive: true });
  for (const entry of await readdir(path.join("public", dir), { withFileTypes: true })) {
    if (!entry.isFile() || !/\.(png|jpe?g|webp)$/i.test(entry.name)) continue;
    const src = path.join("public", dir, entry.name);
    for (const width of dir === CARD_DIR ? [384] : WIDTHS) jobs.push({ src, width, out: path.join(OUT, dir, `${entry.name}.${width}.webp`) });
  }
}

let made = 0;
async function worker() {
  for (let job; (job = jobs.pop()); ) {
    const [src, out] = await Promise.all([stat(job.src), stat(job.out).catch(() => null)]);
    if (out && out.mtimeMs > src.mtimeMs) continue;
    await sharp(job.src).rotate().resize({ width: job.width, withoutEnlargement: true }).webp({ quality: 80 }).toFile(job.out);
    made++;
  }
}
await Promise.all(Array.from({ length: 4 }, worker));
console.log(`靜態圖縮圖完成：新產生 ${made} 張`);
