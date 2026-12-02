import { tierList } from "@/data/tier-list";
import { tournamentResults } from "@/data/tournament-results";
import { PAGE_SIZE, TournamentResultsView, buildMetadata } from "../../view";

export const revalidate = 3600;

type Props = { params: { deck: string; page: string } };

export function generateStaticParams() {
  return tierList.flatMap((d) => {
    const count = tournamentResults.filter((r) => r.deckSlug === d.slug).length;
    const totalPages = Math.max(1, Math.ceil(count / PAGE_SIZE));
    return Array.from({ length: totalPages }, (_, i) => ({ deck: d.slug, page: String(i + 1) }));
  });
}

export function generateMetadata({ params }: Props) {
  return buildMetadata(params);
}

export default function Page({ params }: Props) {
  return <TournamentResultsView {...params} />;
}
