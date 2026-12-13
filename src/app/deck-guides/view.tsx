import Link from "next/link";
import type { Metadata } from "next";
import { ChevronLeft, ShoppingBag, Swords, TrendingUp } from "lucide-react";
import { DECK_TYPE_ORDER, matchDeckByProductName, tierList } from "@/data/tier-list";
import { tournamentResults } from "@/data/tournament-results";
import { getProducts } from "@/lib/store";
import { getDeckGuide, guidedDecks } from "@/data/deck-guides";
import { getDeckCardList } from "@/data/deck-cards";
import { DeckGlyph } from "@/components/DeckGlyph";
import { DeckCardShowcase } from "@/components/DeckCardShowcase";
import { DeckVariants } from "@/components/DeckVariants";
import { getDeckVariants } from "@/data/deck-variants";
import { SITE_URL } from "@/lib/site";

const TITLE = "牌組攻略";
const DESCRIPTION =
  "PTCG 寶可夢卡牌環境牌組攻略，依龍系、雷系、鬥系、草系、水系、惡系、超系、一般系、鋼系、火系分類，解析各牌組核心打法、致勝關鍵、可投入卡牌與構築軸向。";

/** 牌組名稱加上「牌組」，例如「超級快龍」→「超級快龍牌組」；已含「牌組/BOX」者不重複加。 */
function deckLabel(nameZh: string) {
  return /牌組$|BOX$/i.test(nameZh) ? nameZh : `${nameZh}牌組`;
}

