"use client";

import { useEffect, useState } from "react";
import { LayoutGrid, X } from "lucide-react";
import {
  cardImageUrl,
  deckCardGroupTotal,
  type DeckCard,
  type DeckCardGroup,
} from "@/data/deck-cards";
import { CardImage } from "@/components/CardImage";
import { CardTile } from "@/components/CardTile";

export function DeckCardShowcase({ cardGroups }: { cardGroups: DeckCardGroup[] }) {
  const [zoomed, setZoomed] = useState<DeckCard | null>(null);

  useEffect(() => {
    if (!zoomed) return;
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") setZoomed(null);
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [zoomed]);

  return (
    <div className="mt-10">
      <h2 className="flex items-center gap-2 font-serif text-lg font-bold text-[#3C382F]">
        <LayoutGrid className="h-5 w-5" strokeWidth={1.5} />
        可投入卡牌
      </h2>
      <p className="mt-1 text-sm text-[#3C382F]/60">完整構築卡表，逐張卡片列出，點擊卡圖可放大檢視卡面文字。</p>

      {cardGroups.map((group) => (
        <div key={group.category} className="mt-6">
          <h3 className="text-sm font-semibold text-[#3C382F]/70">
            {group.category}（{deckCardGroupTotal(group)} 張）
          </h3>
          <div className="mt-3 grid grid-cols-3 gap-3 sm:grid-cols-4 md:grid-cols-6">
            {group.cards.map((card, i) => (
              <CardTile
                key={`${card.image ?? card.twId ?? `${card.set}-${card.number}`}-${i}`}
                card={card}
                onClick={() => setZoomed(card)}
              />
            ))}
          </div>
        </div>
      ))}

      {zoomed && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 p-4"
          onClick={() => setZoomed(null)}
        >
          <button
            type="button"
            onClick={() => setZoomed(null)}
            aria-label="關閉"
            className="absolute right-4 top-4 text-white/80 transition-colors hover:text-white"
          >
            <X className="h-8 w-8" strokeWidth={1.5} />
          </button>
          <div
            className="relative w-full"
            // 依視窗高度限制寬度（卡圖比例 868:1212），整張卡永遠完整置中、不被裁切
            style={{ maxWidth: "min(100%, 32rem, calc((100dvh - 2rem) * 868 / 1212))" }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* 先顯示列表已載入的小圖，大圖下載完再蓋上去，點擊後立即有畫面。
                sizes 要與 CardTile 相同才會命中快取 */}
            <CardImage
              src={cardImageUrl(zoomed, "MD")}
              alt=""
              fill
              sizes="(max-width: 640px) 33vw, (max-width: 1024px) 16vw, 120px"
              className="rounded-lg object-contain"
              loading="eager"
            />
            <CardImage
              src={cardImageUrl(zoomed, "LG")}
              alt={zoomed.nameEn}
              width={868}
              height={1212}
              sizes="(max-width: 640px) 92vw, 512px"
              className="relative h-auto w-full rounded-lg object-contain shadow-2xl"
              priority
            />
          </div>
        </div>
      )}
    </div>
  );
}
