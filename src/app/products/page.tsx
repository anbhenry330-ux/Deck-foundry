import { Suspense } from "react";
import type { Metadata } from "next";
import { getProducts } from "@/lib/store";
import { ProductCatalog, ProductCatalogView } from "@/components/ProductCatalog";
import { SITE_URL } from "@/lib/site";

const TITLE = "PTCG實體牌組商品目錄";
const DESCRIPTION =
  "構築所商品目錄：日本上位環境主流 PTCG 實體牌組、牌組周邊現貨供應，價格實惠、當日出貨，支援貨到付款。";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: ["PTCG牌組購買", "PTCG實體牌組", "寶可夢卡牌目錄", "卡套周邊販售", "上位環境牌組現貨"],
  alternates: { canonical: `${SITE_URL}/products` },
  openGraph: {
    title: `${TITLE}｜構築所 Deck Foundry`,
    description: DESCRIPTION,
    url: `${SITE_URL}/products`,
    images: [{ url: "/cover.png", width: 1600, height: 900 }],
  },
  twitter: {
    card: "summary_large_image",
    title: `${TITLE}｜構築所 Deck Foundry`,
    description: DESCRIPTION,
    images: ["/cover.png"],
  },
};

export default async function ProductsPage() {
  const products = await getProducts();

  return (
    <Suspense fallback={<ProductCatalogView products={products} />}>
      <ProductCatalog products={products} />
    </Suspense>
  );
}
