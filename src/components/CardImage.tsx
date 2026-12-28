"use client";

import Image, { type ImageLoaderProps, type ImageProps } from "next/image";

/** 已存在本站的卡圖：小尺寸用 build 時產生的縮圖，放大時用完整圖；
 * 尚未存到本站的卡圖直接連原站。都不使用有每月額度的 Vercel 圖片最佳化。 */
function cardImageLoader({ src, width }: ImageLoaderProps) {
  if (src.startsWith("/decks/cards/tw/") && width <= 384) return `/_img${src}.384.webp`;
  return src;
}

/** 顯示 cardImageUrl() 的卡圖一律用這個元件。 */
export function CardImage(props: Omit<ImageProps, "loader">) {
  return <Image {...props} loader={cardImageLoader} />;
}
