import { buildMetadata, TournamentResultsView } from "./view";

// 列表頁。?deck= 的網址由 next.config.mjs 的 rewrites 對應到預先產生的靜態頁，
// 這裡不能讀 searchParams，否則整頁會變成每次點擊都要等伺服器渲染。
export const revalidate = 3600;

export const metadata = buildMetadata({});

export default function Page() {
  return <TournamentResultsView />;
}
