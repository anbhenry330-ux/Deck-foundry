"use client";

import { useSearchParams } from "next/navigation";
import type { MouseEvent } from "react";

/** 讀取網址上的 query 值；用 pushState 更新，切換不需等待伺服器，且支援上一頁。 */
export function useQueryTab(key: string) {
  return useSearchParams().get(key) ?? undefined;
}

/** 前端分頁切換用的連結：保留真實 href（SEO、開新分頁），一般點擊則立即切換。 */
export function onTabClick(e: MouseEvent<HTMLAnchorElement>) {
  if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
  e.preventDefault();
  const { href } = e.currentTarget;
  if (href !== window.location.href) window.history.pushState(null, "", href);
}
