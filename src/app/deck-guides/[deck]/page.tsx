import { notFound } from "next/navigation";
import { guidedDecks } from "@/data/deck-guides";
import { DeckGuidesView, buildMetadata } from "../view";

export const revalidate = 3600;

type Props = { params: { deck: string } };

export function generateStaticParams() {
  return guidedDecks().map((d) => ({ deck: d.slug }));
}

/** 沒有收錄攻略的牌組（含已刪除的牌組）回 404，不顯示成攻略列表頁。 */
function isValid(slug: string) {
  return guidedDecks().some((d) => d.slug === slug);
}

export function generateMetadata({ params }: Props) {
  if (!isValid(params.deck)) return {};
  return buildMetadata(params);
}

export default function Page({ params }: Props) {
  if (!isValid(params.deck)) notFound();
  return <DeckGuidesView {...params} />;
}
