import { revalidatePath, revalidateTag } from "next/cache";
import { STORE_CACHE_TAG } from "@/lib/store";

/**
 * 在賣貨便更新商品（圖片、名稱、價格、庫存）後，開啟
 *   https://deckfoundry-ptcg.com/api/refresh-products?key=<REFRESH_PRODUCTS_KEY>
 * 即可立刻清掉商品快取，網站下次開啟就是最新內容。
 * 沒有呼叫的話，網站也會在一分鐘內自動同步。
 *
 * 金鑰放在 Vercel 的環境變數 REFRESH_PRODUCTS_KEY；沒設定時此功能停用，
 * 避免任何人都能一直觸發重新抓取、害賣貨便封鎖本站。
 */
export const dynamic = "force-dynamic";

export async function GET(req: Request) {
  const expected = process.env.REFRESH_PRODUCTS_KEY;
  const key = new URL(req.url).searchParams.get("key");
  if (!expected || key !== expected) {
    return new Response("Not found", { status: 404 });
  }

  revalidateTag(STORE_CACHE_TAG);
  revalidatePath("/", "layout");

  return new Response(
    `<!DOCTYPE html><html lang="zh-Hant"><meta charset="utf-8"><meta name="robots" content="noindex"><title>已同步</title>
<body style="font-family:sans-serif;padding:2rem;line-height:1.6">
<h1>商品資料已重新同步</h1>
<p>網站已清除商品快取，重新整理任一頁面即會看到賣貨便上的最新圖片與內容。</p>
<p><a href="/products">前往商品頁確認 →</a></p></body></html>`,
    { headers: { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "no-store" } }
  );
}
