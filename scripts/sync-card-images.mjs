// 把牌組攻略用到的官方卡圖存進 public/decks/cards/tw，網站就不受官方圖床維護或限流影響。
// 由 .github/workflows/sync-card-images.yml 定時執行，deck-cards.ts 新增 twId 後也會自動補抓。
// 也可以手動執行：node scripts/sync-card-images.mjs，再把圖片和 card-images.json 一起提交。
// 只抓缺少的卡；官方站約 300 次請求後會擋，所以放慢速度，被擋就停下，之後重跑會接續。
import { mkdir, readFile, readdir, writeFile } from "node:fs/promises";
import sharp from "sharp";

const OUT = "public/decks/cards/tw";
const MANIFEST = "src/data/card-images.json";

await mkdir(OUT, { recursive: true });
const source = await readFile("src/data/deck-cards.ts", "utf8");
const ids = [...new Set([...source.matchAll(/twId:\s*(\d+)/g)].map((m) => Number(m[1])))];
const listStored = async () =>
  (await readdir(OUT)).filter((f) => /^\d+\.webp$/.test(f)).map((f) => parseInt(f, 10)).sort((a, b) => a - b);

const stored = new Set(await listStored());
const queue = ids.filter((id) => !stored.has(id));
const missing = [];
let blocked = false;
let failStreak = 0; // 連續失敗（逾時、回傳的不是圖片）太多次就當作官方站異常

async function worker() {
  while (!blocked && queue.length) {
    const id = queue.shift();
    const url = `https://asia.pokemon-card.com/tw/card-img/tw${String(id).padStart(8, "0")}.png`;
    try {
      const res = await fetch(url, { signal: AbortSignal.timeout(20000) });
      if (res.status === 404) {
        missing.push(id);
      } else if (!res.ok) {
        blocked = true;
        console.error(`官方站回應 ${res.status}，先停止`);
      } else {
        const webp = await sharp(Buffer.from(await res.arrayBuffer()))
          .resize({ width: 868, withoutEnlargement: true })
          .webp({ quality: 90 })
          .toBuffer();
        await writeFile(`${OUT}/${id}.webp`, webp);
        failStreak = 0;
      }
    } catch (err) {
      missing.push(id);
      console.error(`${id} 失敗：${err.message}`);
      if (++failStreak >= 5) blocked = true;
    }
    await new Promise((r) => setTimeout(r, 400));
  }
}
await Promise.all([worker(), worker()]);

const now = await listStored();
await writeFile(MANIFEST, JSON.stringify(now) + "\n");
const left = ids.filter((id) => !now.includes(id));
console.log(`已存 ${ids.length - left.length}/${ids.length} 張${missing.length ? `；失敗：${missing.join(", ")}` : ""}`);
if (left.length) console.log(`還缺 ${left.length} 張，下次執行會接續`);
