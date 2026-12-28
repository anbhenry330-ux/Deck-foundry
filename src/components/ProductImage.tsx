"use client";

import Image, { type ImageLoaderProps, type ImageProps } from "next/image";

/** 由本站 /product-image 縮圖，不使用有每月額度的 Vercel 圖片最佳化。 */
function productImageLoader({ src, width }: ImageLoaderProps) {
  return `${src}${src.includes("?") ? "&" : "?"}w=${width}`;
}

/** 商品圖專用的 next/image；顯示賣貨便商品圖一律用這個元件。 */
export function ProductImage(props: Omit<ImageProps, "loader">) {
  return <Image {...props} loader={productImageLoader} />;
}
