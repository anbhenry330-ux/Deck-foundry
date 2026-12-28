import sharp from "sharp";
import { PRODUCT_IMAGE_BASE, REVALIDATE_SECONDS, imageVersion } from "@/lib/store";

// 賣貨便圖床會不定時封鎖部分訪客（CloudFront 403），訪客直接讀取時卡表會整張空白。
// 改由我們的伺服器抓取後交給 CDN 快取，訪客只會連到本站網域。
//
// 縮圖也在這裡做（?w=），不走 Vercel 的 /_next/image：該服務有每月額度，
// 用完後所有新圖都會回 402，賣貨便一上新商品圖片就顯示不出來。
const FILE_PATTERN = /^[A-Za-z0-9_-]+\.(jpe?g|png|webp)$/i;

// next/image 預設會要求的寬度；只接受這些值，避免被任意尺寸灌爆運算量
const ALLOWED_WIDTHS = new Set([
  16, 32, 48, 64, 96, 128, 256, 384, 640, 750, 828, 1080, 1200, 1920, 2048, 3840,
]);

export const dynamic = "force-dynamic";

/** 圖床偶爾會短暫失敗，失敗時再試一次。回傳 null 代表圖片不存在。 */
async function fetchOriginal(url: string): Promise<Response | null> {
  let lastError: unknown;
  for (let attempt = 0; attempt < 2; attempt++) {
    try {
      const res = await fetch(url, { cache: "no-store", signal: AbortSignal.timeout(8000) });
      if (res.status === 404) return null;
      if (res.ok) return res;
      lastError = new Error(`HTTP ${res.status}`);
    } catch (err) {
      lastError = err;
    }
  }
  throw lastError;
}

export async function GET(req: Request, { params }: { params: { file: string } }) {
  const { file } = params;
  if (!FILE_PATTERN.test(file)) {
    return new Response("Not found", { status: 404 });
  }

  const query = new URL(req.url).searchParams;
  const width = query.has("w") ? Number(query.get("w")) : null;
  if (width !== null && !ALLOWED_WIDTHS.has(width)) {
    return new Response("Invalid width", { status: 400 });
  }

  let original: Buffer;
  let contentType: string;
  let version: string | null;
  try {
    const res = await fetchOriginal(PRODUCT_IMAGE_BASE + file);
    if (!res) return new Response("Not found", { status: 404 });
    original = Buffer.from(await res.arrayBuffer());
    contentType = res.headers.get("content-type") ?? "image/jpeg";
    version = imageVersion(res.headers);
  } catch {
    return new Response("Upstream unavailable", { status: 502 });
  }

  let body = original;
  if (width !== null) {
    try {
      body = await sharp(original)
        .rotate()
        .resize({ width, withoutEnlargement: true })
        .webp({ quality: 85 })
        .toBuffer();
      contentType = "image/webp";
    } catch (err) {
      // 縮圖失敗就直接給原圖，寧可檔案大一點也不要空白
      console.error(`商品圖縮圖失敗：${file}`, err);
    }
  }

  // 網址的版本碼與實際圖檔相符時，內容不會再變（換圖會換版本碼），可以長期快取；
  // 不符或沒有版本碼時只短暫快取，過期先給舊圖、背景更新。
  const isCurrent = version !== null && query.get("v") === version;
  return new Response(new Uint8Array(body), {
    headers: {
      "Content-Type": contentType,
      "Cache-Control": isCurrent
        ? "public, max-age=31536000, s-maxage=31536000, immutable"
        : `public, max-age=${REVALIDATE_SECONDS}, s-maxage=${REVALIDATE_SECONDS}, stale-while-revalidate=86400`,
    },
  });
}
