import { PRODUCT_IMAGE_BASE } from "@/lib/store";

// 賣貨便圖床會不定時封鎖部分訪客（CloudFront 403），訪客直接讀取時卡表會整張空白。
// 改由我們的伺服器抓一次後交給 CDN 長期快取，訪客只會連到本站網域。
const FILE_PATTERN = /^[A-Za-z0-9_-]+\.(jpe?g|png|webp)$/i;

export const revalidate = 86400;

export async function GET(_req: Request, { params }: { params: { file: string } }) {
  const { file } = params;
  if (!FILE_PATTERN.test(file)) {
    return new Response("Not found", { status: 404 });
  }

  let res: Response;
  try {
    res = await fetch(PRODUCT_IMAGE_BASE + file, { next: { revalidate } });
  } catch {
    return new Response("Upstream unavailable", { status: 502 });
  }
  if (res.status === 404) return new Response("Not found", { status: 404 });
  if (!res.ok) return new Response("Upstream unavailable", { status: 502 });

  return new Response(res.body, {
    headers: {
      "Content-Type": res.headers.get("content-type") ?? "image/jpeg",
      // 檔名是賣貨便的唯一 ID，同一個檔名內容不會變，可以長期快取
      "Cache-Control": "public, max-age=31536000, s-maxage=31536000, immutable",
    },
  });
}
