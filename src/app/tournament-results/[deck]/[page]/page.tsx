import { notFound } from "next/navigation";
import { tierList } from "@/data/tier-list";
import { tournamentResults } from "@/data/tournament-results";
import { PAGE_SIZE, TournamentResultsView, buildMetadata } from "../../view";

export const revalidate = 3600;

type Props = { params: { deck: string; page: string } };

function totalPagesFor(slug: string) {
  const count = tournamentResults.filter((r) => r.deckSlug === slug).length;
  return Math.max(1, Math.ceil(count / PAGE_SIZE));
}

/** 不存在的牌組或超出範圍的頁碼一律回 404，避免被當成列表頁的重複網頁收錄。 */
function isValid({ deck, page }: Props["params"]) {
  if (!tierList.some((d) => d.slug === deck)) return false;
  if (!/^[1-9][0-9]*$/.test(page)) return false;
  return Number(page) <= totalPagesFor(deck);
}

export function generateStaticParams() {
  return tierList.flatMap((d) =>
    Array.from({ length: totalPagesFor(d.slug) }, (_, i) => ({ deck: d.slug, page: String(i + 1) }))
  );
}

export function generateMetadata({ params }: Props) {
  if (!isValid(params)) return {};
  return buildMetadata(params);
}

export default function Page({ params }: Props) {
  if (!isValid(params)) notFound();
  return <TournamentResultsView {...params} />;
}
