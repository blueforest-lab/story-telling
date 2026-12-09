"use client";

import { useSyncExternalStore } from "react";
import { breakpoints } from "@/lib/theme";

/**
 * 画面の幅と高さを返すフック。画面の大きさが変わると、自動で値が更新されます。
 *
 * 使い方:
 *   const { width, isMobile } = useViewport();
 *   {isMobile ? <スマホ用 /> : <PC用 />}
 *
 * サーバーで HTML を作るときは画面がないので、PC の大きさ(1024×768)として扱います。
 */
type Viewport = {
  width: number;
  height: number;
  /** 640px 未満 */
  isMobile: boolean;
  /** 900px 以上 */
  isDesktop: boolean;
};

const SERVER: Viewport = { width: 1024, height: 768, isMobile: false, isDesktop: true };
let cache: Viewport = SERVER;

function read(): Viewport {
  const w = window.innerWidth;
  const h = window.innerHeight;
  // 値が変わっていなければ同じオブジェクトを返す(無駄な再描画を防ぐため)
  if (cache.width !== w || cache.height !== h) {
    cache = { width: w, height: h, isMobile: w < breakpoints.sm, isDesktop: w >= breakpoints.md };
  }
  return cache;
}

function subscribe(onChange: () => void) {
  window.addEventListener("resize", onChange, { passive: true });
  return () => window.removeEventListener("resize", onChange);
}

export function useViewport(): Viewport {
  return useSyncExternalStore(subscribe, read, () => SERVER);
}
