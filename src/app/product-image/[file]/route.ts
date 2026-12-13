import { PRODUCT_IMAGE_BASE, REVALIDATE_SECONDS, STORE_CACHE_TAG } from "@/lib/store";

// 賣貨便圖床會不定時封鎖部分訪客（CloudFront 403），訪客直接讀取時卡表會整張空白。
// 改由我們的伺服器抓取後交給 CDN 快取，訪客只會連到本站網域。
// 賣家在賣貨便換圖時可能沿用同一個檔名，所以只短暫快取，跟商品資料同步更新。
const FILE_PATTERN = /^[A-Za-z0-9_-]+\.(jpe?g|png|webp)$/i;


export async function GET(_req: Request, { params }: { params: { file: string } }) {
  const { file } = params;
  if (!FILE_PATTERN.test(file)) {
    return new Response("Not found", { status: 404 });
  }

  let res: Response;
  try {
    res = await fetch(PRODUCT_IMAGE_BASE + file, {
      next: { revalidate: REVALIDATE_SECONDS, tags: [STORE_CACHE_TAG] },
    });
  } catch {
    return new Response("Upstream unavailable", { status: 502 });
  }
  if (res.status === 404) return new Response("Not found", { status: 404 });
  if (!res.ok) return new Response("Upstream unavailable", { status: 502 });

  return new Response(res.body, {
    headers: {
      "Content-Type": res.headers.get("content-type") ?? "image/jpeg",
      // 最多快取一分鐘；過期後先給舊圖、背景更新，賣貨便圖床暫時失敗時也不會空白
      "Cache-Control": `public, max-age=${REVALIDATE_SECONDS}, s-maxage=${REVALIDATE_SECONDS}, stale-while-revalidate=86400`,
    },
  });
}
