"use client";

import { useState } from "react";
import Image, { type ImageLoaderProps, type ImageProps } from "next/image";

/** 已存在本站的卡圖：小尺寸用 build 時產生的縮圖，放大時用完整圖；
 * 尚未存到本站的卡圖直接連原站。都不使用有每月額度的 Vercel 圖片最佳化。 */
function cardImageLoader({ src, width }: ImageLoaderProps) {
  if (src.startsWith("/decks/cards/tw/") && width <= 384) return `/_img${src}.384.webp`;
  return src;
}

/** 顯示 cardImageUrl() 的卡圖一律用這個元件。
 * 圖片載入失敗（例如官方站維護）時改顯示卡片名稱（alt）；alt 為空的裝飾圖則不顯示。 */
export function CardImage(props: Omit<ImageProps, "loader" | "onError">) {
  const [failedSrc, setFailedSrc] = useState<ImageProps["src"] | null>(null);

  if (failedSrc === props.src) {
    if (!props.alt) return null;
    return (
      <span
        role="img"
        aria-label={props.alt}
        className={`flex flex-col items-center justify-center gap-2 rounded-lg bg-[#F4EEDD] p-2 text-center text-[#3C382F] ${
          props.fill ? "absolute inset-0 text-xs sm:text-sm" : "relative aspect-[868/1212] w-full text-2xl"
        }`}
      >
        <span className="break-words font-semibold leading-snug">{props.alt}</span>
        <span className="text-[0.75em] text-[#3C382F]/60">卡圖暫時無法顯示</span>
      </span>
    );
  }

  return <Image {...props} alt={props.alt} loader={cardImageLoader} onError={() => setFailedSrc(props.src)} />;
}
