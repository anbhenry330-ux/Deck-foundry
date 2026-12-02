"use client";

import type { Product, ProductCategory } from "@/lib/store";
import { onTabClick, useQueryTab } from "@/lib/query-tab";
import { ProductCard } from "@/components/ProductCard";

const CATEGORIES: ProductCategory[] = ["牌組", "卡套", "卡盒", "卡墊"];

/** 由網址 ?category= 決定分類，切換時只在前端篩選。 */
export function ProductCatalog({ products }: { products: Product[] }) {
  return <ProductCatalogView products={products} category={useQueryTab("category")} />;
}

export function ProductCatalogView({
  products,
  category,
}: {
  products: Product[];
  category?: string;
}) {
  const activeCategory = CATEGORIES.find((c) => c === category);
  const filtered = activeCategory
    ? products.filter((p) => p.category === activeCategory)
    : products;

  return (
    <div className="mx-auto max-w-6xl px-6 py-14">
      <div className="border-l-4 border-[#D9CEB4] pl-6">
        <span className="font-mono text-xs uppercase tracking-[0.25em] text-[#3C382F]/50">
          商品目錄
        </span>
        <h1 className="mt-2 font-serif text-3xl font-bold text-[#3C382F]">
          {activeCategory ? activeCategory : "全部商品"}
        </h1>
      </div>

      <div className="mt-8 flex flex-wrap gap-2">
        <a
          href="/products"
          onClick={onTabClick}
          className={`rounded-full border px-4 py-1.5 text-sm font-medium ${
            !activeCategory
              ? "border-[#3C382F] bg-[#3C382F] text-[#F2ECE0]"
              : "border-[#D9CEB4] text-[#3C382F] hover:bg-[#D9CEB4]"
          }`}
        >
          全部
        </a>
        {CATEGORIES.map((cat) => (
          <a
            key={cat}
            href={`/products?category=${encodeURIComponent(cat)}`}
            onClick={onTabClick}
            className={`rounded-full border px-4 py-1.5 text-sm font-medium ${
              activeCategory === cat
                ? "border-[#3C382F] bg-[#3C382F] text-[#F2ECE0]"
                : "border-[#D9CEB4] text-[#3C382F] hover:bg-[#D9CEB4]"
            }`}
          >
            {cat}
          </a>
        ))}
      </div>

      {filtered.length === 0 ? (
        <p className="mt-16 text-center text-base text-[#3C382F]/60">
          目前此分類尚無上架商品，換個分類看看吧。
        </p>
      ) : (
        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}
