import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "找不到網頁",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <div className="mx-auto max-w-3xl px-6 py-24 text-center">
      <p className="font-mono text-xs uppercase tracking-[0.25em] text-[#3C382F]/50">404</p>
      <h1 className="mt-2 font-serif text-3xl font-bold text-[#3C382F]">找不到這個網頁</h1>
      <p className="mt-4 text-base leading-relaxed text-[#3C382F]/80">
        商品可能已售完下架，或網址已變更。歡迎從以下頁面繼續瀏覽。
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3 text-sm font-semibold">
        <Link href="/products" className="rounded-md bg-[#3C382F] px-4 py-2 text-[#F2ECE0] hover:opacity-90">
          瀏覽商品
        </Link>
        <Link href="/deck-guides" className="rounded-md border border-[#D9CEB4] px-4 py-2 text-[#3C382F] hover:bg-[#D9CEB4]/50">
          牌組攻略
        </Link>
        <Link href="/tournament-results" className="rounded-md border border-[#D9CEB4] px-4 py-2 text-[#3C382F] hover:bg-[#D9CEB4]/50">
          上位卡表
        </Link>
      </div>
    </div>
  );
}
