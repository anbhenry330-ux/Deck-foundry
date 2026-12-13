import Link from "next/link";
import type { Metadata } from "next";
import { BookOpen, ChevronLeft, ChevronRight, ShoppingBag } from "lucide-react";
import { getDeckGuide } from "@/data/deck-guides";
import { sortedResults, tournamentResults } from "@/data/tournament-results";
import { DECK_TYPE_ORDER, matchDeckByProductName, tierList } from "@/data/tier-list";
import { ResultCard } from "@/components/ResultCard";
import { DeckGlyph } from "@/components/DeckGlyph";
import { SITE_URL } from "@/lib/site";
import { getProducts } from "@/lib/store";

const TITLE = "PTCG上位卡表與賽事戰績";
export const PAGE_SIZE = 30;

function parsePage(raw: string | undefined) {
  const n = Number(raw);
  return Number.isInteger(n) && n > 1 ? n : 1;
}

const DESCRIPTION =
  "PTCG 上位環境卡表即時更新，收錄各大賽事戰績牌組與構築牌譜，掌握最新環境強勢牌組動態。";

export function buildMetadata({ deck: deckSlug, page: rawPage }: { deck?: string; page?: string }): Metadata {
  const deck = deckSlug ? tierList.find((d) => d.slug === deckSlug) : undefined;

  if (!deck) {
    return {
      title: TITLE,
      description: DESCRIPTION,
      keywords: ["PTCG賽事戰績", "上位卡表", "環境牌組排名", "寶可夢大賽牌組", "PTCG實體牌組"],
      alternates: { canonical: `${SITE_URL}/tournament-results` },
      openGraph: {
        title: `${TITLE}｜構築所 Deck Foundry`,
        description: DESCRIPTION,
        url: `${SITE_URL}/tournament-results`,
        images: [{ url: "/cover.png", width: 1600, height: 900 }],
      },
      twitter: {
        card: "summary_large_image",
        title: `${TITLE}｜構築所 Deck Foundry`,
        description: DESCRIPTION,
        images: ["/cover.png"],
      },
    };
  }

  const deckResults = tournamentResults.filter((r) => r.deckSlug === deck.slug);
  const totalPages = Math.max(1, Math.ceil(deckResults.length / PAGE_SIZE));
  const page = Math.min(parsePage(rawPage), totalPages);
  const latestDate = deckResults.reduce((max, r) => (r.date > max ? r.date : max), "");
  // 標題帶「牌組」對應實際搜尋字（例如「大針蜂牌組」），描述帶筆數與最新日期提高點擊意願
  const deckTitle = `${deck.nameZh}牌組上位卡表與戰績${page > 1 ? `（第 ${page} 頁）` : ""}`;
  const deckDescription = deckResults.length
    ? `${deck.nameZh}牌組（PTCG ${deck.type}）上位卡表：收錄 ${deckResults.length} 筆各大賽事戰績，最新更新至 ${latestDate}，依時間由新到舊排列，提供訓練家組牌參考。`
    : `${deck.nameZh}屬於 PTCG ${deck.type}上位環境牌組，彙整各大賽事的上位卡表戰績，提供訓練家組牌參考。`;
  const canonicalUrl = `${SITE_URL}/tournament-results?deck=${encodeURIComponent(deck.slug)}${
    page > 1 ? `&page=${page}` : ""
  }`;

  return {
    title: deckTitle,
    description: deckDescription,
    keywords: [
      deck.nameZh,
      `${deck.nameZh}牌組`,
      `${deck.nameZh}卡表`,
      `PTCG ${deck.type}牌組`,
      "PTCG賽事戰績",
      "上位卡表",
      "PTCG實體牌組",
    ],
    alternates: { canonical: canonicalUrl },
    openGraph: {
      title: `${deckTitle}｜構築所 Deck Foundry`,
      description: deckDescription,
      url: canonicalUrl,
      images: [{ url: "/cover.png", width: 1600, height: 900 }],
    },
    twitter: {
      card: "summary_large_image",
      title: `${deckTitle}｜構築所 Deck Foundry`,
      description: deckDescription,
      images: ["/cover.png"],
    },
  };
}