export function buildMetadata({ deck: deckSlug }: { deck?: string }): Metadata {
  const deck = deckSlug ? tierList.find((d) => d.slug === deckSlug) : undefined;
  const guide = deckSlug ? getDeckGuide(deckSlug) : undefined;

  if (!deck || !guide) {
    return {
      title: TITLE,
      description: DESCRIPTION,
      keywords: [
        "PTCG牌組攻略",
        "寶可夢卡牌牌組攻略",
        "PTCG環境牌組",
        "PTCG上位牌組",
        "環境牌組打法",
        "寶可夢對戰攻略",
        "對戰策略",
      ],
      alternates: { canonical: `${SITE_URL}/deck-guides` },
      openGraph: {
        title: `${TITLE}｜構築所 Deck Foundry`,
        description: DESCRIPTION,
        url: `${SITE_URL}/deck-guides`,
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

  const label = deckLabel(deck.nameZh);
  const deckTitle = `${label}攻略｜PTCG ${deck.type}牌組打法與致勝關鍵`;
  const deckDescription = `${label}攻略：${deck.nameZh}屬於 PTCG ${deck.type}牌組。${guide.summary}`;
  const canonicalUrl = `${SITE_URL}/deck-guides?deck=${encodeURIComponent(deck.slug)}`;

  return {
    title: deckTitle,
    description: deckDescription,
    keywords: [
      deck.nameZh,
      label,
      `${label}攻略`,
      `PTCG ${deck.nameZh}`,
      `PTCG ${label}`,
      `${deck.nameZh}構築`,
      `${deck.nameZh}卡表`,
      `PTCG ${deck.type}牌組`,
      "PTCG牌組攻略",
      "寶可夢卡牌",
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

export async function DeckGuidesView({ deck: deckSlug }: { deck?: string }) {
  const deck = deckSlug ? tierList.find((d) => d.slug === deckSlug) : undefined;
  const guide = deckSlug ? getDeckGuide(deckSlug) : undefined;
  const cardGroups = deck ? getDeckCardList(deck.slug) : undefined;
  const variants = deck ? getDeckVariants(deck.slug) : undefined;

  if (!deck || !guide) {
    const decks = guidedDecks();
    return (
      <div className="mx-auto max-w-6xl px-6 py-14">
        <div className="border-l-4 border-[#D9CEB4] pl-6">
          <span className="font-mono text-xs uppercase tracking-[0.25em] text-[#3C382F]/50">
            對戰策略
          </span>
          <h1 className="mt-2 font-serif text-3xl font-bold text-[#3C382F]">牌組攻略</h1>
          <p className="mt-3 max-w-2xl text-base leading-relaxed text-[#3C382F]/80">
            PTCG 寶可夢卡牌環境牌組攻略，依屬性分類收錄各上位牌組的核心打法、致勝關鍵、可投入卡牌與構築軸向。點擊牌組查看完整攻略，內容持續更新中。
          </p>
        </div>

        {DECK_TYPE_ORDER.map((type) => {
          const typeDecks = decks.filter((d) => d.type === type);
          if (typeDecks.length === 0) return null;
          return (
            <div key={type} className="mt-12 first:mt-10">
              <h2 className="font-serif text-xl font-bold text-[#3C382F]">{type}牌組</h2>
              <div className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
                {typeDecks.map((d) => (
                  <Link
                    key={d.slug}
                    href={`/deck-guides?deck=${encodeURIComponent(d.slug)}`}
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

        {decks.length === 0 && (
          <p className="mt-16 text-center text-base text-[#3C382F]/60">攻略內容準備中，敬請期待。</p>
        )}
      </div>
    );
  }

  const label = deckLabel(deck.nameZh);
  const pageUrl = `${SITE_URL}/deck-guides?deck=${encodeURIComponent(deck.slug)}`;
  const hasResults = tournamentResults.some((r) => r.deckSlug === deck.slug);
  const products = await getProducts();
  const matchedProduct = products.find((p) => matchDeckByProductName(p.name)?.slug === deck.slug);
  // 同屬性的其他攻略，互相連結讓搜尋引擎能沿著內部連結找到每一頁
  const sameTypeDecks = guidedDecks().filter((d) => d.type === deck.type && d.slug !== deck.slug);

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "牌組攻略", item: `${SITE_URL}/deck-guides` },
      { "@type": "ListItem", position: 2, name: `${deck.type}牌組`, item: `${SITE_URL}/deck-guides` },
      { "@type": "ListItem", position: 3, name: label, item: pageUrl },
    ],
  };

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: `${label}攻略`,
    description: guide.summary,
    inLanguage: "zh-TW",
    url: pageUrl,
    mainEntityOfPage: pageUrl,
    image: `${SITE_URL}${deck.image}`,
    articleSection: `PTCG ${deck.type}牌組`,
    keywords: [label, `${label}攻略`, `PTCG ${deck.type}牌組`, "PTCG牌組攻略"].join(", "),
    about: { "@type": "Thing", name: `${deck.nameZh}（寶可夢集換式卡牌遊戲牌組）` },
    author: { "@type": "Organization", name: "構築所 Deck Foundry", url: SITE_URL },
    publisher: { "@type": "Organization", name: "構築所 Deck Foundry", url: SITE_URL },
  };

  return (
    <div className="mx-auto max-w-3xl px-6 py-14">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />
      <Link
        href="/deck-guides"
        className="inline-flex items-center gap-1 text-sm text-[#3C382F]/60 hover:text-[#3C382F]"
      >
        <ChevronLeft className="h-4 w-4" strokeWidth={1.5} />
        返回牌組攻略
      </Link>

      <div className="mt-4 flex items-start gap-5">
        <div className="hidden w-28 shrink-0 sm:block">
          <DeckGlyph deck={deck} sizes="112px" />
        </div>
        <div className="border-l-4 border-[#D9CEB4] pl-6">
          <span className="font-mono text-xs uppercase tracking-[0.25em] text-[#3C382F]/50">
            對戰策略 · {deck.type}牌組
          </span>
          <h1 className="mt-2 font-serif text-3xl font-bold text-[#3C382F]">{deck.nameZh}</h1>
          <p className="mt-3 text-base leading-relaxed text-[#3C382F]/80">{guide.summary}</p>
          {hasResults && (
            <Link
              href={`/tournament-results?deck=${encodeURIComponent(deck.slug)}`}
              className="mt-3 inline-flex items-center gap-1.5 text-sm font-medium text-[#3C382F]/70 underline decoration-[#D9CEB4] decoration-2 underline-offset-4 hover:text-[#3C382F]"
            >
              <TrendingUp className="h-4 w-4" strokeWidth={1.5} />
              查看{label}近期上位戰績與卡表 →
            </Link>
          )}
          {matchedProduct && (
            <div>
              <Link
                href={`/products/${matchedProduct.slug}`}
                className={`mt-4 inline-flex items-center gap-2 rounded-md px-4 py-2 text-sm font-semibold transition-opacity ${
                  matchedProduct.inStock
                    ? "bg-[#3C382F] text-[#F2ECE0] hover:opacity-90"
                    : "bg-[#3C382F]/20 text-[#3C382F]/60"
                }`}
              >
                <ShoppingBag className="h-4 w-4" strokeWidth={1.5} />
                {matchedProduct.inStock ? `${label}實體牌組現貨，前往選購` : `本店有販售${label}（目前已售罄）`}
              </Link>
            </div>
          )}
        </div>
      </div>

      <div className="mt-10 rounded-lg border border-[#D9CEB4] bg-[#D9CEB4]/15 p-6">
        <h2 className="flex items-center gap-2 font-serif text-lg font-bold text-[#3C382F]">
          <Swords className="h-5 w-5" strokeWidth={1.5} />
          致勝關鍵
        </h2>
        <ul className="mt-3 space-y-2 text-base leading-relaxed text-[#3C382F]/85">
          {guide.winConditions.map((point, i) => (
            <li key={i} className="flex gap-2">
              <span className="flex h-[1lh] shrink-0 items-center">
                <span className="h-1.5 w-1.5 rounded-full bg-[#3C382F]/40" />
              </span>
              <span>{point}</span>
            </li>
          ))}
        </ul>
      </div>

      {cardGroups && <DeckCardShowcase cardGroups={cardGroups} />}

      {variants && variants.length > 0 && <DeckVariants variants={variants} />}

      <div className="mt-10 rounded-lg border border-[#D9CEB4]/60 bg-[#D9CEB4]/50 p-5 text-base leading-relaxed text-[#3C382F]/70">
        <p>
          以上攻略為牌組打法通則分析，實際對局仍會依起手、對手構築細節而有變化，建議搭配上位卡表的實戰牌譜一併參考。
        </p>
      </div>

      {sameTypeDecks.length > 0 && (
        <nav aria-label={`其他${deck.type}牌組攻略`} className="mt-12">
          <h2 className="font-serif text-lg font-bold text-[#3C382F]">其他{deck.type}牌組攻略</h2>
          <div className="mt-4 grid grid-cols-3 gap-4 sm:grid-cols-4 md:grid-cols-5">
            {sameTypeDecks.map((d) => (
              <Link
                key={d.slug}
                href={`/deck-guides?deck=${encodeURIComponent(d.slug)}`}
                className="group flex flex-col gap-2"
              >
                <DeckGlyph deck={d} sizes="160px" />
                <p className="font-serif text-sm font-bold leading-snug text-[#3C382F] group-hover:underline">
                  {deckLabel(d.nameZh)}攻略
                </p>
              </Link>
            ))}
          </div>
        </nav>
      )}
    </div>
  );
}
