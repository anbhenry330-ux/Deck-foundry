"use client";

import Image, { type ImageLoaderProps, type ImageProps } from "next/image";

const WIDTHS = [384, 828, 1920]; // 需與 scripts/build-static-images.mjs 一致

/** 對應到 build 時預先產生的縮圖，不使用有每月額度的 Vercel 圖片最佳化。 */
function staticImageLoader({ src, width }: ImageLoaderProps) {
  const size = WIDTHS.find((w) => w >= width) ?? WIDTHS[WIDTHS.length - 1];
  return `/_img${src}.${size}.webp`;
}

/** 顯示 public/ 根目錄、decks、payment、card-types 內圖片時使用。 */
export function StaticImage(props: Omit<ImageProps, "loader">) {
  return <Image {...props} loader={staticImageLoader} />;
}
