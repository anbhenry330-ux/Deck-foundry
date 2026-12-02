import { guidedDecks } from "@/data/deck-guides";
import { DeckGuidesView, buildMetadata } from "../view";

export const revalidate = 3600;

type Props = { params: { deck: string } };

export function generateStaticParams() {
  return guidedDecks().map((d) => ({ deck: d.slug }));
}

export function generateMetadata({ params }: Props) {
  return buildMetadata(params);
}

export default function Page({ params }: Props) {
  return <DeckGuidesView {...params} />;
}