export async function TournamentResultsView({ deck: deckSlug, page: rawPage }: { deck?: string; page?: string }) {
  const deck = deckSlug ? tierList.find((d) => d.slug === deckSlug) : undefined;

  if (!deck) {
    return (
      <div className="mx-auto max-w-6xl px-6 py-14">
        <div className="border-l-4 border-[#D9CEB4] pl-6">
          <span className="font-mono text-xs uppercase tracking-[0.25em] text-[#3C382F]/50">
            環境情報
          </span>
          <h1 className="mt-2 font-serif text-3xl font-bold text-[#3C382F]">上位卡表</h1>
          <p className="mt-3 max-w-2xl text-base leading-relaxed text-[#3C382F]/80">
            點擊圖片查看該牌組近期上位戰績及卡表，依屬性分類瀏覽各系上位牌組。
          </p>
        </div>

        {DECK_TYPE_ORDER.map((type) => {
          const decks = tierList.filter((d) => d.type === type);
          if (decks.length === 0) return null;
          return (
            <div key={type} className="mt-12 first:mt-10">
              <h2 className="font-serif text-xl font-bold text-[#3C382F]">{type}牌組</h2>
              <div className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
                {decks.map((d) => (
                  <Link
                    key={d.slug}
                    href={`/tournament-results?deck=${encodeURIComponent(d.slug)}`}
                    className="group flex flex-col gap-2"
                  >
                    <DeckGlyph deck={d} />
                    <div>
                      <p className="font-serif text-base font-bold leading-snug text-[#3C382F] group-hover:underline">
                        {d.nameZh}
                      </p>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    );
  }

  const results = sortedResults(tournamentResults.filter((r) => r.deckSlug === deck.slug));
  const totalPages = Math.max(1, Math.ceil(results.length / PAGE_SIZE));
  const page = Math.min(parsePage(rawPage), totalPages);
  const pageResults = results.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);
  const pageHref = (n: number) =>
    `/tournament-results?deck=${encodeURIComponent(deck.slug)}${n > 1 ? `&page=${n}` : ""}`;

  const products = await getProducts();
  const matchedProduct = products.find(
    (p) => matchDeckByProductName(p.name)?.slug === deck.slug
  );

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "上位卡表", item: `${SITE_URL}/tournament-results` },
      {
        "@type": "ListItem",
        position: 2,
        name: `${deck.type}牌組`,
        item: `${SITE_URL}/tournament-results`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: deck.nameZh,
        item: `${SITE_URL}/tournament-results?deck=${encodeURIComponent(deck.slug)}`,
      },
    ],
  };

  return (
    <div className="mx-auto max-w-3xl px-6 py-14">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <Link
        href="/tournament-results"
        className="inline-flex items-center gap-1 text-sm text-[#3C382F]/60 hover:text-[#3C382F]"
      >
        <ChevronLeft className="h-4 w-4" strokeWidth={1.5} />
        返回上位卡表
      </Link>

      <div className="mt-4 border-l-4 border-[#D9CEB4] pl-6">
        <span className="font-mono text-xs uppercase tracking-[0.25em] text-[#3C382F]/50">
          環境情報 · {deck.type}牌組
        </span>
        <h1 className="mt-2 font-serif text-3xl font-bold text-[#3C382F]">
          {deck.nameZh}｜近期上位戰績
        </h1>
        <p className="mt-3 max-w-2xl text-base leading-relaxed text-[#3C382F]/80">
          {deck.nameZh}屬於 PTCG {deck.type}上位環境牌組，以下彙整國外各大賽事的上位卡表，依賽事時間由新到舊排列，提供訓練家作為組牌參考。
        </p>

        {getDeckGuide(deck.slug) && (
          <Link
            href={`/deck-guides?deck=${encodeURIComponent(deck.slug)}`}
            className="mt-3 flex w-fit items-center gap-1.5 text-sm font-medium text-[#3C382F]/70 underline decoration-[#D9CEB4] decoration-2 underline-offset-4 hover:text-[#3C382F]"
          >
            <BookOpen className="h-4 w-4" strokeWidth={1.5} />
            查看{deck.nameZh}牌組攻略：打法與致勝關鍵 →
          </Link>
        )}

        {matchedProduct && (
          <Link
            href={`/products/${matchedProduct.slug}`}
            className={`mt-4 inline-flex items-center gap-2 rounded-md px-4 py-2 text-sm font-semibold transition-opacity ${
              matchedProduct.inStock
                ? "bg-[#3C382F] text-[#F2ECE0] hover:opacity-90"
                : "bg-[#3C382F]/20 text-[#3C382F]/60"
            }`}
          >
            <ShoppingBag className="h-4 w-4" strokeWidth={1.5} />
            {matchedProduct.inStock ? "本店現貨供應，前往選購" : "本店有販售（目前已售罄）"}
          </Link>
        )}
      </div>

      {results.length === 0 ? (
        <p className="mt-16 text-center text-base text-[#3C382F]/60">目前尚無收錄的戰績資料。</p>
      ) : (
        <>
          <p className="mt-10 text-sm text-[#3C382F]/60">
            共 {results.length} 筆戰績
            {totalPages > 1 && `，第 ${page} / ${totalPages} 頁`}
          </p>
          <div className="mt-4 space-y-4">
            {pageResults.map((result, i) => (
              <ResultCard key={`${result.player}-${result.date}-${i}`} result={result} />
            ))}
          </div>
          {totalPages > 1 && (
            <nav
              aria-label="戰績分頁"
              className="mt-8 flex flex-wrap items-center justify-center gap-2 text-sm"
            >
              {page > 1 && (
                <Link
                  href={pageHref(page - 1)}
                  className="inline-flex items-center gap-1 rounded-md border border-[#D9CEB4] px-3 py-1.5 text-[#3C382F] hover:bg-[#D9CEB4]/50"
                >
                  <ChevronLeft className="h-4 w-4" strokeWidth={1.5} />
                  上一頁
                </Link>
              )}
              {Array.from({ length: totalPages }, (_, i) => i + 1)
                .filter((n) => n === 1 || n === totalPages || Math.abs(n - page) <= 2)
                .map((n, idx, arr) => (
                  <span key={n} className="flex items-center gap-2">
                    {idx > 0 && n - arr[idx - 1] > 1 && (
                      <span className="text-[#3C382F]/40">…</span>
                    )}
                    {n === page ? (
                      <span
                        aria-current="page"
                        className="rounded-md bg-[#3C382F] px-3 py-1.5 font-semibold text-[#F2ECE0]"
                      >
                        {n}
                      </span>
                    ) : (
                      <Link
                        href={pageHref(n)}
                        className="rounded-md border border-[#D9CEB4] px-3 py-1.5 text-[#3C382F] hover:bg-[#D9CEB4]/50"
                      >
                        {n}
                      </Link>
                    )}
                  </span>
                ))}
              {page < totalPages && (
                <Link
                  href={pageHref(page + 1)}
                  className="inline-flex items-center gap-1 rounded-md border border-[#D9CEB4] px-3 py-1.5 text-[#3C382F] hover:bg-[#D9CEB4]/50"
                >
                  下一頁
                  <ChevronRight className="h-4 w-4" strokeWidth={1.5} />
                </Link>
              )}
            </nav>
          )}
        </>
      )}

      <div className="mt-10 rounded-lg border border-[#D9CEB4]/60 bg-[#D9CEB4]/50 p-5 text-base leading-relaxed text-[#3C382F]/70">
        <p>
          戰績資料彙整自 Limitless TCG／Limitless Labs，選手名稱維持原文顯示，其餘資訊皆已中文化。
          若該場賽事官方尚未公開完整卡表，「卡表」欄位會顯示提示文字，並附上賽事戰績連結供查詢。
        </p>
      </div>
    </div>
  );
}
